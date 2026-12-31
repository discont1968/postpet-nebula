import {take,sample} from './f02/solo.js'
import plan from './score.json' with {type:'json'}
export {plan}
export const PI=Math.PI, clamp=x=>Math.max(0,Math.min(1,x)), mix=(a,b,k)=>a+(b-a)*k
export const ease=(x,a,b)=>{let v=clamp((x-a)/(b-a));return v*v*(3-2*v)}
const {sin,cos}=Math
export const fixture=Object.freeze({rev:1,seat:[0,.055,-.25],rack:[0,.255,.99],shelf:[-1.55,1.14,-2.65],cell:.75})
const settings={scene:'day',seed:plan.seed,minutes:660,phase:'noon',face:'auto',gaze:'auto'}
const day=take(settings)
export function decision(state,tap,t){
 if(!state.visible||state.blocked||state.rev!==fixture.rev||!state.seat||!state.shelf)return 'yield'
 if(state.reduced)return 'still'
 if(!tap)return 'play'
 if(!Number.isFinite(tap.at)||!Number.isInteger(tap.seq)||tap.seq<=state.seq||t<tap.at||t-tap.at>.30||t-state.last<6)return 'stale'
 if(t<14.5||t>18.20)return 'busy'
 return 'respond'
}
const length=Math.hypot(2.11,2.34)
// Replant each paw before the other lifts. Last two steps turn towards the stand.
const plants=[0,.084,.199,.316,.434,.550,.668,.782,.888,.965,1,1]
function contact(side,phase){
 const anchor=i=>{
  const k=plants[Math.max(i,0)], yaw=(1-ease(i,7,10))*PI/2
  return {x:length*(k-1)+side*.22248*cos(yaw),z:.258-side*.22248*sin(yaw),yaw}
 }
 let n=side<0?1:2
 while(n<10&&phase>=n)n+=2
 if(n>11||phase>=n)return {...anchor(Math.min(11,n)),y:0}
 const a=anchor(n-2),b=anchor(n),k=clamp(phase-n+1),v=ease(k,0,1)
 return {x:mix(a.x,b.x,v),z:mix(a.z,b.z,v),yaw:mix(a.yaw,b.yaw,v),y:.114*sin(PI*k)**2}
}
export function at(t,hit=16.4){
 if(!Number.isFinite(t)||t<0||t>30)throw RangeError('score time')
 const r=(a,b)=>ease(t,a,b),wave=(a,b,c,d)=>r(a,b)-r(c,d)
 const f=sample(day,settings,3.6+Math.min(t,13)+Math.min(3.7,Math.max(0,t-23)))
 const d=t<6?0:t>=11?1:clamp((f.x+1.78)/2.11)
 const phase=t<6?0:t>=11?11:10*d+ease(t,9.94,10.88)
 const feet=[contact(-1,phase),contact(1,phase)]
 const weight=wave(6.5,7.13,9.8,10.72)
 const settle=wave(11.36,12.45,25.46,26.64)
 const step=(feet[0].x+feet[1].x)*.5
 const x=mix(length*(d-1),step,.27*weight)
 const yaw=PI/2*(1-ease(phase,7,10.8))
 const z=.258-.319*settle+.025*sin(PI*phase)*weight
 const reach=wave(11.84,12.96,24.54,25.39)
 const carry=wave(13.02,13.95,23.78,24.50)
 const open=wave(13.30,14.46,23.08,24.11)
 const turn=r(20.58,21.96)
 const cue=hit===null?Infinity:hit
 const age=t-cue
 const look=ease(age,.11,.49)-ease(age,1.25,2.05)
 const flick=ease(age,0,.14)-ease(age,.19,.48)
 const echo=ease(age,.11,.28)-ease(age,.36,.54)
 const readClock=Math.max(0,t-14.45-Math.max(0,Math.min(age,2.05)))
 let line=0,h=0
 for(let i=0;i<6;i++){
  const j=i*1.04
  h+=ease(readClock,j,j+.865)-ease(readClock,j+.87,j+1.04)
  line+=ease(readClock,j+.87,j+1.04)
 }
 const scan=mix(-1+2*h,.76,r(20.26,20.58))*(1-turn)+(-1+2*r(22.02,23.04))*turn
 const reading=wave(13.42,14.45,23.43,24.5)
 const search=wave(.94,1.85,3.6,5.62)
 const rest=3.6+t
 const pitch=.07-.20*search+.18*wave(4.1,5.4,6.4,7.2)+.16*wave(9.8,11.76,13,14.36)+reading*(.16+.018*line*(1-turn))+.065*wave(23,24.08,25.4,26.6)+.015*sin(rest*1.9)
 const heading=.75*search-.54*wave(.05,.53,.78,1.65)-.22*wave(9.8,10.23,10.55,11.26)+.119*reading*scan+.24*wave(26.3,27.6,28.48,30)
 const eyeX=mix(12*reading*scan+18*wave(.62,.89,2.8,4.55),43,look)
 const eyeY=mix(-16*reading-7*wave(10,11,12.4,13.3)+(1-turn)*(4-line)*1.5*reading,36,look)
 const blink=[.51,3.69,6.29,10.77,13.24,20.45,22.86,25.14,27.85].some(k=>t>k&&t<k+.117)
 return {t,rest,feet,x,yaw,z,settle,reach,carry,open,turn,phase,weight,reading,look,eyeX,eyeY,line,scan,
  head:[pitch,heading+sin(t*1.3)*.022,.073*search-.036*reading+.036*sin(rest)*(.45+.55*(1-reading))],
  ear:[.24*wave(.59,.76,.88,1.28)+-.27*flick-.135*look,.16*wave(.72,.99,1.06,1.42)+.19*echo+.096*look],
  blink,breath:sin(2.17*rest+.21*sin(rest*.71)),tail:.075*sin(rest*1.64)+.17*wave(2.15,2.82,3.15,4.46)-.29*wave(11.33,12.85,24.88,26.96),
  active:age>=0&&age<2.05,beat:plan.score.findIndex(row=>Math.min(t,29.999)*1000<row[1]),cursor:readClock}
}
