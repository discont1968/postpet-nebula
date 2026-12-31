// Same 1.5 ball loop, casing support planes and 120 Hz damped rig as B v53.
import {Group,Mesh,Vector3,TubeGeometry,TorusGeometry,SphereGeometry,Box3,Matrix4,Quaternion} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Rig,roll} from '../charm-study/pendulum.js';
import {strand,planes} from '../charm-study/eyelet.js';
const V=(...xyz)=>new Vector3(...xyz),clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const silver={color:[.88,.91,.96,1],metal:1,rough:.23};
function part(parent,geometry,xyz,mat=silver){
 const m=new Mesh(geometry,null);m.userData=mat;m.position.copy(xyz);parent.add(m);return m
}
function ring(parent,p,r,w,az,angle,stretch,mat){
 const m=part(parent,new TorusGeometry(r,w,10,40).scale(1,stretch,1),p,mat);
 m.rotation.set(0,az,angle);return m
}
// Directional extrema of the actual casting, including the print. Small support
// set avoids walking 10k vertices for every collision iteration on a phone.
function hull(meshes){
 const pts=[],ids=new Set(),cloud=[];
 for(const o of meshes){
  const pos=o.geometry.attributes.position;
  for(let i=0;i<pos.count;i++)cloud.push(V().fromBufferAttribute(pos,i));
 }
 for(let i=0;i<150;i++){
  const a=i*2.399963,t=1-2*(i+.5)/150,r=Math.sqrt(1-t*t),v=V(r*Math.cos(a),t,r*Math.sin(a));
  let score=-Infinity,extreme;
  for(const p of cloud){const d=v.dot(p);if(d>score){score=d;extreme=p}}
  if(!ids.has(extreme)){ids.add(extreme);pts.push(extreme)}
 }
 return pts;
}
// C4 castings only. Reject a changed mould or fitting before using the close seats.
const flatOrder=['AC-15','AC-25','AC-24'];
function thinPlate({sku,mount,parts}){
 if(!flatOrder.includes(sku)||!mount.chainEndEyeCenter)return false;
 let lo=Infinity,hi=-Infinity;
 for(const {name,geometry:g} of parts)if(name==='Body'){
  if(!g.boundingBox)g.computeBoundingBox();
  lo=Math.min(lo,g.boundingBox.min.z);hi=Math.max(hi,g.boundingBox.max.z);
 }
 return hi>lo&&(hi-lo)*mount.bodyToStudy<.18;
}
export function assemble(models){
 const frame=new Group(),arm=new Group(),joint=new Group(),rig=new Rig();
 const count=models.length;
 ring(frame,V(.457,1.065,.008),.069,.028,.25,0,1,{color:[.36,.83,.96,.73],metal:.25,rough:.15});
 ring(frame,V(.527,1.128,.009),.057,.012,.88,-.69,1.55);
 frame.add(arm);arm.position.set(.58,1.197,0);arm.add(joint);
 part(arm,new RoundedBoxGeometry(.075,.049,.05,3,.019),V(.017,.005,0)).rotation.z=.25;
 const {line,balls}=strand(1.5,4,count);
 // Physical order never reorders the stored SKUs. Only the tested mixed order is fitted.
 const flat=count>1&&models.every(thinPlate);
 const middle=count===3&&models[0].sku==='AC-15'&&models[2].sku==='AC-25'
  &&thinPlate(models[0])&&thinPlate(models[2])&&models[1].sku;
 const dice=middle==='AC-18',nebula=['AC-10','AC-11','AC-12'].includes(middle);
 const slots=count===1?[0]:count===2?[1,-1]:[1,0,-1];
 if(flat){
  const rank=models.map(m=>flatOrder.indexOf(m.sku));
  if(count===2&&rank[0]>rank[1])slots.reverse();
  if(count===3)rank.forEach((r,i)=>{slots[i]=[1,-1,0][r]});
 }
 const pitches=count===1?[0]:count===2?[.65,-.55]:[.81,0,-.65];
 const pitch=1/balls.length;
 part(joint,new TubeGeometry(line,144,.0075,10),V());
 const sphere=new SphereGeometry(.024,14,10);
 // Keep the die on its bead. Both thin pendants hang on the near branch of the loop.
 const step=count===2?(flat?2:4):3;
 const seats=slots.map((slot,i)=>{
  const bead=dice?[6,0,2][i]:slot*step;
  return .5+bead*pitch+(models[i].mount.chainEndEyeCenter?0:.5*pitch);
 });
 part(joint,mergeGeometries(balls.map((b,i)=>{
  // Leave running clearance for the wire of a direct screw eye.
  let t=.5+i*pitch;
  for(const s of seats)if(Math.abs(t-s-Math.round(t-s))<.51*pitch&&!models[seats.indexOf(s)].mount.chainEndEyeCenter)
   t+=Math.sign(t-s-Math.round(t-s))*.003;
  return sphere.clone().translate(...line.getPointAt(t%1).toArray());
 })),V());
 const drops=models.map(({mount:m,parts,sku},i)=>{
  const slot=slots[i],seat=seats[i],hinge=new Group(),g=new Group(),body=new Group();
  hinge.position.copy(line.getPointAt(seat));joint.add(hinge);hinge.add(g);g.add(body);
  const scale=m.bodyToStudy,axis=V(...(m.chainEndEyeAxis||m.eyeAxis)),pivot=V(...(m.chainEndEyeCenter||m.eye));
  body.scale.setScalar(scale);body.position.copy(pivot).multiplyScalar(-scale);
  const castings=parts.filter(p=>p.name==='Body');
  for(const p of parts)if(p.name!=='JumpRing'||m.chainEndEyeCenter)part(body,p.geometry,V(),p.material);
  const direct=!m.chainEndEyeCenter;
  if(!direct){
   // Respect C4's ChainEndEye centre and normal. Closed ball adapter
   // and the small eye stay above the original jump ring or black cord.
   const loop=ring(g,V(),.00096*scale,.00023*scale,0,0,1);
   loop.quaternion.setFromUnitVectors(V(0,0,1),axis);
   g.position.y=-.054;
   part(g,new SphereGeometry(.014,12,8).scale(1,1.42,1),V(0,.025,0));
  }else g.position.y=-(m.innerRadius*scale-.008);
  const box=new Box3();
  for(const p of castings){p.geometry.computeBoundingBox();box.union(p.geometry.boundingBox)}
  const com=(m.bodyCOM?V(...m.bodyCOM):box.getCenter(V())).sub(pivot).multiplyScalar(scale);
  // Reference GLBs already include their hanging attitude. An off-centre
  // untitled mould (e.g. disk) settles around its own fixed eye.
  const center=direct?-Math.atan2(com.x,-com.y):0;
  const tangent=line.getTangentAt(seat);
  const az=direct?Math.atan2(tangent.x,tangent.z)-Math.atan2(axis.x,axis.z):0;
  // Rest angles about the seat in radians, tuned against the full rotation.
  // Wide pieces bear on the shoulder. They keep the catalogue scale.
  const one={
   10:[.60,0],11:[.60,0],12:[.60,0],13:[.74,0],14:[.26,.93],
   15:[.74,.62],16:[.43,.34],18:[-.72,-.34],20:[.74,0],21:[.60,0],
   23:[.89,.34],24:[.43,.62],25:[.43,0],26:[.6,0],28:[.60,0]
  }[sku.slice(3)]||[.24,0];
  const spread=sku==='AC-15'?.71*slot:sku==='AC-18'&&!slot?1.10:sku==='AC-24'&&!slot?.40:0;
  let yaw=(direct?az:(sku==='AC-18'?.46:0))+(count===1?one[1]:spread);
  let lean=count===1?one[0]:sku==='AC-24'&&slot<0?-.25:pitches[i];
  if(flat){
   lean=slot*(count===2 ? .48 : .38);
   if(sku==='AC-24')lean=slot*.17;
   if(sku==='AC-25'&&slot<0)lean=-.32;
   yaw=sku==='AC-15'?(count===2 ? .51 : .40):(sku==='AC-24' ? .24 : .04);
  }else if(slot&&(dice||nebula)){
   lean=dice?(slot>0 ? .82 : .07):(slot>0 ? .64 : -.46);
   yaw=slot>0?(dice ? .42 : .48):0;
  }
  hinge.rotation.set(-lean,yaw,0,'XYZ');
  return {sku,slot,hinge,g,body,lean,yaw,center,com,axis,pivot,seat,weight:sku==='AC-12'?2:sku==='AC-11'?1:0,
   points:hull(castings),anchor:hinge.position.clone(),direct};
 });
 // Give B's hinge integrator each item's real/estimated COM instead of its mesh origin.
 rig.configure(drops.map(d=>({...d,body:{position:d.com.clone().add(V(-.057,.021,0))}})),3,0);
 for(const [i,d] of drops.entries()){
  const load=rig.loads[i];load.damping*=d.weight===2?.95:d.weight===1?1.12:1;
  load.gravity*=1-.035*d.weight;
 }
 const tmp=V();
 function measure(d,yaw){
  d.body.updateWorldMatrix(true,false);
  const mat=d.body.matrixWorld,cos=Math.cos(yaw),sin=Math.sin(yaw);
  const gap=[Infinity,Infinity,Infinity,Infinity,Infinity],sign=(mat.elements[14]-mat.elements[6]*.015)<0?-1:1;
  let extent=0,bottom=0;
  for(const point of d.points){
   const {x,y,z}=tmp.copy(point).applyMatrix4(mat),zz=z*sign;
   gap[0]=Math.min(gap[0],x-planes[0][1]);
   gap[1]=Math.min(gap[1],x+.4*y-planes[2][1]);
   gap[2]=Math.min(gap[2],x+.6*zz-planes[0][2]);
   gap[3]=Math.min(gap[3],x+.4*y+.6*zz-planes[2][2]);
   gap[4]=Math.min(gap[4],x+zz-planes[0][3]);
   const u=cos*x+sin*z;
   extent=Math.max(extent,Math.abs(.97437*u+.22495*(y-.23)));
   bottom=Math.max(bottom,.22495*u-.97437*(y-.23));
  }
  return {gap:Math.max(...gap),extent,bottom};
 }
 function pose(yaw){
  const gravity=Math.atan2(Math.sin(roll)*Math.cos(yaw),Math.cos(roll));
  arm.rotation.y=clamp(rig.axes[1].q,-.19,.19);
  const shift=clamp(rig.axes[0].q+.115*(gravity-roll),-.055,count===1?.045:.076);
  joint.rotation.z=shift;
  for(const [i,d] of drops.entries()){
   const q=clamp(rig.axes[i+2].q,-.14,.14);
   d.hinge.rotation.set(-d.lean,d.yaw,0,'XYZ');
   d.g.rotation.z=d.center+.14+.48*gravity-shift*.88+q;
   if(count===3&&d.slot===0)d.g.rotation.z+=.1;
   let result=measure(d,yaw);
   // Rotate about the same physical seat. Never translate a mount or the product.
   for(let j=0;j<13&&result.gap<.009;j++){
    d.g.rotation.z+=clamp((.013-result.gap)*1.9,.012,.135);result=measure(d,yaw);
   }
   d.result=result;
  }
  frame.updateMatrixWorld(true);
 }
 return {frame,rig,drops,pose};
}
