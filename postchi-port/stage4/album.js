import {records,dateOK,card,add} from './presentation.js';

const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>';
const years=[2026,2027];
function grant(port){
 try{
  const g=port.current();
  if(!document.hidden&&typeof g?.revision==='string'&&g.revision.trim()&&
      Number.isSafeInteger(g.expiresAt)&&g.expiresAt>Date.now())
   return {revision:g.revision,expiresAt:g.expiresAt};
 }catch{}
 return null;
}

// A disposable read-only display. Navigation and all authorization stay with the host.
export function createAlbum(port){
 let active=null,dead=false;
 const disabled={open:()=>false,close(){},destroy(){}};
 if(!port||['current','subscribe','readYear'].some(k=>typeof port[k]!=='function'))return disabled;
 function close(){
  const s=active;if(!s)return;
  active=null;
  clearTimeout(s.timer);s.controller.abort();
  s.clear?.();
  if(s.dialog.open)s.dialog.close();
  s.host.remove();
 }
 function destroy(){
  if(dead)return;
  dead=true;close();unsubscribe();
 }
 let unsubscribe;
 try{unsubscribe=port.subscribe(close)}catch{return disabled}
 if(typeof unsubscribe!=='function')return disabled;
 function open(year){
  if(dead||active||!years.includes(year))return false;
  const initial=grant(port);if(!initial)return false;
  const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
  const dialog=add(root,'dialog','month-feed');
  dialog.setAttribute('aria-labelledby','month-title');
  const controller=new AbortController(),signal=controller.signal;
  const s=active={host,dialog,controller};
  function valid(){
   if(active!==s||signal.aborted)return false;
   const g=grant(port);
   if(!g||g.revision!==initial.revision||g.expiresAt!==initial.expiresAt){close();return false}
   return active===s;
  }
  function expiry(){
   if(valid())s.timer=setTimeout(expiry,Math.min(2147483647,Math.max(1,initial.expiresAt-Date.now())));
  }
  const listen=(el,key,fn)=>el.addEventListener(key,fn,{signal});
  const onClose=()=>{if(active===s)close()};
  const css=document.createElement('link');
  css.rel='stylesheet';css.href=new URL('album.css',import.meta.url).href;
  listen(css,'error',onClose);
  listen(document,'visibilitychange',()=>{if(document.hidden)onClose()});
  listen(window,'pagehide',onClose);
  listen(window,'blur',onClose);
  listen(dialog,'cancel',onClose);listen(dialog,'close',onClose);
  const urls=new Set();
  let rows=[],month=0,drag=null,animation;
  dialog.innerHTML=`<header class="months">
   <button type="button" class="years" aria-label="年の選択に戻る">${arrow}本棚</button>
   <h2 id="month-title" aria-live="polite"></h2>
   <div class="steps"><button type="button" aria-label="前の月" disabled>${arrow}</button>
   <button type="button" aria-label="次の月" disabled>${arrow}</button></div>
   <div class="ticks" aria-hidden="true"></div></header>
   <div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>`;
  const $=sel=>dialog.querySelector(sel),heading=$('h2'),view=$('.month-view'),list=$('.entries');
  const [prev,next]=dialog.querySelectorAll('.steps button'),offsets=new Map();
  heading.textContent=year+'年';
  function clearPage(){
   animation?.cancel();animation=drag=null;
   list.replaceChildren();
   for(const url of urls)URL.revokeObjectURL(url);
   urls.clear();
  }
  s.clear=()=>{rows=[];offsets.clear();clearPage();dialog.replaceChildren()};
  function render(direction){
   if(!valid())return;
   clearPage();heading.replaceChildren();add(heading,'small','',year+'年');heading.append(month+'月');
   prev.disabled=month===1;next.disabled=month===12;
   const ticks=$('.ticks');ticks.replaceChildren();
   for(let i=1;i<=12;i++)add(ticks,'i',i===month?'now':rows.some(r=>r.month===i)?'filled':'');
   const visible=rows.filter(r=>r.month===month);
   view.classList.toggle('vacant',!visible.length);
   for(const row of visible)card(list,row,urls,valid);
   if(!visible.length){
    const quiet=add(list,'div','quiet');
    add(quiet,'span').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20v14H2zM2 5l10 9L22 5"/></svg>';
    add(quiet,'p','',rows.length?'この月の記録はありません':'この年の記録はありません');
   }
   view.scrollTop=offsets.get(month)??0;
   if(direction&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    animation=list.animate([{opacity:.4,transform:'translateX('+direction*12+'px)'},{opacity:1,transform:'none'}],{duration:185,easing:'ease-out'});
  }
  function move(to){
   if(!valid()||!month||!Number.isInteger(to)||to<1||to>12||to===month)return;
   const dir=Math.sign(to-month),focused=root.activeElement;
   offsets.set(month,view.scrollTop);month=to;
   try{render(dir)}catch{onClose();return}
   if(focused?.disabled)view.focus({preventScroll:true});
  }
  listen($('.years'),'click',onClose);
  listen(prev,'click',()=>move(month-1));listen(next,'click',()=>move(month+1));
  listen(dialog,'keydown',e=>{
   if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)return;
   const to={ArrowLeft:month-1,ArrowRight:month+1,Home:1,End:12}[e.key];
   if(!Number.isInteger(to)&&!['Backspace','Escape'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   if(!e.repeat){if(Number.isInteger(to))move(to);else onClose()}
  });
  listen(view,'pointerdown',e=>{
   drag=null;const rect=view.getBoundingClientRect();
   if(!e.isPrimary||e.button!==0||e.clientX-rect.left<14||rect.right-e.clientX<14)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,top:view.scrollTop};view.setPointerCapture(e.pointerId);
  });
  function track(e){
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.abs(view.scrollTop-drag.top)>3||(Math.hypot(dx,dy)>=10&&Math.abs(dx)<Math.abs(dy)*1.45)){drag=null;return}
   return dx;
  }
  listen(view,'pointermove',track);
  listen(view,'pointerup',e=>{
   const dx=track(e);drag=null;
   if(Math.abs(dx)>=Math.max(42,view.clientWidth*.14))move(month-Math.sign(dx));
  });
  for(const type of ['pointercancel','lostpointercapture'])listen(view,type,()=>{drag=null});
  listen(css,'load',async()=>{
   if(!valid())return;
   try{
    dialog.showModal();view.focus({preventScroll:true});
    if(!valid())return;
    const result=await port.readYear(year,signal);
    if(!valid())return;
    if(result?.year!==year||result.revision!==initial.revision||!Array.isArray(result.records))return onClose();
    rows=records(result.records,year);
    const today=result.today;
    month=dateOK(today)&&Number(today.slice(0,4))===year?Number(today.slice(5,7)):rows.at(-1)?.month??1;
    if(valid())render(0);
   }catch{onClose()}
  });
  expiry();
  if(active!==s)return false;
  root.prepend(css);document.body.append(host);return true;
 }
 return {open,close,destroy};
}

