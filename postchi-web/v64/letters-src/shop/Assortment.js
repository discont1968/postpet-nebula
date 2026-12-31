// Read-only shelf data from G. The two decimal coordinates mark the
// ring centre on the uncropped image. Size is in units of bag width / 100.
const charms=[
 // no, English print, Japanese title, tag tone, size, ring X, ring Y
 ["10","Nebula Milk","Nebula 乳白",0,76,0.414349,0.091473],
 ["11","Nebula Aqua","Nebula クリア",3,76,0.414349,0.091473],
 ["12","Nebula Lilac","Nebula ライラック",5,76,0.414349,0.091473],
 ["13","Floppy Disk","ミニフロッピーディスク",3,76,0.278548,0.092991],
 ["14","UFO","UFO",1,84,0.54954,0.206639],
 ["15","Letter","封筒",0,83,0.255178,0.205188],
 ["16","Stamp","切手",5,76,0.582588,0.119892],
 ["17","Crescent","三日月",3,76,0.429843,0.117772],
 ["18","Mint Dice","サイコロ",1,76,0.263637,0.232179],
 ["19","Gummy Bear","グミベア",2,76,0.436892,0.12701],
 ["20","Headphones","ミニヘッドホン",5,76,0.556666,0.123805],
 ["21","Planet","惑星",0,81,0.5,0.155233],
 ["22","Pixel Bolt","ピクセル稲妻",2,78,0.579231,0.116711],
 ["23","Voxel Toy","ボクセル端末",3,76,0.459988,0.159386],
 ["24","Air Mail","ラバーストラップ",4,86,0.191773,0.414808],
 ["25","Postchi","Postchi ロゴ",0,87,0.187528,0.339502],
 ["26","inue","inue",3,76,0.476348,0.09911],
 ["27","Nebula Tail","Nebulaのしっぽ",2,78,0.477886,0.10617],
 ["28","Ice Blue Mini","ミニパッケージ",1,77,0.543772,0.079929]
].map(([no,en,ja,tone,size,x,y])=>Object.freeze({
 id:Number(no)-1,no,en,ja,tone,size,x,y,type:'charm',chain:false
}));

const parts=[
 [3,'Ball Chain','ボールチェーン','chain'],[4,'Red Ring','レッドリング','connector'],[5,'Black Loop','ブラックループ','connector']
].map(([id,en,ja,type='charm'])=>Object.freeze({id,en,ja,type,chain:type!=='charm',no:'0'+(id+1)}));
const pieces=[...charms,...parts];

// A single editorial feature may occupy four cells. Never infer price or
// scarcity from an accessory's appearance, order, selected state or balance.
export function assortment(spotlight){
 const pick=spotlight?.rare===true&&spotlight.priceBand==='high'
  ?pieces.find(it=>'AC-'+it.no===spotlight.model):null;
 return ['チャーム','チェーンと連結部品'].map((name,i)=>{
  const items=pieces.filter(it=>it.chain===Boolean(i));
  const feature=items.includes(pick)?pick:null;
  if(feature)items.unshift(...items.splice(items.indexOf(feature),1));
  return {name,items,feature};
 });
}
