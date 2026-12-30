import {groups,ico,pack,title,code} from './art.js';

const labels=['カラー','スペシャル','チャーム','チェーン'];
const button=(action,label,html,cls='cap')=>
 '<button type="button" class="'+cls+'" data-cmd="'+action+'" aria-label="'+label+'">'+html+'</button>';

// No member payload enters the renderer. The host owns the entry and revocation.
export function mountShelf({trigger,canBrowse,subscribe,openRoom,onCue}){
 if(!(trigger instanceof HTMLButtonElement)||trigger.type!=='button'||typeof canBrowse!=='function'||typeof subscribe!=='function')
   throw new TypeError('Postchi shelf requires a host button and permission subscription');
 const ac=new AbortController();
 let session=null,dead=false;
 const allowed=()=>{try{return !dead&&canBrowse()===true&&!document.hidden}catch{return false}};
 const cue=(e,k)=>{try{if(e.isTrusted)onCue?.(e,k)}catch{}};
 function stop(){
  const s=session;session=null;
  if(!s)return;
  s.controller.abort();
  if(s.dialog.open)s.dialog.close();
  s.host.remove();
 }
 const detach=subscribe(stop);
 if(typeof detach!=='function')throw new TypeError('Missing permission disposer');
 function open(event){
  if(!event.isTrusted||session||!allowed())return;
  const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
  const controller=new AbortController(),listen=(node,key,fn)=>node.addEventListener(key,fn,{signal:controller.signal});
  root.innerHTML=`<dialog class="shop" aria-labelledby="panelTitle">
    <div class="bar">${button('back','戻る',ico(4))}<h2 id="panelTitle">ストア</h2>
    ${button('close','閉じる','<svg class="pic" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg>')}</div>
    <div class="surfaces">
     <section id="list" class="content">
      <div class="switchboard"><nav class="station" aria-label="売り場"><i class="shuttle"></i>
       ${['端末','アクセサリー','ルーム'].map((l,i)=>button('section'+i,l,ico(i)+l,'')).join('')}</nav>
       <div class="accessory-tabs" role="tablist"></div></div>
      <section role="tabpanel"><div class="grid"></div></section>
     </section>
     <section class="content more" hidden aria-labelledby="item-title">
      <div class="stand"><div class="view-pack">${button('prev','前の商品',ico(4))}
      <div class="large-pack"></div>${button('next','次の商品',ico(3))}</div>
      <div class="caption" aria-live="polite"><h2 id="item-title" tabindex="-1"></h2><small></small></div></div>
      ${button('return','一覧に戻る','一覧に戻る','cap return')}
     </section>
    </div></dialog>`;
  const $=s=>root.querySelector(s),dialog=$('dialog'),list=$('#list'),grid=$('.grid'),tabs=$('.accessory-tabs'),more=$('.more');
  const s=session={host,controller,dialog};
  const valid=()=>{if(s!==session)return false;if(allowed())return true;stop();return false};
  const offsets=[0,0,0,0],last=[0,2];
  let group=0,idx=-1,origin;
  const sections=[...root.querySelectorAll('.station button')];
  sections[2].disabled=typeof openRoom!=='function';
  function show(n){
   const section=n>>1;
   offsets[group]=list.scrollTop;
   group=last[section]=n;
   dialog.dataset.section=section?'accessory':'device';
   sections.forEach((b,i)=>b.setAttribute('aria-pressed',i===section?'true':'false'));
   $('.shuttle').style.transform='translateX('+(section*100)+'%)';
   tabs.setAttribute('aria-label',section?'アクセサリーの種類':'端末の種類');
   tabs.innerHTML=[section*2,section*2+1].map(k=>button('tab'+k,labels[k],(k>1?ico(k===2?1:5):'')+labels[k],'')).join('');
   [...tabs.children].forEach((b,j)=>{
    b.setAttribute('role','tab');b.tabIndex=j===n%2?0:-1;b.setAttribute('aria-selected',String(b.tabIndex===0));
   });
   grid.parentElement.setAttribute('aria-label',labels[n]);
   grid.className=section?'grid extras':'grid device-grid';
   grid.innerHTML=groups[n].map((it,i)=>button('view'+i,title(it)+'、'+code(it)+'、詳細',
    pack(it)+'<span class="offer ink">'+ico(n<2?0:n===2?1:5)+'<b>'+code(it)+'</b>'+ico(3)+'</span>','pedestal')).join('');
   list.scrollTop=offsets[n];
  }
  function detail(i){
   const items=groups[group];

   idx=(i+items.length)%items.length;
   const it=items[idx];
   list.inert=true;list.style.visibility='hidden';
   more.hidden=false;
   $('.large-pack').innerHTML=pack(it,true).replaceAll('shop-print-','detail-print-');
   $('#item-title').textContent=title(it);
   $('.caption small').textContent=code(it);
   more.scrollTop=0;$('#item-title').focus({preventScroll:true});
  }
  function back(e){
   if(idx===-1){stop();cue(e,'off');return}
   more.hidden=true;$('.large-pack').replaceChildren();list.inert=false;list.style.visibility='';
   list.scrollTop=offsets[group];
   grid.children[origin]?.focus({preventScroll:true});idx=-1;cue(e,'tab');
  }
  function tab(e,k){
   if(k===group)return;
   show(k);tabs.children[k%2].focus({preventScroll:true});cue(e,'tab');
  }
  listen(dialog,'click',e=>{
   const b=e.target.closest('button');
   if(!b||!e.isTrusted||b.disabled||!valid())return;
   const id=b.dataset.cmd;
   if(id==='close'){stop();cue(e,'off');return}
   if(id==='back'||id==='return')return back(e);
   if(id==='section2'){stop();if(allowed())openRoom?.();return}
   if(idx!==-1){
    if(!['prev','next'].includes(id))return;
    detail(idx+(id==='prev'?-1:1));b.focus({preventScroll:true});
   }else if(id.startsWith('section')){
    const n=Number(id.at(-1));if(n===(group>>1))return;
    show(last[n]);
   }else if(id.startsWith('tab'))return tab(e,Number(id.at(-1)));
   else if(id.startsWith('view')){
    offsets[group]=list.scrollTop;origin=Number(id.slice(4));detail(origin);
   }else return;
   cue(e,'tab');
  });
  listen(dialog,'keydown',e=>{
   if(!e.isTrusted||e.repeat||e.ctrlKey||e.altKey||e.metaKey||!valid())return;
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();return back(e)}
   if(idx===-1&&tabs.contains(e.target)&&['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){
    e.preventDefault();tab(e,e.key==='Home'?group&~1:e.key==='End'?group|1:group^1);
   }
  });
  listen(dialog,'cancel',e=>{e.preventDefault();if(valid())back(e)});
  listen(dialog,'close',()=>{if(session===s)stop()});
  const css=document.createElement('link');
  css.rel='stylesheet';css.href=new URL('./shelf.css',import.meta.url).href;
  listen(css,'error',stop);
  listen(css,'load',()=>{
   if(!valid())return;
   show(0);dialog.showModal();cue(event,'on');
  });
  root.prepend(css);document.body.append(host);
 }
 trigger.addEventListener('click',open,{signal:ac.signal});
 window.addEventListener('pagehide',stop,{signal:ac.signal});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()},{signal:ac.signal});
 return ()=>{if(dead)return;dead=true;ac.abort();stop();detach()};
}

