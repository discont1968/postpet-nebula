import {tracks} from './tails.js';
import {Matrix4,Vector3,Quaternion} from 'three';
import {reset,ground} from '../f06/rig.js';
export function apply(s,cast){
 const report={sole:0};
 for(const [i,a] of cast.entries()){
  const p=s.poses[i];a.scene.visible=p.visible;if(!p.visible)continue;
  a.joints.footL.matrixAutoUpdate=a.joints.footR.matrixAutoUpdate=true;reset(a);a.tick(p.clock,false,-Math.PI/4,false,0,99,{life:p});
  const j=a.joints;
  if(p.face==="talk")j.shoulderR.rotation.z-=.65;
  j.head.rotation.x+=p.pitch;j.head.rotation.z+=p.tilt;
  j.earL.rotation.z-=p.ear;j.earR.rotation.z+=p.ear*.6;
  const tail=j.tail.rotation;
  const t=s.t*12,m=Math.floor(t),track=tracks[s.count][i];
  const u=t-m,v=track[m],w=track[m+1],l=(w-(track[m-1]??v))/2,h=((track[m+2]??w)-v)/2;
  tail.y=.12+.09*(v+u*(l+u*(3*(w-v)-2*l-h+u*(2*(v-w)+l+h))))+.028*Math.sin(p.clock*2.4);
  tail.x=.115+.021*Math.sin(p.clock*2.45);
  tail.z=.056*p.sit+.016*Math.cos(p.clock*1.7);
  j.shoulderR.rotation.set(-1.23*p.reach+(1-p.reach)*j.shoulderR.rotation.x,-.52*p.reach,j.shoulderR.rotation.z,'YXZ');j.shoulderR.rotation.z+=.10*p.reach;
  j.shoulderL.rotation.x-=.31*p.sit;
  p.sink=50*j.hips.scale.y*Math.cos(p.lean)*p.sit;
  ground(a,p,report);
  // Cancel the residual shear from the breathing hips. Leave the 03 mesh intact.
  const inv=j.hips.matrixWorld.clone().invert();
  for(const [k,o] of [j.footL,j.footR].entries()){
   const f=p.feet[k];
   o.matrixAutoUpdate=false;
   o.matrix.compose(new Vector3(f.x,f.y,f.z),new Quaternion().setFromAxisAngle(new Vector3(0,1,0),f.yaw),new Vector3().setScalar(a.unit)).premultiply(inv);
   o.matrixWorldNeedsUpdate=true;
  }
  const shadows=a.scene.children.filter(o=>o.form?.mode===3);
  shadows.forEach((o,k)=>o.position.y=k<2?.021:Math.max(.004,p.feet[k-2].y+.003));
 }
 return report
}
