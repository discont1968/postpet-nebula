import {ready,printing} from './print.js';
const $=id=>document.getElementById(id),canvas=$('stage'),ctx=canvas.getContext('2d'),fold=$('fold'),tabs=[...document.querySelectorAll('nav button')],labels=tabs.map(b=>b.textContent);
const raw=document.createElement('canvas'),paint=raw.getContext('2d'),mask=document.createElement('canvas'),mat=mask.getContext('2d');
const {PI,sin,cos,exp,abs,min,max,hypot}=Math;
const clamp=(x,l=0,h=1)=>max(l,min(h,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
let tex,depth,frame,w,h,unit,zoom=1,px=0,py=0,id=0,amount=0,goal=0,last=0,raf=0,version=0,cache={},S=0,limits=[0,0];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
function resize(moving=false){
 const r=canvas.getBoundingClientRect();unit=min(2.8,max(devicePixelRatio,1.5),Math.sqrt((moving?360000:2700000)/(r.width*r.height)));
 w=canvas.width=raw.width=Math.round(r.width*unit);h=canvas.height=raw.height=Math.round(r.height*unit);
 mask.width=Math.ceil(w/3);mask.height=Math.ceil(h/3);
 frame=paint.createImageData(w,h);depth=new Float32Array(w*h);render()
}
function triangle(a,b,c){
 const ax=a[0],ay=a[1],ex=b[0]-ax,ey=b[1]-ay,fx=c[0]-ax,fy=c[1]-ay;
 const det=ex*fy-ey*fx;
 if(abs(det)<.0001)return;
 const xmin=max(0,Math.ceil(min(ax,b[0],c[0]))),xmax=min(w-1,Math.floor(max(ax,b[0],c[0]))),
 ymin=max(0,Math.ceil(min(ay,b[1],c[1]))),ymax=min(h-1,Math.floor(max(ay,b[1],c[1])));
 if(xmax<xmin||ymax<ymin)return;
 const source=det>0?tex.front:tex.back,src=source.data,buf=frame.data;
 const di=fy/det,dj=-ey/det,wi=source.width,hi=source.height;
 const bz=b[2]-a[2],cz=c[2]-a[2],bu=b[3]-a[3],cu=c[3]-a[3],bv=b[4]-a[4],cv=c[4]-a[4],br=b[5]-a[5],cr=c[5]-a[5];
 for(let y=ymin;y<=ymax;y++){
 let i=((xmin-ax)*fy-(y-ay)*fx)/det,j=((y-ay)*ex-(xmin-ax)*ey)/det;
 for(let x=xmin,p=y*w+x;x<=xmax;x++,p++,i+=di,j+=dj){
 if(i<-.0001||j<-.0001||i+j>1.0001)continue;
 const z=a[2]+bz*i+cz*j;if(depth[p]>z)continue;depth[p]=z;
 let u=(a[3]+bu*i+cu*j)*(wi-1.001),v=(a[4]+bv*i+cv*j)*(hi-1.001);
 let U=u|0,V=v|0,dx=u-U,dy=v-V,idx=4*(V*wi+U),o=p*4;
 const light=a[5]+br*i+cr*j;
 for(let k=0;k<3;k++){
 const l=idx+k,m=l+wi*4;
 buf[o+k]=((src[l]*(1-dx)+src[l+4]*dx)*(1-dy)+(src[m]*(1-dx)+src[m+4]*dx)*dy)*light
 }
 buf[o+3]=255
 }
 }
}
function render(){
 if(!tex||!w)return;
 const book=id===1,A=tex.aspect,turn=book?ease(amount):ease(amount/.53),down=book?1:ease((amount-.50)/.5);
 
 const xAngle=(1-turn)*PI,yAngle=(1-down)*PI;
 const bob=sin(PI*amount),roll=(-.047*(1-turn)+.018*sin(PI*down))*(book?-.78:1);
 const cx=-A*.5*(1-turn),cy=-.5*(1-down);
 let scale0=min(w*.79/A,h*.80/(book?2:1),unit*560),scale1=min(w*.90/(2*A),h*.90/2,unit*595);
 S=zoom/((1-turn)/scale0+turn/scale1);
 limits=[max(0,S*A*(1+turn)*.5-w*.42),max(0,S*(1+down)*.5-h*.42)];
 px=clamp(px,-limits[0],limits[0]);py=clamp(py,-limits[1],limits[1]);
 const sx=w/2+px,sy=h/2+py;
 const N=72,M=book?34:64;
 const mesh=[],sn=sin(roll),cs=cos(roll);
 const row=(j,i)=>j*(N+1)+i;
 // A right-hand outer fold wraps the already doubled horizontal fold.
 // Integrate a variable curvature strip on either side of each crease.
 function hinge(t,a,D,r){
 if(t<=0)return [t,0,0];
 const len=r*a,ang=min(a,t/r);
 let s=max(0,t-len),bow=.035*sin(a)*sin(PI*s/D);
 return [r*sin(ang)+s*cos(ang)-bow*sin(ang),r*(1-cos(ang))+s*sin(ang)+bow*cos(ang),ang]
 }
 const cols=[];
 for(let i=0;i<=N;i++){
 let t=2*i/N-1,x=A*t*(.26+.74*abs(t)),a=xAngle+.095*sin(xAngle)*(1-abs(t));
 cols.push([x,...hinge(x,a,A,book?.008:.009)])
 }
 for(let j=0;j<=M;j++){
 const t=2*j/M-1,y=book?t:t*(.3+.7*abs(t)),[yy,z0]=hinge(y,yAngle,1,.003);
 for(let i=0;i<=N;i++){
 let [x,xx,dz,ang]=cols[i],u=(x/A+1)/2,v=(y+1)/2;
 let X=xx-sin(ang)*z0,Y=yy,Z=dz+cos(ang)*z0;
 const creaseX=exp(-abs(x)*24),creaseY=book?0:exp(-abs(y)*23);
 const loose=.014*(.32*sin(6*X+Y)+.38*sin(5*Y-X)+.25*sin(4*Y+X*4))*(.3+.7*amount);
 Z+=loose+.011*(1-creaseX)*turn+.009*(1-creaseY)*down+.012*(X*X+Y*Y)*amount+.007*sin(3*X-2*Y)+.006*X;
 const rise=.09*bob;
 let dx=X-cx-.085*Z,dy=Y-cy-.058*Z;
 let screenX=sx+S*(dx*cs-dy*sn),screenY=sy+S*(dx*sn+dy*cs);
 let foldTone=1-(book?.135:.065)*creaseX*turn-.07*creaseY*down+.019*sin(Y*14+X*3)*amount;
 if(book)foldTone-=.06*exp(-abs(x)*7)*turn;
 mesh.push([screenX,screenY,Z,u,v,foldTone,screenX+S*(rise+Z*.24),screenY+S*(rise+Z*.34)]);
 }}
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
 const p=mesh[row(j,i)],l=mesh[row(j,max(0,i-1))],r=mesh[row(j,min(N,i+1))],a=mesh[row(max(j-1,0),i)],b=mesh[row(min(j+1,M),i)];
 let ax=r[0]-l[0],ay=r[1]-l[1],az=(r[2]-l[2])*S,bx=b[0]-a[0],by=b[1]-a[1],bz=(b[2]-a[2])*S;
 let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,den=hypot(nx,ny,nz)||1;
 const light=((-nx*.42-ny*.55+nz*.72)*(nz<0?-1:1))/den;
 p[5]*=clamp(.53+.64*light,.58,1.08);
 }
 depth.fill(-20);frame.data.fill(0);
 mat.clearRect(0,0,mask.width,mask.height);mat.fillStyle='#342c36';
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){
 let k=row(j,i),a=mesh[k],b=mesh[k+1],c=mesh[k+N+1],d=mesh[k+N+2];
 triangle(a,b,c);triangle(c,b,d);
 }
 // Project the four paper panels onto the white backing along the studio light.
 for(let f=0;f<4;f++){
 let x0=f%2*N/2,y0=(f>>1)*M/2;
 mat.beginPath();let point=(x,y)=>{const p=mesh[row(y,x)];mat.lineTo(p[6]/3,p[7]/3)};
 for(let i=0;i<=N/2;i++)point(x0+i,y0);
 for(let j=1;j<=M/2;j++)point(x0+N/2,y0+j);
 for(let i=N/2-1;i>=0;i--)point(x0+i,y0+M/2);
 for(let j=M/2-1;j>0;j--)point(x0,y0+j);
 mat.closePath();mat.fill()
 }
 ctx.clearRect(0,0,w,h);
 for(let [dx,dy,blur,alpha] of [[.018,.037,.051,.22],[.005,.011,.012,.21]]){
 ctx.save();ctx.globalAlpha=alpha;ctx.filter='blur('+max(1,S*(blur+bob*.05))+'px)';ctx.drawImage(mask,S*dx,S*dy,w,h);ctx.restore()
 }
 paint.putImageData(frame,0,0);
 ctx.drawImage(raw,0,max(1,S*(book?.008:.006)*(1-.75*amount)));ctx.globalCompositeOperation='source-atop';
 ctx.fillStyle='rgba(52,36,30,0.43)';ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation='source-over';ctx.drawImage(raw,0,0)
}
function ui(){
 let action=goal?'たたむ':'ひらく';if(id===1&&goal)action='閉じる';
 fold.querySelector('span').textContent=action;canvas.setAttribute('aria-label',labels[id]+'を'+action);fold.disabled=!tex;
 $('notice').textContent=!tex?'印刷物を準備しています':id===2?'三面図の見本です。寸法・色番号は仮の値です。':zoom>1?'ドラッグして移動':goal?'タップして拡大できます':id===1?'アバターの行動規定　・　本文は準備中です':'タップしてひらく';
 $('small').disabled=zoom<=1;$('large').disabled=zoom>=4.5;
 canvas.style.cursor=zoom>1?'grab':goal?'zoom-in':'pointer'
}
function step(t){
 if(!last)last=t;
 amount+=Math.sign(goal-amount)*min(abs(goal-amount),min(150,t-last)/(id===1?1150:2000));
 last=t;if(amount!==goal){render();raf=requestAnimationFrame(step)}else{raf=0;last=0;resize();ui()}
}
function toggle(){
 if(!tex)return;goal=1-goal;zoom=1;px=py=0;ui();
 if(reduced.matches){amount=goal;render();return}
 if(!raf){resize(true);raf=requestAnimationFrame(step)}
}
async function show(i){
 let n=++version;id=i;tex=null;tabs.forEach((t,j)=>t.setAttribute('aria-pressed',j===i));cancelAnimationFrame(raf);raf=last=0;
 amount=goal=px=py=0;zoom=1;resize();ui();
 let a=await(cache[i]??=printing(i));if(n!==version)return;tex=a;render();ui()
}
function magnify(f,x=0,y=0){
 const z=clamp(zoom*f,1,4.5);px=x-(x-px)*z/zoom;py=y-(y-py)*z/zoom;zoom=z;if(z===1)px=py=0;ui();render()
}
const pointers=new Map();let moved=false;
const distance=()=>{let [a,b]=[...pointers.values()];return hypot(a.x-b.x,a.y-b.y)};
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);if(!pointers.size)moved=false;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size>1)moved=true};
canvas.onpointermove=e=>{
 let p=pointers.get(e.pointerId);if(!p)return;
 let dx=e.clientX-p.x,dy=e.clientY-p.y;if(!moved&&hypot(dx,dy)<5)return;moved=true;
 let d=pointers.size===2?distance():0;p.x=e.clientX;p.y=e.clientY;
 if(d){magnify(distance()/d);return}if(zoom>1){px+=dx*unit;py+=dy*unit;render()}
};
canvas.onpointercancel=e=>{moved=true;pointers.delete(e.pointerId)};
canvas.onpointerup=e=>{pointers.delete(e.pointerId);if(moved||pointers.size)return;if(!goal||raf)toggle();else if(zoom>1)magnify(1/zoom);else magnify(2.35,e.offsetX*unit-w/2,e.offsetY*unit-h/2)};
canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.002),e.offsetX*unit-w/2,e.offsetY*unit-h/2)};
canvas.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();toggle()}};
fold.onclick=toggle;$('large').onclick=()=>magnify(1.55);$('small').onclick=()=>magnify(1/1.55);
tabs.forEach((b,i)=>b.onclick=()=>{if(i!==id)show(i)});
window.onresize=()=>{px=py=0;resize()};
resize();await ready();
const qs=new URL(location.href).searchParams;
await show(['manual','protocol','model'].indexOf(qs.get('item'))<0?0:['manual','protocol','model'].indexOf(qs.get('item')));
if(qs.has('open'))requestAnimationFrame(()=>{if(!goal)toggle()});
