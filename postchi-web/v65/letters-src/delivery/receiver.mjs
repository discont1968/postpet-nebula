// Web receiver only. The hardware can redraw for a key press while the LCD
// owns its own animation clock. clear() invalidates the room on every exit.
export function receiverMain(source){
 const point='const object=draw(large,angle);showWorld(now,false,object);';
 if(source.split(point).length!==2)throw Error('Check receiver display hook');
 return source.replace(point,'const object=draw(large,angle);if(hand?.coversRoom)return;showWorld(now,false,object);');
}
// Preserve the visible plaque's exact surface and pose while the separate LCD
// owns motion. Refresh for real input, content, lighting and resize changes.
export function receiverPlaque(source){
 const point='function frame(time){';
 const clock='const t=reduced||frozen?0:time*.001;';
 if(source.split(point).length!==2||source.split(clock).length!==2)throw Error('Check idle plaque hook');
 return source.replace(point,`
 let heldAt=0, frozenFor=0;
 if(new URL(location.href).searchParams.has('lifeStudy')){
  window.addEventListener('postchi:life-visual',e=>{
   if(!e.target.matches?.('.hand-lcd'))return;
   if(e.detail?.on&&!heldAt)heldAt=performance.now();
   else if(!e.detail?.on&&heldAt){frozenFor+=performance.now()-heldAt;heldAt=0;schedule()}
  });
 }
 if(new URL(location.href).searchParams.has('delivery')){
  window.addEventListener('postchi:delivery-visual',e=>{
   if(!e.target.matches?.('.hand-lcd')||!e.detail?.deliveryId?.startsWith('demo/'))return;
   if(e.detail.phase==='enter'&&!heldAt)heldAt=performance.now();
   else if(heldAt&&['completed','cancel','skip'].includes(e.detail.phase)){
    frozenFor+=performance.now()-heldAt;heldAt=0;schedule()
   }
  });
 }
 function frame(time){
  if(heldAt&&!down&&Math.abs(velocity)+Math.abs(pressure)<.0001&&last>=0){
   timer=0;return
  }
 `).replace(clock,'const t=reduced||frozen?0:((heldAt||time)-frozenFor)*.001;');
}
