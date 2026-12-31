import assert from 'node:assert/strict';
import {faces,props,createLife,riding,situation,phases} from '../behavior.js';
let seed=27;
const rng=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
const now=Date.parse('2026-12-29T17:00:00+09:00');
const family={joined:true,pending:true,type:0,due:20261231,name:'家族でびっくりドンキー',place:'びっくりドンキー'};
const task={type:2,name:'旅行代金',pending:true,due:20261230};
const today={...family,due:20261229};
assert.equal(situation(now,[family]).kind,'later');
assert.equal(situation(now,[family,task]).kind,'task');
assert.equal(situation(now,[today,task]).kind,'today');
assert.equal(situation(now,[{...today,joined:false}]).kind,'quiet');
assert(!situation(now,[{...today,joined:false}]).canSample);
assert(!situation(now,[{...today,due:20261228}]).canSample);
assert.equal(situation(now,[{type:1,active:true,name:'展覧会',due:20270101}]).kind,'interest');
assert.equal(situation(now,[family],'plan').kind,'today');
assert.match(situation(now,[family],'plan').message,/どうなった/);
assert.equal(situation(Date.parse('2026-12-30T15:00Z'),[family]).phase,'late');
assert.equal(situation(Date.parse('2026-12-30T14:59Z'),[family]).kind,'tomorrow');
assert.equal(situation(Date.parse('2026-12-30T15:00Z'),[family]).kind,'today');
const trip={joined:true,confirmed:true,vehicle:'model3',start:50,end:200};
for(const t of [0,49,50,51,199,200,201])assert.equal(riding(trip,t),t>=50&&t<200);
for(const patch of [{joined:false},{confirmed:false},{vehicle:'walk'},{start:NaN},{end:null},{start:'お昼'}])assert(!riding({...trip,...patch},55));
assert.equal(situation(0,[],'auto',trip).kind,'soon');
assert(!situation(0,[],'auto',{...trip,confirmed:false}).near);
const actions=new Set(),held=new Set();
for(const [i,preview] of [...phases,'plan'].entries()){
 const runner=createLife(rng),ctx=situation(now,[family],preview);
 let prev,carrying=false;
 for(let t=0;t<360;t+=1/30){
  const p=runner.sample(t,t,t*.3,99,false,ctx);
  if(!prev)assert.equal(p.action,['stretch','play','tea','read','snooze','eager'][i]);
  for(const [k,v] of Object.entries(p))if(typeof v==='number')assert(Number.isFinite(v),k);
  if(prev)assert(Math.hypot(p.x-prev.x,p.z-prev.z)<.08);
  assert(faces.includes(p.face)&&props.includes(p.prop));
  assert(p.grip>=0&&p.grip<=1);
  if(p.grip>.12)held.add(p.prop);
  if(p.action==='receive')carrying=true;
  if(p.action==='deliver')carrying=false;
  if(carrying&&p.action!=='receive')assert.equal(p.prop,'letter');
  actions.add(p.action);prev=p;
 }
}
assert.deepEqual([...held].sort(),['book','cup','letter']);
for(const k of ['walk','read','receive','deliver','stars','hello','check','friend','groom','snooze','stretch','play','tea','chat','eager'])assert(actions.has(k),k);
const sim=createLife(rng),late=situation(now,[],'late');
const act=t=>sim.sample(t,t,0,99,false,late);
act(0);
assert.match(sim.touch(1,late),/んにゅ/);
assert.match(sim.touch(2,late),/もっと/);
assert.match(sim.touch(3,late),/くすぐったい/);
sim.visit('receive',1);
const seq=[];
for(let t=1;t<26;t+=.05){
 const p=act(t);if(p.action!=='walk'&&seq.at(-1)!==p.action)seq.push(p.action);
 if(p.action==='receive')sim.visit('read',t);
}
assert.deepEqual(seq.slice(0,4),['snooze','receive','deliver','read']);
console.log('6 scenarios x 6 minutes, '+actions.size+' actions, day rollover, RSVP, deadlines, trip boundaries, taps and interrupted delivery passed.');
