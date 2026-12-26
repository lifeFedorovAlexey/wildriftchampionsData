#!/usr/bin/env python3
"""Authenticated bounded diagnostic endpoint; no user files or request logs."""
import argparse, hashlib, hmac, http.server, ipaddress, json, os, pathlib, re, secrets, select, socket, statistics, struct, subprocess, threading, time, urllib.parse
PREFIX="/__connection_probe/"
PORT=18768
LIMIT=25_000_000
NONCE_TTL=300
AUDIT_PATH=pathlib.Path('/run/connection-probe-audit/snapshot.json')
SIZES={5_000_000,25_000_000}
def sign(key,b):return hmac.new(key,b,hashlib.sha256).digest()
def udp_reverse_trace(ip,port=443,max_hops=20):
    """Linux UDP error queue, no root/cap_net_raw or arbitrary destinations."""
    hops=[];reached=False
    with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as sock:
        sock.setsockopt(socket.IPPROTO_IP,11,1) # IP_RECVERR
        sock.connect((ip,port));sock.setblocking(False)
        poll=select.poll();poll.register(sock,select.POLLERR)
        for ttl in range(1,max_hops+1):
            sock.setsockopt(socket.IPPROTO_IP,socket.IP_TTL,ttl)
            ips=[];rtts=[]
            for seq in range(3):
                nonce=secrets.token_bytes(12);start=time.monotonic()
                try:sock.send(nonce)
                except OSError:continue
                deadline=start+.4
                while time.monotonic()<deadline:
                    if not poll.poll(max(1,int((deadline-time.monotonic())*1000))):break
                    try:data,anc,flags,_=sock.recvmsg(128,256,socket.MSG_ERRQUEUE|socket.MSG_DONTWAIT)
                    except BlockingIOError:continue
                    except OSError:break
                    if data[:len(nonce)]!=nonce:continue
                    for level,typ,b in anc:
                        if level!=socket.IPPROTO_IP or typ!=11 or len(b)<24:continue
                        errno,origin,icmp_type,icmp_code,_,_,_=struct.unpack_from("=I4BII",b)
                        if origin!=2 or icmp_type not in (3,11):continue
                        if struct.unpack_from("=H",b,16)[0]!=socket.AF_INET:continue
                        address=socket.inet_ntoa(b[20:24])
                        if address=="0.0.0.0":continue
                        if address not in ips:ips.append(address)
                        rtts.append(round((time.monotonic()-start)*1000,2))
                        if address==ip:reached=True
                    break
            hops.append({"ttl":ttl,"ips":ips,"rtt":round(statistics.mean(rtts),2) if rtts else None,
                         "loss":round(100*(3-min(3,len(rtts)))/3,1) if ips else None})
            if reached:break
    return {"status":"ok" if any(x["ips"] for x in hops) else "no_reply","hops":hops,"reached":reached,"method":"UDP/443 (Linux error queue)"}
def tcp_reverse_trace(ip):
    # Unprivileged TCP SYN/connect using Linux IP_RECVERR and extended ICMP errors.
    hops=[];reached=False
    for ttl in range(1,21):
        ips=[];rtts=[]
        for seq in range(3):
            with socket.socket(socket.AF_INET,socket.SOCK_STREAM) as sock:
                sock.setsockopt(socket.IPPROTO_IP,11,1)
                sock.setsockopt(socket.IPPROTO_IP,socket.IP_TTL,ttl)
                sock.setblocking(False);start=time.monotonic()
                rc=sock.connect_ex((ip,443))
                poll=select.poll();poll.register(sock,select.POLLERR|select.POLLOUT|select.POLLHUP)
                events=poll.poll(450) if rc else [(sock.fileno(),select.POLLOUT)]
                addr=None
                if events:
                    try:
                        _,anc,_,_=sock.recvmsg(256,256,socket.MSG_ERRQUEUE|socket.MSG_DONTWAIT)
                        for level,typ,buf in anc:
                            if level==socket.IPPROTO_IP and typ==11 and len(buf)>=24:
                                _,origin,itype,icode,_,_,_=struct.unpack_from("=I4BII",buf)
                                if origin==2 and itype in (3,11) and struct.unpack_from("=H",buf,16)[0]==socket.AF_INET:
                                    x=socket.inet_ntoa(buf[20:24])
                                    if x!="0.0.0.0":addr=x;break
                    except OSError:pass
                    if addr is None:
                        try:
                            if sock.getsockopt(socket.SOL_SOCKET,socket.SO_ERROR)==0 and sock.getpeername()[0]==ip:
                                addr=ip;reached=True
                        except OSError:pass
                if addr:
                    if addr not in ips:ips.append(addr)
                    rtts.append(round((time.monotonic()-start)*1000,2))
        hops.append({"ttl":ttl,"ips":ips,"rtt":round(statistics.mean(rtts),2) if rtts else None,"loss":round(100*(3-len(rtts))/3,1) if ips else None})
        if reached:break
    return {"status":"ok" if any(x["ips"] for x in hops) else "no_reply","hops":hops,"reached":reached,"method":"TCP/443 (Linux error queue)"}
class Probe:
    def __init__(self,key):
        assert len(key)==32
        self.key=key;self.lock=threading.Lock();self.sessions={};self.reverse={};self.rates={}
        self.udp_window=0;self.udp_count=0
        self.audit_epoch=time.time_ns();self.audit_in=0;self.audit_ok=0;self.audit_rejected=0;self.audit_out=0
    def authorized(self,value):
        return hmac.compare_digest(value or "","Bearer "+self.key.hex())
    def packet(self,p,now=None):
        now=time.time() if now is None else now
        if len(p)!=61 or p[:3]!=b"CD1" or not hmac.compare_digest(p[-32:],sign(self.key,p[:-32])):return None
        nonce=p[3:19].hex();t,seq=struct.unpack("!QH",p[19:29])
        if abs(t-now)>30 or seq>=20:return None
        with self.lock:
            self.sessions={k:v for k,v in self.sessions.items() if now-v["created"]<NONCE_TTL}
            if self.udp_window!=int(now):self.udp_window=int(now);self.udp_count=0
            if self.udp_count>=40:return None
            if nonce not in self.sessions:
                if len(self.sessions)>=64:return None
                self.sessions[nonce]={"created":now,"seen":set(),"sent":set()}
            s=self.sessions[nonce]
            if seq in s["seen"]:return None
            s["seen"].add(seq);self.udp_count+=1
        body=b"CD2"+p[3:29];return nonce,seq,body+sign(self.key,body)
    def mark_sent(self,nonce,seq):
        with self.lock:
            if nonce in self.sessions:self.sessions[nonce]["sent"].add(seq)
    def summary(self,nonce):
        with self.lock:
            s=self.sessions.get(nonce)
            if not s or time.time()-s["created"]>=NONCE_TTL:return {"status":"ok","received":0,"sent":0}
            return {"status":"ok","received":len(s["seen"]),"sent":len(s["sent"])}
    def allow(self,path,sec):
        with self.lock:
            now=time.monotonic()
            if now-self.rates.get(path,-1e9)<sec:return False
            self.rates[path]=now;return True
    def reverse_result(self,ip):
        with self.lock:
            v=self.reverse.get(ip)
            if v and time.monotonic()-v["time"]<295:return v["data"]
            if len(self.reverse)>16:self.reverse.clear()
            self.reverse[ip]={"time":time.monotonic(),"data":{"status":"pending"}}
        def worker():
            r={"status":"unavailable"}
            try:
                u=udp_reverse_trace(ip);r=u
                if not u.get("reached"):
                    try:
                        t=tcp_reverse_trace(ip)
                        rank=lambda x:(bool(x.get("reached")),sum(bool(h.get("ips")) for h in x.get("hops",[])))
                        selected=max((u,t),key=rank);r={**selected,"alternatives":{"udp":u,"tcp":t}}
                    except OSError:pass
                r["target"]=ip
            except (OSError,ValueError,struct.error) as ex:r={"status":"unavailable","reason":type(ex).__name__}
            with self.lock:self.reverse[ip]={"time":time.monotonic(),"data":r}
        threading.Thread(target=worker,daemon=True).start()
        return {"status":"pending"}
    def audit(self):
        with self.lock:
            app={"epoch":self.audit_epoch,"received":self.audit_in,"accepted":self.audit_ok,"rejected":self.audit_rejected,"sent":self.audit_out}
        try:
            with AUDIT_PATH.open("rb") as stream:
                data=stream.read(32769)
            if len(data)>32768:raise ValueError("audit data too large")
            firewall=json.loads(data)
            if not isinstance(firewall,dict) or firewall.get("status")!="ok":raise ValueError("audit unavailable")
        except (OSError,ValueError,TypeError):
            firewall={"status":"unavailable"}
        return {"app":app,"firewall":firewall}
    def serve_udp(self,addr,port):
        with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as s:
            s.bind((addr,port))
            while True:
                p,peer=s.recvfrom(128)
                r=self.packet(p)
                external=not ipaddress.ip_address(peer[0]).is_loopback
                if external:
                    with self.lock:
                        self.audit_in+=1
                        if r:self.audit_ok+=1
                        else:self.audit_rejected+=1
                if r:
                    nonce,seq,reply=r
                    try:
                        if s.sendto(reply,peer)==len(reply):
                            self.mark_sent(nonce,seq)
                            if external:
                                with self.lock:self.audit_out+=1
                    except OSError:pass
class Handler(http.server.BaseHTTPRequestHandler):
    protocol_version="HTTP/1.1"
    def setup(self):
        super().setup();self.connection.settimeout(12)
    def log_message(self,*a):pass
    @property
    def probe(self):return self.server.probe
    def reply(self,status,row):
        data=json.dumps(row,separators=(",",":")).encode();self.send_response(status)
        self.send_header("Content-Type","application/json");self.send_header("Cache-Control","no-store")
        self.send_header("Content-Length",str(len(data)));self.send_header("Connection","close")
        self.end_headers();self.wfile.write(data);self.close_connection=True
    def auth(self):
        if not self.probe.authorized(self.headers.get("Authorization")):
            self.reply(401,{"status":"unauthorized"});return False
        return True
    def process(self,method):
        self.close_connection=True
        if not self.auth():return
        uri=urllib.parse.urlsplit(self.path);q=urllib.parse.parse_qs(uri.query)
        path=uri.path
        if path==PREFIX+"status" and method=="GET":
            self.reply(200,{"status":"ok","protocol":1});return
        if path==PREFIX+"summary" and method=="GET":
            nonce=q.get("nonce",[""])[0]
            if not re.fullmatch("[0-9a-f]{32}",nonce):self.reply(400,{"status":"invalid"});return
            result=self.probe.summary(nonce)
            result["audit"]=self.probe.audit()
            try:
                source=ipaddress.IPv4Address(self.headers.get("X-Connection-Source",""))
                if source.is_global:result["source_ipv4"]=str(source)
            except ValueError:pass
            self.reply(200,result);return
        if path==PREFIX+"reverse" and method=="GET":
            try:
                ip=str(ipaddress.IPv4Address(self.headers.get("X-Connection-Source","")))
                if not ipaddress.IPv4Address(ip).is_global:raise ValueError()
            except ValueError:self.reply(400,{"status":"no_global_source"});return
            self.reply(200,self.probe.reverse_result(ip));return
        if (method,path) not in (("GET",PREFIX+"down"),("POST",PREFIX+"up")):self.reply(404,{"status":"unknown"});return
        try:size=int(q.get("bytes",["0"])[0])
        except ValueError:size=0
        if size not in SIZES:self.reply(400,{"status":"invalid_size"});return
        if not self.probe.allow(path,30):self.reply(429,{"status":"wait"});return
        if method=="GET":
            self.send_response(200);self.send_header("Content-Type","application/octet-stream");self.send_header("Cache-Control","no-store")
            self.send_header("Content-Length",str(size));self.send_header("Connection","close");self.end_headers()
            chunk=bytes(65536);deadline=time.monotonic()+15
            for offset in range(0,size,len(chunk)):
                if time.monotonic()>deadline:break
                self.wfile.write(chunk[:min(len(chunk),size-offset)])
        else:
            if self.headers.get("Transfer-Encoding") or self.headers.get("Content-Length")!=str(size):
                self.reply(400,{"status":"length_mismatch"});return
            received=0;t=time.monotonic()
            while received<size and time.monotonic()-t<15:
                data=self.rfile.read1(min(65536,size-received))
                if not data:break
                received+=len(data)
            if received!=size:self.reply(400,{"status":"partial","bytes":received});return
            self.reply(200,{"status":"ok","bytes":received})
    def do_GET(self):self.process("GET")
    def do_POST(self):self.process("POST")
class Bounded(http.server.ThreadingHTTPServer):
    daemon_threads=True
    def __init__(self,addr,probe):
        self.probe=probe;self.slots=threading.BoundedSemaphore(8);super().__init__(addr,Handler)
    def process_request(self,r,a):
        if not self.slots.acquire(False):self.shutdown_request(r);return
        try:super().process_request(r,a)
        except Exception:self.slots.release();raise
    def process_request_thread(self,r,a):
        try:super().process_request_thread(r,a)
        finally:self.slots.release()
    def handle_error(self,*a):pass
def main():
    a=argparse.ArgumentParser();a.add_argument("--key",required=True);a.add_argument("--http-port",type=int,default=18767);a.add_argument("--udp-port",type=int,default=PORT);args=a.parse_args()
    key=bytes.fromhex(pathlib.Path(args.key).read_text().strip());p=Probe(key)
    h=Bounded(("127.0.0.1",args.http_port),p)
    threading.Thread(target=p.serve_udp,args=("0.0.0.0",args.udp_port),daemon=True).start()
    h.serve_forever()
if __name__=="__main__":main()
