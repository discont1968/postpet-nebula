import css from '../room-compare/probe.css';
import {createLife,situation} from '../../behavior.js';
export {makeRoom} from '../../room.js';
const ease=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x));
const smooth=(t,a,b)=>ease((t-a)/(b-a));
export function cue(sim,ctx,t){
 const m=sim.sample(0,t,-.69813,99,false,ctx);
 const step=(t,a,b)=>{
  const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
  return [u<.15?u*u/.255:u>.85?1-(1-u)**2/.255:(u-.075)/.85,Math.min(1,u/.15,(1-u)/.15)]
 };
 const [go,v]=step(t,3.45,6.60),[back,w]=step(t,9.30,12.45);
 const k=go-back,heading=.59+(.5*Math.PI-.59)*smooth(t,3,3.7)+(.52-.5*Math.PI)*smooth(t,6.30,7.14)+(-Math.PI*.5-.52)*smooth(t,8.47,9.46)+(.59+Math.PI*.5)*smooth(t,12.18,12.97);
 return {...m,x:.54+3.39*k,z:1.26-.16*k-.48*Math.sin(Math.PI*k)**2,action:v+w>.01?'walk':'hello',speed:v+w,stride:Math.PI*9*(go+back),yaw:heading,headTurn:0,face:t>7.1&&t<8.1?'happy':'neutral',prop:'none',say:'',rest:t};
}

export function mount(viewer,reduced,paint,go){
 const style=document.createElement('style');
 style.textContent=css+'body.product main .room-probe[data-expand] button{padding-inline:2.05cqw;min-width:14cqw}body.product main .room-probe[data-expand] button:nth-child(3){margin-left:1cqw}';
 document.head.append(style);
 const bar=document.createElement('div');bar.className='room-probe';bar.dataset.expand='';
 bar.setAttribute('role','group');bar.setAttribute('aria-label','床の比較・2体の試作');
 const sim=createLife(()=>.43),ctx=situation(Date.parse('2026-12-30T03:37:00Z'));
 let fixed=false,wide=false,busy=false,position=null,prev=null,walk=null;
 const buttons=['A 全景','B 8→12','部屋へ','歩く'].map((name,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.expandKey=i;
  b.onclick=e=>{
   e.stopPropagation();
   if(i<2)fixed=i===0;
   if(i===2)go();
   if(i===3&&walk==null&&wide&&!busy&&!reduced)walk=3;
   sync(bar.hidden,wide,busy);paint()
  };
  bar.append(b);return b
 });
 function sync(hidden,open,transition){
  if(hidden!==bar.hidden)bar.hidden=hidden;
  wide=open;busy=transition;
  const status=[fixed,!fixed,open?'端末へ':'部屋へ',reduced?'低動作':walk==null?'歩く':'歩行中',!wide||busy||reduced||walk!=null];
  const key=status.join('/');
  if(bar.dataset.state===key)return;
  bar.dataset.state=key;
  buttons.slice(0,2).forEach((b,i)=>b.setAttribute('aria-pressed',String(status[i])));
  buttons[2].textContent=status[2];buttons[3].textContent=status[3];buttons[3].disabled=status[4];
  buttons[3].title=reduced?'動きを減らす設定では静止比較のみ':'部屋で1往復します';
 }
 viewer.after(bar);sync(false,false,false);
 return {sync,draw(render,now,inside,z,width){
  const dt=prev==null?0:Math.min(.09,Math.max(0,(now-prev)/1000));prev=now;
  // Reserve the entire turn, tail and settling time before moving.
  const target=fixed||inside||walk!=null?1:z;
  if(position==null||reduced)position=target;
  else position+=Math.sign(target-position)*Math.min(Math.abs(target-position),dt/0.68);
  if(walk!=null&&position===1){walk+=dt;if(walk>=13.36)walk=null}
  const t=walk??0,life=cue(sim,ctx,t),reveal=ease(position);
  bar.dataset.floor=reveal.toFixed(4);bar.dataset.walk=t.toFixed(3);
  const points=render(t,0,-1,width,false,99,{demo:true,life,reveal});
  return [points[0]]
 }}
}

// H09: one clock and one 12x12 world. Only projection changes on zoom.
import {CatmullRomCurve3,Vector3} from 'three';
const TAU=Math.PI*2;
export function promenade(){
 const path=new CatmullRomCurve3([[.30,.84],[.36,3.5],[1.62,4.62],[4.05,4.52],[4.65,2.33],[4.51,-1.48],[3.21,-.92],[1.37,.03]].map(([x,z])=>new Vector3(x,0,z)),true);
 path.arcLengthDivisions=1024;
 return t=>[0,.259,.496,.74].map((phase,i)=>{
  const u=(phase+t/16+.005*Math.sin(TAU*t/8+i))%1;
  const {x,z}=path.getPointAt(u),d=path.getTangentAt(u);
  return {x,z,yaw:Math.atan2(d.x,d.z),stride:TAU*15*u+i,speed:.87}
 })
}
export function mountWalk(viewer,reduced){
 const clock=promenade();
 const sim=createLife(()=>.43),ctx=situation(Date.parse('2026-12-30T03:37:00Z'));
 let start=performance.now(),pause=document.hidden?start:null,previous=null,zoom=0;
 document.addEventListener('visibilitychange',()=>{
   const now=performance.now();
   if(document.hidden)pause=now;
   else if(pause!=null){start+=now-pause;pause=null;previous=null}
 });
 return {sync(){},draw(render,now,inside,z,width,hand){
  const t=reduced?0:Math.max(0,((pause??now)-start)*.001);
  const group=clock(t),target=inside||hand?1:z;
  const delta=previous==null?0:Math.max(0,(now-previous)*.001);previous=now;
  if(reduced||delta>1)zoom=target;
  else zoom+=Math.sign(target-zoom)*Math.min(Math.abs(target-zoom),delta/.6);
  const reveal=ease(zoom);
  const life={...sim.sample(0,t,-.69813,99,false,ctx),...group[0],action:'walk',headTurn:0,face:'neutral',prop:'none',say:'',rest:t};
  return render(t,0,-1,width,false,99,{life,reveal,group})
 }}
}
