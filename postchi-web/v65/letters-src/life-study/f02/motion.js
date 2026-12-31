import {fixture,compile,demo} from './contract.js';
export const scenes={
 mail:['手紙を届ける',7.44,[[0,'気づく'],[.8,'抱える'],[1.8,'歩く'],[4.4,'止まる'],[5,'差し出す'],[6.28,'離す'],[6.9,'余韻']]],
 walk:['歩く・止まる',6,[[0,'予備動作'],[.6,'歩く'],[3.8,'止まる'],[4.5,'向き直る']]],
 turn:['振り向く',4,[[0,'耳を立てる'],[.5,'見る'],[1.1,'振り向く'],[2,'うなずく']]],
 shelf:['棚へ近づく',6,[[0,'気づく'],[.55,'歩く'],[3.9,'止まる'],[4.3,'見上げる']]],
 wake:['目を覚ます',3.6,[[0,'うたた寝'],[.58,'目覚め'],[1.4,'伸び'],[2.85,'脱力']]],
 idle:['ひと休み',6,[[0,'呼吸'],[1.4,'耳を動かす'],[3.6,'見回す']]],
 plan:['明日の予定',7,[[0,'時計に気づく'],[.55,'歩く'],[3.55,'見上げる'],[5.2,'そわそわ']]],
 guest:['来客',2,[[0,'気づく'],[.28,'振り向く'],[.72,'挨拶']]]
};
export const targets={shelf:[-3.66,1.61,.8],clock_corner:[.15,2.68,-4.24],door:[2.63,1.55,-4.24],mailbox:[2.28,.93,1.79]};
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const mix=(a,b,x)=>a+(b-a)*x;
const turn=(a,b,x)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*x;
const {sin,cos,PI}=Math;
export function take(settings){
 const {seed,scene,mode}=settings;
 if(mode==='manual')return {scene,seconds:scenes[scene][1],commands:[],kind:'manual'};
 const p=compile(fixture(scene,seed),{...demo,quiet:settings.quiet,visitors:settings.visitors});
 if(p.kind!=='play')return {...p,scene:'idle',seconds:6};
 return {...p,seconds:p.commands.reduce((a,c)=>a+c.duration_ms,0)/1000};
}
// Pure time sampling. A and B share the clock and vary anticipation and follow-through.
export function sample(take,s,sec,B=false){
 const {scene,seconds,commands}=take, seed=s.seed>>>0;
 const k=B?1.32:1,t=Math.max(0,Math.min(seconds,sec)),m=(a,b)=>smooth((t-a)/(b-a));
 const pulse=(a,b,c,d)=>m(a,b)*(1-m(c,d));
 const u=((Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 const v=((Math.imul(seed^0x53b2af31,2246822519))>>>0)/4294967296;
 const blinkAt=1.36+v*1.8;
 const p={x:0,z:0,yaw:.68,headTurn:0,lookY:0,tilt:0,ear:0,tail:0,wave:0,sink:0,
 action:scene,face:'neutral',blink:(t+5-blinkAt)%5<.12,rest:t,focus:0,prop:'none',grip:0,
 offer:0,release:0,speed:0,stride:0,read:0,nap:0,stretch:0,phase:s.phase,clock:t+.48*u,
 mark:scenes[scene][2].filter(([a])=>t>=a).at(-1)[1],cmd:commands[+(scene==='mail'&&t>=5)]};
 function walk(a,b,x0,z0,x1,z1,yaw,end){
  // Distance has constant velocity between two eased ramps. Foot phase is distance based.
  const r=clamp((t-a)/(b-a)),h=.14,d=(r<h?r*r/(2*h):r>1-h?1-h-(1-r)**2/(2*h):r-h/2)/(1-h);
  const L=Math.hypot(x1-x0,z1-z0),heading=Math.atan2(x1-x0,z1-z0);
  p.x=mix(x0,x1,d);p.z=mix(z0,z1,d);
  p.speed=Math.min(r/h,(1-r)/h,1);
  p.stride=PI*Math.round(L/.40)*d;
  p.yaw=turn(turn(yaw,heading,m(a-.42,a+.25)),end,m(b-.15,b+.53));
  p.headTurn=turn(0,heading-yaw,.27*pulse(a-.53,a-.29,a,a+.21))+turn(0,end-heading,.37*pulse(b-.42,b-.11,b+.06,b+.46));
  p.sink=.045*pulse(b-.1,b+.09,b+.13,b+.4);
 }
 switch(scene){
 case 'mail':{
  walk(1.8,4.4,-1.75,.08,1.1,2.25,.74,1.94);
  p.ear=pulse(.08,.23,.38,.62)*.21;
  p.lookY=.29*pulse(.31,.79,1.13,1.66)+.06*pulse(5,5.34,6.1,6.7);
  p.tilt=.12*pulse(.38,.88,1.1,1.45);
  p.prop='letter';p.grip=m(.68,1.15)*(1-m(6.53,6.79));
  p.offer=pulse(5.13,5.68,6.22,6.67);p.release=m(6.12,6.69);
  p.sink+=.07*pulse(4.98,5.15,5.16,5.55);
  p.tail=.14*pulse(1,1.38,1.4,1.88)+.15*pulse(6.34,6.8,6.88,7.43);
  p.face=t<.3?'neutral':t<.68?'surprise':t<1.26?'curious':t<1.73||t>6.55?'happy':'neutral';
  p.yaw=turn(p.yaw,.78,m(6.62,7.4));break;
 }
 case 'walk':walk(.6,3.8,-1.65,1.3,1.6,-.9,.6,1.55);
  p.yaw=turn(p.yaw,.7,m(4.48,5.19));p.headTurn-=.37*pulse(4.14,4.5,4.6,5.12);break;
 case 'turn':p.yaw=turn(2.52,.65,m(1,1.85));p.headTurn=-.79*pulse(.31,.86,1.12,1.81);
  p.ear=.23*pulse(0,.26,.38,.71);p.lookY=.23*pulse(2,2.28,2.31,2.67);p.face=t<1.7?'curious':'happy';break;
 case 'shelf':walk(.55,3.9,1.48,1.21,-2.33,.8,.68,-1.57);
  p.lookY=-.19*m(4,4.66);p.tilt=.14*m(4.27,4.88);p.face='curious';break;
 case 'plan':walk(.55,3.55,-.5,1.31,.15,-2.23,.64,PI);
  p.lookY=-.49*pulse(3.55,4.12,5.07,5.7);p.yaw=turn(p.yaw,2.24,m(5.14,5.86));
  p.headTurn+=.19*sin(6*t)*pulse(5.21,5.7,6.42,7);
  p.ear=.21*pulse(4.17,4.36,4.4,4.65);p.speed=.48*pulse(5.31,5.61,6.22,6.66);p.stride=(t-5.31)*PI*2; p.face='curious';break;
 case 'guest':p.x=2.05;p.z=-2.32;p.yaw=turn(.65,2.85,m(.23,.82));p.wave=pulse(.65,.97,1.62,1.98);
  p.face=t<.37?'surprise':'happy';p.ear=.18*pulse(0,.18,.24,.4);break;
 case 'wake':p.x=-1.78;p.z=-1.66;p.nap=1-m(.53,1.52);p.stretch=pulse(1.32,2.12,2.42,3.13);
  p.tilt=-.17*p.nap;p.face=t<1.05?'sleepy':t<2.39?'neutral':'happy';
  p.lookY=.2*p.nap+.13*pulse(2.85,3.08,3.11,3.44);break;
 default:p.headTurn=.4*sin((t-3.5)*2+.24*u)*pulse(3.14,3.73,5.02,5.87);p.ear=.23*pulse(1.36,1.56,1.59,1.93);
 }
 if(take.kind==='stop'){p.face='sleepy';p.nap=1;p.headTurn=p.ear=0;}
 if(take.kind==='stop')return p;
 if(s.face!=='auto')p.face=s.face;
 if(s.gaze!=='auto'){p.headTurn=({left:-.75,right:.75,front:0,up:0,down:0})[s.gaze];p.lookY=s.gaze==='up'?-.38:s.gaze==='down'?.46:0;}
 if(B){
  if(scene==='wake'){
   p.stretch=1.24*pulse(1.51,1.98,2.36,3.02);
   p.sink=.085*pulse(1.19,1.45,1.47,1.89);
   p.tilt+=.12*p.stretch;p.ear+=.14*p.stretch;
  }
  p.tilt+=.106*sin(t*4)*pulse(.1,.5,seconds-.6,seconds);p.tail+=.135*sin(4*t);p.ear+=.097*cos(5*t);p.sink*=k;p.headTurn*=k;p.wave*=k;}
 return p;
}
