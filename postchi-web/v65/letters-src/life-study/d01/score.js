// H03 tile coordinates. The lead visitor and host claim adjacent viewpoints,
// never the furniture itself. A walk and its landing form one reservation.
import {sample} from '../f02/motion.js';
export const places={
 door:[9.50,-1.50],pane:[9.5,3.78],pause:[8.12,3.36],near:[5.76,3.27],middle:[8.6,4.86],
 home:[5.21,6.53],far:[5.01,6.32],palm:[5.87,9.65],orb:[9.05,8.45],
 pass:[9.50,8.70],turn:[9.5,5.03],stop:[9.40,6.12],sidestep:[5.89,4.36]
};
export const targets={star:[1.02,2.27],glass:[4.32,.13],palm:[1.55,7.61],tent:[1.35,10.54],door:[9.5,0]};
const PI=Math.PI,d=(x,z)=>Math.atan2(x,z),mix=(a,b,k)=>a+(b-a)*k;
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
const angle=(a,b)=>d(b[0]-a[0],b[1]-a[1]);
const world=x=>(x-6)*.75;
export const dates={2:[9,34.8],4:[0,39.4]};
export const events=[
 [0,'小さなテントを見に'],[5.2,'入り口を譲る'],[9,'桃色の子が遊びに来る'],[11.9,'窓の星に気づく'],[13.48,'棚の星を見つける'],[16.6,'いっしょに、同じ星を'],[17.92,'桃色の子が相手を見る'],[19.24,'少し遅れて、うなずく'],[20.9,'もう一度、星を見る'],[22,'別の場所へ'],[24.4,'ふと、目が合う'],[26.3,'別れの目配せ'],[29.1,'一人ずつ、出口へ'],[34,'最後にもう一度、振り返る']
];
// Each row is a landing. Turns have their own foot plants. No time warp on resume.
const scripts=[
 [[9,'door',0],[11.87,'pane',-.66],[12.58,'pane',-1.35],[13.37,'pane',-1.35],[14.55,'pause',-1.74],[16.42,'near',-1.73],[17.9,'near',-1.73],[18.85,'near',-.69],[20.37,'near',-.69],[21.22,'near',-1.73],[21.84,'near',-1.73],[23.04,'near',.97],[24.72,'middle',.58],[25.42,'middle',-.53],[25.53,'middle',-.53],[26.71,'middle',2.52],[27.43,'pane',PI],[29.08,'door',PI]],
 [[0,'home',1.92],[10.15,'home',1.92],[11.32,'home',2.11],[13.31,'home',2.11],[14.43,'home',3.66],[15.39,'far',4.07],[18.45,'far',4.07],[19.28,'far',2.80],[20.21,'far',2.80],[21.1,'far',4.07],[22.28,'far',4.07],[23.58,'far',2.09],[24.6,'home',1.82],[26.42,'home',1.82],[27.53,'home',2.13],[29.09,'home',2.13],[30.22,'home',2.88],[31.78,'sidestep',2.34],[33.46,'sidestep',.06],[35.26,'sidestep',.06],[36.5,'sidestep',1.81],[37.42,'sidestep',2.16],[38.51,'home',2.07]],
 [[.15,'door',0],[3.6,'pass',-.36],[5.39,'palm',-1.4],[10.11,'palm',-1.4],[11.57,'palm',-2.64],[24.22,'palm',-2.64],[25.69,'palm',-1.65],[33.72,'palm',-1.65],[35.1,'palm',1.40],[36.44,'pass',2.46],[39.38,'door',PI]],
 [[5.51,'door',0],[8.23,'stop',-.03],[9.50,'orb',-.32],[10.75,'orb',-2.22],[23.04,'orb',-2.22],[24.31,'orb',-1.68],[28.90,'orb',-1.68],[29.96,'orb',-3.1],[33.56,'door',PI]]
];
const pairOnly=[scripts[0].filter(([t])=>t<25.53).concat([[25.8,'middle',.20],[27.61,'orb',.11],[28.83,'orb',-1.34],[29.83,'orb',-1.34],[31.15,'orb',-3.12],[34.78,'door',-Math.PI]]),scripts[1].filter(([t])=>t<26.42).concat([[26.93,'home',1.04],[29.5,'home',1.04],[32.24,'home',2.12]]),...scripts.slice(2)];
const pace=(u,h=.22)=>(u<h?u*u/(2*h):u>1-h?1-h-(1-u)**2/(2*h):u-h/2)/(1-h);
function gait(rows,t){
 const i=rows.findLastIndex(([at])=>t>=at),[a,key,A]=rows[Math.max(0,i)],[b,to,B]=rows[i+1]||[a,key,A];
 const from=places[key],end=places[to],L=Math.hypot(end[0]-from[0],end[1]-from[1]),arc=Math.abs(turn(A,B,1)-A);
 const n=Math.ceil(Math.max(L/.48,arc/.62)),run=n>0&&t>=a&&t<b;
 const phase=run?pace(clamp((t-a)/(b-a)))*(n+1):0;
 function at(step){
  const k=n?clamp(step/n):0;
  return {x:world(mix(from[0],end[0],k)),z:world(mix(from[1],end[1],k)),yaw:turn(A,B,k)}
 }
 const body=at(phase),index=Math.floor(phase),u=smooth(phase-index),pivot=L===0;
 const feet=[-1,1].map((sign,j)=>{
  const plant=m=>{const {x,z,yaw}=at(m);return {x:x+sign*.22248*Math.cos(yaw),z:z-sign*.22248*Math.sin(yaw),yaw}};
  const swing=index%2===j,m=plant(index-(+swing)),v=plant(index+(+swing));
  return {x:mix(m.x,v.x,u),z:mix(m.z,v.z,u),y:swing?(pivot?.059:.096)*Math.sin(PI*u)**2:0,yaw:turn(m.yaw,v.yaw,u)}
 });
 const speed=run?Math.min(1,phase,n+1-phase)*(pivot?.55:1):0;
 const sway=Math.sin(phase*PI)*speed;
 return {...body,feet,sway:.029*sway,lift:.026*sway*sway,stride:phase*PI,speed,station:run?to:key,run}
}
export function frame(t,count=4,natural=true){
 const ramp=(a,b)=>smooth((t-a)/(b-a)),pulse=(a,b,c,d)=>ramp(a,b)*(1-ramp(c,d));
 const poses=(count===2?pairOnly:scripts).map((rows,i)=>{
  const clock=t+[.32,1.6,3.7,.95][i];
  const base=sample({scene:'idle',seconds:6,commands:[]},{seed:315+i,phase:0},clock%6);
  const p={...base,...gait(rows,t),clock,rest:clock,pitch:.18,tilt:0,ear:0,tail:0,headTurn:0,sink:0,lean:0,face:'neutral',blink:clock%3.63<.115};
  p.visible=i<count&&(i===1||(t>=rows[0][0]&&t<rows.at(-1)[0]));
  return p
 });
 for(const [i,p] of poses.entries()){
  p.pitch=.185;p.headTurn=.045*Math.sin(p.clock*1.43);
  if(!natural)continue;
  const gaze=(target,k,h=.30)=>{
   const toward=angle([p.x/.75+6,p.z/.75+6],target);
   const look=turn(p.yaw,toward,1)-p.yaw;
   p.headTurn=mix(p.headTurn,Math.max(-.85,Math.min(.85,look))-.11*Math.sin(p.clock*1.8*.71),k);
   p.pitch=mix(p.pitch,h,k)
  };
  const friend=poses[i===0?1:0],buddy=[friend.x/.75+6,friend.z/.75+6];
  if(i<2){
   if(!i)gaze(targets.glass,pulse(11.4,12.12,13.02,13.88),-.01);
   else gaze(buddy,pulse(9.13,9.84,13.01,14.09));
   const start=i?14.13:13.27;
   gaze(targets.star,pulse(start,start+.74,21.7,22.61),.095);
   const both=i?pulse(18.31,18.93,20.02,20.93):pulse(17.7,18.36,20.16,21);
   gaze(buddy,both);
   const beat=(i?19.27:18.34),talk=pulse(beat-.16,beat,beat+.44,beat+.68);
   p.ear=.25*pulse(start-.24,start,start+.04,start+.43)+.19*both;
   p.pitch+=.21*pulse(beat,beat+.19,beat+.23,beat+.48);
   p.tilt=(i?-.15:.13)*both;
   p.friend=.19*talk;
   if(talk>.18)p.face='talk';
   if(i===0&&t>19.57&&t<19.97)p.face='happy';
   gaze(buddy,pulse(23.76,24.66,25.63,26.51));
   if(count===2&&i===0)gaze(targets.palm,pulse(27.9,28.9,29.93,30.69));
   if(i===1)gaze(buddy,pulse(26,26.41,28.9,29.3));
   p.friend+=.45*pulse(25.01+i*.27,25.29+i*.27,25.48+i*.27,25.91+i*.27);
  }else if(i===2){
   gaze(targets.tent,pulse(4.27,5.08,9.84,10.92)+pulse(25.22,26.39,33.23,34.02),.53);
   gaze(targets.palm,pulse(11.5,12.26,17.2,18.66),.07);
  }else{
   gaze(targets.star,pulse(10.06,10.98,19.16,20.67),.19);
   gaze(buddy,pulse(23.23,24.25,27.88,28.79));
  }
 }
 return {t,poses,count,beat:count===2&&t>=25.85?(t<29.88?'空いていた場所へ':'もう一度振り返る'):events.findLast(([v])=>v<=t)?.[1]}
}
