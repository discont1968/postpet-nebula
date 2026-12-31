import {party} from '../room-study/model.js';
// Width across the cheeks at rest, ignoring ears and tails. Keep each species' proportions.
export const normalScale=[1,.743,.785,.81],bodyScale=432*.00206/.79;
const compact=[[1.39,1.88],[-1.06,1.45],[1.92,-1.04],[-.27,-.89]];
const floor=(i,expanded)=>expanded?[(party[i][0]-6)*.75,(party[i][1]-6)*.75]:compact[i];
// Map the ends of v56 cues, using the existing eased walk parameter. Never mutate a cue.
function dest([x,z]){
 if(x===.31&&z===-1.04)return [-1.81,-2.18];
 if(x===1.64&&z===1.78)return [3.14,3.28];
 if(x===-.31&&z===.76)return [-1.48,-.56];
 if(x===-.28&&z===-1.33)return [-.16,-2.33];
 return [x,z]
}
export function compareMotion(m,expanded,aligned,az){
 if(aligned){
  const [x,z]=floor(0,expanded);
  return {...m,x,z,yaw:-az-.09,headTurn:0,speed:0,nap:0,friend:0,peek:undefined}
 }
 if(!expanded||!m.roomFrom)return m;
 const [x,z]=dest(m.roomFrom),[a,b]=dest(m.roomTo),k=m.roomProgress;
 return {...m,x:x+(a-x)*k,z:z+(b-z)*k}
}
export function placeFriends(pets,expanded,aligned,az){
 for(let i=1;i<4;i++){
  const o=pets[i].root,px=o.position.x,py=o.position.y,pz=o.position.z;
  if(aligned){
   const [x,z]=floor(i,expanded);o.position.set(x,0,z);o.rotation.y=-az+[0,.2,-.17,0][i]
  }else if(i===1){o.position.x-=.26;o.position.z-=.42}
  else if(i===2){o.position.set(-3.34,.655,-1.065)}
  else{o.position.x+=.48;o.position.z-=.42}
  for(const s of pets[i].doze){s.position.x+=o.position.x-px;s.position.y+=o.position.y-py;s.position.z+=o.position.z-pz}
 }
}
export const starTargets=(pc,left,right)=>[['receive',3.9375,.68,3.9375,true],['check',-1.99,1.65,-3.62,pc],['stars',-1.48,3.36,-4.37,right],['read',-3.92,1.5,-3.34,left]];
