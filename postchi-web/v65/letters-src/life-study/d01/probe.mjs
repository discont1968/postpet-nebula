import * as T from 'three';
import {courier} from '../../../courier.js';
import {apply} from './rig.js';import {frame,dates} from './score.js';
import assert from 'node:assert/strict';
function group(parent,x=0,y=0,z=0){const g=new T.Group;g.position.set(x,y,z);parent.add(g);return g}
const actors=new T.Group(),shape=(k,f)=>f();
function obj(p,geometry,col,x,y,z,gloss,mode){const g=group(p,x,y,z);g.form={geometry,col,mode};return g}
const shadow=(p,x,z)=>obj(p,null,0,x,0,z,0,3);
const actor=()=>courier({actors,group,obj,shape,shadow,box:group,view:new T.Matrix4(),rot:new T.Matrix4()});
const A=actor(),B=actor(),paper=group(actors);

const cast=[A,B,actor(),actor()],probe=new T.Vector3();
const floor=[[.78,1.55,1.21,2.91],[3.04,.89,2.85,1.4],[1.35,10.54,2.55,2.55],[11.25,11.25,1.12,1.12],[1.55,4.58,1.48,2.86],[1.55,7.61,2.76,2.76]];
const margins={},note=(type,gap,t,role)=>{
 if(!margins[type]||gap<margins[type].gap)margins[type]={gap,t,role}
};
const hz=+(process.env.HZ||48);
const boxes=process.env.H04?JSON.parse((await import('node:fs')).readFileSync(process.env.H04)).checks.obstacles.filter(x=>x[4]!=='ドア'):floor;
let double=0,serial=0;
let arm=0,feet=0,hand=0,all=0;
const count=Number(process.argv[2]||4), [start,end]=dates[count];
let footMesh=0,bodyRadius=0,planted=0,slip=0,delta=0,spin=0,prev;
for(let i=0;i<=Math.round((end-start)*hz);i++){
 const t=start+i/hz,s=frame(t,count,process.argv[3]!=='plain'),poses=s.poses,r=apply(s,cast);
 actors.updateMatrixWorld(true);
 for(const [j,p] of poses.entries())if(p.visible){
  const actor=cast[j];
  const [left,right]=[actor.joints.footL,actor.joints.footR];
  for(const [k,obj] of [left,right].entries()){
   let y=Infinity;
   obj.traverseVisible(m=>{
    const pos=m.form?.geometry?.attributes.position;if(!pos)return;
    for(let v=0;v<pos.count;v++)y=Math.min(y,probe.fromBufferAttribute(pos,v).applyMatrix4(m.matrixWorld).y)
   })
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
    const dx=probe.x-p.x,dz=probe.z-p.z;
    bodyRadius=Math.max(bodyRadius,Math.sqrt(dx*dx+dz*dz)/.75)
   }
  });
  tail.visible=true;
  const a=prev?.[j];assert(Math.min(...p.feet.map(f=>f.y))<1e-8);
  if(!a?.visible)continue;
  delta=Math.max(delta,Math.hypot(p.x-a.x,p.z-a.z)/.75);
  const rot=p.yaw-a.yaw;spin=Math.max(spin,Math.abs(Math.atan2(Math.sin(rot),Math.cos(rot))));
  for(const [k,f] of p.feet.entries()){
   const b=a.feet[k];
   if(f.y<1e-13&&b.y<1e-13){planted++;slip=Math.max(slip,Math.hypot(f.x-b.x,f.z-b.z))}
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
    note('ownHead',Math.hypot(x-pts[j][0],z-pts[j][1],v[1]-1.88)-1.13,t,j);
    note('tailY',probe.y/.75,t,j);
    note('tailWall',Math.min(x,12-x,12-z,Math.max(1.90-Math.abs(x-9.5),z)),t,j);
    for(const [u,v,w,h] of boxes)note('tailFurniture',Math.max(Math.abs(x-u)-w/2,Math.abs(z-v)-h/2),t,[j,u,v]);
    for(let k=0;k<4;k++)if(poses[k].visible&&k!==j)note('tailOther',Math.hypot(x-pts[k][0],z-pts[k][1])-1.39,t,[j,k]);
   }
  });
  for(const q of tails)note("tailPair",Math.hypot(...min.map((v,i)=>Math.max(0,v-q.max[i],q.min[i]-max[i]))),t,[j,q.j]);
  tails.push({min,max,j});
 }
}
console.log(JSON.stringify({footMesh,bodyRadius,hz,count,serial,margins,feet,planted,slip,delta,spin,all}));
assert(footMesh<.00001&&bodyRadius<1.39&&serial&&all>hz*7&&feet<1e-10&&slip<.0001&&delta*hz<7&&spin*hz<6);
for(const [key,v] of Object.entries(margins))assert(v.gap>0,key);
