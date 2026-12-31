import table from './manifest.json' with {type:'json'};
export const catalog=new Map(table.map(([name,variants,min,max,end,prop,places,legacy,status])=>
 [name,{variants:variants.split(' '),min,max,end,prop,places:places.split(' '),legacy,status}]));
export const zones=[...new Set([...catalog.values()].flatMap(x=>x.places))];
const moods='neutral happy excited calm sleepy proud shy curious focused tired'.split(' ');
const reasons='idle_tick room_opened morning_time meal_time night_time letter_arrival visitor_arrival visitor_present visitor_leaving event_confirmed event_soon event_finished task_completed weather_change user_tap'.split(' ');
const id=x=>typeof x==='string'&&/^fic_[a-z0-9_]{1,64}$/.test(x);
const keys='directive_version directive_id avatar_id action place mood reason priority duration_ms seed interruptible target variant expiry'.split(' ');
const only=(obj,fields)=>obj&&typeof obj==='object'&&Object.keys(obj).every(k=>fields.includes(k))&&fields.every(k=>Object.hasOwn(obj,k));
const uint=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n;
const fallback=why=>({kind:'idle',why});
export const wall=Date.parse('2030-01-01T09:00:00+09:00');
export const demo={now:wall,enabled:true,quiet:false,visitors:true,actor:'fic_pet_a'};
export function gate(d,ctx,hasLetter=false){
 if(ctx?.enabled!==true||!Number.isFinite(ctx.now))return {kind:'stop'};
 if(!only(d,keys)||!id(d.directive_id)||!id(d.avatar_id)||d.avatar_id!==ctx.actor)return {kind:'drop'};
 const e=d.expiry;
 if(!only(e,['expires_at','policy'])||!['drop_if_expired','downgrade_to_idle','finish_if_started'].includes(e.policy)
 ||typeof e.expires_at!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(e.expires_at)||!Number.isFinite(Date.parse(e.expires_at)))return {kind:'drop'};
 if(Date.parse(e.expires_at)<=ctx.now)return e.policy==='downgrade_to_idle'?fallback('expired'):{kind:'expired'};
 if(d.directive_version!==1||!catalog.has(d.action))return fallback('unknown');
 const spec=catalog.get(d.action),t=d.target;
 if(!uint(d.priority,100)||!uint(d.seed,4294967295)||!uint(d.duration_ms,86400000)
 ||!moods.includes(d.mood)||!reasons.includes(d.reason)||!spec.places.includes(d.place)
 ||!['resume','restart','locked','discard'].includes(d.interruptible)||!only(t,['type','id'])
 ||!({none:t.id===null,zone:t.id===d.place,avatar:id(t.id),card:id(t.id),prop:['envelope','ball','broom','cup','pen'].includes(t.id)})[t.type]
 ||!['none','zone','avatar','card','prop'].includes(t.type)||typeof d.variant!=='string')return {kind:'drop'};
 if((ctx.quiet!==false&&!['idle','sleep'].includes(d.action))||((d.reason.startsWith('visitor_')||d.action==='visitor_interact'||t.type==='avatar')&&ctx.visitors!==true))return {kind:'stop'};
 if(d.action==='letter_deliver'&&!hasLetter)return fallback('no letter');
 return {kind:'play',cmd:{...d,duration_ms:Math.min(spec.max,Math.max(spec.min,d.duration_ms)),variant:'default'},fallback:d.variant!=='default'};
}
// Studio fixtures use the PETDEV-86 synthetic clock. Never use Date.now for takes.
export function cue(action,place,reason,priority,mode,mood,seed,duration,target={type:'zone',id:place}){
 return {directive_version:1,directive_id:'fic_'+action+'_'+seed,avatar_id:demo.actor,action,place,reason,priority,
 interruptible:mode,mood,seed,variant:'default',duration_ms:duration,target,
 expiry:{expires_at:'2030-01-01T00:01:00Z',policy:'drop_if_expired'}};
}
export function fixture(name,seed){
 const c=(a,p,r,n,i,m,d,t)=>cue(a,p,r,n,i,m,seed,d,t);
 switch(name){
 case 'plan':return [c('waiting','clock_corner','event_soon',60,'resume','curious',7000)];
 case 'mail':return [c('letter_carry','mailbox','letter_arrival',65,'locked','proud',5000,{type:'prop',id:'envelope'}),
 c('letter_deliver','mailbox','letter_arrival',90,'locked','proud',2440)];
 case 'guest':return [c('greeting','door','visitor_arrival',85,'locked','happy',2000)];
 case 'wake':return [c('wake','bed','morning_time',75,'locked','sleepy',3600)];
 default:return [c('idle','current','idle_tick',10,'discard','neutral',6000,{type:'none',id:null})];
 }
}
export function compile(list,ctx=demo){
 // Only resolve the sequences that have an authored take in this build.
 if(!Array.isArray(list)||list.length<1||list.length>2||!ctx||!Number.isFinite(ctx.now))return {kind:'drop',commands:[]};
 let held=false,ms=0;const accepted=[],seen=new Set();
 for(const raw of list){
  const r=gate(raw,{...ctx,now:ctx.now+ms},held);
  if(r.kind!=='play'||seen.has(raw.directive_id))return {kind:r.kind==='play'?'duplicate':r.kind,commands:[]};
  const d=r.cmd; seen.add(d.directive_id);held=d.action==='letter_carry';
  accepted.push(d);ms+=d.duration_ms;
 }
 const seq=accepted.map(x=>x.action).join('/');
 const scene=({'waiting':'plan','letter_carry/letter_deliver':'mail','greeting':'guest','wake':'wake','idle':'idle'})[seq];
 if(!scene||fixture(scene,accepted[0]?.seed).some((x,i)=>x.duration_ms!==accepted[i].duration_ms||x.seed!==accepted[i].seed||x.place!==accepted[i].place||x.target.type!==accepted[i].target.type||x.target.id!==accepted[i].target.id))return {kind:'idle',commands:[]};
 return {kind:'play',scene,commands:accepted};
}
