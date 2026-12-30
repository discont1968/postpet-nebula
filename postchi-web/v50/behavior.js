// A Pet pose is independent of the renderer. World yaw is in radians, +Z forward.
const {abs,sin,cos,atan2,PI}=Math;
export const sat=v=>Math.max(0,Math.min(1,v));
export const ease=x=>(x=sat(x),x*x*(3-2*x));
const turn=(a,b,k)=>a+atan2(sin(b-a),cos(b-a))*k;
export const faces=['neutral','happy','curious','talk','surprise','sleepy'];
export const props=['none','letter','book','cup'];
// Optional app event input. Date-only, undecided and unjoined cards cannot trigger an outing.
export function riding(event,now){
 return event?.confirmed===true&&event?.joined===true&&event.vehicle==='model3'
  &&Number.isFinite(event.start)&&Number.isFinite(event.end)&&event.start<=now&&now<event.end;
}

const day=86400000;
export const phases=['morning','noon','dusk','night','late'];
const hours=[7,13,17,21,1];
export const phaseAt=h=>h<5||h>=23?'late':h<10?'morning':h<16?'noon':h<19?'dusk':'night';
function dayOf(k){
 if(!Number.isFinite(k))return NaN;
 const y=Math.floor(k/10000),m=Math.floor(k/100)%100,d=k%100;
 const utc=Date.UTC(y,m-1,d),check=new Date(utc);
 return check.getUTCMonth()===m-1&&check.getUTCDate()===d?utc/day:NaN;
}
// All dates are civil dates in Japan. A preview changes the pet's context only.
export function situation(now,cards=[],preview='auto',trip=null){
 const jp=new Date(now+9*3600000),today=Math.floor(jp.getTime()/day);
 const date=c=>dayOf(c.due);
 const family=cards.find(c=>!c.type&&c.joined&&date(c)>=today);
 const sample=preview==='plan'&&family;
 const d=sample?date(family):today;
 const hour=sample?9:phases.includes(preview)?hours[phases.indexOf(preview)]:jp.getUTCHours();
 const phase=phaseAt(hour);
 const live=preview==='auto'&&trip?.joined===true&&trip?.confirmed===true&&Number.isFinite(trip.start)&&Number.isFinite(trip.end)&&trip.end>trip.start;
 const mins=live?(trip.start-now)/60000:Infinity;
 const due=cards.find(c=>c.type===2&&date(c)>=d&&date(c)<=d+1);
 const days=family?date(family)-d:Infinity;
 const interest=cards.find(c=>c.type===1&&c.active&&(date(c)>=d||!Number.isFinite(date(c))));
 const near=mins>0&&mins<=90;
 const kind=near?'soon':days===0?'today':due?'task':days===1?'tomorrow':days<=6?'later':interest?'interest':'quiet';
 const event=kind==='task'?due:kind==='interest'?interest:kind==='soon'||kind==='quiet'?null:family;
 const label=event?.place&&event.name.includes(event.place)?event.place:event?.name;
 const subject=label&&Array.from(label).length<=15?label:kind==='task'?'タスク':kind==='interest'?'あのイベント':'家族の予定';
 const pending=!!event?.pending;
 const message=({soon:'もうすぐ出発の時間にゃ！',
  today:pending?'今日の'+subject+'、どうなったかにゃ？':'今日は'+subject+'にゃ！',
  tomorrow:pending?'明日の'+subject+'、決まるかにゃ？':'明日は'+subject+'にゃ！',
  task:due?.pending?'仮の期限、確認するにゃ':(due&&date(due)===d?'今日':'明日')+'が期限のタスクがあるにゃ',
  later:subject+'、楽しみにゃん',interest:subject+'、気になるにゃ'
 })[kind];
 return {phase,kind,pending,message,canSample:!!family,preview,days,near,
  key:[phase,kind,pending,subject,d,preview].join('/')};
}
const home=[.92,1.27],desk=[.31,-1.04],post=[1.64,1.78],sofa=[-.31,.76],
 sky=[-.28,-1.33],front=[.22,1.91],right=[1.44,.47],centre=[.34,.28];
// location, minimum dwell, variance, facing (null follows the viewer)
const scenes={
 hello:[home,2,1,null], stretch:[home,3.6,.7,null], snooze:[sofa,10,12,null],
 read:[sofa,5.4,3,.86],tea:[front,4.6,1.7,null],stars:[sky,3.4,2,2.68],
 receive:[desk,2.35,.4,2.75],deliver:[post,2.44,.35,.78],check:[desk,3,1,2.75],
 chat:[front,3.3,.8,null],play:[centre,4.2,1,null],groom:[right,3.4,1,.37],
 friend:[front,2.35,1,-1.32],listen:[right,2,1.2,.38],eager:[home,3.4,.5,null],
 wander:[centre,1.5,1.8,null]
};
const weights={
 morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},
 noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},
 dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},
 night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},
 late:{snooze:14,stretch:1,groom:3,stars:2,read:1}
};
const opening={morning:'stretch',noon:'play',dusk:'tea',night:'read',late:'snooze'};
const words={
 hello:['おかえりにゃ！','待ってたにゃん'],stretch:['ふわぁ…おはようにゃ','ん〜っ、のびのびにゃ'],
 snooze:['すぅ…','むにゃ、むにゃ…'],read:['もうひとページだけにゃ','ここまで読んだにゃ'],
 stars:['あの星、見えるかにゃ？','きらきらしてるにゃ…'],tea:['ふうふう…','ひとやすみするにゃ'],
 play:['あっ、ひかってるにゃ！','つかまえたにゃ！'],groom:['おてて、きれいにするにゃ'],
 friend:['ねえねえ、ちょっといいかにゃ？'],listen:['ん？　何か聞こえたにゃ'],wander:['こっちも見てくるにゃ'],
 receive:['お手紙、運ぶにゃ！'],deliver:['ポストに入ったにゃ！'],check:['お返事、来てるかにゃ？'],
 chat:['今日は何しようかにゃ？'],eager:['そわそわするにゃ…']
};
export function createLife(random=Math.random){
 let cue,queue=[],recent=[],prevKey,prevPhase,lastPlan=-99,lastPost=-99,postAt=-99,nextBlink=0,blinkEnd=0;
 let lastAttention=-100,taps=0,request=null,serial=0,seen=false;
 const pick=xs=>xs[Math.floor(random()*xs.length)];
 function next(ctx,t){
  if(queue.length)return queue.shift();
  const {phase,kind}=ctx;
  const urgent=kind==='today'||kind==='soon';
  const remind=urgent?19:kind==='tomorrow'||kind==='task'?32:55;
  if(kind!=='quiet'&&(phase!=='late'||ctx.near)&&t-lastPlan>remind){
   lastPlan=t;
   if(urgent){queue.push(ctx.pending?'check':'chat');return 'eager'}
   if(kind==='task'||kind==='tomorrow'){queue.push('deliver','chat');return 'receive'}
   return 'chat'
  }
  const bag={...weights[phase]};
  if(phase!=='late'&&t-lastPost>38)bag.receive=t-lastPost>72?17:6;
  if(ctx.pending&&phase!=='late')bag.check=3;
  if(!urgent&&phase!=='late')bag.hello=2;
  if(urgent&&phase!=='late')bag.eager=5;
  const entries=Object.entries(bag).filter(([n])=>!recent.slice(-2).includes(n));
  let score=random()*entries.reduce((v,[,w])=>v+w,0);
  const name=entries.find(([,w])=>(score-=w)<=0)?.[0]||'wander';
  if(name==='receive')queue.push('deliver');
  return name;
 }
 function begin(name,t,ctx,first=false){
  let [to,base,extra,yaw]=scenes[name];
  if(name==='wander')to=pick([centre,home,right,front]);
  const from=first?to:cue.to;
  const dx=to[0]-from[0],dz=to[1]-from[1],d=Math.hypot(dx,dz);
  const pace=(ctx.phase==='late'?.67:ctx.near||ctx.kind==='today'?1.52:1.1)*(.89+.22*random());
  const walk=d>.04?.36+d/pace:0;
  const wait=base+random()*extra;
  const arrive=t+walk;
  let say=pick(words[name]);
  if(['eager','chat','check'].includes(name)&&ctx.message)say=ctx.message;
  if(name==='stretch'&&ctx.phase!=='morning')say=words.stretch[1];
  if(name==='receive')lastPost=t;
  if(name==='eager'||name==='chat')lastPlan=t;
  if(name==='deliver')postAt=arrive+1.38;
  if(name==='hello'){
   say=seen?'おかえりにゃ！':pick(['ここにいるにゃん','こっち見てにゃ！']);seen=false;
  }
  if(name==='check'&&ctx.pending)say='お返事、来てるかにゃ？';
  if(name==='chat'&&ctx.kind==='today'&&!ctx.pending)say='そろそろ準備するにゃ！';
  const fromYaw=first?yaw:cue.yaw;
  const id=++serial;
  cue={id,name,from,to,yaw,fromYaw,heading:atan2(dx,dz),d,walk,wait,start:t,arrive,end:arrive+wait,pace,say,
   vocal:first||!recent.length||['chat','eager','deliver','friend','check'].includes(name)||random()<.44,
   sign:random()<.5?-1:1};
  recent=[...recent.slice(-3),name];
 }
 function sample(t,real,az,tap,speaking,ctx){
  const changed=ctx.key!==prevKey;
  if(!cue||changed){
   const reset=!cue||ctx.preview!==cue.preview;
   queue=[];request=null;lastPlan=-99;
   if(reset){
    postAt=lastPost=-99;recent=[];
    const onDay=ctx.kind==='soon'||ctx.kind==='today'&&ctx.preview==='auto'&&ctx.phase!=='late'||ctx.preview==='plan';
    const name=onDay?'eager':opening[ctx.phase];
    if(onDay){lastPlan=t;queue.push(ctx.pending?'check':'chat')}
    begin(name,t,ctx,true);
   }else{
    if(cue.name==='receive')queue.push('deliver');
    if(ctx.phase!=='late'&&ctx.kind!=='quiet'&&prevPhase===ctx.phase&&cue.name!=='receive'&&cue.name!=='deliver'){
     if(ctx.kind==='soon'||ctx.kind==='today')queue.push('eager');
     else queue.push('check');
    }
    if(cue.name!=='deliver'&&cue.name!=='receive'){
     if(t<cue.arrive)cue.wait=.7;
     else cue.wait=Math.min(cue.wait,t-cue.arrive+.7);
     cue.end=cue.arrive+cue.wait;
     cue.vocal=false;
    }
    if(prevPhase!==ctx.phase&&!ctx.near)queue.push(opening[ctx.phase]);
   }
   prevPhase=ctx.phase;prevKey=ctx.key;
  }
  if(t>=cue.end){
   let n;
   if(cue.name==='receive'){n='deliver';if(queue[0]===n)queue.shift()}
   else if(request){n=request;request=null;queue=[];if(n==='receive')queue.push('deliver')}
   else n=next(ctx,t);
   begin(n,t,ctx);
  }
  cue.preview=ctx.preview;
  const c=cue, rest=t-c.arrive,local=t-c.start,walk=rest<0;
  const u=c.walk?sat(local/c.walk):1;
  const dist=u<.15?u*u/.255:u>.85?1-(1-u)**2/.255:(u-.075)/.85;
  const speed=Math.min(1,u/.15,(1-u)/.15);
  const x=c.from[0]+(c.to[0]-c.from[0])*dist,z=c.from[1]+(c.to[1]-c.from[1])*dist;
  const look=-az-.12,origin=c.fromYaw??look,target=c.yaw??look;
  const faceTarget=c.walk?turn(c.heading,target,ease((rest+.24)/.63)):target;
  let yaw=turn(origin,faceTarget,ease(local/.48));
  const focus=(1-ease((tap-1.45)/.63))*ease(tap/.23);
  const at=(start,dur)=>ease((rest-start)/dur);
  const active=at(.06,.49)*(1-at(c.wait-.6,.6));
  const action=walk?'walk':c.name;
  const amount=n=>action===n?active:0;
  const hold=n=>action===n?at(.22,.42)*(1-at(c.wait-.64,.45)):0;
  let face='neutral',prop=c.name==='deliver'?'letter':'none',grip=Number(prop==='letter'),offer=0,release=0;
  const read=hold('read'),tea=hold('tea'),nap=amount('snooze')*(1-focus),eager=amount('eager');
  const stretch=amount('stretch')*Math.sin(PI*sat((rest-.22)/(c.wait-.46)));
  const sip=tea*(at(1.14,.82)-at(2.7,.6));
  if(action==='receive'){
   prop='letter';grip=at(.57,.57);offer=sin(PI*at(.22,1.04));face=rest<.88?'surprise':'happy';
  }else if(action==='deliver'){
   offer=at(.15,.55)-at(1.22,.48);release=at(.68,.68);grip=1-at(1.32,.4);face=rest<1.3?'neutral':'happy';
  }else if(read||tea){
   prop=read?'book':'cup';grip=read||tea;
   face=read?(rest>3.5&&['night','late'].includes(ctx.phase)?'sleepy':'curious'):sip>.65?'happy':'neutral';
  }else if(action==='snooze'||action==='stretch')face=action==='stretch'&&rest>2?'happy':'sleepy';
  else if(['play','stars','listen','check','groom'].includes(action))face=action==='play'&&rest>2.9?'happy':'curious';
  else if(action==='eager')face=rest<.66?'surprise':'happy';
  if(action==='snooze'&&tap>=1.35&&tap<2.1)face='neutral';
  if(tap<1.35)face=taps>1&&tap<.35?'surprise':'happy';
  else if(speaking&&!walk&&['hello','chat','friend','listen'].includes(action))face='talk';
  const isBusy=action==='deliver'||action==='receive';
  if(!isBusy)yaw=turn(yaw,look,focus);
  const off=a=>Math.max(-.94,Math.min(.94,atan2(sin(a-yaw),cos(a-yaw))));
  let lead=walk?off(c.heading)*(1-ease(local/.45))+off(target)*ease((rest+.48)/.48):0;
  if(!nextBlink)nextBlink=real+1.5+random()*2;
  if(real>=nextBlink){blinkEnd=real+.09+.07*random();nextBlink=real+(random()<.15?.29:1.95+random()*3.3)}
  const play=amount('play'),swat=play*sin(PI*at(2.24,.75));
  const track=sin(rest*2.15)*.62;
  const headTurn=turn(lead+.24*amount('listen')*c.sign+play*track+.18*read*sin(rest*2.76)+.34*eager*sin(5*rest),off(look),focus);
  const hop=sin(PI*at(1,.51))*.21*eager+.37*swat+eager*sin(PI*at(1.87,.47))*.25;
  const delay=action==='deliver'?1.35:action==='play'&&c.say===words.play[1]?2.87:.18;
  const say=c.vocal&&rest>=delay&&rest<delay+(action==='snooze'?2.45:3.45)?c.say:'';
  return {id:c.id,x,z,yaw,action,face,prop,grip,offer,release,read,speed,headTurn,nap,stretch,tea,sip,play,
   swat,hop,eager,rest,track,stars:amount('stars'),groom:amount('groom'),friend:amount('friend'),check:amount('check'),
   blink:real<blinkEnd,extra:taps>1?focus:0,say,postTime:t-postAt,phase:ctx.phase,
   stride:dist*Math.ceil(c.d/.39)*PI,focus};
 }
 function touch(t,ctx){
  taps=t-lastAttention<3?taps+1:1;lastAttention=t;
  if(taps>=3)return 'ふふっ、くすぐったいにゃ！';
  if(taps===2)return 'もっとなでてほしいにゃん';
  if(cue?.name==='snooze')return 'んにゅ…？　おはようにゃ';
  return ctx.message||pick(['呼んだかにゃ？','こっちにいるにゃ！','なでてくれたにゃん']);
 }
 function visit(n,t){
  if(!scenes[n]||!cue)return;
  if(n==='receive'&&(cue.name==='receive'||cue.name==='deliver'))return;
  request=n;
  if(!['deliver','receive'].includes(cue.name)){
   cue.end=Math.min(cue.end,Math.max(cue.arrive+.76,t+.76));
   cue.wait=cue.end-cue.arrive;
  }
 }
 return {sample,touch,visit,returning(t){seen=true;visit('hello',t)}};
}
