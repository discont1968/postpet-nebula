import {createMonthFeed} from './month-feed.js';
import {lcdPorts} from './lcd-ports.js';
import {effects} from './sound/index.js';
import {available,age,publish,day,collection,petCopy} from './memory.js';
import styles from './paper.css';
const key='postpet.letters.v1';
const icons={
 book:'M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15',
 pen:'M4 17 17 4q3-3 5 2L8 20l-5 1zM15 6l4 4',
 post:'M2 4H22V20H2ZM2 5L12 13 22 5',
 heart:'M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z',
 stack:'M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16',
 split:'M3 3H21V10H3ZM3 14H21V21H3Z',
 cross:'M5 5L19 19M5 19L19 5',
 plus:'M12 4V20M4 12H20',
 minus:'M4 12H20',
 reply:'M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z',
 clock:'M12 3a9 9 0 1 0 .01 0M12 7V12L16 14',
 photo:'M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2',
};
const icon=(name)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const art=(k,alt='')=>{
 const [x,y,w,h]=({A:[1010,158,397,260],B:[134,164,1266,489],C:[809,95,366,285],D:[867,100,302,237],E:[91,89,1353,694]})[k];
 const size='CD'.includes(k)?'width="1254" height="1254"':'width="1536" height="1024"';
 return '<svg class="art '+k+'" '+(alt?'role="img" aria-label="'+alt+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid slice" viewBox="'+[x,y,w,h].join(' ')+'" overflow="hidden"><image href="art/'+k+'.webp" '+size+'/></svg>';
};
const press=(act,label,cl='',opt='')=>'<button type="button" class="'+cl+'" data-do="'+act+'" '+opt+'>'+label+'</button>';
import {stamp,impression} from './postage.js';
const nice=d=>d.slice(5).replace('-','.');
const close=press('close',icon('cross'),'round','aria-label="閉じる"');
const photo=(title)=>'<figure class="print">'+art('B','テントと星を映す夕暮れの湖、焚き火を眺めるNebula')+'<figcaption>'+esc(title)+'</figcaption></figure>';
const miniature=()=>'<figure class="camp">'+art('E','焚き火を囲むNebulaの小さなキャンプ場')+'</figure>';
const note=t=>t?'<aside aria-label="本人からのひとこと">'+esc(t)+'</aside>':'';
const lowTitle=new URL(location.href).searchParams.get('heading')==='low';
// Keep short katakana words together without changing the text or constraining longer headings.
const heading=title=>esc(title).replace(/[ァ-ヺー]+[、。]?/gu,word=>word.length<=8?'<span>'+word+'</span>':word);
const paper=(m,additions='')=>'<div class="paper'+(lowTitle?' low-title':'')+'">' +stamp(m.stamp,m.imprint)+'<strong>'+heading(m.title)+'</strong><p>'+esc(m.body)+'</p>'+note(m.note)+additions+'</div>';
const keepsake=m=>'<figure class="souvenir">'+stamp(m.stamp,m.imprint)+'<strong>'+esc(m.title)+'</strong><small>NEBULA　・　'+nice(m.date)+'</small></figure>';
const format=(t)=>'<time>'+nice(t)+'</time>';
const initial=()=>({added:[],meta:{}});
let cached=initial(),volatile=false;
function read(){
 if(volatile)return cached;
 try{return JSON.parse(localStorage.getItem(key))||cached}catch{volatile=true;return cached}
}
function write(obj){cached=obj;try{localStorage.setItem(key,JSON.stringify(obj))}catch{volatile=true}}
export function initGallery(){
 const host=document.querySelector('#post');
 const root=host.attachShadow({mode:'open'});
 const portals=document.createElement('div');document.body.append(portals);
 const overlay=portals.attachShadow({mode:'open'});
 const style='<style>'+styles+'</style>';
 root.innerHTML=style+'<div id="gallery"></div>';
 overlay.innerHTML=style+'<dialog aria-labelledby="headline"></dialog><div class="toast" role="status"></div>';
 const gallery=root.querySelector('#gallery'),dlg=overlay.querySelector('dialog');
 const shelfBtn=document.createElement('button');shelfBtn.className='read-shelf';shelfBtn.innerHTML=icon('book')+'本棚';shelfBtn.onclick=e=>{shelf();effects.ui(e)};document.querySelector('.viewer').append(shelfBtn);
 const motion=matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
 let db=read(),separate=new URL(location.href).searchParams.get('view')!=='stack',expanded=new Set(),current='',draft={},year,idx,toastId;
 const all=()=>[...db.added,...collection];
 const get=id=>all().find(m=>m.id===id);
 const meta=id=>db.meta[id]||{};
 const byYear=y=>all().filter(m=>m.date.startsWith(y)).sort((a,b)=>a.date.localeCompare(b.date));
 function toast(t){let el=overlay.querySelector('.toast');el.textContent=t;clearTimeout(toastId);toastId=setTimeout(()=>el.textContent='',3000)}
 function persist(id,fn){
  db=read();const obj=db.meta[id]??={};fn(obj);write(db);draw();
 }
 function pieces(m){
  let p=[];
  if(m.photo||meta(m.id).photo)p.push({label:'写真',html:photo(m.photo||'湖のほとりで')});
  if(m.statue)p.push({label:'ジオラマ',html:miniature()});
  if(m.owner&&age(m)>=2)p.push({label:'記念の絵葉書',html:keepsake(m)});
  return p;
 }
 function replies(m){
  const list=[...(m.replies||[]),...(meta(m.id).replies||[])];
  return list.length?'<div class="answers">'+list.map(([name,type,msg])=>'<div class="answer"><b>'+esc(name)+'</b><span>'+esc(msg)+'</span></div>').join('')+'</div>':'';
 }
 function credit(m){
  return icon('post')+'<b>'+esc(m.name)+'</b>'+format(m.date);
 }
 function caption(m,archive){
  const liked=!!meta(m.id).liked;
  if(archive){
   const count=(m.likes||0)+Number(liked);
   return '<footer>'+credit(m)+'<span class="respond" role="img" aria-label="返信">'+icon('reply')+'</span>'+
    '<span class="heart'+(liked?' liked':'')+'" role="img" aria-label="ハート '+count+'">'+icon('heart')+count+'</span></footer>'+replies(m);
  }
  return '<footer>'+credit(m)+press('reply',icon('reply'),'respond','aria-label="返事を書く"')+press('heart',icon('heart')+'<span>'+((m.likes||0)+Number(liked))+'</span>','heart','aria-label="'+(liked?'ハートを取り消す':'ハートをつける')+'" aria-pressed="'+liked+'"')+'</footer>'+replies(m);
 }
 function card(m,archive=false){
  const extra=pieces(m),id=m.id,opened=expanded.has(id),stack=!archive&&!separate&&extra.length;
  const more=(meta(id).notes||[]).map(x=>'<div class="addition"><time>'+nice(x.date)+'</time>'+esc(x.body)+'</div>').join('');
  const cover=paper(m,archive?more:''),peek=extra[0]?.html;
  const main=stack?'<button class="spread '+(opened?'unfolded':'')+'" data-do="toggle" aria-expanded="'+opened+'" aria-label="'+(opened?'まとめる':'作品を広げる')+'">'+(!opened?'<div class="peek">'+peek+'</div>':'')+cover+'</button>':cover;
  let content='<div class="pedestal">'+main;
  if(stack&&opened)content+='<div class="unfold">'+extra.map(x=>x.html).join('')+'</div>';
  if(stack)content+=press('toggle',icon(opened?'minus':'stack')+(opened?'一つに重ねる':extra.map(x=>x.label).join('と')+'を広げる'),'reveal','aria-expanded="'+opened+'"');
  if(!archive)content+=more;
  if(archive||separate)for(const x of extra)content+='<footer>'+credit(m)+'</footer></div><div class="pedestal">'+x.html;
  return '<article data-id="'+esc(id)+'">'+content+caption(m,archive)+'</div></article>';
 }
 function draw(){
  gallery.innerHTML='<div class="toolbar">'+press('write',icon('pen')+'手紙を書く','write')+'</div>'+
   all().filter(m=>m.date.startsWith(day().slice(0,4))||collection.slice(0,3).includes(m)).map(m=>card(m)).join('')+
   '<p class="fine">試作版　・　'+(volatile?'この画面のみ':'このブラウザ内に保存')+'<br>実際の送信やAI生成は行いません。</p>';
 }
 function show(title,html){
  dlg.innerHTML='<div class="rail"><h2 id="headline">'+title+'</h2>'+close+'</div>'+html;
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
 }
 const field=(title,name,value='',limit=180,rows=3)=>'<label>'+title+'<textarea rows="'+rows+'" name="'+name+'" maxlength="'+limit+'">'+esc(value)+'</textarea></label>';
 const val=name=>dlg.querySelector('[name="'+name+'"]').value.trim();
 function collect(){
  for(const el of dlg.querySelectorAll('textarea'))draft[el.name]=el.value.trim();
 }
 function compose(){
  db=read();const n=available(db.added);
  if(!n)return show('今月の切手','<div class="empty">'+icon('post')+'<h3>今月の3通を届けたよ。</h3><p>また来月、新しい切手が届くにゃ。<br>今ある手紙には、いつでも追記できるよ。</p></div>'+db.added.slice(0,3).map(x=>press('edit:'+x.id,icon('pen')+esc(x.title),'row')).join(''));
  const used=db.added.filter(x=>x.date.startsWith(day().slice(0,7))).map(x=>x.stamp);
  const stamps=['A','C','D'].filter(x=>!used.includes(x));if(!stamps.includes(draft.stamp))draft.stamp=stamps[0];
  show('Nebula に話す','<div class="speak"><img src="muse/nebula.png" alt="">今日はどんなことがあったの？</div>'+
   field('ペットに聞かせる出来事','story',draft.story,240)+press('sample','例を入れる　「湖でキャンプをしてきたよ」','textlink')+
   field('そのまま添えるひとこと（任意）','personal',draft.personal,140,2)+
   '<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+n+'枚</small></div><div class="stamps">'+stamps.map(k=>press('seal:'+k,stamp(k,null,true),'','aria-pressed="'+(draft.stamp===k)+'" aria-label="'+({A:'白の切手',C:'桜色の切手',D:'水色の切手'})[k]+'"')).join('')+'</div>'+
   '<p class="fine">手紙に合わせて切手の絵柄が変わります。<br>試作用の文面をお使いください。このブラウザだけに残ります。</p><p class="error" role="alert"></p>'+press('proof','下書きを見る','primary'));
 }
 function proof(){
  const copy=petCopy(draft.story);
  draft.title=draft.title||copy.title;draft.body=draft.body||copy.body;
  draft.imprint=impression(draft.title,draft.body,draft.personal,draft.stamp);
  show('届ける前に','<small>Nebula が書いた手紙　・　文面を直せます</small><div class="proof paper">'+stamp(draft.stamp,draft.imprint)+field('見出し','title',draft.title,42,1)+field('本文','body',draft.body,520,4)+note(draft.personal)+'</div>'+
    press('withPhoto',icon('photo')+(draft.photo?'湖の見本写真を外す':'湖の見本写真を添える'),'row','aria-pressed="'+!!draft.photo+'"')+(draft.photo?photo('湖のほとりで'):'')+
    '<p class="fine">試作では2日後に記念の絵葉書が加わります。<br>家族への送信はありません。</p><p role="alert" class="error"></p>'+press('send','切手を1枚使って残す','primary')+press('back','書き直す','back'));
 }
 function reply(adding){
  const m=get(current),canAdd=adding&&!m.photo&&!meta(current).photo;
  show(adding?'思い出に追記':'返事を書く','<h3>'+esc(m.title)+'</h3>'+field(adding?'書き添える言葉':'お返事','reply','',220)+(canAdd?'<label class="check"><input type="checkbox" name="include">湖の見本写真を加える</label>':'')+'<p class="fine">切手は使いません。試作の中だけに残ります。</p><p class="error" role="alert"></p>'+press(adding?'append':'respond',adding?'この思い出に追加':'返事を残す','primary')+(!adding&&(m.owner||m.id==='lake')?press('add','この手紙に書き添える','back'):''));
 }
 // LCD year picker only. The existing room shelf keeps its separate navigation.
 const months=createMonthFeed({overlay,entries:byYear,card,icon});
 lcdPorts.book=selection=>{db=read();months.open(selection)};
 function shelf(){
  const years=[...new Set(all().map(m=>m.date.slice(0,4)))].sort().reverse();
  show('家族の本棚','<div class="books">'+years.map((y,i)=>press('book:'+y,'<span class="cover"><b>'+y+'</b>'+stamp(byYear(y).at(-1).stamp,byYear(y).at(-1).imprint)+'<span>家族のアルバム</span></span>','volume')).join('')+'</div><p class="fine">年ごとに一冊。表紙を開いて、届いた順にめくれます。</p>');
 }
 function page(){
  const items=byYear(year),m=items[idx];current=m.id;
  show(year+'年のアルバム','<div class="pagebar">'+press('shelf',icon('book')+'本棚','textlink')+'<b>'+Number(m.date.slice(5,7))+'月'+Number(m.date.slice(-2))+'日</b><span>'+(idx+1)+' / '+items.length+'</span></div><div class="page">'+paper(m)+pieces(m).map(x=>x.html).join('')+(meta(current).notes||[]).map(x=>note(x.body)).join('')+caption(m)+'</div><div class="pagebar">'+press('prev','前の一通','lift',idx===0?'disabled':'')+press('next','次の一通','lift',idx===items.length-1?'disabled':'')+'</div>');
 }
 function jump(id){
  let node=Array.from(gallery.querySelectorAll('article')).find(el=>el.dataset.id===id);
  node?.scrollIntoView({block:'start',behavior:motion});
 }
 function act(e){
  const b=e.target.closest('button[data-do]');if(!b)return;
  const [cmd,arg]=b.dataset.do.split(':');let a=b.closest('article');if(a)current=a.dataset.id;
  const error=t=>dlg.querySelector('.error').textContent=t;
  if(cmd==='close'){dlg.close();effects.ui(e);return}
  if(cmd==='toggle'){
   const top=a.getBoundingClientRect().top;
   if(expanded.has(current))expanded.delete(current);else expanded.add(current);
   const temp=document.createElement('template');temp.innerHTML=card(get(current));const next=temp.content.firstElementChild;a.replaceWith(next);
   if(top<0)next.scrollIntoView({block:'start',behavior:motion});
   next.querySelector('.spread').focus({preventScroll:true});effects.ui(e,'paper');return;
  }
  if(cmd==='heart'){
   const inBook=dlg.open;persist(current,x=>x.liked=!x.liked);if(inBook)page();
   let el=(inBook?dlg:gallery.querySelector('[data-id="'+CSS.escape(current)+'"]')).querySelector('.heart');
   el.focus({preventScroll:true});effects.ui(e);if(motion==='smooth')el.animate([{scale:1},{scale:1.15},{scale:1}],{duration:250});return;
  }
  if(cmd==='shelf'){shelf();effects.ui(e);return}
  if(cmd==='book'){year=arg;idx=0;page();effects.ui(e,'paper');return}
  if(cmd==='prev'||cmd==='next'){idx+=cmd==='next'?1:-1;page();effects.paper();return}
  if(cmd==='write'){draft={};compose();effects.ui(e);return}
  if(cmd==='edit'){current=arg;reply(true);effects.ui(e);return}
  if(cmd==='sample'){dlg.querySelector('[name=story]').value='湖でキャンプをしてきたよ。夜空がきれいだった！';return}
  if(cmd==='seal'){if(draft.stamp!==arg)effects.ui(e);draft.stamp=arg;b.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b));return}
  if(cmd==='proof'){
   if(!val('story'))return error('出来事をひとつ聞かせてください。');
   if(val('story')!==draft.story){draft.title='';draft.body=''}collect();proof();effects.ui(e,'paper');return;
  }
  if(cmd==='withPhoto'){collect();draft.photo=!draft.photo;proof();effects.ui(e);return}
  if(cmd==='back'){collect();compose();effects.ui(e);return}
  if(cmd==='send'){
   collect();if(!draft.body||!draft.title)return error('見出しと本文を入れてください。');
   const id=crypto.randomUUID(),m={id,owner:true,name:'Nebula',stamp:draft.stamp,imprint:impression(draft.title,draft.body,draft.personal,draft.stamp),title:draft.title,body:draft.body,note:draft.personal,photo:draft.photo?'湖のほとりで':'',likes:0};
   const send=()=>{db=read();if(!publish(db,m))return compose();write(db);draft={};draw();dlg.close();jump(id);toast('一通の思い出を残しました')};
   b.disabled=true;return navigator.locks?navigator.locks.request(key,send):send();
  }
  if(cmd==='reply'||cmd==='add'){reply(cmd==='add');effects.ui(e);return}
  if(cmd==='append'||cmd==='respond'){
   const t=val('reply'),image=dlg.querySelector('[name=include]')?.checked;
   if(!t&&!image)return error('内容を入力してください。');
   persist(current,x=>{if(cmd==='respond')(x.replies??=[]).push(['自分','伝言',t]);else{if(t)(x.notes??=[]).push({date:day(),body:t});if(image)x.photo=true}});
   dlg.close();jump(current);toast(cmd==='respond'?'返事を残しました':'同じ思い出に追加しました');
  }
 }
 overlay.addEventListener('input',e=>{
  if(!e.target.matches('.proof textarea'))return;
  draft.imprint=impression(val('title'),val('body'),draft.personal,draft.stamp);
  dlg.querySelector('.proof .seal').outerHTML=stamp(draft.stamp,draft.imprint);
 });
 root.addEventListener('click',act);overlay.addEventListener('click',act);
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){db=read();draw();months.refresh()}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!dlg.open){db=read();draw();months.refresh()}});
 draw();
}
