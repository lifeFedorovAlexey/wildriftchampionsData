#!/usr/bin/env python3
"""Passive audit for UDP 18768 only. No ACCEPT/DROP verdicts or payload logging."""
import datetime as dt, grp, http.client, ipaddress, json, os, pathlib, re, subprocess, sys, tempfile, time
TABLE="connection_probe_observe"
ROOT=pathlib.Path("/opt/connection-probe")
DEST=ROOT/"server.py"
SCRIPT=ROOT/"udp_audit.py"
CFG=pathlib.Path("/etc/connection-probe-audit.json")
UNIT=pathlib.Path("/etc/systemd/system/connection-probe-observe.service")
TIMER=pathlib.Path("/etc/systemd/system/connection-probe-observe.timer")
DROP=pathlib.Path("/etc/systemd/system/connection-probe.service.d/90-udp-audit.conf")
RUN=pathlib.Path("/run/connection-probe-audit")
GROUP="cpudp-audit"
PORT=18768
SERVICE="""[Unit]
Description=Passive bounded UDP 18768 audit
After=ufw.service network-online.target
[Service]
Type=oneshot
User=root
Group=cpudp-audit
RuntimeDirectory=connection-probe-audit
RuntimeDirectoryMode=0750
RuntimeDirectoryPreserve=yes
ExecStart=/usr/bin/python3 -I -B /opt/connection-probe/udp_audit.py collect
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
CapabilityBoundingSet=CAP_NET_ADMIN CAP_SYSLOG
RestrictAddressFamilies=AF_UNIX AF_NETLINK
MemoryMax=96M
TasksMax=8
TimeoutStartSec=25
"""
TIMERTEXT="""[Unit]
Description=Refresh bounded UDP audit
[Timer]
OnBootSec=30s
OnUnitActiveSec=30s
AccuracySec=2s
[Install]
WantedBy=timers.target
"""
def run(*args,data=None,check=True):
    r=subprocess.run(args,input=data,capture_output=True,text=True,timeout=20)
    if check and r.returncode:raise RuntimeError(args[0]+" failed")
    return r
def utc():return dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
def atomic(path,data,mode=0o644,group=None):
    fd,name=tempfile.mkstemp(prefix=".cp-audit-",dir=path.parent)
    try:
        with os.fdopen(fd,"wb") as f:f.write(data);f.flush();os.fsync(f.fileno())
        os.chmod(name,mode)
        if group is not None:os.chown(name,0,group)
        os.replace(name,path)
    finally:
        if os.path.exists(name):os.unlink(name)
def rule_text(ip):
    ip=ipaddress.IPv4Address(ip)
    assert ip.is_global and not ip.is_multicast
    p='iifname != "lo" udp dport 18768'
    a='iifname != "lo" ip saddr '+str(ip)+' udp dport 18768'
    return f"""add table inet {TABLE}
add chain inet {TABLE} before_filter {{ type filter hook input priority -10; policy accept; }}
add rule inet {TABLE} before_filter {p} counter comment "cp.pre.all"
add rule inet {TABLE} before_filter {a} counter comment "cp.pre.approved"
add rule inet {TABLE} before_filter iifname != "lo" ip saddr != {ip} udp dport 18768 limit rate 6/minute burst 3 packets log prefix "CP18768_OTHER " level info
add rule inet {TABLE} before_filter iifname != "lo" meta nfproto ipv6 udp dport 18768 limit rate 6/minute burst 3 packets log prefix "CP18768_OTHER " level info
add rule inet {TABLE} before_filter {a} limit rate 6/minute burst 3 packets log prefix "CP18768_ALLOWED " level info
add chain inet {TABLE} after_filter {{ type filter hook input priority 10; policy accept; }}
add rule inet {TABLE} after_filter {p} counter comment "cp.post.all"
add rule inet {TABLE} after_filter {a} counter comment "cp.post.approved"
"""
def check_filter(ip):
    before=run("ufw","status","verbose").stdout
    assert "Status: active" in before and "deny (incoming)" in before
    assert any("18768/udp" in line and str(ip) in line and "ALLOW" in line for line in before.splitlines()),"approved rule missing"
    rows=json.loads(run("nft","-j","list","ruleset").stdout).get("nftables",[])
    assert any((c:=x.get("chain")) and c.get("hook")=="input" and c.get("policy")=="drop" and c.get("prio")==0 and c.get("family") in ("ip","inet") for x in rows),"expected input filter not found"
def ensure(ip):
    rules=json.loads(run("nft","-j","list","tables").stdout).get("nftables",[])
    exists=any((t:=x.get("table")) and t.get("family")=="inet" and t.get("name")==TABLE for x in rules)
    if not exists:
        check_filter(ip);rules=rule_text(ip)
        run("nft","-c","-f","-",data=rules)
        run("nft","-f","-",data=rules)
        try:atomic(RUN/"epoch",str(time.time_ns()).encode(),0o640)
        except BaseException:
            run("nft","delete","table","inet",TABLE,check=False);raise
        return True
    if not (RUN/"epoch").is_file():atomic(RUN/"epoch",str(time.time_ns()).encode(),0o640)
    return False
def counters(rows):
    out={}
    for row in rows:
        r=row.get("rule")
        if not r:continue
        label=r.get("comment")
        if label in {"cp.pre.all","cp.pre.approved","cp.post.all","cp.post.approved"}:
            c=[e["counter"] for e in r.get("expr",[]) if "counter" in e]
            assert label not in out and len(c)==1 and isinstance(c[0].get("packets"),int)
            out[label]=c[0]["packets"]
    assert len(out)==4,"observer counters missing"
    return out
def sample_records(lines):
    result=[]
    for line in lines.splitlines():
        try:
            q=json.loads(line);msg=q.get("MESSAGE","")
            if not isinstance(msg,str) or "DPT=18768" not in msg:continue
            tag="other" if "CP18768_OTHER " in msg else "approved_ip" if "CP18768_ALLOWED " in msg else None
            if not tag:continue
            found=re.search(r"\bSRC=([^\s]+)",msg)
            if not found:continue
            ip=str(ipaddress.ip_address(found.group(1)))
            sport=re.search(r"\bSPT=(\d+)",msg)
            t=dt.datetime.fromtimestamp(int(q["__REALTIME_TIMESTAMP"])/1e6,dt.timezone.utc).isoformat(timespec="milliseconds")
            result.append({"ts":t,"source":ip,"source_port":int(sport.group(1)) if sport else None,"class":tag})
        except (ValueError,TypeError,KeyError,OverflowError):continue
    return result[-32:]
def snapshot():
    ip=ipaddress.IPv4Address(json.loads(CFG.read_text())["approved_ipv4"])
    ensure(ip)
    rows=json.loads(run("nft","-j","list","table","inet",TABLE).stdout)["nftables"]
    c=counters(rows)
    logs=run("journalctl","-k","--since","2 minutes ago","-n","100","--grep","CP18768_(OTHER|ALLOWED) ","--output=json","--no-pager",check=False)
    pre=c["cp.pre.all"];post=c["cp.post.all"];pa=c["cp.pre.approved"];qa=c["cp.post.approved"]
    data={"status":"ok","ts":utc(),"epoch":(RUN/"epoch").read_text(),"approved_ipv4":str(ip),"pre_total":pre,"post_total":post,"pre_approved":pa,"post_approved":qa,"pre_other":max(0,pre-pa),"post_other":max(0,post-qa),"samples":sample_records(logs.stdout) if logs.returncode==0 else [],"samples_status":"ok" if logs.returncode==0 else "unavailable","sampled":True}
    atomic(RUN/"snapshot.json",json.dumps(data,separators=(",",":")).encode(),0o640,grp.getgrnam(GROUP).gr_gid)
    return data
def verify_service(key,with_audit=False):
    c=http.client.HTTPConnection("127.0.0.1",18767,timeout=4)
    try:
        c.request("GET","/__connection_probe/summary?nonce="+"0"*32,headers={"Authorization":"Bearer "+key})
        r=c.getresponse();data=json.loads(r.read(65536))
        assert r.status==200
        if with_audit:assert data.get("audit",{}).get("firewall",{}).get("status")=="ok"
    finally:c.close()
def install(old,new):
    token=os.environ["WAN_DIAG_KEY"];ip=ipaddress.IPv4Address(os.environ["WAN_DIAG_IPV4"])
    assert os.getuid()==0 and re.fullmatch("[0-9a-f]{64}",token) and ip.is_global
    assert DEST.read_bytes()==old.read_bytes(),"existing probe source differs"
    assert not any(p.exists() for p in (SCRIPT,CFG,UNIT,TIMER,DROP,RUN)),"existing audit install; stop"
    try:grp.getgrnam(GROUP)
    except KeyError:pass
    else:raise RuntimeError("existing audit group; stop")
    assert not any((t:=x.get("table")) and t.get("family")=="inet" and t.get("name")==TABLE for x in json.loads(run("nft","-j","list","tables").stdout)["nftables"]),"existing observer table; stop"
    check_filter(ip);verify_service(token);compile(new.read_text(),str(DEST),"exec")
    run("nft","-c","-f","-",data=rule_text(ip))
    created=[];own_table=False;switched=False;group=False;made_run=False
    def create(path,data,mode=0o644):
        assert not path.exists()
        atomic(path,data,mode);created.append(path)
    old_data=DEST.read_bytes()
    try:
        run("groupadd","--system",GROUP);group=True;gid=grp.getgrnam(GROUP).gr_gid
        RUN.mkdir(mode=0o750);made_run=True;os.chown(RUN,0,gid)
        if not DROP.parent.exists():DROP.parent.mkdir(mode=0o755)
        create(SCRIPT,pathlib.Path(__file__).read_bytes());create(CFG,json.dumps({"approved_ipv4":str(ip)}).encode(),0o640)
        create(UNIT,SERVICE.encode());create(TIMER,TIMERTEXT.encode())
        create(DROP,("[Service]\nSupplementaryGroups="+GROUP+"\n").encode())
        own_table=ensure(ip);assert own_table
        snapshot()
        run("systemctl","daemon-reload")
        switched=True;run("systemctl","stop","connection-probe.service")
        atomic(DEST,new.read_bytes())
        run("systemctl","start","connection-probe.service")
        for i in range(15):
            try:verify_service(token,True);break
            except (OSError,ValueError,AssertionError):
                if i==14:raise
                time.sleep(.3)
        run("systemctl","enable","--now",TIMER.name)
        print("UDP_OBSERVER_PASS")
    except BaseException:
        run("systemctl","disable","--now",TIMER.name,check=False)
        if switched:
            run("systemctl","stop","connection-probe.service",check=False);atomic(DEST,old_data)
        for p in reversed(created):
            if p.is_file():p.unlink()
        if own_table:run("nft","delete","table","inet",TABLE,check=False)
        if made_run and RUN.is_dir():
            for p in (RUN/"epoch",RUN/"snapshot.json"):
                if p.is_file():p.unlink()
            RUN.rmdir()
        run("systemctl","daemon-reload",check=False)
        if switched:run("systemctl","start","connection-probe.service");verify_service(token)
        if group:run("groupdel",GROUP,check=False)
        raise
if __name__=="__main__":
    if sys.argv[1]=="collect":snapshot()
    elif sys.argv[1]=="install":install(pathlib.Path(sys.argv[2]),pathlib.Path(sys.argv[3]))
    else:raise ValueError("unknown action")
