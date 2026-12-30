import {frostPlaque} from "./plaque.js";
// Only the opt-in review route renders this sampler. All events stay in memory.
export function finishStudy(bar,query){
 const body=document.body;
 Object.assign(body.dataset,{finish:'a',white:'neutral',tint:'ice',cast:'live',relief:'100'});
 body.classList.add('product');
 const pigments={ice:'アイスブルー',cobalt:'コバルトブルー',pink:'ピンク'};
 const chip=query.get('resin');
 bar.className='designs samples';bar.ariaLabel='素材と通知の試作';
 bar.innerHTML='<div role="group" aria-label="タブの樹脂色">'+Object.entries(pigments).map(([key,s])=>'<button data-chip="'+key+'" aria-label="'+s+'" title="'+s+'"><i></i></button>').join('')+'</div><div role="group" aria-label="通知のプレビュー"><button data-demo="letter" aria-label="手紙の着信を試す"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>着信</button><button data-demo="plan" aria-label="予定の通知を試す"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 10h18m-13 5h1m3 0h1m3 0h1"/></svg>予定</button></div>';
 function tint(key,save){
  body.dataset.resin=key;
  for(const b of bar.querySelectorAll('[data-chip]'))b.setAttribute('aria-pressed',b.dataset.chip===key);
  if(save){
   const url=new URL(location.href);url.searchParams.set('resin',key);history.replaceState(null,'',url);
  }
 }
 tint(Object.hasOwn(pigments,chip)?chip:'ice',false);
 for(const b of bar.querySelectorAll('[data-chip]'))b.onclick=()=>tint(b.dataset.chip,true);
}

// A short studio demonstration, not a connection to the inbox.
export function productSignals(stage,room,play,reduced){
 const body=document.body,notice=document.querySelector('.bubble');
 const plate=frostPlaque(notice,reduced);
 const emitter=document.createElement('span');
 emitter.className='transmitter';emitter.ariaHidden='true';
 emitter.innerHTML='<i></i>';stage.append(emitter);
 const impact=document.createElement('span');impact.className='knock';impact.hidden=true;impact.ariaHidden='true';room.append(impact);
 const controls=[...document.querySelectorAll('[data-demo]')];
 const status=document.createElement('span');status.className='signal-status';status.role='status';notice.after(status);
 let type='',stamp='',start=-1e6,signalTime=-1e6;
 function set(next){
  type=next;
  body.dataset.signal=type;
  controls.forEach(b=>b.setAttribute('aria-pressed',type===b.dataset.demo));
  status.textContent=type==='letter'?'手紙の着信':type==='plan'?'予定の通知':'';
 }
 function trigger(name,demo=false){
  if(type===name&&!demo)return;
  set(name);start=-1e6;signalTime=performance.now();
  if(demo){
   const pos=stage.getBoundingClientRect();
   if(pos.top<0||pos.bottom>innerHeight)window.scrollTo({top:0,behavior:'instant'});
  }
  if(!reduced)play(demo);
 }
 function clear(){set('');start=-1e6}
 set('');
 for(const b of controls)b.onclick=()=>trigger(b.dataset.demo,true);
 notice.addEventListener('click',clear);
 document.querySelector('#family nav button').addEventListener('click',clear);
 // Only react to a new due window, not every refresh of the same card.
 return {
  sync(context){
   const due=['soon','today','tomorrow'].includes(context.kind);
   const key=due?context.key.split('/').slice(1).join('/'):'';
   if(key&&stamp!==key&&type!=='letter')set('plan');
   if(!key&&stamp&&type==='plan')clear();
   stamp=key;
  },
  receive(){if(type!=='letter')trigger('letter')},
  begin(t){start=t},
  cancel(){start=-1e6},
  time(t){return (t-start)/1000},
  frame(t,tilt,y,fade,points,clock,angle){
   plate.spin(angle);
   const u=(t-start)/1000;
   const hit=Math.max(0,1-Math.abs(u-1.72)/.18,1-Math.abs(u-2.20)/.18);
   const burst=Math.max(0,1-(clock-signalTime)/900);
   const shake=(burst*.65*Math.sin((clock-signalTime)*.048)+hit*.5*Math.sin(42*u));
   stage.style.setProperty('--jolt',reduced?'0px':shake.toFixed(2)+'px');
   emitter.style.transform='translate(-50%,'+y*100+'%) rotate('+tilt+'deg)';
   emitter.style.opacity=fade;
   const p=points?.contact;
   const visible=!!p&&u>1.65&&u<2.58&&hit>.01;
   impact.hidden=!visible;
   if(visible){
    impact.style.left=p.x*100+'%';impact.style.top=p.y*100+'%';
    impact.style.opacity=hit;impact.style.scale=1.6-hit;
   }
   room.style.setProperty('--lcd',Math.min(1,Math.max(.1,((points?.light??.8)-.49)*2.4)).toFixed(2));
   room.style.setProperty('--pulse',String(hit));
  }
 };
}
