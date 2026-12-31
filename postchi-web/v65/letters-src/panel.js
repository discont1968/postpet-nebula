import {shelf,shelfStyle,previews,readInsert} from './inserts/index.js';
import {effects,installEffects} from './sound/index.js';
import layout from './settings.json';
import css from './panel.css';
const glyphs={
 settings:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',exit:'M6 6l12 12M18 6 6 18',
 sharing:'M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2',
 delivery:'M2 5h20v14H2zM2 6l10 8 10-8',
 family:'M2 20v-1a6 5 0 0 1 12 0v1M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M15 5a3.5 3.5 0 0 1 0 7M17 14a5 5 0 0 1 5 5v1',
 alerts:'M4 17c3-3 2-6 2-8a6 6 0 1 1 12 0c0 2-1 5 2 8zM10 20q2 2 4 0M12 2v1',
 check:'M4 12l5 5L20 6', tick:'M3 11L10 18L21 5', book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'
};
const icon=k=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyphs[k]+'"/></svg>';
const mark=n=>String(n).padStart(2,'0');
const escape=s=>String(s??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
const {groups,manual}=layout;
const members=[['Nebula','自分','nebula.png'],['モコ','家族','moco.webp'],['ソラ','家族','fox.png'],['ルナ','招待中','']];
const key='postpet.preview.panel.v1';
const options=groups.find(g=>g.id==='delivery').choice.options;
const fields=groups.flatMap(g=>[...g.rows,...g.times||[],...g.choice?[g.choice]:[]]);
const timeOK=t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
export function viewState(src={}){
 return Object.fromEntries(fields.map(f=>{
  const v=src?.[f.key],ok=f.options?f.options.some(o=>o.value===v):typeof f.default==='boolean'?typeof v==='boolean':timeOK(v);
  return [f.key,ok?v:f.default];
 }));
}
const deviceDrawing=`<svg class="drawing" viewBox="0 0 134 128" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <g stroke-width=".65" opacity=".62" stroke-dasharray="3 3"><path d="M4 68h127M62 7v119"/><circle cx="62" cy="68" r="54"/></g>
 <g transform="rotate(12 62 70)">
 <path d="M60 23Q61 10 71 4m-7 19Q65 12 74 7"/><circle cx="76" cy="4" r="6" fill="#f3a6b8"/>
 <path d="M62 21c23 0 43 32 43 57a43 41 0 1 1-86 0c0-25 20-57 43-57Z" fill="#fff9ed"/>
 <path d="M62 25c21 0 39 30 39 53a39 37 0 1 1-78 0c0-23 18-53 39-53Z" stroke-width=".8"/>
 <rect x="34" y="46" width="56" height="42" rx="5"/><rect x="37" y="49" width="50" height="36" rx="3"/>
 <path d="M51 60h22v14H51zm0 1 11 8 11-8M54 37h16m-14 3h12"/>
 <g fill="#f3a6b8"><circle cx="49" cy="97" r="4"/><circle cx="62" cy="100" r="4"/><circle cx="75" cy="97" r="4"/></g></g>
 <path d="m11 95 13-13h10M101 45l13-13h13M98 89l14 14h14" stroke-width=".85"/>
 <circle cx="10" cy="96" r="2"/><circle cx="128" cy="32" r="2"/><circle cx="127" cy="103" r="2"/></svg>`;
export function initPanel(){
 installEffects();
 const btn=document.createElement('button');
 btn.className='pp-settings';btn.setAttribute('aria-label','設定');btn.setAttribute('aria-haspopup','dialog');btn.innerHTML=icon('settings');
 document.querySelector('main header').append(btn);
 const host=document.createElement('div');document.body.append(host);
 const shadow=host.attachShadow({mode:'open'});
 shadow.innerHTML='<style>'+css+shelfStyle+'</style><dialog aria-labelledby="panelTitle"></dialog>';
 const dialog=shadow.querySelector('dialog');
 let state=viewState(),volatile=false,screen='',lastScroll=0;
 function refresh(){if(!volatile)try{state=viewState(JSON.parse(localStorage.getItem(key)))}catch{volatile=true}}
 function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{volatile=true}}
 const iconBtn=(id,label)=>'<button class="cap" data-nav="'+id+'" aria-label="'+label+'">'+icon(id)+'</button>';
 const profile=()=>'<div class="idplate"><div class="screen"><img alt="" src="muse/mini.svg"></div><div><small>わたしの相棒</small><b>Nebula</b></div><span class="led" aria-hidden="true"></span></div>';
 const summary=id=>({
  sharing:groups[0].rows.filter(o=>state[o.key]).map(o=>o.label).join('・')||'すべてオフ',
  delivery:options.find(o=>o.value===state.deliveryMode).label,
  family:state.visits?'訪問を受け入れる':'訪問はオフ',
  alerts:state.quiet?'おやすみ時間を設定中':groups[3].rows.some(o=>state[o.key])?'オン':'オフ'
 }[id]);
 function menu(){
  return profile()+'<div class="slab menu">'+groups.map(g=>'<button data-nav="'+g.id+'">'+icon(g.id)+'<b>'+g.name+'</b><small>'+summary(g.id)+'</small>'+icon('next')+'</button>').join('')+'</div>'+
  shelf;
 }
 function switches(rows){
  return '<div class="slab">'+rows.map(f=>'<button class="toggle" type="button" role="switch" aria-checked="'+state[f.key]+'" aria-labelledby="lab-'+f.key+'" '+(f.help?'aria-describedby="help-'+f.key+'"':'')+' data-switch="'+f.key+'"><span><b id="lab-'+f.key+'">'+f.label+'</b>'+(f.help?'<small id="help-'+f.key+'">'+f.help+'</small>':'')+'</span><i aria-hidden="true"></i></button>').join('')+'</div>';
 }
 function section(g){
  if(g.id==='sharing')return '<h3>近況を見つける場所</h3>'+switches(g.rows)+
  '<details class="info"><summary>どこまで家族に伝わる？</summary><p>オンにした場所で、各Museに共有を許した範囲の話題だけが候補になります。ここでオフにすると、その場所から新しい話題を拾いません。</p><p>写真そのものは届けません。イラストにしても共有できる範囲は変わりません。</p><p>Museの共有ルール、わたしの設定、アバターの行動ルールの順に確認します。</p></details>'+jump('delivery','手紙の届け方');
  if(g.id==='delivery')return '<h3>近況を手紙にするとき</h3><fieldset class="slab" aria-label="配達方法">'+options.map(o=>'<label class="option"><input type="radio" name="mode" value="'+o.value+'" '+(state.deliveryMode===o.value?'checked':'')+'><span><b>'+o.label+'</b><small>'+o.help+'</small></span></label>').join('')+'</fieldset>'+
  '<p class="message" role="status">'+deliveryHint()+'</p>'+switches(g.rows);
  if(g.id==='family')return '<h3>わたしの部屋</h3>'+switches(g.rows)+'<h3>家族のメンバー</h3><div class="slab">'+members.map(([name,who,img])=>'<div class="person">'+(img?'<img src="muse/'+img+'" alt="">':'<i>'+icon('delivery')+'</i>')+'<b>'+name+'</b><small>'+who+'</small></div>').join('')+'</div>';
  return '<h3>お知らせを受け取るとき</h3>'+switches(g.rows.slice(0,-1))+'<h3>サウンド</h3>'+switches(g.rows.slice(-1))+
  '<div id="times" '+(state.quiet?'':'hidden')+'>'+g.times.map(f=>'<label>'+f.label+'<input aria-label="'+f.label+'" type="time" value="'+state[f.key]+'" required data-time="'+f.key+'"></label>').join('')+'<small role="status">'+timeHint()+'</small></div>'+
  '<div class="slab sound-controls"><button class="toggle" type="button" role="switch" aria-checked="'+effects.enabled+'" data-effects><b>操作音</b><i aria-hidden="true"></i></button>'+
  '<label>音量<input type="range" min="0" max="100" value="'+effects.volume+'" aria-label="操作音の音量" data-volume><output>'+effects.volume+'%</output></label></div>';
 }
 function timeHint(){return state.from===state.to?'開始と終了は別の時刻にしてください。':state.from>state.to?'翌朝まで通知音を止めます。':'設定した時間内は通知音を止めます。'}
 function deliveryHint(){return state.deliveryMode!=='manual'&&!groups[0].rows.some(r=>state[r.key])?'「近況と共有」がすべてオフのため、近況から手紙は作られません。':state.deliveryMode==='auto'?'自動配達は共有を許可した話題に限ります。':''}
 const jump=(id,label)=>'<button class="jump" data-nav="'+id+'">'+label+icon('next')+'</button>';
 const chapterIndex=id=>manual.chapters.findIndex(c=>c.id===id.slice(3));
 function booklet(id){
  const i=chapterIndex(id),c=manual.chapters[i];
  const imprint='<div class="imprint"><b>Postchi</b><small>'+(manual.version?'Ver. '+escape(manual.version):'見本')+'</small></div>';
  if(!c)return '<div class="sheet">'+imprint+'<h2>アバターの行動ルール</h2>'+manual.chapters.map((x,j)=>'<button class="index" data-nav="ch-'+x.id+'"><em>'+mark(j+1)+'</em><span><b>'+x.title+'</b><small>'+x.topic+'</small></span>'+icon('next')+'</button>').join('')+
  (manual.history.length?'<details><summary>変更履歴</summary>'+manual.history.map(h=>'<p>'+escape(h.date)+'　'+escape(h.summary)+'</p>').join('')+'</details>':'')+'</div><p class="message">家族とMuseが同じルールを参照します。'+(manual.chapters.every(c=>!c.body)?'<br>この見本には、まだ本文が入っていません。':'')+'</p>';
  return '<div class="sheet leaf">'+imprint+'<h3>第 '+mark(i+1)+' 章</h3><h2>'+c.title+'</h2><p>'+c.topic+'</p><div class="lines">'+(c.body?escape(c.body):'<small>本文は準備中です。</small>')+'</div><div class="folio">'+mark(i+1)+' / '+mark(manual.chapters.length)+'</div></div><div class="pages">'+(i?jump('ch-'+manual.chapters[i-1].id,'前の章'):'')+jump('manual','目次')+(i<manual.chapters.length-1?jump('ch-'+manual.chapters[i+1].id,'次の章'):'')+'</div>';
 }
 function render(id){
  const previous=screen,group=groups.find(g=>g.id===id);
  if(screen==='menu')lastScroll=dialog.scrollTop;
  screen=id;
  const title=group?.name||(id==='menu'?'設定':'取扱説明書');
  dialog.innerHTML='<div class="bar">'+(id==='menu'?'<span></span>':iconBtn('back','戻る'))+'<h2 id="panelTitle" tabindex="-1">'+title+'</h2>'+iconBtn('exit','閉じる')+'</div><div class="content">'+(group?section(group):id==='menu'?menu():booklet(id))+
    (id==='manual'||id.startsWith('ch-')?'':'<p class="disclaimer">試作版 ・ '+(volatile?'この画面だけに保存':'このブラウザだけに保存')+'<br>実際の共有・配達・通知は行いません。</p>')+
    (id==='menu'?'<a href="/letters/ai-guide/" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;min-height:44px;color:var(--quiet);font-size:14px;text-underline-offset:4px" aria-label="AIのためのガイドライン（新しいタブで開く）">AIのためのガイドライン</a>':'')+'</div>';
  if(!dialog.open)dialog.showModal();
  if(id==='menu')previews(dialog);
  dialog.scrollTop=id==='menu'?lastScroll:0;
  const focus=previous&&dialog.querySelector(previous==='manual'?'[data-insert="1"]':'[data-nav="'+previous+'"]');
  (focus||dialog.querySelector('h2')).focus({preventScroll:true});
 }
 function open(id){document.documentElement.classList.add('pp-panel-open');refresh();lastScroll=0;render(id)}
 function back(){if(screen==='menu')dialog.close();else render(screen.startsWith('ch-')?'manual':'menu')}
 btn.onclick=()=>open('menu');
 dialog.addEventListener('cancel',e=>{e.preventDefault();back()});
 dialog.addEventListener('close',()=>{document.documentElement.classList.remove('pp-panel-open');screen='';btn.focus({preventScroll:true})});
 dialog.oninput=e=>{
  if(!e.target.hasAttribute('data-volume'))return;
  effects.configure(effects.enabled,e.target.valueAsNumber);
  dialog.querySelector('.sound-controls output').textContent=effects.volume+'%';
 };
 dialog.onclick=e=>{
  const insert=e.target.closest('[data-insert]');
  if(insert)return readInsert(insert,()=>render('manual'));
  const sound=e.target.closest('[data-effects]');
  if(sound){
   effects.configure(!effects.enabled,effects.volume);
   sound.setAttribute('aria-checked',String(effects.enabled));
   if(effects.enabled)effects.toggle(true);
   return;
  }
  const n=e.target.closest('[data-nav]')?.dataset.nav;
  if(n==='exit')return dialog.close();
  if(n==='back')return back();
  if(n)return render(n);
  const sw=e.target.closest('[data-switch]');
  if(sw){
   const k=sw.dataset.switch;state[k]=!state[k];sw.setAttribute('aria-checked',String(state[k]));save();
   effects.toggle(state[k]);
   if(k==='quiet')dialog.querySelector('#times').hidden=!state.quiet;
  }
 };
 dialog.onchange=e=>{
  const el=e.target;
  if(el.name==='mode'){state.deliveryMode=el.value;dialog.querySelector('.message').textContent=deliveryHint();save()}
  if(el.dataset.time){
   const k=el.dataset.time,other=k==='from'?'to':'from';
   if(!timeOK(el.value)||el.value===state[other]){
    el.value=state[k];dialog.querySelector('#times small').textContent='開始と終了には異なる時刻を選んでください。';return;
   }
   state[k]=el.value;dialog.querySelector('#times small').textContent=timeHint();save()
  }
 };
 const initial=new URL(location.href).searchParams.get('settings');
 if(['menu','manual',...groups.map(g=>g.id)].includes(initial))open(initial);
}
