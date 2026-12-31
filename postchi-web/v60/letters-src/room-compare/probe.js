import css from './probe.css';
export function mountRoomProbe(viewer,repaint){
 if(new URLSearchParams(location.search).get('roomCompare')!=='1')return null;
 const style=document.createElement('style');style.textContent=css;document.head.append(style);
 const bar=document.createElement('div');
 bar.className='room-probe';bar.setAttribute('role','group');bar.setAttribute('aria-label','部屋の比較・この画面のみ');
 const state={expanded:false,aligned:false,equal:false};
 const names=['現行 8×8','星空 12×12','4体整列','等倍'];
 const buttons=names.map((name,i)=>{
  const el=document.createElement('button');el.type='button';el.textContent=name;
  el.dataset.probe=i;bar.append(el);
  el.onclick=e=>{
   e.stopPropagation();
   if(i<2)state.expanded=i===1;
   else if(i===2)state.aligned=!state.aligned;
   else state.equal=!state.equal;
   sync();repaint()
  };
  return el
 });
 function sync(hidden=false){
  bar.hidden=hidden;
  const flags=[!state.expanded,state.expanded,state.aligned,state.expanded&&state.equal];
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(flags[i])));
  buttons[3].disabled=!state.expanded;
  buttons[3].textContent=state.expanded&&state.equal?'全景':'等倍';
  buttons[2].textContent=state.aligned?'整列解除':'4体整列'
 }
 sync();viewer.after(bar);
 return {state,sync(hidden){if(bar.hidden!==hidden)bar.hidden=hidden}}
}
