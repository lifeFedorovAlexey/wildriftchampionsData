#!/usr/bin/env python3
"""Authenticated bounded diagnostic endpoint; no user files or request logs."""
import argparse, hashlib, hmac, http.server, ipaddress, json, os, pathlib, re, socket, statistics, struct, subprocess, threading, time, urllib.parse
PREFIX="/__connection_probe/"
PORT=18768
LIMIT=25_000_000
NONCE_TTL=300
SIZES={5_000_000,25_000_000}
def sign(key,b):return hmac.new(key,b,hashlib.sha256).digest()
class Probe:
    def __init__(self,key):
        assert len(key)==32
        self.key=key;self.lock=threading.Lock();self.sessions={};self.reverse={};self.rates={}
        self.udp_window=0;self.udp_count=0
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
                p=subprocess.run(["traceroute","-4","-n","-q","3","-w","1","-m","24","-U","-p","443",ip],capture_output=True,text=True,timeout=20,env={**os.environ,"LC_ALL":"C"})
                hops=[]
                for ln in p.stdout.splitlines():
                    m=re.match(r"^\s*(\d+)\s+(.*)",ln)
                    if not m:continue
                    ips=list(dict.fromkeys(re.findall(r"\b(?:\d{1,3}\.){3}\d{1,3}\b",m[2])))
                    times=[float(t) for t in re.findall(r"([\d.]+)\s*ms",m[2])]
                    hops.append({"ttl":int(m[1]),"ips":ips,"rtt":round(statistics.mean(times),2) if times else None,
                                 "loss":round(100*(3-min(3,len(times)))/3,1) if ips else None})
                if hops:r={"status":"ok","hops":hops,"reached":any(ip in h["ips"] for h in hops),"method":"UDP/443"}
            except (OSError,subprocess.TimeoutExpired):pass
            with self.lock:self.reverse[ip]={"time":time.monotonic(),"data":r}
        threading.Thread(target=worker,daemon=True).start()
        return {"status":"pending"}
    def serve_udp(self,addr,port):
        with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as s:
            s.bind((addr,port))
            while True:
                p,peer=s.recvfrom(128)
                r=self.packet(p)
                if r:
                    nonce,seq,reply=r
                    try:
                        if s.sendto(reply,peer)==len(reply):self.mark_sent(nonce,seq)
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
            self.reply(200,self.probe.summary(nonce));return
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
