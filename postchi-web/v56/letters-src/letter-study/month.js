// M04r month navigation, scoped to the study clock and current viewer.
// A separate modal keeps the existing shelf and its focus in place.
function createStudyMonths({entries,card,icon,jump}){
 const modal=document.createElement('dialog');
 modal.className='month-feed';
 modal.setAttribute('aria-labelledby','month-title');
 const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>';
 modal.innerHTML='<div class="months">'+
  '<button type="button" class="years" aria-label="年の選択に戻る">'+arrow+'本棚</button>'+
  '<h2 id="month-title" aria-live="polite" aria-atomic="true"></h2>'+
  '<div class="steps"><button type="button" aria-label="前の月">'+arrow+'</button>'+
  '<button type="button" aria-label="次の月">'+arrow+'</button></div>'+
  '<div class="ticks" aria-hidden="true"></div></div>'+
  '<div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>';
 document.body.append(modal);
 modal.addEventListener('click',e=>{
  const link=e.target.closest('[data-do=jump]');
  if(!link)return;
  const id=link.closest('article').dataset.album;
  restore=()=>jump(id);
  modal.close();
 });
 const $=s=>modal.querySelector(s);
 const view=$('.month-view'),list=$('.entries'),back=$('.years');
 const [prev,next]=modal.querySelectorAll('.steps button');
 let positions=new Map();
 let state,year,restore,drag,transition;
 const monthOf=m=>Number(m.date.slice(5,7));
 function remember(){state.offsets.set(state.month,view.scrollTop)}
 function render(direction=0){
  transition?.cancel();
  const items=entries(year),month=state.month;
  const marked=new Set(items.map(monthOf));
  const group=items.filter(m=>monthOf(m)===month);
  $('#month-title').innerHTML='<small>'+year+'年</small>'+month+'月';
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
  if(!state||!modal.open||to===state.month||to<1||to>12)return;
  const direction=Math.sign(to-state.month),focused=document.activeElement;
  remember();state.month=to;render(direction);
  if(focused?.disabled)view.focus({preventScroll:true});

 }
 prev.onclick=()=>move(state.month-1);
 next.onclick=()=>move(state.month+1);
 back.onclick=()=>modal.close();
 modal.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!state)return;
  const to={ArrowLeft:state.month-1,ArrowRight:state.month+1,Home:1,End:12}[e.key];
  if(!Number.isInteger(to)&&e.key!=='Backspace')return;
  e.preventDefault();e.stopPropagation();
  if(e.repeat)return;
  if(e.key==='Backspace')modal.close();else move(to);
 });
 // Native pan-y owns the scroll. Once a gesture starts vertically it stays so.
 view.addEventListener('pointerdown',e=>{
  drag=null;
  const rect=view.getBoundingClientRect();
  if(e.target.closest("button")||!e.isPrimary||e.button!==0||e.clientX-rect.left<14||rect.right-e.clientX<14)return;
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
 modal.addEventListener('close',()=>{
  if(!state)return;
  remember();transition?.cancel();
  const done=restore;
  state=drag=restore=null;
  list.replaceChildren();done?.();
 });
 return {active:()=>modal.open,reset(){positions=new Map();restore=null;if(modal.open)modal.close()},open({year:selected,restore:done}){
  year=String(selected);
  const today=db.today(),last=entries(year).at(-1);
  state=positions.get(year)??{month:year===today.slice(0,4)?Number(today.slice(5,7)):last?monthOf(last):1,offsets:new Map()};
  positions.set(year,state);
  restore=done;
  modal.showModal();render();
  view.focus({preventScroll:true});
 }};
}
