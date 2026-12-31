// Run from the v41 root with node letters-src/charm-study/test-eyelet.mjs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {assembly,screw,strand,suspend,clearance,planes} from './eyelet.js';
import {Rig,paths} from './pendulum.js';
import {fit,state,rig} from './fittings.js';

const buf=gunzipSync(readFileSync('dist/letters/mesh.gzdata'));
const xyz=new Float32Array(buf.buffer,buf.byteOffset+8,buf.readUInt32LE()*3);
for(const [slope,...limits] of planes){
 for(let k=0;k<xyz.length;k+=3){
  if(xyz[k]<=.53)continue;
  const support=xyz[k]+slope*xyz[k+1],z=Math.abs(xyz[k+2]);
  assert(support<=limits[0]&&support+.6*z<=limits[1]&&support+z<=limits[2]);
 }
}
let maxTurn=0;
assert.equal(state.view,4);assert.equal(state.short,true);
let poses=0,minClear=Infinity,minFree=Infinity,minLeft=Infinity,minNeighbor=Infinity;
for(const view of [1,2,3,4]){
 for(const count of [0,1,2,3]){
  const {line,balls}=strand(1.5,view,count);
  assert(Math.abs(line.getLength()-paths[1.5].length)<1e-6);
  assert.equal(balls.length,30);
  for(let i=0;i<30;i++){
   const chord=balls[i].distanceTo(balls[(i+1)%30]);
   const prev=balls[(i+29)%30],next=balls[(i+1)%30];
   if(Math.min(prev.length(),balls[i].length(),next.length())>.055){
    const turn=balls[i].clone().sub(prev).angleTo(next.clone().sub(balls[i]))*180/Math.PI;
    maxTurn=Math.max(turn,maxTurn);
    assert(turn<25);
   }
   // Two terminals can join within the clasp. Free beads must not overlap.
   if(balls[i].length()>.05&&balls[(i+1)%30].length()>.05){
    minNeighbor=Math.min(minNeighbor,chord);
    assert(chord>=.048);
   }
  }
  for(const scale of [1,2,3]){
   const model=assembly(1.5,view,scale,count,true);
   const spec=screw(scale,true),r=new Rig();
   assert.equal(model.pendants.length,count);
   assert(spec.seat.y+spec.tip>.0162*scale);
   assert(spec.seat.y+spec.tip<.139*scale);
   for(const {hinge,g} of model.pendants){
    const eye=g.children.find(m=>m.userData.kind==='eye');
    for(const p of balls){
     const v=p.clone().sub(hinge.position).applyQuaternion(hinge.quaternion.clone().invert()).sub(eye.position).applyQuaternion(eye.quaternion.clone().invert());
     const free=Math.hypot(Math.hypot(v.x,v.y)-spec.radius,v.z)-spec.wire-.024;
     minFree=Math.min(minFree,free);
    }
   }
   for(let i=0;i<=48;i++){
    const yaw=i*Math.PI/12;
    if(i>=24){
     if(i<36)r.push(i<30?.55:-.52,i<30?-.17:.1);
     r.advance(1/12,count,1.5,scale);
    }
    suspend(model,{view,count,scale,finish:i%3},r,yaw);
    for(const {body,hinge,g} of model.pendants){
     const eye=g.children.find(m=>m.userData.kind==='eye');
     const inverse=eye.matrixWorld.clone().invert().multiply(model.joint.matrixWorld);
     assert(balls.some(p=>p.distanceTo(hinge.position)<1e-8));
     for(const p of balls){
      const v=p.clone().applyMatrix4(inverse);
      const distance=Math.hypot(Math.hypot(v.x,v.y)-spec.radius,v.z)-spec.wire-.024;
      minFree=Math.min(minFree,distance);
     }
     const gap=clearance(body);
     minClear=Math.min(minClear,gap);
     assert(gap>0,JSON.stringify({view,count,scale,i,gap}));
     const m=body.matrixWorld.elements,p=body.geometry.attributes.position.array;
     for(let k=0;k<p.length;k+=3)minLeft=Math.min(minLeft,m[0]*p[k]+m[4]*p[k+1]+m[8]*p[k+2]+m[12]);
    }
    poses++;
   }
   for(let i=0;i<50;i++)r.advance(.1,count,1.5,scale);
   assert.equal(r.moving,false);
   Object.assign(state,{view,count,scale});
   rig.rest();
   const space=fit(0),parts=[];
   space.traverseVisible(m=>{if(m.userData.kind)parts.push(m.userData.kind)});
   for(const kind of ['eye','stem','thread','body'])assert.equal(parts.filter(k=>k===kind).length,count);
   assert.equal(parts.filter(k=>k==='bead').length,30);
  }
 }
}
assert(minFree>0);
assert(minLeft>.53);
console.log({maxTurn,poses,minClear,minFree,minLeft,minNeighbor,shellVertices:xyz.length/3});
