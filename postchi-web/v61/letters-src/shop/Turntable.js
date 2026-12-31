import {drawProduct} from './Product3D.js';

export const restingYaw=-.28;
const tau=2*Math.PI;
const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));

export function turntable(button,flip,reduced,showFallback){
 const canvas=button.querySelector('canvas'),image=button.querySelector('img'),label=flip.querySelector('span');
 const gesture=button.getRootNode().querySelector('#gesture');
 let item,drag,animation,raf,timer,previous,yaw,velocity,side;
 function queue(){
  clearTimeout(timer);
  if(item&&!raf)raf=requestAnimationFrame(paint);
 }
 function paint(now){
  raf=0;
  if(!item)return;
  const dt=Math.max(0,Math.min(now-previous,70));
  previous=now;
  if(animation){
   const {from,distance,time,ms}=animation;
   const p=Math.max(0,Math.min((now-time)/ms,1));
   yaw=from+distance*p*p*(3-2*p);
   if(p===1)animation=null;
  }else if(!drag&&velocity){
   const friction=Math.exp(-dt*.0054);
   yaw+=velocity*(1-friction)/.0054;
   velocity*=friction;
   if(Math.abs(velocity)<.00008)velocity=0;
  }
  const moving=!!(animation||velocity||drag);
  const reverse=Math.cos(yaw)<0;
  const ready=drawProduct(canvas,item.key,yaw);
  if(reverse!==side){
   side=reverse;
   label.textContent=side?'表面を見る':'裏面を見る';
   if(!ready)showFallback(image,item,side);
  }
  gesture.hidden=!ready;
  image.hidden=ready;
  if(moving&&!drag)queue();
  else if(!ready||(!reduced&&!reverse))timer=setTimeout(queue,ready?75:400);
 }
 function rotate(distance,ms){
  velocity=0;
  if(reduced){yaw+=distance;animation=null}
  else animation={time:performance.now(),from:yaw,distance,ms};
  queue();
 }
 function flipSide(){
  const target=(Math.floor(yaw/Math.PI+.5)+1)*Math.PI;
  rotate(target-yaw,830);
 }
 flip.onclick=flipSide;
 button.onclick=e=>{if(!e.detail)flipSide()};
 button.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();
   rotate(e.key==='ArrowLeft'?-Math.PI/6:Math.PI/6,220);
  }
 };
 button.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  button.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,last:e.clientX,time:e.timeStamp,from:yaw,moved:false};
  velocity=0;animation=null;
 };
 button.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x;
  if(!drag.moved&&Math.abs(dx)<4)return;
  drag.moved=true;
  // Match the home device: one revolution across 94% of the projected square.
  const factor=tau/(button.clientWidth*.94);
  yaw=drag.from+dx*factor;
  const sample=(e.clientX-drag.last)*factor/Math.max(8,e.timeStamp-drag.time);
  velocity=Math.max(-.022,Math.min(.022,.45*velocity+.55*sample));
  drag.time=e.timeStamp;drag.last=e.clientX;queue();
 };
 button.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag;drag=null;
  if(!d.moved){flipSide();return}
  if(reduced||e.timeStamp-d.time>85)velocity=0;
  queue();
 };
 button.onpointercancel=button.onlostpointercapture=e=>{
  if(drag?.id===e.pointerId){velocity=0;drag=null;queue()}
 };
 function stop(){
  cancelAnimationFrame(raf);clearTimeout(timer);raf=0;
  drag=animation=item=null;velocity=0;
 }
 return {
  start(it,lifting){
   stop();
   item=it;side=null;
   canvas.width=canvas.height=Math.min(1080,Math.ceil(button.clientWidth*Math.max(2,devicePixelRatio)));
   image.hidden=true;
   previous=performance.now();
   yaw=lifting&&!reduced?restingYaw:0;
   if(yaw)animation={time:previous,from:yaw,distance:-yaw,ms:720};
   paint(previous);
  },
  returnToShelf(){
   drag=null;rotate(delta(yaw,restingYaw),520);
  },
  stop
 };
}
