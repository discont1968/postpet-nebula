import {makeRoom} from '../../room.js';
import {party,isFurniture,fresh,check,findSlot,load,save,items,slots,field,kind,used,change,clone} from './model.js';
import {makeStudio} from './scene.js';
import css from './style.css';
const icons={
 back:'M15 4 7 12l8 8',next:'M9 5l7 7-7 7',close:'M5 5l14 14M5 19 19 5',
 bag:'M4 8h16l1 13H3ZM8 9V6a4 4 0 0 1 8 0v3',home:'M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7',
 sofa:'M5 11V6q0-3 3-3h8q3 0 3 3v5M2 17v-6a2 2 0 0 1 4 0v3h12v-3a2 2 0 0 1 4 0v6q0 2-2 2H4q-2 0-2-2M5 19v2M19 19v2',
 wall:'M4 2h16v20H4ZM8 3v18m4 0V3m4 0v18',floor:'M1 12 12 3l11 9-11 9ZM6 8l11 9M7 17 18 8',
 undo:'M9 5 3 10l6 5M4 10h11a6 6 0 0 1 0 12h-2',turn:'M20 8a9 9 0 1 0 1 7M20 2v7h-7',
 box:'M2 7l10-5 10 5v11l-10 5-10-5ZM2 7l10 5 10-5M12 12v11M7 4.5l10 5',
 lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',check:'M3 12l6 6L21 5',
 wallet:'M21 9H6c-4 0-4-6 0-6h12v6M3 6v12q0 3 3 3h15V9M21 13h-5v4h5',
 device:'M12 2c-8 0-13 20 0 20S20 2 12 2ZM9 9h6v6H9ZM11 18h2',
 charm:'M4 3h7v7H4Zm8 9 5-5 5 5-5 6-5-6ZM9 11l4 4M6 3V1',
 eye:'M1 12Q12 -3 23 12Q12 27 1 12ZM16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0',
 plus:'M12 5v14M5 12h14',edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4'
};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
const btn=(cmd,text,cls='',more='')=>'<button type="button" data-cmd="'+cmd+'" class="'+cls+'" '+more+'>'+text+'</button>';
const cap=(cmd,k,title)=>btn(cmd,ico(k),'cap','aria-label="'+title+'"');
const line=(s,c='')=>'<p class="line '+c+'">'+s+'</p>';
const seg=(opts,cur,prefix='tab')=>'<nav class="switch">'+opts.map((a,i)=>btn(prefix+i,a,i===cur?'active':'','aria-pressed="'+(cur===i)+'"')).join('')+'</nav>';
const controls=(...a)=>'<div class="actions">'+a.join('')+'</div>';
const position=(x,y)=>'style="left:'+x+'%;top:'+y+'%"';
const word=i=>items[i][1];
const labels=['家具','壁','床','所持中'];
const forms=['sofa','wall','floor','box'];

export function mountRoom(host,{role='visitor',entry='home',onClose,onSection,assetBase='assets/',fixture=null,images=null,returnToLetters=false}={}){
 const root=host.shadowRoot||host.attachShadow({mode:'open'});
 root.innerHTML='<style>'+css+'</style><main></main>';
 const body=root.querySelector('main'),$=q=>root.querySelector(q),asset=n=>images?.[n]??assetBase+n;
 const owner=role==='owner',reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const session={};
 let choice=2,day=false,partyMode=false,matched=0,surface,painter,loaded=-1;
 let base=fresh(),locked=false,studio,dead=false,tab=0,id=0,slot=-1,mode=0,visiting=!owner,screen=owner&&entry==='store'?'store':'home';
 let source='store',draft,history=[],note='',scroll=0,selectedMode=0,stop=()=>{},resizeTimer;
 const demo=fresh();demo.placements=[null,{id:0,turn:1},{id:3,turn:0},null];demo.wall=4;demo.owned.push(4);
 const view=fixture&&!owner&&!check(fixture)?clone(fixture):demo;
 if(owner)try{base=load(localStorage)}catch{locked=true}
 const isOwner=()=>owner&&!visiting&&!locked;
 const logo=()=>'<img alt="Postchi" class="logo" src="'+asset('postchi-c.png')+'">';
 function head(title,left='',right=''){return '<header>'+(left||logo())+'<h1>'+title+'</h1>'+(right||'<span></span>')+'</header>'}
 function pack(i,live=false){
  const [name,,sku,art]=items[i],src=live?'arch':art;
  const picture=i<6?'<img class="product" alt="" src="'+asset(src+'.png')+'">':'<div class="material '+art+'"></div>';
  return '<div class="package"><div class="window">'+picture+(live?'<div class="turntable"></div>':'')+logo()+'<div class="number">No. <b>0'+(i+1)+'</b></div></div><div class="print"><strong>'+name+'</strong><div>'+sku+'<i></i></div></div></div>'
 }
 function card(i){
  const status=used(base,i)?'使用中':base.owned.includes(i)?'所持中':'未所持';
  return btn('item'+i,pack(i)+'<div class="state">'+ico(forms[labels.indexOf(kind(i))])+'<span>'+status+'</span><b>'+(status==='未所持'?'— pt':'')+'</b>'+ico('next')+'</div>','plate','aria-label="'+word(i)+' '+status+'"')
 }
 function store(){
  const ids=items.slice(0,8).map((_,i)=>i).filter(i=>tab===3?base.owned.includes(i):kind(i)===labels[tab]);
  return head('ストア','',cap('home','close','自室へ戻る'))+
   '<div class="storetop">'+seg([ico('device')+'端末',ico('charm')+'アクセサリー',ico('sofa')+'ルーム'],2,'section')+
   '<nav class="types">'+labels.map((a,i)=>btn('tab'+i,a,tab===i?'here':'','aria-pressed="'+(tab===i)+'"')).join('')+'</nav>'+
   '<div class="wallet">'+ico('wallet')+'所持ポイント（試作）<b>1,200 pt</b></div></div>'+
   '<section class="grid">'+ids.map(card).join('')+'</section>'+line('価格未定 · 仮購入でポイントは変わりません。')+
   '<footer>'+btn('home',ico('home')+'自室へ戻る','key')+'</footer>'
 }
 function detail(){
  const motion=id<4&&mode>0&&!reduced.matches;
  return head('商品の詳細',cap('store','back','ストアへ戻る'),cap('home','home','自室へ'))+
   '<div class="focus"><div class="plate">'+pack(id,motion)+'</div></div>'+
   '<h2>'+word(id)+'</h2>'+line((base.owned.includes(id)?used(base,id)?'使用中':'所持中':'未所持　／　価格未定')+'　·　'+kind(id))+
   (id>=4?line('自室の'+kind(id)+'全体で色と柄を確認できます。'):reduced.matches?line('動きを減らす設定のため、静止画で表示しています。'):
    '<div class="motion">'+seg(id===0?['静止画','連番','3D回転']:['静止画','3D回転'],id===0?mode:mode?1:0,'spin')+'</div>'+
    line(mode===0?'箱の中で、家具を一周させてみよう。':mode===1?'事前に描いた192コマを再生中':'選んだ模型だけを3Dで回転中'))+
   controls(btn('trial',ico('sofa')+(used(base,id)?'自室で見る':'自室で試す'),'key primary'))+line('残高は変わりません。保存先はこの端末のみ。')
 }
 function headerRoom(){
  const back=returnToLetters?'<a class="return" href="/letters/" aria-label="本体に戻る">'+ico('back')+'本体へ</a>':'';
  if(visiting)return head('友だちの部屋',back,owner?cap('mine','home','自室に戻る'):onClose?cap('leave','close','閉じる'):'');
  return head('自分の部屋',back||(onClose?cap('leave','close','閉じる'):''),cap('visit','eye','友だちの部屋を見る'))
 }
 function stage(){return '<div class="stage" aria-label="部屋のプレビュー"></div>'}
 function compare(){
  if(visiting)return '';
  return '<div class="compare">'+seg(['現行 8×8','H02 12×12','星の部屋'],choice,'room')+'</div>'
 }
 function options(){
  if(visiting)return '';
  const txt=choice===0?'現行の部屋を同じポーズで比較':choice===1?'H02の家具と内装を現行の光で比較':'12×12　·　星の部屋';
  return '<div class="compare"><h2>'+txt+'</h2>'+controls(
   btn('cast',partyMode&&choice!==0?'1体に戻す':'4体で見る','key',choice===0?'disabled':''),
   btn('time',day?'夜にする':'昼にする','key'),
   btn('scale',matched?'全景に戻す':choice===0?'12×12の倍率':'現行の倍率','key '+(matched?'sel':'')))+
   line(matched?(matched===9.25?'現行 8×8':'星の部屋')+'に全室の縮尺を合わせています':'各部屋の全景を表示中　·　俯角 25.27°')+'</div>'
 }
 function home(){
  return headerRoom()+compare()+stage()+options()+'<div class="tray">'+(visiting?'<h2>'+ico('lock')+'閲覧のみ</h2>'+line('友だちの家具や内装は変更できません。')+(owner?controls(btn('mine','自室へ戻る','key')):''):
  locked?line('保存データを読み込めません。上書きを防ぐため閲覧専用です。'):
  '<h2>ネビュラの部屋</h2>'+line(note||'模様替えは「星の部屋」に反映されます。')+
  controls(btn('store',ico('bag')+'ストア','key'),btn('edit',ico('edit')+'模様替え','key primary'))+
  '<div class="little">'+btn('visit',ico('eye')+'友だちの部屋へ')+'</div>')+'</div>'+line('ROOM 03　·　比較試作　／　端末内のみ','fine')
 }
 function edit(){
  return head('模様替え',cap('home','back','自室へ戻る'),cap('store','bag','ストア'))+stage()+
   '<div class="tray">'+seg(labels.slice(0,3).map((x,i)=>ico(forms[i])+x),tab,'editTab')+
   (tab===0?line('部屋の番号を選んで、置くものを決めます。')+
    '<div class="list">'+slots.map(([,,n],k)=>btn('slot'+k,'<b>'+(k+1)+'</b>'+n+'<small>'+(base.placements[k]?word(base.placements[k].id):'空き')+'</small>'+ico('next'),'linebtn')).join('')+'</div>':
    chooser([tab===1?4:5,tab===1?6:7]))+'</div>'
 }
 function chooser(ids){
  return '<div class="choices">'+ids.map(i=>btn('pick'+i,'<b>'+word(i)+'</b><small>'+(used(base,i)?'使用中':base.owned.includes(i)?'所持中':'試し置き')+'</small>'+ico('next'),'linebtn')).join('')+'</div>'
 }
 function choose(){
  const v=base.placements[slot];
  return head('置く家具を選ぶ',cap('edit','back','場所を選び直す'),cap('store','bag','ストア'))+stage()+
   '<div class="tray"><h2>'+ (slot+1)+'　'+slots[slot][2]+'</h2>'+line(v?'今は'+word(v.id)+'を使用中。置き換えると持ち物に戻ります。':'所持品も、まだ持っていない家具も試せます。')+
   chooser([0,1,2,3,8,9].sort((a,b)=>(b===v?.id)-(a===v?.id)))+'</div>'
 }
 function begin(i,j=-1){
  id=i;history=[];note='';
  const old=findSlot(base,i);
  const target=j>=0?j:old>=0?old:Math.max(0,base.placements.indexOf(null));
  draft=change(base,i,target);
  if(JSON.stringify(draft)!==JSON.stringify(base))history.push(clone(base));
  screen='trial'
 }
 function update(next){
  if(JSON.stringify(draft)!==JSON.stringify(next)){history.push(draft);draft=next}
 }
 function trial(){
  const placed=findSlot(draft,id),owned=base.owned.includes(id),changed=JSON.stringify(draft)!==JSON.stringify(base);
  const lost=base.placements.find(v=>v&&findSlot(draft,v.id)<0);
  const desc=lost?word(lost.id)+'は持ち物に戻ります。':!isFurniture(id)?'部屋全体で柄を確認できます。':placed<0?'番号を選ぶと、もう一度置けます。':'番号を選んで移動。鍵の場所には置けません。';
  return head('試し置き',btn('cancel','取消','text'),btn('undo',ico('undo')+'戻す','text',history.length?'':'disabled'))+
   stage()+'<div class="tray"><h2>'+word(id)+'</h2>'+
   line((owned?'所持中':'未所持')+(isFurniture(id)&&placed>=0?'　／　'+slots[placed][2]+'　·　'+draft.placements[placed].turn*90+'°':''))+
   (isFurniture(id)?'<nav class="spots">'+slots.map((a,j)=>btn('move'+j,(j+1)+' '+a[2],placed===j?'selected':'')).join('')+'</nav>'+
   controls(btn('rotate',ico('turn')+'90° 回転','key',placed<0?'disabled':''),btn('remove',ico('box')+'持ち物へ','key',!owned||placed<0?'disabled':'')):
   controls(...[id%2?5:4,id%2?7:6].map(i=>btn('material'+i,word(i),'key '+(draft[field(id)]===i?'sel':'')))))+
   line(note||desc,'feedback')+controls(btn('save',owned?'保存する':'仮購入の確認へ','key primary',changed&&used(draft,id)||changed&&owned?'':'disabled'))+'</div>'
 }
 function confirm(){
  return head('仮購入の確認',cap('resume','back','試し置きへ戻る'))+stage()+
   '<div class="tray"><h2>'+word(id)+'</h2>'+line('未所持　／　価格未定')+line('仮の持ち物に追加し、この配置を保存します。<br>課金もポイントの増減もありません。')+
   controls(btn('resume','戻る','key'),btn('buy','仮購入して保存','key primary'))+'</div>'
 }
 function commit(buy){
  try{base=save(localStorage,isOwner(),base,draft,buy?id:null)}
  catch(e){note=e.message?.includes('別の画面')?e.message:'保存できませんでした。下書きを保持しています。';screen='trial';return}
  screen='home';tab=0;note=(buy?'仮購入して':'')+'この端末に保存しました。';history=[];draft=null
 }
 function handle(cmd){
  const i=Number(cmd.slice(-1)),action=cmd.replace(/\d$/,'');
  note='';
  if(action==='leave'){onClose?.();return}
  if(action==='mine'&&owner){visiting=false;screen='home';draw();return}
  if(action==='visit'&&owner){visiting=true;screen='home';draw();return}
  if(!isOwner())return;
  if(screen==='store')scroll=body.scrollTop;
  switch(action){
   case 'room':choice=i;break;
   case 'cast':partyMode=!partyMode;break;
   case 'time':day=!day;break;
   case 'scale':matched=matched?0:choice===0?13.875:9.25;break;
   case 'home':screen='home';tab=0;break;
   case 'store':choice=2;if(screen!=='detail'){scroll=0;tab=0}screen='store';break;
   case 'tab':tab=i;scroll=0;break;
   case 'section':if(i!==2){if(onSection){onSection(['device','accessories'][i]);return}screen='outside';id=i}break;
   case 'item':id=i;mode=i<4&&!reduced.matches?2:0;screen='detail';break;
   case 'spin':mode=id===0?i:i*2;break;
   case 'edit':choice=2;tab=0;screen='edit';break;
   case 'editTab':tab=i;break;
   case 'slot':slot=i;screen='choose';break;
   case 'pick':source=screen;begin(i,tab===0?slot:-1);break;
   case 'trial':source='detail';begin(id);break;
   case 'cancel':draft=null;history=[];screen=source;break;
   case 'undo':if(history.length){draft=history.pop();if(!isFurniture(id))id=draft[field(id)]}break;
   case 'move':update(change(base,id,i,draft.placements[findSlot(draft,id)]?.turn));break;
   case 'rotate':{const j=findSlot(draft,id);if(j>=0)update(change(draft,id,j,(draft.placements[j].turn+1)%4));break}
   case 'remove':if(base.owned.includes(id))update(change(base,id,-1));break;
   case 'material':id=i;update(change(draft,i));break;
   case 'protect':note=['ドアからポストまでの通路は空けておきます。','ポストは固定です。','思い出の展示枠は確保されています。','アルバムと通信デスクは固定です。','中央は会話と方向転換のために空けます。'][i];break;
   case 'resume':screen='trial';break;
   case 'save':if(screen!=='trial')return;if(!base.owned.includes(id))screen='confirm';else commit(false);break;
   case 'buy':if(screen==='confirm')commit(true);break;
   default:return;
  }
  draw()
 }
 async function renderStage(){
  const el=$('.stage');
  const state=visiting?view:screen==='trial'||screen==='confirm'?draft:base;
  const version=screen==='home'&&!visiting?choice:2;
  if(version!==loaded){
   loaded=version;surface=document.createElement('canvas');
   painter=makeRoom(surface,version,session)
  }
  const paint=await painter;
  if(dead||!el.isConnected||!body.contains(el))return;
  const span=screen==='home'&&!visiting&&matched|| (version===0?9.25:13.875);
  const groupShot=partyMode&&screen==='home'&&!visiting&&version!==0;
  const [x,z,yaw]=groupShot?party[0]:[6.25,6.4,.69813];
  const life={phase:day?'noon':'night',face:'neutral',prop:'none',action:'pose',speed:0,stride:0,
    x:(x-6)*.75,z:(z-6)*.75,yaw,headTurn:0,focus:0,read:0,grip:0,release:0,offer:0,postTime:50};
  paint(.68,0,-1,Math.round(el.clientWidth*Math.min(devicePixelRatio||1,2)),false,99,{life,span,groupShot,layout:state});
  surface.setAttribute('aria-label',(['現行 8×8','H02 12×12','星の部屋 12×12'][version])+(groupShot?'・4体':'・1体'));
  surface.dataset.span=span;surface.dataset.room=version;surface.dataset.cast=groupShot?4:1;el.append(surface);
  const project=(x,y,z)=>{
   const X=(x-6)*.75,Z=(z-6)*.75,c=Math.cos(.69813),s=Math.sin(.69813);
   return [50+100*(X*c-Z*s)/span,50-100*(y*.75*Math.cos(.441)-(X*s+Z*c)*Math.sin(.441)-.89)/span*852/736]
  };
  if(screen==='trial'&&isFurniture(id)||screen==='choose'||screen==='edit'&&tab===0){
   const active=screen==='trial'?findSlot(draft,id):screen==='choose'?slot:-1;
   for(const [j,[x,z,n]] of slots.entries()){
    const pos=project(x,.33,z);
    el.insertAdjacentHTML('beforeend',btn((screen==='trial'?'move':'slot')+j,j+1,'pin '+(active===j?'selected':''),position(...pos)+' aria-label="候補 '+n+'"'))
   }
   if(screen==='trial')[[9.45,2.33,.52],[11.25,1.2,11.25],[1.35,1.1,10.54],[2.9,1.65,.8],[6.25,.1,8.1]].forEach((v,j)=>{
    el.insertAdjacentHTML('beforeend',btn('protect'+j,ico('lock'),'pin fixed',position(...project(...v))+' aria-label="'+['入口の保護','ポストの保護','記念品の保護','アルバムと通信デスクの保護','中央の保護'][j]+'"'))
   })
  }
 }
 function motion(){
  const el=$('.turntable');if(!el)return;
  let raf=0,active=false,angle=0,last=0,visible=false,frames=0,nextFrame=0;
  const flip=mode===1;
  if(flip){el.classList.add('atlas');el.style.backgroundImage='url("'+asset('chair.webp')+'")'}
  else {studio??=makeStudio();studio.setup(el,id);studio.frame(-.25)}
  function step(t){
   if(!active)return;
   const delay=flip?1000/12:1000/24;
   if(!last||t>=nextFrame-1){
    nextFrame=!last||t-nextFrame>delay?t+delay:nextFrame+delay;
    if(last)angle=(angle+Math.min(190,t-last)/16000)%1;
    last=t;
    if(flip){const k=Math.floor(angle*192);el.style.backgroundPosition=(k%16*100/15)+'% '+(Math.floor(k/16)*100/11)+'%'}
    else studio.frame(angle*2*Math.PI-.25);
    el.dataset.frames=++frames
   }
   raf=requestAnimationFrame(step)
  }
  function sync(){
   const next=visible&&!document.hidden&&!reduced.matches&&el.isConnected;
   if(next===active)return;
   active=next;cancelAnimationFrame(raf);last=0;
   if(active)raf=requestAnimationFrame(step)
  }
  const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync()});
  io.observe(el);document.addEventListener('visibilitychange',sync);
  stop=()=>{active=false;cancelAnimationFrame(raf);io.disconnect();document.removeEventListener('visibilitychange',sync)}
 }
 const pages={home,store,edit,detail,trial,choose,confirm,outside:()=>head('ストア',cap('store','back','ストアへ戻る'))+'<div class="tray"><h2>'+['端末','アクセサリー'][id]+'</h2>'+line('この試作ではルーム売り場を体験できます。')+controls(btn('store','ルームへ','key primary'))+'</div>'};
 function draw(){
  const y = screen===body.dataset.page ? body.scrollTop : 0;
  stop();stop=()=>{};body.dataset.page=screen;
  body.innerHTML=pages[screen]();body.scrollTop=screen==='store'?scroll:y;
  try{if($('.stage'))renderStage().catch(e=>{console.error(e);const el=$('.stage');if(el)el.innerHTML=line('部屋を表示できません。ページを読み直してください。')});if($('.turntable'))motion()}
  catch(e){console.error(e);if($('.stage'))$('.stage').innerHTML=line('3Dを表示できません。WebGL 2を確認してください。');else if(mode){mode=0;draw()}}
 }
 function click(e){const b=e.target.closest('button[data-cmd]');if(b&&!b.disabled)handle(b.dataset.cmd)}
 function redraw(){clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(!dead&&($('.stage')||$('.turntable')))draw()},110)}
 function reduce(){if(reduced.matches){mode=0;draw()}}
 // Safari changes 100dvh while the address bar moves. Only redraw for width changes.
 let lastWidth=host.clientWidth;
 const observer=new ResizeObserver(()=>{if(host.clientWidth!==lastWidth){lastWidth=host.clientWidth;redraw()}});
 observer.observe(host);
 body.addEventListener('click',click);reduced.addEventListener('change',reduce);
 draw();
 return {stats:()=>studio?.stats()||null,destroy(){dead=true;clearTimeout(resizeTimer);observer.disconnect();stop();studio?.dispose();reduced.removeEventListener('change',reduce);body.removeEventListener('click',click);root.replaceChildren()}}
}
