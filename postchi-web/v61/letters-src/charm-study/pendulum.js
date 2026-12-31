// Local +Y up. The case is rolled clockwise in CSS. Project gravity
// into its hinge plane. Values in model units and seconds, not SI calibration.
const {sin,cos,atan2,max,min,PI}=Math;
const clamp=(a,l,u)=>max(l,min(u,a)), h=1/120;
export const roll=13*PI/180;
// Bounds on the left half account for the asymmetrical tail on the right.
export const sizes=Array.from({length:3},()=>[.188,.28,.184]);
export const offsets=[[.044,-.389,.193],[-.132,-.223,0],[.056,-.244,-.223]];
// Fixed-size jump ring, deeper stack and a shorter relative drop for the large castings.
export function layout(size,count){
 if(size===1)return offsets;
 const k=(size-1)/2;
 const targets=count===1?[[.095,-.57,0],[0,0,0],[0,0,0]]:
 [[.121,-.806,.586],[-.069,-.567,0],[.231,-.644,-.616]];
 return offsets.map((p,i)=>p.map((n,j)=>n+(targets[i][j]-n)*k));
}
export const twist=[-.055,.052,-.093];
// Arc lengths come from the v35 centreline, not from scaling bead diameter.
export const baseline=1.1107026633;
export function chain(ratio){
 const bow=.064,width=.066;
 const path=(d,t)=>{
  const a=t<=1?t:2-t;
  return [d*a,(bow+(t<=1?width:-width))*sin(PI*a),.009*sin(t*PI)];
 };
 const table=d=>{
  let list=[],length=0,last;
  for(let i=0;i<=160;i++){
   const p=path(d,i/80);
   if(last)length+=Math.hypot(...p.map((v,k)=>v-last[k]));
   list.push({p,length});last=p;
  }
  return {list,length};
 };
 let lo=.4,hi=.9;
 for(let i=0;i<22;i++){const mid=(lo+hi)/2;if(table(mid).length<baseline*ratio)lo=mid;else hi=mid}
 const d=(lo+hi)/2,{length,list}=table(d),n=Math.round(length/.055);
 let j=1;
 const beads=Array.from({length:n},(_,i)=>{
  const s=(i+.5)*length/n;
  while(list[j].length<s)j++;
  const a=list[j-1],b=list[j],t=(s-a.length)/(b.length-a.length);
  return a.p.map((v,k)=>v+(b.p[k]-v)*t);
 });
 return {d,length,beads,base:ratio===1.25?.865:.762};
}
export const paths={1.25:chain(1.25),1.5:chain(1.5)};
const axis=()=>({q:0,v:0});
const masses=[1.12,.94,.69];
function step(o,g,drag,F,lo,hi){
 o.v+=h*(F-g*sin(o.q)-drag*o.v);o.q+=h*o.v;
 if(o.q<lo||o.q>hi){o.q=clamp(o.q,lo,hi);o.v*=-.18}
}
// Art-direction parameters in relative model units, not measured densities.
// Per finish: mass, centre-of-mass shift, radius of gyration, bearing drag.
const finishes=[
 [1,.004,.084,1],[.84,-.010,.073,1.08],[1.35,.017,.10,.94]
];
export class Rig{
 constructor(){this.mode='natural';this.loads=[];this.axes=Array.from({length:5},axis);this.rest()}
 rest(){for(const a of this.axes)a.q=a.v=0;this.lag=this.t=this.speed=this.lift=this.dx=this.dy=0;this.moving=false}
 // Read only the immutable mould and hinge transforms, never the current
 // rotation. No integration, matrix traversal or allocation on a warm draw.
 configure(pendants,size,finish){
  if(this.mounts===pendants&&this.finish===finish&&this.preset===this.mode)return;
  this.mounts=pendants;this.finish=finish;this.preset=this.mode;
  const light=this.mode==='light';
  this.loads=pendants.map(({body,hinge,slot},i)=>{
   const [mass,shift,radius,drag]=finishes[(finish+i)%3];
   const com=body.position.clone();
   com.x+=.019*size;com.y-=(.007+shift)*size;
   const drop=com.length(),effective=drop+(radius*size)**2/drop;
   com.applyQuaternion(hinge.quaternion).add(hinge.position);
   // Gravity is mass independent. The small eye's torsional preload and
   // friction do depend on weight. The nearer and farther castings also
   // see different tangential accelerations when yaw is reversed.
   const lever=com.z/effective,seat=hinge.position.y;
   return {
    gravity:(light?40:30)/effective+16/(mass*effective),
    damping:(light?5.6:3.55)*drag/Math.sqrt(mass),
    tangent:.076+.405*lever,
    lift:.14+slot*.08,arm:(.33-seat)*.58,depth:.18*lever,
    gain:light?.60:1,limit:light?.195:.28
   }
  });
 }
 push(dx,dy=0){
  this.dx+=clamp(dx,-.68,.68);this.dy+=clamp(dy,-.28,.28);this.moving=true;this.t=0
 }
 advance(seconds,count,ratio,size=1){
  if(!this.moving)return;
  this.lag+=clamp(seconds,0,.1);
  const n=Math.floor(this.lag/h+1e-8);if(!n)return;
  const vx=clamp(this.dx/(n*h),-9,9),vy=clamp(this.dy/(n*h),-4,4);
  this.dx=this.dy=0;
  const seating=layout(size,count),weight=1+.18*(size-1),{d}=paths[ratio],load=masses.slice(0,count).reduce((v,m)=>v+m,0);
  const [arm,depth,...ends]=this.axes;
  for(let j=0;j<n;j++){
   const acc=(vx-this.speed)*21,lift=(vy-this.lift)*23;
   this.speed+=acc*h;this.lift+=lift*h;
   // Damped hinge with angular end stops at the shell and lip of the loop.
   // Compliant preload holds the chain off the shoulder.
   const g=52/d/weight,drive=-.20*acc+.42*lift+.105*this.speed**2;
   const old=arm.v,oldDepth=depth.v;
   step(arm,g,5.5-.35*load,drive/weight,-.10,.175);
   step(depth,44/d/weight,5.1,-.31*acc/weight,-.33,.33);
   for(let i=0;i<count;i++){
    const load=this.loads[i];
    if(load&&this.mode!=='classic'){
     const drive=-load.tangent*acc+load.lift*lift
      -load.arm*(arm.v-old)/h-load.depth*(depth.v-oldDepth)/h;
     step(ends[i],load.gravity,load.damping,load.gain*drive/weight,-load.limit,load.limit);
     continue;
    }
    const m=masses[i];
    step(ends[i],39/(-seating[i][1]),5.9/m,
     (-.205*acc-.48*(arm.v-old)/h+.065*lift)/(m*weight),-.34,.34);
   }
   this.t+=h;
  }
  this.lag-=n*h;
  if(this.t>3.25||(this.t>.27&&this.axes.every(o=>Math.abs(o.q)<.002&&Math.abs(o.v)<.02)))this.rest();
 }
 pose(yaw,ratio,count,size=1){
  const [arm,depth,...ends]=this.axes,{base,d}=paths[ratio];
  const gravity=atan2(sin(roll)*cos(yaw),cos(roll));
  const pitch=-atan2(sin(roll)*sin(yaw),cos(roll));
  const angles=ends.map((o,i)=>gravity+o.q);
  let a=base+.037+.115*(gravity-roll)+arm.q,b=depth.q;
  if(size>1&&count){
   const slots=layout(size,count);
   // A loaded chain settles against the shoulder. Each independent drop
   // has a contact stop at the case's outer silhouette.
   a=clamp(a+.022*(size-1),.72,1.01);
   const x=.58+d*sin(a)*cos(b),y=1.197-d*cos(a)-.036;
   let gap=2;
   for(let i=0;i<count;i++){
    const [u,v]=slots[i];
    // Circumradius of the left cheek, measured from the official face centre.
    const radius=.09*size+.022;
    const margin=q=>x+u*cos(q)-v*sin(q)-radius-1.023;
    let q=angles[i];
    for(let n=0;n<6&&margin(q)<0;n++)q+=min(.20,-margin(q)/(-v*.77));
    angles[i]=q;gap=min(gap,margin(q));
   }
   return {a,b,angles,pitch,gap,x,y};
  }
  // Project the moving suspension outward against a conservative egg profile.
  // Keep each charm's innermost rotated corner outside even at the back.
  // Reserve canvas clearance for the outer sample on strong reversals.
  if(count&&ratio===1.5)a=min(a,.799+.23*(1-cos(yaw)));
  const contact=(v)=>Math.sqrt(max(0,1-(v/1.177)**2))*(1-.148*v/1.177);
  function clearance(){
   let gap=10;
   const x=.58+d*sin(a)*cos(b),y=1.197-d*cos(a)-.036;
   gap=min(gap,x-.061-contact(max(0,y-.064)));
   for(let i=0;i<count;i++){
    const [u,v]=offsets[i],[w,l]=sizes[i],q=angles[i]+twist[i];
    const left=u*cos(angles[i])-v*sin(angles[i])-Math.abs(cos(q))*w/2-Math.abs(sin(q))*l/2;
    const low=y+u*sin(angles[i])+v*cos(angles[i])-Math.abs(sin(q))*w/2-Math.abs(cos(q))*l/2-.018;
    gap=min(gap,x+left-contact(max(0,low))-.015);
   }
   return gap;
  }
  for(let i=0;i<5;i++){const gap=clearance();if(gap>=-.024)break;a+=min(.125,(-gap-.024)/(.75*d))}
  return {a,b,angles,pitch,gap:clearance()+.024,x:.58+d*sin(a)*cos(b),y:1.197-d*cos(a)-.036};
 }
}
