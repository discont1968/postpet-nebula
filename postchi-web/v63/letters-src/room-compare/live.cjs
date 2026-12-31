const {run,page,digest,read,drag,swap,menu,wk,assert}=require('./harness.cjs');
async function live(b,w,h){
 let p,step='launch';try{
  p=await page(b,w,h,false);const shot=n=>p.shot(w+'-'+n);await p.waitForTimeout(450);
  step='shell turn';const first=await digest(p,'.stage>canvas');
  await drag(p,'button.stage',w*.055);assert.notEqual(first,await digest(p,'.stage>canvas'));
  await swap(p,1);await shot('shell-turn');await swap(p,0);await swap(p,1);
  step='settings';await p.tap('.pp-settings');if(wk)await p.waitForTimeout(600);await p.tap('[data-nav="alerts"]');
  await p.locator('button[data-effects]').waitFor();assert.equal(await p.locator('button[data-effects]').getAttribute('aria-checked'),'true');
  await p.tap('[data-nav="exit"]');if(wk)await p.waitForTimeout(600);
  step='shop';await p.tap('.color-key');await p.locator('.pedestal').first().waitFor();await shot('store');await p.tap('#close');if(wk)await p.waitForTimeout(620);
  step='hand';await p.tap('.inspect');await p.wait(634);if(wk)await p.waitForTimeout(1200);await shot('hand');
  const count=(await read(p)).draws;await p.waitForFunction(n=>audit.draws>n,count);
  await menu(p);await p.tap('[data-item="heart"]');await p.tap('.lcd-action');await p.waitForTimeout(380);await shot('pet');
  await drag(p,'.touch-room',w*.118);await swap(p,0);await swap(p,1);
  await p.tap('.cap-key');await p.locator('.lcd-menu.shown').waitFor();await p.tap('[data-item="mail"]');await p.locator('.lcd-action').waitFor();await p.tap('.lcd-back');
  step='exit';await p.tap('dialog.device .close');await p.wait(368);await p.waitForTimeout(280);
  step='room';await p.tap('a[href="#room"]');await p.wait(960);await shot('room');
  await drag(p,'button.stage',w*.19);await swap(p,0);await swap(p,1);await shot('room-turn');
  await p.tap('a[href="#device"]');await p.wait(368);
  step='letter';await p.tap('#gallery .write');await p.locator('dialog[open] textarea').first().waitFor();await shot('write');await p.keyboard.press('Escape');
  const state=await read(p);assert.equal(state.overflow,0);assert.equal(state.shell,1280);assert.equal(state.large,1280);
  assert.deepEqual(p.errors,[]);console.log('PASS live',w,JSON.stringify({operations:step,frames:state.draws,wasm:state.rooms,audioStarts:state.sounds}));
 }catch(e){console.log('FAIL',w,step,e.message.slice(0,520),e.stack?.split('\n').find(x=>x.includes("live")));if(p)await p.shot(w+'-FAIL');throw e}finally{if(p)await p.close()}
}
run(async b=>{for(const [w,h] of [[390,844],[320,568],[440,956]])if(!process.argv[5]||+process.argv[5]===w)await live(b,w,h)}).catch(()=>process.exitCode=1)
