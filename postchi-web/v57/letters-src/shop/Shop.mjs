import {mountDepartments} from './Departments.js';
import {ppArt} from 'pp-selected';
import panelCSS from '../panel.css';
import shopCSS from './shop.css';
import packageCSS from './package.css';
import {packageMarkup} from './Package.js';
import {catalog, storefront} from './Catalog.js';
import {drawProduct} from './Product3D.js';
import {turntable, restingYaw} from './Turntable.js';

const icon=name=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+name+'">'+ppArt[name]+'</svg>';
const points=n=>n.toLocaleString('ja-JP')+' pt';
const instances=new WeakMap();
// Switching faces reuses the large <img>. Ignore failures and timers from
// an earlier request even if the same face has been selected again.
function loadView(img,url){
 let attempts=0;
 const delays=[350,1100];
 img.style.opacity='0';
 delete img.dataset.failed;
 function stop(){img.onload=img.onerror=null}
 function loaded(){
  if(img.onload!==loaded)return;
  img.style.opacity='';
  stop()
 }
 function failed(){
  if(img.onerror!==failed)return;
  if(attempts===delays.length){
   img.dataset.failed='1';
   stop();
   return
  }
  setTimeout(()=>{
   if(img.onerror===failed&&img.isConnected)img.src=url;
  },delays[attempts++]);
 }
 img.onload=loaded;
 img.onerror=failed;
 img.src=url
}

export function mountShop({viewer,asset,store,reduced,roomMount,spotlight}){
 if(instances.has(viewer))return instances.get(viewer);
 const host=document.createElement('div');host.dataset.ppShop='1';
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`
 <style>${panelCSS}\n${shopCSS}\n${packageCSS}</style>
 <dialog class="shop" aria-labelledby="panelTitle">
  <div class="bar">
   <button class="cap" id="back" aria-label="戻る">${icon('back')}</button>
   <h2 tabindex="-1" id="panelTitle">端末ショップ</h2>
   <button class="cap" id="close" aria-label="閉じる">${icon('cross')}</button>
  </div>
  <div class="surfaces">
   <section class="content" id="list">
    <nav aria-label="種類">
     <i class="lens"></i><button>カラー</button><button>スペシャル</button><button>所持中</button>
    </nav>
    <div class="wallet ink">${icon('wallet')}<span>所持ポイント</span><small>（試作）</small><b id="balance"></b></div>
    <div class="grid"></div>
    <small class="warning" hidden></small>
    <button id="reset">試作の購入履歴とポイントをリセット</button>
    <div id="askReset" hidden>
     <p>購入した端末とポイントを最初の状態に戻しますか？</p>
     <div class="keys"><button class="key" id="keep">やめる</button><button class="key" id="restore">リセットする</button></div>
    </div>
   </section>
   <section class="content" id="detail" hidden aria-labelledby="name">
    <div class="stand">
     <div class="stage">
      <button class="big" aria-label="端末を回す" aria-describedby="gesture">
       <canvas></canvas><img alt="" draggable="false" hidden>
      </button>
      <button class="cap" id="left" aria-label="前の端末">${icon('back')}</button>
      <button class="cap" id="right" aria-label="次の端末">${icon('next')}</button>
     </div>
     <div class="rotate">
      <small id="gesture">左右にドラッグして回転</small>
      <button id="turn">
       <svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7C-4 9 2 17 12 17s16-8 3-10m3-3-3 3 3 3"/></svg>
       <span>裏面を見る</span>
      </button>
     </div>
     <div class="imprintArea ink">
      <div class="caption">${icon('device')}<h2 tabindex="-1" id="name"></h2></div>
      <div class="spec"><span id="model"></span><b id="status"></b><b id="price"></b></div>
     </div>
    </div>
    <div class="controls">
     <div id="summary" role="status">
      <p id="message"></p>
      <small id="calculation"></small>
      <small class="warning" hidden></small>
     </div>
     <div class="keys">
      <button class="key" id="cancel">やめる</button>
      <button class="key" id="action"></button>
      <button class="key" id="buy">購入を確定</button>
     </div>
    </div>
   </section>
  </div>
 </dialog>`;
 const key=document.createElement('button');key.type='button';key.className='pp-shop-key';key.title='端末ショップ';key.setAttribute('aria-label',key.title);key.setAttribute('aria-haspopup','dialog');key.innerHTML="<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 2.8a9.2 9.2 0 1 0 0 18.4c1.9 0 2.7-1.6 1.6-3.1-1.6-2.3.1-3.9 2.5-3.9h1.8c2.3 0 3.4-1.4 3.4-3.5C21.3 6.2 16.8 2.8 12 2.8Z\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"7.1\" cy=\"12.6\" r=\"1.35\"/><circle cx=\"9.3\" cy=\"8.1\" r=\"1.35\"/><circle cx=\"14.7\" cy=\"7.7\" r=\"1.35\"/></g></svg>";
 const positioning=document.createElement('style');positioning.textContent='.pp-shop-key{display:grid;place-items:center;position:absolute;right:3%;bottom:4%;width:44px;height:44px;z-index:3;touch-action:manipulation;background:none;border:none;padding:0;color:var(--mute,#596273);cursor:pointer}.pp-shop-key svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}.viewer:has(.pp-shop-key):not(:has(.stage.open)):not(.in-hand) .inspect{bottom:calc(4% + 45px)}.viewer:has(.stage.open) .pp-shop-key,.viewer.in-hand .pp-shop-key{display:none}html.pp-shop-open{overflow:hidden}';
 document.head.append(positioning);document.body.append(host);viewer.append(key);
 const $=q=>root.querySelector(q);
 const panel=$('dialog'),list=$('#list'),grid=$('.grid'),tabs=[...root.querySelectorAll('nav button')];
 const detail=$('#detail'),big=$('.big'),action=$('#action'),buy=$('#buy');
 const focus=node=>node.focus({preventScroll:true});
 const views=(item,side)=>asset('d'+catalog.indexOf(item)+'-'+Number(side)+'.webp');
 const turn=turntable(big,$('#turn'),reduced,(image,it,side)=>loadView(image,views(it,side)));
 const cards=new Map();
 let active=0,items=[],selected=null,confirming=false,leaving=false,frame,flight,retry;
 const owned=(it,s)=>s.owned.includes(it.id);
 const status=(it,s)=>s.equipped===it.id?'使用中':owned(it,s)?'所持中':'';
 function card(it){
  const button=document.createElement('button');
  button.className='pedestal';
  button.innerHTML=packageMarkup(it)+`
    <span class="offer ink">
     ${icon("device")}<span class="offer-state"></span>
     <b>${points(it.price)}</b>${icon("next")}
    </span>`;
  button.onclick=()=>inspect(it);
  return button;
 }
 function drawShelf(){
  if(!panel.open||selected)return;
  const pending=items.filter(it=>!cards.get(it).dataset.rendered);
  if(!pending.length)return;
  const it=pending.find(it=>cards.get(it).querySelector("img").hidden)||pending[0],button=cards.get(it),canvas=button.querySelector('canvas');
  const image=button.querySelector('img');
  const size=Math.min(420,Math.ceil(canvas.offsetWidth*Math.max(2,devicePixelRatio)));
  canvas.width=canvas.height=size;
  if(drawProduct(canvas,it.key,restingYaw)){
   button.dataset.rendered='1';image.hidden=true;
  }else{
   if(image.hidden||image.dataset.failed){
    image.hidden=false;loadView(image,views(it,false));
   }
   // The home renderer can be starting up. Show the static render in the meantime.
   if(!pending.some(it=>cards.get(it).querySelector("img").hidden)){
    retry=setTimeout(drawShelf,500);return;
   }
  }
  frame=requestAnimationFrame(drawShelf);
 }
 function refresh(){
  const s=store.state();
  $('#balance').textContent=points(s.balance);
  for(const warning of root.querySelectorAll('.warning')){
   warning.hidden=s.persistent;
   warning.textContent='保存できないため、変更はこのページを開いている間だけ有効です。';
  }
  items=storefront.filter(it=>active===0?!it.pattern:active===1?it.pattern:owned(it,s));
  for(const it of items){
   if(!cards.has(it))cards.set(it,card(it));
   const button=cards.get(it),state=status(it,s);
   button.dataset.state=state;
   button.querySelector('.offer-state').textContent=state||'未所持';
  }
  const next=items.map(it=>cards.get(it));
  if(next.length!==grid.children.length||next.some((node,i)=>node!==grid.children[i]))grid.replaceChildren(...next);
  cancelAnimationFrame(frame);clearTimeout(retry);
  if(!selected)frame=requestAnimationFrame(drawShelf);
  else if(!leaving)purchaseInfo();
 }
 function show(index){
  active=index;
  resetPrompt(false);
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===active));
  $('.lens').style.transform='translateX('+(active*100)+'%)';
  refresh();list.scrollTop=0;
 }
 tabs.forEach((tab,i)=>tab.onclick=()=>show(i));
 function resetPrompt(ask){
  $('#reset').hidden=ask;$('#askReset').hidden=!ask;
  if(ask){$('#keep').focus();list.scrollTop=list.scrollHeight}
 }
 $('#reset').onclick=()=>resetPrompt(true);
 $('#keep').onclick=()=>{resetPrompt(false);focus($('#reset'))};
 $('#restore').onclick=()=>{store.reset();show(0);focus(tabs[0])};

 function purchaseInfo(purchased=false){
  const s=store.state(),it=selected,have=owned(it,s),using=s.equipped===it.id;
  const shortfall=it.price-s.balance;
  if(have||shortfall>0)confirming=false;
  $('#name').textContent=it.name;
  $('#model').textContent=it.model;
  $('#status').textContent=status(it,s);
  $('#price').textContent=points(it.price);
  $('#message').textContent=confirming?'この端末を購入しますか？':purchased?'購入しました':!have&&shortfall>0?'あと '+points(shortfall)+' 必要です':'';
  $('#calculation').textContent=confirming?'購入後の残高　'+points(s.balance)+' → '+points(s.balance-it.price):
    '所持ポイント（試作）　'+points(s.balance);
  action.hidden=confirming;
  action.disabled=using||(!have&&shortfall>0);
  action.textContent=using?'使用中':have?'着せ替える':points(it.price)+' で購入する';
  $('#buy').hidden=$('#cancel').hidden=!confirming;
  $('#left').hidden=$('#right').hidden=items.length<2||confirming;
 }
 action.onclick=()=>{
  if(leaving||!selected)return;
  if(owned(selected,store.state())){
   if(store.equip(selected.id).ok)close();
   else purchaseInfo();
  }else{
   confirming=true;purchaseInfo();
   if(confirming)$('#cancel').focus();
  }
 };
 $('#cancel').onclick=()=>{confirming=false;purchaseInfo();action.focus()};
 buy.onclick=()=>{
  if(!confirming||!selected||leaving)return;
  confirming=false;
  const result=store.buy(selected.id);
  purchaseInfo(result.ok);
  action.focus();
 };

 // Keep the actual shelf mounted at its scroll position. Both ends of the
 // transition use the same square camera, so even off-centre taps line up.
 function lift(it,returning=false){
  flight?.cancel();
  const target=cards.get(it).querySelector('.toy');
  target.style.visibility='hidden';
  const a=target.getBoundingClientRect(),b=big.getBoundingClientRect();
  const x=a.x+a.width/2-b.x-b.width/2,y=a.y+a.height/2-b.y-b.height/2;
  const poses=[
   {transform:'translate('+x+'px,'+y+'px) scale('+a.width/b.width+') rotate(10deg)'},
   {transform:'translate(0,-3px) scale(1.014) rotate(-2deg)',offset:.74},
   {transform:'none'}
  ];
  if(!reduced){
   if(returning){poses.reverse();poses[1].offset=.16}
   flight=big.animate(poses,{duration:returning?600:900,fill:'both',
     easing:returning?'cubic-bezier(.45,0,.14,1)':'cubic-bezier(.18,.62,.24,1)'});
  }
 }
 function inspect(it,direction=0){
  if(leaving)return;
  if(selected)cards.get(selected).querySelector('.toy').style.visibility='';
  selected=it;confirming=false;
  purchaseInfo();
  list.inert=true;detail.hidden=false;detail.scrollTop=0;
  $('#back').style.visibility='';
  turn.start(it,!direction);
  if(!direction){
   focus($('#name'));
   lift(it);
  }else if(!reduced){
   flight?.cancel();
   flight=big.animate([{opacity:.3,transform:'translateX('+(direction*42)+'px) scale(.96)'},{opacity:1,transform:'none'}],
    {duration:480,easing:'cubic-bezier(.2,.74,.24,1)'});
  }
 }
 function compare(dir){
  if(selected&&!confirming)inspect(items[(items.indexOf(selected)+dir+items.length)%items.length],dir);
 }
 $('#left').onclick=()=>compare(-1);
 $('#right').onclick=()=>compare(1);
 function toShelf(){
  leaving=false;confirming=false;
  for(const toy of grid.querySelectorAll('.toy'))toy.style.visibility='';
  list.classList.remove('returning');
  flight?.cancel();flight=null;
  turn.stop();
  detail.hidden=true;detail.inert=false;detail.classList.remove('returning');
  list.inert=false;$('#back').style.visibility='hidden';
  selected=null;
 }
 const departments=mountDepartments(root,{trigger:key,asset,close,roomMount,spotlight});
 function back(){
  if(departments.back())return;
  if(leaving)return;
  if(confirming){$('#cancel').click();return}
  if(!selected){close();return}
  const button=cards.get(selected);
  const finish=()=>{
   toShelf();
   refresh();
   focus(button.isConnected?button:tabs[active]);
  };
  if(reduced||!button.isConnected){finish();return}
  leaving=true;
  const tile=button.getBoundingClientRect(),area=list.getBoundingClientRect();
  if(tile.bottom>area.bottom||tile.top<area.top)list.scrollTop+=tile.top-area.top+(tile.height-area.height)/2;
  list.classList.add('returning');detail.classList.add('returning');detail.inert=true;
  turn.returnToShelf();
  lift(selected,true);flight.onfinish=finish;
 }
 $('#back').onclick=back;
 panel.oncancel=e=>{e.preventDefault();back()};
 panel.onclick=e=>{
  if(e.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();
 };
 function open(){
  if(panel.open||document.querySelector(':modal'))return;
  toShelf();panel.showModal();
  key.setAttribute('aria-expanded','true');document.documentElement.classList.add('pp-shop-open');
  show(0);focus($('#panelTitle'));
 }
 function close(){
  if(!panel.open)return;
  cancelAnimationFrame(frame);clearTimeout(retry);
  departments.reset();panel.close();toShelf();
  document.documentElement.classList.remove('pp-shop-open');key.setAttribute('aria-expanded','false');
  if(key.isConnected)focus(key);
 }
 key.onclick=open;$('#close').onclick=close;
 const unsubscribe=store.subscribe(()=>{if(panel.open)refresh()});
 const api={open,close,trigger:key,destroy(){
  close();unsubscribe();key.remove();host.remove();positioning.remove();instances.delete(viewer);
 }};
 instances.set(viewer,api);return api;
}
