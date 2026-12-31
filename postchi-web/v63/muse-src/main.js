import {productSignals} from './product.js';
import {projectShell} from './wall.js';
import {riding,createLife,situation} from './behavior.js';
import {makeRoom} from './room.js';
import {conversation} from './chat.js';
import {live} from './live.js';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const stage=$('.stage'),room=$('.room'),shadow=$('.shadow'),canvas=$('canvas'),modes=$$('header a');
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
import {mountFamily} from "./family.js";
import {decorate} from './designs.js';
mountFamily($("#family"),$(".bubble"),reduced);
decorate($("#family"));
startDevice();
function startDevice(){
const project=document.body.dataset.finish?projectShell(shadow,canvas):null;
const detail=$('dialog'), zoom=$('.inspect'), large=$('.turn canvas');
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),wrap=x=>(x%144+144)%144;
const frames=[],lastFrame=new WeakMap();
let roomClock=0,petTimeout,petting=false;
let studio=location.hash==='#cat',catAngle=0,patted=-1e4;
let open=studio||location.hash==='#room',angle=location.hash==='#back'?72:-10;
let drag=null,transition=null,spin=null,speed=0,raf=0,last=0,phase=0;
let visible=true,world,roomAngle=0,elapsed=0,prevTime=0,paintTime=-500,points=[],saying=0,speaker=0,saidAt=0,needsFrame=true;
const voice=room.querySelector('.voice'),scene=room.querySelector('.scene');
const life=createLife();
let cards=[],trip=null,tripTimer,ctx;
let override='',speakingUntil=-1,nextChat=9200,acted=-1,away=0,planKey='';
let pendingKnock=false,lastLetter=-1;
const signals=productSignals(stage,room,()=>{
 if(!open&&!detail.open){pendingKnock=true;needsFrame=true;schedule()}
},reduced);
function syncContext(){
 const now=Date.now();
 ctx=situation(now,cards,'auto',trip);
 signals.sync(ctx);
 if(planKey!==ctx.key){planKey=ctx.key;override='';speakingUntil=-1;acted=-1;nextChat=elapsed+9500}
 needsFrame=true;schedule();
}
const line=conversation($('#family'),$('.bubble'),queue=>{cards=queue;saying=0;speakingUntil=-1;syncContext()});
setInterval(syncContext,30000);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){finishPet();away=Date.now();return}
 syncContext();
 if(away&&Date.now()-away>90000&&ctx.phase!=='late')life.returning(roomClock);
});
const ridingNow=()=>riding(trip,Date.now());
const prefs=['#ff75b0','#48b9bb','#8381ef','#f69a54'];
if(project)new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['data-finish','data-cast']});
function schedule(){if(!raf&&!document.hidden&&(visible||detail.open||transition))raf=requestAnimationFrame(update)}
new IntersectionObserver(([v])=>{visible=v.isIntersecting;prevTime=0;if(visible)schedule()},{rootMargin:'80px'}).observe(stage);
document.addEventListener('visibilitychange',()=>{prevTime=0;schedule()});
makeRoom(scene).then(fn=>{world=fn;schedule()}).catch(e=>{
 console.error(e);room.classList.add('static-room');schedule();
});
const face='neutral',pose='none';
function syncTrip(){
 clearTimeout(tripTimer);syncContext();
 const now=Date.now(),boundary=trip?.start>now?trip.start:trip?.end;
 if(Number.isFinite(boundary)&&boundary>now)tripTimer=setTimeout(syncTrip,Math.min(boundary-now,2147483647));
}
window.addEventListener('postpet:trip',e=>{trip=e.detail;syncTrip()});
function pat(){
 patted=elapsed;if(reduced)setTimeout(()=>{patted=-1e4;needsFrame=true;schedule()},1150);needsFrame=true;schedule()
}
function speak(i,touched=false,phrase=''){
 if(i===0&&touched)pat();
 speaker=i;saying++;saidAt=elapsed;
 override=touched&&i===0?life.touch(elapsed/1000,ctx):phrase;
 speakingUntil=elapsed+(touched?3350:2900);
 nextChat=elapsed+8000+Math.random()*5100;
 needsFrame=true;schedule();
}
function talkAt(e,screen=false){
 const b=(screen?room:stage).getBoundingClientRect();
 const x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
 let pick=-1,best=1.14;
 points.forEach((p,i)=>{
  const d=Math.hypot((x-p.x)/p.r,(y-p.y-p.h*.62)/(p.h*1.43));
  if(d<best){pick=i;best=d}
 });
 const target=points.targets?.find(o=>Math.hypot((o.x-x)*1.16,o.y-y)<(o.name==='receive'?.059:.082));
 if(screen&&target&&(best>.74||target.name==='receive')&&hand?.object(target.name))return true;
 if(target&&(best>.74||target.name==='receive')&&!reduced){
  life.visit(target.name,roomClock);
  const lines={receive:'ポストまで運んでくるにゃ！',read:'本を読もうかにゃ',stars:'お空を見てくるにゃ',check:'パソコンを見てくるにゃ'};
  speak(0,false,lines[target.name]);return true
 }
 if(pick>=0){speak(pick,true);return true}
 return false
}
// One drawing surface travels from the projected LCD to the open room.
function showWorld(now,wide,object=null,tilt=0,size=1,float=0,z=0){
 const detailView=detail.open;
 const rad=angle*Math.PI/72,co=Math.cos(rad),si=Math.sin(rad);
 const holder=wide?stage:detailView?$('.turn'):stage;
 if(room.parentNode!==holder)holder.append(room);
 const available=world||room.classList.contains('static-room');
 const hidden=!available||(!wide&&(co<.09||!object||object.hidden));
 room.hidden=hidden;
 if(hidden)return;
 const small=!wide&&z<.44&&!hand?.active;
 room.classList.toggle('small',small);
 if(wide){
  room.style.transform='none';room.style.borderRadius='0';
 }else{
  // Match the shell's orthographic camera and rotate about its centre.
  const w=1.12/3,depth=.36/3,oy=.206/3;
  const fit=detailView?1:.95*736/852;
  const ty=detailView?(.5*852/736-.5):-.025*(1-z)+.95*float;
  room.style.transform='translateY('+ty*100+'%) rotate('+tilt+'deg) scale('+fit*size+') translate('+100*depth*si+'%,'+100*oy*852/736*(1-z)+'%) scale('+w*co+','+w+')';
  room.style.borderRadius='5.8% / 6.7%';
 }
 if(!world)return;
 const onTrip=ridingNow()&&!hand?.visitor;
 voice.hidden=!!(studio||onTrip||hand?.visitor);
 if(studio||onTrip){
  points=[];
  const moving=drag?.moved||speed;
  if(moving||needsFrame||now-paintTime>32){
   world(elapsed/1000,studio?catAngle:roomAngle,0,small?368:moving?764:1120,true,(elapsed-patted)/1000,
    studio?{face,prop:pose,ride:pose==='ride'}:{ride:true});
   paintTime=now;needsFrame=false;
  }
  return
 }

 const moving=wide&&(drag?.moved||speed);
 const resolution=moving?480:small&&!detailView?368:detailView?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio)));
 const delta=small?67:33;
 if(needsFrame||moving||scene.width!==resolution||now-paintTime>=delta){
  const touch=(elapsed-patted)/1000;
  const motion=life.sample(roomClock,elapsed/1000,roomAngle-.69813,touch,speaker===0&&elapsed<speakingUntil,ctx);
  motion.pet=petting?1:0;
  if(signals&&motion.action==='receive'&&motion.grip>.5&&lastLetter!==motion.id){
   lastLetter=motion.id;signals.receive();
  }
  if(signals&&small&&!detailView&&!transition){
   motion.measure=true;
   if(pendingKnock&&!spin&&document.body.dataset.signal){
    pendingKnock=false;signals.begin(elapsed);speakingUntil=-1;nextChat=elapsed+6200;
   }
   const u=signals.time(elapsed);
   if(u>=0&&u<4.2){motion.peek=u;motion.say='';if(u>.65&&u<3.5)motion.face='curious'}
  }
  if(!petting&&motion.say&&acted!==motion.id&&elapsed>=speakingUntil&&touch>2.2){
   acted=motion.id;speak(0,false,motion.say);
   if(motion.action==='chat'||motion.action==='hello')motion.face='talk';
  }else if(!petting&&elapsed>nextChat&&ctx.phase!=='late'&&!reduced&&motion.action==='walk'){
   speak(1+(saying%3));
  }
  if(reduced&&speakingUntil<0){override=ctx.message||line(0);speaker=0;speakingUntil=Infinity}
  points=world(elapsed/1000,roomAngle,elapsed<speakingUntil?speaker:-1,resolution,false,touch,{roomClock,life:motion,...hand?.roomOptions()});
  paintTime=now;needsFrame=false;
 }
 if(signals&&small&&signals.time(elapsed)<4.2){voice.style.opacity='0';return}
 const p=points[speaker];if(!p)return;
 if(elapsed>=speakingUntil){voice.style.opacity='0';stage.removeAttribute('aria-description');return}
 const msg=override||line(saying);
 if(voice.textContent!==msg){voice.textContent=msg;stage.setAttribute('aria-description',msg)}
 const beneath=p.front;
 const x=small?p.x:Math.max(.38,Math.min(.62,p.x));
 const y=beneath?Math.min(.721,p.y+p.h*1.96+.025):Math.max(.24,p.y-p.h*.72-.024);
 voice.classList.toggle('under',beneath);
 voice.style.left=x*100+'%';voice.style.top=y*100+'%';
 voice.style.setProperty('--tip','clamp(16px,calc(50% + '+(p.x-x)*100+'cqw),100% - 16px)');
 voice.style.setProperty('--speaker',prefs[speaker]);
 voice.style.opacity=moving?'0':'1';
}
function register(i,url){
 const im=new Image();im.decoding='async';
 im.onload=()=>{frames[i]=im;schedule()};
 im.src=url;
}

async function load(step){
 const res=await fetch('spin/turn'+step+'.bin');
 if(!res.ok)throw Error('turn '+res.status);
 const data=await res.blob(),head=new DataView(await data.arrayBuffer());
 for(let p=0;p<head.byteLength;){
 const i=head.getUint8(p),len=head.getUint32(p+1,true);p+=5;
 if(i>143||!len||p+len>head.byteLength)throw Error('turn data');
 register(i,URL.createObjectURL(data.slice(p,p+len,'image/webp')));p+=len;
 }
}
async function stream(){
 for(const steps of [[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(steps.map(load));
}
function drawBlue(target,a){
 const idx=wrap(Math.round(a));
 let image=frames[idx];
 for(let j=1;!image&&j<=72;j++)image=frames[wrap(idx-j)]||frames[wrap(idx+j)];
 if(!image)return false;if(lastFrame.get(target)===image)return true;
 if(target.width<996)target.width=target.height=target===canvas?1100:1320;
 const ctx=target.getContext('2d',{alpha:false});ctx.imageSmoothingQuality='high';
 ctx.drawImage(image,0,0,target.width,target.height);lastFrame.set(target,image);
 return true;
}

const img=new Image();img.src='home.png';
const decoded=img.decode(),cache=new WeakMap();
let version,renderIce,loadedBlue=false,loadedIce=false;
function choose(next){
 version=next;speed=0;drag=spin=null;
 if(next==='blue'&&!loadedBlue){
 loadedBlue=true;
 for(let i of [134,0,72])register(i,'spin/f'+String(i).padStart(3,'0')+'.webp');
 stream();
 }
 if(next==='ice'&&!loadedIce){
 loadedIce=true;
 decoded.then(()=>live(img)).then(fn=>{renderIce=fn;mark()}).catch(err=>{
 console.error(err);loadedIce=false;
 if(version==='ice')choose('blue');
 });
 }
 schedule()
}
function draw(target,a){
 const area=target.parentElement;
 const moving=!!(drag||spin||speed||transition&&a!==0);
 const t=a*Math.PI/72;

 let ready=true;

 if(version==='blue'){
 cache.delete(target);ready=drawBlue(target,a);
 }else{
 lastFrame.delete(target);
 const render=renderIce;
 ready=!!render;
 const cap=target===large?(hand?.cap??-1):-1;
 const color=hand?.shells.color(target===large?hand.visitor:0)??'ice';
 const key=version+'/'+a+'/'+moving+'/'+cap+'/'+color;
 if(ready&&cache.get(target)!==key){
 render(target,t,moving,cap,color);
 cache.set(target,key);
 }
 }
 target.hidden=!ready;
 area.classList.toggle('busy',!ready);
 return target;
}
const hand=typeof createHandheld==='function'?createHandheld({
 detail,canvas,large,room,stage,reduced,
 paint(){needsFrame=true;schedule()},
 tap:e=>talkAt(e,true),
 hello:()=>speak(0,true),
 turn(dx){roomAngle+=dx;needsFrame=true;schedule()},
 snap(i,target,pic){
  if(renderIce){
   const temp=document.createElement('canvas');
   renderIce(temp,0,true,-1,hand.shells.color(i));
   pic.getContext('2d').drawImage(temp,0,0,420,420);
  }else pic.getContext('2d').drawImage(large,0,0,420,420);
  if(!world)return;
  const c=target.getContext('2d');
  target.width=212;target.height=183;
  world(elapsed/1000,0,-1,212,false,10,{roomClock,...hand.roomOptions(i)});
  c.drawImage(scene,0,0,212,183);needsFrame=true;
 },
 face(from,animate=false){
  if(animate&&!reduced){spin={t:performance.now(),from:angle,diff:from-angle,ms:890};schedule();return}
  angle=from;speed=0;spin=drag=null;needsFrame=true;schedule()},
}):null;
function mark(){
 modes.forEach((a,i)=>a.setAttribute('aria-current',i===+!open));
 stage.setAttribute('aria-label',studio?'ピンクの猫。左右にドラッグして回転、タップであいさつ':open?'左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ':hand?'左右にドラッグして回転、タップで端末を手に取る':'左右にドラッグして回転、タップで部屋へ');
 stage.classList.toggle('open',open&&!transition);
 if(open||transition)hand?.shells.close();
 hand?.shells.enable(!open&&!transition&&version==='ice'&&!!renderIce);
 zoom.hidden=!!transition;
 zoom.title=studio?'部屋に戻る':open?'ピンクの猫を拡大':'端末を拡大';
 zoom.setAttribute('aria-label',zoom.title);
 zoom.classList.toggle('exit-cat',studio);
 stage.classList.toggle('studio',studio);
 if(studio)stage.removeAttribute('aria-description');

 schedule();
}
function portrait(on){
 if(transition||detail.open||!open)return;
 studio=on;catAngle=0;speed=0;spin=drag=null;needsFrame=true;patted=-1e4;
 history.replaceState(null,'',on?'#cat':'#room');mark();
 if(!reduced)room.animate([{opacity:.2,scale:'.965'},{opacity:1,scale:'1'}],{duration:275,easing:'ease-out'});
}
function go(to){
 if(studio)portrait(false);
 if(transition||open===to)return;
 if(signals){pendingKnock=false;signals.cancel()}
 open=to;speed=0;spin=drag=null;
 history.replaceState(null,'',to?'#room':'#device');
 transition={t:performance.now(),angle:open?wrap(angle+72)-72:-10};
 mark();
}
modes.forEach((a,i)=>a.onclick=e=>{e.preventDefault();if(hand?.active){hand.exit(()=>go(!i));return}go(!i)});
window.addEventListener('hashchange',()=>{if(location.hash==='#cat'){open=true;portrait(true);return}if(location.hash==='#back'){studio=false;angle=72;open=false;transition=null;mark();inspect();return}if(detail.open)detail.close();go(location.hash==='#room')});
function take(){
 if(!hand||open)return go(!open);
 if(detail.open||transition)return;
 finishPet();signals?.cancel();pendingKnock=false;
 const start=wrap(angle+72)-72;
 angle=start;speed=0;spin=drag=null;
 hand.open(start);
 if(start&&!reduced)spin={t:performance.now(),from:start,diff:-start,ms:890};
 else angle=0;
 schedule()
}
function inspect(){
 if(open||transition||detail.open)return;
 speed=0;spin=drag=null;detail.showModal();$('.turn').focus({preventScroll:true});schedule()
}
zoom.onclick=()=>open?portrait(!studio):hand?take():inspect();$('.close').onclick=()=>hand?.active?hand.exit():detail.close();
detail.onclose=()=>{hand?.reset();speed=0;spin=drag=null;if(location.hash==='#back')history.replaceState(null,'','#device');schedule()};
function finishPet(){
 clearTimeout(petTimeout);
 if(petting){petting=false;needsFrame=true;schedule()}
}
for(const area of [stage,$('.turn')]){
 area.onpointerdown=e=>{
 if(hand?.active||transition||!e.isPrimary||e.button!==0)return;
 area.setPointerCapture(e.pointerId);speed=0;spin=null;
  if(open&&!studio&&!reduced&&points[0]&&area===stage){
   const r=stage.getBoundingClientRect(),p=points[0];
   const dist=Math.hypot(((e.clientX-r.left)/r.width-p.x)/p.r,((e.clientY-r.top)/r.height-p.y-p.h*.62)/p.h);
   if(dist<1.09){
    petTimeout=setTimeout(()=>{
     if(!drag||drag.moved||drag.id!==e.pointerId)return;
     drag.held=true;petting=true;pat();speak(0,false,'ごろごろ…気持ちいいにゃん');
    },410)
   }
  }
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,t:e.timeStamp,angle:open?(studio?catAngle:roomAngle)*72/Math.PI:angle,moved:false};schedule()
 };
 area.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
  if(drag.held)return;
  const dx=e.clientX-drag.x;
 if(Math.hypot(dx,e.clientY-drag.y)>6)drag.moved=true;
 if(!drag.moved)return;
 const factor=144/(Math.min(area.clientWidth,window.innerWidth)*.94);
 if(open){const turned=(drag.angle+dx*factor)*Math.PI/72;if(studio)catAngle=turned;else roomAngle=turned;needsFrame=true}else angle=drag.angle+dx*factor;
 speed=Math.max(-.25,Math.min(.25,.45*speed+.55*(e.clientX-drag.last)*factor/Math.max(8,e.timeStamp-drag.t)));
 drag.last=e.clientX;drag.t=e.timeStamp;schedule()
 };
 area.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
  const d=drag;drag=null;finishPet();if(d.held)return;
 if(!d.moved&&area===stage){if(studio){pat();return}if(open&&talkAt(e))return;take();return}
 if(reduced||e.timeStamp-d.t>85)speed=0;schedule()
 };
 area.onlostpointercapture=area.onpointercancel=()=>{finishPet();drag=null;schedule()};
 area.onkeydown=e=>{
 if(hand?.active)return;
 if(open&&!transition){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const d=e.key==='ArrowLeft'?-.19:.19;spin=null;if(studio)catAngle+=d;else roomAngle+=d;needsFrame=true;speed=0;schedule()}
  else if(studio&&e.key==='Escape')portrait(false);
  else if(!studio&&/^[1-4]$/.test(e.key))speak(+e.key-1,true);
  return
 }
 if(!open&&!transition&&['ArrowLeft','ArrowRight'].includes(e.key)){
 e.preventDefault();spin=null;angle+=e.key==='ArrowLeft'?-3:3;speed=0;schedule()
 }}
}
stage.onclick=e=>{if(e.detail===0)studio?pat():take()};
function update(now){
 raf=0;
 const dt=Math.min(42,Math.max(0,now-last));last=now;
 if(petting)patted=Math.max(patted,elapsed-590);
 if(prevTime&&!reduced){
  const delta=Math.min(400,now-prevTime);
  elapsed+=delta;
  const age=elapsed-patted;
  if(world&&!studio&&!ridingNow())roomClock+=.001*delta*(1-smooth(age/170)+smooth((age-1420)/510));
 }
 prevTime=now;
 if(open&&!transition){
  if(!drag&&speed){const d=speed*dt*Math.PI/72;if(studio)catAngle+=d;else roomAngle+=d;speed*=Math.exp(-dt*.0064);if(Math.abs(speed)<.001)speed=0}
  showWorld(now,true);
  if(speed||spin||!reduced)schedule();
  return
 }
 let z=0,align=0;
 if(transition){
 const t=reduced?1:clamp((now-transition.t)/(open?1090:930)),p=open?t:1-t;
 align=smooth(p/.48);angle=transition.angle*(1-align);
 z=smooth((p-.38)/.62);
 if(t===1){transition=null;mark();if(open){showWorld(now,true);return}}
 }else if(spin){
 const t=reduced?1:clamp((now-spin.t)/(spin.ms??(200+Math.abs(spin.diff)*5.8)));
 angle=spin.from+spin.diff*smooth(t);if(t===1)spin=null
 }else if(!drag&&!reduced){
 angle=wrap(angle+speed*dt);speed*=Math.exp(-dt*.0054);
 if(Math.abs(speed)<.001)speed=0;
 if(!detail.open)phase+=dt*.001;
 }
 if(detail.open){
 const object=draw(large,angle);showWorld(now,false,object);

 }else{
 const object=draw(canvas,angle);
 const tilt=(13+1.25*Math.sin(phase*1.3))*(1-align);
 const width=1.12/3;
 const size=1+z*(1/(.95*736/852*width)-1);
 const offset=.206/3, float=(.008*Math.sin(phase*1.62))*(1-align);
 const y=float-offset*size*z+.025*z/.95;
 const alpha=smooth((z-.64)/.355);
 object.style.transform='translate(-50%,'+100*y+'%) rotate('+tilt+'deg) scale('+size+')';
 object.style.opacity=1-alpha;
 if(project)project(version,angle,tilt,float,1-smooth(z*3),now);
 if(!project||document.body.dataset.finish==='f'){
 shadow.style.opacity=(1-smooth(z*3))*(.9+.1*Math.sin(phase*1.62));
 shadow.style.transform='scaleX('+(1-.37*Math.abs(Math.sin(angle*Math.PI/72)))+')';
 }
 showWorld(now,false,object,tilt,size,float,z);
 signals?.frame(elapsed,tilt,float,canvas.hidden?0:1-smooth(z*3),points,now,angle);
 }
 if(transition||spin||speed||!reduced)schedule();
}
choose('ice');
mark();
if(location.hash==='#back')inspect();
if(hand&&location.hash==='#play')requestAnimationFrame(take);
}
