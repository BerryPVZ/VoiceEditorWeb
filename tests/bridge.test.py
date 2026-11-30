import asyncio, importlib.util, json, pathlib, struct, unittest
p=pathlib.Path(__file__).resolve().parents[1]/'tools/star-http-bridge.py'
spec=importlib.util.spec_from_file_location('bridge',p);bridge=importlib.util.module_from_spec(spec);spec.loader.exec_module(bridge)
class Socket:
 def __init__(self,message,origin='https://berrypvz.github.io'):
  self.message=message;self.request=type('Request',(),{'headers':{'Origin':origin}})();self.sent=[];self.closed=False
 def __aiter__(self):return self
 async def __anext__(self):
  if self.message is None:raise StopAsyncIteration
  value=self.message;self.message=None;return json.dumps(value)
 async def send(self,value):self.sent.append(value)
 async def close(self,*args):self.closed=True
class Tests(unittest.IsolatedAsyncioTestCase):
 async def test_speech_and_metadata(self):
  bridge.fetch=lambda *args:b'RIFF original audio';s=Socket({'user':4,'request':'Fred Lion: Hello'});await bridge.handle(s);n=struct.unpack('<H',s.sent[0][:2])[0];self.assertEqual(s.sent[0][2+n:],b'RIFF original audio')
 async def test_voice_list(self):
  bridge.fetch=lambda *args:json.dumps({'voices':['Fred Lion','Agnes Tiger','Unknown']}).encode();s=Socket({'user':4});await bridge.handle(s);self.assertEqual(json.loads(s.sent[0])['voices'],['Fred Lion','Agnes Tiger'])
 async def test_arbitrary_proxy_rejected(self):
  s=Socket({'user':4,'request':'https://example.com: Hello'});await bridge.handle(s);self.assertIn('error',json.loads(s.sent[0]));s=Socket({'user':4},origin='https://unrelated.example');await bridge.handle(s);self.assertTrue(s.closed)
if __name__=='__main__':unittest.main()
