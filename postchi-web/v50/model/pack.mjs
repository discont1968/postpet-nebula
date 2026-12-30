import fs from 'node:fs';
// Each packet adds interleaved angles, coarse rotation first.
for(const step of [0,4,2,6,1,5,3,7]){
 const parts=[];
 for(let i=step;i<144;i+=8){
 if([0,72,134].includes(i))continue;
 const data=fs.readFileSync('dist/spin/f'+String(i).padStart(3,'0')+'.webp');
 const prefix=Buffer.alloc(5);
 prefix[0]=i;prefix.writeUInt32LE(data.length,1);parts.push(prefix,data);
 }
 fs.writeFileSync('dist/spin/turn'+step+'.bin',Buffer.concat(parts));
}
