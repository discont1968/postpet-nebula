// Optional benchmark asset. Produce from the same Three geometry, never from a warped still.
const fs=require('node:fs'),{chromium}=require('playwright'),{build}=require('esbuild');
(async()=>{
 const dir='letters-src/room-study/';
 const js=await build({entryPoints:[dir+'scene.js'],bundle:true,globalName:'R',format:'iife',write:false});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage();page.on('console',msg=>console.log(msg.text().slice(0,100)));
 await page.setContent('<div style="width:160px;height:179px"></div>');
 await page.addScriptTag({content:js.outputFiles[0].text});
 const data=await page.evaluate(async()=>{
 const studio=R.makeStudio();studio.setup(document.querySelector('div'),0);
 const c=document.createElement('canvas');c.width=220*16;c.height=246*12;
 const g=c.getContext('2d');g.imageSmoothingQuality='high';
 for(let i=0;i<192;i++){
  studio.frame(i*Math.PI/96-.25);
  g.drawImage(studio.canvas,(i%16)*220,Math.floor(i/16)*246,220,246);
 }
 return c.toDataURL('image/webp',.945).split(',')[1]
 });
 fs.writeFileSync(dir+'assets/chair.webp',Buffer.from(data,'base64'));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
