// Recovery study based on the three archived C comparison sheets.
// Units and origin match the v34 device mesh. No changes to the shell.
import {Group,Mesh,TorusGeometry,TubeGeometry,CatmullRomCurve3,Vector3,SphereGeometry} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {assembly as threaded,suspend} from './eyelet.js';
const silver=[.81,.84,.89,1],ice=[.24,.78,.94,.34],red=[1,.026,.145,.12],black=[.104,.135,.19,.05];
const colors=[[.98,.13,.461,.02],[.012,.78,.80,.06],[1,.73,.105,.08]];
export const state={view:4,short:true,key:'C',count:3,scale:3,finish:0,angle:0,ok:false};
function part(group,geometry,tint,xyz,rot=[0,0,0]){
 const item=new Mesh(geometry,null);item.userData.tint=tint;
 item.position.set(...xyz);item.rotation.set(...rot);group.add(item);return item;
}
function ring(g,center,r,w=.011,tint=silver,az=0,z=0,ratio=1){
 const geo=new TorusGeometry(r,w,10,40);geo.scale(1,ratio,1);
 return part(g,geo,tint,center,[0,az,z]);
}
function strap(g,points,thickness,tint,beads=0){
 const curve=new CatmullRomCurve3(points.map(p=>new Vector3(...p)));
 part(g,new TubeGeometry(curve,42,thickness,9,false),tint,[0,0,0]);
 if(beads){
  const bead=new SphereGeometry(.026,14,10);
  for(const p of curve.getSpacedPoints(beads-1))part(g,bead,silver,p.toArray());
 }
}
function assembly(key){
 const frame=new Group(),swing=new Group(),drops=new Group();
 ring(frame,[.457,1.065,.008],.069,.028,ice,.25);
 ring(frame,[.527,1.128,.009],.057,.012,silver,.88,-.69,1.55);
 swing.position.set(.58,1.197,0);frame.add(swing);
 const [x,y]=key==='A'?[.362,-.273]:key==='B'?[.393,-.262]:[.411,-.285];
 if(key==='B'){
  ring(swing,[.065,.014,0],.048,.013,silver,.13,1.24,1.34);
  ring(swing,[.153,.006,.008],.047,.013,silver,1.11,1.7,1.25);
  ring(swing,[.226,-.012,0],.063,.019,red,.08);
  ring(swing,[.352,-.117,0],.13,.024,red,.08,-.27,1.17);
 }else{
  const cord=key==='A';
  const points=[[.018,0,0],[.098,.022,.005],[x*.77,-.027,.012],[x+.015,y*.61,.01],[x,y,.01],[x*.63,y*.77,.01],[.079,-.044,0],[.018,0,0]];
  strap(swing,points,cord?.019:.008,cord?black:silver,cord?0:23);
  part(swing,new RoundedBoxGeometry(.102,.054,.06,3,.021),cord?black:silver,[.046,-.004,0],[.14,.22,-.16]);
 }
 drops.position.set(x,y-.034,.025);swing.add(drops);
 ring(drops,[0,0,0],.055,.012,silver,.22);
 const layout=key==='C'?[[.009,-.259,.094],[-.105,-.202,-.048],[.112,-.163,-.045]]:
 key==='B'?[[.005,-.223,.096],[-.097,-.241,-.037],[.17,-.166,-.038]]:
 [[.005,-.215,.095],[-.096,-.251,-.037],[.114,-.12,-.038]];
 const pendants=layout.map(([u,v,w],i)=>{
  const g=new Group();drops.add(g);
  const [a,b,d]=[[.18,.196,.117],[.16,.25,.079],[.148,.155,.117]][i];
  const top=v+b/2;
  strap(g,[[u*.24,-.015,0],[u*.74,(top-.01)/2,w*.79],[u,top+.013,w]],.009,silver);
  ring(g,[u,top+.02,w],.031,.009,silver,.37);
  part(g,new RoundedBoxGeometry(a,b,d,4,.024),colors[i],[u,v,w],[[.1,-.28,.3],[.2,.15,.11],[-.15,-.35,.62]][i]);
  return g;
 });
 return {frame,swing,pendants};
}
const models=new Map();
function legacy(){
 if(!models.has(state.key))models.set(state.key,assembly(state.key));
 const {frame,swing,pendants}=models.get(state.key);
 swing.visible=state.count>0;
 swing.rotation.z=state.angle*.49;
 pendants.forEach((p,i)=>{p.visible=i<state.count;p.rotation.z=state.angle*(1+i*.13)});
 frame.updateMatrixWorld();return frame;
}

import {Rig} from './pendulum.js';
export const rig=new Rig();
export const standardLength=1.5;
state.ratio=standardLength;
export function articulated(){return state.key==='C'&&state.ratio>1}
const variants=new Map();
export function fit(yaw){
 if(!articulated())return legacy();
 const {view,ratio,scale,count,short}=state;
 const id=[view,ratio,scale,count,short].join('/');
 if(!variants.has(id)){
  const frame=new Group();
  ring(frame,[.457,1.065,.008],.069,.028,ice,.25);
  ring(frame,[.527,1.128,.009],.057,.012,silver,.88,-.69,1.55);
  const model=threaded(ratio,view,scale,count,short);
  frame.add(model.arm);
  part(model.arm,new RoundedBoxGeometry(.075,.049,.05,3,.019),silver,[.017,.005,0],[0,0,.25]);
  variants.set(id,{...model,frame});
 }
 const model=variants.get(id);
 suspend(model,state,rig,yaw);model.frame.updateMatrixWorld();
 return model.frame;
}
