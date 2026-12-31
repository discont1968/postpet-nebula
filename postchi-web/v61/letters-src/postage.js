// Artwork and the monthly ticket are independent. Always save the chosen impression.
const themes = [
  [/マシュマロ|焚き火|焚火|たき火|キャンプファイヤー/,3],
  [/キャンプ|テント|野営|camping/i,1],
  [/誕生|ケーキ|お祝い|おめでとう|記念日|祝日|バースデー|birthday/i,4],
  [/本を|本屋|図書|書店|読書|文庫|小説|絵本|マンガ|漫画|勉強|book/i,5],
  [/珈琲|コーヒー|紅茶|お茶|カフェ|喫茶|ココア|coffee/i,6],
  [/列車|電車|鉄道|新幹線|駅で|乗り換え|train/i,13],
  [/ドライブ|車で|運転|高速道|クルマ|旅行|お出かけ|ツーリング|drive/i,7],
  [/舟|湖|ボート|富士|夕焼け|朝焼け|朝日|水面|lake/i,2],
  [/雪|冬|クリスマス|スキー|snow/i,11],
  [/紅葉|秋|もみじ|落ち葉|イチョウ/,10],
  [/海|浜辺|砂浜|泳|プール|貝|夏|ビーチ|beach/i,9],
  [/桜|花|春|散歩|公園|歩い|庭|植物|さんぽ/,8],
  [/昼寝|おやすみ|眠|ねこ|猫|ネコ|わんこ|寝て|のんびり|ひと休み/,12],
  [/ごはん|ご飯|食べ|料理|レストラン|おいし|美味|ランチ|ディナー|朝食|パン|オムライス|ハンバーグ|カレー|パスタ|ラーメン|寿司|お弁当|夕食/,14],
  [/星|宇宙|夜空|プラネタリウム|月を|天体|銀河|ロケット|土星/,15],
];
const names=['手紙','キャンプ','湖の紙舟','焚き火','お祝い','本','喫茶店','ドライブ','桜','海辺','紅葉','雪だるま','お昼寝','列車','食卓','星空'];
export function impression(title,body,note='',slot='A'){
 const str=[title,body,note].map(t=>t.trim().normalize('NFKC')).join(' ');
 let seed=7;
 for(const c of str)seed=(Math.imul(seed,31)+c.codePointAt(0))>>>0;
 const motif=[body,title,note].map(part=>themes.find(([re])=>re.test(part.normalize('NFKC')))?.[1]).find(Boolean)??0;
 return {motif,seed,slot};
}
function perforations(){
 // Nine small half-round notches per side, with flat lands between the cuts.
 let d='M0 0';
 for(const [x,y] of [[1,0],[0,1],[-1,0],[0,-1]]){
  for(let i=0;i<9;i++)d+='l'+(x*2)+' '+(y*2)+'a3 3 0 0 0 '+(x*6)+' '+(y*6)+'l'+(x*2)+' '+(y*2);
 }
 return d+'Z';
}
const edge=perforations();
export function stamp(slot,print,blank=false){
 const variant=({A:0,C:1,D:2})[slot]??0;
 const i=blank?0:(names[print?.motif]?Number(print.motif):[1,2,3][variant]);
 const n=Number(print?.seed)>>>0;
 const rot=(n%7-3)*.18;
 const tint=(blank?[0,32,-34][variant]:((n%13)-6)+[0,4,-4][variant]);
 const frame=['#fffcf2','#fff5ef','#f2f9fc'][variant];
 const col=i%4,row=Math.floor(i/4);
 const rect=[col*256+10+(n%5),row*256+10+((n>>5)&3),232,232];
 const lines=[37,44,51].map(y=>'<path d="M-49 '+y+'q11 -5 23 0t23 0t22 0"/>').join('');
 const postmark=blank?'':'<g fill="none" stroke="#695588" opacity=".38" stroke-width="1.2"><circle cx="-1" cy="45" r="27"/>'+lines+'</g>';
 return '<span class="seal" role="img" aria-label="'+names[i]+'の切手"><svg class="art" viewBox="0 0 90 90" overflow="visible" aria-hidden="true">'+
 '<g transform="rotate('+rot+' 45 45)" class="cut"><path d="'+edge+'" fill="'+frame+'"/>'+
 '<svg x="6.5" y="6.5" width="77" height="77" class="art picture" viewBox="'+rect.join(' ')+'" overflow="hidden" style="filter:hue-rotate('+tint+'deg)"><image href="art/stamps.webp" width="1024" height="1024"/></svg></g>'+postmark+'</svg></span>';
}
