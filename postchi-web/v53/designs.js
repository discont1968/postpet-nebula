import {finishStudy} from './product.js';
import {wallStudy} from './wall.js';
const options={a:'クリア',b:'ピクセル',c:'エアメール',d:'グラス',e:'アクリル',f:'ソフト',original:'現行'};
const names=['home','events','tasks'];
const labels=Object.keys(options);
const query=new URL(location.href).searchParams;
const duo=query.get('compare')==='glass';
const active=query.get('ui');
const fullName=k=>k==='frost'?'すりガラス':k==='d'?'リキッドグラス':k==='e'?'アクリルグラス':options[k];
const item=k=>k==="frost"?"② すりガラス":'<b>'+ (k==='original'?'':k.toUpperCase()) +'</b>'+(duo?fullName(k):options[k]);
const mark=`<svg class="postmark" viewBox="0 0 128 70" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.4">
 <circle cx="35" cy="35" r="32"/><circle cx="35" cy="35" r="28" stroke-dasharray="2 2"/>
 <path d="M19 32a16 16 0 0 1 31-2m1 7a16 16 0 0 1-31 3"/>
 <ellipse cx="35" cy="35" rx="24" ry="4.5" transform="rotate(-18 35 35)"/>
 <path d="M17 19h6m-3-3v6m24 31h6m-3-3v6M48 16h5m-2.5-2.5v5"/>
 <path d="M54 30c16 0 23 15 41 10s24-4 32 2M53 36c16 0 23 15 41 10s24-4 32 2M52 42c16 0 23 15 41 10s24-4 32 2"/>
</svg>`;
const pixel=`<svg aria-hidden="true" class="pixel-letter" viewBox="0 0 24 16" style="stroke:none;fill:currentColor" shape-rendering="crispEdges">
<path d="M1 3h17v12H1zM19 0h1v1h-1zm2 1h1v2h2v1h-2v2h-1V4h-2V3h2z"/><path fill="white" d="M2 4h15v10H2z"/><path d="M2 4h2v1H2zm2 1h2v1H4zm2 1h2v1H6zm9-2h2v1h-2zm-2 1h2v1h-2zm-2 1h2v1h-2zM2 13h2v-1h2v-1h1v1H6v1H4v1H2zm15 0h-2v-1h-2v-1h-1v1h1v1h2v1h2z"/>
<path fill="#ff4288" d="M6 7h3v1h1V7h3v3h-1v1h-1v1h-1v1H9v-1H8v-1H7v-1H6Z"/></svg>`;
export function decorate(root){
 // Keep dates and monetary amounts together at phone widths.
 for (const dd of root.querySelectorAll('dd')) {
 if (dd.children.length) continue;
 const parts=dd.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);
 if(parts.length>1)dd.replaceChildren(...parts.map((p,i)=>i%2?Object.assign(document.createElement('span'),{className:'unit',textContent:p}):p));
 }
 const panel=query.has('panel'),oldFrame=document.body.classList.contains('board-only');
 root.querySelector('.dinner').insertAdjacentHTML('beforeend',mark+'<i class="twinkles" aria-hidden="true"></i>');
 for(const el of root.querySelectorAll('article')){
 const strip=document.createElement('div');strip.className='console-strip';
 strip.innerHTML=pixel+'<i></i><em></em><em></em><em></em>';
 if(el.id==='dinner')strip.appendChild(el.querySelector('.flag'));
 el.prepend(strip)
 }
 const flag=root.querySelector('.flag'),photo=root.querySelector('.dinner'),slot=root.querySelector('.console-strip');
 const modes=document.createElement('div');
 modes.className='designs';modes.setAttribute('role','group');modes.ariaLabel='下部UIを比較';
 const review=query.get('review')==='frost'&&!panel&&!oldFrame&&!query.has('compare');
 const product=query.get('review')==='product'&&!panel&&!oldFrame&&!query.has('compare');
 const wall=query.get('review')==='wall'&&!panel&&!oldFrame&&!query.has('compare');
 const keys=review?['f','frost']:duo?['d','e']:labels;
 if(duo)modes.classList.add('glass-pair');
 modes.innerHTML=keys.map(k=>'<button data-look="'+k+'" aria-label="'+(k==='original'?'':k.toUpperCase()+' ')+fullName(k)+'">'+item(k)+'</button>').join('')+'<a href="?compare=1" aria-label="6案を並べる" title="6案を並べる"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M5.33 4v16M8.67 4v16M12 4v16M15.33 4v16M18.67 4v16"/></svg></a>';
 if(review){
   modes.classList.add('frost-switch');
   modes.querySelector('button[data-look=f]').textContent='F 現行版';
   modes.querySelector('button[data-look=frost]').textContent='② すりガラス';
   for(const b of modes.querySelectorAll('button')) b.removeAttribute('aria-label');
   modes.querySelector('a').hidden=true;
   document.querySelector('.bubble').before(modes);
 }else if(!panel&&!oldFrame)root.before(modes);
 const nav=root.querySelector('nav');
 // The backdrop stays behind the moving clear plates as the page scrolls.
 root.insertAdjacentHTML('afterbegin','<div aria-hidden="true" class="optics"><div><i></i><i></i><i></i></div></div>');
 let tick=0;
 function reflect(ev){
   if(document.body.dataset.ui!=='e'||tick||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
   tick=requestAnimationFrame(()=>{
     const rect=root.getBoundingClientRect();
     const x=Math.min(1,Math.max(0,(ev.clientX-rect.left)/rect.width));
     root.style.setProperty('--shine', (x*72+14)+'%');
     tick=0;
   });
 }
 root.addEventListener('pointermove',reflect,{passive:true});
 root.addEventListener('pointerdown',reflect,{passive:true});
 // Keep a single sliding highlight under the active tab.
 const lens=document.createElement('i');lens.ariaHidden='true';lens.className='lens';nav.append(lens);
 function focusTab(){
 if(!['d','e','f'].includes(document.body.dataset.ui))return;
 const choice=nav.querySelector('[aria-pressed=true]');
 lens.style.width=choice.offsetWidth+'px';
 lens.style.transform='translateX('+choice.offsetLeft+'px)';
 }
 new ResizeObserver(focusTab).observe(nav);
 new MutationObserver(focusTab).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 const buttons=[...modes.querySelectorAll('button')];
 const galleryLink=modes.querySelector('a');
 function useTab(){
 const current=names[[...root.querySelectorAll('nav button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')]||'home';
 galleryLink.href='?compare=1&tab='+current;
 if(!oldFrame&&!panel){
 const u=new URL(location.href);u.searchParams.set('tab',current);history.replaceState(null,'',u);
 }
 }
 if(!panel&&!oldFrame){
 new MutationObserver(useTab).observe(root.querySelector('nav'),{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 galleryLink.href='?compare=1&tab='+(query.get('tab')||'home');
 }
 function apply(k,update){
 const y=modes.getBoundingClientRect().bottom;
 const anchor=update&&y<65&&[...root.querySelectorAll('nav, section:not([hidden]) :is(article,h2,.description,dl,dt,.letters,.message,.response,.log,.actions)')].filter(el=>el.getBoundingClientRect().top<=y+45).at(-1);
 const offset=anchor&&anchor.getBoundingClientRect().top;
 document.body.classList.toggle('frost',k==='frost');
 document.body.dataset.ui=k==='frost'?'f':k;
 focusTab();
 (k==='b'?slot:photo).appendChild(flag);
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.look===k));
 if(update){
 const url=new URL(location.href);url.searchParams.set('ui',k);history.replaceState(null,'',url);
 if(anchor)scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'});
 }
 }
 buttons.forEach(b=>b.onclick=()=>apply(b.dataset.look,true));
 apply(wall||product?'f':keys.includes(active)?active:review?'frost':duo?'e':oldFrame?'original':'a',false);
 if(wall)wallStudy(modes,query);
 if(product)finishStudy(modes,query);
 if((product||wall||review)&&query.get('focus')==='ui'&&!scrollY){
   requestAnimationFrame(()=>{if(!scrollY)modes.scrollIntoView({block:'start'})});
 }
 if(!panel&&!oldFrame&&query.has('compare'))requestAnimationFrame(()=>window.scrollTo(0,root.offsetTop-modes.offsetHeight));
}
export function comparison(){
 if(query.has('panel')){
 document.body.classList.add('panel-view');
 return false;
 }
 if(!query.has('compare')||!matchMedia(duo?'(min-width:720px)':'(min-width:1050px)').matches)return false;
 document.body.className=duo?'multi duo':'multi all-looks';
 const initial=names.includes(query.get('tab'))?query.get('tab'):'home';
 document.body.innerHTML='<div class="gallery">'+(duo?['d','e']:labels.filter(k=>k!=='original')).map(k=>'<div><a href="?ui='+k+'" data-look="'+k+'">'+(k==='d'?'<b>D</b>リキッドグラス':k==='e'?'<b>E</b>アクリルグラス':item(k))+'<span>端末と見る ↗</span></a><iframe title="'+options[k]+'" src="?panel=1&ui='+k+'&tab='+initial+'"></iframe></div>').join('')+'</div>';
 const columns=[...document.querySelectorAll('iframe')];
 function linkTab(tab){for(const a of document.querySelectorAll('.gallery a'))a.href='?ui='+a.dataset.look+'&tab='+tab}
 linkTab(initial);
 const ready=new Set();
 let source=null;
 // Match each card's scroll progress even when layouts have different heights.
 function points(w){
 const d=w.document,end=Math.max(0,d.documentElement.scrollHeight-w.innerHeight);
 return [0,...[...d.querySelectorAll('section:not([hidden]) > article,section:not([hidden]) .letters')].map(el=>el.getBoundingClientRect().top+w.scrollY-64).filter(y=>y>0).map(y=>Math.min(y,end)),end];
 }
 function pair(w){
 if(ready.size!==columns.length||source!==w)return;
 const here=points(w),y=w.scrollY;if(!here.at(-1))return;
 const i=Math.max(1,here.findIndex((v,j)=>j&&y<=v+1));
 const progress=Math.max(0,Math.min(1,(y-here[i-1])/Math.max(1,here[i]-here[i-1])));
 for(const other of ready)if(w!==other){
 const there=points(other);
 const top=there.length===here.length?there[i-1]+progress*(there[i]-there[i-1]):y/here.at(-1)*there.at(-1);
 other.scrollTo(0,top);
 }
 }
 for(const col of columns)col.onload=()=>{
 const w=col.contentWindow,d=w.document;
 ready.add(w);
 for(const event of ['wheel','pointerdown','touchstart','keydown','pointerenter'])w.addEventListener(event,()=>source=w,{passive:true});
 w.addEventListener('scroll',()=>pair(w),{passive:true});
 const btns=[...d.querySelectorAll('nav button')];
 d.addEventListener('click',ev=>{
 if(!ev.isTrusted)return;
 const b=ev.target.closest('button');if(!b)return;
 source=w;
 const jump=b.dataset.jump;
 const which=jump?(jump==='payment'?2:1):btns.indexOf(b);
 if(which!==-1){
 const u=new URL(location.href);u.searchParams.set('tab',names[which]);linkTab(names[which]);history.replaceState(null,'',u);
 }
 for(const other of ready)if(other!==w){
 const dest=other.document;
 if(which!==-1)dest.querySelectorAll('nav button')[which].click();
 else if(['like','join','complete','visited','interested'].includes(b.dataset.act)){
 const id=b.closest('article')?.id;
 if(id)dest.getElementById(id)?.querySelector('[data-act="'+b.dataset.act+'"]')?.click()
 }
 }
 });
 };
 return true
}
