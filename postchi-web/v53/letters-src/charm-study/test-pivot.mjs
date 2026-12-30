// Postchi isolated fitting room. Run directly with node.
import assert from 'node:assert/strict';
import {Rig} from './pendulum.js';
import {assembly,suspend} from './eyelet.js';

function trace(mode,count,finish){
 const r=new Rig(),m=assembly(1.5,4,3,count,true);
 const state={view:4,count,scale:3,finish};
 if(mode)r.mode=mode;
 const data=[],start=[],matrices=()=>m.pendants.map(p=>p.body.matrixWorld.elements.slice());
 let prev=-24,peak=0;
 for(let i=0;i<96;i++){
  const angle=i<=7?-24+69*i/7:i<=11?45:i<=20?45-71*(i-11)/9:-26;
  const dx=(angle-prev)*Math.PI/180,dy=i>0&&i<=7?-.018:i>11&&i<=20?.016:0;
  prev=angle;
  if(dx||dy)r.push(dx,dy);
  r.advance(.05,count,1.5,3);
  suspend(m,state,r,angle*Math.PI/180);
  if(!i)start.push(...matrices());
  if(i>20)peak=Math.max(peak,...r.axes.slice(2,2+count).map(x=>Math.abs(x.q)));
  data.push({arm:r.axes[0].q,depth:r.axes[1].q,hinges:m.pendants.map(p=>p.g.rotation.z)});
 }
 assert(!r.moving);
 assert(r.axes.every(a=>a.q===0&&a.v===0));
 if(count)assert(peak>.001);
 return {data,start,end:matrices()}
}
for(const count of [0,1,2,3]){
 assert.deepEqual(trace(null,count,0),trace('natural',count,0));
 const old=trace('classic',count,0);
 for(const mode of ['light','natural']){
  const next=trace(mode,count,0),other=trace(mode,count,1);
  assert.deepEqual(next.start,old.start);
  assert.deepEqual(next.end,old.end);
  if(count){
   assert.notDeepEqual(next.data,old.data);
   assert.notDeepEqual(next.data,other.data);
  }
  for(let i=0;i<20;i++){
   assert.equal(next.data[i].arm,old.data[i].arm);
   assert.equal(next.data[i].depth,old.data[i].depth);
  }
 }
}
console.log('0–3 pendants: identical rest, shared chain, material response, stop, reversal and decay OK');
