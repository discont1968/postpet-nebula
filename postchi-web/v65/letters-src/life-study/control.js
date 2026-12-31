// F10 local fixture. This module owns no product state, consent or transport.
const modes=['1','star2','star4','talk2','talk4']
export function lifeStudy({panel,pad,detail,paint,reveal,eligible}){
 const q=new URLSearchParams(location.search),mode=q.get('lifeStudy')
 if(!modes.includes(mode)||q.getAll('lifeStudy').length!==1||
    [...q.keys()].some(k=>k!=='lifeStudy'&&k!=='tab'))return null
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const ok=()=>!document.hidden&&!reduced.matches&&detail.open&&eligible()
 let ticket=0,active=null,waiting=false
 const shell=panel.closest('.turn')
 let drift=''
 function hold(on){
  if(shell){
   if(on)drift=shell.style.animationPlayState
   shell.style.animationPlayState=on?'paused':drift
  }
  panel.dispatchEvent(new CustomEvent('postchi:life-visual',{bubbles:true,detail:{on}}))
 }
 function stop(){
  ++ticket;waiting=false
  if(!active)return
  const previous=active;active=null
  cancelAnimationFrame(previous.raf);previous.scene.drop()
  previous.canvas.remove();previous.canvas.width=previous.canvas.height=0
  if(panel.dataset.life)hold(false)
  delete panel.dataset.life
  pad.setAttribute('aria-label',previous.label)
  paint()
 }
 function tick(stamp){
  const a=active
  if(!a||!ok())return stop()
  const t=Math.max(0,(stamp-a.start)/1000)
  if(t>=a.scene.duration)return stop()
  try{
   const pose=a.scene.sample(t)
   if(!pose)return stop()
   if(a.canvas.dataset.beat!==pose)a.canvas.dataset.beat=pose
   if(!a.canvas.isConnected){
    panel.dataset.life=mode;pad.append(a.canvas);hold(true)
    pad.setAttribute('aria-label',mode==='1'?'読書中にタップして呼ぶ。SELECTでメニュー':'タップでメニューに戻る')
   }
   a.raf=requestAnimationFrame(tick)
  }catch(error){stop();console.warn('F10 frame skipped',error)}
 }
 function begin(){
  if(!ok())return false
  const id=++ticket;waiting=true
  const canvas=document.createElement('canvas')
  canvas.className='life-scene';canvas.setAttribute('aria-hidden','true')
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;contain:paint;display:block;transform:translateZ(0)'
  import(new URL('life-study.js',document.baseURI).href).then(async m=>{
   if(ticket!==id)return
   if(!ok())return stop()
   const scene=await m.create(mode,canvas)
   if(ticket!==id||!ok()){scene?.drop();if(ticket===id)stop();return}
   if(!scene)return stop()
   waiting=false
   active={scene,canvas,label:pad.getAttribute('aria-label'),start:performance.now()}
   tick(active.start)
  }).catch(error=>{if(ticket===id){stop();if(ok())reveal()}console.warn('F10 unavailable',error)})
  return true
 }
 function tap(){
  if(waiting){stop();reveal();return true}
  if(!active)return false
  if(active.scene.touch((performance.now()-active.start)/1000))return true
  stop();reveal();return true
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 reduced.addEventListener('change',stop)
 return {begin,stop,tap,get covers(){return !!active?.canvas.isConnected}}
}
