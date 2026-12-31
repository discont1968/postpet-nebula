// D01/D02 fixed 12x12 H03 stage. Original room geometry, shared F09r rasterizer.
import normal from '../../dist/letters/room.wasm'
import fast from './room4.wasm'
import {Group, Object3D, Vector3, Matrix3, Matrix4, SphereGeometry, BoxGeometry, PlaneGeometry, CylinderGeometry, CatmullRomCurve3, TubeGeometry, BufferGeometry, Float32BufferAttribute} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const pi=Math.PI, sin=Math.sin,cos=Math.cos,abs=Math.abs;
const white=0xfff9fb, cream=0xffedba,pink=0xff72aa,lav=0xa396e9,dark=0x202051;
const sunlight={
 morning:['#7b9fef','#a8dcff','#ffdcdb','#ffe69e',1,.985,.94],
 noon:['#4f59dd','#7da6ff','#aeceff','#ffbdf6',1,1,1],
 dusk:['#5146b4','#ef84ac','#ffc88d','#ff9a92',1,.86,.82],
 night:['#171a68','#4c48c1','#704bd4','#eea2f7',.78,.79,.99],
 late:['#101447','#272e8a','#4a4eac','#9064de',.56,.61,.89]
};
function sky(wasm,phase){
 const palette=sunlight[phase];
 const a=document.createElement('canvas');a.width=a.height=512;
 const c=a.getContext('2d'),g=c.createLinearGradient(80,0,400,512);
 palette.slice(0,4).forEach((col,i)=>g.addColorStop(i/3,col));c.fillStyle=g;c.fillRect(0,0,512,512);
 let seed=8578;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function glow(x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
 }
 c.globalCompositeOperation='lighter';
 for(let i=0;i<(phase==='late'?90:phase==='night'?165:63);i++){let x=rand()*512;glow(x,396-.51*x+100*(rand()+rand()-1),rand()*73+12,'#fa62bc20')}
 for(let i=0;i<560;i++){
  let x=512*rand(),y=512*rand(),r=rand()*1.6;
  c.fillStyle='rgba(232,247,255,'+(.32+rand()*.68)+')';
  c.beginPath();c.arc(x,y,r,0,pi*2);c.fill();
  if(i%29===0){glow(x,y,17,'#e5a2ffad');c.fillRect(x-6,y-1,12,2);c.fillRect(x-1,y-8,2,16)}
 }
 c.globalCompositeOperation='source-over';
 c.translate(...({morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[phase]));c.rotate(-.38);
 const planet=c.createLinearGradient(0,-48,0,46);planet.addColorStop(0,'#fff7dc');planet.addColorStop(.55,'#ffb4e3');planet.addColorStop(1,'#9870ed');
 glow(0,0,96,'#ffbfed99');c.fillStyle=planet;c.beginPath();c.arc(0,0,44,0,2*pi);c.fill();
 c.strokeStyle='#ffefc7';c.lineWidth=5;c.beginPath();c.ellipse(0,0,79,16,0,-1,pi+1);c.stroke();
 new Uint8Array(wasm.memory.buffer,wasm.stars(),512*512*4).set(c.getImageData(0,0,512,512).data)
}
export async function makeRoom(out){
 const {instance}=await WebAssembly.instantiate(WebAssembly.validate(fast)?fast:normal);
 const r=instance.exports,buf=r.memory.buffer,mt=new Float32Array(buf,r.matrix(),25),norm=new Matrix3(),mv=new Matrix4();
 
 let vc=0,ic=0;
 const occ=new Float32Array(buf,r.contact(),240000),cache=new Map(),geometry=new Float32Array(buf,r.geometry(),240000*6),idx=new Uint32Array(buf,r.tris(),600000);
 function shape(key,create){
  if(cache.has(key))return cache.get(key);
  const geo=create(),pos=geo.attributes.position,normals=geo.attributes.normal;
  const data={v:vc,n:pos.count,t:ic,count:geo.index?.count||pos.count};
  if(vc+data.n>240000||ic+data.count>600000)throw Error('Room geometry capacity exceeded');
  for(let i=0;i<pos.count;i++,vc++){
   geometry.set(pos.array.subarray(i*3,i*3+3),vc*6);
   geometry.set(normals.array.subarray(i*3,i*3+3),vc*6+3);
   if(geo.ao)occ[vc]=geo.ao[i];
  }
  if(geo.index)idx.set(geo.index.array,ic);
  else for(let i=0;i<data.count;i++)idx[ic+i]=i;
  ic+=data.count;cache.set(key,data);return data;
 }
 function group(parent,x=0,y=0,z=0){let o=new Group();parent.add(o);o.position.set(x,y,z);return o}
 function obj(parent,d,col,x,y,z,gloss=.16,mode=0){
  const o=new Object3D();parent.add(o);o.position.set(x,y,z);o.form={...d,col,gloss,mode};return o
 }
 function box(p,x,y,z,w,h,l,color,rad=0,g=.24){
  const d=rad?shape([w,h,l,rad].join(','),()=>new RoundedBoxGeometry(w,h,l,1,rad)):shape('box',()=>new BoxGeometry());
  const m=obj(p,d,color,x,y,z,g);if(!rad)m.scale.set(w,h,l);return m
 }
 function ball(p,x,y,z,w,h,l,col,g=.22){
  const m=obj(p,shape('egg',()=>new SphereGeometry(1,20,14)),col,x,y,z,g);m.scale.set(w,h,l);return m
 }
 function tube(p,arr,radius,col,g=.25){
  let d=shape(JSON.stringify(arr)+'r'+radius,()=>new TubeGeometry(new CatmullRomCurve3(arr.map(a=>new Vector3(...a))),Math.max(8,arr.length*2),radius,7,false));
  return obj(p,d,col,0,0,0,g)
 }
 function cyl(p,x,y,z,rad,h,col,bot=rad){
  const o=obj(p,shape('c'+bot/rad,()=>new CylinderGeometry(1,bot/rad,1,24)),col,x,y,z);o.scale.set(rad,h,rad);return o
 }
 const ease=(t,start,end)=>{const k=Math.min(1,Math.max(0,(t-start)/(end-start)));return k*k*(3-2*k)};
 const hold=(t,a,b,c,d)=>ease(t,a,b)-ease(t,c,d);
 const arc=(a,b,k)=>a+Math.atan2(sin(b-a),cos(b-a))*k;
 const shadow=(p,x,z,w,l,d=.4,y=.018)=>{
  const o=obj(p,shape('shadow',()=>new PlaneGeometry(2,2).rotateX(-pi/2)),0x992779,x,y,z,d,3);o.scale.set(w,1,l);return o;
 }
 const decor=new Group(),actors=new Group();
 const left=group(decor,-2.87,0,0),right=group(decor,0,0,-2.87);
 const lowLeft=group(decor,-2.87,0,0),lowRight=group(decor,0,0,-2.87);
 lowLeft.rotation.y=pi/2;
 left.rotation.y=pi/2;
 const tile=group(decor);
 box(tile,0,-.16,0,9.07,.3,9.07,0xf982c5,.075,.8);
 for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  box(tile,(i-5.5)*.75,-.036,(j-5.5)*.75,.748,.073,.748,(i+j)%2?0xff96c6:0xffaed9,.022,.36);
 }
 for(let i of [-1,1]){
  for(let y of [-.258,-.042]){
   box(tile,0,y,4.528*i,8.97,.019,.014,0xffe8fe);
   box(tile,4.528*i,y,0,.014,.019,8.97,0xffe8fe)
  }
  for(let j=1;j<12;j++){
   box(tile,(j-6)*.75,-.15,4.532*i,.012,.22,.012,0xffd9ff);
   box(tile,4.532*i,-.15,(j-6)*.75,.012,.22,.012,0xffd9ff);
  }
 }
 function jewel(p,x,y,z,w,c){
  const m=group(p,x,y,z);box(m,0,0,0,w,w,w,c,.04,.77);
  for(const a of [-1,1])for(const b of [-1,1]){
   box(m,0,a*w/2,b*w/2,w,.018,.018,0xffeeff);
   box(m,a*w/2,0,b*w/2,.018,w,.018,0xffeeff);
   box(m,a*w/2,b*w/2,0,.018,.018,w,0xffeeff);
  }
  return m
 }
 const jewels=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([x,z,w],i)=>jewel(actors,x,-.75,z,w,i%2?0xe69ae7:0xb4affc));
 box(tile,0,-.42,0,4.12,.42,4.12,0xbc85e2,.09,.8);
 function arch(parent,x,width,base,rise,col,sky=false){
  const wall=group(parent,x,0,0);
  const arc=Array.from({length:33},(_,i)=>[width*.5*cos(i*pi/32),base+rise*sin(i*pi/32),0]);
  const mesh=shape('arch'+width,()=>{
   const g=new BufferGeometry(),v=[],t=[];
   for(let i=0;i<arc.length;i++){
    const [x,y]=arc[i];v.push(x/width,-.5,0,x/width,y/(base+rise)-.5,0);
    if(i){let j=2*i;t.push(j-2,j-1,j,j,j-1,j+1)}
   }
   g.setIndex(t);g.setAttribute('position',new Float32BufferAttribute(v,3));g.computeVertexNormals();return g;
  })
  const panel=obj(wall,mesh,col,0,(base+rise)/2,0,.08,sky?2:1);panel.scale.set(width,base+rise,1);
  let path=[[width/2,.01,0],[width/2,base*.88,0],...arc,[-width/2,base*.88,0],[-width/2,.01,0]];
  tube(wall,path,.105,sky?0x9683ee:0xeb83c1,.68);
  tube(wall,path,.043,sky?0xf0d2ff:0xffd4e9,.55).position.z=.088;
  tube(wall,path,.023,white,.15).position.z=.124;
  if(!sky){
   for(let i of [-1,0,1]){
    const H=base+rise*Math.sqrt(1-i*i*.31);
    box(wall,i*width*.277,H/2,.03,.061,H,.075,0xdb81bb,.016);
    box(wall,i*width*.277,H/2,.075,.022,H,.015,0xfff6fb)
   }
   box(wall,0,base*.94,.05,width,.062,.075,0xd884c5,.012);
   box(wall,0,base*.94,.09,width,.02,.02,white);
  }
  box(wall,0,.12,.1,width+.14,.19,.25,0xffa7d4,.038);
 }
 arch(left,.36,4.63,2.31,1.09,0xffdbed);
 arch(right,.12,3.65,2.05,1.47,0x5641aa,true);
 for(const [wall,x,len] of [[left,-2.39,1],[right,2.48,.95],[right,-2.44,.84]]){
  box(wall,x,.49,0,len,.97,.11,0xffbcdf,.035,.59);
  box(wall,x,.97,0,len,.055,.15,0xffecff,.018,.75);
 }
 // Bookshelf and the reading couch
 const shelf=group(left,1.19,.02,.37);
 box(shelf,0,1.01,0,2.09,2,.51,0xcf5798,.05);
 for(let y of [1.37,2.03,.71])box(shelf,0,y,.02,2.18,.072,.62,0xffacd4,.022);
 for(let i=0;i<11;i++)for(let j of [0,1]){
  let h=.35+.19*abs(sin(i*4+j));
  box(shelf,-.89+i*.174,.75+j*.66+h*.5,.29,.146,h,.22,[0xdb80bb,0xf795c3,0xa992db,0xffc2dd,0xffcc9c][(i+j*3)%5],.013);
  box(shelf,-.89+i*.174,.84+j*.66,.405,.116,.025,.016,0xffecf5);
 }
 const couch=group(lowLeft,.58,0,1.09);
 shadow(couch,0,0,1.75,.91,.55);
 box(couch,0,.43,-.51,2.63,.94,.37,0xf5669e,.16);
 box(couch,0,.29,0,2.64,.36,1.04,0xe75597,.13);
 for(let i of [-1,1]){
  box(couch,i*.525,.86,-.4,1.05,.79,.33,0xff88b4,.15).rotation.x=-.13;
  box(couch,i*.52,.53,.05,1.03,.25,.92,0xff9ac4,.11);
  box(couch,i*1.20,.57,0,.35,.73,1.14,0xff80b0,.11);
  for(let j of [-1,1])cyl(couch,i*1.03,.095,j*.37,.071,.19,0xcf539d);
 }
 box(couch,.68,.88,-.09,.57,.52,.24,cream,.116).rotation.z=.25;
 // A lavender palm with individually folded leaves
 const plant=group(left,-1.76,0,.49);
 shadow(plant,0,0,.64,.57);cyl(plant,0,.35,0,.36,.66,0xb8a1ee,.26);
 cyl(plant,0,.65,0,.38,.074,0xfcd5fa);cyl(plant,0,.69,0,.31,.024,0x7464ad);
 for(let i=0;i<9;i++)cyl(plant,0,.76+i*.17,0,.09,.17,i%2?0x745ba8:0x8774c6,.128);
 for(let i=0;i<12;i++){
  const leaf=group(plant,0,2.12,0);leaf.rotation.y=i*2.4;
  const v=[],id=[];
  for(let j=0;j<=9;j++){
   let u=j/9,w=.158*sin(u*pi)**.74,h=.62*sin(2.9*u)+u*(i%2?.47:-.28),x=u*(i%2?.66:1.02);
   v.push(x,h,-w,x,h+.55*w,0,x,h,w);
   if(j)for(let k=0;k<2;k++){let q=j*3+k;id.push(q-3,q-2,q,q,q-2,q+1)}
  }
  obj(leaf,shape('leaf'+i%2,()=>{let g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();return g}),[0xb09ae6,0x9098e5,0x8a71cc][i%3],0,0,0,.47);
 }
 const desk=group(lowRight,.74,0,.68);
 shadow(desk,0,0,1.43,.68,.42);
 for(let x of [-.86,.86])for(let z of [-.31,.31])box(desk,x,.47,z,.11,.93,.11,0xe283c2,.03);
 box(desk,0,.96,0,2.13,.15,1.04,0xffaada,.065);
 const pc=group(desk,.23,1.08,-.12);pc.rotation.y=-.22;
 box(pc,0,.02,0,.64,.14,.52,0xd795d9,.05);
 box(pc,0,.54,0,1.08,.93,.65,0xffdbef,.12,.6);
 box(pc,0,.56,.33,.91,.72,.07,0x674992,.034);
 box(pc,0,.56,.37,.80,.60,.04,0x5756ba,.02);
 box(pc,0,.56,.396,.4,.26,.014,0xffe6ec);
 for(let i of [-1,1])box(pc,i*.094,.626,.408,.235,.026,.018,0xff6da7).rotation.z=i*.58;
 box(desk,.20,1.073,.34,.94,.081,.30,white,.03);
 for(let i=0;i<9;i++)for(let j=0;j<3;j++)box(desk,-.183+i*.095,1.12,.248+j*.091,.08,.024,.071,0xf7a9d6);
 // The back of the desk, visible from the cutaway side.
 box(desk,0,.65,-.35,1.82,.44,.1,0xef8ec1,.046);
 for(let i of [-1,1]){
   box(desk,i*.44,.68,-.417,.83,.31,.06,0xffb6d6,.025);
   ball(desk,i*.44,.68,-.459,.059,.059,.039,cream,.74);
 }
 for(let i=-2;i<=2;i++)box(pc,i*.096,.6,-.329,.036,.28,.02,0xac86b8,.009);
 const basket=group(decor,-2.39,.01,-2.33);
 shadow(basket,0,0,.75,.74);
 for(let i=0;i<3;i++){
  const book=group(basket,0,i*.129+.076,0);book.rotation.y=.17*i;
  box(book,0,0,0,.67,.113,.74,[0xb38cd6,0xff83ac,0x7f91eb][i],.023);
  box(book,-.02,0,0,.66,.066,.746,white);
 }
 const post=group(decor,2.44,.016,2.44);post.rotation.y=-2.36;
 shadow(post,0,0,.52,.43);
 cyl(post,0,.048,0,.22,.09,0xec65aa);
 cyl(post,0,.275,0,.056,.48,0xb98fdb);
 box(post,0,.66,0,.58,.43,.39,0xff619f,.12,.48);
 for(let i of [-1,1]){
  box(post,0,.66,i*.196,.306,.193,.021,white,.01);
  for(let j of [-1,1])box(post,j*.077,.705,i*.21,.189,.02,.014,0xff69a1).rotation.z=j*.54;
 }
 // The postbox acknowledges deliveries with a rising flag and a small burst of light.
 box(post,0,.892,0,.415,.018,.07,0x83316e,.009);
 const flag=group(actors,2.661,.673,2.254);
 flag.rotation.y=-2.36;
 const rod=group(flag);
 cyl(rod,0,.227,0,.022,.45,0x984f92);
 box(rod,.099,.422,0,.24,.152,.025,0xff6099,.012);
 ball(rod,0,0,0,.065,.065,.06,cream);
 const stars=Array.from({length:9},(_,i)=>{
  const m=group(actors);
  for(let j=0;j<2;j++)ball(m,0,0,0,.027,.117,.026,i%3?0xfff6bd:white).rotation.z=j*pi/2;
  return m;
 });
 const globe=group(left,1.72,0,.88);
 cyl(globe,0,2.80,0,.022,1.02,0xac6ba9);
 cyl(globe,0,2.45,0,.11,.12,0xffaa78);
 const lamp=group(actors,-1.99,2.18,-1.72);
 ball(lamp,0,0,0,.31,.31,.31,0xffefb6,.57).form.mode=1;
 const view=new Matrix4(),rot=new Matrix4(),ctx=out.getContext('2d',{alpha:false});
 function draw(root){
  root.updateMatrixWorld(true);
  root.traverseVisible(o=>{
   if(!o.form)return;
   const {v,n,t,count,col,gloss,mode}=o.form;
   mv.multiplyMatrices(view,o.matrixWorld);
   mt.set(mv.elements);mt.set(norm.getNormalMatrix(mv).elements,16);
   r.object(v,n,t,count,col,gloss,mode);
  })
 }
 if(typeof document!=='undefined')sky(r,'noon'); stars.forEach(o=>o.visible=false)
 return {geometry,idx,decor,left,right,lowLeft,lowRight,tile,jewels,couch,desk,shelf,post,flag,basket,globe,lamp,plant,arch,obj,group,box,cyl,ball,shadow,tube,shape,actors,view,rot,r,buf,ctx,draw}
}
