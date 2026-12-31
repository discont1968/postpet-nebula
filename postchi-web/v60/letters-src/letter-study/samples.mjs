// Private fixture pack only. Exact source content + explicit "now" selection.
// A hand-drawn glyph may only stand for the exact text it depicts.
export const lakeExamples=Object.freeze([
 ['H','湖でキャンプ','湖でキャンプをしたよ。火を囲んでいたら、いつの間にか空いっぱいの星。'],
 ['A','広い湖','湖に、一番星。'],
 ['B','手書きの一枚','また、ここで。'],
 ['C','縦の一枚','星が降る夜。'],
 ['D','二枚の写真','湖の夕暮れと焚き火。遠くからと、近くから。'],
 ['E','三枚の写真','湖でお気に入りの三枚を選んだよ。'],
 ['F','時間の流れ','夕方から夜まで、湖の空を三回撮ったよ。'],
 ['G','写真と絵','湖の絵を描いたよ。'],
 ['I','小さな立体','湖を手のひらに。']
].map(Object.freeze));
export function printForm({body,note,art}){
 if(art==='none')return null;
 if(art==='later')return 'H';
 if(art!=='now')return null;
 const n=lakeExamples.find(([,,text])=>text===body)?.[0];
 return !n || (note && !'DEF'.includes(n)) ? 'H' : n;
}
