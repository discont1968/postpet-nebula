// L04. Only the main /letters/ application installs this observer. A shadow
// host can contain both shop navigation and purchase controls: never treat
// a click on the host itself as a cue. Read the actual, trusted control.
const pressed=b=>b.getAttribute('aria-pressed')==='true';
const now=()=>performance.now();

function shop(b,root){
  const dialog=root.querySelector('.shop');
  if(!dialog?.open)return;
  if(b.matches('.station button,.types button')){
    if(!pressed(b))return ()=>pressed(b)&&'tab';
  }else if(b.matches('.accessory-tabs button')){
    if(b.tabIndex!==0)return ()=>b.tabIndex===0&&'tab';
  }else if(b.matches('.pedestal')){
    const page=root.querySelector(b.dataset.kind?'.more':'#detail');
    if(page.hidden)return ()=>!page.hidden&&'tab';
  }else if(b.matches('.prev,.next,#left,#right')){
    const ref=root.querySelector(b.matches('.prev,.next')?'#ref':'#model');
    const value=ref.textContent;
    return ()=>value!==ref.textContent&&'tab';
  }else if(b.matches('#turn'))return ()=>'tab';
  else if(b.matches('#close'))return ()=>!dialog.open&&'off';
  else if(b.matches('#back,.return')){
    const page=root.querySelector('.more:not([hidden]),#detail:not([hidden]):not(.returning)');
    if(page)return ()=>(page.hidden||page.classList.contains('returning'))&&'tab';
  }
}

function control(b,root){
  const host=root.host;
  if(host?.hasAttribute('data-pp-shop'))return shop(b,root);
  if(b.matches('.pp-settings'))return ()=>document.documentElement.classList.contains('pp-panel-open')&&'tab';
  if(b.matches('[data-nav]')){
    const dialog=b.closest('dialog');
    return ()=>!dialog.open?'off':!b.isConnected&&'tab';
  }
  if(b.matches('.pp-shop-key'))return ()=>b.getAttribute('aria-expanded')==='true'&&'on';
  if(b.matches('#family [data-act]')){
    const act=b.dataset.act;
    if(['join','like','interested','visited'].includes(act)){
      const on=pressed(b);
      return ()=>(!b.isConnected||on!==pressed(b))&&'tab';
    }
    if(['add','edit','delete'].includes(act))return ()=>document.querySelector('dialog.sheet[open]')&&'tab';
  }
  if(b.matches('dialog.sheet [type=button]')){
    const dialog=b.closest('dialog');
    return ()=>!dialog.open&&'tab';
  }
  if(b.matches('.bubble,[data-jump]')){
    const active=document.querySelector('#family nav [aria-pressed=true]');
    if(active)return ()=>!pressed(active)&&'tab';
  }
  if(b.matches('.device .close')&&!b.closest('.returning')){
    return ()=>document.querySelector('.viewer.returning')&&'off';
  }
  // v49 already owns lcd-picker, guest badge and physical key sounds.
  if(b.matches('.lcd-wallet button')){
    const page=b.closest('.lcd-wallet');
    return ()=>page.hidden&&'menu';
  }
}

export function installUI(play){
  const checks=new WeakMap();
  let last=-Infinity;
  function tick(name){
    if(!name)return;
    const t=now();
    if(t-last<58)return;
    const gain=t-last<220 ? .47 : .72;
    last=t;
    play(name,gain);
  }
  function prepare(e){
    if(!e.isTrusted||(e.type==='pointerup'&&!e.isPrimary))return;
    const target=e.composedPath()[0],b=target.closest?.('button');
    if(e.type==='pointerup'&&target.closest?.('.touch-room')){
      const menu=document.querySelector('.lcd-menu'),shown=menu.classList.contains('shown');
      checks.set(e,()=>shown!==menu.classList.contains('shown')&&'menu');
      return;
    }
    if(!b||b.disabled)return;
    if(e.type==='click'){
      const check=control(b,b.getRootNode());
      if(check)checks.set(e,check);
    }
  }
  for(const type of ['click','pointerup']){
    document.addEventListener(type,prepare,true);
    document.addEventListener(type,e=>{const check=checks.get(e);if(check)tick(check())});
  }
  // Accessory tabs stop propagation of arrow keys within the shadow root.
  document.addEventListener('keydown',e=>{
    if(!e.isTrusted||e.repeat||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    const b=e.composedPath()[0];
    if(b.matches?.('.accessory-tabs button')&&b.tabIndex===0){
      const start=now();
      setTimeout(()=>{if(b.isConnected&&b.tabIndex!==0&&now()-start<100)tick('tab')},0);
    }
  },true);
  return tick;
}
