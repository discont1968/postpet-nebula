// Original fictional landscapes for the material study. Local drawing only, no photo input.
const scenes=[];
export function landscape(phase){
 if(scenes[phase]) return scenes[phase];
 let seed=617;
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const c=document.createElement('canvas');c.width=1200;c.height=900;const g=c.getContext('2d');
 const poly=(pts,col)=>{g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);g.closePath();g.fillStyle=col;g.fill()};
 const dot=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()};
 const line=(x,y,X,Y,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
 const grad=(y,h,list)=>{const b=g.createLinearGradient(0,y,0,h);list.forEach((v,i)=>b.addColorStop(i/(list.length-1),v));return b};
 const glow=(x,y,r,color)=>{let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,color.slice(0,7)+'00');dot(x,y,r,a)};
 const pal=[
 ['#587faf','#9abada','#f5c6af','#ffc784','#ffdf96','#90799d','#576688','#314765','#192f41'],
 ['#282f73','#746bb4','#c48ab9','#ff9c88','#ffd2a1','#875c8a','#4a487b','#303759','#151e40'],
 ['#08123a','#172f61','#324982','#72669d','#e28c9b','#454472','#2a2c57','#181e44','#0d152d']
 ][phase];
 g.fillStyle=grad(0,470,pal.slice(0,5));g.fillRect(0,0,1200,900);
 const sx=[735,704,694][phase],sy=[244,362,546][phase];
 glow(sx,sy,335,['#fff7aeba','#ffba82cf','#f7a19960'][phase]);
 dot(sx,sy,35,'#fffbdc');glow(sx,sy,64,'#fff0ad95');
 for(let i=0;i<1500;i++){
  const x=rnd()*1200,y=rnd()*415,r=.35+rnd()*1.25,o=rnd();
  if(phase===0||o>phase*.45)continue;
  g.globalAlpha=(1-y/472)*(.36+o);dot(x,y,r,'#fffcec');
  if(i%29===0)glow(x,y,12,'#ecdef9bd');
 }
 g.globalAlpha=1;
 if(phase){const x=phase===1?815:728,y=phase===1?122:99;glow(x,y,72,'#fff6cb4d');g.save();g.translate(x,y);g.rotate(-.7);g.beginPath();g.arc(0,0,19,.23,Math.PI-.23);g.quadraticCurveTo(0,22,18.5,4.4);g.fillStyle='#fff6c5';g.fill();g.restore()}
 for(let i=0;i<52;i++){const x=rnd()*1200,y=80+rnd()*220,w=18+rnd()*147;g.globalAlpha=(phase===2?.025:.075);poly([[x-w,y+3],[x-w*.4,y],[x+20,y-5],[x+w,y-6],[x+20,y+3]],'#fff2db')}
 g.globalAlpha=1;
 function ridge(pts,col,jitter){
  const a=[];let py=0;
  for(let i=1;i<pts.length;i++){const [x,y]=pts[i-1],[u,v]=pts[i];for(let j=x;j<u;j+=3){py=py*.66+(rnd()-.5)*jitter;a.push([j,y+(v-y)*(j-x)/(u-x)+py])}}
  poly([[0,488],...a,[1200,488]],col)
 }
 ridge([[0,350],[190,285],[270,312],[432,243],[600,337],[698,383],[805,353],[928,285],[1030,325],[1201,232]],pal[5],7);
 poly([[392,264],[432,243],[495,279],[453,265],[459,279],[420,260],[393,279],[407,261]],phase===2?'#afa6c6':'#ffe2d4');
 ridge([[0,206],[119,271],[180,261],[339,355],[407,345],[573,407],[640,405],[760,439],[930,366],[1100,300],[1201,353]],pal[6],5);
 ridge([[0,340],[240,401],[344,424],[441,418],[603,467],[766,472],[940,420],[1092,387],[1202,316]],pal[7],6);
 function pine(x,y,h,col){
  line(x,y,x,y-h,h*.019,col);
  for(let i=1;i<32;i++){const dy=h*(i/38),w=(.04+i/150)*h*(.46+.48*rnd()),a=y-h+dy;for(const side of [-1,1]){
   const u=x+side*w*(.6+rnd()*.4);poly([[x,a-h*.07],[u,a+h*.043],[u-side*h*.024,a+h*.034],[x+side*w*.5,a+h*.032],[x,a+h*.051]],col);
   for(let n=0;n<6;n++){let t=rnd();line(x+(u-x)*t,a+t*h*.03,x+(u-x)*t+side*h*.018,a+(t*.04+rnd()*.04)*h,h*.004,col)}
  }}
 }
 for(let i=0;i<215;i++){let x=rnd()*1200,y=483-Math.pow(Math.abs(x-660)/670,2)*80;pine(x,y,7+rnd()*31,pal[7])}
 for(let i=0;i<18;i++)dot(793+rnd()*226,466+rnd()*4,rnd()*2.4,'#ffcf84');
 const water=document.createElement('canvas');water.width=1200;water.height=490;water.getContext('2d').drawImage(c,0,0);
 for(let y=480;y<900;y++){const t=(y-480)/420,dx=(rnd()-.5)*(9+t*66);g.drawImage(water,0,Math.floor(479-t*424+rnd()*4),1200,1,-40+dx,y,1280,1)}
 g.fillStyle=grad(480,900,['#65559522','#55228738','#0b1737a6']);g.fillRect(0,480,1200,420);
 for(let i=0;i<1330;i++){
  let a=rnd(),y=482+301*a,x=rnd()*1200;line(x,y,x+4+rnd()*47*a,y,.3+rnd()*1.6,rnd()>.5?'#fff2df48':'#1215323a')
 }
 for(let i=0;i<120;i++){
  let y=483+rnd()*234,x=(phase===2?728:sx)+(rnd()-.5)*(24+(y-483)*.6);line(x-6*rnd(),y,x+rnd()*31,y,1.1+rnd()*2,phase===2?'#ffe1a940':'#ffdda981')
 }
 poly([[0,513],[158,570],[363,667],[791,744],[1200,700],[1200,900],[0,900]],grad(540,900,[pal[8],phase===2?'#12192b':'#30243d']));
 for(let j=0;j<26;j++){let x=rnd()*291;pine(x,606+x*.24,185+rnd()*374,pal[8])}
 for(let j=0;j<10;j++)pine(1107+rnd()*131,735,230+rnd()*432,pal[8]);
 pine(331,693,295,pal[8]);pine(1007,778,316,pal[8]);
 glow(546,723,231,'#ff984c64');
 poly([[326,732],[456,564],[580,727],[451,753]],grad(562,752,['#ed9867','#bb4c57','#54264a']));
 poly([[456,564],[545,542],[708,674],[580,727]],grad(545,727,['#ffd078','#f0904e','#b64843']));
 poly([[456,564],[326,732],[353,735]],'#8f3b42');
 poly([[456,588],[383,735],[450,748],[557,729]],grad(588,739,['#ffb944','#fff3b1','#ffaf37']));
 line(456,589,450,746,4,'#9c4733');line(456,564,580,727,3,'#763b3a');
 line(456,564,281,743,1.5,'#fad2a6');line(545,542,746,695,1.3,'#ffdc9a');glow(467,705,135,'#ffb7439b');
 glow(748,795,153,'#ff773395');glow(748,774,68,'#ffad56b3');
 for(let j=0;j<16;j++){const t=j*.393;dot(748+Math.cos(t)*57,795+Math.sin(t)*13,rnd()*7+6,'#3b2c35')}
 poly([[718,787],[702,752],[734,767],[741,724],[757,757],[785,738],[779,781],[756,793]],'#ff8232');
 poly([[722,786],[730,767],[742,779],[754,754],[766,776],[779,767],[768,789],[744,794]],'#fff8a2');
 for(let j=0;j<34;j++)dot(708+rnd()*76,684+rnd()*74,rnd()*2.3,'#ffd579');
 for(let j=0;j<300;j++){const x=rnd()*1200,y=855+rnd()*57;line(x,y,x-8+rnd()*16,y-rnd()*64,1+rnd()*4,pal[8])}
 const image=g.getImageData(0,0,1200,900),d=image.data;for(let i=0;i<d.length;i+=4){const v=(rnd()-.5)*11;for(let j=i;j<i+3;j++)d[j]+=v}g.putImageData(image,0,0);
 return scenes[phase]=c.toDataURL('image/jpeg',.94);
}
