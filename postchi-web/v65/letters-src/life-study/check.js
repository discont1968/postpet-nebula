import {studio} from './rig.js'
import {at,decision,plan} from './motion.js'
import {Vector3 as V} from 'three'
import fs from 'node:fs'
import {once} from 'node:events'
import assert from 'node:assert/strict'
global.ImageData=class{constructor(data,w,h){this.data=data}}
let pixels
const canvas={getContext(){return {canvas,putImageData(f){pixels=f.data}}}}
const c=await studio(canvas)
if(process.argv.includes('--film')){
 for(let i=0;i<900;i++){
  c.render(i/30,{width:960})
  if(!process.stdout.write(Buffer.from(pixels)))await once(process.stdout,'drain')
 }
}else if(process.argv.includes('--photo')){
 for(let [label,t,tap] of [['Read',16.68,null],['Listen',16.68,16.4],['Return',18.45,16.4],['Turn',21.2,16.4]]){
  c.render(t,{width:960,tap});fs.writeFileSync('../out/'+label+'.rgba',pixels)
 }
}else{
const {api,j,grips,prop,arms}=c
let t,s,data={},when={},last
function record(key,v){
 if(!Number.isFinite(v))throw Error(key)
 if(!(key in data)||v>data[key]){data[key]=v;when[key]=t}
}
const p=new V(),q=new V()
function probe(parent,fn){
 parent.traverseVisible(o=>{
  if(!o.form||o.form.mode===3)return
  let {v,n}=o.form
  for(let i=v*6;i<(v+n)*6;i+=6)fn(p.fromArray(api.geometry,i).applyMatrix4(o.matrixWorld))
 })
}
const {abs,min,max}=Math
const seat=p=>min(.62-abs(p.x),.055-p.y,.204-abs(p.z+.248))
const stand=p=>min(.372-abs(p.x),.255-p.y,.19-abs(p.z-.99))
const obb=(p,i)=>min(.1915-abs((i?1:-1)*p.x-.199),.2435-abs(p.y),.04175-abs(p.z-.00975))
for(let k=0;k<=1800;k++){
 t=k/60;s=c.pose(t,16.4)
 const inv=prop.leaves.map(o=>o.matrixWorld.clone().invert())
 for(let [i,foot] of [j.footL,j.footR].entries()){
  const v=s.feet[i],w=last?.feet[i]
  let low=999
  probe(foot,p=>{low=min(low,p.y);record('footStand',stand(p));record('footSeat',seat(p))})
  record('soleError',abs(low-v.y))
  if(w&&w.y===0&&v.y===0)record('slip',Math.hypot(v.x-w.x,v.z-w.z))
  if(s.reach===1){
   const a=q.copy(grips[i].world).applyMatrix4(inv[i])
   record('binding',max(abs(abs(a.x)-.3905),abs(a.y+.035)-.0925,abs(a.z-.0035)-.0255))
   record('pin',grips[i].delta);record('gripMin',-grips[i].scale)}
  record('armRatio',grips[i].scale);record('shoulder',grips[i].shift)
  probe(arms.children[i],p=>{
   record('armStand',stand(p))
   for(let i=0;i<2;i++)record('armCover'+(s.open===1?'Open':s.open===0?'Closed':'Half'),obb(q.copy(p).applyMatrix4(inv[i]),i))
  })
 }
 if(s.settle===1)record('seatError',abs(p.set(0,50,0).applyMatrix4(j.hips.matrixWorld).y-.055))
 probe(j.tail,p=>{record('tailFloor',-p.y);record('tailSeat',seat(p));record('tailShelf',-2.195-p.z);record('tailStand',stand(p))})
 probe(j.head,p=>{for(let i=0;i<2;i++)record('faceCover'+(s.open===1?'Open':s.open===0?'Closed':'Half'),obb(q.copy(p).applyMatrix4(inv[i]),i))})
 probe(prop.book,p=>record('bookStand',stand(p)))
 record('bodyScale',abs(j.hips.scale.y/c.cat.unit-1))
 if(last){
  record('stepSize',Math.hypot(s.x-last.x,s.z-last.z))
  record('eyeStep',Math.hypot(s.eyeX-last.eyeX,s.eyeY-last.eyeY))
  record('turnBack',last.turn-s.turn)
 }
 last=s
}
const epsilon=1e-8
for(const [k,v] of Object.entries(data)){
 if(['stepSize','eyeStep','armRatio','shoulder','gripMin'].includes(k))continue
 assert.ok(v<epsilon,k+' '+v)
}
assert(data.stepSize<.024&&data.eyeStep<4&&data.armRatio<1.0001&&data.shoulder<.06)
const context={visible:true,blocked:false,rev:1,seat:true,shelf:true,reduced:false,seq:1,last:5}
const tap={at:16.4,seq:2}
const check=(out,state={},event=tap,t=16.4)=>assert.equal(decision({...context,...state},event,t),out)
check('play',{},null);check('respond')
check('yield',{rev:2});check('yield',{blocked:true});check('yield',{seat:false});check('yield',{shelf:false});check('yield',{visible:false})
check('still',{reduced:true})
check('stale',{seq:2});check('stale',{last:16.1})
check('stale',{},{at:16.5,seq:2});check('stale',{},{at:16,seq:3})
check('busy',{},{at:13.9,seq:2},13.9)
check('busy',{},{at:18.21,seq:3},18.21)
for(let k=1450;k<=1820;k++){
 const hit=k/100
 const before=at(hit,hit),after=at(hit+2.05,hit)
 for(const key of ['line','scan','cursor','eyeX','eyeY','open','turn','reach'])assert(abs(before[key]-after[key])<epsilon,key)
}
for(let k=0;k<=123;k++){
 let t=16.4+k/60
 c.pose(t,null)
 const hands=grips.map(g=>g.world)
 const normal=prop.book.matrixWorld.clone()
 const hit=c.pose(t,16.4)
 assert(normal.equals(prop.book.matrixWorld))
 assert(hands.every((a,i)=>a.equals(grips[i].world)))
 assert(abs(hit.cursor-1.95)<epsilon)
}
for(const row of plan.score.slice(1)){
 let t=row[0]/1000
 const a=at(t-.000001),b=at(t+.000001)
 for(const key of ['x','z','yaw','scan','settle','reach','carry','open','turn','eyeX','eyeY'])assert(abs(a[key]-b[key])<.001,key)
}
for(let k=0;k<=1800;k++){
 let s=at(k/60)
 if(s.carry>0)assert(s.reach===1&&s.settle===1)
 if(s.turn>0&&s.turn<1)assert(s.open===1)
 if(s.t>=25.46)assert(s.reach===0&&s.carry===0&&s.open===0&&s.turn===1)
}
assert.deepEqual(plan.facts.concat(plan.effects,plan.commands),[])
for(let t of [0,16.68,21.25,30]){
 c.render(t,{width:320})
 const buf=Buffer.from(pixels)
 c.render(4,{mode:'wide',width:320});c.render(t,{width:320})
 assert(buf.equals(Buffer.from(pixels)),'seek nondeterminism '+t)
}
console.log(JSON.stringify({data,when,samples:1801,tapOffsets:371,holdFrames:124,boundaries:7,decisions:14,replayFrames:4},null,1))
}
