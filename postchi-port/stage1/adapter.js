import {menuIcon} from '../v50/letters-src/menu-icon.js';
import {registerFace} from '../v50/letters-src/press-pose.js';
export {live} from './renderer.js';
const labels={mail:'お手紙',book:'本棚',heart:'ふれあい',people:'通信',wallet:'おさいふ'};
const create=(parent,tag,name,text='')=>{
 const el=document.createElement(tag);
 el.className=name;el.textContent=text;
 if(tag==='button')el.type='button';
 parent.append(el);return el;
};
export function connect({dialog,logo,logoURL,invalidate,actions={},members,ownsDevice}){
 const turn=dialog.querySelector('.turn'),canvas=turn.querySelector('canvas');
 if(!canvas||turn.hasAttribute('data-postchi')||typeof ownsDevice!=='function')throw Error('Check Postchi host');
 let canBrowse=members&&['list','canView','openReadOnly','subscribe'].every(k=>typeof members[k]==='function');
 let unsubscribe;
 if(canBrowse)try{
  unsubscribe=members.subscribe(()=>{if(initialized)reset()});
  canBrowse=typeof unsubscribe==='function';
 }catch{canBrowse=false}
 var initialized=false;
 const names=Object.keys(labels).filter(k=>k==='people'?canBrowse:typeof actions[k]==='function');
 const ac=new AbortController(),on=(n,k,f)=>n.addEventListener(k,f,{signal:ac.signal});
 const old=[logo.getAttribute('src'),logo.alt,logo.getAttribute('width'),logo.getAttribute('height')];
 const load=new Image();
 load.onload=()=>{if(!ac.signal.aborted){logo.src=load.src;logo.alt='Postchi';logo.width=load.naturalWidth;logo.height=load.naturalHeight}};
 load.src=logoURL;
 const face=create(turn,'div','pc-face'),screen=create(face,'div','pc-lcd');
 turn.dataset.postchi='';face.hidden=true;
 const icons=create(screen,'div','pc-icons'),reader=create(screen,'div','pc-reader'),title=create(screen,'span','pc-title');
 title.setAttribute('aria-live','polite');
 const prev=create(reader,'button','','‹'),name=create(reader,'button','pc-name'),next=create(reader,'button','','›');
 prev.setAttribute('aria-label','前の人');next.setAttribute('aria-label','次の人');
 const keys=create(face,'div','pc-keys');
 let selected=0,page='off',items=[],pos=0,query,closeView,idle,pointer,frame,stroke,held,delay;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const mine=()=>{try{return ownsDevice()===true}catch{return false}};
 const active=()=>!ac.signal.aborted&&dialog.open&&!face.hidden&&mine()&&!document.hidden;
 const buttons=names.map((key,i)=>{
  const b=create(icons,'button','');b.innerHTML=menuIcon(key);b.setAttribute('aria-label',labels[key]);
  on(b,'click',()=>{if(active()&&page==='menu'){selected=i;enter()}});return b;
 });
 function dismiss(){
  clearTimeout(idle);
  const request=query,dispose=closeView;
  query=closeView=null;items=[];pos=0;name.textContent='';page='off';
  icons.hidden=reader.hidden=title.hidden=true;
  request?.abort();dispose?.();
 }
 function menu(){
  dismiss();if(!active())return;
  page='menu';icons.hidden=title.hidden=false;
  title.textContent=labels[names[selected]];
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
  idle=setTimeout(()=>{if(page==='menu'&&!icons.contains(document.activeElement))dismiss()},4100);
 }
 function show(index){
  pos=index;name.textContent=items[pos]?.label||'閲覧先なし';
  name.disabled=!items.length;
  prev.disabled=next.disabled=items.length<2;
 }
 function step(n){if(page==='pick'&&items.length)show((pos+n+items.length)%items.length)}
 function fail(){dismiss();if(active()){page='notice';title.hidden=false;title.textContent='閲覧できません'}}
 async function browse(){
  dismiss();const q=query=new AbortController();page='wait';
  title.hidden=false;title.textContent='通信';
  try{
   const rows=await members.list(q.signal);
   if(q!==query||!active())return;
   const seen=new Set();
   items=rows.filter(v=>{
    if(!v||typeof v.id!=='string'||!v.id||seen.has(v.id)||typeof v.label!=='string'||!v.label.trim())return false;
    seen.add(v.id);return true;
   }).map(({id,label})=>({id,label}));
   reader.hidden=false;page='pick';show(0);
  }catch{if(q===query)fail()}
 }
 async function view(){
  const q=query,row=items[pos];
  if(!row||!active()||page!=='pick')return;
  page='wait';reader.hidden=true;
  try{
   const ok=await members.canView(row.id,q.signal);
   if(q!==query||!active())return;
   if(ok!==true)return fail();
   page='view';title.hidden=true;
   const end=()=>{if(query===q&&page==='view')menu()};
   const close=members.openReadOnly(row.id,q.signal,end);
   if(typeof close!=='function')return fail();
   if(q!==query)close();else closeView=close;
  }catch{if(q===query)fail()}
 }
 function enter(){
  if(!active())return;
  if(page==='pick')return view();
  if(page==='off'||page==='notice')return menu();
  if(page!=='menu')return;
  const key=names[selected];
  if(key==='people')return browse();
  dismiss();actions[key]();
 }
 function command(i){
  if(!active())return;
  if(i===2){
   if(page==='menu')dismiss();
   else if(page==='off')dialog.close();
   else menu();
  }else if(i===1)enter();
  else if(page==='pick')step(1);
  else if(page!=='view'&&page!=='wait'){if(page==='menu')selected=(selected+1)%names.length;menu()}
 }
 on(prev,'click',()=>step(-1));on(next,'click',()=>step(1));on(name,'click',view);
 function cancel(){
  pointer=held=stroke=null;
  clearTimeout(delay);cancelAnimationFrame(frame);registerFace(canvas,null);invalidate();
 }
 function move(target,ms){
  cancelAnimationFrame(frame);const start=performance.now(),from=stroke[1];
  function tick(now){
   const u=motion.matches?1:Math.min(1,Math.max(0,(now-start)/ms));
   const k=target?1-(1-u)**3*(1+1.4*u):1-Math.exp(-6.7*u)*(Math.cos(8.25*u)+(6.7/8.25)*Math.sin(8.25*u));
   stroke[1]=u===1?target:from+(target-from)*k;
   if(u<1)frame=requestAnimationFrame(tick);else if(!target)stroke=null;
   invalidate();
  }
  tick(start);
 }
 let started;
 function press(i,x=0,y=0){
  clearTimeout(idle);clearTimeout(delay);
  const d=Math.max(1,Math.hypot(x,y));
  started=performance.now();stroke=[i,.14,x/d,y/d,!motion.matches];move(1,120);
 }
 function release(i){
  pointer=held=null;
  delay=setTimeout(()=>{if(stroke)move(0,320)},motion.matches?0:Math.max(0,96-(performance.now()-started)));
  command(i);
 }
 ['SELECT','ENTER','BACK'].forEach((key,i)=>{
  const b=create(keys,'button','');create(b,'span','',key);
  on(b,'pointerdown',e=>{
   if(!active()||!e.isPrimary||e.button!==0||pointer||held)return;
   e.preventDefault();
   const r=b.getBoundingClientRect(),unit=turn.clientWidth*.026;
   b.setPointerCapture(e.pointerId);pointer={id:e.pointerId,r};
   press(i,(e.clientX-r.left-r.width/2)/unit,(e.clientY-r.top-r.height/2)/unit);
  });
  on(b,'pointerup',e=>{
   if(e.pointerId!==pointer?.id)return;
   const {r}=pointer;
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancel();else release(i);
  });
  for(const type of ['pointercancel','lostpointercapture'])on(b,type,e=>{if(e.pointerId===pointer?.id)cancel()});
  on(b,'click',e=>{if(active()&&!e.detail&&!e.pointerType&&!held&&!pointer){press(i);release(i)}});
 });
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','click'])
  on(face,type,e=>e.stopPropagation());
 on(dialog,'keydown',e=>{
  if(!active()||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='Escape'&&page!=='off'){e.preventDefault();if(!e.repeat){cancel();command(2)}return}
  if(e.target!==turn)return;
  const i=[' ','Enter','Backspace'].indexOf(e.key);
  if(i<0)return;
  e.preventDefault();if(e.repeat||pointer||held)return;
  held=e.key;press(i);
 });
 on(dialog,'keyup',e=>{if(held===e.key&&stroke){e.preventDefault();release(stroke[0])}});
 function reset(){
  face.hidden=true;dismiss();cancel();
 }
 on(dialog,'close',reset);on(window,'blur',reset);
 on(document,'visibilitychange',()=>{if(document.hidden)reset();else invalidate()});
 on(window,'focus',invalidate);
 initialized=true;
 return {
  sample(radians,available=true){
   const ok=available&&dialog.open&&names.length&&mine()&&!document.hidden&&Math.cos(radians)>.9999;
   if(ac.signal.aborted)return null;
   if(!ok){if(!face.hidden)reset();return null}
   if(face.hidden){face.hidden=false;menu()}
   return stroke;
  },
  reset,
  destroy(){
   if(ac.signal.aborted)return;
   ac.abort();if(canBrowse)unsubscribe();reset();face.remove();delete turn.dataset.postchi;
   ['src','alt','width','height'].forEach((a,i)=>old[i]===null?logo.removeAttribute(a):logo.setAttribute(a,old[i]));
  }
 };
}
