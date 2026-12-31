import {Vector3 as V,Quaternion,Matrix4} from 'three';

export function reset(actor){
 const j=actor.joints,arms=j.grip.parent.children[j.grip.parent.children.indexOf(j.grip)+1];
 for(const [i,h] of arms.children.entries()){
  h.matrixAutoUpdate=true;h.matrix.identity();
  const side=2*i-1,f=i?j.footR:j.footL;
  f.position.x=side*108;f.rotation.set(0,0,0);f.scale.setScalar(1);
  const shade=actor.scene.children.filter(x=>x.form?.mode===3)[i+2];
  shade.position.set(side*108*actor.unit,.006,.08);shade.scale.set(.239,1,.276);
 }
 return arms;
}
export function ground(actor,p,report){
 const j=actor.joints;
 j.body.position.set(p.sway,p.lift-p.sink,0);
 j.body.rotation.z=-.59*p.sway;
 j.hips.rotation.x=p.lean;
 actor.scene.updateMatrixWorld(true);
 const inv=j.hips.matrixWorld.clone().invert();
 for(const [i,foot] of [j.footL,j.footR].entries()){
  const f=p.feet[i],point=new V(f.x,f.y,f.z),axis=new V(0,1,0);
  // Plant the sole, cancelling sway, lean, breathing and body rotation.
  const matrix=new Matrix4().compose(point,new Quaternion().setFromAxisAngle(axis,f.yaw),new V().setScalar(actor.unit));
  matrix.premultiply(inv).decompose(foot.position,foot.quaternion,foot.scale);
  foot.updateWorldMatrix(true,false);
  report.sole=Math.max(report.sole,foot.getWorldPosition(new V()).distanceTo(point));
  const shade=actor.scene.children.filter(x=>x.form?.mode===3)[i+2];
  const spot=actor.scene.worldToLocal(point.clone());shade.position.set(spot.x,.006,spot.z+.08);
  const size=1-f.y*2;shade.scale.set(.239*size,1,.276*size);
 }
}
