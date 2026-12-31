// ROOM 03. Distances on the floor are tile counts. World pitch is 0.75.
export const KEY='postchi:experiment:h03:fixture-owner:room-1:v1';
export const slots=[
  [1.55,4.58,'左奥'],[1.55,7.61,'左手前'],[5.97,1.54,'奥の壁'],[4.56,10.50,'手前']
];
export const fixed=[
  [0.78,1.55,1.21,2.91,'アルバム'],[3.04,.89,2.85,1.4,'通信デスク'],
  [1.35,10.54,2.55,2.55,'思い出の展示枠'],[11.25,11.25,1.12,1.12,'ポスト'],
  [9.5,.33,4.1,.66,'ドア']
];
export const items=[
 ['Lounge Chair','ラウンジチェア','RM-01','B0',2.30,2.04],
 ['Table Lamp','きのこランプ','RM-02','B1',1.54,1.54],
 ['Round Table','丸テーブル','RM-03','B2',2.36,2.36],
 ['Potted Plant','観葉植物','RM-04','B3',1.76,1.76],
 ['Stripe Wall','ストライプの壁','WL-01','C4'],
 ['Soda Tile','ソーダタイル','FL-01','C5'],
 ['Petal Wall','花びらの壁','WL-00','wall'],
 ['Pink Tile','ピンクタイル','FL-00','floor'],
 ['Reading Sofa','読書ソファ','HOME-01','sofa',2.86,1.48],
 ['Lavender Palm','星空ヤシ','HOME-02','palm',2.76,2.76]
];
export const isFurniture=i=>i<4||i===8||i===9;
export const kind=i=>isFurniture(i)?'家具':i%2?'床':'壁';
export const field=i=>i%2?'floor':'wall';
export const fresh=()=>({v:1,owner:'fixture-owner',revision:0,owned:[0,1,3,6,7,8,9],placements:[{id:8,turn:1},{id:9,turn:1},null,null],wall:6,floor:7});
export const clone=s=>JSON.parse(JSON.stringify(s));
export const findSlot=(s,id)=>s.placements.findIndex(p=>p?.id===id);
export const used=(s,id)=>isFurniture(id)?findSlot(s,id)>=0:s[field(id)]===id;
const allowed=(n,last)=>Number.isInteger(n)&&n>=0&&n<=last;
export function geometry(id,index,turn){
 const [x,z]=slots[index],w=items[id][4],d=items[id][5],a=turn*Math.PI/2;
 const front=[Math.round(Math.sin(a))||0,Math.round(Math.cos(a))||0];
 return {x,z,width:turn%2?d:w,depth:turn%2?w:d,front,approach:[x+front[0]*(d/2+1.39),z+front[1]*(d/2+1.39)]};
}
export function conflict({x,z,width:w,depth:d},other=[]){
 if(x<w/2||z<d/2||x+w/2>12||z+d/2>12)return '壁の外には置けません';
 for(const [cx,cz,cw,cd,name] of [...fixed,...other]){
  if(Math.abs(x-cx)<(w+cw)/2&&Math.abs(z-cz)<(d+cd)/2)return name+'に重なります';
 }
 if(x+w/2>7.45)return '入口とポストを結ぶ通路です';
 if(Math.hypot(Math.max(0,Math.abs(x-6.25)-w/2),Math.max(0,Math.abs(z-6.4)-d/2))<2.53)return '中央は交流と方向転換のために空けます';
 return '';
}
export function check(s,trial=false){
 if(!s||s.v!==1||s.owner!=='fixture-owner'||!Number.isSafeInteger(s.revision)||s.revision<0||
 !Array.isArray(s.placements)||s.placements.length!==4||!Array.isArray(s.owned)||
 !s.owned.every(i=>allowed(i,9))||new Set(s.owned).size!==s.owned.length||![0,1,3,6,7,8,9].every(i=>s.owned.includes(i))||
 ![4,6].includes(s.wall)||![5,7].includes(s.floor))return '保存データの形式が違います';
 const seen=new Set(),other=[];
 for(const [j,p] of s.placements.entries()){
  if(p===null)continue;
  if(!p||!allowed(p.id,9)||!isFurniture(p.id)||!allowed(p.turn,3)||seen.has(p.id))return '配置を確認してください';
  const g=geometry(p.id,j,p.turn),why=conflict(g,other);
  if(why)return why;
  seen.add(p.id);other.push([g.x,g.z,g.width,g.depth,items[p.id][1]]);
 }
 return trial||[...seen,s.wall,s.floor].every(i=>s.owned.includes(i))?'':'未所持の品は仮購入の確認が必要です';
}
export function change(s,id,target,turn){
 if(!allowed(id,9))throw Error('固定品は変更できません');
 const next=clone(s);
 if(!isFurniture(id))next[field(id)]=id;
 else {
  if(target!==-1&&!allowed(target,3))throw Error('候補外には置けません');
  const old=findSlot(next,id);
  if(old>=0)next.placements[old]=null;
  if(target!==-1)next.placements[target]={id,turn:turn??(old<0?[1,1,0,0][target]:s.placements[old].turn)};
 }
 const msg=check(next,true);
 if(msg)throw Error(msg);
 return next;
}
export function load(storage){
 const raw=storage.getItem(KEY);
 if(raw===null)return fresh();
 const s=JSON.parse(raw);
 if(check(s))throw Error('保存データを読み込めません');
 return s;
}
export function save(storage,owner,base,draft,buy=null){
 if(owner!==true)throw Error('閲覧専用です');
 if(JSON.stringify(load(storage))!==JSON.stringify(base))throw Error('別の画面で更新されました。再読み込みしてください');
 const next=clone(draft);
 if(JSON.stringify(base.owned)!==JSON.stringify(next.owned))throw Error('持ち物を確認してください');
 if(buy!==null){
  if(!allowed(buy,7)||next.owned.includes(buy)||!used(next,buy))throw Error('試し置きした品だけ仮購入できます');
  next.owned.push(buy);
 }
 next.revision=base.revision+1;
 const why=check(next);
 if(why)throw Error(why);
 storage.setItem(KEY,JSON.stringify(next));
 return next;
}
export const party=[[8.57,9.12,.55],[4.51,7.56,1.07],[9.59,4.88,.53],[5.96,4.68,.79]];
