import {wear} from '../wear/control.js';
import fitCSS from '../wear/style.css';
import bagCSS from './bags.css';
import storeCSS from './departments.css';
import {assortment} from './Assortment.js';

const icons=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'];
const ico=i=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+icons[i]+'</svg>';
function bag(item,mini,asset,detail=false){
 const {id,no,en,chain,tone,size,x,y}=item;
 const image=chain?'ac-p'+id+'.webp':'ac-'+no+(detail?'-detail':'-card')+'.webp';
 let art='',print='',hook='class="catch l'+id+'"';
 if(!chain){
  // Align the hanging wire to the actual ring, even on asymmetrical charms.
  const left=50-size/2,top=70.8-size/2;
  art=` style="width:${size}cqw;height:${size}cqw;left:${left}cqw;top:${top}cqw"`;
  hook=`class="catch" style="left:${left+size*x-.68}cqw;top:30cqw;transform:none;height:${top+size*y-31}cqw"`;
  print=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(en.length+.7))}cqw"`;
 }
 return `<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${tone??id} ${mini?'mini':''} ${chain?'pe loops':'pg'}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${no}</b></span>
   <span class="window"></span><img class="item"${art} draggable="false" alt="" src="${asset(image)}">
  </span><span class="inkP"><b${print}>${en}</b><span>AC-${no}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${hook}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`;
}

export function mountDepartments(root,{trigger,asset,close,spotlight,roomMount}){
 const $=s=>root.querySelector(s);
 const panel=$('dialog'),list=$('#list'),native=$('nav'),devices=$('.grid'),back=$('#back');
 const style=document.createElement('style');style.textContent=bagCSS+'\n'+storeCSS+fitCSS;root.append(style);
 trigger.title='ストア';trigger.setAttribute('aria-label',trigger.title);
 $('#panelTitle').textContent='ストア';
 // Existing device callbacks stay attached to the original buttons.
 native.className='types';devices.classList.add('device-grid');
 native.insertAdjacentHTML('beforebegin',`<nav class="station" aria-label="売り場"><i class="shuttle"></i>
  ${['端末','アクセサリー','ルーム'].map((label,i)=>'<button>'+ico(i)+label+'</button>').join('')}</nav>`);
 devices.insertAdjacentHTML('afterend',`<div class="departments" hidden></div>
  <section class="room-slot slab" hidden aria-label="ルーム売り場">${ico(2)}<h2>ルーム</h2><p>家具・壁・床を別画面で試せます。<br>本体の残高や持ち物は変わりません。</p><a class="key" href="/letters/room-study">ROOM試作を開く</a></section>`);
 $('.surfaces').insertAdjacentHTML('beforeend',`<section class="content more" aria-labelledby="item-title" hidden>
  <div class="stand"><div class="view-pack">
    <button class="cap prev" aria-label="前の商品">${ico(4)}</button><div class="large-pack"></div>
    <button class="cap next" aria-label="次の商品">${ico(3)}</button>
   </div>
   <div class="imprintArea ink" aria-live="polite"><div class="caption"><span class="kind"></span><h2 tabindex="-1" id="item-title"></h2></div>
    <div class="spec"><span id="ref"></span><b class="state">未所持</b><b>— pt</b></div></div>
  </div><small class="disclaimer" role="status">展示サンプルのため、購入できません。</small>
  <div class="fit-actions"><button class="key return">一覧に戻る</button><button class="key fit-toggle" hidden>試着する</button></div>
 </section>`);
 const switchboard=document.createElement('div');
 switchboard.className='switchboard';
 list.prepend(switchboard);
 switchboard.append($('.station'),native);

 const fitting=wear.panel(root,close);
 const shops=[...root.querySelectorAll('.station button')];
 const extra=$('.departments'),more=$('.more'),large=$('.large-pack');
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 let beforeInspect=0,shop=0,index=-1,origin,flight,embedded;
 const tabs=document.createElement('div');
 tabs.className='accessory-tabs';
 tabs.setAttribute('role','tablist');
 tabs.setAttribute('aria-label','アクセサリーの種類');
 tabs.hidden=true;
 switchboard.append(tabs);
 const groups=assortment(spotlight);
 const scroll=[0,0,0],shelfScroll=groups.map(()=>0);
 let active=0;
 function selectTab(next){
  if(next===active)return;
  shelfScroll[active]=list.scrollTop;
  active=next;
  for(const [i,tab] of [...tabs.children].entries()){
   tab.setAttribute('aria-selected',String(i===active));
   tab.tabIndex=i===active?0:-1;
   extra.children[i].hidden=i!==active;
  }
  list.scrollTop=shelfScroll[active];
 }
 tabs.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  const last=groups.length-1;
  const next={ArrowLeft:active===0?last:active-1,ArrowRight:active===last?0:active+1,Home:0,End:last}[e.key];
  if(!Number.isInteger(next))return;
  e.preventDefault();e.stopPropagation();
  selectTab(next);
  tabs.children[active].focus({preventScroll:true});
 });
 function arrange(){
  for(const [group,{items,feature}] of groups.entries()){
   const tab=document.createElement('button');
   tab.type='button';tab.id='accessory-tab-'+group;
   tab.setAttribute('role','tab');
   tab.setAttribute('aria-controls','accessory-panel-'+group);
   tab.setAttribute('aria-selected',String(group===active));
   tab.tabIndex=group===active?0:-1;
   tab.innerHTML=ico(group?5:1)+(group?'チェーン':'チャーム');
   if(group)tab.setAttribute('aria-description','連結部品を含む');
   tab.onclick=()=>selectTab(group);
   tabs.append(tab);
   const section=document.createElement('section');
   section.id='accessory-panel-'+group;
   section.setAttribute('role','tabpanel');
   section.setAttribute('aria-labelledby',tab.id);
   section.hidden=group!==active;
   section.innerHTML=(feature?'<small class="feature-note ink">No. '+feature.no+'　希少・高価格帯（仮）</small>':'')+'<div class="grid extras"></div>';
   const shelf=section.querySelector('.extras');
   for(const [i,it] of items.entries()){
    const hero=it===feature,button=document.createElement('button');
    button.className='pedestal'+(hero?' hero':'');
    button.dataset.state='未所持';
    button.dataset.kind=it.type;
    const kind={charm:'チャーム',chain:'チェーン',connector:'連結部品'}[it.type];
    button.setAttribute('aria-label',it.ja+'、'+kind+'、AC-'+it.no+(hero?'、希少・高価格帯（仮）':'')+'、未所持、価格未定、詳細');
    button.innerHTML=bag(it,!hero,asset)+'<span class="offer ink">'+ico(it.chain?5:1)+'<span class="offer-state">未所持</span><b>— pt</b>'+ico(3)+'</span>';
    if(!it.chain){button.dataset.sku='AC-'+it.no;button.dataset.label=it.ja+'、チャーム、AC-'+it.no}
    button.onclick=()=>inspect(i,button);
    shelf.append(button);
   }
   extra.append(section);
  }
  fitting(null);
 }
 // H01 owns an independent full-screen shadow root, including its header.
 // The integrator supplies a synchronous adapter with assets and permissions.
 function detachRoom(){
  if(!embedded)return;
  const {api,host}=embedded;embedded=null;
  try{api?.destroy()}finally{host.remove();delete panel.dataset.embedded}
 }
 function showRoom(){
  if(!roomMount)return;
  const host=document.createElement('div');host.className='room-host';
  panel.append(host);panel.dataset.embedded='room';
  const session=embedded={host};
  try{
   session.api=roomMount(host,{
    entry:'store',onClose:()=>{if(embedded===session)close()},
    onSection:name=>{
     if(embedded!==session||!['device','accessories'].includes(name))return;
     enter(name==='device'?0:1);shops[shop].focus({preventScroll:true});
    }
   });
   if(typeof session.api?.destroy!=='function')throw new TypeError('Expected ROOM destroy()');
   if(embedded!==session)session.api.destroy();
  }catch(error){if(embedded===session){session.api=null;detachRoom()}console.error(error)}
 }
 function enter(i){
  if(i===shop&&embedded)return;
  detachRoom();
  scroll[shop]=list.scrollTop;shop=i;
  panel.dataset.section=['device','accessory','room'][i];
  shops.forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
  $('.shuttle').style.transform='translateX('+(100*i)+'%)';
  native.hidden=i!==0;devices.inert=i!==0;
  extra.hidden=i!==1;$('.room-slot').hidden=i!==2;
  if(i===1&&!tabs.childElementCount)arrange();
  tabs.hidden=i!==1;
  list.scrollTop=scroll[i];
  if(i===2)showRoom();
 }
 function inspect(i,from){
  index=i;const it=groups[active].items[i];
  if(from){beforeInspect=list.scrollTop;origin=from;list.inert=true;more.hidden=false;back.style.visibility='';more.scrollTop=0}
  large.classList.toggle('highlighted',it===groups[active].feature);
  large.innerHTML=bag(it,false,asset,true);
  $('#item-title').textContent=it.ja;$('#ref').textContent='AC-'+it.no+'　'+({charm:'チャーム',chain:'チェーン',connector:'連結部品'})[it.type];$('.kind').innerHTML=ico(it.chain?5:1);
  fitting(it);
  if(from)$('#item-title').focus({preventScroll:true});
  flight?.cancel();
  if(!quiet.matches){
   const a=origin.querySelector('.pack').getBoundingClientRect(),b=large.getBoundingClientRect();
   const first=from?{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+')'}:{opacity:.3,transform:'translateY(8px)'};
   flight=large.animate([first,{opacity:1,transform:'none'}],{duration:from?460:210,easing:'cubic-bezier(.18,.74,.24,1)'});
  }
 }
 function restore(focus=true){
  if(index<0)return;
  flight?.cancel();more.hidden=true;list.inert=false;back.style.visibility='hidden';
  if(focus){
   origin.focus({preventScroll:true});
   list.scrollTop=beforeInspect;
  }
  index=-1;origin=null;fitting(null);
 }
 shops.forEach((button,i)=>button.onclick=()=>enter(i));
 function step(delta){
  const count=groups[active].items.length;
  inspect((index+delta+count)%count);
 }
 $('.prev').onclick=()=>step(-1);
 $('.next').onclick=()=>step(1);
 $('.return').onclick=()=>restore();

 panel.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&index>=0&&!e.isComposing){
   e.preventDefault();e.stopPropagation();restore();
  }
 },true);
 enter(0);
 return {
  back(){if(index<0)return false;restore();return true},
  // A fresh visit starts on the device shelf. Remember the accessory tab
  // for this mounted shop only. No persisted catalog or wallet writes.
  reset(){restore(false);enter(0);scroll.fill(0);shelfScroll.fill(0);list.scrollTop=0}
 };
}
