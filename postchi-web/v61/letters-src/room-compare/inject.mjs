// Letters build only. Preserve the application, ride/portrait and visitor paths in the shared sources.
import fs from 'node:fs';
import path from 'node:path';
const read=f=>fs.readFileSync(f,'utf8');
function edit(s,a,b){
 if(s.split(a).length!==2)throw Error('H05: recheck upstream hook '+a);
 return s.replace(a,()=>b)
}
export function compareEntry(source){
 let s=edit(source,'let roomClock=0',`const compare=mountRoomProbe(stage.parentElement,()=>{needsFrame=true;schedule()});
 let roomClock=0`);
 s=edit(s,'...hand?.roomOptions()','...hand?.roomOptions(),compare:!hand?.visitor&&compare?.state');
 s=edit(s,'const detailView=detail.open;',`const detailView=detail.open;
 compare?.sync(!!(studio||hand?.visitor||ridingNow()||transition||detailView&&!hand?.active));`);
 return "import {mountRoomProbe} from '../letters-src/room-compare/probe.js';\n"+s
}
export function compareRenderer(b,transformBehavior=source=>source){
 b.onLoad({filter:/[/\\]behavior\.js$/},x=>{
  if(x.path!==path.resolve('behavior.js'))return;
  return {contents:edit(transformBehavior(read(x.path)),'return {id:c.id,x,z,yaw,action','return {roomFrom:c.from,roomTo:c.to,roomProgress:dist,id:c.id,x,z,yaw,action')}
 });
 b.onLoad({filter:/room-study[/\\]classic\.js$/},x=>{
  // The test uses only the shipped default H03 fixtures. Exclude the store and the editor.
  const src=read(x.path),init=src.slice(src.indexOf('function setUp({'),src.indexOf('export function customize'));
  const start=init.indexOf('   if(!pieces.has(p.id))'),end=init.indexOf('   const m=pieces.get(p.id)');
  if(start<0||end<start)throw Error('Review H03 fixture adapter');
  return {contents:"import {ConeGeometry} from 'three';import {slots} from './model.js';const world=n=>(n-6)*.75;export "+init.slice(0,start)+init.slice(end)}
 });
 b.onLoad({filter:/[/\\]room\.js$/},x=>{
  if(x.path!==path.resolve('room.js'))return;
  let s=read(x.path);
  const sub=(a,v)=>s=edit(s,a,v);
  // Both sets of scenery share one geometry arena, one skeleton per pet and one WASM framebuffer.
  sub(' const decor=new Group(),actors=new Group();',` const actors=new Group();
 function buildDecor(expanded){
 const decor=new Group(),actors=new Group();`);
  const floor=s.slice(s.indexOf(' const tile=group(decor)'),s.indexOf(' function jewel('));
  sub(floor,' const tile=group(decor),N=expanded?12:8,E=(N-8)*.375;\n'+floor.slice(floor.indexOf(' box(tile'))
   .replaceAll('6.07','6.07+2*E').replaceAll('<8','<N').replaceAll('-3.5','-(N-1)/2')
   .replaceAll('5.97','5.97+2*E').replaceAll('3.028*i','(3.028+E)*i')
   .replaceAll('3.032*i','(3.032+E)*i').replaceAll('j-4','j-N/2'));
  sub(' // Each pet has',` if(expanded){
   setUp({decor,left,right,lowLeft,lowRight,tile,jewels,couch,desk,shelf,post,flag,basket,globe,lamp,plant,arch,obj,group,box,cyl,ball,shadow,tube,shape})({layout:fresh()});
   ping.position.x=desk.position.x+.23;ping.position.z=lowRight.position.z+desk.position.z;
  }
  return {decor,effects:actors,left,right,pc,couch,tile,shelf,desk,plant,jewels,lamp,ping,dreams,rod,stars,post}
 }
 const current=buildDecor(false),couch=current.couch;
 let alternative;
 // Each pet has`);
  sub('  span=9.25;',`  const test=!visitor&&options.compare;
  const expanded=!!test?.expanded,aligned=!!test?.aligned;
  const {decor,effects,left,right,pc,couch,tile,shelf,desk,plant,jewels,lamp,ping,dreams,rod,stars,post}=
    expanded?(alternative??=buildDecor(true)):current;
  span=expanded&&!test.equal?13.875:9.25;`);
  sub('const life=options.life||ambient.sample','const original=options.life||ambient.sample');
  sub('  const phase=life.phase;',`  const life=compareMotion(original,expanded,aligned,az);
  const phase=life.phase;`);
  sub("const lightKey=phase+'/'+(finish||'home');","const lightKey=phase+'/'+(finish||'home')+'/'+Number(expanded);");
  sub('if(options.createInteriors&&!applyInterior)','if(!expanded&&options.createInteriors&&!applyInterior)');
  sub('applyInterior?.(finish);','if(!expanded)applyInterior?.(finish);');
  sub("const key=W+'/'+angle+'/'+lightKey;","const key=W+'/'+angle+'/'+lightKey+'/'+span;");
  sub('2.44+.68*sin(a)*k','post.position.x+.68*sin(a)*k');
  sub('2.44+.68*cos(a)*k','post.position.z+.68*cos(a)*k');
  sub('  pets.forEach((p,i)=>p.tick',`  for(let i=1;i<4;i++)pets[i].root.scale.setScalar((expanded||aligned)?bodyScale:normalScale[i]);
  pets.forEach((p,i)=>p.tick`);
  sub('r:size/span,h:size*','r:root.scale.x/span,h:root.scale.x*');
  sub('return {root,point,tick(t,speaking,az)','return {root,point,doze,tick(t,speaking,az)');
  sub('  draw(actors);',`  if(expanded||aligned)placeFriends(pets,expanded,aligned,az);
  draw(effects);draw(actors);`);
  sub("of [['receive',2.44","of expanded?starTargets(pc.visible,left.visible,right.visible):[['receive',2.44");
  return {contents:`import {setUp} from './letters-src/room-study/classic.js';
import {fresh} from './letters-src/room-study/model.js';
import {compareMotion,placeFriends,starTargets,normalScale,bodyScale} from './letters-src/room-compare/layout.js';\n`+s};
 })
}
