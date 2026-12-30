// v41 try-on only. The product and its camera never use the extent of this rig.
import {Group,Mesh,Vector3,Curve,SphereGeometry,CatmullRomCurve3,TubeGeometry,CylinderGeometry} from 'three';
import {nebula} from './nebula.js';
import {roll,paths,twist} from './pendulum.js';

const {PI,sin,cos,max,min}=Math;
const silver=[.81,.84,.89,1],bead=new SphereGeometry(.024,16,12);
const vec=(...a)=>new Vector3(...a);
function piece(g,geo,p,kind,tint=silver){
 const m=new Mesh(geo,null);
 m.userData={tint,kind};m.position.copy(p);g.add(m);return m
}
function tube(points,n,r){
 return new TubeGeometry(new CatmullRomCurve3(points),n,r,10,false)
}

// One split screw eye in the casting. Its eye passes a 0.048 ball with
// clearance. The shank follows the solid crown down to the head, behind the eyes.
const screws=new Map();
export function screw(size,short=false){
 const id=size+'/'+short;
 if(screws.has(id))return screws.get(id);
 const radius=.042+.002*(size-1),wire=.0065+.0017*(size-1);
 const bottom=-radius-.018,tip=bottom-(short?.038:.110)*size;
 const seat=vec(.016*size,.14*size-bottom,.00365*size);
 const hook=[vec(0,bottom-.004,0),vec(0,bottom+.008,0)];
 for(let i=0;i<=54;i++){
  const t=-PI/2+.11+i*(2*PI-.59)/54;
  hook.push(vec(radius*cos(t),radius*sin(t),0));
 }
 const thread=[];
 for(let i=0;i<=144;i++){
  const t=i/144,theta=2*PI*8*t,r=wire*1.19*(1-.88*t**5);
  thread.push(vec(r*cos(theta),bottom+(tip-bottom)*t,r*sin(theta)));
 }
 const items=[
  [tube(hook,96,wire),vec(),'eye'],
  [new CylinderGeometry(wire,wire*.44,bottom-tip,20),vec(0,(bottom+tip)/2,0),'stem'],
  [tube(thread,200,wire*.34),vec(),'thread']
 ];
 const spec={seat,items,radius,wire,tip,bottom};screws.set(id,spec);return spec
}

// The two cubic legs share a low point and a continuous tangent.
// Measure the curve itself, then seat the beads at equal distances along it.
// The yoke at the top is the only join. Its ends disappear into the clasp.
export function strand(ratio,view,count){
 const length=paths[ratio].length,n=paths[ratio].beads.length;
 const pair=count===2;
 const angle=[0,.946,.815,.883,.946][view]+(count===3?.075:count===2?-.014:-.045);
 const lean=count===3?-.36:pair?-.53:-.27;
 const along=vec(sin(angle),-cos(angle),0);
 const across=vec(cos(angle)*sin(lean),sin(angle)*sin(lean),cos(lean));
 const width=(pair?.373:count===3?.305:.381)*ratio/1.5;
 class Loop extends Curve{
  constructor(d){
   super();this.end=along.clone().multiplyScalar(d);this.arcLengthDivisions=768;
  }
  getPoint(t,out=vec()){
   const u=1-Math.abs(1-2*t),v=1-u;
   const reach=u*(u*(3-2*u)+1.17*v*v);
   const bow=3*u*v*(u+.56*v)*(t<.5?-1:1);
   return out.copy(this.end).multiplyScalar(reach).addScaledVector(across,width*bow)
  }
 }
 let lo=.18,hi=length/2;
 for(let i=0;i<23;i++){
  const mid=(lo+hi)/2;
  if(new Loop(mid).getLength()<length)lo=mid;else hi=mid;
 }
 const line=new Loop((lo+hi)/2);
 const balls=Array.from({length:n},(_,i)=>line.getPointAt((.5+i/n)%1));
 const at=i=>balls[(n+3*i)%n];
 const tangent=i=>line.getTangentAt(.5+3*i/n);
 return {line,balls,at,tangent}
}
export function assembly(ratio,view,size,count,short){
 const arm=new Group(),joint=new Group();
 arm.position.set(.58,1.197,0);arm.add(joint);
 const {line,balls,tangent,at}=strand(ratio,view,count);
 piece(joint,new TubeGeometry(line,144,.0075,10,false),vec(),'chain');
 for(const p of balls)piece(joint,bead,p,'bead');
 const slots=count===3?[1,0,-1]:count===2?[1,-1]:count?[0]:[];
 const {geometry}=nebula(),spec=screw(size,short);
 const pendants=slots.map((slot,i)=>{
  const hinge=new Group(),g=new Group();
  hinge.position.copy(at(slot));
  const axis=tangent(slot);
  const pitch=count===2?.34:count===3?.853:0;
  const azimuth=Math.atan2(axis.x,axis.z);
  hinge.rotation.set(-slot*pitch,count===2?(slot>0?-.67:.25):count===3?-.32:azimuth*.4,0,'YXZ');
  joint.add(hinge);hinge.add(g);
  // The ball rests against the inside of the eye, with a running clearance.
  const center=vec(0,-(spec.radius-spec.wire-.025),0);
  for(const [geom,p,kind] of spec.items)piece(g,geom,p.clone().add(center),kind);
  // A threaded eye can be clocked around the shank before seating it.
  // Set its orientation once. It stays locked to the mould during the swing.
  const eye=g.children.find(m=>m.userData.kind==='eye');
  const normal=axis.clone().applyQuaternion(hinge.quaternion.clone().invert());
  eye.rotation.y=Math.atan2(normal.x,normal.z)*.76;
  const body=piece(g,geometry,center.clone().sub(spec.seat),'body',[1,1,1,2]);
  body.scale.setScalar(size);
  return {g,body,hinge,slot}
 });
 return {arm,joint,pendants}
}

// Support planes of the v41 shell to the right of the antenna (x > .53).
// If one plane separates the casting from the case, they cannot intersect.
// Coefficients rounded outwards from the unpressed ice mesh.
export const planes=[
 [0,1.012,1.087,1.175],[.2,1.005,1.080,1.176],
 [.4,1.055,1.146,1.267],[.6,1.157,1.239,1.360],
 [.8,1.301,1.366,1.454],[1,1.473,1.534,1.607]
];
export function clearance(body){
 const p=body.geometry.attributes.position.array,m=body.matrixWorld.elements;
 let best=-Infinity;
 for(const [y,...limits] of planes){
  for(const [i,z] of [0,.6,1].entries()){
   const depth=m[14]<0?-z:z;
   const xWeight=m[0]+m[1]*y+m[2]*depth;
   const yWeight=m[4]+m[5]*y+m[6]*depth;
   const zWeight=m[8]+m[9]*y+m[10]*depth;
   const base=m[12]+y*m[13]+depth*m[14]-limits[i];
   let gap=Infinity;
   for(let k=0;k<p.length;k+=3){
    gap=min(gap,base+p[k]*xWeight+p[k+1]*yWeight+p[k+2]*zWeight);
    if(gap<=best)break;
   }
   best=max(best,gap);
   if(best>.012)return best
  }
 }
 return best
}

export function suspend(model,state,rig,yaw){
 const {arm,joint,pendants}=model;
 const {count,scale:size,view}=state;
 // The v41 fixed-step rig drives both the yoke and the delayed drops.
 // With a pair the links carry more lateral load, so limit outward kick.
 const gravity=Math.atan2(sin(roll)*cos(yaw),cos(roll));
 const stop=count===2?.08:count===1?.12:.175;
 const deflection=min(stop,max(count&&size>1?-.063:-.16,rig.axes[0].q+.115*(gravity-roll)));
 arm.rotation.y=rig.axes[1].q;
 joint.rotation.z=deflection;
 pendants.forEach(({g,body,slot},i)=>{
  body.userData.tint[3]=2+(state.finish+i)%3;
  const wide=view===2||view===3;
  const slope=(wide?.19:.24)+(size-1)*(wide?.098:.079);
  const contact=.08+(size-1)*.127+(view===2?.12:view===3?.07:0);
  const pair=count===2;
  const rest=pair?roll-.285*slot:slope-slot*(view===2?.11:.32);
  const q=rest+twist[i]*.3+(pair?.33:.55)*(gravity-roll)+rig.axes[i+2].q*(count===1?.50:count===2?.32:.66);
  g.rotation.z=max((pair?(slot>0?-.07:.36):contact-max(0,slot)*.19)-deflection*.9,q-deflection);

  for(let k=0;k<12;k++){
   body.updateWorldMatrix(true,false);
   const gap=clearance(body);
   if(gap>=.004)break;
   g.rotation.z+=min(.21,(.006-gap)/(.10*size));
  }
 });
 arm.updateMatrixWorld(true)
}
