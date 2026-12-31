// F02 choreographic score. No scheduler, data access, persistence or side effects.
import {sample as f01,take as before} from './motion.js';
import {fixture as original} from './contract.js';
const {sin,cos,PI}=Math;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>(x=clamp(x),x*x*x*(x*(x*6-15)+10));
const rise=(t,a,b)=>ease((t-a)/(b-a));
const blend=(x,y,k)=>x+(y-x)*k;
const short=a=>Math.atan2(sin(a),cos(a));
const rand=(seed,j)=>{let a=(seed+j*0x9e3779b1)>>>0;a=Math.imul(a^(a>>>16),0x21f0aaad);a=Math.imul(a^(a>>>15),0x735a2d97);return ((a^(a>>>15))>>>0)/4294967296};
export const scenes={
 day:['一日の通し',36,[[0,'起床'],[3.6,'見回す'],[9.6,'歩く'],[14.6,'座る'],[20.6,'戻る'],[25.6,'眠る']]],
 wake:['朝の目覚め',3.6,[[0,'寝息'],[.45,'片耳'],[1.1,'目を開く'],[1.55,'伸び'],[2.65,'ひと息']]],
 idle:['辺りを見る',6,[[0,'静止'],[.76,'気づく'],[1.32,'見つめる'],[3.1,'反対側'],[4.78,'戻す']]],
 walk:['歩く・止まる',5,[[0,'目線'],[.55,'踏み出す'],[2.1,'歩く'],[3.77,'減速'],[4.26,'止まる']]],
 sit:['座って休む',6,[[0,'腰を下ろす'],[1.48,'休む'],[3.25,'まどろむ'],[4.68,'立つ']]],
 sleep:['夜の眠り',10.4,[[0,'眠気'],[1.18,'座る'],[2.36,'目を閉じる'],[4.2,'寝息']]],
 tap:['タップ反応',3,[[0,'よそ見'],[.46,'片耳'],[.8,'こちらを見る'],[1.9,'戻る']]]
};
const track=['wake','idle','walk','sit','return','sleep'];
const home=[-1.78,-1.66],rug=[.33,.68];
const phaseList=['late','morning','noon','dusk','night','late'];
function lighting(t,phase){
 if(phase!=='auto')return {phase};
 const minutes=((t%1440)+1440)%1440;
 for(const [i,h] of [300,600,960,1140,1380].entries()){
  if(minutes<h-24)return {phase:phaseList[i]};
  if(minutes<=h+24)return {phase:phaseList[i],to:phaseList[i+1],weight:rise(minutes,h-24,h+24)};
 }
 return {phase:'late'};
}
function fixture(name,seed){
 return ['wake','idle'].includes(name)?original(name,seed)[0]:null;
}
export function take(s){
 const scene=s.scene,seconds=scenes[scene][1];
 const cues=(scene==='day'?track:[scene]).map((name,i)=>{
  const duration=scenes[name==='return'?'walk':name][1];
  return {name,start:scene==='day'?scenes.day[2][i][0]:0,duration,cmd:fixture(name,s.seed,duration)};
 });
 return {scene,seconds,cues,kind:'score'};
}
function walk(p,t,back){
 const [x,z]=back?rug:home,[X,Z]=back?home:rug;
 const dx=X-x,dz=Z-z,L=Math.hypot(dx,dz),heading=Math.atan2(dx,dz);
 const r=clamp((t-.55)/3.71),h=.16;
 const d=(r<h?r*r/(2*h):r>1-h?1-h-(1-r)**2/(2*h):r-h/2)/(1-h);
 p.x=x+dx*d;p.z=z+dz*d;
 const turn=short(heading-.68);
 p.yaw=.68+turn*(rise(t,.05,.87)-rise(t,4.03,4.99));
 p.headTurn+=turn*.22*(rise(t,.01,.31)-rise(t,.34,.87)-rise(t,3.62,4.09)+rise(t,4.2,4.99));
 p.speed=Math.min(r/h,(1-r)/h,1);
 p.stride=PI*8*d;
 p.sink=.042*(rise(t,.18,.44)-rise(t,.49,.79))+.056*(rise(t,4.04,4.27)-rise(t,4.33,4.72));
 p.tail+=.14*sin(p.stride-.7)*p.speed;
}
export function sample(clip,s,time,legacy=false,hit=null){
 const sec=Math.max(0,Math.min(clip.seconds,time)),seed=s.seed>>>0;
 const c=clip.cues.filter(k=>k.start<=sec).at(-1),name=c.name;
 const t=(sec-c.start)/c.duration*scenes[name==='return'?'walk':name][1];
 const tick=clip.scene==='day'?sec:sec+({wake:0,idle:3.6,walk:9.6,sit:14.6,sleep:25.6,tap:6}[name]||0);
 const day=clip.scene==='day';
 const minutes=s.minutes+(day?sec*40:0);
 const light=lighting(minutes,s.phase),mark=scenes[clip.scene][2].filter(([a])=>sec>=a).at(-1)[1];
 if(legacy&&['wake','idle'].includes(name)&&!day){
  const copy={...s,mode:'manual',phase:light.phase};
  return {...f01(before(copy),copy,sec),...light,mark,minutes,legacy:true};
 }
 const R=(a,b)=>rise(t,a,b),P=(a,b,d,e)=>R(a,b)-R(d,e);
 const a=rand(seed,1),b=rand(seed,2),dir=a>.5?1:-1;
 // Rejoin the same breath at the end of a day. Constant clock speed except during deep sleep.
 const breathe=sin(PI*2*(tick/36*9+b)),u=tick;
 const [x,z]=name==='sit'||(!day&&['idle','tap'].includes(name))?rug:home;
 const p={...light,x,z,yaw:.68,headTurn:0,lookY:0,tilt:0,ear:0,earB:0,tail:0,sink:0,seat:0,
  face:'neutral',blink:false,action:c.cmd?.action??name,rest:u,focus:0,prop:'none',grip:0,offer:0,release:0,
  speed:0,stride:0,read:0,nap:0,stretch:0,clock:u+.6*a,mark,cmd:c.cmd,minutes,breathe};
 const blink=tick%4.35;
 p.blink=Math.abs(blink-(1.59+b*1.6))<.063;
 if(name==='wake'){
  p.nap=1-R(.67,1.72);p.seat=1-R(.85,1.84);
  p.ear=.26*P(.35,.62,.72,1.16);p.earB=.17*P(.56,.82,.9,1.2);
  p.face=t<1.1?'sleepy':t<1.58?'curious':t<2.67?'happy':'neutral';
  p.stretch=P(1.45,2.17,2.43,3.03);
  p.sink=.072*P(1.13,1.41,1.49,1.84)+.055*P(2.56,2.96,3,3.37);
  p.tilt=-.15*P(.46,.97,1.39,1.82)+.16*P(1.62,2.17,2.35,2.9);
  p.lookY=.18*P(2.54,2.93,2.98,3.43);
  p.tail=.32*P(1.43,2.3,2.56,3.48);
 }else if(name==='idle'){
  p.ear=.22*P(.57,.85,.9,1.24);p.earB=.08*P(.86,1.08,1.1,1.3);
  const look=P(.82,1.49,2.62+a*.5,3.76)-.79*P(3.18,3.95,4.46+b*.4,5.72);
  p.headTurn=dir*(.47+.34*b)*look;p.yaw+=dir*.17*P(1.15,1.92,3.35,4.14);
  p.lookY=-.19*P(1.1,1.83,2.39,3.08)+.14*P(3.34,4.1,4.75,5.42);
  p.tilt=.11*dir*P(1.37,1.96,2.21,2.88);
  p.face=t>1.14&&t<2.98?'curious':'neutral';
  p.tail=.24*sin(t*2.1)*P(.5,1.6,4.6,5.87);
 }else if(name==='walk'||name==='return')walk(p,t,name==='return');
 else if(name==='sit'){
  p.seat=P(.45,1.31,4.75,5.68);
  p.nap=.55*P(2.31,3.32,3.84,4.57);
  p.tilt=-.14*P(1.42,2.2,3.86,4.75);
  p.lookY=.18*P(.13,.54,.75,1.3)+.15*P(4.27,4.8,4.99,5.51);
  p.ear=.17*P(3.71,4.03,4.13,4.53);p.face=t>3.12&&t<4.14?'sleepy':'neutral';
 }else if(name==='sleep'){
  p.seat=R(.83,1.99);p.nap=R(1.53,3.96);p.face=t>=2.36?'sleepy':'neutral';
  p.lookY=.19*P(.16,.83,.92,1.59)+.11*P(1.58,2.1,2.36,3);
  p.ear=.09*P(3.53,3.77,3.82,4.26);
 }else if(name==='tap'){
  p.headTurn=.62;p.yaw=.93;
  if(!hit)hit={at:.46,yaw:.69};
 }
 if(hit&&sec>=hit.at&&sec-hit.at<2.05&&name!=='sleep'&&!(name==='wake'&&t<1.45)){
  const d=sec-hit.at,look=rise(d,.11,.49)-rise(d,1.25,2.05);
  p.ear+=.26*(rise(d,0,.14)-rise(d,.19,.48));
  p.earB+=.11*(rise(d,.11,.28)-rise(d,.36,.54));
  const yaw=short(hit.yaw-p.yaw);
  p.headTurn=blend(p.headTurn,Math.max(-1.07,Math.min(1.07,yaw)),look);
  p.lookY=blend(p.lookY,-.04,look);
  p.tilt+=.14*(rise(d,.34,.71)-rise(d,.95,1.5));
  if(d>.28&&d<1.43)p.face=d>.83&&d<1.19?'happy':'curious';
  if(d>=0&&d<2.05)p.mark='タップ反応';
 }
 // Ease to a common sleep pose, irrespective of the wall-clock phase at the cut.
 if(p.nap===1){p.blink=false;p.clock=.6*a;p.rest=0;}
 if(s.face!=='auto')p.face=s.face;
 if(s.gaze!=='auto'){
  p.headTurn=({left:-.75,right:.75,front:0,up:0,down:0})[s.gaze];
  p.lookY=s.gaze==='up'?-.38:s.gaze==='down'?.46:0;
 }
 return p;
}
