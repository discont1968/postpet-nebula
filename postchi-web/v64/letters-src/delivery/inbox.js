// Explicit normal Web rehearsal only. No write access to letters, permissions or sound.
import {collection} from '../memory.js';
import {watchExposure} from '../letter-study/exposure.mjs';
import {createPlayer} from './motion.js';
import {makeDelivery} from './stage.js';
import sheet from './inbox.css';

export function attachDelivery({detail,body,panel,pad,room,exit,hide,reveal,paint}){
 const trial=new URL(location.href).searchParams.get('delivery');
 if(!['paper','lake','late'].includes(trial))return null;
 // Rehearse a previously received permanent sample, not an incoming transport.
 const memoryId=trial==='paper'?'paper':'lake';
 const letter=collection.find(x=>x.id===memoryId);
 if(!letter)return null;
 const from=memoryId==='paper'?1:0,viewerId=String(1-from);
 const deliveryId='demo/'+viewerId+'/'+memoryId,mediaId=memoryId+'/body';
 const token='postchi.f08/'+deliveryId,artKey=token+'/B/1';
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const controller=createPlayer(render,cue);
 const canvas=document.createElement('canvas');
 canvas.className='arrival-scene';canvas.setAttribute('aria-hidden','true');
 const style=document.createElement('style');style.textContent=sheet;document.head.append(style);
 const label=pad.getAttribute('aria-label'),post=document.querySelector('#post');
 const menu=document.querySelectorAll('#family nav button')[1];
 const lookup=()=>post?.shadowRoot?.querySelector('article[data-id="'+memoryId+'"]');
 const read=k=>{try{return sessionStorage.getItem(k)==='1'}catch{return false}};
 const mark=k=>{try{sessionStorage.setItem(k,'1');return read(k)}catch{return false}};
 let resetExposure;
 let consumed=read(token),observed=read(artKey),ready,active,route=0,shutdown,returning=false;
 const tell=phase=>panel.dispatchEvent(new CustomEvent('postchi:delivery-visual',{
  detail:Object.freeze({phase,deliveryId,memoryId,mediaId,revision:1}),bubbles:true
 }));
 if(!consumed)document.body.dataset.sampleLetter='pending';
 function accept(){
  consumed=true;delete document.body.dataset.sampleLetter;
  return mark(token)
 }
 const claiming=()=>detail.open&&detail.classList.contains('playing')&&!detail.classList.contains('guest')&&
  !document.hidden&&!!lookup()&&lookup().dataset.id===memoryId;
 const auth=()=>({allowed:claiming(),visible:!document.hidden,reduced:motion.matches,laneFree:true,
   grant:'sample',claimId:deliveryId,revision:1});
 function preload(){
  if(consumed||motion.matches||typeof WebAssembly!=='object')return;
  ready??=makeDelivery(canvas).catch(()=>null)
 }
 function render(s,q){
  if(!active||s.t>=13.98)return;
  active.draw(s,q,from);
  if(!canvas.isConnected)pad.append(canvas);
  if(canvas.dataset.quality!==q)canvas.dataset.quality=q
 }
 function clear(){
  if(active){clearTimeout(active.timer);cancelAnimationFrame(active.frame)}
  active=null;ready=null;canvas.remove();pad.setAttribute('aria-label',label);delete panel.dataset.delivery;
  if(controller.active())controller.cancel();
  paint()
 }
 function stop(){
  if(active){clear();tell('cancel')}
 }
 function cue(e){
  if(!active||e.deliveryId!==deliveryId||e.memoryId!==memoryId||e.claimId!==deliveryId)return;
  if(e.type==='handoff'||e.type==='pedestal'){
   panel.dataset.delivery=e.type;tell(e.type);return
  }
  if(!claiming()){stop();return}
  toFeed(e.type==='completed')
 }
 function toFeed(animate=false){
  if(returning)return;
  const r=pad.getBoundingClientRect(),generation=++route;
  returning=true;ready=null;
  if(active){
   const hold=animate&&canvas.isConnected;
   clear();
   if(hold)room.append(canvas)
  }
  tell(animate?'completed':'skip');
  exit(()=>{
   returning=false;
   if(generation!==route||document.hidden)return;
   menu.click();
   const card=lookup();
   if(!card)return;
   card.scrollIntoView({block:'start',behavior:'instant'});
   // Keep the article a reading surface. Return to the selected mail tab,
   // or the delivered item's first control when earlier items precede it.
   const target=card.previousElementSibling?.matches('article')?card.querySelector('button')||menu:menu;
   target.focus({preventScroll:true});
   if(target.matches(':focus-visible')){
    (target===menu?menu.parentElement:target).scrollIntoView({block:'nearest',behavior:'instant'});
   }
   if(animate&&!motion.matches){
    const pedestal=card.querySelector('.pedestal'),b=pedestal.getBoundingClientRect();
    const x=r.x+r.width*.49-(b.x+b.width*.5),y=r.y+r.height*.58-(b.y+b.height*.5);
    pedestal.animate([{transform:'translate('+x+'px,'+y+'px) scale(.17) rotate(-3deg)',opacity:.2},
     {opacity:1,offset:.42},{transform:'translateY(-2px) scale(1.01)',offset:.82},
     {transform:'none'}],{duration:490,easing:'cubic-bezier(.24,.7,.22,1)'});
   }
   tell('feed')
  })
 }
 function start(){
  if(active||returning||!claiming())return;
  resetExposure?.();preload();hide();body.focus({preventScroll:true});
  const skip=consumed||read(token);
  if(!accept()||skip||motion.matches||!ready)return toFeed();
  const v=active={};
  panel.dataset.delivery='enter';
  pad.setAttribute('aria-label','手渡しを省略して手紙を見る');
  tell('enter');
  v.timer=setTimeout(()=>{if(active===v)toFeed()},950);
  ready.then(draw=>{
   if(active!==v)return;
   if(!draw||motion.matches)return toFeed();
   clearTimeout(v.timer);
   v.timer=setTimeout(()=>{if(active===v)toFeed()},5750);
   v.draw=draw;
   const now=performance.now();
   const command={...auth(),type:'confirmed_delivery',received:true,memoryId,deliveryId,viewerId,expiresAt:now+5500};
   if(!controller.start(command,now,auth()))return toFeed();
   // Quantise only the work budget, never the performance clock. Do not
   // accumulate rAF jitter or render a queue of stale frames on a slow device.
   let slot=0;
   function tick(ms){
    if(active!==v)return;
    const sample=Math.floor((ms-now+1.5)*.03);
    if(sample>slot){
     slot=sample;controller.advance(ms,auth());
    }
    if(active===v)v.frame=requestAnimationFrame(tick)
   }
   if(active===v)v.frame=requestAnimationFrame(tick)
  }).catch(()=>{if(active===v)toFeed()})
 }
 function key(i){
  if(i===1){toFeed();return}
  stop();reveal(0)
 }
 menu.addEventListener('click',e=>{
  if(e.isTrusted&&!consumed){accept();ready=null}
 });
 const interrupt=()=>{
  if(document.hidden){route++;returning=false;stop()}
  else if(motion.matches&&active)toFeed()
 };
 document.addEventListener('visibilitychange',interrupt);
 window.addEventListener('pagehide',()=>{route++;returning=false;stop()});
 motion.addEventListener?.('change',interrupt);
 detail.addEventListener('close',()=>{
  stop();ready=null;canvas.remove();canvas.width=canvas.height=0;returning=false
 });
 // Late-work flag belongs to this synthetic receipt. Never infer art seen from
 // landing, sender activity or reading text. Use a fresh M09 exposure interval.
 if(trial==='late')queueMicrotask(()=>{
  const root=post.shadowRoot;if(!root)return;
  let intent=false;
  resetExposure=()=>{intent=false;refresh()};
  function engage(e){
   if(observed||intent||!e.isTrusted||active||returning||detail.open||post.hidden)return;
   if(e.type==='keydown'&&![' ','PageDown','ArrowDown','End'].includes(e.key))return;
   if(e.type==='pointerdown'&&!e.composedPath().includes(post))return;
   intent=true;refresh()
  }
  for(const type of ['pointerdown','wheel','keydown'])document.addEventListener(type,engage,{passive:true});
  function refresh(){
   shutdown?.();shutdown=null;
   const card=lookup();if(!card)return;
   card.dataset.sampleUnseen=String(!observed);
   const svg=card.querySelector('.print svg');
   if(!intent||observed||!svg||svg.closest('.peek'))return;
   const image=svg.querySelector('image');if(!image)return;
   const source=image.href.baseVal,probe=new Image();let decoded=false;
   probe.src=source;probe.decode().then(()=>decoded=true,()=>{});
   let unwatch;
   const io=new IntersectionObserver(([entry])=>{
    unwatch?.();
    if(entry.intersectionRatio<.995||observed||!svg.isConnected)return;
    unwatch=watchExposure(()=>{
     if(!svg.isConnected||lookup()!==card||image.href.baseVal!==source)return null;
     if(!decoded||active||returning||document.hidden||detail.open||post.hidden||!document.hasFocus())return false;
     const r=svg.getBoundingClientRect(),v=window.visualViewport;
     const left=v?.offsetLeft||0,top=v?.offsetTop||0;
     if(!(r.width>0&&r.height>0)||r.left<left||r.top<top||r.right>left+(v?.width||innerWidth)||r.bottom>top+(v?.height||innerHeight))return false;
     return [[.5,.5],[.1,.1],[.9,.1],[.1,.9],[.9,.9]].every(([x,y])=>{
      x=r.left+x*r.width;y=r.top+y*r.height;
      return document.elementFromPoint(x,y)===post&&svg.contains(root.elementFromPoint(x,y))
     })
    },()=>{io.disconnect();observed=true;mark(artKey);card.dataset.sampleUnseen='false'})
   },{threshold:.995});
   shutdown=()=>{io.disconnect();unwatch?.()};io.observe(svg)
  }
  new MutationObserver(refresh).observe(root.querySelector('#gallery'),{childList:true});
  refresh()
 });
 return {get coversRoom(){return !!active&&canvas.isConnected},get busy(){return !!active},preload,start,key,stop,title(){
  return consumed?'手紙を見る':'手紙を受け取る'
 }}
}
