import {profile} from './profile.js';
const {sin,cos,PI,exp,min,max,round}=Math,pad=26;
const dyes={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};
const names={ice:'水色',berry:'ピンク',iris:'すみれ',peach:'コーラル'};
const peak=t=>exp(-t*t);
// Software renderer to share the available GPU contexts with the room & device.
// Cull back-facing triangles and shade the rest in back-to-front order.
function triangle(a,b,c,pixels,width){
 const ax=a[0],ay=a[1], dx=b[0]-ax,dy=b[1]-ay, ex=c[0]-ax,ey=c[1]-ay;
 const det=dx*ey-ex*dy;
 if(det<.00001)return;
 const x0=Math.ceil(min(ax,b[0],c[0])),x1=max(ax,b[0],c[0]);
 const y0=Math.ceil(min(ay,b[1],c[1])),y1=max(ay,b[1],c[1]);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
  const p=((x-ax)*ey-(y-ay)*ex)/det,q=(dx*(y-ay)-dy*(x-ax))/det;
  if(p<-.00001||q<-.00001||p+q>1.00001)continue;
  const j=4*(x+y*width);
  for(let k=0;k<3;k++)pixels[j+k]=a[k+2]*(1-p-q)+b[k+2]*p+c[k+2]*q;
  pixels[j+3]=255;
 }
}
function plate(canvas,w,h,urgent,laser){
 const points=profile(w,h,urgent),N=points.length;
 const scale=min(3,max(2,devicePixelRatio));
 const width=round((w+pad*2)*scale),height=round((h+pad*2)*scale);
 // Do not clear the previous frame while changing the edge treatment.
 if(canvas.width!==width)canvas.width=width;
 if(canvas.height!==height)canvas.height=height;
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(canvas.width,canvas.height);
 const tangents=points.map(([x,y],i)=>{
  const [u,v]=points[(i+1)%N],l=Math.hypot(u-x,v-y);
  return [(v-y)/l,(x-u)/l];
 });
 const vertices=points.map(([x,y],i)=>{
  const [a,b]=tangents[(i+N-1)%N],[c,d]=tangents[i],l=Math.hypot(a+c,b+d);
  return {x,y,nx:(a+c)/l,ny:(b+d)/l};
 });
 const rings=[];
 function ring(inset,z,angle){
  rings.push({z,ct:cos(angle),st:sin(angle),vertices:vertices.map(({x,y,nx,ny})=>
   ({x:x-nx*inset,y:y-ny*inset,nx,ny,p:[0,0,0,0,0]}))});
 }
 if(laser){
  // Same perimeter on both faces. All wall normals lie in the XY plane.
  // Intermediate slices sample light through the depth without rounding the edge.
  for(let i=-6;i<=6;i++)ring(0,i*2,PI/2);
 }else{
  const cut=2.45;
  for(let i=0;i<=6;i++){
   const t=i*PI/12;
   ring(cut*(1-sin(t)),-12+cut*(1-cos(t)),PI-t);
  }
  for(let i=1;i<12;i++)ring(0,(12-cut)*(i/6-1),PI/2);
  for(let i=6;i>=0;i--){
   const t=i*PI/12;
   ring(cut*(1-sin(t)),12-cut*(1-cos(t)),t);
  }
 }
 const boundary=new Path2D();
 points.forEach(([x,y])=>boundary.lineTo(x,y));boundary.closePath();
 const cx=canvas.width/2,cy=canvas.height/2;
 // Each Cycles lookup column is a surface orientation. Rotate the lookup
 // with the view. Both the near wall and the edge seen through the plate
 // use the measured radiance of the corresponding cut.
 const angle=vertices.map(({nx,ny})=>Math.atan2(ny,nx)*180/PI);
 const columns=new Float32Array(N);
 function optical(a,b,c,d,e,f,dye,lut){
  const pixels=image.data;pixels.fill(0);
  const delta=(Math.atan2(-f,-e)-Math.atan2(.2912,.2382))*180/PI;
  for(let i=0;i<N;i++)columns[i]=(angle[i]-delta+720)%360;
  for(let j=0;j<rings.length;j++){
   const {z,vertices:row}=rings[j];
   const offset=360*((laser?0:25)+j*(laser?2:1));
   for(let i=0;i<N;i++){
    const {x,y,p}=row[i];
    p[0]=cx+(a*x+c*y+e*z)*scale;
    p[1]=cy+(b*x+d*y+f*z)*scale;
    const u=columns[i],lo=u|0,t=u-lo;
    const left=4*(offset+lo),right=4*(offset+(lo+1)%360);
    const red=lut[left]*(1-t)+lut[right]*t;
    const blue=lut[left+2]*(1-t)+lut[right+2]*t;
    const chroma=min(.85,max(0,blue-red)/115);
    for(let k=0;k<3;k++){
     const measured=lut[left+k]*(1-t)+lut[right+k]*t;
     p[k+2]=measured+7+chroma*(dye[k]-dyes.ice[k]);
    }
   }
  }
  // Back-facing triangles are visible through clear acrylic. Rasterize them
  // first, so a front bevel wins when the two overlap.
  for(const rear of [true,false]){
   for(let j=1;j<rings.length;j++){
    const prev=rings[j-1].vertices,next=rings[j].vertices;
    for(let i=0;i<N;i++){
     const n=(i+1)%N;
     const p=prev[i].p,q=prev[n].p,r=next[i].p,s=next[n].p;
     triangle(p,rear?r:q,rear?q:r,pixels,canvas.width);
     triangle(r,rear?s:q,rear?q:s,pixels,canvas.width);
    }
   }
  }
  ctx.putImageData(image,0,0);
  ctx.save();
  ctx.setTransform(a*scale,b*scale,c*scale,d*scale,cx+e*scale*12,cy+f*scale*12);
  ctx.globalCompositeOperation='destination-over';
  // Broad studio fill. No drawn glints, white outline or reflected stripes.
  const face=ctx.createLinearGradient(-w*.47,-h*.26,w*.46,h*.32);
  const tint=dye.map((v,k)=>round([222,230,241][k]+.075*(v-dyes.ice[k])));
  face.addColorStop(0,'rgba(242,245,249,.78)');
  face.addColorStop(.61,'rgba('+tint+',.82)');
  face.addColorStop(1,'rgba(223,230,240,.76)');
  ctx.fillStyle=face;ctx.fill(boundary);ctx.restore();
 }
 return function draw(a,b,c,d,e,f,dye,probe,lut){
  if(lut)return optical(a,b,c,d,e,f,dye,lut);
  const pixels=image.data;pixels.fill(0);
  let prev;
  for(const {z,ct,st,vertices:row} of rings){
   const band=laser?0:peak((z-6.4)/1.4)+peak((z+8)/1.3);
   for(const {x,y,nx,ny,p} of row){
    p[0]=cx+(a*x+c*y+e*z)*scale;
    p[1]=cy+(b*x+d*y+f*z)*scale;
    const u=(a*nx+c*ny)*st+e*ct,v=(b*nx+d*ny)*st+f*ct;
    const ix=4*(round(255.5+253*u)+512*round(255.5+253*v));
    const key=probe?probe[ix+1]/255:.62;
    const pos=x/w+.5+e*.28+z*.0018;
    const flash=peak((pos-.12)/.031)+peak((pos-.72)/.062)+peak((pos-.89)/.014);
    const glint=peak((.73*u-.68*v-.27)/.05)+peak((u+.55*v+.92)/.046);
    const white=min(1,.77*band+.51*flash+.85*glint+max(0,key-.66)*2.8+.81*peak((ct-.96)/.033));
    const opticalPath=laser ? .97-.24*sin(pos*19+ny*3)+.11*z/12:.87-.28*sin(pos*19+ny*3)+.39*peak((z+4)/3);
    const density=max(0,.56-key)*.94+(laser?
     .26*peak((z-12)/.6)+.18*peak((z+12)/.6):
     .19*peak((z+10.9)/.52)+.07*peak((z-8)/1.5));
    for(let k=0;k<3;k++)p[k+2]=255-(1-white)*((255-dye[k])*opticalPath+205*density);
   }
   if(prev)for(let i=0;i<N;i++){
    const j=(i+1)%N;
    triangle(prev[i].p,prev[j].p,row[i].p,pixels,canvas.width);
    triangle(row[i].p,prev[j].p,row[j].p,pixels,canvas.width);
   }
   prev=row;
  }
  ctx.putImageData(image,0,0);
  ctx.save();
  ctx.setTransform(a*scale,b*scale,c*scale,d*scale,cx+e*scale*12,cy+f*scale*12);
  ctx.globalCompositeOperation='destination-over';
  const offset=w*(e+.18);
  const face=ctx.createLinearGradient(-w*.55+offset,-h*.42,w*.53+offset,h*.7);
  for(const [x,t] of [[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])face.addColorStop(x,'rgba(255,255,255,'+t+')');
  ctx.fillStyle=face;ctx.fill(boundary);
  if(laser){
   // A single hairline at the abrupt change of surface normal.
   ctx.strokeStyle='rgba('+dye+',.88)';ctx.lineWidth=.85;ctx.stroke(boundary);
  }
  ctx.clip(boundary);
  // Through the front surface the rear contour appears closer (PMMA n=1.49).
  ctx.translate(-e*16,-f*16);
  if(laser){
   // In the reference render the back cut catches the dark studio flag
   // toward the upper left. Let its reflection move with the view angle.
   const edge=ctx.createLinearGradient(-w*.5+offset,-h*.28,w*.5+offset,h*.18);
   const dark=dye.map((v,i)=>round(v*[.16,.34,.56][i]));
   edge.addColorStop(0,'rgb('+dark+')');
   edge.addColorStop(.45,'rgba('+dark+',.76)');
   edge.addColorStop(.79,'rgba('+dye+',.73)');
   edge.addColorStop(1,'rgba('+dye+',.18)');
   ctx.strokeStyle=edge;ctx.lineWidth=1.55;ctx.stroke(boundary);
  }else{
   ctx.strokeStyle='rgba('+dye+',.47)';ctx.lineWidth=2.2;ctx.stroke(boundary);
   ctx.translate(e*4,f*4);ctx.strokeStyle='#ffffffee';ctx.lineWidth=1.2;ctx.stroke(boundary);
  }
  ctx.restore();
 };
}

export function frostPlaque(button,reduced){
 const query=new URLSearchParams(location.search),canvas=document.createElement('canvas');
 canvas.ariaHidden='true';
 const ui=document.createElement('section'),bar=document.querySelector('.samples'),toggle=document.createElement('button');
 ui.id='plate-tools';ui.ariaLabel='吹き出しの試作';
 toggle.className='test-plate';toggle.setAttribute('aria-controls',ui.id);toggle.textContent='試作';toggle.ariaLabel='吹き出しの試作';
 bar.append(toggle);button.after(ui);
 let origin=0,turn=0,swipe=false;
 let visible=false,width=0,height=0,render,probe,timer=0,last=-1000,down=false,px=0,py=0,pressure=0,velocity=0,link=0,previous;
 let optics;
 const settings={light:'studio',shape:'normal',ink:'print',edge:query.has('cut')?'ice':'auto',cut:query.get('cut')==='bevel'?'bevel':'laser'};
 let frozen=false;
 function group(key,title,options){
  const row=document.createElement('div');row.role='group';row.ariaLabel=title;
  const tag=document.createElement('strong');tag.textContent=title;row.append(tag);
  for(const [value,name] of Object.entries(options)){
   const b=document.createElement('button');
   b.dataset.option=value;b.ariaLabel=name;
   if(key==='edge'&&value!=='auto'){
    b.title=name;b.style.setProperty('--pigment',dyes[value]);b.className='bead';
   }else b.textContent=name;
   b.setAttribute('aria-pressed',settings[key]===value);
   b.onclick=()=>{
    settings[key]=value;
    for(const option of row.querySelectorAll('button'))option.setAttribute('aria-pressed',option===b);
    update();
   };row.append(b);
  }
  ui.append(row);
 }
 group('light','反射',{studio:'スタジオ',classic:'従来版'});
 group('cut','断面',{bevel:'面取りあり',laser:'直角・面取りなし'});
 group('shape','形状',{auto:'自動',normal:'ノーマル',burst:'重要'});
 group('edge','側面',{auto:'自動',...names});
 group('ink','文字',{print:'表面印刷',inside:'内部封入'});
 const hint=document.createElement('small');hint.textContent='吹き出しを左右にドラッグすると、側面が見えます';ui.prepend(hint);
 const still=document.createElement('a');still.href='plate-compare.html';still.textContent='単体写真を比較 ↗';still.target='_blank';still.rel='noopener';
 const foot=document.createElement('footer');
 if(!reduced){
  const hold=document.createElement('button');hold.textContent='揺れを止める';hold.setAttribute('aria-pressed','false');
  hold.onclick=()=>{
   frozen=!frozen;hold.setAttribute('aria-pressed',String(frozen));hold.textContent=frozen?'揺れを再開':'揺れを止める';
   link=0;schedule();
  };
  foot.append(hold);
 }
 foot.append(still);ui.append(foot);
 function panel(open){
  ui.hidden=!open;button.classList.toggle('inspectable',open);toggle.setAttribute('aria-expanded',open);
  if(open)requestAnimationFrame(()=>window.scrollTo({top:scrollY+button.getBoundingClientRect().top-max(48,(innerHeight-570)*.38),behavior:'instant'}));
 }
 panel(query.get('studio')==='1');toggle.onclick=()=>panel(ui.hidden);
 let urgent=false,tint='ice',planes=[];
 function update(){
  const laser=settings.cut==='laser';
  urgent=settings.shape==='burst'||settings.shape==='auto'&&button.dataset.priority==='important';
  const label=button.querySelector('.label').textContent;
  const signal=document.body.dataset.signal;
  tint=settings.edge==='auto'?(urgent?'peach':signal==='letter'?'berry':signal==='plan'?'ice':/タスク|イベント/.test(label)?'iris':'ice'):settings.edge;
  button.dataset.burst=urgent;button.dataset.ink=settings.ink;
  button.style.setProperty('--dye-plate',dyes[tint]);
  if(width&&height){
   render=plate(canvas,width,height,urgent,laser);
   planes=[...button.querySelectorAll(':scope>span')];
   for(const p of planes)p.style.transformOrigin=(width/2-p.offsetLeft)+'px '+(height/2-p.offsetTop)+'px';
   last=-1000;schedule();
  }
 }
 function schedule(){
  if(!timer&&visible&&!document.hidden&&render)timer=requestAnimationFrame(frame);
 }
 function frame(time){
  timer=0;
  if(!visible||document.hidden||!render)return;
  if(time-last<(down||Math.abs(velocity)>.01?15:32)&&!reduced){schedule();return}
  const dt=min(2.2,(time-last)/16.67);last=time;
  const t=reduced||frozen?0:time*.001;
  for(let i=0;i<3;i++){
   velocity+=((Number(down)-pressure)*.094-velocity*.41)*dt/3;
   pressure+=velocity*dt/3;
  }
  link*=Math.pow(.91,dt);
  if(!down)turn*=Math.pow(.8,dt);
  const float=sin(t*1.06),pitch=.285+.027*float-pressure*py*.16,yaw=-.218+.044*sin(t*.89)+link+pressure*px*.16+turn;
  const a=cos(yaw),b=0,c=sin(yaw)*sin(pitch),d=cos(pitch),e=sin(yaw)*d,f=-sin(pitch);
  const inside=settings.ink==='inside',z=inside?2:12;
  const lut=settings.light==='studio'?optics:null;
  render(a,b,c,d,e,f,dyes[tint],probe,lut);
  const tr='matrix('+[a,b,c,d,e*z,f*z].join(',')+')';
  for(const p of planes)p.style.transform=tr;
  const lift=1+.18*float-.52*pressure;
  button.style.transform='translate(-1px,'+(-2.6*float+pressure*3)+'px) rotate('+(-1.45+.35*sin(t*1.06+.5))+'deg)';
  canvas.style.filter=lut?
   'drop-shadow(1px '+2*lift+'px 2px #3b547818) drop-shadow('+4*lift+'px '+11*lift+'px '+9*lift+'px #28375626)':
   'drop-shadow(1px '+3*lift+'px 2.4px rgba('+dyes[tint]+',.35)) drop-shadow('+4*lift+'px '+10*lift+'px '+7*lift+'px #253c5a3a)';
  if(!reduced&&(!frozen||down||Math.abs(velocity)+Math.abs(pressure)+Math.abs(turn)>.0001))schedule();
 }
 const lamp=new Image();
 lamp.onload=()=>{
  const sample=document.createElement('canvas');sample.width=sample.height=512;
  const ctx=sample.getContext('2d');ctx.drawImage(lamp,0,0);probe=ctx.getImageData(0,0,512,512).data;schedule();
 };
 lamp.src='plate-probe.webp';
 const lighting=new Image();
 lighting.onload=()=>{
  const sample=document.createElement('canvas');sample.width=360;sample.height=50;
  const ctx=sample.getContext('2d');ctx.drawImage(lighting,0,0);
  optics=ctx.getImageData(0,0,360,50).data;schedule();
 };
 lighting.src='plate-optics.png';
 new ResizeObserver(([entry])=>{
  const w=entry.borderBoxSize?.[0]?.inlineSize??button.offsetWidth,h=entry.borderBoxSize?.[0]?.blockSize??button.offsetHeight;
  if(!w||!h)return;
  if(!canvas.parentNode){button.prepend(canvas);button.classList.add('etched')}
  width=w;height=h;update();
 }).observe(button);
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-signal']});
 new MutationObserver(update).observe(button.querySelector('.label'),{subtree:true,childList:true,characterData:true});
 new MutationObserver(update).observe(button,{attributes:true,attributeFilter:['data-priority']});
 new IntersectionObserver(([item])=>{visible=item.isIntersecting;if(visible)schedule()}).observe(button);
 document.addEventListener('visibilitychange',schedule);
 function aim(ev){
  const r=button.getBoundingClientRect();
  px=min(1,max(-1,2*(ev.clientX-r.left)/r.width-1));
  py=min(1,max(-1,2*(ev.clientY-r.top)/r.height-1));
 }
 button.addEventListener('pointerdown',ev=>{
  if(!ev.isPrimary||reduced)return;
  down=true;schedule();aim(ev);origin=ev.clientX;swipe=false;
  if(!ui.hidden)button.setPointerCapture(ev.pointerId);
 });
 button.addEventListener('pointermove',ev=>{
  if(!down||!ev.isPrimary)return;
  if(!ui.hidden){
   const dx=ev.clientX-origin;
   if(Math.abs(dx)>6)swipe=true;
   turn=max(-.78,min(1.14,dx/width*2.7));
  }
 });
 button.addEventListener('click',ev=>{
  if(swipe&&ev.detail){ev.stopImmediatePropagation();ev.preventDefault()}
  swipe=false;
 },true);
 if(reduced)hint.hidden=true;
 for(const evt of ['pointerup','pointercancel','blur'])window.addEventListener(evt,()=>{down=false});
 return {spin(angle){
  if(previous!=null&&visible&&!reduced&&!frozen)link=max(-.134,min(.134,link+((angle-previous+216)%144-72)*.006));
  previous=angle;
 }};
}
