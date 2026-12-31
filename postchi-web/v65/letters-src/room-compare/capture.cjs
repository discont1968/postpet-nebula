const {run,page,digest,read,drag,swap,menu,wk,assert}=require('./harness.cjs');
run(async b=>{
 const p=await page(b,390,844); const wait=async(ms=980)=>p.waitForTimeout(ms),shot=async n=>{await p.shot('390-'+n);await wait()};
 await shot('device0');await swap(p,1);await shot('device1');await p.tap(2);await shot('line1');await swap(p,0);await shot('line0');
 await swap(p,1);await p.tap(3);await shot('lineClose');await p.tap(3);await p.tap('.inspect');await p.wait(634);await wait(380);
 if(await p.locator('.lcd-menu.shown').count())await p.locator('.cap-key').nth(2).tap();
 await wait(430);await shot('hand1');await swap(p,0);await shot('hand0');await swap(p,1);await p.tap(3);await shot('handClose');await p.tap(3);
 await p.tap('dialog.device .close');await p.wait(368);await p.tap('a[href="#room"]');await p.wait(960);await shot('room1');await swap(p,0);await shot('room0');await swap(p,1);await p.tap(3);await shot('roomClose');await p.tap(3);await drag(p,'.stage',-42);await shot('turn1');await swap(p,0);await shot('turn0');await p.tap(2);await p.tap('a[href="#device"]');await p.wait(368);await wait(1000);await p.close()
}).catch(e=>{console.log(e);process.exitCode=1})
