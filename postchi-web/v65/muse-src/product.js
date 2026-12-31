import {frostPlaque} from "./plaque.js";
export function productSignals(stage,room,play,reduced){
 const body=document.body,notice=document.querySelector('.bubble');
 const plate=frostPlaque(notice,reduced);
 const emitter=document.createElement('span');
 emitter.className='transmitter';emitter.ariaHidden='true';
 emitter.innerHTML='<i></i>';stage.append(emitter);
 const impact=document.createElement('span');impact.className='knock';impact.hidden=true;impact.ariaHidden='true';room.append(impact);
 const status=document.createElement('span');status.className='signal-status';status.role='status';notice.after(status);
 let type='',stamp='',start=-1e6,signalTime=-1e6;
 function set(next){
  type=next;
  body.dataset.signal=type;
  status.textContent=type==='letter'?'手紙の着信':type==='plan'?'予定の通知':'';
 }
 function trigger(name){
  if(type===name)return;
  set(name);start=-1e6;signalTime=performance.now();
  if(!reduced)play();
 }
 function clear(){set('');start=-1e6}
 set('');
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
