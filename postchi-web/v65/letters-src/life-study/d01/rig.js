import {tracks} from './tails.js';
import {reset,ground} from '../f06/rig.js';
export function apply(s,cast){
 const report={sole:0};
 for(const [i,a] of cast.entries()){
  const p=s.poses[i];a.scene.visible=p.visible;if(!p.visible)continue;
  reset(a);a.tick(p.clock,false,-Math.PI/4,false,0,99,{life:p});
  const j=a.joints;
  if(p.face==="talk")j.shoulderR.rotation.z-=.65;
  j.head.rotation.x+=p.pitch;j.head.rotation.z+=p.tilt;
  j.earL.rotation.z-=p.ear;j.earR.rotation.z+=p.ear*.6;
  const tail=j.tail.rotation;
  const t=s.t*12,m=Math.floor(t),track=tracks[s.count][i];
  const u=t-m,v=track[m],w=track[m+1],l=(w-(track[m-1]??v))/2,h=((track[m+2]??w)-v)/2;
  tail.y=.12+.09*(v+u*(l+u*(3*(w-v)-2*l-h+u*(2*(v-w)+l+h))))+.028*Math.sin(p.clock*2.4);
  tail.x=.115+.021*Math.sin(p.clock*2.45);
  tail.z=.016*Math.cos(p.clock*1.7);
  ground(a,p,report)
 }
 return report
}
