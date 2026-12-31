import * as T from 'three';
import {courier} from '../../../courier.js';
import {apply} from './rig.js';import {frame,center,seat,chairs,table,W,floor,floorY,top} from './score.js';
import assert from 'node:assert/strict';
function group(parent,x=0,y=0,z=0){const g=new T.Group;g.position.set(x,y,z);parent.add(g);return g}
const actors=new T.Group(),shape=(k,f)=>f();
function obj(p,geometry,col,x,y,z,gloss,mode){const g=group(p,x,y,z);g.form={geometry,col,mode};return g}
const shadow=(p,x,z)=>obj(p,null,0,x,0,z,0,3);
const actor=()=>courier({actors,group,obj,shape,shadow,box:group,view:new T.Matrix4(),rot:new T.Matrix4()});
const A=actor(),B=actor(),paper=group(actors);

const cast=[A,B,actor(),actor()],probe=new T.Vector3();
const unused=[[.78,1.55,1.21,2.91],[3.04,.89,2.85,1.4],[1.35,10.54,2.55,2.55],[11.25,11.25,1.12,1.12],[1.55,4.58,1.48,2.86],[1.55,7.61,2.76,2.76]];
const margins={},note=(type,gap,t,role)=>{
 if(!margins[type]||gap<margins[type].gap)margins[type]={gap,t,role}
};
const hz=+(process.env.HZ||48);
const boxes=process.env.H04?JSON.parse((await import('node:fs')).readFileSync(process.env.H04)).checks.obstacles.filter(x=>x[4]!=='ドア'):floor;
let double=0,serial=0;
let arm=0,feet=0,hand=0,all=0;
const count=Number(process.argv[2]||4), [start,end]=[0,30],mode=process.argv[3]||'cards';
let hipError=0,hipMin=100,hipSpill=-1e3,footPenetration=0,footFloat=0,hipN=0,elbow=99,tip=99,cardClear=99;
const tc=W(center[0]),tz=W(center[1]),dist=(x,z)=>Math.hypot(x-tc,z-tz);

let footMesh=0,bodyRadius=0,planted=0,slip=0,delta=0,spin=0,prev;
for(let i=0;i<=Math.round((end-start)*hz);i++){
 const t=start+i/hz,s=frame(t,count,mode),poses=s.poses,r=apply(s,cast);
 actors.updateMatrixWorld(true);
 for(const [j,p] of poses.entries())if(p.visible){
  const actor=cast[j],seatX=W(chairs[j].x),seatZ=W(chairs[j].z),root=actor.joints.hips;
  const mat=(x,z)=>top(x-seatX,z-seatZ);
  const distMat=(x,z)=>Math.hypot(x-seatX,z-seatZ);
  let hip=100,hipXZ;
  for(const m of root.children)if(m.form?.geometry){
   const g=m.form.geometry.attributes.position;
   for(let h=0;h<g.count;h++){
    probe.fromBufferAttribute(g,h).applyMatrix4(m.matrixWorld);
    if(probe.y<hip){hip=probe.y;hipXZ=distMat(probe.x,probe.z)}
    hipMin=Math.min(hipMin,probe.y-mat(probe.x,probe.z))
   }
  }
  if(p.sit===1){
   hipN++;hipError=Math.max(hipError,Math.abs(hip-seat.height));hipSpill=Math.max(hipSpill,hipXZ-seat.radius)
  }
  let drawn=0;
  actor.joints.shoulderR.traverseVisible(o=>{
   const g=o.form?.geometry?.attributes.position;if(!g)return;
   const x=tc+s.card.x,z=tz+s.card.z,{cos,sin}=Math,C=cos(s.card.yaw),S=sin(s.card.yaw);
   for(let h=0;h<g.count;h++){
    probe.fromBufferAttribute(g,h).applyMatrix4(o.matrixWorld);
    let u=(probe.x-x)*C-(probe.z-z)*S,v=(probe.z-z)*C+(probe.x-x)*S;
    const delta=Math.hypot(Math.max(0,Math.abs(u)-.148),Math.max(0,Math.abs(v)-.21),Math.max(0,Math.abs(probe.y-table.height-.009)-.009));
    if(s.card.visible){cardClear=Math.min(cardClear,delta);if(s.who===j)tip=Math.min(tip,delta)}
    elbow=Math.min(elbow,Math.max(dist(probe.x,probe.z)-table.radius,probe.y-table.height));
   }
  });

  let nearest=100;const [left,right]=[actor.joints.footL,actor.joints.footR];
  for(const [k,obj] of [left,right].entries()){
   let y=Infinity,gap=Infinity;
   obj.traverseVisible(m=>{
    const pos=m.form?.geometry?.attributes.position;if(!pos)return;
    for(let v=0;v<pos.count;v++){
     probe.fromBufferAttribute(pos,v).applyMatrix4(m.matrixWorld);
     y=Math.min(y,probe.y);gap=Math.min(gap,probe.y-mat(probe.x,probe.z))
    }
   })
   if(p.feet[k].planted)footFloat=Math.max(footFloat,gap);footPenetration=Math.max(footPenetration,-gap);
   nearest=Math.min(nearest,gap);
   footMesh=Math.max(footMesh,Math.abs(y-p.feet[k].y));
  }
  const tail=actor.joints.tail;
  tail.visible=false;
  actor.scene.traverseVisible(o=>{
   const g=o.form?.geometry;if(!g||o.form?.mode===3)return;
   if(!g.unique){
    const points=new Set(),v=g.attributes.position;
    for(let h=0;h<v.count;h++)points.add([v.getX(h),v.getY(h),v.getZ(h)].join(','));
    g.unique=new T.Float32BufferAttribute([...points].flatMap(x=>x.split(',').map(Number)),3)
   }
   const pos=g.unique;
   for(let h=0;h<pos.count;h++){
    probe.fromBufferAttribute(pos,h).applyMatrix4(o.matrixWorld);
    if(probe.y<.46)note('table',dist(probe.x,probe.z)-table.radius,t,j);
    const dx=probe.x-p.x,dz=probe.z-p.z;
    bodyRadius=Math.max(bodyRadius,Math.sqrt(dx*dx+dz*dz)/.75)
   }
  });
  tail.visible=true;
  const a=prev?.[j];footFloat=Math.max(footFloat,nearest);
  if(!a?.visible)continue;
  delta=Math.max(delta,Math.hypot(p.x-a.x,p.z-a.z)/.75);
  const rot=p.yaw-a.yaw;spin=Math.max(spin,Math.abs(Math.atan2(Math.sin(rot),Math.cos(rot))));
  for(const [k,f] of p.feet.entries()){
   const b=a.feet[k];
   if(f.planted&&b.planted){planted++;slip=Math.max(slip,Math.hypot(f.x-b.x,f.z-b.z))}
  }
 }
 prev=poses;
 feet=Math.max(feet,r.sole);
 const pts=poses.map((p,j)=>[6+p.x/.75,6+p.z/.75]);
 const lane=pts.filter(([x,z],j)=>poses[j].visible&&z<2.3);
 assert(lane.length<=1,'door conflict');if(lane.length)serial++;
 const tails=[];
 if(poses.filter(p=>p.visible).length===count)all++;
 for(const [j,p] of poses.entries()){
  if(!p.visible)continue;
  const [x,z]=pts[j];
  for(const [k,q] of poses.entries())if(q.visible&&k!==j)note('pair',Math.hypot(x-pts[k][0],z-pts[k][1])-2.78,t,[j,k]);
  note('room',Math.min(x,12-x,12-z,(x>=8.99&&x<=10.01)?Infinity:z)-1.39,t,j);
  for(const [u,v,w,h] of boxes)note('body',Math.hypot(Math.max(0,Math.abs(x-u)-w/2),Math.max(0,Math.abs(z-v)-h/2))-1.39,t,[j,u,v]);
  const min=[Infinity,Infinity,Infinity],max=min.map(x=>-x);
  cast[j].joints.tail.traverse(o=>{
   const geo=o.form?.geometry;if(!geo)return;
   if(!geo.unique){const points=new Set();const a=geo.attributes.position;for(let i=0;i<a.count;i++)points.add([a.getX(i),a.getY(i),a.getZ(i)].join(','));geo.unique=new T.Float32BufferAttribute([...points].flatMap(x=>x.split(',').map(Number)),3)}
   const pos=geo.unique;
   for(let n=0;n<pos.count;n++){
    probe.fromBufferAttribute(pos,n).applyMatrix4(o.matrixWorld);
    const x=probe.x/.75+6,z=probe.z/.75+6;
    const v=[x,probe.y/.75,z];for(let a=0;a<3;a++){min[a]=Math.min(min[a],v[a]);max[a]=Math.max(max[a],v[a])}
    note('tailTable',Math.max((dist(probe.x,probe.z)-table.radius)/.75,(probe.y-table.height)/.75),t,j);
    note('ownHead',Math.hypot(x-pts[j][0],z-pts[j][1],v[1]-1.88+p.sink/.75)-1.13,t,j);
    note('tailY',(probe.y-seat.height)/.75,t,j);
    note('tailWall',Math.min(x,12-x,12-z,Math.max(1.90-Math.abs(x-9.5),z)),t,j);
    for(const [u,v,w,h] of boxes)note('tailFurniture',Math.max(Math.abs(x-u)-w/2,Math.abs(z-v)-h/2),t,[j,u,v]);
    for(let k=0;k<4;k++)if(poses[k].visible&&k!==j)note('tailOther',Math.hypot(x-pts[k][0],z-pts[k][1])-1.39,t,[j,k]);
   }
  });
  for(const q of tails)note("tailPair",Math.hypot(...min.map((v,i)=>Math.max(0,v-q.max[i],q.min[i]-max[i]))),t,[j,q.j]);
  tails.push({min,max,j});
 }
}
console.log(JSON.stringify({mode,hipError,hipMin,hipN,hipSpill,footFloat,footPenetration,tip,cardClear,elbow,footMesh,bodyRadius,hz,count,serial,margins,feet,planted,slip,delta,spin,all}));
assert(hipError<1e-6&&hipMin>-.00001&&hipN>0&&hipSpill<0&&footFloat<1e-6&&footPenetration<1e-6&&footMesh<.00001&&bodyRadius<1.39&&all>hz*7&&feet<1e-10&&slip<.0001&&delta*hz<7&&spin*hz<6);
for(const [key,v] of Object.entries(margins))assert(v.gap>0,key);
