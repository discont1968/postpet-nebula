// Conservative horizontal disc checks. This is not a 3-D or rig simulation.
import {party,fixed,slots,geometry,fresh} from './model.js';
import assert from 'node:assert/strict';
const R=1.39,turn=2.53,spacing=.01;
const dist=([x,z],[a,b])=>Math.hypot(x-a,z-b);
const rect=([x,z],[a,b,w,h])=>Math.hypot(Math.max(0,Math.abs(x-a)-w/2),Math.max(0,Math.abs(z-b)-h/2));
const door=[9.5,0],center=[6.25,6.4],post=[9.32,9.32],pair=[[4.75,6.4],[7.75,6.4]];
const basis=fresh().placements.flatMap((v,k)=>{
 if(!v)return [];
 const {x,z,width,depth}=geometry(v.id,k,v.turn);
 return [[x,z,width,depth]]
});
// Rounded-up bound on any item, any turn at all four sites.
const envelope=slots.map(([x,z])=>[x,z,2.86,2.86]);
const arrive=[
 [0,[door,[9.5,6.4],party[0]]],
 [1,[door,[9.5,6.04],[6.25,6.04],party[1]]],
 [3,[door,[9.5,4.68],party[3]]],
 [2,[door,party[2]]]
];
function check(objects){
 const obstacles=[...fixed.slice(0,4),...objects];
 const near=([x,z],r,waiting=[],entry=false)=>{
  const boundary=entry&&x-r>=7.45&&x+r<=11.55?Infinity:z;
  return Math.min(x,12-x,boundary,12-z,...obstacles.map(b=>rect([x,z],b)),
    entry?Infinity:rect([x,z],fixed[4]),...waiting.map(p=>dist([x,z],p)-R))-r;
 };
 function walk(path,waiting=[]){
  let slack=Infinity;
  for(let j=1;j<path.length;j++){
   const a=path[j-1],b=path[j],n=Math.ceil(dist(a,b)/spacing);
   for(let k=0;k<=n;k++){
    const p=[0,1].map(i=>a[i]+k/n*(b[i]-a[i]));
    slack=Math.min(slack,near(p,R,waiting,j===1)-spacing/2);
   }
  }
  return slack
 }
 const waiting=[];
 const result={
  doorEachSide:4.1/2-R,turn:near(center,turn),
  entryCenterPost:walk([door,[9.5,6.4],center,[9.5,6.4],post]),
  meet:Math.min(...pair.map(p=>near(p,R)),dist(...pair)-2*R),
  minStanding:Math.min(...party.map(p=>near(p,R))),
  minSeparation:Math.min(...party.flatMap((p,i)=>party.slice(i+1).map(q=>dist(p,q)))),
  gapBetweenBodies:Math.min(...party.flatMap((p,i)=>party.slice(i+1).map(q=>dist(p,q)-2*R))),
  sequence:Math.min(...arrive.map(([i,path])=>{const s=walk(path,waiting);waiting.push(party[i]);return s}))
 };
 for(const [test,n] of Object.entries(result))assert(n>0,test+' blocked '+n);
 return result
}
console.log(JSON.stringify({R,turn,spacing,party,door,center,post,pair,arrive,fixed,basis,initial:check(basis),allSlots:check(envelope)},null,2));
