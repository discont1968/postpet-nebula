import {studio} from './rig.js'
import {decision} from './motion.js'
import {makeRoom} from './room.js'
import {assemble as shelf} from './d01/assemble.js'
import {assemble as table} from './d02/assemble.js'
import {session,grant} from './d01/gate.js'
import {frame as visiting,dates} from './d01/score.js'
import {createStage} from './d02/gate.js'
import {frame as seated} from './d02/score.js'

// Inputs are intentionally closed over the local rehearsal and never persisted.
export async function create(mode,canvas){
 if(mode==='1'){
  const actor=await studio(canvas)
  const state={visible:true,blocked:false,reduced:false,seat:true,shelf:true,rev:1,seq:0,last:-Infinity}
  let hit=null
  return {duration:30,drop(){state.blocked=true;hit=null},
   touch(t){
    if(hit!==null&&t<Math.max(hit+2.05,18.21))return true
    if(decision(state,{seq:state.seq+1,at:t},t)!=='respond')return false
    hit=t;state.seq++;state.last=t;return true
   },
   sample(t){
    if(decision(state,null,t)!=='play')return null
    const p=actor.render(t,{width:720,aspect:864/746,tap:hit})
    return p.active?'answer':hit!==null&&t<hit+3?'resume':p.turn>0&&p.turn<1?'turn':p.open===1?'read':'book'+p.beat
   }}
 }
 if(!/^(star|talk)[24]$/.test(mode))return null
 const n=Number(mode.at(-1)),star=mode.startsWith('star')
 const draw=(star?shelf:table)(await makeRoom(canvas))
 const gate=star?session():createStage(),auth=star?grant(n):null
 const {id,reason}=star?gate.open(n,auth):gate.open(n,'talk')
 if(reason||id===undefined){gate.stop();return null}
 const [lo,hi]=star?dates[n]:[0,30]
 return {duration:hi-lo,drop:gate.stop,touch:()=>false,
  sample(time){
   const t=time+lo
   if(star){
    auth.clock=t*1000
    if(!gate.allowed(id,auth))return null
    const s=visiting(t,n,true)
    s.focus=t>=14&&t<16.3?2:Number(t>=16.3&&t<22)
    draw(s)
    return s.focus===2?'shelf':s.focus?'star':'visit'
   }
   const cue=gate.tick(id,Math.min(29.999,t))
   if(!cue)return null
   const s=seated(t,n,'talk',cue)
   s.focus=Number(t>=7.6&&t<26.1);draw(s)
   return s.who>=0?'talk'+s.who:s.focus?'seat':'walk'
  }}
}
