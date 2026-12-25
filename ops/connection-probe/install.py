#!/usr/bin/env python3
"""Install one isolated probe service without restarting the Wild Rift app."""
import http.client, json, os, pathlib, re, shutil, stat, subprocess, sys, time
ROOT=pathlib.Path("/opt/connection-probe")
UNIT=pathlib.Path("/etc/systemd/system/connection-probe.service")
LOC=pathlib.Path("/etc/nginx/connection-probe-location.conf")
KEY=pathlib.Path("/etc/connection-probe.key")
MARK="include /etc/nginx/connection-probe-location.conf;"
HOST="wildriftallstats.ru"
LOCATION="""location ^~ /__connection_probe/ {
    client_max_body_size 25m;
    client_body_timeout 15s;
    proxy_request_buffering off;
    proxy_buffering off;
    proxy_http_version 1.1;
    proxy_set_header X-Connection-Source $remote_addr;
    proxy_set_header Authorization $http_authorization;
    proxy_set_header Host $host;
    proxy_pass http://127.0.0.1:18767;
    proxy_read_timeout 20s;
    proxy_send_timeout 20s;
    access_log off;
}
"""
SERVICE="""[Unit]
Description=Private authenticated connection probe
After=network-online.target
Wants=network-online.target
[Service]
Type=simple
DynamicUser=yes
LoadCredential=probe.key:/etc/connection-probe.key
ExecStart=/usr/bin/python3 -I -B /opt/connection-probe/server.py --key %d/probe.key
Restart=on-failure
NoNewPrivileges=yes
PrivateTmp=yes
ProtectSystem=strict
ProtectHome=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6
CapabilityBoundingSet=
MemoryMax=128M
TasksMax=32
[Install]
WantedBy=multi-user.target
"""
def run(*args,quiet=False):
    p=subprocess.run(args,capture_output=True,text=True,timeout=45)
    if p.returncode:raise RuntimeError(f"{args[0]} failed ({p.returncode})")
    return p.stdout
def parsed(text):
    # Keep original offsets while blanking comments and quoted strings.
    clean=list(text);i=0
    while i<len(text):
        if text[i]=="#":
            j=text.find("\n",i);j=len(text) if j<0 else j
            clean[i:j]=" "*(j-i);i=j
        elif text[i] in ("'",'"'):
            q=text[i];j=i+1
            while j<len(text):
                if text[j]=="\\":j+=2;continue
                if text[j]==q:j+=1;break
                j+=1
            clean[i:j]=" "*(j-i);i=j
        else:i+=1
    return "".join(clean)
def target_offset(text):
    s=parsed(text);matches=[]
    for m in re.finditer(r"\bserver\s*\{",s):
        pos=m.end();depth=1;i=pos
        while i<len(s) and depth:
            if s[i]=="{":depth+=1
            elif s[i]=="}":depth-=1
            i+=1
        if depth:raise ValueError("unbalanced nginx server block")
        body=s[pos:i-1]
        hosts=re.findall(r"\bserver_name\s+([^;]+);",body)
        listens=re.findall(r"\blisten\s+([^;]+);",body)
        if any(HOST in x.split() for x in hosts) and any(re.search(r"(?:^|:)443(?:\s|$)",v) and "ssl" in v.split() for v in listens):
            matches.append(pos)
    return matches
def find_config():
    dump=run("nginx","-T");paths=set()
    for v in re.findall(r"(?m)^# configuration file (.+):$",dump):
        p=pathlib.Path(v).resolve()
        if str(p).startswith("/etc/nginx/") and p.is_file():paths.add(p)
    candidates=[]
    for p in paths:
        raw=p.read_bytes()
        try:text=raw.decode()
        except UnicodeError:continue
        for offset in target_offset(text):candidates.append((p,raw,text,offset))
    if len(candidates)!=1:raise RuntimeError("expected exactly one TLS server for wildriftallstats.ru")
    return candidates[0]
def atomic(p,data,mode):
    tmp=p.with_name(p.name+".connection-next")
    if tmp.exists():raise RuntimeError("unexpected existing candidate")
    fd=os.open(tmp,os.O_WRONLY|os.O_CREAT|os.O_EXCL,mode)
    try:
        with os.fdopen(fd,"wb") as f:f.write(data);f.flush();os.fsync(f.fileno())
        os.replace(tmp,p)
    finally:
        if tmp.exists():tmp.unlink()
def check_http(token,public):
    c=http.client.HTTPSConnection(HOST,443,timeout=8) if public else http.client.HTTPConnection("127.0.0.1",18767,timeout=4)
    try:
        headers={"Authorization":"Bearer "+token} if token else {}
        c.request("GET","/__connection_probe/status",headers=headers);r=c.getresponse();data=r.read(4096)
        if token:
            if r.status!=200:raise RuntimeError("authenticated "+("public" if public else "loopback")+" HTTP "+str(r.status))
            if json.loads(data).get("protocol")!=1:raise RuntimeError("unexpected protocol version")
        elif r.status!=401:raise RuntimeError("unauthenticated "+("public" if public else "loopback")+" HTTP "+str(r.status))
    finally:c.close()
def main():
    if os.getuid()!=0:raise RuntimeError("root only")
    token=os.environ.get("WAN_DIAG_KEY","")
    if not re.fullmatch("[0-9a-f]{64}",token):raise RuntimeError("invalid credential")
    source=pathlib.Path(sys.argv[1]).resolve()
    if any(p.exists() for p in (ROOT,UNIT,LOC,KEY)):raise RuntimeError("existing installation; refusing blind replacement")
    conf,original,text,offset=find_config()
    if conf.stat().st_uid!=0:raise RuntimeError('nginx config not root-owned')
    if MARK in text:raise RuntimeError("unexpected existing include")
    mode=stat.S_IMODE(conf.stat().st_mode)
    changed=False;made_root=False
    try:
        ROOT.mkdir(mode=0o755);made_root=True
        atomic(ROOT/"server.py",source.read_bytes(),0o644)
        atomic(KEY,(token+"\n").encode(),0o600)
        atomic(UNIT,SERVICE.encode(),0o644);atomic(LOC,LOCATION.encode(),0o644)
        run("systemctl","daemon-reload");run("systemctl","start","connection-probe.service")
        for _ in range(10):
            try:check_http(token,False);break
            except (OSError,RuntimeError):time.sleep(.5)
        else:raise RuntimeError("loopback probe failed")
        check_http(None,False)
        if not re.search(r":18768\s",run("ss","-lun")):raise RuntimeError("UDP listener failed")
        if conf.read_bytes()!=original:raise RuntimeError("nginx changed concurrently")
        atomic(conf,(text[:offset]+"\n    "+MARK+"\n"+text[offset:]).encode(),mode);changed=True
        run("nginx","-t");run("systemctl","reload","nginx")
        deadline=time.monotonic()+15
        while True:
            try:
                check_http(token,True);check_http(None,True);break
            except (OSError,RuntimeError) as e:
                # nginx reload is asynchronous: old worker may briefly return 404.
                # Only readiness errors are retried, never an authentication failure.
                msg=str(e)
                print("Public readiness:",msg if isinstance(e,RuntimeError) else type(e).__name__,flush=True)
                if ("HTTP 401" in msg or "HTTP 403" in msg or time.monotonic()>=deadline):raise
                time.sleep(.3)
        run("systemctl","enable","connection-probe.service")
        print("PASS: authenticated HTTPS, unauthorized 401, UDP socket bound; application not restarted")
    except BaseException:
        if changed:
            atomic(conf,original,mode);run("nginx","-t");run("systemctl","reload","nginx")
        subprocess.run(["systemctl","disable","--now","connection-probe.service"],capture_output=True,timeout=30)
        for p in (UNIT,LOC,KEY,ROOT/"server.py"):
            if p.is_file():p.unlink()
        if made_root:ROOT.rmdir()
        subprocess.run(["systemctl","daemon-reload"],capture_output=True,timeout=30)
        raise
if __name__=="__main__":main()
