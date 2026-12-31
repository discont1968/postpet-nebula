import {sample} from '../f02/motion.js';
import {gait} from './steps.js';
import {fixture,studio} from './joint.mts';
export const floor=[[.78,1.55,1.21,2.91],[3.04,.89,2.85,1.4],[1.35,10.54,2.55,2.55],[11.25,11.25,1.12,1.12],[1.55,4.58,1.48,2.86],[1.55,7.61,2.76,2.76]];
export const center=[7.03,6.18],radius=2.23,table={radius:.931,height:.446,topRadius:.862},seat={radius:.693,height:.018},floorY=.0005;
const {sin,cos,PI,atan2,hypot}=Math;
export const W=x=>(x-6)*.75;
export const chairs=[PI/2,-PI/2,0,PI].map((yaw,i)=>({id:'seat-'+i,x:center[0]-radius*sin(yaw),z:center[1]-radius*cos(yaw),yaw}));
const starts=[[4.78,9.52],[9.50,2.72],[4.66,3.52],[9.08,9.47]];
export const places={},routes=chairs.map(({x,z,yaw},i)=>{
 const [a,b]=starts[i],f=atan2(x-a,z-b),r=i*.32;
 const u='from'+i,v='seat'+i;
 places[u]=[a,b];places[v]=[x,z];
 const returnStart=26+i*.08;const dest="to"+i;places[dest]=starts[[2,3,1,0][i]];const end=atan2(places[dest][0]-x,places[dest][1]-z);
 return [[0,u,f+.3],[1.67+r,u,f],[2.2+i*.11,u,f],[5.85+i*.11,v,f],[7.16+r,v,yaw],[returnStart,v,yaw],[returnStart+1,v,end],[29.98-i*.02,dest,end]];
});
const clamp=x=>Math.max(0,Math.min(x,1)),sm=x=>clamp(x)**2*(3-2*clamp(x)),ramp=(v,a,b)=>sm((v-a)/(b-a)),pulse=(v,a,b,c,d)=>ramp(v,a,b)*(1-ramp(v,c,d));
export const seatAt=(t,i)=>pulse(t,9.18+i*.31,10.61+i*.31,24.10+(3-i)*.17,25.38+(3-i)*.17);
const alone=(n,k,t)=>{
 const c=studio(),f=fixture(k,n);c.tick(f);return c.tick({...f,now:Math.min(29999,Math.round(t*1e3))})
};
// Exact bottom two rings of the 03 sole are the only vertices below the felt lip.
const sole=[[0,0,43*.00206]];
for(let h=0;h<12;h++){
 const a=h*PI/6,round=x=>Math.sign(x)*Math.abs(x)**.91;
 sole.push([Math.fround(47*round(sin(a)))*.00206,6*.00206,Math.fround(62+89*round(cos(a)))*.00206])
}
export function top(x,z){
 const da=PI/12,phi=(atan2(x,z)+PI*2)%da-da/2;
 return hypot(x,z)*cos(phi)<=seat.radius*cos(da/2)?seat.height:floorY
}
function support(cx,cz,x,z,yaw){
 const s=sin(yaw),c=cos(yaw);
 let y=floorY;
 for(const [u,h,v] of sole)y=Math.max(y,top(x-cx+c*u+s*v,z-cz+c*v-s*u)-h);
 return y
}
export function frame(t,count=4,mode='talk',cue=null){
 t=Math.max(0,Math.min(t,30));
 const cards=mode==='cards',inTurn=t>=12&&t<24,turn=Math.floor((t-12)/3),beat=t-12-3*turn;
 cue??=alone(count,mode,t);
 const who=inTurn?turn%count:-1,peers=cue.members;
 const poses=routes.map((route,i)=>{
  if(i>=count)return {visible:false,x:0,z:0};
  const clock=t+[.33,2.52,1.24,3.72][i],base=sample({scene:'idle',seconds:6,commands:[]},{seed:283+i,phase:0},clock%6);
  const chair=chairs[i],cx=W(chair.x),cz=W(chair.z);
  const surface=(x,z,yaw)=>support(cx,cz,x,z,yaw);
  const stride=gait(route,t,places,surface),sit=seatAt(t,i);
  const p={...base,...stride,clock,visible:true,rest:clock,sit,pitch:.19,tilt:0,ear:0,headTurn:0,sink:0,lean:0,blink:clock%3.72<.113,face:'neutral',friend:0,reach:0};
  const delay=.21*i;
  const k=pulse(t,7.7+delay,8.29+delay,26.0,26.5),stance=pulse(t,8.8+i*.31,10.06+i*.31,24.65+(3-i)*.17,25.50+(3-i)*.17);
  // Set the feet out separately; they remain still throughout each speaking turn.
  for(const [j,f] of p.feet.entries()){
   const b=9.03+i*.31+j*.50,e=24.44+(3-i)*.17+(1-j)*.50;
   const u=pulse(t,b,b+.5,e,e+.50),side=(j*2-1)*.052*u;
   f.x+=sin(p.yaw)*.221*u+cos(p.yaw)*side;f.z+=cos(p.yaw)*.221*u-sin(p.yaw)*side;
   f.planted=f.planted&&(u===0||u===1);f.y+=.071*sin(PI*u)**2;f.yaw+=(j*2-1)*u*.09;
  }
  for(const f of p.feet)f.y=Math.max(f.y,surface(f.x,f.z,f.yaw));
  const inSeat=1-ramp(hypot(p.x-cx,p.z-cz),.42,.88);
  p.lift+=floorY+(seat.height-floorY)*inSeat;
  p.lean=-.033*sit;
  p.pitch+=.194*stance;p.ear=.11*stance;
  const at=(j,when)=>{
   const other=chairs[j];
   return atan2(sin(atan2(other.x-chair.x,other.z-chair.z)-p.yaw),cos(atan2(other.x-chair.x,other.z-chair.z)-p.yaw))
  };
  const reaction=pulse(beat,.18,.57,2.19,2.88),active=who===i;
  if(inTurn){
   const peer=peers[i]?.peer,look=peer?'ABCD'.indexOf(peer):-1;
   const late=active?0:.08+((i+turn)%count)*.078;
   const gaze=pulse(beat,.04+late,.57+late,2.22+late,2.94);
   const answer=peers[who]?.peer===peers[i]?.id;
   if(cards){
    p.pitch+=.37*gaze;
    p.headTurn=(active?-.19:.36*at(who))*reaction;
    p.reach=active?pulse(beat,.24,1.22,1.8,2.51):0;
    p.ear+=.15*gaze;
    if(!active)p.tilt=.09*(i%2?1:-1)*gaze
   }else{
    p.headTurn=look>=0?at(look)*gaze:0;
    p.pitch-=.076*gaze;
    const nod=pulse(beat,1.38+late,1.67+late,1.74+late,2.16+late);
    const mouth=active&&((beat>.53&&beat<.95)||(beat>1.11&&beat<1.71));
    p.face=mouth?'talk':answer&&beat>1.8&&beat<2.17?'happy':'neutral';
    p.pitch+=active?.084*reaction*sin(beat*5.1):answer?.205*nod:.06*nod;
    p.friend=active?.45*pulse(beat,.18,.80,1.35,2.24):0;
    p.tilt=(i%2?1:-1)*gaze*(active?.15:.085);
    p.ear+=.18*pulse(beat,late,.26+late,.49+late,1.11+late)
   }
  }
  p.pitch+=.124*sin(sit*PI);
  p.headTurn-=k*.11*sin(clock*1.278);
  p.lift+=.029*sin(PI*sit);
  return p;
 });
 // One blank card slides on the top. No attachment to a paw, no deal or scoring.
 const card={x:0,z:0,yaw:.18,visible:cards};
 if(cards&&inTurn){
  const a=chairs[who],dist=.58*pulse(beat,.03,.89,1.21,1.80);
  card.x=-sin(a.yaw)*dist;card.z=-cos(a.yaw)*dist;
  card.yaw+=pulse(beat,.07,1.01,1.35,2.2)*(.16+a.yaw*.45)
 }
 const caption=t<2?'卓に気づく':t<7.98?'それぞれの席へ':t<9?'向きを揃える':t<12?'腰を下ろす':t<24?(cards?'札を見送る':'声をかけるしぐさ'):t<26?'立ち上がる':t<29.95?'それぞれの場所へ':'試写が終了';
 return {t,count,poses,card,mode,who,beat,caption}
}
