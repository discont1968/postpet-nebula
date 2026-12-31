// Run from the checkout root with Node after rebuilding room.wasm.
// Stub the browser's star texture, but exercise the actual rigs and renderer.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeRoom} from '../room.js';
globalThis.fetch=async name=>({arrayBuffer:()=>readFileSync('dist/'+name.split('?')[0])});
globalThis.ImageData=class{constructor(data,w,h){assert.equal(data.length,w*h*4);this.data=data}};
let pixels;
const sky=new Proxy({
 getImageData:()=>({data:new Uint8Array(512*512*4)}),
 createLinearGradient:()=>sky,createRadialGradient:()=>sky
},{get:(ctx,key)=>ctx[key]??(()=>{})});
globalThis.document={createElement:()=>({getContext:()=>sky})};
const render=await makeRoom({getContext:()=>({putImageData:f=>pixels=f.data})});
const views=new Set();
for(let i=0;i<16;i++){
 const points=render(i*.25,i*Math.PI/8,0,474,true,.25*i);
 assert.equal(points.length,0);
 let samples=0;
 for(let j=0;j<pixels.length;j+=16)if(pixels[j+1]<200)samples++;
 assert(samples>2000);
 views.add(samples);
}
assert(views.size>10);
for(const [i,t] of [0,1,4,8,9.7,10.49,10.62,11.2,13.6,15,21,29,35,42,0,5,10].entries()){
 const points=render(t,i*.4,i%4,[368,480,920,920][i%4]);
 assert.equal(points.length,4);
 for(const {x,y,r,h} of points)assert(x>0&&x<1&&y>0&&y<1&&r>0&&h>0);
}
console.log('Passed studio rotation, touch reaction, four anchors, delivery and room cycle.');
for(const face of ['neutral','happy','curious','talk','surprise','sleepy']){
 for(const prop of ['none','letter','book','cup','ride']){
  render(1,.2,0,420,true,99,{prop,face,ride:prop==='ride'});
  assert(pixels.some((v,i)=>i%4===1&&v<128));
 }
 assert.equal(render(2,0,0,420).length,4)
}
console.log('Passed all 30 studio combinations and return from driver seat.');
