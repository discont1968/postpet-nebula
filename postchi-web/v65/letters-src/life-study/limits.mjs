// Offscreen only. Locked seat, original D02 table. Roll a candidate card in the live actor frame.
import {studio} from './rig.js'
import {frame,table,chairs,center,W,floor} from './d02/score.js'
import {assemble} from './d02/assemble.js'
import {apply} from './d02/rig.js'
import {Vector3 as V, Matrix4} from 'three'
import {courier} from '../../courier.js'
import {makeRoom} from './room.js'
import assert from 'node:assert/strict'
const canvas={getContext(){return {canvas,putImageData(){}}}}
const room=await makeRoom(canvas)
const cast=[0,1,2,3].map(()=>courier(room))
const armLength=new V(86-153,267-351,376-57).length()*.00206
const protraction=.0583
for(const count of [2,4]){
 const m={count,armLength,protraction,locked:0,frames:0,worstRatio:0,bestRatio:100,edge:100,minY:100}
 for(let k=0;k<=60;k++){
  const t=12.55+k/60
  const s=frame(t,count,'cards')
  apply(s,cast);room.actors.updateMatrixWorld(true)
  const j=cast[0].joints, yaw=chairs[0].yaw
  const alpha=Math.PI*(.5-.5*Math.cos(Math.PI*k/60))
  const height=.012*Math.abs(Math.cos(alpha))+.148*Math.sin(alpha)
  const card=new Matrix4().makeRotationY(yaw).multiply(new Matrix4().makeRotationZ(alpha))
  card.setPosition(W(center[0])-.58*Math.sin(yaw),table.height+height,W(center[1])-.58*Math.cos(yaw))
  for(const x of [-.148,.148])for(const y of [-.012,.012])for(const z of [-.21,.21]){
   const p=new V(x,y,z).applyMatrix4(card)
   m.minY=Math.min(m.minY,p.y-table.height)
   m.edge=Math.min(m.edge,table.topRadius*Math.cos(Math.PI/24)-Math.hypot(p.x-W(center[0]),p.z-W(center[1])))
  }
  const anchor=new V(.148,0,-.21).applyMatrix4(card)
  const origin=new V(153,351,57).applyMatrix4(j.hips.matrixWorld)
  const ratio=(origin.distanceTo(anchor)-protraction)/armLength
  m.bestRatio=Math.min(m.bestRatio,ratio);m.worstRatio=Math.max(m.worstRatio,ratio)
  if(ratio<=1)m.locked++
  m.frames++
 }
 console.log(JSON.stringify(m));assert(m.minY>=-1e-6&&m.edge>0)
}
const c=await studio(canvas)
const stats={samples:0,minFurniture:100,minBoundary:100,tailToFixture:100}
for(let k=0;k<=1800;k++){
 const t=k/60,s=c.pose(t,16.4)
 c.cat.scene.traverseVisible(o=>{
  if(!o.form||o.form.mode===3)return
  const v=new V()
  for(let i=o.form.v;i<o.form.v+o.form.n;i+=1){
   v.fromArray(c.api.geometry,i*6).applyMatrix4(o.matrixWorld)
   const x=(v.x+1.95)/.75+6,z=(v.z+.25)/.75+6
   stats.minBoundary=Math.min(stats.minBoundary,x,z,12-x,12-z)
   for(const [a,b,w,h] of floor){
    const d=Math.max(Math.abs(x-a)-w/2,Math.abs(z-b)-h/2)
    stats.minFurniture=Math.min(stats.minFurniture,d)
    if(o.parent===c.j.tail)stats.tailToFixture=Math.min(stats.tailToFixture,d)
   }
  }
 })
 stats.samples++
}
console.log(JSON.stringify(stats))
assert(stats.minBoundary>0&&stats.minFurniture>0)
