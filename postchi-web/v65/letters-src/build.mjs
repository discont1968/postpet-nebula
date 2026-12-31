import {buildExpand} from './room-expand/build.mjs';
import {receiverMain,receiverPlaque} from './delivery/receiver.mjs';
import {compareEntry,compareRenderer} from './room-compare/inject.mjs';
import {inserts} from './inserts/legacy.mjs';
import {lettersTemplate} from '../letters-src/template.mjs';
import {printControls,printModule,selectedModule,heartState} from '../icon-src/selected.mjs';
import {build} from "esbuild";
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(p,'utf8');
import {hook,main,buildWear} from './wear/patch.mjs';
const out='dist/letters/';
await buildWear(build,out);
const expandEntry=await buildExpand(build,out);
for(const file of fs.readdirSync('dist/muse-v15')) if(!['app.js','index.html'].includes(file)) fs.cpSync('dist/muse-v15/'+file,out+file,{recursive:true});
fs.mkdirSync(out+'shop',{recursive:true});
for (const file of fs.readdirSync('letters-src/shop')) {
 if (file.endsWith('.webp')) fs.copyFileSync('letters-src/shop/'+file,out+'shop/'+file);
}
const html=lettersTemplate();
fs.copyFileSync('letters-src/gallery.css',out+'gallery.css');
fs.copyFileSync('letters-src/settings.json',out+'settings.json');
await build({loader:{'.css':'text','.wav':'file'},entryPoints:['muse-src/main.js'],bundle:true,minify:true,format:'esm',outfile:out+'app.js',charset:'utf8',plugins:[{name:'study',setup(b){
 hook(b,read);
 inserts(b);
 // L06: only this Web build observes the accepted Nebula interaction.
 compareRenderer(b,src=>{
  const anchor='function touch(t,ctx){';
  if(src.split(anchor).length!==2)throw Error('Check Nebula touch hook');
  return "import {effects as petAudio} from './letters-src/sound/index.js';\n"+
   src.replace(anchor,anchor+"\n  petAudio.hello(cue?.name==='snooze'&&t-lastAttention>=3);");
 });
 b.onResolve({filter:/^pp-selected$/},()=>({path:'pp-selected',namespace:'print'}));
 b.onLoad({filter:/.*/,namespace:'print'},()=>({contents:selectedModule}));
 b.onLoad({filter:/letters-src\/(gallery|panel)\.js$/},x=>({contents:printModule(read(x.path))}));
 b.onLoad({filter:/letters-src\/paper\.css$/},x=>({contents:read(x.path)+'\n'+heartState,loader:'text'}));
 b.onResolve({filter:/^\.\/(behavior|room|chat|live|ride|light|profile|courier)\.js$/},x=>({path:path.resolve(x.path)}));
 b.onLoad({filter:/muse-src\/plaque.js$/},x=>({contents:receiverPlaque(read(x.path))}));
 b.onLoad({filter:/muse-src\/main.js$/},x=>({contents:"import {createHandheld} from '../letters-src/handheld.js';\n"+receiverMain(expandEntry(compareEntry(main(read(x.path)))))+"\nimport {initGallery} from '../letters-src/gallery.js';initGallery();\nimport {initPanel} from '../letters-src/panel.js';initPanel();"}));
 b.onLoad({filter:/muse-src\/family.js$/},x=>({contents:printModule(read('letters-src/board.js'))}));
 b.onLoad({filter:/\/chat.js$/},x=>({contents:read(x.path).replace("const panels=[...root.querySelectorAll('section')]", "const panels=[...root.querySelectorAll('section:not(#post)')]").replace("button')[hit.type]","button')[hit.type===1?2:0]")}));
}}]});
const revision=createHash('sha256').update(fs.readFileSync(out+'app.js')).digest('hex').slice(0,12);
fs.writeFileSync(out+'index.html',printControls(html).replace('app.js?m=settings1','app.js?m='+revision));
