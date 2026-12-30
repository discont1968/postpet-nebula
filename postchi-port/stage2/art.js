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

const devices=[
  ['01', 'アイスブルー',       'ice',      false],
  ['02', 'チェリーピクニック', 'cherry',   true],
  ['03', 'ミントグリーン',     'mint',     false],
  ['04', 'ほしぞら',           'stars',    true],
  ['05', 'ラベンダー',         'violet',   false],
  ['06', 'デイジー',           'daisy',    true],
  ['07', 'サクラピンク',       'rose',     false],
  ['09', 'マンダリン',         'mandarin', false],
  ['10', 'わたぐも',           'cloud',    true],
  ['11', 'ミッドナイト',       'dusk',     false],]
.map(([id,name,key,pattern])=>({id,name,key,pattern,model:'PP-'+id}));
export const groups=[devices.filter(d=>!d.pattern),devices.filter(d=>d.pattern),charms,parts];
const asset=p=>new URL(p,import.meta.url).href;
const motifs = {
  cherry: `<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,
  stars: `<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,
  daisy: Array.from({length:6}, (_,i) =>
    `<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${i*60})" fill="#fffefa"/>`
  ).join('') + '<circle r="2.8" fill="#f7b01e"/>',
  cloud: `<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`
};

const placements = [
  [11,8,.84,-12], [44,8,.52,11], [129,10,.63,-8], [156,7,.82,16], [7,44,.68,-14],
  [88,38,.54,11], [117,51,.74,20], [148,61,1.14,-12], [168,43,.52,16], [26,55,1.02,11],
  [56,46,.72,-6], [4,76,.82,5], [12,105,1.12,-15], [2,133,.66,10], [8,161,.9,15],
  [21,188,1.15,-20], [5,208,.65,-6], [47,208,.87,13], [84,207,.56,0], [125,208,.84,-10],
  [157,201,1.08,20], [140,183,.6,8], [163,164,1.25,-16], [156,142,.66,3], [164,116,.9,10],
  [154,94,1.1,-8], [166,73,.76,11]
];
const stardust = [
  [24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],
  [7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]
];

function decoration(key) {
  if (!Object.hasOwn(motifs,key)) return '';
  const id = 'shop-print-' + key;
  const dots = key === 'stars' ? stardust.map(([x,y]) =>
    `<circle cx="${x}" cy="${y}" r="1" fill="#fff7c9"/>`).join('') : '';
  const marks = placements.map(([x,y,scale,angle],i) => {
    if (key === 'daisy' && i > 3) {
      y += i%2 ? 1.35 : -2;
      angle += i*7;
    }
    if (key === 'cloud') {
      angle = 0;
      if (i > 5) {
        y += i%2 ? 2.7 : -2.5;
        scale *= .92;
      }
    }
    if (key === 'cherry' && i > 5) {
      angle -= 8;
      scale *= .96;
    }
    return `<use href="#${id}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" opacity="${scale > .7 ? .94 : .71}"/>`;
  }).join('');
  return `<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${id}">${motifs[key]}</g></defs>${dots}${marks}</svg>`;
}

// English belongs to the paper label only. Detail, assistive
// names keep the original Japanese catalog values.
const printedNames = {
  ice: 'Ice Blue', mint: 'Mint Green', violet: 'Lavender',
  rose: 'Sakura Pink', mandarin: 'Mandarin', dusk: 'Midnight',
  cherry: 'Cherry Picnic', stars: 'Starry Sky', daisy: 'Daisy', cloud: 'Cotton Cloud'
};

function packageMarkup({id,key,pattern,name,model}) {
  return `<span class="sleeve">
    <span class="package" data-print-key="${pattern ? key : 'pearl'}">
      <span class="backing" aria-hidden="true">
        ${pattern ? decoration(key) : ''}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${id}</strong></span>
        <span class="toy"><img alt="" draggable="false" src="${asset('pp-'+id+'.webp')}"></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${name}</span>
        <b class="package-name" lang="en" aria-hidden="true">${printedNames[key] ?? name}</b>
        <span class="package-model">${model}${pattern ? '<span class="edition">SPECIAL</span>' : ''}</span>
      </span>
    </span>
  </span>`;
}
const icons=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'];
export const ico=i=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+icons[i]+'</svg>';
function bag(item,mini,asset,detail=false){
 const {id,no,en,chain,tone,size,x,y}=item;
 const image=chain?'ac-p'+id+'.webp':'ac-'+no+(detail?'-detail':'-card')+'.webp';
 let art='',print='',hook='class="catch l'+id+'"';
 if(!chain){
  // Align the hanging wire to the actual ring, even on asymmetrical charms.
  const left=50-size/2,top=70.8-size/2;
  art=` style="width:${size}cqw;height:${size}cqw;left:${left}cqw;top:${top}cqw"`;
  hook=`class="catch" style="left:${left+size*x-.68}cqw;top:30cqw;transform:none;height:${top+size*y-31}cqw"`;
  print=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(en.length+.7))}cqw"`;
 }
 return `<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${tone??id} ${mini?'mini':''} ${chain?'pe loops':'pg'}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${no}</b></span>
   <span class="window"></span><img class="item"${art} draggable="false" alt="" src="${asset(image)}">
  </span><span class="inkP"><b${print}>${en}</b><span>AC-${no}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${hook}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`;
}


export const title=i=>i.ja||i.name;
export const code=i=>i.model||'AC-'+i.no;
export function pack(item,detail=false){
 return item.model?packageMarkup(item):bag(item,!detail,path=>asset('shop/'+path),detail)
}
