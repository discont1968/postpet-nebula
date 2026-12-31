const {chromium,webkit}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),http=require('node:http');
const wk=process.argv[2]==='wk',outDir=path.resolve(process.argv[3]||'../qa'),ref=path.resolve(process.argv[4]||'../before'),dir=path.resolve('dist/letters');
const ext={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2','.webp':'image/webp','.wasm':'application/wasm','.wav':'audio/wav','.json':'application/json'};
let base;
const server=http.createServer((req,res)=>{
 const name=new URL(req.url,'http://localhost').pathname,root=name.startsWith('/base/')?ref:dir;
 if(['/paper/logo.svg','/reference-r01/device.svg'].includes(name)){res.setHeader('Content-Type','image/svg+xml');fs.createReadStream('dist'+name).pipe(res);return}
 const sub=name.replace(/^\/(letters|base)\//,'');
 const f=path.resolve(root,sub||'index.html');
 if(!f.startsWith(root+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){console.log('MISSING',name);res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',ext[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(res)
});
const launch=async()=>wk?webkit.launch({executablePath:process.env.WK||path.resolve('../runtime/webkit-2336/pw_run.sh')}):chromium.launch({executablePath:process.env.CHROMIUM||path.resolve('../runtime/chromium'),args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-compositing','--enable-precise-memory-info']});
async function page(b,w=390,h=844,reduced=true,active=true,root='letters',dpr=3){
 const p=await b.newPage({...(process.env.RECORD?{recordVideo:{dir:outDir,size:{width:w,height:h}}}:{}),viewport:{width:w,height:h},deviceScaleFactor:dpr,isMobile:true,hasTouch:true,locale:'ja-JP',timezoneId:'Asia/Tokyo',reducedMotion:reduced?'reduce':'no-preference'});
 p.setDefaultTimeout(45000);p.errors=[];
 p.on('pageerror',e=>{console.log('ERROR',e.message.slice(0,180),e.stack?.slice(0,250));p.errors.push(e.message)});
 p.on('console',m=>{if(m.type()==='error'){console.log('ERR',m.text().slice(0,220));p.errors.push(m.text().slice(0,180))}});
 await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 await p.addInitScript(()=>{
   window.audit={rooms:[],draws:0,sounds:0};
   const factory=WebAssembly.instantiate;
   WebAssembly.instantiate=async function(...args){const r=await factory.apply(this,args),e=(r.instance||r).exports;if(e.stars&&e.object)audit.rooms.push(e.memory);return r};
   const put=CanvasRenderingContext2D.prototype.putImageData;
   CanvasRenderingContext2D.prototype.putImageData=function(...args){if(this.canvas.matches('.scene')){audit.draws++;audit.time=performance.now()}return put.apply(this,args)};
   if(window.AudioBufferSourceNode){
    const start=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...args){audit.sounds++;return start.apply(this,args)}
   }
   let i=75;Math.random=()=>((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296)});
 await p.clock.setFixedTime(new Date('2026-12-30T12:00:00Z'));
 const start=Date.now();
 await p.goto(base+'/'+root+'/'+(active?'?roomCompare=1':''),{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>document.querySelector('canvas.scene')?.width===368&&document.querySelector('.stage>canvas')?.width>=1000&&!document.querySelector('.room').hidden);
 await p.evaluate(()=>document.fonts.ready);p.elapsed=Date.now()-start;
 p.shot=async n=>{if(process.env.LIGHT&&!n.includes('FAIL')&&!/(device1|hand1|room1|shell-turn|room-turn)$/.test(n))return;await p.waitForTimeout(190);await p.screenshot({path:path.join(outDir,n+'.png'),scale:'css'})};
 p.tap=async i=>{
   if(typeof i==='string'&&i.startsWith('[data-item=')){
     if(!await p.locator('.lcd-menu.shown').count())await p.tap('.cap-key');
     await p.locator('.lcd-menu.shown').waitFor();await p.waitForTimeout(190)
   }
   const l=p.locator(typeof i==='number'?'[data-probe="'+i+'"]':i).first();
   await l.waitFor();await l.tap({force:wk||String(i).startsWith('[data-item=')})
 };
 p.wait=async size=>p.waitForFunction(w=>document.querySelector('canvas.scene').width===w,size);
 return p
}
async function run(f){
 fs.mkdirSync(outDir,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));server.unref();
 base='http://127.0.0.1:'+server.address().port;const b=await launch();console.log('engine',b.version());
 try{await f(b)}finally{await b.close();server.close()}
}
const digest=async(p,q='canvas.scene')=>p.locator(q).first().evaluate(c=>{
 const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 let h=0;for(let i=0;i<a.length;i++)h=(Math.imul(31,h)+a[i])|0;
 return h
});
const read=async p=>p.evaluate(()=>({rooms:audit.rooms.map(r=>r.buffer.byteLength),sounds:audit.sounds,draws:audit.draws,heap:performance.memory?.usedJSHeapSize,storage:JSON.stringify(localStorage),lcd:document.querySelector('canvas.scene').width,aspect:document.querySelector('.room').style.transform,shell:document.querySelector('.stage > canvas').width,large:document.querySelector('.turn > canvas').width,overflow:document.documentElement.scrollWidth-innerWidth}));
const drag=async(p,q,dx)=>{
 const r=await p.locator(q).first().boundingBox(),x=r.x+r.width*.46,y=r.y+r.height*.56;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+dx,y,{steps:5});await p.mouse.up();await p.waitForTimeout(360)
};
async function menu(p){if(!await p.locator('.lcd-menu.shown').count())await p.tap('.cap-key');await p.locator('.lcd-menu.shown').waitFor()}
async function swap(p,i){
 const time=await p.evaluate(()=>performance.now());
 await p.tap(i);
 await p.waitForFunction(t=>audit.time>=t,time);
 await p.waitForTimeout(88);
 assert.equal(await p.locator('[data-probe="'+i+'"]').getAttribute('aria-pressed'),'true')
}
module.exports={run,page,digest,read,drag,swap,menu,wk,assert};
