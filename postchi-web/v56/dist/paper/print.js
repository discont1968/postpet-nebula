const N='#17294c',R='#d82b67',C='#fffaf0',L='#f9dae3',J='"LINE Seed JP","LINE Seed JP Extra","Hiragino Sans",sans-serif';
const load=async src=>{let img=new Image();img.src=new URL(src,import.meta.url);await img.decode();return img};
let ctx,logo;
export async function ready(){
 [logo]=await Promise.all([load('logo.svg'),document.fonts.load('700 30px "LINE Seed JP"'),document.fonts.load('400 30px "LINE Seed JP"'),document.fonts.load('700 30px "LINE Seed JP Extra"'),document.fonts.load('400 30px "LINE Seed JP Extra"')]);
}
function sheet(width,height,color,ratio=1.5){
 const canvas=document.createElement('canvas');canvas.width=width*ratio;canvas.height=height*ratio;
 ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.scale(ratio,ratio);ctx.lineCap=ctx.lineJoin='round';ctx.fillStyle=color;ctx.fillRect(0,0,width,height);return canvas
}
function block(x,y,s,fn){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fn();ctx.restore()}
function type(t,x,y,size,ink=N,weight=700,font=J){
 ctx.font=weight+' '+size+'px '+font;ctx.fillStyle=ink;ctx.fillText(t,x,y)
}
function path(d,color=N,w=3,fill=null){
 let p=new Path2D(d);if(fill){ctx.fillStyle=fill;ctx.fill(p)}
 if(w){ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke(p)}
}
function rule(x,y,w,col=N){path('M'+x+' '+y+'h'+w,col,2)}
function circ(x,y,r,c=N,fill=null,l=3){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(l){ctx.lineWidth=l;ctx.strokeStyle=c;ctx.stroke()}
}
function hatch(x,y,n){for(let i=0;i<n;i++)path('M'+(x+i*14)+' '+y+'l12 -17',R,5)}
function dots(x,y,w,h,op=1){
 ctx.save();ctx.globalAlpha=op;
 for(let i=0;i<w;i+=6)for(let j=0;j<h;j+=6)circ(x+i,y+j+(i%12)*.5,1.8,R,R,0);ctx.restore()
}
function word(x,y,w){ctx.drawImage(logo,x,y,w,w/3.93)}
function face(x,y,s,eyes=true){block(x,y,s,()=>{
 path('M-48 -9Q-45 -39 -34 -63Q-24 -87 -13 -63L0 -33Q18 -98 31 -64Q41 -49 47 -11Q62 4 52 23C43 45 -31 48 -49 28Q-66 9 -48 -9Z',N,4,C);
 path('M-41 -21L-29 -51L-18 -27M15 -26L27 -51L39 -20',N,3);
 if(eyes){circ(-24,8,11,N,N);circ(24,8,11,N,N);path('M-28 2q-7 6 0 12M20 2q-7 6 0 12',C,2)}
 else path('M-37 12q11 -19 22 0M13 12q11 -19 22 0',N,5);
 path('M-12 20q5 9 12 1q7 8 12 -1',N,4)
})}
function device(x,y,s,mode=0){block(x,y,s,()=>{
 ctx.save();ctx.beginPath();ctx.ellipse(-6,131,127,25,-.06,0,Math.PI*2);ctx.clip();dots(-147,97,300,68,.65);ctx.restore();
 const shell='M0 -145C72 -145 137 -22 133 27C127 175 -127 175 -133 27C-137 -22 -72 -145 0 -145Z';
 path('M62 -107L99 -176L113 -170L76 -101Z',N,4,C);circ(107,-178,21,N,C,4);
 path(shell,N,4,C);ctx.save();ctx.clip(new Path2D(shell));ctx.translate(8,4);dots(-151,-156,300,310,.67);ctx.translate(-15,-9);path(shell,N,2,C);ctx.restore();
 word(-42,-107,84);
 path('M-72 -66h144q12 0 12 12V38q0 13 -13 13H-71q-13 0 -13 -13V-54q0 -12 12 -12Z',N,4);
 path('M-68 -57h136q7 0 7 7V34q0 8 -7 8H-68q-7 0 -7 -8v-84q0 -7 7 -7Z',N,2.3);
 dots(-70,-52,140,91,.24);face(0,1,.77,mode!==2);
 for(let i=-1;i<2;i++){circ(49*i,89-Math.abs(i)*9,15,N,C,4);path('M'+(49*i-12)+' '+(88-Math.abs(i)*9)+'q7 18 23 6',N,1.6)}
})}
function num(n,t){type('0'+n,48,99,66,R,900,'Arial,sans-serif');type(t,155,95,43);hatch(653,91,7);rule(48,122,704)}
function footer(n){rule(48,639,704);type('POSTPET   /   USER GUIDE',48,677,19,N,700,'Arial,sans-serif');type('0'+n,720,677,21,R)}
function cover(){
 word(51,60,375);type('取扱説明書',52,238,69);type('家族とつながる通信端末',55,302,27);hatch(57,355,10);
 type('はじめに',55,438,26,R);
 ['端末をくるっと回したり、','部屋をのぞいたり。','まずは、ペットに','会いに行きましょう。'].forEach((t,i)=>type(t,55,486+i*37,23,N,400));
 device(533,395,1.23);path('M664 154l-15 -75h-90M585 375l117 -17h62M535 507l57 89h120',R,2.5);
 type('アンテナ',513,66,22);type('画面',713,344,20);type('操作ボタン',589,624,20);
 rule(52,646,694);type('PP  –  01     /     USER GUIDE',53,687,20,N,700,'Arial,sans-serif');type('保存版',670,687,22,R)
}
function guide(n){block((n-1)%2*800,Math.floor((n-1)/2)*720,1,()=>{
 num(n,['端末を回す','部屋に入る','ペットにふれる','次の集まりを見る'][n-1]);
 const words=[
 ['端末に指を置いて、左右にすべらせます。','裏側までぐるっと回してみましょう。'],
 ['端末の画面をタップすると、部屋が開きます。','右上の切り替えボタンからも移動できます。'],
 ['部屋にいるペットをタップしてみましょう。','どんな反応が返ってくるかな？'],
 ['端末の下にある吹き出しをタップすると、','次の集まりのカードに移動できます。']
 ][n-1];words.forEach((t,i)=>type(t,50,189+i*48,31,N,400));
 block(400,414,1,()=>{
 if(n===1){device(0,10,.88);path('M-160 -34q-180 70 12 101l-27 -23m27 23l-36 12M160 -34q180 70 -12 101l27 -23m-27 23l36 12',R,7)}
 if(n===2){device(-203,8,.77);path('M-76 -8H24l-25 -18M24 -8L-1 10',R,7);
 path('M70 -44l126 -67 131 58V73l-135 51L70 70ZM70 70l126 -60 131 63M196 -111V10',N,4);
 path('M228 -77l68 26v70l-68 -29ZM260 -64V3M228 -39l68 26',N,3);dots(144,51,122,22,.55);face(173,6,.82)}
 if(n===3){face(-50,20,1.82,false);path('M-172 -74l-31 -26m25 48l-41 -4M67 -72l36 -32M75 -50l40 -5',R,6);path('M96 -89C54 -130 108 -156 118 -123C132 -157 182 -129 118 -75Z',R,3,R);path('M159 131L74 65Q56 45 72 34Q85 26 126 56L103 -14Q101 -42 128 -27L156 22Q171 10 187 29Q200 19 217 36Q240 29 250 58L258 103',N,4,C)}
 if(n===4){path('M-274 -85H262q32 0 32 32V39q0 35 -32 35H14L-17 103L-30 74H-274q-29 0 -29 -35V-53q0 -32 29 -32Z',N,4);path('M-238 -31h89v64h-89ZM-238 -31l45 36 44 -36',R,5);type('次の集まり',-93,15,43);path('M191 25l20 61 14 -20 31 -9z',R,4,R);path('M173 9l-19 -8m40 1l-1 -20m15 26l17 -12',R,4)}
 });
 type(['左右にドラッグ','端末から部屋へ','タップしてごあいさつ','吹き出しから予定へ'][n-1],50,606,26,R);footer(n)
})}
function booklet(back){
 if(back){
 block(1100,0,1,()=>{ctx.scale(-1,1);word(52,52,250);type('アバター行動規定',53,200,47);type('AVATAR PROTOCOL',55,245,23,R,700,'Arial');dots(45,458,460,170,.57);mascot(300,463,1.94);rule(48,648,457);type('保存版　 /　 見本',55,689,22);ctx.fillStyle=R;ctx.fillRect(0,0,18,720);for(let y of [125,535]){ctx.fillStyle=N;ctx.fillRect(23,y,3,65)}})
 }else{
 word(52,54,240);type('アバター行動規定',51,218,46);type('この冊子について',53,345,30,R);['ペットがどう振る舞うかを、','家族とMuseで共有するための','冊子です。','本文は準備中です。'].forEach((t,i)=>type(t,54,400+i*47,28,N,400));type('目次',610,107,41);
 ['人格','伝言','行動','共有','演出'].forEach((t,i)=>{let y=178+i*101;rule(610,y-20,432);type('0'+(i+1),610,y+36,31,R);type(t,688,y+36,32);type(['性格と話し方','本人の言葉と感想','手紙と訪問','伝えてよいこと','しぐさと表情'][i],785,y+36,22,N,400)})
 }
}
export async function printing(id){
 let w=id===0?1600:id===1?1100:1672,h=id===1?720:id===2?941:1440;
 let a=sheet(w,h,C,id===2?1:1.5);
 if(!id)for(let j=1;j<=4;j++)guide(j);
 if(id===1)booklet(false);
 if(id===2)ctx.drawImage(await load('model.png'),0,0,w,h);
 let b=sheet(w,h,id===1?L:id===2?'#e3f5ff':C,id===2?1:1.5);
 if(id===1)booklet(true);
 else{
 if(id===2){for(let i=0;i<w;i+=20)path('M'+i+' 0v'+h,'#aad3e3',1);for(let i=0;i<h;i+=20)rule(0,i,w,'#c8e3ec')}
 block(w,0,1,()=>{ctx.scale(-1,1);if(!id)cover();else{word(42,47,205);type('NEBULA',40,181,83,N,900,'Arial');type('キャラクター設定資料',43,239,32);mascot(580,221,2.32);type('MODEL SHEET   /   01',45,405,22);hatch(46,315,13)}});
 block(0,h,1,()=>{ctx.scale(1,-1);for(let i=0;i<2;i++){const x=w*(.25+.5*i),y=h/4;face(x,y,1.3,!!i);word(x-97,y+95,194);hatch(x-50,y-138,7)}})
 }
 const texture=c=>c.getContext('2d').getImageData(0,0,c.width,c.height);
 const front=texture(a),back=texture(b);
 let seed=399;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
 for(let j=0;j<front.data.length;j+=4){let fuzz=12*(rand()+rand()-1);for(let k=j;k<j+3;k++){
 let f=front.data[k],b=back.data[k];front.data[k]=f+fuzz-(255-b)*.029;back.data[k]=b+fuzz-(255-f)*.029
 }}
 return {front,back,aspect:w/h}
}
function mascot(x,y,k){
 block(x,y,k,()=>{
 const pink='#f092b6',yellow='#ffe799',hot='#e64c88',ink='#123766';
 path('M20 54C72 56 56 -1 71 -10C78 -15 96 -5 88 4C73 6 87 73 25 64',ink,3,pink);
 path('M68 -6C69 -28 106 -31 107 -3C107 10 97 12 89 8C79 4 79 9 74 7Q67 6 68 -6Z',ink,3,yellow);
 path('M-15 24C-65 76 -32 80 -26 65L-15 27M-17 20C-24 43 -35 56 -17 74Q-21 90 -11 89Q-4 89 -3 80H6Q4 91 15 90Q22 89 21 73C37 57 19 28 19 24Z',ink,4,pink);
 path('M15 43C17 65 22 78 34 73Q50 62 21 29',ink,4,pink);
 const head='M-47 -5Q-46 -35 -29 -68Q-18 -88 -9 -55Q-5 -40 0 -38Q8 -79 19 -78Q34 -78 47 -9C76 17 47 42 0 42C-52 42 -72 15 -47 -5Z';
 path(head,ink,0,pink);ctx.save();ctx.clip(new Path2D(head));path('M-45 -31Q-21 -72 -5 -41L7 -42Q17 -74 47 -26V-92H-45Z',hot,0,hot);ctx.restore();path(head,ink,4);
 path('M-38 -10Q-22 -76 -14 -13ZM10 -13Q21 -78 36 -6Z',yellow,0,yellow);
 for(let x of [-22,24]){circ(x,10,14,ink,ink);block(x,10,1,()=>path('M-3 -10Q-14 0 -3 10Q-7 0 -3 -10Z',yellow,1,yellow))}
 path('M-10 22q0 8 9 3q8 7 12 -1',ink,4)
 })
}
