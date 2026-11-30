/* STAR protocol revision 4. The service runs the selected provider; no local voice substitution. */
(function(root){
'use strict';
function request({endpoint='wss://speech.seedy.cc/',voice,text,signal,timeoutMs=90000,WebSocketImpl=root.WebSocket}){
 return new Promise((resolve,reject)=>{
 let url;try{url=new URL(endpoint);if(url.protocol==='https:')url.protocol='wss:';if(url.protocol==='http:')url.protocol='ws:';if(!['wss:','ws:'].includes(url.protocol)||url.username||url.password)throw Error('Use a ws:// or wss:// STAR server URL.')}catch(e){reject(e);return}
 if(signal?.aborted){reject(Error('Online voice request cancelled.'));return}let socket,done=false,timer;
 const abort=()=>finish(Error('Online voice request cancelled.'));
 function finish(error,value){if(done)return;done=true;clearTimeout(timer);signal?.removeEventListener('abort',abort);try{socket?.close()}catch{}error?reject(error):resolve(value)}
 try{socket=new WebSocketImpl(url.href);socket.binaryType='arraybuffer'}catch(e){reject(e);return}
 timer=setTimeout(()=>finish(Error('The online voice service timed out. Try again later or select a local voice.')),timeoutMs);signal?.addEventListener('abort',abort,{once:true});
 socket.onopen=()=>{let payload={user:4};if(voice){if(!text?.trim())return finish(Error('Type text to speak.'));if(/[\r\n<>]/.test(voice))return finish(Error('Invalid online voice name.'));payload.request=voice+': '+text;payload.id='voiceeditor'}socket.send(JSON.stringify(payload))};
 socket.onerror=()=>finish(Error('Could not connect to the online MacinTalk service. Local voices remain available.'));
 socket.onclose=()=>{if(!done)finish(Error('The online voice service disconnected before returning audio.'))};
 socket.onmessage=event=>{try{
  if(typeof event.data==='string'){let data=JSON.parse(event.data);if(data.error||data.warning)return finish(Error('Online voice: '+(data.error||data.warning)));if(!voice&&Array.isArray(data.voices))return finish(null,data.voices.filter(v=>typeof v==='string'));return}
  let data=event.data;if(!(data instanceof ArrayBuffer)||data.byteLength<3)throw Error('Invalid STAR audio response.');let view=new DataView(data),len=view.getUint16(0,true);if(!len||len+2>=data.byteLength||data.byteLength>25*1024*1024)throw Error('Invalid STAR audio payload.');let meta=new TextDecoder().decode(new Uint8Array(data,2,len));if(meta[0]==='{')JSON.parse(meta);finish(null,data.slice(len+2));
 }catch(e){finish(e)}};
 });
}
root.VoiceEditorSTAR={request};if(typeof module!=='undefined')module.exports={request};
})(typeof globalThis!=='undefined'?globalThis:this);
