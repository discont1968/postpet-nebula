import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
const src='letters-src/room-study/',dest=process.argv[2]||'room-study-out',font='dist/line-seed/';
fs.mkdirSync(dest,{recursive:true});
const img=['B0','B1','B2','B3','C4','C5','arch','postchi-c'].map(s=>s+'.png').concat('chair.webp');
const data=file=>'data:'+(file.endsWith('.webp')?'image/webp':file.endsWith('.png')?'image/png':'font/woff2')+';base64,'+fs.readFileSync(file).toString('base64');
const legal=['node_modules/three/LICENSE',font+'OFL.txt'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const base=fs.readFileSync(src+'index.html','utf8')+'\n<!--\n'+legal+'\n-->\n';
const isSite=process.argv.includes('--site');
const bootstrap=`const q=new URLSearchParams(location.search);const app=HRoom.mountRoom(document.getElementById("room"),{role:q.has("visit")?"visitor":"owner",entry:q.has("store")?"store":"home"});window.addEventListener("pagehide",e=>{if(!e.persisted)app.destroy()},{once:true});`;
import {roomPlugin} from './study-build.mjs';
const config={entryPoints:[src+'ui.js'],bundle:true,globalName:'HRoom',format:'iife',charset:'utf8',minify:true,plugins:[roomPlugin],loader:{'.wasm':'binary','.css':'text'},write:false};
const bundle=(await build(config)).outputFiles[0].text;
if(process.argv.includes('--portable')){
 const embedded=Object.fromEntries(img.map(f=>[f,data(src+'assets/'+f)]));
 const fonts=fs.readFileSync(font+'type.css','utf8').replace(/url\(([^)]+)\)/g,(_,f)=>'url('+data(font+f)+')');
 const code=bundle+bootstrap.replace('{role:', '{images:'+JSON.stringify(embedded)+',role:');
 fs.writeFileSync(dest+'/Postchi-ROOM-H03.html',base.replace('<link rel="stylesheet" href="line-seed/type.css">',()=>'<style>'+fonts+'</style>').replace('<script src="room.js"></script>',()=>'<script>'+code.replaceAll('</script','<\\/script')+'</script>'));
}else if(isSite){
 // The independent route is the sole output. Absolute paths also resolve after slash redirects.
 const site=path.resolve('dist/letters/room-study'),prefix='/letters/room-study/';
 if(path.resolve(dest)!==site)throw Error('Use node letters-src/room-study/build.mjs dist/letters/room-study --site');
 fs.mkdirSync(site+'/assets',{recursive:true});
 for(const file of img)fs.copyFileSync(src+'assets/'+file,path.join(site,'assets',file));
 const entry=bootstrap.replace('{role:', '{returnToLetters:true,assetBase:"'+prefix+'assets/",role:');
 const program=bundle+entry;
 const html=base.replace('href="line-seed/type.css"','href="/letters/line-seed.css"')
  .replace('src="room.js"','src="'+prefix+'room.js?v=h03"');
 fs.writeFileSync(site+'/room.js',program);
 fs.writeFileSync(site+'/index.html',html);
 fs.writeFileSync(site+'.html',html);
}else{
 fs.cpSync(font,dest+'/line-seed',{recursive:true});fs.mkdirSync(dest+'/assets',{recursive:true});
 for(const file of img)fs.copyFileSync(src+'assets/'+file,path.join(dest,'assets',file));
 fs.writeFileSync(dest+'/room.js',bundle+bootstrap);fs.writeFileSync(dest+'/index.html',base);
}
