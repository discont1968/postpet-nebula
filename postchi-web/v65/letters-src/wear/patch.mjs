// Build-time hooks only for /letters/. Fail closed if the v56 renderer changes.
import fs from 'node:fs';
export function hook(build,read){
 function inject(path,changes){
  let code=read(path);
  for(const [find,add] of changes){
   if(code.split(find).length!==2)throw Error('Review v56 hook '+find);
   code=code.replace(find,()=>add);
  }
  return code;
 }
 build.onLoad({filter:/\/live\.js$/},x=>({contents:
  "import {wear} from './letters-src/wear/control.js';\n"+inject(x.path,[
    ['return (canvas,t,key,color,pose)=>{\n if(gl.isContextLost()', 'wear.bind({gl,W,program,a,b,output,transfer,pressPose});\n return (canvas,t,key,color,pose)=>{\n if(gl.isContextLost()'],
    ['console.warn(e);run=cpu();','console.warn(e);wear.lost();run=cpu();']
  ])}));
}
export function main(code){
 for(const [k,v] of [
  ["const key=version+'/'+a+'/'+moving+'/'+cap+'/'+color;", "const self=target===canvas||!hand?.visitor;const key=version+'/'+a+'/'+moving+'/'+cap+'/'+color+'/'+wear.revision+'/'+self;"],
  ['cache.set(target,key);\n }','cache.set(target,key);\n }\n if(ready)wear.draw(target,t,cap,self,reduced);'],
  ['object.style.opacity=1-alpha;', 'object.style.opacity=1-alpha;wear.sync(object);']
 ]){
  if(code.split(k).length!==2)throw Error('Review v56 hook '+k);
  code=code.replace(k,v);
 }
 return "import {wear} from '../letters-src/wear/control.js';\n"+code;
}
export async function buildWear(build,out){
 const src='letters-src/wear/';
 fs.cpSync(src+'models',out+'models',{recursive:true});
}
