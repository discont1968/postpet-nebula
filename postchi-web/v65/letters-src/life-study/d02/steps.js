const PI=Math.PI,d=(x,z)=>Math.atan2(x,z),mix=(a,b,k)=>a+(b-a)*k;
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
const turn=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
const angle=(a,b)=>d(b[0]-a[0],b[1]-a[1]);
const world=x=>(x-6)*.75;
const pace=(u,h=.22)=>(u<h?u*u/(2*h):u>1-h?1-h-(1-u)**2/(2*h):u-h/2)/(1-h);
export function gait(rows,t,places,surface){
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
  const plant=m=>{const {x,z,yaw}=at(m);const u=x+sign*.22248*Math.cos(yaw),v=z-sign*.22248*Math.sin(yaw);return {x:u,z:v,y:surface(u,v,yaw),yaw}};
  const swing=index%2===j,m=plant(index-(+swing)),v=plant(index+(+swing));
  return {planted:!run||!swing,x:mix(m.x,v.x,u),z:mix(m.z,v.z,u),y:mix(m.y,v.y,u)+(swing?(pivot?.069:.101)*Math.sin(PI*u)**2:0),yaw:turn(m.yaw,v.yaw,u)}
 });
 const speed=run?Math.min(1,phase,n+1-phase)*(pivot?.55:1):0;
 const sway=Math.sin(phase*PI)*speed;
 return {...body,feet,sway:.029*sway,lift:.026*sway*sway,stride:phase*PI,speed,station:run?to:key,run}
}
