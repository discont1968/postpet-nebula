const {run,page,digest,read,drag,swap,menu,wk,assert}=require('./harness.cjs');
async function sample(b,w,h){
 let p,step='reference';
 try{
 p=await page(b,w,h,true,false,'base');const baseline=await digest(p),old=await read(p),baseMs=p.elapsed;await p.close();
 step='normal';p=await page(b,w,h,true,false);
 assert.equal(await p.locator('.room-probe').count(),0);assert.equal(await digest(p),baseline);await p.close();
 step='initial';p=await page(b,w,h);const shot=n=>p.shot(w+'-'+n),before=await read(p);
 assert.equal(before.shell,1280);assert.equal(await digest(p),baseline);assert.equal(before.aspect,old.aspect);
 await shot('device0');const shell0=await digest(p,'.stage>canvas');
 const cycles=async n=>p.evaluate(async n=>{
  const times=[];
  for(let i=0;i<n;i++){
   const start=performance.now(),frames=audit.draws;
   document.querySelector('[data-probe="'+(1-i%2)+'"]').click();
   while(frames===audit.draws){if(performance.now()-start>3000)throw Error('no repainted scene');await new Promise(requestAnimationFrame)}
   times.push(audit.time-start)
  }return times
 },n);
 step='repeat';const times=await cycles(20);
 assert.equal(await digest(p),baseline);
 const after=await read(p);assert.deepEqual(before.rooms,after.rooms);assert.equal(after.rooms.length,1);
 assert.equal(before.storage,after.storage);
 await swap(p,1);const star=await digest(p);assert.notEqual(star,baseline);await shot('device1');
 assert.equal(await digest(p,'.stage>canvas'),shell0);assert.equal((await read(p)).aspect,before.aspect);
 await p.tap(2);await shot('line1');await swap(p,0);await shot('line0');await swap(p,1);
 step='hand';await p.tap('.inspect');await p.wait(634);
 assert.equal((await read(p)).large,1280);await shot('hand1');const large=await digest(p,'.turn>canvas');
 await swap(p,0);await shot('hand0');assert.equal(await digest(p,'.turn>canvas'),large);
 await swap(p,1);await p.tap(3);await shot('handClose');await p.tap(3);
 step='turn';const front=await digest(p);
 await drag(p,'.touch-room',w*.14);const side=await digest(p);assert.notEqual(side,front);
 await swap(p,0);await swap(p,1);assert.equal(await digest(p),side);
 step='menu';await p.tap('.cap-key');await p.locator('.lcd-menu.shown').waitFor();
 await p.tap('[data-item="heart"]');await p.tap('.lcd-action');await p.waitForTimeout(130);await shot('pat');
 await p.tap('.cap-key');await p.tap('[data-item="wallet"]');await p.locator('.lcd-wallet:not([hidden])').waitFor();await p.tap('.lcd-wallet button');
 step='other-device';await menu(p);await p.tap('[data-item="people"]');await p.tap('.lcd-action');await p.locator('.playing.guest').waitFor();
 await p.waitForTimeout(300);assert.equal(await p.locator('.room-probe').isVisible(),false);const visitor=await digest(p);await shot('visitor');
 await p.tap('.hand-badge');await p.tap('.lcd-back');await swap(p,0);await p.tap(2);
 await menu(p);await p.tap('[data-item="people"]');await p.tap('.lcd-action');await p.locator('.playing.guest').waitFor();
 await p.waitForTimeout(250);assert.equal(await digest(p),visitor);await p.tap('.hand-badge');await p.tap('.lcd-back');await swap(p,1);
 step='return';await p.tap('dialog.device .close');await p.wait(368);await p.tap('a[href="#room"]');await p.wait(960);
 await p.tap(2);await shot('room1');await swap(p,0);await shot('room0');await swap(p,1);const home=await digest(p);
 await drag(p,'.stage',w*.18);assert.notEqual(await digest(p),home);await shot('rotated');
 await p.tap('.inspect');await p.wait(1120);assert.equal(await p.locator('.room-probe').isVisible(),false);
 await p.tap('.inspect');await p.wait(960);await p.tap('a[href="#device"]');await p.wait(368);await swap(p,0);
 step='reload';await p.reload();await p.wait(368);assert.equal(await digest(p),baseline);
 assert.equal(await p.locator('[data-probe="0"]').getAttribute('aria-pressed'),'true');
 const end=await read(p);assert.equal(end.overflow,0);assert.deepEqual(p.errors,[]);
 const sorted=times.slice().sort((a,b)=>a-b);
 console.log('PASS',w,JSON.stringify({baseMs,probeMs:p.elapsed,wasm:before.rooms,heap:[before.heap,after.heap],firstSwitch:times[0],median:sorted[10],max:sorted[19],draws:after.draws-before.draws,visitor,baseline,star}));
 }catch(e){console.log('FAIL',w,step,e.message.slice(0,500),e.stack?.split('\n').find(x=>x.includes('sample')));if(p&&!p.isClosed())await p.shot(w+'-FAIL');throw e}finally{if(p&&!p.isClosed())await p.close()}
}
run(async b=>{for(const [w,h] of [[390,844],[320,568],[440,956]])if(!process.argv[5]||+process.argv[5]===w)await sample(b,w,h)}).catch(()=>process.exitCode=1)
