import {deviceRenderer} from '../../live.js';
import {ppArt} from 'pp-selected';
import panelCSS from '../panel.css';
import css from './swipe.css';
import {drawProduct} from '../shop/Product3D.js';
import {visible,canView,destination} from './devices.js';

const icon=name=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true">'+ppArt[name]+'</svg>';
const focus=node=>node.focus({preventScroll:true});
const tau=Math.PI*2;

export function createSwipe({detail,snap,color,reduced,select,zoom,home,exit}){
 const host=document.createElement('section');
 host.className='family-swipe';
 host.hidden=true;
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`
  <style>${panelCSS}\n${css}</style>
  <div class="bar">
   <button class="cap" id="back">${icon('back')}</button>
   <h2></h2>
   <button class="cap" id="close" aria-label="閉じて自分の端末に戻る">${icon('cross')}</button>
  </div>
  <section id="list" aria-label="サンプル端末の選択">
   <div id="strip"></div>
   <div id="meter" aria-hidden="true"><i id="slide"></i></div>
   <p class="ink" id="guide"></p>
   <p class="ink" id="empty">閲覧できる端末がありません</p>
  </section>
  <section id="inspect" hidden>
   <button class="held-shell" aria-label="端末を回転、タップで液晶を拡大" aria-describedby="how"><canvas width="1280" height="1280"></canvas></button>
   <p class="ink" id="how">左右にドラッグして端末を回す</p>
   <button id="zoom">${icon('zoom')} 液晶をのぞく</button>
  </section>`;
 detail.append(host);
 const $=q=>root.querySelector(q);
 const title=$('h2'),list=$('#list'),inspect=$('#inspect'),back=$('#back');
 const big=$('.held-shell'),canvas=$('.held-shell canvas'),strip=$('#strip'),slide=$('#slide');
 const zoomButton=$('#zoom');
 const count=visible.length;
 $('#empty').hidden=count!==0;
 $('#meter').hidden=count<2;
 $('#guide').textContent=count>1?'左右にスワイプ　·　タップで手に取る':count?'タップで手に取る':'';
 const models=visible.map((device,i)=>{
  const button=document.createElement('button');
  button.className='model';
  button.style.left=i*100+'%';
  button.style.setProperty('--tilt',device.id===3?'6deg':device.owner?'-5deg':'-6deg');
  button.innerHTML='<span><canvas></canvas>'+(device.owner?'':'<canvas class="lcd"></canvas>')+'</span><b class="ink"></b>';
  button.querySelector('b').textContent=device.owner?'自分':device.name;
  button.setAttribute('aria-label',device.name+(device.owner?'、自分の端末に戻る':'、閲覧のみ、手に取る')+'、'+(i+1)+' / '+count);
  // Pointer taps are matched on down/up below. Ignore a synthetic click
  // from a swipe or a hardware BACK release over the re-opened list.
  button.onclick=e=>{if(!e.pointerType&&!e.detail&&i===index)pick()};
  strip.append(button);
  return button;
 });
 let index=0,yaw=0,frame,timer,flight,pan,drag,press,guard=0;

 function stop(){
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  flight?.cancel();
  drag=pan=press=null;
 }
 function hide(){stop();host.hidden=true}
 function show(device){
  stop();
  host.hidden=false;
  list.hidden=!!device;
  inspect.hidden=!device;
  title.textContent=device?device.name+'の端末 · 閲覧のみ':'家族の端末';
  back.setAttribute('aria-label',device?'端末選択に戻る':'自分の端末に戻る');
  select(device?.id??0,title.textContent);
 }
 function exhibit(from=0){
  if(!deviceRenderer)return false;
  show();
  if(!from){
   const temp=document.createElement('canvas');
   temp.width=temp.height=420;
   visible.forEach(({id,owner},i)=>{
    const model=models[i];
    // Preserve the renderer's full output, even while the rail moves.
    // snap supplies a separate room for each permitted guest.
    const shell=model.querySelector('canvas'),key=color(id);
    if(shell.dataset.finish!==key){
     deviceRenderer(shell,0,false,-1,key);
     shell.dataset.finish=key;
    }
    if(!owner)snap(id,model.querySelector('.lcd'),temp);
   });
  }
  const pos=from?visible.findIndex(d=>d.id===from):Math.floor((count-1)/2);
  settle(Math.max(0,pos),false);
  if(!count)focus(back);
  return true;
 }
 function position(offset,ms=0){
  const transition=ms?'transform '+ms+'ms cubic-bezier(.18,.78,.2,1)':'none';
  strip.style.transition=slide.style.transition=transition;
  strip.style.transform='translate3d('+(-100*offset)+'%,0,0)';
  const progress=Math.min(1,Math.max(0,offset/Math.max(1,count-1)));
  slide.style.transform='translateX('+(progress*77/23*100)+'%)';
 }
 function settle(next,animate=true){
  index=next;
  pan=null;
  const ms=reduced||!animate?0:350;
  position(index,ms);
  guard=animate?performance.now()+(ms||155):0;
  models.forEach((model,i)=>{
   model.tabIndex=i===index?0:-1;
   if(i===index)model.removeAttribute('aria-hidden');
  });
  if(count)focus(models[index]);
  models.forEach((model,i)=>{if(i!==index)model.setAttribute('aria-hidden','true')});
 }
 list.onpointerdown=e=>{
  if(!count||pan||!e.isPrimary||e.button!==0)return;
  const {width:stride,left}=strip.getBoundingClientRect();
  const at=left-list.getBoundingClientRect().left;
  const start=(list.clientWidth/2-at)/stride;
  const target=models.indexOf(e.target.closest('.model'));
  list.setPointerCapture(e.pointerId);
  pan={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,t:e.timeStamp,v:0,
   blocked:performance.now()<guard,target,start,stride};
 };
 function moveList(e){
  const d=pan;
  if(d?.id!==e.pointerId)return;
  const dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.axis&&Math.hypot(dx,dy)>6)d.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
  if(d.axis!=='x'||count<2)return;
  if(e.clientX!==d.last){
   d.v=(e.clientX-d.last)/Math.max(8,e.timeStamp-d.t);
   d.t=e.timeStamp;d.last=e.clientX;
  }
  const offset=d.start-Math.max(-1,Math.min(1,dx/d.stride));
  const edge=Math.max(0,Math.min(count-1,offset));
  position(edge+.18*(offset-edge));
 }
 list.onpointermove=moveList;
 list.onpointerup=e=>{
  if(pan?.id!==e.pointerId)return;
  moveList(e);
  const d=pan;
  pan=null;
  if(d.axis==='x'&&count>1){
   const v=e.timeStamp-d.t<90?d.v:0;
   settle(destination(index,count,e.clientX-d.x,v,d.stride));
  }else if(!d.axis&&!d.blocked&&d.target>=0){
   if(d.target===index)pick();else settle(d.target);
  }
 };
 list.onlostpointercapture=list.onpointercancel=e=>{
  if(pan?.id===e.pointerId)settle(index);
 };
 list.onkeydown=e=>{
  if(!count||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   if(!e.repeat)settle(Math.max(0,Math.min(count-1,index+(e.key==='ArrowLeft'?-1:1))));
  }
 };

 function queue(){
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(render);
 }
 function render(){
  if(host.hidden||inspect.hidden)return;
  drawProduct(canvas,color(visible[index].id),yaw);
  canvas.style.visibility='';
  if(!reduced&&Math.cos(yaw)>.09)timer=setTimeout(queue,75);
 }
 function pick(){
  const device=visible[index];
  if(!canView(device)||list.hidden||pan)return;
  if(device.owner){home();return}
  const toy=models[index].querySelector('span');
  const source=toy.getBoundingClientRect(),width=toy.offsetWidth;
  show(device);
  yaw=device.id===3 ? .17 : -.17;
  big.style.setProperty('--tilt',models[index].style.getPropertyValue('--tilt'));
  // The shared room must repaint with the new guest before the first LCD copy.
  canvas.style.visibility='hidden';
  frame=requestAnimationFrame(()=>{
   render();
   if(reduced)return;
   const dest=big.getBoundingClientRect();
   const dx=source.left+source.width/2-dest.left-dest.width/2;
   const dy=source.top+source.height/2-dest.top-dest.height/2;
   flight=big.animate([{translate:dx+'px '+dy+'px',scale:String(width/dest.width)},
    {translate:'0px 0px',scale:'1'}],{duration:520,easing:'cubic-bezier(.22,.75,.18,1)'});
  });
  focus(big);
 }
 function enlarge(){
  const device=visible[index];
  if(inspect.hidden||!canView(device)||drag)return;
  zoom(device.id,big.getBoundingClientRect());
 }
 function rotate(angle){
  flight?.cancel();
  yaw=angle%tau;
  queue();
 }
 // A browser may suppress the compatibility click right after rotation.
 // Match the actual press instead, keeping keyboard activation separate.
 zoomButton.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag)return;
  press=e.pointerId;
  zoomButton.setPointerCapture(press);
 };
 zoomButton.onpointerup=e=>{
  if(press!==e.pointerId)return;
  press=null;
  const r=zoomButton.getBoundingClientRect();
  if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)enlarge();
 };
 zoomButton.onlostpointercapture=zoomButton.onpointercancel=()=>{press=null};
 zoomButton.onclick=e=>{if(!e.pointerType&&!e.detail)enlarge()};
 big.onclick=e=>{if(!e.pointerType&&!e.detail)enlarge()};
 big.onkeydown=e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();
  rotate(yaw+(e.key==='ArrowLeft'?-1:1)*Math.PI/6);
 };
 big.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||drag)return;
  big.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,moved:false};
 };
 function moveShell(e){
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x;
  if(Math.hypot(dx,e.clientY-drag.y)>6)drag.moved=true;
  if(drag.moved)rotate(drag.yaw+dx*tau/(big.clientWidth*.94));
 }
 big.onpointermove=moveShell;
 big.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  moveShell(e);
  const tap=!drag.moved;
  drag=null;
  if(tap)enlarge();
 };
 big.onpointercancel=big.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
 function cancel(){
  if(pan)settle(index);
  drag=press=null;
 }
 window.addEventListener('blur',cancel);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 back.onclick=()=>list.hidden?exhibit(visible[index].id):home();
 $('#close').onclick=()=>exit();
 return {exhibit,hide,back:()=>back.click()};
}
