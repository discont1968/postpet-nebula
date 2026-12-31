import {studio,fixture} from './joint.mts';
// Use K06 for cue ownership and per-member grants. D02 replaces only empty-floor
// trajectories with measured H03 paths. Any unknown obstruction ends this take.
export const layout='H03/F06-open/table-D02';
export function createStage(){
 let active=null,serial=0;
 function stop(){active=null;serial++}
 function open(n,mode,opts={}){
  stop();
  if(n>4)return {reason:'満室'};
  if(![2,3,4].includes(n)||!['talk','cards'].includes(mode)||opts.layout&&opts.layout!==layout)return {reason:'対象外'};
  const k=studio(),f={...fixture(mode,n,serial),...opts};
  if(f.obstacle!==null||f.layoutRev!==1||f.roster.length!==n||f.activity!==mode||f.occupied.includes('H03-lane')||f.occupied.includes('table'))return {reason:'通路待ち'};
  const q=k.tick(f);if(q.phase!=='playing')return {reason:q.reason};
  active={k,f};return {id:serial}
 }
 function tick(id,t,changes={}){
  if(id!==serial||!active)return null;
  const {f,k}=active;
  const snap={...f,...changes,now:Math.round(t*1000)};
  if(snap.obstacle!==null||snap.layoutRev!==1||snap.occupied.includes('H03-lane')||snap.occupied.includes('table')){stop();return null}
  const q=k.tick(snap);
  if(q.phase!=='playing'){stop();return null}
  return {...q,locked:[...new Set([...q.locked,'H03-lane','table'])]}
 }
 return {open,tick,stop,get busy(){return !!active}}
}
