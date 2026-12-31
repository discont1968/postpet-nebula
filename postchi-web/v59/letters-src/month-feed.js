import css from './month-feed.css';
import {day} from './memory.js';
import {effects} from './sound/index.js';

// The month is a lens over the source records. No additional album database.
export function createMonthFeed({overlay,entries,card,icon}){
 const sheet=document.createElement('style');
 sheet.textContent=css;
 const page=document.createElement('section');
 page.hidden=true;
 page.className='month-feed';
 page.setAttribute('aria-labelledby','month-title');
 page.innerHTML='<div class="months">'+
  '<button type="button" class="years" aria-label="年の選択に戻る">'+icon('back')+'</button>'+
  '<h2 id="month-title" aria-live="polite" aria-atomic="true"></h2>'+
  '<div class="steps"><button type="button" aria-label="前の月">'+icon('back')+'</button>'+
  '<button type="button" aria-label="次の月">'+icon('next')+'</button></div>'+
  '<div class="ticks" aria-hidden="true"></div></div>'+
  '<div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>';
 overlay.append(sheet,page);
 const $=s=>page.querySelector(s);
 const view=$('.month-view'),list=$('.entries'),back=$('.years');
 const [prev,next]=page.querySelectorAll('.steps button');
 const positions=new Map();
 let state,year,restore,drag,transition;
 const monthOf=m=>Number(m.date.slice(5,7));
 function remember(){state.offsets.set(state.month,view.scrollTop)}
 function render(direction=0){
  transition?.cancel();
  const items=entries(year),month=state.month;
  const marked=new Set(items.map(monthOf));
  const group=items.filter(m=>monthOf(m)===month);
  $('#month-title').textContent=year+'年'+month+'月';
  prev.disabled=month===1;next.disabled=month===12;
  $('.ticks').innerHTML=Array.from({length:12},(_,i)=>
   '<i class="'+(i+1===month?'now':marked.has(i+1)?'filled':'')+'"></i>').join('');
  view.classList.toggle('vacant',!group.length);
  list.innerHTML=group.length?group.map(m=>card(m,true)).join(''):
   '<div class="quiet"><span aria-hidden="true">'+icon('post')+'</span><p>'+
   (items.length?'この月の手紙はありません':'この年の手紙はまだありません')+'</p></div>';
  view.scrollTop=state.offsets.get(month)??0;
  if(direction&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   transition=list.animate([{opacity:.4,transform:'translateX('+direction*12+'px)'},{opacity:1,transform:'none'}],
     {duration:185,easing:'ease-out'});
  }
 }
 function move(to){
  drag=null;
  if(!state||page.hidden||to===state.month||to<1||to>12)return;
  const direction=Math.sign(to-state.month),focused=overlay.activeElement;
  remember();state.month=to;render(direction);
  if(focused?.disabled)view.focus({preventScroll:true});
  effects.paper();
 }
 prev.onclick=()=>move(state.month-1);
 next.onclick=()=>move(state.month+1);
 back.onclick=leave;
 function keys(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!state)return;
  const to={ArrowLeft:state.month-1,ArrowRight:state.month+1,Home:1,End:12}[e.key];
  const exit=['Escape','Backspace','GoBack','BrowserBack'].includes(e.key);
  if(!Number.isInteger(to)&&!exit)return;
  e.preventDefault();e.stopPropagation();
  if(e.repeat)return;
  if(exit)leave();else move(to);
 }
 // Native pan-y owns the scroll. Once a gesture starts vertically it stays so.
 view.addEventListener('pointerdown',e=>{
  drag=null;
  const rect=view.getBoundingClientRect();
  if(!e.isPrimary||e.button!==0||e.clientX-rect.left<14||rect.right-e.clientX<14)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,top:view.scrollTop};
  view.setPointerCapture(e.pointerId);
 });
 function track(e){
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.abs(view.scrollTop-drag.top)>3||
    (Math.hypot(dx,dy)>=10&&Math.abs(dx)<Math.abs(dy)*1.45)){drag=null;return}
  return dx;
 }
 view.addEventListener('pointermove',track);
 view.addEventListener('pointerup',e=>{
  const dx=track(e);drag=null;
  if(Math.abs(dx)>=Math.max(42,view.clientWidth*.14))move(state.month-Math.sign(dx));
 });
 for(const type of ['pointercancel','lostpointercapture']){
  view.addEventListener(type,()=>{drag=null});
 }
 // One same-URL history entry per visit. Months are in-page state. Keep the
 // handheld mounted (including its view angle), but out of the focus order.
 let visit=0,token,resume,leaving=false,paused=[],locked;
 function finish(){
  if(!state)return;
  remember();transition?.cancel();
  const done=restore;
  state=drag=restore=null;
  document.removeEventListener('keydown',keys,true);
  page.hidden=true;list.replaceChildren();
  for(const el of paused)el.inert=false;
  paused=[];
  if(!locked)document.documentElement.classList.remove('pp-panel-open');
  leaving=false;done?.();
 }
 function leave(){
  if(!state||leaving)return;
  if(token&&history.state?.postchiAlbum===token){
   leaving=true;
   try{history.back();return}catch{/* restricted history */}
  }
  finish();
 }
 window.addEventListener('popstate',e=>{
  if(!token)return;
  if(e.state?.postchiAlbum!==token){finish();return}
  if(!state)resume?.();
 });
 function refresh(){
  if(page.hidden||!state)return;
  remember();render();
 }
 return {refresh,open({year:selected,restore:done,onBack,resume:again}){
  if(state)return;
  year=String(selected);
  const today=day(),last=entries(year).at(-1);
  state=positions.get(year)??{month:year===today.slice(0,4)?Number(today.slice(5,7)):last?monthOf(last):1,offsets:new Map()};
  positions.set(year,state);
  restore=done;resume=again;
  onBack?.(leave);
  if(!token||history.state?.postchiAlbum!==token){
   token=performance.timeOrigin+'-'+(++visit);
   try{history.pushState({...history.state,postchiAlbum:token},'')}
   catch{token=null}
  }
  locked=document.documentElement.classList.contains('pp-panel-open');
  document.documentElement.classList.add('pp-panel-open');
  paused=[...document.body.children].filter(el=>el!==overlay.host&&!el.inert&&!el.matches('style,script,link'));
  for(const el of paused)el.inert=true;
  document.addEventListener('keydown',keys,true);
  page.hidden=false;render();
  view.focus({preventScroll:true});
 }};
}
