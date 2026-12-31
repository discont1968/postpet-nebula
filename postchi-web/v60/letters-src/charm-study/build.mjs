import fs from 'node:fs';
import {build} from 'esbuild';
const src='letters-src/charm-study/',dest='dist/letters/charm-study';
const read=p=>fs.readFileSync(p,'utf8');
await build({entryPoints:[src+'study.js'],outfile:dest+'.js',bundle:true,format:'esm',minify:true,charset:'utf8',plugins:[{
 name:'isolated-fittings',setup(b){
  b.onLoad({filter:/\/live\.js$/},args=>{
   let s=read(args.path);
   if(!s.includes('draw(2);')||!s.includes('function render(t,key'))throw Error('Check trial renderer');
   s="import {mount,shellCache,detail} from './letters-src/charm-study/draw.js';\n"+s.replace('-p.z/2.', '-p.z/3.').replace('ctx.drawImage(output,0,0);','ctx.drawImage(output,0,0);cache.project(t,a,output,hardwarePass,transfer);').replace('function render(t,key','const hardwarePass=mount(gl,program),cache=shellCache(gl,W);function render(t,key').replace('gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);','if(detail()){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);}else if(!cache.reuse(t,a.fb)){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);').replace('draw(2);','draw(2);cache.save(t,a.fb)}if(detail())hardwarePass(t);');
   return {contents:s};
  })
 }
}]});
fs.writeFileSync(dest+'.html',read(src+'index.html').replace('/*study*/',()=>read(src+'study.css')));
