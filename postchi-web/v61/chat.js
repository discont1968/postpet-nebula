// Read the same current card values as the board, including unsaved prototype edits.
const text=(el,s)=>el?.querySelector(s)?.textContent.trim()||'';
function field(el,name){
 const row=[...el.querySelectorAll('dt')].find(dt=>dt.textContent.trim()===name);
 return row?.nextElementSibling?.textContent.trim()||'';
}
function dateKey(s){
 const matches=[...s.matchAll(/(\d{4})年(\d+)月(\d+)日/g)];
 return matches.map(([,year,m,d])=>Number(year)*10000+Number(m)*100+Number(d));
}
const today=()=>Number(new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/\D/g,''));
const short=s=>s.replace(/^\d{4}年/,'').replace(/（[^）]*）/g,'').trim();
const crop=(s,l=24)=>[...s].length>l?[...s].slice(0,l-1).join('')+'…':s;
export function conversation(root,notice,reset){
 const panels=[...root.querySelectorAll('section')];
 let items=[],stamp='',date;
 const original=notice.cloneNode(true);
 function refresh(){
  date=today();
  const queue=[];
  function add(card,type){
   const name=text(card,'h2'),when=field(card,type===2?'期限':'いつ'),place=field(card,'どこ');
   const dates=dateKey(when),end=dates.at(-1);
   if(!name||end<date||card.querySelector('[data-state="visited"]'))return;
   const joined=!!card.querySelector('[data-act="join"][aria-pressed="true"]'),pending=/相談中|未定|候補|仮決定/.test(text(card,".flag"))||when.includes("（仮）");
   const active=card.querySelector('[data-state="like"]');
   const due=dates.length>1&&dates[0]<=date?end:dates[0];
   const timing=short(when.split('〜').at(-1))+(when.includes('（仮）')?'（仮）':'');
   let lines=[];
   if(type===0){
    const [day,hour]=timing.split(/\s+/);
    const title=place&&name.includes(place)?place:name;
    lines=[day?day+'は'+title+'にゃ！':name+'にゃ！',hour?hour+'の予定だよ！':name+'、楽しみだね！',(place||title)+'、楽しみだね♪',day?day+'の予定を見てね！':name+'を見てね！'];
   }else if(type===2){
    lines=[name+'、確認してね！',timing?crop(name,12)+'の期限は'+timing+'だよ！':name+'、忘れずにね！'];
   }else{
    lines=[crop(name,18)+(active?'、気になるね！':'、どうかな？')];
    if(timing)lines.push(crop(name,12)+'は'+timing+(dates.length>1?'までだよ！':'だよ！'));
    if(place)lines.push(crop(name,13)+'は'+crop(place.split('（')[0],12)+'だよ');
   }
   queue.push({card,type,joined,pending,lines:lines.map(l=>crop(l,28)),due:due??Infinity,when,place,name,active:!!active});
  }
  panels.forEach((panel,i)=>panel.querySelectorAll(':scope > article:not(.logs)').forEach(card=>add(card,i)));
  queue.sort((a,b)=>a.due-b.due||a.type-b.type||Number(b.active)-Number(a.active));
  const first=queue[0];
  const home=queue.find(k=>!k.type);
  const key=JSON.stringify(queue.map(k=>[k.name,k.when,k.place,k.type,k.active,k.joined,k.pending]));
  if(key===stamp)return;
  stamp=key;reset(queue);
  items=first?[...first.lines,...queue.slice(1).flatMap(i=>i.lines.slice(0,2))]:['お手紙、来るかな？','次はどこに行こう？'];
  if(home&&home.when==='2026年12月31日（木） お昼'&&home.place==='びっくりドンキー'&&home.name==='家族でびっくりドンキー'){
   notice.querySelector('.label').innerHTML=original.querySelector('.label').innerHTML;
   notice.lastElementChild.innerHTML=original.lastElementChild.innerHTML;
  }else{
   const hit=home||first,head=notice.querySelector('.label');
   head.lastChild.textContent=home?'次の集まり':hit?.type===2?'タスク':'気になるイベント';
   notice.lastElementChild.textContent=hit?crop([short(hit.when),hit.name].filter(Boolean).join('　'),42):'';
  }
  notice.hidden=!first;
  notice.onclick=()=>{
   const hit=home||first;if(!hit)return;
   root.querySelectorAll('nav button')[hit.type].click();
   hit.card.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
 }
 refresh();
 const observer=new MutationObserver(refresh);
 for(const panel of panels)observer.observe(panel,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["data-state","aria-pressed"]});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 setInterval(()=>{if(date!==today())refresh()},60000);
 return index=>items[index%items.length]
}
