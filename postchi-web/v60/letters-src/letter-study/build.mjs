// Run from the Postchi checkout root. No dependencies and no edits to the existing build.
import fs from 'node:fs';
import path from 'node:path';
const read=f=>fs.readFileSync(f,'utf8');
const src=f=>read('letters-src/letter-study/'+f);
const base='dist/letters/';
const assets=['frost-grain.svg','art/rag.svg','art/press.svg','art/stamps.webp','art/B.webp','art/E.webp','shop/postchi-c.webp','regular-ui.woff2','regular-extra.woff2','bold-ui.woff2','bold-extra.woff2'];
const types={svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'};
const iconBlock=read('letters-src/gallery.js').match(/const icons=\{[\s\S]*?\n\};/)?.[0];
if(!iconBlock)throw Error('Check gallery icons');
const style=read(base+'line-seed.css')+'\n'+read(base+'product.css').split('\n}')[0]+'\n}\n'+read('letters-src/paper.css').replace(':host','body')+'\n'+src('layout.css')+src('prints.css')+src('month.css');
const code=['"use strict";',iconBlock,read('letters-src/postage.js'),src('model.mjs'),src('samples.mjs'),src('receipt.mjs'),src('exposure.mjs'),src('scene.mjs'),src('prints.js'),src('month.js'),src('ui.js')].join('\n').replace(/^export /gm,'');
const make=portable=>{
 let doc=src('index.html').replace('/*STYLE*/',()=>style).replace('/*CODE*/',()=>code);
 // Only the hosted study has a normal Postchi entry on the same origin.
 if(!portable)doc=doc
  .replace('<h1>', '<h1><a href="/letters/" aria-label="Postchi 通常画面へ戻る" style="display:flex;align-items:center;gap:7px;min-height:44px;text-decoration:none;color:var(--ink)"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 6 9l6 6"/></svg>')
  .replace('</h1>', '</a></h1>')
  .replace('</section>', '<a href="/letters/" style="display:flex;align-items:center;justify-content:center;min-height:44px;color:var(--blue);font-size:14px">通常画面へ</a></section>');
 for(const file of assets){
  if(!doc.includes(file))throw Error('Missing dependency '+file);
  if(file.endsWith('.svg')){
    const tile=fs.readFileSync('letters-src/letter-study/'+path.basename(file,'.svg')+'.png');
    doc=doc.replaceAll(file,'data:image/png;base64,'+tile.toString('base64'));continue;
  }
  const data=fs.readFileSync(base+file);
  const url=portable?'data:'+types[file.split('.').pop()]+';base64,'+data.toString('base64'):'/letters/'+file;
  doc=doc.replaceAll(file,url);
 }
 if(portable)doc+='\n<!--\n'+read(base+'OFL.txt')+'\n-->\n';
 return doc;
};
if(process.argv[2]==='--portable'){
 const out=path.resolve(process.argv[3]||'.','Postchi-M02.html');fs.writeFileSync(out,make(true));
}else fs.writeFileSync(base+'letter-study.html',make(false));
