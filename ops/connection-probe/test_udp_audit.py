import json, unittest
import udp_audit as a
class Audit(unittest.TestCase):
    def test_rule(self):
        x=a.rule_text("8.8.8.8")
        self.assertIn("priority -10",x);self.assertIn("priority 10",x)
        self.assertEqual(x.count("policy accept"),2)
        self.assertNotIn(" drop",x);self.assertNotIn("reject",x)
        self.assertEqual(x.count("udp dport 18768"),7)
        self.assertEqual(x.count("limit rate 6/minute"),3)
        with self.assertRaises(AssertionError):a.rule_text("192.168.1.1")
    def test_counts(self):
        labels=["cp.pre.all","cp.pre.approved","cp.post.all","cp.post.approved"]
        self.assertEqual(a.counters([{"rule":{"comment":k,"expr":[{"counter":{"packets":i}}]}} for i,k in enumerate(labels)]),dict(zip(labels,range(4))))
        with self.assertRaises(AssertionError):a.counters([])
    def test_sample(self):
        rows=[{"MESSAGE":"CP18768_OTHER IN=eth0 SRC=198.51.100.3 SPT=1234 DPT=18768 LEN=61","__REALTIME_TIMESTAMP":"1760000010000000"},{"MESSAGE":"CP18768_OTHER SRC=198.51.100.3 DPT=18769","__REALTIME_TIMESTAMP":"1760000010000000"},{"MESSAGE":"unrelated SRC=198.51.100.3 DPT=18768","__REALTIME_TIMESTAMP":"1760000010000000"}]
        result=a.sample_records("\n".join(map(json.dumps,rows)));self.assertEqual(len(result),1);self.assertEqual(result[0]["source"],"198.51.100.3");self.assertEqual(result[0]["class"],"other");self.assertNotIn("MESSAGE",result[0])
if __name__=="__main__":unittest.main()
