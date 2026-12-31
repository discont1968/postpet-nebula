// Only the two actors, sample pictures and clock below exist in this study.
const $=s=>document.querySelector(s), dlg=$('dialog'), gallery=$('#gallery'), nav=$('nav');
const btn=(action,label,cls='',attrs='')=>'<button type="button" data-do="'+action+'" class="'+cls+'" '+attrs+'>'+label+'</button>';
const svg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const nice=d=>d.slice(5).replace('-','.');
const drawStamp=m=>stamp(m.slot,impression(m.title,m.body,m.note,m.slot));
const additions=m=>(m.notes||[]).map(n=>'<span class="addition"><time>'+nice(n.date)+'</time>'+esc(n.body)+'</span>').join('');
const paper=m=>'<div class="paper">'+drawStamp(m)+'<strong>'+esc(m.title).replace(/[ァ-ヺー]+[、。]?/gu,w=>w.length<=8?'<span>'+w+'</span>':w)+'</strong><p>'+esc(m.body)+'</p>'+(m.note?'<aside aria-label="本人からのひとこと">'+esc(m.note)+'</aside>':'')+additions(m)+'</div>';
const modeLabels={manual:'自分で届ける',review:'届ける前に確認',auto:'おまかせ'};
const grantLabels={on:'許可あり',off:'共有OFF',unknown:'不明',restricted:'制限あり',revoked:'許可を撤回'};
let db,receipts,who,seq,instant,failNext,observer,toastTimer;
const next=()=> 'm'+(++seq);
const other=()=>1-who;
const items=()=>db.feed(who).map(m=>({...m,
 form:m.picture==='visible'?printForm({...m,art:m.late?'later':'now'}):null
}));
const find=id=>items().find(m=>m.id===id);
const mode=()=>db.settings(who).mode;
function reset(){
 who=0;seq=0;failNext=false;
 db=createStudy(()=>instant);receipts=exhibition(db);months.reset();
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
 const actions=m.mine?btn('note',svg('pen'),'respond','aria-label="書き添える"')+(m.replies.length?'<span class="count reply-count">'+svg('reply')+m.replies.length+'</span>':'')+(m.hearts?'<span class="count">'+svg('heart')+m.hearts+'</span>':''):
 '<span class="readFlag">'+(m.unread?'未読':'')+'</span>'+btn('reply',svg('reply')+(m.replies.length||''),'respond','aria-label="返事を書く"')+btn('heart',svg('heart')+(m.hearts||''),'heart','aria-label="'+(m.liked?'ハートを取り消す':'ハートをつける')+'" aria-pressed="'+m.liked+'"');
 const summary=last&&album?'<span class="media-state '+(m.liked?'liked':'')+'">'+svg('reply')+m.replies.length+svg('heart')+m.hearts+'</span>':'';
 return '<footer>'+svg('post')+'<b>'+people[m.from]+'</b><time>'+nice(m.date)+'</time>'+(allow?actions:summary)+'</footer>';
}
function card(m,album=false){
 const replies=m.replies.length?'<div class="answers">'+m.replies.map(n=>'<div class="answer"><b>'+people[n.who]+'</b><span>'+esc(n.body)+'</span></div>').join('')+'</div>':'';
 let extra='';
 if(!album && m.mine){
   if(m.status==='failed')extra='<small>まだ届いていません</small>'+btn('retry','再送する','retry')+btn('cancel','取り消す');
   else if(m.picture==='waiting')extra=btn('arrive',svg('photo')+'あとから絵を届ける','textlink');
   else if(m.picture==='failed')extra='<small>絵を用意できませんでした</small>'+btn('arrive','絵を再試行','textlink');
   else if(m.picture==='preview')extra=btn('arrive','絵を確認する','textlink');
 }
 const parts=presentation(m,m.form,!album);
 const work=m.late&&!m.mine?receipts.get(who,m.id):null;
 const state=work?' data-unseen="'+work.artUnseen+'" data-version="'+work.work.version+'"':'';
 const attr=album?'data-album="'+m.id+'"':'id="'+m.id+'"';
 return '<article '+attr+' data-form="'+(m.form||'paper')+'"'+state+'>'+parts.map((piece,i)=>{
   const last=i===parts.length-1;
   return '<div class="pedestal'+(last&&work?' late':'')+'">'+piece+
    (last&&extra?'<div class="article-state">'+extra+'</div>':'')+
    credit(m,last,album)+(last?replies:'')+'</div>';
 }).join('')+(album?btn('jump','元の手紙へ','row'):'')+'</article>';
}
function draw(){
 drawNav();
 const list=items(),ok=db.allowed(who,other());
 gallery.innerHTML='<div class="toolbar">'+btn('write',svg('pen')+'手紙を書く','write',ok?'':'disabled')+'</div>'+
  (list.length?list.map(m=>card(m)).join(''):'<div class="empty">'+svg('post')+'<p>'+(ok?'まだお手紙はありません。':'共有をお休みしています。')+'</p></div>');
 watch();
}
// The album and every sheet are read-only lenses. Only the live feed can
// acknowledge a visible body or a loaded late print. The two clocks never mix.
const cleanups=new Map();
function stopReading(){
 observer?.disconnect();observer=null;
 for(const stop of cleanups.values())stop();
 cleanups.clear();
}
function watch(){
 stopReading();
 if(!db||dlg.open||months.active()||document.hidden)return;
 const viewer=who,store=receipts;
 const io=new IntersectionObserver(changes=>{
   if(observer!==io)return;
   for(const {target:node,isIntersecting} of changes){
     cleanups.get(node)?.();cleanups.delete(node);
     if(!isIntersecting)continue;
     const article=node.closest('article'),id=article.id;
     const art=node.matches('svg'),ticket=art?store.get(viewer,id)?.work:null;
     if(art&&!ticket)continue;
     let decoded=!art;
     if(art){
       const image=new Image();
       image.src=node.querySelector('image').href.baseVal;
       image.decode().then(()=>{decoded=true},()=>{});
     }
     const stop=watchExposure(()=>{
       if(observer!==io||store!==receipts||viewer!==who||!node.isConnected||dlg.open||months.active())return null;
       if(art&&!store.matches(ticket))return null;
       if(!decoded)return false;
       const r=node.getBoundingClientRect();
       if(art)return inFront(node,r);
       // Preserve the existing 32 px body threshold for long letters.
       return inFront(node,{left:r.left,top:Math.max(r.top,0),width:r.width,height:Math.min(r.height,32)}) &&
         r.bottom>=Math.max(r.top,0)+Math.min(r.height,32);
     },()=>{
       io.unobserve(node);cleanups.delete(node);
       if(art){
         if(store.see(viewer,ticket))article.dataset.unseen='false';
       }else if(store.readBody(viewer,id).ok){
         const label=article.querySelector('.readFlag');
         if(label)label.textContent='';
         drawNav();
       }
     });
     cleanups.set(node,stop);
   }
 });
 observer=io;
 for(const m of items()){
   const article=document.getElementById(m.id);
   if(!article)continue;
   const prose=article.querySelector('.paper p,[data-prose]');
   if(m.unread&&prose)io.observe(prose);
   if(article.dataset.unseen==='true')io.observe(article.querySelector('.late .print svg.art'));
 }
}
document.addEventListener('visibilitychange',watch);
nav.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 months.reset();who=Number(b.dataset.i);toast('');draw();scrollTo(0,0);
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
 const arts={none:'なし',now:'いま添える',later:'あとから（手動）'};
 let example=0;
 const labels={A:'白',C:'桜色',D:'水色'};
 show(people[to]+' へ','<div class="speak">'+stamp(slot,null,true)+'<span>'+people[who]+' からのお手紙</span></div>'+
  '<label>本文<textarea id="body" rows="3" maxlength="1200" placeholder="きょう、どんなことがあった？">'+esc(prev.body||'')+'</textarea></label>'+
  btn('example','例を入れる　「湖でキャンプ」','example')+
  '<label>そのまま添えるひとこと（任意）<textarea id="note" rows="1" maxlength="240">'+esc(prev.note||'')+'</textarea></label>'+
  '<label>湖の見本作品</label><div class="choices">'+Object.entries(arts).map(([k,v])=>btn('art',v,'','data-value="'+k+'" aria-pressed="'+(k===(prev.art||'none'))+'"')).join('')+'</div>'+
  '<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+slots.length+'枚</small></div><div class="stamps">'+
  slots.map(s=>btn('stamp',stamp(s,null,true),'','aria-label="'+labels[s]+'の切手" data-value="'+s+'" aria-pressed="'+(s===slot)+'"')).join('')+'</div>'+
  '<p class="footnote">架空の文面でお試しください。見本は固定で、生成や実送信はありません。</p>'+
  btn('go',review?'届ける前に確認':people[to]+'へ届ける（試作）','primary'),(act,b)=>{
   if(act==='example'){
    $('#body').value=lakeExamples[example][2];
    example=(example+1)%lakeExamples.length;
    b.textContent='別の例を入れる　「'+lakeExamples[example][1]+'」';return
   }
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
 show('届ける前に','<p>'+people[who]+' から '+people[p.to]+' へ</p><div class="preview">'+presentation(p,p.art==='later'?null:printForm(p)).join('')+'</div>'+
 (p.art==='later'?'<p class="footnote">送ったあと、差出人側の「あとから絵を届ける」で同じ一通に見本を添えます。</p>':'')+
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
 show('絵を添える前に','<p>'+people[m.to]+' へ</p><div class="preview">'+presentation(m,'H').join('')+'</div>'+btn('attach','この一通に添える','primary')+btn('skip','見送る','back'),act=>{
   if(!problem(db.picture(who,m.id,act,rev)))finish(act==='attach'?'絵が加わりました':'本文を残しました');
 });
}
gallery.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const act=b.dataset.do;if(act==='write')return compose();
 const m=find(b.closest('article')?.id);if(!m)return;
 if(act==='note'||act==='reply')return respond(m);
 if(act==='arrive')return late(m);
 if(act==='expand')return expandPrints(m);
 if(act==='heart'&&!problem(db.act(who,m.id,'heart',!m.liked,next(),db.version())))draw();
 if(act==='retry'&&!problem(db.deliver(who,m.id)))finish(people[m.to]+'に届きました');
 if(act==='cancel'&&!problem(db.cancel(who,m.id)))finish('配達を取り消しました');
};
const months=createStudyMonths({
 entries:year=>items().reverse().filter(m=>m.status==='received'&&m.date.startsWith(year))
  .sort((a,b)=>a.date.localeCompare(b.date)),
 card,icon:svg,
 jump:id=>{
   if(!db)return;
   closeSheet();draw();
   const node=document.getElementById(id);
   if(node){node.tabIndex=-1;node.focus({preventScroll:true});node.scrollIntoView({block:'start'})}
 }
});
function shelf(){
 const volumes=new Map();
 for(const m of items().reverse().filter(x=>x.status==='received')){
  const y=m.date.slice(0,4);
  if(!volumes.has(y))volumes.set(y,[]);
  volumes.get(y).push(m);
 }
 if(volumes.size)for(const y of ['2026','2027'])if(!volumes.has(y))volumes.set(y,[]);
 show('部屋の本棚',volumes.size?'<div class="books">'+[...volumes].sort(([a],[b])=>b.localeCompare(a)).map(([y,list])=>
  btn('open','<span class="cover"><b>'+y+'</b>'+(list.length?drawStamp(list[0]):'')+'<span>'+list.length+'通</span></span>','volume','data-year="'+y+'"')).join('')+'</div>':'<p class="empty">いま読める手紙はありません。</p>',(_,b)=>{
   months.open({year:b.dataset.year,restore:()=>b.focus({preventScroll:true})});
 });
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
window.addEventListener('pagehide',()=>{months.reset();closeSheet();stopReading();toast('');gallery.replaceChildren();nav.replaceChildren();db=receipts=null});
window.addEventListener('pageshow',()=>{if(!db)reset()});
reset();
