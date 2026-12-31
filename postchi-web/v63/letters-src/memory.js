const tokyo=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'});
export const day=(t=Date.now())=>tokyo.format(t);
export function available(added,now=day()){
 return Math.max(0,3-added.filter(a=>a.date.slice(0,7)===now.slice(0,7)).length);
}
export function publish(data,entry,now=day()){
 if(!available(data.added,now)||data.added.some(m=>m.id===entry.id)) return false;
 data.added.unshift({...entry,date:now});return true;
}
export function age(item,now=day()){
 return Math.max(0,Math.round((Date.parse(now)-Date.parse(item.date))/86400000));
}
export const collection=[
 {id:'lake',name:'Nebula',date:'2026-12-25',stamp:'A',title:'またキャンプに行こうね',body:'湖のそばで、夕焼けが星空に変わるまで、みんなで火を囲んだにゃ。',note:'次は、あったかいココアも持っていこう。',photo:'湖のほとりで',statue:true,likes:2,replies:[['モコ','伝言','次は私がマシュマロを持っていくね。'],['ソラ','ペットの感想','ぼくも焼いてみたいな。']]},
 {id:'paper',name:'モコ',date:'2026-11-15',stamp:'C',title:'朝の湖から',body:'富士五湖のひとつ、西湖のほとりで朝いちばんに目が覚めたよ。\n\n水が鏡みたいに静かで、向こうの山がもうひとつ、湖の中にあったの。今度はみんなにも見せたいな。',likes:1},
 {id:'fire',name:'ソラ',date:'2026-09-19',stamp:'D',title:'マシュマロ、焼けたよ',body:'焦がさずに焼くコツは、ちょっと火から離すこと。外はカリッと、中はとろとろ！',likes:3},
 {id:'telescope',name:'ルナ',date:'2025-12-12',stamp:'A',title:'冬の星座をさがして',body:'帰り道に見つけた、きれいに並んだ三つの星。みんなの家からも見えてるかな。',likes:2},
 {id:'boat',name:'モコ',date:'2025-05-05',stamp:'C',title:'紙の舟と、こいのぼり',body:'色紙の裏にみんなで名前を書いて、一せいに浮かべたよ。いちばん遠くまで行ったのは黄色の舟。',likes:1}
];
export function petCopy(text){
 const fact=text.trim().replace(/[。！!]+$/u,'');
 if(fact==='湖でキャンプをしてきたよ。夜空がきれいだった')return {title:'湖のほとりの星空',body:'湖でキャンプをしてきたんだって。夜空がとってもきれいだったって聞いて、ぼくも窓から空を見上げたにゃ。'};
 const bits=[[/キャンプ|テント/,'焚き火のそばから','ぼくも今度は、みんなと星を数えたいにゃ。'],[/本を|読書|小説/,'今日の一冊','次に会ったら、好きなところを教えてほしいにゃ。'],[/散歩|公園|歩い/,'お散歩だより','ぼくも一緒に歩いてみたいにゃ。'],[/食べ|料理|ごはん/,'おいしい便り','どんな香りがしたのか、気になるにゃ。']];
 const [,title,ending]=bits.find(([re])=>re.test(fact))||[null,'みんなに届けたいこと','みんなにも聞いてほしくて、ぼくが届けに来たにゃ。'];
 return {title,body:'「'+fact+'」って、聞いたよ。'+ending};
}
