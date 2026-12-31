const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=path.resolve(process.argv[2]||'room-study-out'),qa=path.resolve(process.argv[3]||'room-study-qa');fs.mkdirSync(qa,{recursive:true});
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-precise-memory-info','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-compositing']});
const rows=[];
try{
 for(const [width,height] of [[320,640],[390,844],[440,956]]){
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(18000);
 await p.goto('file://'+path.join(out,'index.html')+'?store=1');await p.evaluate(()=>document.fonts.ready);
 const tap=n=>p.locator('[data-cmd="'+n+'"]').first().tap();
 await tap('item0');await tap('spin0');
 for(const [kind,cmd] of [['static',null],['strip','spin1'],['webgl','spin2']]){
  if(cmd)await tap(cmd);
  await p.waitForTimeout(720);
  const r=await p.evaluate(async()=>{
    const root=document.querySelector('#room').shadowRoot,el=root.querySelector('.turntable'),c=root.querySelector('canvas');
    const n=()=>Number(el?.dataset.frames)||0,init=n();
    const now=performance.now(),start=performance.memory.usedJSHeapSize;
    let frames=0;
    while(performance.now()-now<2500){await new Promise(requestAnimationFrame);frames++}
    const ms=performance.now()-now;
    return {ms:Math.round(ms),fps:+((n()-init)*1000/ms).toFixed(1),raf:+(frames*1000/ms).toFixed(1),heapMiB:+(start/1048576).toFixed(1),width:c?.width||0,height:c?.height||0,gl:c?app.stats():null}
  });
  rows.push({viewportWidth:width,viewportHeight:height,kind,...r});console.log(rows.at(-1));
  if(kind==='webgl'&&width===390)await p.screenshot({path:path.join(qa,'390-spin-angle.png')});
  if(cmd){
   assert.ok(r.fps>0);
   const stop=await p.evaluate(async()=>{
     const root=document.querySelector('#room').shadowRoot,el=root.querySelector('.turntable'),pause=()=>new Promise(r=>setTimeout(r,350));
     const n=()=>Number(el.dataset.frames);let before=n();
     Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));
     await pause();const hidden=n()===before;
     delete document.hidden;document.dispatchEvent(new Event('visibilitychange'));await pause();const resumed=n()>before;
     el.style.transform='translateY(400vh)';await pause();before=n();await pause();const offscreen=n()===before;
     el.style.transform='';await pause();return {hidden,resumed,offscreen};
   });
   assert.deepEqual(stop,{hidden:true,resumed:true,offscreen:true});Object.assign(rows.at(-1),stop)
  }
 }
 await p.evaluate(()=>{window.prev=document.querySelector('#room').shadowRoot.querySelector('.turntable')});await tap('store');
 assert.equal(await p.evaluate(async()=>{const frames=prev.dataset.frames;await new Promise(r=>setTimeout(r,400));return prev.dataset.frames===frames&&!prev.isConnected}),true);
 await p.emulateMedia({reducedMotion:'reduce'});await tap('item0');assert.equal(await p.locator('.turntable').count(),0);
 assert.deepEqual(errors,[]);await p.close();fs.writeFileSync(path.join(qa,'perf.json'),JSON.stringify({chromium:b.version(),rows},null,2))
 }
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
