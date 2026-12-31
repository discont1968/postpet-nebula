import test from 'node:test';
import assert from 'node:assert/strict';
import {canView,visible,destination,finishFor} from './devices.js';

test('a preview requires an explicit viewing grant or the demo owner',()=>{
 assert.deepEqual(visible.map(d=>d.id),[1,3,0]);
 const denied=[undefined,{id:0,view:true},{id:2,invited:true},{id:3,view:'true'}];
 assert.deepEqual(denied.filter(canView),[]);
 assert.deepEqual([...denied,{id:1,view:true}].filter(canView).map(d=>d.id),[1]);
});
test('a short flick can land, a slow nudge returns and long drags only advance one',()=>{
 assert.equal(destination(1,3,30,0,240),1);
 assert.equal(destination(1,3,30,.4,240),0);
 assert.equal(destination(0,3,-650,-5,240),1);
 assert.equal(destination(2,3,650,5,240),1);
 assert.equal(destination(1,3,5,10,240),1);
});
test('no overshoot past the first, last or only model',()=>{
 assert.equal(destination(0,3,110,1,240),0);
 assert.equal(destination(2,3,-110,-1,240),2);
 assert.equal(destination(0,1,-110,-1,240),0);
});

test('only permitted guests get a sample finish; the owner uses their shop choice',()=>{
 assert.deepEqual([0,1,2,3,4].map(finishFor),[undefined,'cherry',undefined,'stars',undefined]);
});
