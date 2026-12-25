import hashlib,hmac,http.client,importlib.util,json,pathlib,socket,struct,threading,time,unittest
import server
class Protocol(unittest.TestCase):
    def setUp(self):
        self.key=b"z"*32;self.p=server.Probe(self.key)
    def test_udp(self):
        nonce=b"x"*16;body=b"CD1"+nonce+struct.pack("!QH",int(time.time()),2)
        pkt=body+server.sign(self.key,body)
        self.assertIsNone(self.p.packet(pkt[:-1]+bytes([pkt[-1]^1])))
        r=self.p.packet(pkt);self.assertEqual(len(r[2]),len(pkt));self.assertEqual(r[2][:3],b"CD2")
        self.p.mark_sent(r[0],r[1]);self.assertEqual(self.p.summary(nonce.hex()),{"status":"ok","received":1,"sent":1})
        self.assertIsNone(self.p.packet(pkt))
        self.assertIsNone(self.p.packet(pkt,now=time.time()+60))
    def test_reverse_unprivileged(self):
        with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as sock:
            sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
        r=server.udp_reverse_trace('127.0.0.1',port,2)
        self.assertEqual(r['status'],'ok');self.assertTrue(r['reached']);self.assertIn('127.0.0.1',r['hops'][0]['ips'])
    def test_tcp_reverse_unprivileged(self):
        # Closed loopback port: synchronous refusal must never invent a hop.
        with socket.socket(socket.AF_INET,socket.SOCK_STREAM) as sock:
            sock.bind(('127.0.0.1',0))
        r=server.tcp_reverse_trace('127.0.0.1')
        self.assertIn(r['status'],('ok','no_reply'));self.assertTrue(all(h['ttl']>=1 for h in r['hops']))
        self.assertTrue(all(ip=='127.0.0.1' for h in r['hops'] for ip in h['ips']))
    def test_http(self):
        h=server.Bounded(("127.0.0.1",0),self.p);thread=threading.Thread(target=h.serve_forever,daemon=True);thread.start()
        try:
            def call(method,path,body=None,auth=True,headers=None):
                c=http.client.HTTPConnection("127.0.0.1",h.server_port,timeout=5)
                hdr=dict(headers or {})
                if auth:hdr["Authorization"]="Bearer "+self.key.hex()
                c.request(method,server.PREFIX+path,body=body,headers=hdr);r=c.getresponse();result=(r.status,r.read());c.close();return result
            self.assertEqual(call("GET","status",auth=False)[0],401)
            self.assertEqual(call("GET","status")[0],200)
            self.assertEqual(call("GET","down?bytes=25000001")[0],400)
            code,data=call("GET","down?bytes=5000000")
            self.assertEqual((code,len(data)),(200,5000000))
            blob=bytes(5000000)
            code,data=call("POST","up?bytes=5000000",blob)
            self.assertEqual((code,json.loads(data)["bytes"]),(200,5000000))
            self.assertEqual(call("GET","down?bytes=5000000")[0],429)
            self.assertEqual(call("GET","reverse",headers={"X-Connection-Source":"127.0.0.1"})[0],400)
        finally:h.shutdown();h.server_close();thread.join()
if __name__=="__main__":unittest.main()
