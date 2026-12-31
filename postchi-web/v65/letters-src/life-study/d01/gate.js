import {dates,places} from './score.js';
export const layout='H03/classic/F06-open';
export const permit={role:"rehearsal",revision:1,clock:0,until:40000,quiet:false,recall:false,online:true,mock:true,established:true,host:true,visitor:true,shown:true,roomFree:true,layout,keepsake:true};
export const roster=['peach','blue','apricot','lilac'];
export function refuse(p){
 if(p?.role!=='rehearsal'||p.mock!==true||p.established!==true)return '未成立';
 if(p.host!==true||p.visitor!==true||p.quiet!==false||p.recall!==false||!(p.clock>=0&&p.clock<p.until)||p.revision!==1)return '訪問停止';
 if(p.online!==true)return '所在確認中';
 if(p.keepsake!==true)return '小物の演技を中止';
 if(p.layout!==layout)return '配置変更';
 if(p.shown!==true)return '非表示';
 if(p.roomFree!==true)return '他の演技を優先';
 return null
}
export const holds=[
 [1,'home',0,14.43],[1,'far',14.43,24.6],[1,'home',24.6,39.4],
 [0,'door',9,11.87],[0,'pane',11.87,14.55],[0,'near',14.55,23.04],[0,'middle',23.04,26.71],[0,'pane',26.71,27.43],[0,'door',27.43,29.08],
 [2,'door',.15,3.60],[2,'pass',3.60,5.39],[2,'palm',5.39,35.1],[2,'pass',35.1,36.44],[2,'door',36.44,39.38],
 [3,'door',5.51,8.23],[3,'orb',8.23,29.96],[3,'door',29.96,33.56]
];
// Separate from a real visit. Each synthetic observer needs both grants.
// A blocked item halts only the studio scene, never changes any location.
export function grant(count){
 const viewers=roster.slice(0,count);
 return {...permit,viewers,display:[...viewers],topic:[...viewers],members:viewers.map(id=>({id,sole:true,mutual:true,gesture:true}))}
}
function audience(n,p){
 const ids=roster.slice(0,n);
 if(!Array.isArray(p.members)||p.members.length!==n||!ids.every((id,i)=>p.members[i]?.id===id&&p.members[i].sole===true&&p.members[i].mutual===true&&p.members[i].gesture===true))return '所在確認中';
 if(![p.viewers,p.display,p.topic].every(v=>Array.isArray(v)&&v.length===n&&ids.every(id=>v.includes(id))))return '小物の演技を中止';
 return null
}
export function plan(n,auth,external=[]){
 const reason=refuse(auth)||(n>4?'満室':!dates[n]?'人数対象外':audience(n,auth));
 if(reason)return {reason,holds:[]};
 const [lo,hi]=dates[n],list=[];
 const bookings=n===2?[...holds.slice(0,3),...holds.slice(3,7),[0,'middle',23.04,25.8],[0,'orb',25.8,31.15],[0,'door',31.15,34.78]]:[...holds.slice(0,2),[1,'home',24.6,30.22],[1,'sidestep',30.22,38.51],[1,'home',38.51,39.4],...holds.slice(3)];
 for(const [id,k,start,end] of bookings){
  if(id>=n||start>=hi||end<=lo)continue;
  const a=Math.max(lo,start),b=Math.min(hi,end);
  if([...external,...list].some(([peer,key,s,e])=>{
   if(peer===id||s>=b||e<=a)return false;
   if(!places[key])return true;
   const [x,z]=places[key],q=places[k];
   return k===key||Math.hypot(q[0]-x,q[1]-z)<2.78;
  }))return {reason:'通路待ち',holds:[]};
  list.push([id,k,a,b])
 }
 return {reason:null,holds:list}
}
export function session(){
 let claims=[],ticket=0,count=0;
 function stop(){claims=[];ticket++}
 return {stop,open(n,a,others=[]){
  stop();count=n;const p=plan(n,a,others);claims=p.holds;
  return {id:ticket,reason:p.reason}
 },allowed(id,a){if(id!==ticket||!claims.length)return false;if(refuse(a)||audience(count,a)){stop();return false}return true},
 at(t){return claims.filter(([,k,s,e])=>s<=t&&e>t).length},
 get size(){return claims.length}}
}
