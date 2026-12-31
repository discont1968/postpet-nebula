import {studio} from './rig.js'
import {Vector3 as V} from 'three'
import assert from 'node:assert/strict'
const c=await studio({getContext(){return {}}})
let stats={},times={},t
function worst(k,v){if(!(k in stats)||v>stats[k]){stats[k]=v;times[k]=t}}
const {abs,min}=Math,p=new V(),q=new V()
function probe(object,fn){
 object.traverseVisible(o=>{
  if(!o.form||o.form.mode===3)return
  const {v,n}=o.form
  for(let i=v*6;i<(v+n)*6;i+=6)fn(p.fromArray(c.api.geometry,i).applyMatrix4(o.matrixWorld))
 })
}
// Head/arm vertices against the bent paper strips through the active page turn.
// Detect the facing side of the strip as well as physical intersection.
for(let k=1234;k<=1318;k++){
 t=k/60
 const s=c.pose(t,16.4)
 const inv=c.prop.sheet.map(o=>o.matrixWorld.clone().invert())
 for(const [key,obj] of [['head',c.j.head],['arms',c.arms]])probe(obj,a=>{
  if(a.y>.99||a.y<.24||a.z<.33||a.z>1.1)return
  for(const m of inv){
   const b=q.copy(a).applyMatrix4(m)
   worst(key,min(.0145-abs(b.x-.014),.216-abs(b.y),.0025-abs(b.z+.00075)))
  }
 })
 for(let i=0;i<11;i++){
  const m=c.prop.sheet[i].matrixWorld,n=c.prop.sheet[i+1].matrixWorld
  worst('seam',p.set(.028,0,0).applyMatrix4(m).distanceTo(q.set(0,0,0).applyMatrix4(n)))
 }
}
console.log(JSON.stringify({stats,times,samples:85}))
assert(stats.head<0&&stats.arms<0&&stats.seam<1e-8)
