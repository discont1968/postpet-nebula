// Adapt the shipped v26 originals at build time. No copy of the poster or private art.
import {readFileSync} from 'node:fs';
const read=name=>readFileSync('dist/'+name,'utf8');
function between(s,a,b){
 const start=s.indexOf(a),end=s.lastIndexOf(b);
 if(start<0||end<=start)throw Error('Check archived insert boundaries: '+a);
 return s.slice(start,end);
}
function swap(s,pairs){
 for(const [from,to] of pairs){
  if(!s.includes(from))throw Error('Archived insert changed: '+from);
  s=s.replaceAll(from,to);
 }
 return s;
}
export function inserts(b){
 b.onLoad({filter:/dist\/(paper|reference-r01)\/index\.html$/},({path})=>({
  loader:'text',contents:between(readFileSync(path,'utf8'),'<header>','<script')
 }));
 b.onLoad({filter:/dist\/paper\/panel\.css$/},()=>({
  loader:'text',contents:read('paper/panel.css').split('\n').filter(l=>l.includes('.sample')||l.startsWith('.extras')).join('\n')
 }));
 // Each reader has its own drawing context. Tiny covers need only the reverse side.
 b.onLoad({filter:/dist\/paper\/print\.js$/},()=>({contents:
  'export function printer(){'+swap(read('paper/print.js'),[
   ['export async','async'],['new URL(src,',"new URL('../paper/'+src,"],
   ['printing(id)','printing(id,preview=false)'],
   ['let a=sheet','let a;if(!preview){const poster=id===2?await load("model.png"):null;a=sheet'],
   ["ctx.drawImage(await load('model.png'),","ctx.drawImage(poster,"],
   ['let b=sheet','}let b=sheet'],
   ['C,id===2?1:1.5);\n if(id===1)booklet(true);',"C,preview ? .5 : id===2?1:1.5);\n if(id===1)booklet(true);"],
   ['const texture=c','if(preview)return b;const texture=c']
  ])+'\nreturn {ready,printing}}'
 }));
 b.onLoad({filter:/dist\/paper\/panel\.js$/},()=>({contents:
  "import {printer} from './print.js';const prints=[];export async function samples(el){const {ready,printing}=printer();await ready();"+
  swap(between(read('paper/panel.js'),'const cards=','initPanel({initial:'),[
   ['await prepared;',''],["if(!c.isConnected)return;","if(!el.open||!c.isConnected)return;"],
   [between(read('paper/panel.js'),'let a=(await printing(i)).back;','let t=document.createElement'),"let b=await printing(i,true);let a=b;"]
  ])
 }));
 b.onLoad({filter:/dist\/paper\/main\.js$/},()=>({contents:
  "import {printer} from './print.js';export async function paper(root,item,signal,fail){const {ready,printing}=printer();"+
  swap(between(read('paper/main.js'),'const $=','window.onresize='),[
   ['document.getElementById','root.getElementById'],['document.querySelectorAll','root.querySelectorAll'],
   ['cache={},',''],['let a=await(cache[i]??=printing(i));if(n!==version)return;', 'let a=await printing(i);if(signal.aborted||n!==version)return;'],
   ['show(i)});','show(i).catch(fail)});'],
   ['if(reduced.matches){amount=goal;render();return}', 'if(reduced.matches){cancelAnimationFrame(raf);raf=last=0;amount=goal;resize();return}'],
   ['let n=++version;','pointers.clear();moved=true;let n=++version;'],
   ['canvas.onpointerup=e=>{','canvas.onpointerup=e=>{if(!pointers.has(e.pointerId))return;'],
   ['let action=goal?', "root.getElementById('chapters').hidden=id!==1||!goal;let action=goal?"]
  ])+
  "window.addEventListener('resize',()=>{px=py=0;resize()},{signal});signal.addEventListener('abort',()=>{version++;cancelAnimationFrame(raf);tex=frame=depth=null});"+
  "resize();await ready();if(signal.aborted)return;await show(item);if(!signal.aborted&&id===item&&!goal)requestAnimationFrame(()=>{if(!signal.aborted&&id===item&&!goal)toggle()});}"
 }));
 b.onLoad({filter:/dist\/reference-r01\/viewer\.mjs$/},()=>({contents:
  "import book from './edition.mjs';export function technical(root,signal){"+
  swap(between(read('reference-r01/viewer.mjs'),'const by=',"addEventListener('resize'"),[
   ['document.getElementById','root.getElementById'],['src="device.svg"', 'src="../reference-r01/device.svg"']
  ])+
  "window.addEventListener('resize',draw,{signal});signal.addEventListener('abort',()=>cancelAnimationFrame(frame));draw();requestAnimationFrame(()=>{if(!signal.aborted)change(1)});}"
 }));
}
