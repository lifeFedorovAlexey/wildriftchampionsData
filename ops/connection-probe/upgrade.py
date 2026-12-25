#!/usr/bin/env python3
import http.client, json, os, pathlib, re, subprocess, sys, time
DEST=pathlib.Path("/opt/connection-probe/server.py")
UNIT="connection-probe.service"
def run(*cmd):
    r=subprocess.run(cmd,capture_output=True,text=True,timeout=30)
    if r.returncode:raise RuntimeError(cmd[0]+" failed")
def check(key):
    c=http.client.HTTPConnection("127.0.0.1",18767,timeout=3)
    try:
        c.request("GET","/__connection_probe/status",headers={"Authorization":"Bearer "+key})
        r=c.getresponse();assert r.status==200 and json.loads(r.read())["protocol"]==1
    finally:c.close()
def main():
    token=os.environ.get("WAN_DIAG_KEY","")
    if os.getuid()!=0 or not re.fullmatch("[0-9a-f]{64}",token):raise RuntimeError("credential or permission")
    old,new=map(pathlib.Path,sys.argv[1:3])
    assert DEST.read_bytes()==old.read_bytes(),"existing code differs; stop"
    candidate=DEST.with_name("server.next")
    backup=DEST.with_name("server.previous")
    assert not candidate.exists() and not backup.exists()
    compile(new.read_text(),str(DEST),"exec")
    candidate.write_bytes(new.read_bytes());candidate.chmod(0o644)
    run("systemctl","stop",UNIT)
    os.replace(DEST,backup);os.replace(candidate,DEST)
    try:
        run("systemctl","start",UNIT)
        for _ in range(10):
            try:check(token);break
            except (OSError,AssertionError):time.sleep(.3)
        else:raise RuntimeError("new service check failed")
    except BaseException:
        run("systemctl","stop",UNIT);os.replace(backup,DEST);run("systemctl","start",UNIT);check(token);raise
    backup.unlink()
    print("PROBE_UPGRADE_PASS")
if __name__=="__main__":main()
