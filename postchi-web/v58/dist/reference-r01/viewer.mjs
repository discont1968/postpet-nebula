import book from './edition.mjs'
const by=id=>document.getElementById(id),tray=by('tray'),strip=by('strip'),mode=by('mode'),fold=by('fold')
const page=()=>{let el=document.createElement('section');strip.append(el);return el}
const cover=page()
cover.innerHTML='<div class="head">PostPet <small>TECHNICAL<br>REFERENCE</small></div><h1>技術仕様書</h1><img src="device.svg" alt="架空の通信端末の分解イメージ"><div class="imprint"></div>'
cover.lastChild.textContent=book.id+'　 REV.'+book.revision+'　 /　'+book.date
for(let i=0;i<3;i++){
 const el=page()
 for(let [num,title,status,...lines] of book.chapters.slice(i*2,i*2+2)){
 const article=document.createElement('article')
 for(let [tag,txt] of [['small',status],['h2',num+'　'+title],...lines.map(t=>['p',t])]){
 const a=document.createElement(tag);a.textContent=txt;article.append(a)}
 el.append(article)}
 const diagram=document.createElement('div');diagram.className='diagram'
 for(let item of [['設計','移植','検収'],['自室','訪問','帰宅'],['許可','設定','規定']][i]){const span=document.createElement('span');span.textContent=item;diagram.append(span)}
 el.children[0].after(diagram)
}
let pos=0,goal=0,reading=false,frame=0,then=0
const sheets=[...strip.children],reduced=matchMedia('(prefers-reduced-motion:reduce)')
function draw(){
 let w=tray.clientWidth,h=tray.clientHeight,t=pos*pos*(3-2*pos)
 let ang=(1-t)*Math.PI*.499+t*.06,dx=Math.cos(ang),dz=Math.sin(ang)
 const scale=Math.min((w-30)/(420*(1+3*dx)),(h-28)/510,1.22)
 strip.style.transform='translate(-50%,-50%) scale('+scale+')'
 strip.style.width=(1+3*dx)*420+'px'
 sheets.forEach((s,i)=>{
 let angle=i?(i%2?-ang:ang):0,X=i?(1+(i-1)*dx)*420:0,Z=i&&!(i%2)?420*dz:0
 s.style.transform='translate3d('+X+'px,0,'+(Z-i*.05)+'px) rotateY('+angle+'rad)'
 s.style.filter='brightness('+(1+(i%2?-.31:.08)*Math.sin(Math.abs(angle)))+')'
 s.style.visibility=i&&pos===0?'hidden':'visible'
 })
 fold.textContent=goal?'たたむ':'ひらく';mode.textContent=reading?'全体':'拡大'
 by('hint').textContent=reading?'上下にスクロールして読めます':goal?'タップして拡大　・　全6章':'PP-TR-001　／　技術仕様書'
}
function tick(now){
 if(!then)then=now
 pos+=Math.sign(goal-pos)*Math.min(Math.abs(goal-pos),(now-then)/1450);then=now;draw()
 if(goal!==pos)frame=requestAnimationFrame(tick);else{frame=then=0}
}
function change(g){reading=false;tray.classList.remove('read');goal=g;if(reduced.matches){pos=g;draw()}else if(!frame)frame=requestAnimationFrame(tick)}
fold.onclick=()=>change(1-goal)
mode.onclick=()=>{cancelAnimationFrame(frame);frame=then=0;goal=pos=1;reading=!reading;tray.classList.toggle('read',reading);tray.scrollTop=0;draw()}
strip.onclick=()=>{if(!goal)change(1);else if(!reading)mode.click()}
addEventListener('resize',draw);draw()
if(!location.search.includes('closed')) requestAnimationFrame(()=>change(1))
