// Read-only LCD transfer. The destination keeps the normal live room, renderer
// and shell. Only the outgoing surface is captured, after the key springs back.
import sheet from './communication.css';
import {visible,canView} from './devices.js';

const ease='cubic-bezier(.42,0,.18,1)';
const arrival=870,total=arrival+1090;
const allowed=id=>visible.find(d=>d.id===id&&d.id!==0&&!d.owner&&!d.invited&&canView(d));
const focus=el=>el.focus({preventScroll:true});

export function createCommunication({detail,body,panel,pad,badge,reduced,change,ready}){
 const style=document.createElement('style');
 style.textContent=sheet;document.head.append(style);
 const picker=panel.querySelector('.lcd-picker');
 let current,waiting=false,frame,outgoing;
 const animations=[];
 const play=(element,keys,duration)=>{
  const a=element.animate(keys,{duration,fill:'both',id:'communication'});
  animations.push(a);
  return a;
 };
 function clearFlight(){
  waiting=false;cancelAnimationFrame(frame);
  for(const a of animations){a.onfinish=null;a.cancel()}
  animations.length=0;
  outgoing?.remove();outgoing=null;
  detail.removeAttribute('data-communicating');
  badge.removeAttribute('aria-label');
  body.inert=false;
 }
 function stop(){
  clearFlight();current=null;
 }
 function back(){
  if(!current)return;
  const {restore}=current;
  stop();change(0);
  picker.hidden=false;pad.inert=true;
  restore();
  if(!reduced)body.animate([{opacity:.45},{opacity:1}],{duration:180,easing:'ease-out'});
 }
 function snapshot(){
  const layer=document.createElement('div'),holder=document.createElement('div');
  layer.className='lcd-departure';holder.className='lcd-source';
  layer.inert=true;layer.setAttribute('aria-hidden','true');
  const source=body.cloneNode(true),originals=body.querySelectorAll('canvas');
  source.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
  source.querySelectorAll('canvas').forEach((canvas,i)=>{
   canvas.getContext('2d').drawImage(originals[i],0,0);
  });
  const grid=document.createElement('div');
  grid.className='lcd-grid';
  source.querySelector('.hand-lcd').append(grid);
  holder.append(source);layer.append(holder);detail.append(layer);
  outgoing=layer;
  return {source,grid};
 }
 function arrive(request){
  if(request!==current)return;
  if(!allowed(request.demoId)){back();return}
  clearFlight();
  change(request.demoId);
  focus(body);
 }
 function begin(request){
  if(current!==request)return;
  if(!allowed(request.demoId)){back();return}
  // Preserve J's original choice and restore callback. Do not call hide()
  // while viewing the guest, including when dragging the guest's room.
  if(reduced){picker.hidden=true;pad.inert=false;arrive(request);return}
  const {source,grid}=snapshot();
  picker.hidden=true;pad.inert=false;
  change(request.demoId);
  detail.setAttribute('data-communicating','');
  badge.lastChild.textContent=' 取り消す';
  badge.setAttribute('aria-label','通信を取り消す');
  focus(badge);
  const height=detail.clientHeight/body.offsetWidth;
  const small=Math.min(.48,height*.658),peak=Math.max(1.86,height/.239);
  play(outgoing,[{maskPosition:'0px 0px'},{maskPosition:'0px -96px'}],200);
  play(source.querySelector(':scope > canvas'),[{opacity:1},{opacity:0}],465);
  play(source.querySelector('.hardware'),[{opacity:1},{opacity:0}],185);
  play(source,[{transform:'scale(1)',easing:ease},{transform:'scale('+peak+')'}],845);
  play(grid,[{opacity:0},{opacity:1}],235);
  play(outgoing,[{opacity:1},{opacity:1,offset:.54},{opacity:0}],arrival);
  const enter=play(body,[
   {transform:'scale(.19)',opacity:0},
   {transform:'scale(.19)',opacity:0,offset:175/total,easing:'cubic-bezier(.33,.04,.16,1)'},
   {transform:'scale(.305)',opacity:1,offset:432/total,easing:'cubic-bezier(.22,.68,.18,1)'},
   {transform:'scale('+small+')',opacity:1,offset:arrival/total,easing:ease},
   {transform:'scale(1)',opacity:1}
  ],total);
  enter.onfinish=()=>arrive(request);
 }
 function open(request){
  if(current||request.panel!==panel||!allowed(request.demoId)||!picker||picker.hidden||
    picker.dataset.key!=='people'||!detail.open){request.restore();return}
  current=request;waiting=true;
  body.inert=true;
  const start=()=>{
   if(request!==current)return;
   if(!ready()){frame=requestAnimationFrame(start);return}
   begin(request);
  };
  if(reduced)start();else frame=requestAnimationFrame(start);
 }
 // Ignore a compatibility click that follows a drag, cancelled touch or
 // a hardware button release over a newly restored choice.
 let pointer;
 picker.addEventListener('pointerdown',e=>{
  if(e.isPrimary&&picker.dataset.key==='people')
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,button:e.target.closest('button')};
 });
 picker.addEventListener('pointermove',e=>{
  if(pointer?.id===e.pointerId&&Math.hypot(pointer.x-e.clientX,pointer.y-e.clientY)>8)pointer=null;
 });
 picker.addEventListener('pointercancel',()=>pointer=null);
 picker.addEventListener('click',e=>{
  if(picker.dataset.key!=='people')return;
  const start=pointer;pointer=null;
  if((e.pointerType||e.detail)&&start?.button!==e.target.closest('button')){
   e.preventDefault();e.stopImmediatePropagation();
  }
 },true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&waiting)back()});
 return {open,stop,back,get busy(){return waiting}};
}
