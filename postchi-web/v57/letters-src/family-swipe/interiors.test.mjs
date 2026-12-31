// Run from repository root. Same WASM and camera as the device, fixed sky.
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {makeRoom} from '../../room.js';
import {createInteriors} from './interiors.js';
import {finishFor} from './devices.js';

test('switching finishes at a fixed angle redraws decor and restores home exactly',async()=>{
 globalThis.fetch=async name=>({arrayBuffer:()=>readFileSync('dist/'+name.split('?')[0])});
 globalThis.ImageData=class{constructor(data){this.data=data}};
 const sky=new Proxy({getImageData:()=>({data:new Uint8Array(512*512*4)})},
  {get:(o,k)=>o[k]??(()=>sky)});
 globalThis.document={createElement:()=>({getContext:()=>sky})};
 let frame;
 const world=await makeRoom({getContext:()=>({putImageData:f=>frame=f.data.slice()})});
 function render(finish){
  world(0,0,-1,368,false,99,{roomClock:0,visitor:1,createInteriors,finish});
  return frame;
 }
 const home=render(),cherry=render(finishFor(1)),stars=render(finishFor(3));
 const diff=(a,b)=>a.reduce((n,v,i)=>n+(v!==b[i]),0);
 assert(diff(home,cherry)>20000);
 assert(diff(stars,cherry)>20000);
 assert.equal(diff(cherry,render(finishFor(1))),0);
 assert.equal(diff(home,render()),0);
});
