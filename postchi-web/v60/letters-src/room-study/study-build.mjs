// Instrument the v49 module IN MEMORY only, for this entry point.
// The original camera, sky, lamps, AO, meshes, shadows and rasterizer stay in one source.
import fs from 'node:fs';
import path from 'node:path';
export const roomPlugin={name:'h03',setup(build){
 build.onLoad({filter:/[/\\]room\.js$/},({path:file})=>{
  if(file!==path.resolve('room.js'))return;
  let s=fs.readFileSync(file,'utf8');
  function sub(a,b){
   if(s.split(a).length!==2)throw Error('Review upstream room changes: '+a);
   s=s.replace(a,()=>b);
  }
  sub('makeRoom(out)','makeRoom(out,variant,session)');
  sub("await (await fetch('room.wasm?m=12')).arrayBuffer()",'roomWasm');
  sub('await WebAssembly.instantiate(roomWasm)','await (session.ready??=WebAssembly.instantiate(roomWasm))');
  const floor=s.slice(s.indexOf(' const tile=group(decor)'),s.indexOf(' function jewel('));
  sub(floor,' const tile=group(decor),N=variant===2?12:8,E=(N-8)*.375;\n'+floor.slice(floor.indexOf(' box(tile'))
   .replaceAll('6.07','6.07+2*E').replaceAll('<8','<N').replaceAll('-3.5','-(N-1)/2')
   .replaceAll('5.97','5.97+2*E').replaceAll('3.028*i','(3.028+E)*i')
   .replaceAll('3.032*i','(3.032+E)*i').replaceAll('j-4','j-N/2'));
  sub(' let span=9.25,previous',` const adapter=customize({variant,decor,actors,cat,pets,left,right,lowLeft,lowRight,tile,jewels,couch,desk,shelf,post,flag,basket,globe,lamp,plant,arch,obj,group,box,cyl,ball,shadow,tube,shape});
 let span=9.25,previous`);
  sub('  span=9.25;','  span=options.span;adapter.apply(options);');
  sub("const lightKey=phase+'/'+(finish||'home');","const lightKey=phase+'/'+span+'/'+JSON.stringify(options.layout);");
  sub('  draw(actors);','  adapter.pose(options);draw(actors);');
  return {contents:"import roomWasm from './dist/letters/room.wasm';import {customize} from './letters-src/room-study/classic.js';\n"+s,resolveDir:path.dirname(file),loader:'js'};
 });
}};
