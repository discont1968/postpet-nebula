// Only the two actors, sample pictures and clock below exist in this study.
const $=s=>document.querySelector(s), dlg=$('dialog'), gallery=$('#gallery'), nav=$('nav');
const btn=(action,label,cls='',attrs='')=>'<button type="button" data-do="'+action+'" class="'+cls+'" '+attrs+'>'+label+'</button>';
const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nice=d=>d.slice(5).replace('-','.');
const drawStamp=m=>stamp(m.slot,impression(m.title,m.body,m.note,m.slot));
const pic=()=>'<figure class="print"><svg class="art" viewBox="134 164 1266 489" role="img" aria-label="夕暮れの湖に映るテントと星、焚き火を眺めるNebula" overflow="hidden"><image href="art/B.webp" width="1536" height="1024"/></svg><figcaption>湖のほとりで</figcaption></figure>';
const paper=m=>'<div class="paper">'+drawStamp(m)+'<strong>'+esc(m.title).replace(/[ァ-ヺー]+[、。]?/gu,w=>w.length<=8?'<span>'+w+'</span>':w)+'</strong><p>'+esc(m.body)+'</p>'+(m.note?'<aside aria-label="本人からのひとこと">'+esc(m.note)+'</aside>':'')+'</div>';
const modeLabels={manual:'自分で届ける',review:'届ける前に確認',auto:'おまかせ'};
const grantLabels={on:'許可あり',off:'共有OFF',unknown:'不明',restricted:'制限あり',revoked:'許可を撤回'};
let db,who,seq,instant,failNext,observer,timer,toastTimer;
const next=()=> 'm'+(++seq);
const other=()=>1-who;
const items=()=>db.feed(who);
const find=id=>items().find(m=>m.id===id);
const mode=()=>db.settings(who).mode;
function reset(){
 who=0;seq=0;failNext=false;
 db=createStudy(()=>instant);
 for(const [date,title,body,note,art] of [
   ['2025-12-12','冬の星座をさがして','帰り道に、きれいに並んだ三つの星を見つけたよ。','','none'],
   ['2026-11-15','湖に星が降るころ','空に星がひとつ灯るたび、湖にもひとつ。焚き火の前で、ふたりで数えたよ。','次は、あったかいココアも持っていこう。','now']
 ]){
   instant=Date.parse(date+'T09:00:00+09:00');
   const p=db.draft(1,{to:0,title,body,note,slot:'A',art}),id=next();
   db.approve(1,p);db.commit(1,id,p);db.deliver(1,id);db.read(0,id);
 }
 instant=Date.parse('2026-12-31T23:59:00+09:00');
 draw();scrollTo(0,0);
}
function toast(t){
 clearTimeout(toastTimer);$('.toast').textContent=t;
 toastTimer=setTimeout(()=>$('.toast').textContent='',2200);
}
function show(title,content,handler){
 stopReading();toast('');
 dlg.innerHTML='<div class="rail"><h2 id="headline">'+esc(title)+'</h2>'+btn('close',svg('cross'),'round','aria-label="閉じる"')+'</div>'+content+'<p class="error" role="alert"></p>';
 dlg.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  if(b.dataset.do==='close')closeSheet();else handler?.(b.dataset.do,b);
 };
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
function closeSheet(){
 dlg.onclick=null;dlg.onchange=null;dlg.close();dlg.replaceChildren();
 watch();
}
dlg.oncancel=e=>{e.preventDefault();closeSheet()};
function finish(msg,id){
 closeSheet();draw();
 if(id)document.getElementById(id)?.scrollIntoView({block:'start'});
 if(msg)toast(msg);
}
function problem(result){
 if(result.ok)return false;
 const msg=({blocked:'共有できません。許可を確認してください。',input:'本文と見出しを入力してください。',spent:'この切手は使用済みです。',review:'内容が変わりました。もう一度お試しください。'})[result.reason]||'操作できませんでした。';
 if(dlg.open)dlg.querySelector('.error').textContent=msg;else toast(msg);
 return true;
}
function drawNav(){
 nav.innerHTML=people.map((n,i)=>btn('actor','<span class="dot"></span>'+n,'','data-i="'+i+'" aria-pressed="'+(i===who)+'" data-unread="'+db.feed(i).some(m=>m.unread)+'"')).join('');
}
function credit(m,last,album){
 const allow=last&&!album&&m.status==='received';
 const actions=m.mine?btn('note',svg('pen'),'respond','aria-label="書き添える"')+(m.hearts?'<span class="count">'+svg('heart')+m.hearts+'</span>':''):
 '<span class="readFlag">'+(m.unread?'未読':'')+'</span>'+btn('reply',svg('reply'),'respond','aria-label="返事を書く"')+btn('heart',svg('heart')+(m.hearts||''),'heart','aria-label="'+(m.liked?'ハートを取り消す':'ハートをつける')+'" aria-pressed="'+m.liked+'"');
 return '<footer>'+svg('post')+'<b>'+people[m.from]+'</b><time>'+nice(m.date)+'</time>'+(allow?actions:'')+'</footer>';
}
function card(m,album=false){
 const notes=m.notes.map(n=>'<div class="addition"><time>'+nice(n.date)+'</time>'+esc(n.body)+'</div>').join('');
 const replies=m.replies.length?'<div class="answers">'+m.replies.map(n=>'<div class="answer"><b>'+people[n.who]+'</b><span>'+esc(n.body)+'</span></div>').join('')+'</div>':'';
 let extra='';
 if(!album && m.mine){
   if(m.status==='failed')extra='<small>まだ届いていません</small>'+btn('retry','再送する','retry')+btn('cancel','取り消す');
   else if(m.picture==='waiting')extra=btn('arrive',svg('photo')+'あとから絵を届ける','textlink');
   else if(m.picture==='failed')extra='<small>絵を用意できませんでした</small>'+btn('arrive','絵を再試行','textlink');
   else if(m.picture==='preview')extra=btn('arrive','絵を確認する','textlink');
 }
 const photo=m.picture==='visible';
 return '<article '+(album?'data-album="'+m.id+'"':'id="'+m.id+'"')+'><div class="pedestal">'+paper(m)+notes+
   (photo?credit(m,false,album)+'</div><div class="pedestal">'+pic():'')+
   (extra?'<div class="article-state">'+extra+'</div>':'')+credit(m,true,album)+replies+'</div></article>';
}
function draw(){
 drawNav();
 const list=items(),ok=db.allowed(who,other());
 gallery.innerHTML='<div class="toolbar">'+btn('write',svg('pen')+'手紙を書く','write',ok?'':'disabled')+'</div>'+
  (list.length?list.map(m=>card(m)).join(''):'<div class="empty">'+svg('post')+'<p>'+(ok?'まだお手紙はありません。':'共有をお休みしています。')+'</p></div>');
 watch();
}
// Body on screen for 650 ms is the study's reading threshold. Arrival alone never reads.
function stopReading(){
 observer?.disconnect();observer=null;clearTimeout(timer);
}
function watch(){
 stopReading();
 if((dlg.open&&!dlg.querySelector('.page'))||document.hidden)return;
 const visible=new Set(),viewer=who;
 const mark=()=>{
  if(viewer!==who||document.hidden||observer!==current)return;
  for(const node of visible){
   if(!node.isConnected)continue;
   const id=node.closest('article').id||node.closest('article').dataset.album;
   const rect=node.getBoundingClientRect();
   const bounds=dlg.open?dlg.getBoundingClientRect():{top:0,bottom:innerHeight};
   if(Math.min(rect.bottom,bounds.bottom)-Math.max(rect.top,bounds.top+(dlg.open?70:0))<Math.min(32,rect.height*.75))continue;
   if(db.read(who,id).ok){
    const label=node.closest('article').querySelector('.readFlag');
    if(label)label.textContent='';
   }
  }
  drawNav();
 };
 const current=new IntersectionObserver(changes=>{
   if(observer!==current)return;
   for(const c of changes){
    if(c.intersectionRect.height>=Math.min(32,c.boundingClientRect.height*.75))visible.add(c.target);
    else visible.delete(c.target);
   }
   clearTimeout(timer);timer=setTimeout(mark,650);
 },{threshold:[0,.02,.25,.5,.75,1]});
 observer=current;
 for(const m of items())if(m.unread){
   const target=dlg.open?dlg.querySelector('[data-album='+m.id+'] .paper p'):$('#'+m.id+' .paper p');
   if(target)current.observe(target);
 }
}
document.addEventListener('visibilitychange',watch);
nav.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 who=Number(b.dataset.i);toast('');draw();scrollTo(0,0);
};
function compose(prev={}){
 const slots=db.remaining(who);
 if(!slots.length){
   const rows=items().filter(m=>m.mine&&m.status==='received');
   show('今月の切手','<p>今月は3通の思い出を残したよ。</p><p class="statusline">来月、また新しい切手が届くよ。</p>'+
    (rows.length?'<p class="statusline">これまでのお手紙に書き添えられます。</p>'+rows.map(m=>btn('add',esc(m.title),'lift row','data-id="'+m.id+'"')).join(''):''),
    (_,b)=>respond(find(b.dataset.id)));return;
 }
 const to=other(),review=mode()==='review',slot=prev.slot||slots[0];
 const arts={none:'なし',now:'いま添える',later:'あとから'};
 const labels={A:'白',C:'桜色',D:'水色'};
 show(people[to]+' へ','<div class="speak">'+stamp(slot,null,true)+'<span>'+people[who]+' からのお手紙</span></div>'+
  '<label>本文<textarea id="body" rows="3" maxlength="1200" placeholder="きょう、どんなことがあった？">'+esc(prev.body||'')+'</textarea></label>'+
  btn('example','例を入れる　「湖でキャンプ」','example')+
  '<label>そのまま添えるひとこと（任意）<textarea id="note" rows="1" maxlength="240">'+esc(prev.note||'')+'</textarea></label>'+
  '<label>湖の見本写真</label><div class="choices">'+Object.entries(arts).map(([k,v])=>btn('art',v,'','data-value="'+k+'" aria-pressed="'+(k===(prev.art||'none'))+'"')).join('')+'</div>'+
  '<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+slots.length+'枚</small></div><div class="stamps">'+
  slots.map(s=>btn('stamp',stamp(s,null,true),'','aria-label="'+labels[s]+'の切手" data-value="'+s+'" aria-pressed="'+(s===slot)+'"')).join('')+'</div>'+
  '<p class="footnote">架空の文面でお試しください。実送信はありません。</p>'+
  btn('go',review?'届ける前に確認':people[to]+'へ届ける（試作）','primary'),(act,b)=>{
   if(act==='example'){$('#body').value='湖でキャンプをしたよ。火を囲んでいたら、いつの間にか空いっぱいの星。';return}
   if(act==='art'||act==='stamp'){
    for(const x of b.parentElement.children)x.setAttribute('aria-pressed',String(x===b));return
   }
   const data={to,body:$('#body').value,note:$('#note').value,slot:$('.stamps [aria-pressed=true]').dataset.value,art:$('.choices [aria-pressed=true]').dataset.value};
   if(!data.body.trim()){dlg.querySelector('.error').textContent='本文を入力してください。';return}
   data.title=/キャンプ|湖/.test(data.body)?'湖のほとりから':/紙飛行機/.test(data.body)?'紙飛行機の旅':people[to]+'へ';
   const intent=db.draft(who,data);if(problem(intent))return;
   if(review)proof(intent);else send(intent);
 });
}
function proof(p){
 show('届ける前に','<p>'+people[who]+' から '+people[p.to]+' へ</p><div class="preview">'+paper(p)+(p.art==='none'?'':pic())+'</div>'+
 (p.art==='later'?'<p class="footnote">絵はあとから同じ手紙に加わります。</p>':'')+
 btn('send','切手を1枚使って届ける（試作）','primary')+btn('edit','書き直す','back'),act=>{
  if(act==='edit')return compose(p);
  if(db.approve(who,p))send(p);else problem({reason:'review'});
 });
}
function send(p){
 const id=next();if(problem(db.commit(who,id,p)))return;
 const sent=db.deliver(who,id,failNext);failNext=false;
 finish(sent.ok?people[p.to]+'に届きました':'配達できませんでした');scrollTo(0,0);
}
function respond(m){
 if(!m)return;
 const rev=db.version(),action=next();
 show(m.mine?'書き添える':'返事を書く','<p class="sheet-title">'+esc(m.title)+'</p><label>'+ (m.mine?'書き添える言葉':'お返事')+'<textarea id="reply" rows="4" maxlength="400"></textarea></label><p class="footnote">切手は使いません。</p>'+btn('submit',m.mine?'この一通に加える':'返事を届ける（試作）','primary'),()=>{
   const value=$('#reply').value;
   if(!value.trim()){dlg.querySelector('.error').textContent='言葉を入力してください。';return}
   if(!problem(db.act(who,m.id,m.mine?'note':'reply',value,action,rev)))finish(m.mine?'書き添えました':'返事が届きました');
 });
}
function late(m){
 const rev=db.version();
 if(problem(db.picture(who,m.id,'arrive',rev)))return;
 if(find(m.id).picture==='visible'){finish('絵が加わりました');return}
 draw();
 show('絵を添える前に','<p>'+people[m.to]+' へ</p><div class="preview">'+paper(m)+pic()+'</div>'+btn('attach','この一通に添える','primary')+btn('skip','見送る','back'),act=>{
   if(!problem(db.picture(who,m.id,act,rev)))finish(act==='attach'?'絵が加わりました':'本文を残しました');
 });
}
gallery.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const act=b.dataset.do;if(act==='write')return compose();
 const m=find(b.closest('article')?.id);if(!m)return;
 if(act==='note'||act==='reply')return respond(m);
 if(act==='arrive')return late(m);
 if(act==='heart'&&!problem(db.act(who,m.id,'heart',!m.liked,next(),db.version())))draw();
 if(act==='retry'&&!problem(db.deliver(who,m.id)))finish(people[m.to]+'に届きました');
 if(act==='cancel'&&!problem(db.cancel(who,m.id)))finish('配達を取り消しました');
};
function shelf(){
 const volumes=new Map();
 for(const m of items().reverse().filter(x=>x.status==='received')){
  const y=m.date.slice(0,4);
  if(!volumes.has(y))volumes.set(y,[]);
  volumes.get(y).push(m);
 }
 show('部屋の本棚',volumes.size?'<div class="books">'+[...volumes].reverse().map(([y,list])=>btn('open','<span class="cover"><b>'+y+'</b>'+drawStamp(list[0])+'<span>'+list.length+'通</span></span>','volume','data-year="'+y+'"')).join('')+'</div>':'<p class="empty">いま読める手紙はありません。</p>',(_,b)=>volume(b.dataset.year,0));
}
function volume(year,index){
 const pages=items().reverse().filter(m=>m.status==='received'&&m.date.startsWith(year)),m=pages[index];
 if(!m)return shelf();
 show(year+'年のアルバム','<div class="pagebar">'+btn('prev','前へ','',index?'':'disabled')+'<span>'+ (index+1)+' / '+pages.length+'</span>'+btn('next','次へ','',index===pages.length-1?'disabled':'')+'</div><div class="page">'+card(m,true)+'</div>'+btn('jump','元の手紙へ','lift row')+btn('books','本棚へ','back'),act=>{
   if(act==='books')return shelf();
   if(act==='jump'){
    closeSheet();draw();document.getElementById(m.id)?.scrollIntoView({block:'start'});return
   }
   volume(year,index+(act==='prev'?-1:1));
 });
 watch();
}
function settings(){
 show('手紙の届け方','<p>'+people[who]+' の設定</p>'+Object.entries(modeLabels).map(([v,l])=>'<label class="option"><input type="radio" name="mode" value="'+v+'" '+(mode()===v?'checked':'')+'>'+(v==='auto'?people[who]+'に':'')+l+'</label>').join('')+'<p class="footnote">「届ける前に確認」のときだけ確認画面を表示します。<br>この試作の中だけで有効です。</p>'+btn('done','完了','primary'),()=>{
   const newMode=dlg.querySelector('input:checked').value;
   if(mode()!==newMode)db.configure(who,'mode',newMode);
   finish('届け方を設定しました');
 });
}
function lab(){
 const pending=items().find(m=>m.mine&&m.status==='received'&&m.picture==='waiting');
 show('試作の操作','<p>名前を切り替えると相手の手紙が読めます。架空の時刻と共有状態をここで試せます。</p>'+
  '<div class="sharing">'+people.map((name,i)=>'<label>'+name+' の共有状態<select data-user="'+i+'">'+Object.entries(grantLabels).map(([value,label])=>'<option value="'+value+'" '+(db.settings(i).share===value?'selected':'')+'>'+label+'</option>').join('')+'</select></label>').join('')+'</div>'+
  '<p class="footnote">撤回した手紙は再許可しても戻りません。</p>'+
  '<label class="option"><input id="offline" type="checkbox" '+(failNext?'checked':'')+'>次の配達を失敗させる</label>'+
  (pending?btn('fail','後着の絵を失敗させる','row lift'):'')+
  '<p class="fine">日本時間　'+db.today()+'</p>'+btn('month','翌月の1日に進める','lift row')+
  btn('reset','試作を最初に戻す','row warn')+btn('done','戻る','primary'),act=>{
   if(act==='reset'){closeSheet();reset();return}
   if(act==='month'){
    const [y,m]=db.today().split('-').map(Number);instant=Date.UTC(y,m,1)-9*3600000;
   }
   if(act==='fail'&&pending)db.picture(who,pending.id,'fail',db.version());
   finish(act==='month'?db.today()+' に進みました':'');
 });
 dlg.onchange=e=>{
   if(e.target.id==='offline')failNext=e.target.checked;
   if(e.target.matches('select')){
    db.configure(Number(e.target.dataset.user),'share',e.target.value);draw();
    // Discard the operation targeting the previously visible sample.
    dlg.querySelector('[data-do=fail]')?.remove();
   }
 };
}
$('header').onclick=e=>{
 const act=e.target.closest('button')?.dataset.do;
 if(act==='shelf')shelf();if(act==='settings')settings();
};
$('.lab button').onclick=lab;
window.addEventListener('pagehide',()=>{closeSheet();stopReading();toast('');gallery.replaceChildren();nav.replaceChildren();db=null});
window.addEventListener('pageshow',()=>{if(!db)reset()});
reset();
