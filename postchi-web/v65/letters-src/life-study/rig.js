import {Matrix4,Vector3 as V,Quaternion} from 'three'
import {courier} from '../../courier.js'
import {makeRoom} from './room.js'
import {setUp} from './f06/room.js'
import {journal,library} from './set.js'
import {at,ease,mix,PI} from './motion.js'
const {sin,cos}=Math
const T=(...a)=>new Matrix4().makeTranslation(...a)
export async function studio(canvas){
 const api=await makeRoom(canvas)
 setUp(api)
 // Move the fixed H03 decor into the reader's reference frame. No changes to
 // the clip's world-space foot locks or the two binding contacts.
 const backdrop=api.decor
 backdrop.position.set(-1.95,-.0005,-.25)
 api.decor=new backdrop.constructor()
 api.decor.add(backdrop)
 const {actors,view,rot,ctx,r,buf,draw,decor}=api
 const cat=courier(api),j=cat.joints,u=cat.unit,shades=cat.scene.children.filter(n=>n.form?.mode===3)
 const arms=j.grip.parent.children[j.grip.parent.children.indexOf(j.grip)+1]
 const eyes=j.head.children[0].children.filter(n=>Math.abs(n.position.x)===193&&n.position.y===674)
 if(eyes.length!==2||arms.children.length!==2)throw Error('03 rig changed')
 const wall=library(api)
 const prop=journal(api)
 let frame,key
 const grips=[]
 function reach(i,s){
  const arm=arms.children[i], side=i?1:-1,leaf=prop.leaves[i]
  const origin=new V(side*153,351,57),tip=new V(side*86,267,376),src=tip.clone().sub(origin)
  const drive=s.reach,root=new V(side*170,336,54)
  const rest=new V(side*(227+14*sin(s.t*2)),163,73+93*s.weight*side*sin(s.phase*PI)+10*sin(s.t*.94))
  const grip=new V(side*.3905,-.071,.027-.046*s.open)
  if(i===1)grip.y+=.075*sin(PI*s.turn)
  const world=leaf.localToWorld(grip)
  const goal=arms.worldToLocal(world.clone())
  rest.lerp(goal,drive)
  rest.x+=side*81*sin(PI*drive)
  const delta=rest.clone().sub(root),len=src.length()
  const shift=Math.max(0,delta.length()-len)
  const drawIn=Math.min(48,shift)
  root.addScaledVector(delta,drawIn/delta.length())
  delta.subVectors(rest,root)
  const scale=delta.length()/len,axis=src.normalize(),q=new Quaternion().setFromUnitVectors(axis,delta.normalize())
  const v=axis.toArray(),stretch=new Matrix4()
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)stretch.elements[a*4+b]+=(scale-1)*v[a]*v[b]
  arm.matrixAutoUpdate=false
  arm.matrix.copy(T(...root.toArray())).multiply(new Matrix4().makeRotationFromQuaternion(q)).multiply(stretch).multiply(T(-origin.x,-origin.y,-origin.z))
  arm.matrixWorldNeedsUpdate=true
  arm.updateWorldMatrix(true,false)
  grips[i]={scale,shift:drawIn*u,delta:arm.localToWorld(tip).distanceTo(world),world}
 }
 function pose(t,tap){
  const s=at(t,tap)
  const {weight,phase,settle,breath}=s
  cat.tick(s.rest,false,0,false,0,99,{life:{x:s.x,z:s.z,yaw:s.yaw,blink:s.blink,headTurn:0,
   speed:0,stride:0,focus:0,read:0,grip:1,release:0,offer:0,face:'neutral',rest:s.rest,prop:'none'}})
  j.hips.scale.setScalar(u)
  j.grip.visible=false;arms.visible=true;arms.position.set(0,0,0)
  j.body.position.set(.034*weight*sin(PI*phase),.047*weight*sin(PI*phase)**2-.048*settle,0)
  j.body.rotation.z=-.044*weight*sin(PI*phase)
  j.head.rotation.set(...s.head);j.head.position.y=684+breath*3
  for(let i=0;i<2;i++){
   const side=i?1:-1
   const ear=i?j.earR:j.earL
   ear.rotation.z=side*(.04*sin(t*1.81+i)+s.ear[i])
   ear.rotation.x=.025*sin(t*2+i)-.51*s.ear[i]
   eyes[i].position.set(193*side+s.eyeX,674+s.eyeY,339-side*.305*s.eyeX)
  }
  j.tail.rotation.set(.049*sin(s.rest*1.22),-.49+.37*settle+.044*sin(s.rest*1.4),.023*sin(t*2.1)+.13*s.tail)
  j.hips.updateWorldMatrix(true,false)
  const inv=j.hips.matrixWorld.clone().invert()
  for(const [i,foot] of [j.footL,j.footR].entries()){
   const p=s.feet[i],point=new V(p.x,p.y,p.z)
   const transform=new Matrix4().makeRotationY(p.yaw).scale(new V(u,u,u)).setPosition(point)
   transform.premultiply(inv).decompose(foot.position,foot.quaternion,foot.scale)
   const sh=shades[i+2],local=cat.scene.worldToLocal(new V(p.x+.08*sin(p.yaw),.006,p.z+.08*cos(p.yaw)))
   sh.position.copy(local);sh.rotation.y=p.yaw-s.yaw
   sh.scale.set(.239*(1-2*p.y),1,.276*(1-2*p.y))
  }
  prop.set(s)
  for(let i=0;i<2;i++)reach(i,s)
  actors.updateMatrixWorld(true)
  return s
 }
 function render(t,{tap=16.4,mode='story',width=768,aspect=1}={}){
  const s=pose(t,tap)
  const W=width,H=Math.round(width/aspect)
  if(!frame||canvas.width!==W||canvas.height!==H){
   canvas.width=W;canvas.height=H
   frame=new ImageData(new Uint8ClampedArray(buf,r.image(),W*H*4),W,H);key=''
  }
  const near=ease(t,6.04,13.64)-ease(t,24.02,28.6),start=ease(t,0,5.94)-ease(t,6,11)
  const cut=ease(t,18.86,20.45)-ease(t,22.53,24.16)
  let x=mix(-1.63,.235,ease(t,5.72,10.92))-.09*near,y=1.18-.47*cut,z=.05+.15*near+.55*cut
  let yaw=.68-.30*near+.05*start-1.90*cut,tilt=.274-.10*near+.55*cut,span=6.95-.52*start-3.23*near-1.32*cut
  if(t>=24.02)span-=1.76*ease(t,24.02,28.6)
  if(mode==='wide'){x=-.82;y=1.16;z=0;yaw=.56;tilt=.365;span=7.36}
  if(mode==='hands'){x=s.x;z=s.z+.50;y=.84;yaw=s.yaw-1.36;tilt=.58;span=2.31}
  span*=Math.max(1,aspect)
  const id=[x,y,z,yaw,tilt,span].join('/')
  view.makeRotationX(tilt).multiply(rot.makeRotationY(-yaw)).multiply(T(-x,-y,-z))
  r.begin(W,H,span,id===key?1:0)
  if(key!==id){wall.visible=yaw>-.6;draw(decor);r.save();key=id}
  draw(actors);ctx.putImageData(frame,0,0)
  return s
 }
 return {render,pose,cat,j,eyes,prop,arms,grips,api}
}
