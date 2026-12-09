const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),dsp=html.match(/<script id="dsp"[^>]*>([\s\S]*?)<\/script>/)[1];
const e=new Function('postMessage','let onmessage;'+dsp+';return {video2006Audio,applyExtra,renderFilters}')( ()=>{} );
const rms=a=>Math.sqrt(a.reduce((s,v)=>s+v*v,0)/a.length);
(async()=>{
for(const sr of [8000,22050,44100,48000]){
const n=sr,signal=Float32Array.from({length:n},(_,i)=>.4*Math.sin(2*Math.PI*440*i/sr)),right=Float32Array.from(signal,v=>v*.5),input=[signal,right],before=signal.slice();
const out=await e.applyExtra(input,'video2006',{target:120},sr);
assert(out.every(a=>a.length===n&&a.every(v=>Number.isFinite(v)&&Math.abs(v)<=.981)));
assert.deepEqual(out[0],out[1]);assert.deepEqual(signal,before);assert(rms(out[0])>.03);assert.notDeepEqual(out[0],signal);
assert.deepEqual(out,e.video2006Audio(input,sr),'deterministic');
assert(e.video2006Audio([new Float32Array(n)],sr)[0].every(v=>v===0),'silence stays silent');
if(sr>=22050){let high=Float32Array.from({length:n},(_,i)=>.4*Math.sin(2*Math.PI*6500*i/sr));assert(rms(e.video2006Audio([high],sr)[0])<rms(out[0])*.12,'high frequencies removed');}
const p={bpm:120,target:120,pitch:0,swing:50,beatOffset:0,div:8,scene:{enabled:true,amount:0,config:{extra:'video2006'}}};
assert.deepEqual(await e.renderFilters(input,p,sr),input,'zero amount bypass');
p.scene.amount=100;assert.deepEqual(await e.renderFilters(input,p,sr),out,'preset reaches renderer');
p.scene.amount=50;let half=await e.renderFilters(input,p,sr);assert(Math.abs(half[0][500]-(input[0][500]+out[0][500])*.5)<1e-6,'amount blends');
}
for(const n of [0,1,17,128,257])assert(e.video2006Audio([new Float32Array(n)],44100)[0].length===n);
assert(html.includes("'20p / 2006 Video','Vintage'"));
console.log('2006 video filter: rates, silence, levels, mono, duration, input preservation, spectral cutoff and preset blending PASS');
})().catch(e=>{console.error(e);process.exitCode=1});
