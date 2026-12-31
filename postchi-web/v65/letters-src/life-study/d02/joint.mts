// K06 rehearsal only: one immutable synthetic stage, no clock or IO.
export const activities=["gather","talk","cards","shelf"] as const
export const cast=["A","B","C","D"] as const
export type Activity=typeof activities[number]
export type Actor=typeof cast[number]
export type XY=[number,number]
export type Member={id:Actor,rev:number,presence:"home"|"visiting"|"returning"|"delivering",
  room:"demo"|"elsewhere",visit:string,seq:number,until:number,sole:boolean,connected:boolean,
  family:boolean,mutual:boolean,participate:boolean,voiceGesture:boolean,prop:boolean}
export type Permit={asset:"fx-shell",rev:number,until:number,display:Actor[],topic:Actor[],
  owner:boolean,thirdPartyClear:boolean}
export type Frame={
  fixture:true,mode:"rehearsal"|"view_only",round:number,activity:Activity,
  now:number,layoutRev:number,grantRev:number,until:number,roster:Member[],
  viewers:Actor[],accept:boolean,online:boolean,quiet:boolean,visible:boolean,enabled:boolean,
  cancel:boolean,recall:boolean,delivery:boolean,tap:Actor|null,reduced:boolean,
  item:Permit|null,occupied:string[],obstacle:XY|null
}
export const limits=[0,3000,9000,12000,15000,18000,21000,24000,26000,30000] as const
export const radius=1.39
export const score:Record<Activity,string[]>={
  gather:["自由歩行","共通の場所へ","互いに間を空ける","中央を見る","隣に目を向ける","耳を傾ける","中央へ向き直る","別れの目配せ","別々の場所へ"],
  talk:["自由歩行","席へ向かう","順に腰を下ろす","話すしぐさ","相手が応じる","次のしぐさ","うなずきが返る","立ち上がる","席を離れる"],
  cards:["自由歩行","卓を囲む","腰を下ろす","裏向きで一枚出す","次の一枚を置く","一枚をそっと滑らせる","手を引いて待つ","札を片づけて立つ","卓を離れる"],
  shelf:["別々に歩く","棚へ寄る","横に並んで眺める","品から相手へ視線を移す","隣がうなずく","もう一度眺める","返事のしぐさ","目で挨拶する","左右に離れる"]
}
export type Cue={id:Actor,rev:number,seq:number,x:number,z:number,face:XY,
  focus:"front"|"point"|"peer"|"viewer",peer:Actor|null,anchor:string,seat:string|null,
  beat:"walk"|"wait"|"sit"|"stand"|"gesture"|"listen"|"card"|"observe"|"nod"|"glance",
  seated:boolean,hand:"free"|"place"|"draw_back",tap:boolean}
export type Output={
  schema:"K06/1",simulation:true,phase:"ordinary"|"wait"|"playing"|"checking"|"hide_guests"|"done",
  reason:string,until:number|null,elapsed:number,step:number,phrase:string,
  token:string|null,revision:number|null,activity:Activity|null,
  members:Cue[],speaker:Actor|null,fiction:"gesture_only"|null,
  goal:{id:"demo-middle"|"demo-table"|"demo-shelf",rev:number}|null,object:{id:"fx-shell",rev:number}|null,prop:"blank_card"|null,
  locked:string[],layoutRev:number|null,contact:false,realVisit:false,commands:never[],effects:never[],facts:never[]
}
const ok=(n:number)=>Number.isSafeInteger(n)&&n>0
const order=(q:Actor[],ids:Actor[])=>Array.isArray(q)&&q.length===ids.length&&ids.every(id=>q.includes(id))
const ease=(n:number)=>{const x=Math.min(1,Math.max(0,n));return x*x*(3-2*x)}
const lerp=(a:XY,b:XY,u:number):XY=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]
const distance=(a:XY,b:XY)=>Math.hypot(a[0]-b[0],a[1]-b[1])
export function fixture(activity:Activity="shelf",count=3,round=1):Frame{
  const ids=cast.slice(0,count)
  return {fixture:true,mode:"rehearsal",round,activity,now:0,layoutRev:1,grantRev:1,until:60000,
    roster:ids.map((id,i)=>({id,rev:1,presence:i?"visiting":"home",room:"demo",visit:"fx-"+id,seq:1,
      until:60000,sole:true,connected:true,family:true,mutual:true,participate:true,voiceGesture:true,prop:true})),
    viewers:[...ids],accept:true,online:true,quiet:false,visible:true,enabled:true,cancel:false,
    recall:false,delivery:false,tap:null,reduced:false,
    item:activity==="shelf"?{asset:"fx-shell",rev:1,until:60000,display:[...ids],topic:[...ids],owner:true,thirdPartyClear:true}:null,
    occupied:[],obstacle:null}
}
// Synthetic 12x12 empty test stage, never a placement contract for H03.
export function route(kind:Activity,n:number,i:number):[XY,XY,XY]{
  if(kind==="shelf"){
    const x=6+2.94*(i-(n-1)/2)
    return [[x,9.3],[x,8.4-(i%2)*.6],[x,2.8]]
  }
  const v:XY=[[-1,0],[1,0],[0,-1],[0,1]][i] as XY
  const at=(r:number):XY=>[6+r*v[0],6+r*v[1]]
  return [at(4.55),at(4.05),at(2.42)]
}
const slot=(kind:Activity,i:number)=>kind+"-point-"+i
const seated=(k:Activity)=>k==="talk"||k==="cards"
function resources(kind:Activity,ids:Actor[]){
  return ["stage","lane","activity-"+kind,...ids.flatMap((id,i)=>["actor-"+id,slot(kind,i),
    ...(seated(kind)?["seat-"+i]:[])]),...(kind==="shelf"?["display"]:kind==="cards"?["table","card"]:[])]
}
const clean=(phase:Output["phase"],reason:string):Output=>({
  schema:"K06/1",simulation:true,phase,reason,until:null,elapsed:0,step:-1,phrase:"",
  token:null,revision:null,activity:null,members:[],speaker:null,fiction:null,goal:null,object:null,prop:null,
  locked:[],layoutRev:null,contact:false,realVisit:false,commands:[],effects:[],facts:[]})
function guard(f:Frame):Output|null{
  if(f.fixture!==true||f.mode!=="rehearsal"||f.enabled!==true||f.visible!==true||
    !activities.includes(f.activity)||!ok(f.round)||!ok(f.layoutRev)||!ok(f.grantRev)||
    !Array.isArray(f.roster)||f.roster.length<2||f.roster.length>4)return clean("ordinary","no_session")
  if(f.online!==true||f.roster.some(m=>!m||m.connected!==true||m.sole!==true||
    m.room!=="demo"||!ok(m.seq)||!ok(m.rev)||m.visit!=="fx-"+m.id))
    return clean("checking","presence_unknown")
  const ids=f.roster.map(m=>m.id)
  if(!ids.every((v,i)=>v===cast[i])||!order(f.viewers,ids))return clean("ordinary","audience")
  if(!ok(f.until)||f.now>=f.until||f.accept!==true||f.recall!==false||f.quiet!==false||
    f.roster.some((m,i)=>m.family!==true||m.mutual!==true||!ok(m.until)||f.now>=m.until||
      m.presence!==(i===0?"home":"visiting")))return clean("hide_guests","visit_stop")
  if(f.delivery!==false||f.reduced!==false||f.cancel!==false||
    f.roster.some(m=>m.participate!==true||((f.activity==="talk"||f.activity==="shelf")&&m.voiceGesture!==true)||
    (f.activity==="cards"&&m.prop!==true)))return clean("ordinary","yield")
  if(f.activity==="shelf"){
    const a=f.item
    if(!a||a.asset!=="fx-shell"||!ok(a.rev)||!ok(a.until)||f.now>=a.until||a.owner!==true||
      a.thirdPartyClear!==true||!order(a.display,ids)||!order(a.topic,ids))
      return clean("ordinary","unavailable")
  }
  return null
}
function binding(f:Frame){
  return JSON.stringify([f.activity,f.layoutRev,f.grantRev,f.roster.map(m=>[m.id,m.rev,m.visit,m.seq]),
    f.activity==="shelf"?f.item?.rev:null])
}
function pathClear(f:Frame){
  if(f.obstacle===null)return true
  const v=f.obstacle
  if(!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite))return false
  return f.roster.every((_,i)=>{
    const [a,,b]=route(f.activity,f.roster.length,i)
    const h=Math.max(0,Math.min(1,((v[0]-a[0])*(b[0]-a[0])+(v[1]-a[1])*(b[1]-a[1]))/distance(a,b)**2))
    return distance(lerp(a,b,h),v)>radius+.5
  })
}
function play(f:Frame,start:number,until:number,locks:string[],tap:Actor|null):Output{
  const k=f.activity,n=f.roster.length,t=f.now-start,index=limits.findLastIndex(ms=>ms<=t)
  const ids=f.roster.map(m=>m.id)
  const turn=t>=12000&&t<24000?Math.floor((t-12000)/3000)%n:-1
  const voice=turn>=0&&(k==="talk"||k==="shelf")
  const card=turn>=0&&k==="cards"
  const xy=f.roster.map((_,i)=>{
    const [a,b,c]=route(k,n,i)
    return t<3000?lerp(a,b,ease(t/3000)):t<26000?
      lerp(b,c,ease((t-3000-i*430)/4500)):lerp(c,b,ease((t-26000-(n-i-1)*240)/3250))
  })
  const focus:XY=k==="shelf"?[6,.5]:[6,6]
  const members=f.roster.map(({id,rev},i):Cue=>{
    const moving=t<3000||(t>=3000+i*430&&t<7500+i*430)||
      (t>=26000+(n-i-1)*240&&t<29250+(n-i-1)*240)
    const [x,z]=xy[i]
    const seat=seated(k)
    const self=turn===i
    const ack=tap===id&&!moving&&!card&&!voice&&index===2&&!seat
    const peerIndex=voice?(self?(index%2?(i+1)%n:(i+n-1)%n):turn):k==="gather"&&turn>=0?(i+1)%n:-1
    const face:XY=peerIndex>=0?xy[peerIndex]:moving?route(k,n,i)[t>=26000?1:2]:focus
    return {id,rev,seq:f.roster[i].seq,x,z,face,focus:ack?"viewer":moving?"front":peerIndex>=0?"peer":"point",
      peer:peerIndex>=0?ids[peerIndex]:null,anchor:slot(k,i),seat:seat?"seat-"+i:null,
      beat:ack?"glance":moving?"walk":t<9000||t>=26000?"wait":
        seat&&index===2?"sit":seat&&index===7?"stand":voice?(self?(index%2?"gesture":"nod"):"listen"):
        card&&self?"card":"observe",
      seated:seat&&t>=12000&&t<24000,hand:card&&self?((t-12000)%3000<1800?"place":"draw_back"):"free",
      tap:ack}
  })
  return {...clean("playing","fixture"),activity:k,phase:"playing",step:index,elapsed:t,
    token:"fx-group-"+f.round,revision:f.grantRev,layoutRev:f.layoutRev,
    phrase:score[k][index],members,speaker:voice?ids[turn]:null,fiction:voice?"gesture_only":null,
    goal:{id:k==="shelf"?"demo-shelf":k==="cards"?"demo-table":"demo-middle",rev:f.layoutRev},
    object:k==="shelf"?{id:"fx-shell",rev:f.item!.rev}:null,prop:card?"blank_card":null,locked:locks,
    until:Math.min(until,start+limits[index+1])}
}
// One stage, one reservation. All ledgers live only in this closure.
// Waiters need a fresh full snapshot. Rendering may never turn into a visit.
export function studio(){
  let high=0,clock=-1
  type Lease={round:number,key:string,start:number,expiry:number,locks:string[]}
  let active:Lease|null=null
  const retired=new Set<number>()
  const queue=new Map<number,{key:string,deadline:number}>()
  function tick(f:Frame):Output{
    const id=f.round
    const end=(o:Output)=>{
      if(active?.round===id)active=null
      if(ok(id)){retired.add(id);queue.delete(id)}
      return o
    }
    const stopped=guard(f)
    if(stopped)return end(stopped)
    if(!Number.isSafeInteger(f.now)||f.now<0||f.now<clock)return end(clean("checking","clock"))
    clock=f.now
    if(active&&clock>=active.expiry){
      const old=active.round
      retired.add(old);active=null
      if(old===id)return clean("done","ended")
    }
    if(retired.has(id)||(!queue.has(id)&&id<high&&active?.round!==id))return clean("ordinary","closed")
    const key=binding(f),ids=f.roster.map(m=>m.id)
    const locks=resources(f.activity,ids)
    if((active?.round===id&&active.key!==key)||(queue.has(id)&&queue.get(id)!.key!==key))
      return end(clean("ordinary","changed"))
    high=Math.max(high,id)
    const limit=Math.min(f.until,...f.roster.map(m=>m.until),f.activity==="shelf"?f.item!.until:Infinity)
    const waiting=queue.get(id)
    if(waiting&&f.now>=waiting.deadline)return end(clean("ordinary","wait_expired"))
    const unsafe=!Array.isArray(f.occupied)||locks.some(l=>f.occupied.includes(l))||!pathClear(f)
    if(active?.round===id){
      if(unsafe)return end(clean("ordinary","release"))
    }else{
      if(active||unsafe){
        if(!waiting)queue.set(id,{key,deadline:Math.min(f.now+3000,limit)})
        return {...clean("wait","reserved_or_blocked"),until:queue.get(id)!.deadline}
      }
      queue.delete(id)
      if(limit-f.now<30000)return end(clean("ordinary","insufficient_window"))
      active={round:id,key,start:f.now,expiry:f.now+30000,locks}
    }
    active.expiry=Math.min(active.expiry,limit)
    if(f.now>=active.expiry)return end(clean("done","ended"))
    return play(f,active.start,active.expiry,[...active.locks],f.tap)
  }
  return {tick,busy:()=>active!==null}
}

// Projection of a single guest during one visit. No event can create a home receipt.
export type Location={guest:"B"|"C"|"D",ref:string,seq:number,source:"fixture",
  at:"home"|"visiting"|"returning"|"delivering",sole:boolean,online:boolean,allowed:boolean,expires:number}
export function locationFor(guest:Location["guest"]){
  let high=0,blocked=false,signature="",finished=false
  return (x:Location,now:number):"home"|"guest"|"checking"=>{
    if(x.source!=="fixture"||x.guest!==guest||x.ref!=="fx-"+guest||!ok(x.seq)||!ok(x.expires)||
      !Number.isSafeInteger(now)||now<0||x.online!==true||x.sole!==true||now>=x.expires){
      blocked=true;return "checking"
    }
    if(x.allowed!==true||x.at==="returning")blocked=true
    if(x.seq<high)return "checking"
    const sig=JSON.stringify([x.ref,x.at,x.allowed,x.expires])
    if(x.seq===high&&sig!==signature){blocked=true;return "checking"}
    high=x.seq;signature=sig
    if(x.at==="home"){finished=true;return "home"}
    if(blocked||finished||x.at!=="visiting")return "checking"
    return "guest"
  }
}

