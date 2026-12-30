const {chromium,webkit}=require('playwright'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=path.resolve(process.argv[2]||'room-study-out'),qa=path.resolve(process.argv[3]||'room-study-qa');
fs.mkdirSync(qa,{recursive:true});
const KEY='postchi:experiment:h01:fixture-owner:room-1:v1';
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
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:true,hasTouch:true,locale:'ja-JP'});
  page.setDefaultTimeout(25000);
  const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
  const loc=n=>page.locator('[data-cmd="'+n+'"]').first(),shot=async n=>{await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(140);await page.screenshot({path:path.join(qa,width+'-'+n+'.png')})};
  const tap=async n=>{try{await loc(n).tap()}catch(e){throw Error(width+' '+n+' '+errs.join(',')+e.message.slice(0,350))}};
  const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);
  const checkFit=async()=>assert.equal(await page.locator('main').evaluate(el=>el.scrollWidth<=el.clientWidth+1),true);
  try{
   await page.goto(url);await page.evaluate(()=>{localStorage.setItem('wallet','1200');localStorage.setItem('other','test')});
   await shot('before');assert.equal(await page.locator('.stage canvas').count(),1);assert.equal(await page.locator('.return').getAttribute('href'),'/letters/');await checkFit();
   await tap('visit');assert.equal(await loc('edit').count(),0);assert.equal(await loc('store').count(),0);
   await shot('visit');await tap('mine');await tap('store');await checkFit();await shot('store');
   const main=page.locator('main');
   const top=await main.evaluate(e=>{e.scrollTop=72;return e.scrollTop});
   await page.setViewportSize({width,height:height-52});await page.waitForTimeout(200);
   assert.ok(Math.abs((await main.evaluate(e=>e.scrollTop))-top)<=1);
   await page.setViewportSize({width,height});await main.evaluate(e=>e.scrollTop=0);
   console.log('scroll',width,top);
   await tap('item0');await shot('rotating');await page.waitForFunction(()=>Number(document.querySelector('#room').shadowRoot.querySelector('.turntable')?.dataset.frames)>1);
   await tap('spin0');await shot('static');await tap('spin1');await shot('strip');
   await tap('trial');await checkFit();await shot('trial');
   for(let i=0;i<5;i++)await tap('protect'+i);
   await tap('move1');await tap('rotate');await tap('undo');await tap('cancel');
   assert.equal(await state(),null);await tap('store');
   await tap('item2');await tap('trial');await tap('move1');await tap('rotate');await tap('save');await shot('confirm');
   await tap('resume');await tap('save');await tap('buy');let s=await state();
   assert.equal(s.revision,1);assert.ok(s.owned.includes(2));assert.equal(s.placements[1].id,2);
   await tap('edit');await tap('slot0');await tap('pick0');await tap('move3');await tap('rotate');await tap('save');
   s=await state();assert.equal(s.placements[3].id,0);assert.equal(s.placements[3].turn,2);assert.equal(s.placements[0],null);
   await tap('edit');await tap('slot3');await tap('pick0');await tap('remove');await tap('save');
   s=await state();assert.ok(s.owned.includes(0)&&s.placements[3]===null);
   await tap('edit');await tap('slot0');await tap('pick0');await tap('save');
   await tap('store');await tap('tab1');await shot('wall');await tap('item4');await tap('trial');await tap('save');await tap('buy');
   await tap('edit');await tap('editTab2');await tap('pick5');await tap('undo');assert.equal(await loc('save').isDisabled(),true);
   await tap('material5');await tap('save');await tap('buy');await page.reload();await shot('after');
   s=await state();assert.equal(s.wall,4);assert.equal(s.floor,5);assert.equal(s.revision,6);
   await tap('store');await tap('tab3');assert.equal(await page.locator('.plate').count(),8);
   await page.emulateMedia({reducedMotion:'reduce'});await tap('item0');assert.equal(await page.locator('.turntable').count(),0);
   await page.goto(url+'?visit=1');assert.equal(await loc('edit').count(),0);assert.equal(await loc('mine').count(),0);
   assert.deepEqual(await state(),s);
   assert.deepEqual(await page.evaluate(()=>[localStorage.wallet,localStorage.other,localStorage.length]),['1200','test',3]);
   assert.deepEqual(errs,[]);await page.locator('.return').tap();await page.waitForURL('**/letters/',{waitUntil:'commit'});
   console.log('PASS',width,height,'6 writes; all screens, motion, visitor and isolation');
  }finally{await page.close()}
 }
 try{
  for(const p of [[390,844],[320,640],[440,956]]){if(!process.argv[5]||Number(process.argv[5])===p[0])await run(...p)}
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
