// Build from Whackintalk f99aa03625cccf16794aaaf2090a57caa24d85a5.
// Usage: npm install --no-save esbuild; node source/build-macintalk.cjs /path/to/whackintalk
const fs=require('fs'),path=require('path'),zlib=require('zlib'),esbuild=require('esbuild');
const root=path.resolve(process.argv[2]),file=path.join(root,'packages/core/src/g2p/cmudict.ts');let s=fs.readFileSync(file,'utf8');
const data=zlib.gunzipSync(fs.readFileSync(path.join(root,'packages/core/data/cmudict.gz'))).toString('utf8');
s=s.replace(/import .* from 'node:[^']+';\n/g,'');const a=s.indexOf('function candidatePaths'),b=s.indexOf('  const nl = text.indexOf',a);
if(a<0||b<0)throw Error('Use a clean checkout of the pinned upstream version.');
s=s.slice(0,a)+'function load(): void { if(entries)return; const text='+JSON.stringify(data)+';\n'+s.slice(b);fs.writeFileSync(file,s);
const entry=path.join(root,'browser.ts');fs.writeFileSync(entry,"export {speak,listVoices,getVoice,addPronunciation,clearPronunciations} from './packages/core/src/index';");
esbuild.buildSync({entryPoints:[entry],bundle:true,format:'iife',globalName:'MacTalk',target:'es2020',minify:true,outfile:path.join(__dirname,'../macintalk-recreation.js')});
