const {chromium,webkit}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=path.resolve(process.argv[2]||'room-study-out'),qa=path.resolve(process.argv[3]||'room-study-qa');
fs.mkdirSync(qa,{recursive:true});
const KEY='postchi:experiment:h03:fixture-owner:room-1:v1';
let url;
const wk=process.argv[4]==='webkit';
const server=require('node:http').createServer((req,res)=>{
 const p=new URL(req.url,'http://127.0.0.1').pathname;
 let file=path.resolve(out,'.'+p);
 if(!file.startsWith(out+'/')){res.writeHead(404).end();return}
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)){res.writeHead(404).end();return}
 res.setHeader('Content-Type',({'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.woff2':'font/woff2','.webp':'image/webp'})[path.extname(file)]||'application/octet-stream');
 fs.createReadStream(file).pipe(res);
});
const browserOpts={executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-compositing']};
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));server.unref();
 url='http://127.0.0.1:'+server.address().port+'/letters/room-study';
 const browser=wk?await webkit.launch(process.env.WK?{executablePath:process.env.WK}:{}):await chromium.launch(browserOpts);
 console.log(process.argv[4],browser.version());
 async function run(width,height){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:2,isMobile:true,hasTouch:true,locale:'ja-JP'});
  page.setDefaultTimeout(25000);
  const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
  const loc=n=>page.locator('[data-cmd="'+n+'"]').first(),shot=async n=>{await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(140);await page.screenshot({path:path.join(qa,width+'-'+n+'.png')})};
  const tap=async n=>{try{await loc(n).tap()}catch(e){throw Error(width+' '+n+' '+errs.join(',')+e.message.slice(0,350))}};
  const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);
  const checkFit=async()=>assert.equal(await page.locator('main').evaluate(el=>el.scrollWidth<=el.clientWidth+1),true);
  try{
   await page.goto(url);await page.evaluate(()=>{localStorage.setItem('wallet','1200');localStorage.setItem('other','test')});
   const canvas=page.locator('.stage canvas');
   const snap=async(id,mode,num,span=13.875)=>{
    await canvas.waitFor({timeout:5000});await checkFit();
    assert.equal(await canvas.getAttribute('data-room'),String(mode));
    assert.equal(await canvas.getAttribute('data-cast'),String(num));
    assert.equal(await canvas.getAttribute('data-span'),String(span));
    await shot(id);
    if(width===390)await canvas.screenshot({path:path.join(qa,id+'.png')});
    const v=await canvas.evaluate(el=>el.toDataURL());assert.ok(v.length>11000);
    return v
   };
   const initial=await snap('stars',2,1);
   await tap('scale');await snap('close',2,1,9.25);await tap('scale');
   await tap('room0');await snap('original',0,1,9.25);
   await tap('scale');await snap('matched',0,1);
   await tap('room1');await snap('h02',1,1);
   await tap('cast');await snap('h02party',1,4);
   await tap('room2');await snap('party',2,4);
   await tap('scale');await tap('scale');await snap('guests',2,4,9.25);await tap('scale');
   await tap('time');await snap('noon',2,4);await tap('time');await tap('cast');
   assert.equal(await snap('back',2,1),initial);
   await tap('edit');await tap('slot0');await tap('pick8');await tap('rotate');await tap('move2');
   await snap('moved',2,1);await tap('undo');await tap('cancel');await tap('edit');await tap('home');
   assert.equal(await snap('cancel',2,1),initial);
   await tap('edit');await tap('slot1');await tap('pick9');await tap('remove');await tap('save');
   await page.reload();await snap('removed',2,1);
   await tap('edit');await tap('slot1');await tap('pick9');await tap('save');
   assert.equal(await snap('restore',2,1),initial);
   assert.deepEqual(await page.evaluate(()=>[localStorage.wallet,localStorage.other,localStorage.length]),['1200','test',3]);
   assert.deepEqual(errs,[]);console.log('PASS',width,height,'compare, cast, lighting, restore, identical after cancel');
  }catch(e){console.error(errs);throw e}
finally{await page.close()}
 }
 try{
  for(const p of [[390,844],[320,640],[440,956]]){if(!process.argv[5]||Number(process.argv[5])===p[0])await run(...p)}
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
