import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {menuIcon} from './letters-src/menu-icon.js';
import {pressPose,rotateTriples} from './letters-src/press-pose.js';
const raw=p=>readFileSync(new URL(p,import.meta.url));
const lines=raw('SHA256SUMS').toString().trim().split('\n');
assert.equal(lines.length,6);
for(const line of lines){
 const [h,p]=line.split('  ');
 assert.equal(createHash('sha256').update(raw(p)).digest('hex'),h);
}
const keys=['mail','book','heart','people','wallet'];
assert.equal(new Set(keys.map(menuIcon)).size,5);
for(const k of keys)assert.equal(menuIcon(k).match(/<path /g).length,2);
assert.equal(pressPose([0,0,0,0,1]),null);
for(const i of [0,1,2]){
 const m=pressPose([i,1,0,0,1]),v=[1,2,3];
 assert.ok(Math.abs(Math.atan2(-m[1],m[0])*180/Math.PI-(i-1)*.65)<.05);
 rotateTriples(v,m);
 assert.ok(Math.abs(Math.hypot(...v)-Math.sqrt(14))<1e-8);
}
const wav=raw('letters-src/sound/l02.wav');
assert.equal(wav.readUInt32LE(24),48000);
assert.equal(wav.readUInt16LE(22),1);
assert.equal(wav.readUInt16LE(34),16);
const clips=JSON.parse(raw('letters-src/sound/clips.json'));
assert.equal(Object.keys(clips).length,19);
let n=0;
for(const [i,len] of Object.values(clips)){assert.equal(i,n);assert.ok(len>0);n+=len}
assert.equal(44+2*n,wav.length);
console.log('PASS 6 assets, 5 glyphs, 3 press transforms and 19 PCM ranges');
