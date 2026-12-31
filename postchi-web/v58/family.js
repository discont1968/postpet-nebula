const paths={
 home:'M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8',
 chat:'M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2',
 people:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4',
 user:'M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
 date:'M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01',
 pin:'M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 train:'M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3',
 wallet:'M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4',
 ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2',
 hand:'M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 edit:'M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4',
 trash:'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6',
 heart:'M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z',check:'M4 12l5 5L20 6',
 plus:'M4 12h16M12 4v16',external:'M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13',
 mail:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6',
 bell:'M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5',
 eye:'M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 sparkle:'m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4',
 circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
 back:'m15 4-8 8 8 8',more:'M4 12h.1M12 12h.1M20 12h.1',
 speech:'M3 21l1-4a10 9 0 1 1 4 2Z',
 note:'M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3',
 idea:'M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4',
 square:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8',
 family:'M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[n]+'"/></svg>';
const pet=(name='nebula',alt='nebula')=>'<img class="pet" src="muse/'+name+(name==='moco'?'.webp':'.png')+'" alt="'+alt+'">';
const who='自分',sender='nebula（'+who+'）';
const info=(key,label,value,cls='')=>'<dt>'+icon(key)+label+'</dt><dd class="'+cls+'">'+value+'</dd>';
const link=(url,label,cls)=>'<a class="'+cls+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const official=url=>link(url,'<span>公式ページを見る</span>'+icon('external'),'official');
const venue=place=>link('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place),place,'venue');
const edit='<button data-act="edit">'+icon('edit')+'編集</button><button data-act="delete" aria-label="削除">'+icon('trash')+'</button>';
const foot=(heart=false)=>'<div class="actions">'+(heart?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+icon('heart')+'<span>1</span></button>':'')+edit+'</div>';
const summary='家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。';
function message(right,name,body,date){
 return '<div class="message '+(right?'mine':'')+'">'+(right?pet('mail'):pet('moco','モコ'))+'<div><b>'+name+'</b><p>'+body+'</p></div><time>'+date+'</time></div>'
}
function log(id,tag,date,body){
 return '<button class="log" data-jump="'+id+'">'+pet('mail')+'<span><span class="loghead"><b>'+sender+'</b><strong>'+tag+'…</strong><time>'+date+' 00:00</time></span><span class="logbody">'+body+'</span><span class="stamp">'+icon('mail')+'nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>'
}
const home=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${info('people','だれ','<div class="attend"><span>'+pet()+pet('fox','参加者')+'</span><button data-act="join" aria-pressed="true">'+icon('check')+'参加中</button></div>')}
 ${info('date','いつ','2026年12月31日（木） お昼')}
 ${info('pin','どこ',venue('びっくりドンキー'),'place')}
 ${info('train','最寄','未確認','muted')}
 ${info('wallet','料金','1人あたり1,000〜1,600円くらい（目安）')}
 </dl>
 ${official('https://www.bikkuri-donkey.com/')}
 <div class="letters">
 <h3>${icon('chat')}まとめ</h3>
 <p>${summary}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${message(false,'モコ（家族）',summary,'12/29 10:00')}
 ${message(true,sender,'お昼の候補だにゃ。お店と時間はこれから決めようにゃ。','12/29 11:00')}
 </div>
 ${foot(true)}
 </div>
</article>
<article class="logs">
 <h3>${icon('chat')}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${log('beyond','ヨ','12/28','あと13日で終了にゃ（1月11日まで）')}
 ${log('payment','旅','12/22','期限まであと7日にゃ（1月5日まで）')}
</article>`;
const events=[
 {id:'beyond',title:'ヨシロットン展 彼方との交信／BEYOND EARTH',image:'beyond.webp',tag:'もうすぐ終わる・あと13日　気になる',status:'visited',review:true,
 description:'アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。',
 date:'2026年10月30日（金）〜2027年1月11日（月・祝）',place:'TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）',station:'未確認',
 price:'一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円',url:'https://www.tokyonode.jp/events/yoshirotten/index.html'},
 {id:'uketsu',title:'雨穴の変な世界展。',image:'uketsu.webp',status:'like',description:'雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。',
 date:'2026年10月23日（金）〜2027年1月17日（日）',place:'寺田倉庫 G1ビル',station:'りんかい線天王洲アイル駅B出口から徒歩4分',
 price:'前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料',deadline:'前売券はご来場前日23:59まで',url:'https://uketsu.jp/museum/'},
 {id:'musical',title:'ミュージカル『バック・トゥ・ザ・フューチャー』',image:'musical.webp',url:'https://www.shiki.jp/applause/backtothefuture/'}
];
function eventCard(e){
 return `<article id="${e.id}">
 <div class="hero art"><img src="muse/${e.image}" alt="${e.tag||'気になる'}"></div>
 <div class="pad">
 ${e.date?`<div class="author">${e.review?'<span>'+icon('eye')+'要確認</span>':''}${who}が追加</div>`:''}
 <h2>${e.title}</h2>
 ${e.date?`<p class="description">${e.description}</p><dl>
 ${info('date','いつ',e.date)}
 ${info('pin','どこ',venue(e.place),'place')}
 ${info('train','最寄',e.station,e.station==='未確認'?'muted':'regular')}
 ${info('wallet','料金',e.price)}
 ${e.deadline?info('ticket','締切',e.deadline,'deadline'):''}</dl>`:''}
 ${official(e.url)}
 ${e.status?`<div class="response" data-state="${e.status}"></div>`:''}
 ${foot()}
 </div></article>`
}
function reaction(box){
 const like=box.dataset.state==='like',visited=box.dataset.state==='visited';
 box.innerHTML=`<div class="interest">${like?'<b>興味がある人 1人</b>'+pet():'まだ誰も「興味がある」と言っていません。'}</div>
 <p class="hint">あと${like?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${visited?'<div class="visited">もう行った人 1人 <span>'+pet()+icon('check')+'</span></div>':''}
 <div class="answers">
 <button data-act="interested" aria-pressed="${like}">${icon('heart')}<span>興味がある${like?'（取り消す）':''}</span></button>
 <button data-act="visited" aria-pressed="${visited}">${icon('check')}<span>もう行った${visited?'（取り消す）':''}</span></button>
 </div>`;
}
const task=`<article class="task" id="payment"><div class="pad">
 <div class="flags"><span>${icon('bell')}もうすぐ期限・あと7日</span><span>${icon('circle')}未完了</span><span>${icon('sparkle')}サンプル（仮）</span></div>
 <div class="author">${who}が追加</div>
 <h2>旅行代金を払う</h2>
 <p class="description">旅行代金の支払い。金額・期限・支払先は仮の情報です。</p>
 <dl>${info('user','担当',pet()+who,'owner')}${info('date','期限','2027年1月5日（仮）')}${info('wallet','金額','5万円（仮）')}${info('hand','支払先','家族（仮）')}</dl>
 <div class="finish"><button data-act="complete">${icon('check')}完了にする</button>${edit}</div></div></article>`;
const paneNames=['home','events','tasks'];
export function mountFamily(root,bubble,reduced){
 const url=new URL(location.href);
 const start=paneNames.indexOf(url.searchParams.get('board'));
 const frame=start!==-1;
 const add=label=>'<button class="create" data-act="add">'+icon('plus')+label+'を追加</button>';
 root.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${icon('home')}ホーム <small>1</small></button>
 <button>気になるイベント <small>3</small></button>
 <button>タスク <small>1</small></button>
 </nav>
 <section>${home}</section>
 <section hidden>${add('イベント')}${events.map(eventCard).join('')}</section>
 <section hidden>${add('タスク')}${task}<details hidden><summary>アーカイブを見る</summary></details></section>
 <p class="end">書いたことは、家族みんなの画面にすぐ反映されます。</p>`;
 if(frame){
 document.body.classList.add('board-only');
 const dest=new URL(location.href);dest.searchParams.delete('board');dest.hash='device';
 const bar=document.createElement('div');bar.className='frame-title';
 bar.innerHTML=link(dest.href,icon('back'),'return')+'家族スペース<span aria-hidden="true">'+icon('more')+'</span>';
 const back=bar.querySelector('a');back.target='_self';back.setAttribute('aria-label','端末に戻る');
 root.before(bar);
 const dock=document.createElement('div');dock.className='glass-dock';dock.ariaHidden='true';
 dock.innerHTML=['speech','note','idea','square','family'].map(n=>'<span>'+icon(n)+'</span>').join('');
 root.after(dock)
 }
 const tabs=[...root.querySelectorAll('nav button')],panels=[...root.querySelectorAll('section')];
 function select(i){
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 panels.forEach((p,j)=>p.hidden=i!==j);
 if(frame){const locationNow=new URL(location.href);locationNow.searchParams.set('board',paneNames[i]);history.replaceState(null,'',locationNow)}
 }
 function counts(){
 panels.forEach((p,i)=>tabs[i].querySelector('small').textContent=p.querySelectorAll(':scope > article:not(.logs)').length);
 const archive=panels[2].querySelector('details');
 archive.hidden=!archive.querySelector('article');
 for(const b of root.querySelectorAll('[data-jump]'))b.hidden=!document.getElementById(b.dataset.jump)
 }
 const scrollToCard=el=>el?.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
 tabs.forEach((b,i)=>b.onclick=()=>select(i));
 bubble.onclick=()=>{select(0);scrollToCard(root.querySelector('#dinner')||root)};
 root.querySelectorAll('.response').forEach(reaction);
 select(Math.max(0,start,paneNames.indexOf(url.searchParams.get("tab"))));
 const editor=document.createElement('dialog');editor.className='sheet';
 document.body.append(editor);
 function openForm(kind,card,panel){
 const removing=kind==='delete',adding=kind==='add',isTask=panel===panels[2];
 const action=removing?'削除':adding?'追加':'保存';
 const title=adding?(isTask?'タスクを追加':'イベントを追加'):card.querySelector('h2').textContent;
 editor.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+action+'</button></div></form>';
 editor.querySelector('h3').textContent=title;
 editor.querySelector('[type=button]').onclick=()=>editor.close();
 const fields=[];
 function field(label,el,long=false){
 const input=document.createElement(long?'textarea':'input'),wrap=document.createElement('label');
 wrap.textContent=label;input.value=el?.textContent||'';input.required=fields.length===0;input.maxLength=long?1200:200;
 wrap.append(input);editor.querySelector('.inputs').append(wrap);
 fields.push({input,el})
 }
 if(!removing){
 field(adding&&!isTask?'イベント名・URL・説明':isTask?'タスク名':'タイトル',card?.querySelector('h2'));
 if(!adding){
 const body=card.querySelector('.description');
 if(body)field('概要',body,true);
 card.querySelectorAll('dd:not(.owner):not(:has(.attend))').forEach(d=>field(d.previousElementSibling.textContent,d.querySelector('a')||d));
 }
 }
 editor.querySelector('form').onsubmit=ev=>{
 ev.preventDefault();
 if(removing){card.remove()}
 else if(adding){
 const el=document.createElement('article');
 el.className=isTask?'task':'';
 el.innerHTML='<div class="pad"><h2></h2>'+(isTask?'<div class="finish"><button data-act="complete">'+icon('check')+'完了にする</button>'+edit+'</div>':'<div class="response"></div>'+foot())+'</div>';
 el.querySelector('h2').textContent=fields[0].input.value.trim();
 panel.querySelector('.create').after(el);
 if(!isTask)reaction(el.querySelector('.response'));
 }else for(const {input,el} of fields){
 el.textContent=input.value.trim();
 if(el.matches('.venue'))el.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(el.textContent);
 }
 editor.close();counts()
 };
 editor.showModal()
 }
 root.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.jump){
 const target=document.getElementById(b.dataset.jump);if(!target)return;
 select(panels.indexOf(target.closest('section')));
 if(target.closest('details'))target.closest('details').open=true;
 scrollToCard(target);return
 }
 const act=b.dataset.act;
 if(!act)return;
 const pressed=b.getAttribute('aria-pressed')==='true',card=b.closest('article'),panel=b.closest('section');
 if(act==='join'){
 b.setAttribute('aria-pressed',!pressed);b.innerHTML=pressed?'参加する':icon('check')+'参加中';
 card.querySelector('.attend img').hidden=pressed;
 }else if(act==='like'){
 b.setAttribute('aria-pressed',!pressed);b.querySelector('span').textContent=pressed?'0':'1'
 }else if(act==='interested'||act==='visited'){
 const box=b.closest('.response');
 box.dataset.state=pressed?'none':act==='visited'?'visited':'like';
 reaction(box);box.querySelector('[data-act="'+act+'"]').focus({preventScroll:true})
 }else if(act==='complete'){
 const archive=panel.querySelector('details'),done=!card.closest('details');
 if(done){archive.append(card);archive.open=true}else archive.before(card);
 b.innerHTML=icon('check')+(done?'未完了に戻す':'完了にする');
 const state=card.querySelector('.flags span:nth-child(2)');
 if(state){state.innerHTML=done?icon('check')+'完了':icon('circle')+'未完了';state.previousElementSibling.hidden=done}
 counts();
 }else openForm(act,card,panel)
 }
}
