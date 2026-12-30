import {live} from '../../live.js';
import {makeRoom} from '../../room.js';
import {state,articulated,rig} from './fittings.js';
const $=s=>document.querySelector(s),model=$('#model'),stage=$('#stage'),zoom=$('#zoom'),busy=$('#busy');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const keys=['A','B','C'];
const params=new URLSearchParams(location.search);
const modes=['左右の余白','肩に沿って','ワイド展示','原寸優先'];
const motions=document.querySelectorAll('[data-swing]');
const preset=params.get('swing');
if([...motions].some(b=>b.dataset.swing===preset))rig.mode=preset;
for(const b of motions)b.onclick=()=>{
 rig.mode=b.dataset.swing;
 select();refresh();
};
const view=Number(params.get('composition'));
if(Number.isInteger(view)&&view>=1&&view<=4)state.view=view;
state.short=params.get('thread')!=='deep';
stage.dataset.view=state.view;
$('#composition').textContent=state.view+'　'+modes[state.view-1];
for(const b of document.querySelectorAll('[data-composition]')){
 b.setAttribute('aria-pressed',String(+b.dataset.composition===state.view));
 b.onclick=()=>{
  state.view=+b.dataset.composition;stage.dataset.view=state.view;
  $('#composition').textContent=state.view+'　'+modes[state.view-1];
  for(const item of document.querySelectorAll('[data-composition]'))item.setAttribute('aria-pressed',String(item===b));
  refresh()
 };
}
let yaw=-10*Math.PI/72,paint,drag,tick,expanded=false;
let inView=true,open=true;
const enabled=()=>open&&inView&&!document.hidden;
function select(){
 for(const b of document.querySelectorAll('[data-key],[data-count],[data-length],button[data-finish],[data-scale]')){
  b.setAttribute('aria-pressed',String(Number(b.dataset.scale)===state.scale||Number(b.dataset.finish)===state.finish||b.dataset.key===state.key||Number(b.dataset.count)===state.count||Number(b.dataset.length)===state.ratio));
 }
 $('#swings').hidden=!articulated()||!state.count;
 for(const b of motions)b.setAttribute('aria-pressed',String(b.dataset.swing===rig.mode));
 $('#threads').hidden=!articulated()||!state.count;
 for(const button of document.querySelectorAll('[data-thread]')){
  button.setAttribute('aria-pressed',String((button.dataset.thread==='short')===state.short));
 }
 $('#lengths').hidden=state.key!=='C';
 $('#material').hidden=!articulated();
 $('#choice').textContent='銀チェーン　'+state.ratio+'倍';
 $('#hint').textContent=!articulated()?'旧サンプル':state.count>1?'先頭の素材を選択':state.count?'1体ずつ比較':'チェーンのみ';
}
function draw(){
 if(!paint||!enabled())return;
 state.ok=false;paint(model,yaw,false,-1,'ice');
 if(!state.ok){
  model.hidden=true;busy.hidden=false;busy.textContent='試着にはWebGL 2が必要です。通常画面へ戻れます。';
  document.querySelectorAll('button').forEach(b=>b.disabled=true);paint=null;return;
 }
 const c=model.getContext('2d'),w=model.width,co=Math.cos(yaw);
 if(co>.09&&!(state.detail&&articulated())){
  c.save();c.translate(w*(.5+.12*Math.sin(yaw)),w*(.5+.206/3));c.scale(w*co/3,w/3);
  c.beginPath();c.roundRect(-.56,-.484,1.12,.968,.064);c.clip();c.drawImage(scene,-.56,-.484,1.12,.968);c.restore();
 }
 model.dataset.yaw=yaw;model.dataset.active=String(rig.moving);
}
function swing(strength=.10){
 if(!enabled())return;
 cancelAnimationFrame(tick);
 if(reduce.matches||!state.count){state.angle=0;draw();return}
 const start=performance.now();
 function frame(now){
  if(!enabled()){stop();return}
  const t=(now-start)*.001;
  state.angle=t<1.25?strength*Math.exp(-3.3*t)*Math.sin(15*t):0;
  draw();if(t<1.25)tick=requestAnimationFrame(frame);
 }
 tick=requestAnimationFrame(frame);
}
let last=0;
function stop(){cancelAnimationFrame(tick);tick=0;rig.rest();model.dataset.active="false";state.angle=0;last=0}
function animate(now){
 tick=0;
 if(!enabled()){stop();return}
 if(reduce.matches){stop();draw();return}
 rig.advance(Math.max(0,(now-last)/1000),state.count,state.ratio,state.scale);
 last=now;draw();
 if(rig.moving)tick=requestAnimationFrame(animate);else last=0;
}
function push(dx,dy=0){
 if(!enabled())return;
 if(reduce.matches){stop();draw();return}
 if(!articulated()){swing(Math.sign(dx)*.115);return}
 rig.push(dx,dy);
 if(!tick){last=performance.now();tick=requestAnimationFrame(animate)}
}
function refresh(){drag=null;stop();if(enabled())draw()}
if('IntersectionObserver' in window){
 new IntersectionObserver(entries=>{
  const visible=entries[entries.length-1].isIntersecting;
  model.dataset.inview=String(visible);
  if(inView!==visible){inView=visible;refresh()}
 }).observe(stage);
}
document.addEventListener('visibilitychange',refresh);
window.addEventListener('pagehide',()=>{open=false;refresh()});
window.addEventListener('pageshow',()=>{open=true;refresh()});
reduce.addEventListener('change',e=>{if(e.matches)refresh()});
for(const b of document.querySelectorAll('[data-key],[data-count],[data-length],button[data-finish],[data-scale]'))b.onclick=()=>{
 stop();
 if(keys.includes(b.dataset.key))state.key=b.dataset.key;
 else if(b.dataset.scale){state.scale=Number(b.dataset.scale);state.count||=1}
 else if(b.dataset.finish){state.finish=Number(b.dataset.finish);state.count||=1}
 else if(b.dataset.length)state.ratio=Number(b.dataset.length);
 else state.count=Number(b.dataset.count);
 select();
 if(articulated())draw();else swing(.069);
};
for(const button of document.querySelectorAll('[data-thread]')){
 button.onclick=()=>{
  state.short=button.dataset.thread==='short';
  select();refresh();
 };
}
function enlarge(){
 expanded=!expanded;stage.classList.toggle('zoom',expanded);
 zoom.setAttribute('aria-pressed',String(expanded));zoom.textContent=expanded?'戻る':'拡大';
}
zoom.onclick=enlarge;
$('#front').onclick=()=>{const d=-yaw;yaw=0;push(d)};
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 stage.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:yaw,lastY:e.clientY,moved:false};
};
stage.onpointermove=e=>{
 if(e.pointerId!==drag?.id)return;
 const d=e.clientX-drag.x;
 if(!drag.moved&&Math.hypot(d,e.clientY-drag.y)<5)return;
 drag.moved=true;const prev=yaw;
 yaw=drag.from+d*Math.PI/(stage.clientWidth*.61);
 const dy=(e.clientY-drag.lastY)/stage.clientWidth;drag.lastY=e.clientY;
 if(articulated()){push(yaw-prev,dy);return}
 cancelAnimationFrame(tick);state.angle=reduce.matches?0:Math.max(-.10,Math.min(.10,(yaw-prev)*.28));tick=requestAnimationFrame(draw);
};
stage.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return;
 if(!drag.moved)enlarge();else if(!articulated())swing(yaw>drag.from ? .115 : -.115);
 drag=null;
};
stage.onpointercancel=stage.onlostpointercapture=e=>{
 if(drag?.id===e.pointerId)refresh()
};
document.addEventListener('keydown',e=>{
 if(['Escape','Backspace'].includes(e.key)){
  e.preventDefault();if(expanded)enlarge();else location.replace('./');
 }else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();const d=(e.key==='ArrowLeft'?-1:1)*Math.PI/12;yaw+=d;push(d);
 }
});
const scene=document.createElement('canvas');
select();
try{
 const img=new Image();img.src='home.png';await img.decode();
 const [renderer,world]=await Promise.all([live(img),makeRoom(scene)]);
 world(0,0,-1,540,false,99,{roomClock:0});
 paint=renderer;busy.hidden=true;draw();
}catch(e){busy.hidden=false;busy.textContent='試着を読み込めませんでした。通常画面へ戻れます。';console.error(e)}
