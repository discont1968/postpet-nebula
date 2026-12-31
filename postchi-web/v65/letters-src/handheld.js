import {lifeStudy} from './life-study/control.js';
import {attachDelivery} from './delivery/inbox.js';
import {createPicker} from './lcd-picker.js';
import {effects} from './sound/index.js';
import {createInteriors} from './family-swipe/interiors.js';
import art from '../dist/icons/data.js';
import {menuIcon} from './menu-icon.js';
import {createWallet} from './wallet.js';
import {makeShells} from './shells.js';
import sheet from './handheld.css';
import {svg} from '../dist/print/masters.js';
import {createCommunication} from './family-swipe/communication.js';
import {lcdPorts} from './lcd-ports.js';
import {visible,finishFor} from './family-swipe/devices.js';
const pixel=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+art[k][24]+'"/></svg>';
const choices=[['mail','お手紙'],['book','本棚'],['heart','ふれあい'],['people','通信'],['wallet','おさいふ']];
const caps=['SELECT','ENTER','BACK'];
export function createHandheld({detail,canvas,large,room,stage,reduced,paint,tap,hello,turn,face}){
 const style=document.createElement('style');style.textContent=sheet;document.head.append(style);
 const body=detail.querySelector('.turn'),close=detail.querySelector('.close');
 const node=(parent,tag,cls,html='')=>{const n=document.createElement(tag);n.className=cls;n.innerHTML=html;parent.append(n);return n};
 const panel=node(body,'div','hand-lcd');
 const pad=node(panel,'button','touch-room');
 pad.setAttribute('aria-label','液晶をタップでメニュー、ドラッグで部屋を回転');
 const menu=node(panel,'div','lcd-menu');
 const hints=node(menu,'span','lcd-title');hints.setAttribute('aria-live','polite');
 const icons=choices.map(([k,name],i)=>{
  const b=node(menu,'button','lcd-choice',menuIcon(k));b.dataset.item=k;b.setAttribute('aria-label',name);
  b.onclick=()=>{if(active&&!visitor&&!leaving)effects.menu();selected=i;execute()};return b;
 });
 const guide=node(body,'div','hardware');
 const keys=caps.map((title,i)=>{
  const b=node(guide,'button','cap-key','<i aria-hidden="true"></i><span>'+title+'</span>');
  b.setAttribute('aria-label',title+'　'+['選択','決定','戻る'][i]);return b;
 });
 const badge=node(detail,'button','hand-badge');
 const status=node(detail,'span','hand-status');status.setAttribute('role','status');
 let selected=0,active=false,cap=-1,visitor=0,showing=false,leaving=false,menuTimer,releaseTimer,entry,origin=0,drag,source,activation,showTimer;
 const viewport=stage.parentElement;
 const shells=makeShells({viewport,paint,reduced});
 const wallet=createWallet(panel,shells.watchBalance,pixel,()=>reveal(selected));
 const inbox=attachDelivery({detail,body,panel,pad,room,exit,hide,reveal,paint});
 const trial=lifeStudy({panel,pad,detail,paint,reveal,eligible:()=>active&&!visitor&&!leaving&&!showing&&!picker.visible&&!wallet.visible&&!link.busy});
 const picker=createPicker({panel,pixel,body,back:()=>reveal(selected),inbox,proceed:receive=>receive?inbox.start():execute(true)});
 const normalTitle=detail.getAttribute('aria-label');
 function notice(msg){status.textContent=msg;clearTimeout(showTimer);showTimer=setTimeout(()=>{status.textContent=''},1800)}
 function hide(){
  picker.close();wallet.close();pad.inert=false;
  clearTimeout(menuTimer);showing=false;menu.classList.remove('shown');menu.inert=true;menu.setAttribute('aria-hidden','true');
 }
 function reveal(index=0){
  if(!active||visitor||leaving)return;
  if(wallet.visible||picker.visible){picker.close();wallet.close();pad.inert=false;body.focus({preventScroll:true})}
  selected=index;showing=true;menu.inert=false;menu.setAttribute('aria-hidden','false');
  menu.classList.add('shown');hints.textContent=choices[index][1];
  icons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  clearTimeout(menuTimer);menuTimer=setTimeout(()=>{if(!menu.contains(document.activeElement))hide()},4100)
 }
 menu.addEventListener('focusout',()=>{if(showing)reveal(selected)});
 let guestTurn=0;
 function restoreRoom(){
  if(guestTurn)turn(-guestTurn);
  guestTurn=0;
 }
 const link=createCommunication({
  detail,body,panel,pad,badge,reduced,change:view,
  ready:()=>cap<0&&!body.hasAttribute('data-lean')
 });
 lcdPorts.people=link.open;
 function view(i){
  const device=visible.find(d=>d.id===i);
  if(i&&!device)return;
  const name=device?.name??'Nebula';
  restoreRoom();visitor=i;drag=null;
  detail.classList.toggle('guest',i!==0);
  badge.innerHTML=svg('back','a',18)+name+'の端末　・　閲覧中';badge.hidden=!i;
  detail.setAttribute('aria-label',name+'の端末');
  pad.setAttribute('aria-label',i?'閲覧のみ、ドラッグで部屋を回転':'液晶をタップでメニュー、ドラッグで部屋を回転');
  paint();
 }
 badge.onclick=e=>{
  if(e.isTrusted&&(visitor||link.busy))effects.menu();
  link.back();
 };
 document.querySelector('#family nav')?.addEventListener('click',e=>{
  if((visitor||link.busy||picker.visible||inbox?.busy)&&e.target.closest('button'))exit();
 });
 function openPicker(i,value){
  if(!active||visitor||leaving)return false;
  hide();selected=i;
  if(!picker.open(choices[i],value))return false;
  if(picker.visible){clearTimeout(activation);drag=null;pad.inert=true}
  return true
 }
 function execute(confirmed=false){
  if(!active||visitor||leaving)return;
  if(!confirmed&&selected<4){if(openPicker(selected))return}
  else hide();
  if(selected===0){
   const b=document.querySelectorAll('#family nav button')[1];
   if(b){exit(()=>{b.click();document.querySelector('#family').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})})}
  }else if(selected===1){
   const shelf=document.querySelector('.read-shelf');if(shelf)shelf.click();
  }else if(selected===2){hello()}
  else if(choices[selected][0]==='people')openPicker(3);
  else if(choices[selected][0]==='wallet'){
   clearTimeout(activation);drag=null;pad.inert=true;wallet.open();
   body.focus({preventScroll:true});
  }
 }
 function object(k){
  const i={receive:0,read:1,check:3}[k];if(i===undefined||visitor||picker.visible||wallet.visible)return false;
  selected=i;execute(true);return true
 }
 function action(i){
  if(!active||leaving)return;
  trial?.stop();clearTimeout(activation);
  if(link.busy){if(i===2)link.back();return}
  if(visitor){
   if(i===2)link.back();
   else notice('閲覧のみ　・　BACKで端末選択へ');
   return
  }
  if(inbox?.busy){inbox.key(i);return}
  if(picker.visible){picker.action(i);return}
  if(wallet.visible){reveal(i===0?(selected+1)%choices.length:selected);return}
  if(i===2){if(showing)hide();else exit();return}
  if(i===0){reveal(showing?(selected+1)%choices.length:0);return}
  if(!showing)reveal();else execute();
 }
 // A button's keeper and bezel stay still while its cap moves along -Z.
 let pointer=null,heldKey=null,depth=0,axisX=0,axisY=0,stroke=0,frame=0;
 const liveKey=()=>cap<0?-1:[cap,depth,axisX,axisY,!reduced];
 function renderDepth(d){
  depth=d;
  if(cap>=0)keys[cap].style.setProperty('--cap-stroke',Math.max(0,d));
  paint();
 }
 function drive(to,ms,done){
  cancelAnimationFrame(frame);
  const start=performance.now(),from=depth;
  if(reduced){renderDepth(to);done?.();return}
  function step(now){
   const u=Math.max(0,Math.min(1,(now-start)/ms));
   // Quick take-up, firm bottom stop. Release has gently damped spring travel.
   const k=to?1-(1-u)**3*(1+1.4*u):
    1-Math.exp(-6.7*u)*(Math.cos(8.25*u)+(6.7/8.25)*Math.sin(8.25*u));
   renderDepth(u===1?to:from+(to-from)*k);
   if(u<1)frame=requestAnimationFrame(step);else done?.();
  }
  frame=requestAnimationFrame(step);
 }
 // Aim relative to the position at contact. The moving key must not
 // cause feedback or disqualify a stationary fingertip near the rim.
 let contact;
 function inside(r,e){
  return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom
 }
 function aim(b,e){
  const {r,radius}=contact;
  const nx=e?(e.clientX-r.left-r.width/2)/radius:0,ny=e?(e.clientY-r.top-r.height/2)/radius:0;
  const divisor=Math.max(1,Math.hypot(nx,ny));axisX=nx/divisor;axisY=ny/divisor;
  b.style.setProperty('--shade-x',(axisX*.25+.1)+'cqw');
  b.style.setProperty('--shade-y',(axisY*.22+.35)+'cqw');
 }
 function press(i,e){
  if(!active||leaving)return;
  clearTimeout(releaseTimer);clearTimeout(activation);
  if(cap!==i){if(cap>=0)keys[cap].style.removeProperty('--cap-stroke');depth=0}
  clearTimeout(menuTimer);cap=i;stroke=performance.now();
  contact={r:keys[i].getBoundingClientRect(),radius:body.offsetWidth*.026};
  aim(keys[i],e);
  effects.begin(i,axisX,axisY);
  keys.forEach((key,j)=>key.classList.toggle('down',i===j));
  if(!reduced)navigator.vibrate?.(8);
  renderDepth(Math.max(.14,depth));drive(1,120)
 }
 function release(immediate=false){
  if(immediate)effects.cancel();
  pointer=null;heldKey=null;contact=null;clearTimeout(releaseTimer);
  if(cap<0)return;
  const done=()=>{keys[cap]?.style.removeProperty('--cap-stroke');cap=-1;depth=0;paint()};
  keys.forEach(b=>b.classList.remove('down'));
  if(immediate){cancelAnimationFrame(frame);done();return}
  // Even a short tap shows the travel. A held press never starts its own return.
  const wait=reduced?0:Math.max(0,96-(performance.now()-stroke));
  if(wait)releaseTimer=setTimeout(()=>drive(0,320,done),wait);
  else drive(0,320,done)
 }
 function finish(i,accept){
  effects.end(accept,reduced);
  release();if(accept)action(i);else if(showing)reveal(selected)
 }
 function abort(){if(pointer!==null||heldKey!==null||cap>=0)release(true);drag=null;if(showing)reveal(selected)}
 keys.forEach((b,i)=>{
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||pointer!==null||heldKey!==null||drag||leaving)return;
   e.preventDefault();pointer=e.pointerId;b.setPointerCapture(pointer);press(i,e);
  };
  b.onpointermove=e=>{
   if(cap!==i||pointer!==e.pointerId||!inside(contact.r,e))return;
   aim(b,e);paint()
  };
  b.onpointerup=e=>{
   if(cap!==i||pointer!==e.pointerId)return;
   finish(i,inside(contact.r,e)||inside(b.getBoundingClientRect(),e))
  };
  b.onlostpointercapture=b.onpointercancel=e=>{if(pointer===e.pointerId)abort()};
  b.oncontextmenu=e=>e.preventDefault();
  // A touch click after keyboard input can also have detail 0. Its
  // pointerup has already fired. Keep pointerless activation accessible.
  b.onclick=e=>{
   if(!e.pointerType&&e.detail===0&&pointer===null&&heldKey===null&&!drag){press(i);finish(i,true)}
  };
 });
 window.addEventListener('blur',abort);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)abort()});
 detail.addEventListener('focusout',e=>{if(heldKey!==null&&!detail.contains(e.relatedTarget))abort()});
 pad.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||pointer!==null||heldKey!==null||drag||leaving)return;
  clearTimeout(activation);pad.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,moved:false}
 };
 pad.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  if(Math.hypot(drag.x-e.clientX,drag.y-e.clientY)>6)drag.moved=true;
  if(drag.moved){
   trial?.stop();inbox?.stop();
   const delta=(e.clientX-drag.last)*Math.PI*2/pad.clientWidth;
   if(visitor)guestTurn+=delta;
   if(!visitor)hide();
   turn(delta);drag.last=e.clientX;
  }
 };
 pad.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  const d=drag;drag=null;if(d.moved)return;
  if(trial?.tap())return;if(inbox?.busy){inbox.key(1);return}
  if(visitor){notice('左右にドラッグで部屋を回転');return}
  // The room PC can open the same picker synchronously. Keep it alive.
  if(tap(e)){if(!picker.visible)hide();return}
  if(showing)hide();else reveal()
 };
 pad.onlostpointercapture=pad.onpointercancel=e=>{if(drag?.id===e.pointerId)drag=null};
 pad.onclick=e=>{if(!e.pointerType&&e.detail===0&&pointer===null&&heldKey===null&&!drag){if(trial?.tap())return;if(inbox?.busy){inbox.key(1);return}if(visitor)notice('左右にドラッグで部屋を回転');else reveal()}};
 detail.addEventListener('keydown',e=>{
  if(!active||leaving||e.altKey||e.metaKey||e.ctrlKey)return;
  if(link.busy){
   if(e.key==='Backspace'){e.preventDefault();if(!e.repeat)link.back()}
   return;
  }
  if(visitor&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
   e.preventDefault();
   const dx=e.key==='ArrowLeft'?-.19:.19;
   guestTurn+=dx;turn(dx);return;
  }
  let i=({ArrowLeft:0,ArrowRight:0,Backspace:2})[e.key];
  if(e.key==='Enter'||e.key===' '){
   if(keys.includes(e.target))i=keys.indexOf(e.target);
   else if(e.target===body||e.target===pad)i=1;else return;
  }
  if(i===undefined)return;
  e.preventDefault();if(e.repeat||pointer!==null||heldKey!==null||drag)return;
  heldKey=e.key;press(i);
 });
 detail.addEventListener('keyup',e=>{
  if(heldKey!==e.key||cap<0)return;
  e.preventDefault();finish(cap,true);
 });
 document.addEventListener('keydown',e=>{
  // A modal such as settings may live inside a separate shadow root.
  if(!active||e.key!=='Escape'||e.defaultPrevented||document.querySelector(':modal')||
     e.composedPath().some(node=>node.matches?.(':modal')))return;
  if(e.repeat){e.preventDefault();return}
  e.preventDefault();abort();action(2)
 });
 const zoomEase='cubic-bezier(.42,0,.18,1)';
 function fromDevice(){
  const r=stage.getBoundingClientRect(),v=detail.getBoundingClientRect();
  const scale=.95*r.height/body.offsetWidth;
  const dx=r.left+r.width/2-(v.left+v.width/2),dy=r.top+.475*r.height-(v.top+body.offsetTop+body.offsetHeight/2);
  const angle=canvas.style.transform.match(/rotate\(([-.0-9]+)deg/);
  return 'translate('+dx+'px,'+dy+'px) rotate('+(angle?.[1]||13)+'deg) scale('+scale+')';
 }
 function open(angle){
  origin=angle;active=true;leaving=false;selected=0;
  viewport.append(detail);
  detail.classList.add('playing');detail.setAttribute('aria-label','Nebulaの端末');
  viewport.classList.add('in-hand');stage.inert=true;
  detail.show();body.focus({preventScroll:true});
  close.hidden=false;badge.hidden=true;hide();
  source=fromDevice();
  entry=body.animate([{transform:source},{transform:'translate(0,0) rotate(0deg) scale(1)'}],
   {duration:reduced?0:1090,easing:zoomEase});
  activation=setTimeout(()=>{if(!visitor&&!showing&&!trial?.begin())reveal()},reduced?0:1100);
 }
 function exit(after){
  if(leaving||!active)return;
  trial?.stop();inbox?.stop();link.stop();hide();clearTimeout(activation);if(pointer!==null||heldKey!==null)abort();leaving=true;
  if(visitor){
   restoreRoom();visitor=0;close.hidden=false;badge.hidden=true;
   body.inert=false;detail.classList.remove('guest');paint();
  }
  const current=getComputedStyle(body).transform;
  entry?.cancel();viewport.classList.add('returning');
  face(origin,true);
  const out=body.animate([{transform:current},{transform:fromDevice()}],{duration:reduced?0:930,easing:'cubic-bezier(.4,0,.24,1)',fill:'forwards'});
  out.onfinish=()=>{if(!leaving)return;out.cancel();detail.close();reset();if(after)after()}
 }
 function reset(){
  if(!active)return;
  trial?.stop();inbox?.stop();link.stop();clearTimeout(activation);clearTimeout(showTimer);hide();release(true);entry?.cancel();
  viewport.classList.remove('in-hand','returning');stage.inert=false;
  document.body.append(detail);
  restoreRoom();pad.setAttribute('aria-label','液晶をタップでメニュー、ドラッグで部屋を回転');
  status.textContent='';leaving=active=false;drag=null;visitor=0;
  close.hidden=false;badge.hidden=true;body.inert=false;
  detail.classList.remove('playing','guest');detail.setAttribute('aria-label',normalTitle);
  face(origin);if(location.hash==='#play')history.replaceState(null,'','#device');
 }
 close.hidden=false;badge.hidden=true;hide();
 function roomOptions(id=visitor){return {visitor:id,createInteriors,finish:finishFor(id)}}
 return {shells,roomOptions,get coversRoom(){return trial?.covers||inbox?.coversRoom},get active(){return active},get cap(){return liveKey()},get visitor(){return visitor},open,exit,reset,object}
}
