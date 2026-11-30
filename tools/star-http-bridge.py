#!/usr/bin/env python3
"""Optional loopback bridge: STAR WebSocket client -> public STAR HTTP API.
Run: python3 -m pip install websockets
     python3 tools/star-http-bridge.py
Set the editor STAR URL to ws://127.0.0.1:8766/ on this same computer.
Only the public speech.seedy.cc API is contacted; this is not an arbitrary proxy.
"""
import asyncio, json, re, struct, urllib.parse, urllib.request
import websockets

API='https://speech.seedy.cc'
VOICE=re.compile(r'^(Agnes|Albert|Alex|BadNews|Bahh|Bells|Boing|Bruce|Bubbles|Cellos|Deranged|Fred|GoodNews|Hysterical|Junior|Kathy|Organ|Princess|Ralph|Trinoids|Vicki|Victoria|Whisper|Zarvox) (Lion|Snow Leopard|Leopard|Tiger)$')
limit=asyncio.Semaphore(3)
def fetch(path,query=None):
    url=API+path+('?' + urllib.parse.urlencode(query) if query else '')
    req=urllib.request.Request(url,headers={'User-Agent':'VoiceEditorWeb-STAR-Bridge/1.0'})
    with urllib.request.urlopen(req,timeout=45) as response:
        data=response.read(25*1024*1024+1)
        if len(data)>25*1024*1024:raise ValueError('Voice response exceeds 25 MB')
        return data
async def handle(socket):
    origin=socket.request.headers.get('Origin','')
    if origin and urllib.parse.urlparse(origin).hostname not in ('berrypvz.github.io','localhost','127.0.0.1'):
        await socket.close(1008,'Origin is not the editor');return
    async for raw in socket:
        try:
            msg=json.loads(raw)
            if msg.get('user',0)<4:raise ValueError('STAR revision 4 required')
            line=msg.get('request')
            if line is None:
                data=json.loads(await asyncio.to_thread(fetch,'/voices'))
                await socket.send(json.dumps({'voices':[v for v in data.get('voices',[]) if VOICE.fullmatch(v)]}));continue
            if not isinstance(line,str):raise ValueError('One speech line per request')
            voice,sep,text=line.partition(': ')
            if not sep or not VOICE.fullmatch(voice) or not 1<=len(text)<=2600:raise ValueError('Invalid Mac voice or text length')
            async with limit:audio=await asyncio.to_thread(fetch,'/synthesize',{'voice':voice,'text':text})
            if not audio.startswith((b'RIFF',b'FORM',b'OggS',b'ID3',b'\xff')):raise ValueError('The service returned no recognized audio')
            meta=json.dumps({'id':'1_1'}).encode();await socket.send(struct.pack('<H',len(meta))+meta+audio)
        except Exception as error:
            await socket.send(json.dumps({'error':str(error)}))
async def main():
    async with websockets.serve(handle,'127.0.0.1',8766,max_size=16000):
        print('STAR HTTP bridge ready at ws://127.0.0.1:8766/ (loopback only).')
        await asyncio.Future()
if __name__=='__main__':asyncio.run(main())
