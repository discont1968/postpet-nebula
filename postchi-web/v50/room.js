import {model3} from './ride.js';
import {createLife,situation} from './behavior.js';
import {courier} from './courier.js';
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
 const {instance}=await WebAssembly.instantiate(await (await fetch('room.wasm?m=12')).arrayBuffer());
 const r=instance.exports,buf=r.memory.buffer,mt=new Float32Array(buf,r.matrix(),25),norm=new Matrix3(),mv=new Matrix4();
 let applyInterior,lighting='';const ambient=createLife();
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
 box(tile,0,-.16,0,6.07,.3,6.07,0xf982c5,.075,.8);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  box(tile,(i-3.5)*.75,-.036,(j-3.5)*.75,.748,.073,.748,(i+j)%2?0xff96c6:0xffaed9,.022,.36);
 }
 for(let i of [-1,1]){
  for(let y of [-.258,-.042]){
   box(tile,0,y,3.028*i,5.97,.019,.014,0xffe8fe);
   box(tile,3.028*i,y,0,.014,.019,5.97,0xffe8fe)
  }
  for(let j=1;j<8;j++){
   box(tile,(j-4)*.75,-.15,3.032*i,.012,.22,.012,0xffd9ff);
   box(tile,3.032*i,-.15,(j-4)*.75,.012,.22,.012,0xffd9ff);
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
 const ping=group(actors,.97,2.4,-2.13);
 box(ping,0,0,0,.46,.29,.04,0xfff5fc,.018);
 for(const i of [-1,1])box(ping,i*.11,.06,.027,.26,.03,.02,0xf74a9c).rotation.z=i*.59;
 const dreams=Array.from({length:3},()=>{
  const m=group(actors);
  for(const i of [-1,1])box(m,0,.092*i,0,.18,.044,.045,0xfff0a6,.018);
  box(m,0,0,0,.25,.044,.045,0xfff0a6,.018).rotation.z=.84;
  return m;
 });
 // Each pet has a separate head, eyelids, ears, paws, feet and tail pivot.
 function pet(kind,x,z,size,col,inner){
  const root=group(actors,x,0,z);root.scale.setScalar(size);
  const shade=shadow(root,0,0,1.28,.91,.52,.035);
  shadow(root,0,0,.64,.41,.56,.042);
  const torso=group(root),head=group(torso,0,1.23,.02),feet=[],arms=[],eyes=[],ears=[];
  const rabbit=kind===1,bear=kind===2,fox=kind===3;
  ball(head,0,0,0,.79,.6,.572,col,.26);
  const tail=group(torso,0,.39,-.19);
  if(fox){
   ball(tail,.63,.19,0,.27,.56,.26,col).rotation.z=-.79;
   ball(tail,.94,.51,0,.213,.267,.204,white).rotation.z=-.79;
  }else ball(tail,.04,.1,-.26,.245,.245,.245,white);
  ball(torso,0,.49,0,.43,.49,.35,col);
  ball(torso,0,.48,.21,.308,.34,.18,white);
  const mouth=group(head,0,-.178,.552);
  {
   ball(head,0,-.141,.507,fox?.31:.237,.178,.092,white);
   ball(mouth,0,.102,.048,.068,.043,.031,dark);
   mouth.position.z+=.052;
  }
  tube(mouth,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,dark,.04);
  const jaw=ball(mouth,0,-.008,-.01,.075,.068,.022,0xb12760,.02);
  for(const a of [-1,1]){
   const ear=group(head,(bear?.561:rabbit?.304:.37)*a,.345,0);ears.push(ear);
   if(bear){
    ball(ear,0,.065,0,.263,.251,.168,col);ball(ear,0,.074,.083,.174,.157,.104,inner)
   }else if(rabbit){
    ball(ear,0,.414,0,.215,.592,.153,col);ball(ear,0,.448,.07,.127,.438,.104,inner);
   }else{
    const earMesh=shape('pointed',()=>{
     let g=new SphereGeometry(1,16,14),p=g.attributes.position;
     for(let i=0;i<p.count;i++){
      const k=1-.51*p.getY(i);
      p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);
     }g.computeVertexNormals();return g
    });
    const e=obj(ear,earMesh,col,0,.229,0,.16);e.scale.set(.274,fox?.462:.602,.219);
    const mid=obj(ear,earMesh,inner,0,.208,.12,.1);mid.scale.set(.163,fox?.316:.39,.125);
   }
   const eye=group(head,(.298)*a,.044,.51);eye.rotation.y=a*.282;eyes.push(eye);

   ball(eye,0,0,.036,.086,.126,.064,dark,.13);
   ball(eye,-.032,.053,.095,.024,.026,.014,white,.03).form.mode=1;
   ball(head,.48*a,-.115,.443,.104,.056,.027,0xffa3af,.06).rotation.y=a*.57;
   feet.push(ball(root,.235*a,.106,.093,.175,.114,.206,col));
   let hand=group(torso,a*.34,.59,.175);arms.push(hand);
   ball(hand,0,-.101,.085,.124,.188,.153,col).rotation.x=-.28;
   if(fox)ball(hand,0,-.19,.141,.111,.099,.125,white);
  }
  if(rabbit){
   for(const a of [-1,1])ball(head,.407+a*.106,.499,.211,.134,.105,.061,0x61dfdb).rotation.z=a*.43;
   ball(head,.407,.499,.277,.075,.072,.046,cream)
  }
  if(bear){
   cyl(torso,0,.698,0,.433,.146,0x886ce4);
   box(torso,.176,.553,.358,.14,.32,.068,0xb798ff,.026).rotation.z=.36;
  }
  const point=new Vector3();
  const doze=bear?Array.from({length:3},(_,i)=>{
   const m=group(actors);
   ball(m,0,0,0,.079,.079,.075,0xbbdfff,.74);
   ball(m,-.029,.042,.053,.019,.019,.019,white);
   return m;
  }):[];
  // Each animation is computed from room time, so a camera change never restarts a routine.
  let lastTime=-1,attention=0;
  return {root,point,tick(t,speaking,az){
   const q=t*(1.95+kind*.21)+kind*1.7,step=sin(t*.94+kind*2.11),wave=sin(q*1.24);
   const bounce=Math.max(0,cos(q*.91))**8*(speaking?.135:.057);
   attention+=(Number(speaking)-attention)*(1-Math.exp(-8*Math.max(0,Math.min(.25,t-lastTime))));
   lastTime=t;
   const cycle=t%42;
   const nap=bear?hold(cycle,6,7.8,17,19)*(1-attention):0;
   const deskWalk=fox?hold(cycle,3,5,14,16):0;
   const type=fox?hold(cycle,5,5.6,13.4,14):0;
   const gaze=rabbit?hold(cycle,22,24,31,33):0;
   const hop=rabbit?hold(cycle,2,4.5,10.5,13)+hold(cycle,25,27,30,32):0;
   const walking=rabbit?sin(pi*hop):fox?sin(pi*deskWalk):0;
   const jump=walking*Math.abs(sin(7*t))*(rabbit?.31:.12);
   const seat=bear?couch.scale.y*.65:0;
   root.position.set(x+.048*step+(rabbit?.38*hop:fox?-.64*deskWalk:0),seat,
    z+.042*cos(t*1.05+kind*2.11)-(rabbit?.52*hop:fox?.39*deskWalk:0));
   const forward=-az+.47*sin(az+.69813)*(1-attention)+sin(q*.65)*.17+(rabbit?.29:fox?-.21:0);
   const turning=fox?hold(cycle,2.3,3.3,13.9,14.9):0;
   const viewing=fox?turning:rabbit?gaze:.64*nap;
   root.rotation.y=arc(forward,fox?3.4:rabbit?2.86:1.1,viewing*(1-attention));
   const sit=nap*.18;
   torso.position.y=.02+.025*wave+bounce+jump-sit;
   head.rotation.x=-.365+.054*sin(q*1.38)+.062*attention*sin(q*3)+nap*.53+.18*type-.32*gaze;
   head.rotation.y=.13*cos(q*.96)+sin(t*2.2)*.13*type;head.rotation.z=.065*wave+.29*nap;
   const blink=abs(sin(t*.864+kind*1.472+.51));
   for(let i=0;i<2;i++){
    const side=i*2-1;
    eyes[i].scale.y=Math.max(.069,Math.min(1,blink*13+.055)*(1-nap));
    ears[i].rotation.z=side*(rabbit?-.21:fox?-.31:-.082)+.075*sin(q*1.72+side)+side*(jump*.87+nap*.12);
    arms[i].rotation.z=side*(.25+.16*wave+attention*(1+.65*sin(3*q))+jump);
    arms[i].rotation.x=-type*(1.89+.48*sin(t*10+i*pi));
    arms[i].position.y=.59+.51*type;
    feet[i].position.y=.112+bounce+jump+.05*Math.max(0,side*sin(q*1.78))+.09*walking*Math.max(0,side*sin(t*9));
    feet[i].position.z=.093+sit+.144*walking*side*cos(t*9);
   }
   for(let i=0;i<doze.length;i++){
    const m=doze[i],k=(t*.57+i/3)%1;
    m.visible=nap>.05&&root.visible;
    m.position.copy(root.position);m.position.y+=1.19+.81*k;
    m.position.x+=.44+.14*sin(4*k);m.position.z+=.39;
    m.scale.setScalar((.58+k)*nap*sin(pi*k));
   }
   tail.rotation.z=.19*wave;tail.rotation.y=.35*sin(q*.98);
   jaw.scale.y=.006+attention*(.042+.032*sin(t*18));
   shade.scale.x=1.02-bounce-jump*.64;
  },anchor(){
   point.set(0,.62,0).applyMatrix4(head.matrixWorld).applyMatrix4(view);
   return {front:rot.elements[2]*root.position.x+rot.elements[10]*root.position.z>.35,x:.5+point.x/span,y:.5-point.y/span*852/736,r:size/span,h:size*(rabbit?1.33:1.08)/span};
  }}
 }

 const view=new Matrix4(),rot=new Matrix4(),ctx=out.getContext('2d',{alpha:false});
 const cat=courier({actors,group,obj,shape,shadow,view,rot,box});
 let car;
 const pets=[cat,pet(1,-1.34,2.25,.743,0xfff3e5,0xffa8bd),pet(2,-1.54,-.21,.785,0x71d1ff,0xbca4fc),pet(3,2.13,-.94,.81,0xff9a45,0xffe3b0)];
 let span=9.25,previous='',frame,points=[];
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
 return (t,angle,speaker,width,studio=false,tap=99,options={})=>{
  const az=angle-.69813,el=.441;
  const W=Math.max(1,Math.min(1160,Math.round(width))),H=Math.round(W*736/852);
  if(out.width!==W||!frame){
   out.width=W;out.height=H;
   frame=new ImageData(new Uint8ClampedArray(buf,r.image(),W*H*4),W,H)
  }
  if(options.ride){
   car??=model3({shape,obj,group,box,ball,tube,shadow,cyl});
   if(cat.scene.parent!==car.seat)car.seat.add(cat.scene);
   span=7.35;
   view.makeRotationX(.245).multiply(rot.makeRotationY(angle+.55));
   view.elements[13]=-1.31;
   r.begin(W,H,span,0);previous='';
   cat.tick(t,false,0,true,angle,tap,{...options,prop:'none'});
   car.update(t);draw(car.world);ctx.putImageData(frame,0,0);
   return [];
  }
  if(cat.scene.parent!==actors)actors.add(cat.scene);
  const visitor=options.visitor||0;
  cat.scene.visible=!visitor;
  pets.slice(1).forEach((pet,i)=>{pet.root.visible=!visitor||visitor===i+1});
  if(studio){
   span=1830*cat.unit;
   view.makeRotationX(.126).multiply(rot.makeRotationY(angle-.204));
   view.elements[13]=-690*cat.unit;view.elements[12]=-185*cos(angle-.204)*cat.unit;
   r.begin(W,H,span,0);previous='';
   cat.tick(t,false,0,true,angle,tap,options);
   draw(cat.scene);
   ctx.putImageData(frame,0,0);
   return [];
  }
  span=9.25;
  view.makeRotationX(el).multiply(rot.makeRotationY(az));
  view.elements[13]=-.89;
  left.visible=sin(az)<-.06;right.visible=cos(az)>.06;
  // Hide only tall objects on the camera-facing side of the room.
  pc.visible=cos(az)>-.16;
  couch.scale.y=.72+.28*Math.min(1,Math.max(0,1-sin(az)*2));
  const life=options.life||ambient.sample(options.roomClock??t,t,az,tap,speaker===0,situation(Date.now()));
  const phase=life.phase;
  // Letters may supply a read-only sample finish. Invalidate both caches
  // even when a room switch keeps the same camera and time of day.
  const finish=options.finish;
  const lightKey=phase+'/'+(finish||'home');
  if(lightKey!==lighting){
   if(options.createInteriors&&!applyInterior){
    applyInterior=options.createInteriors({tile,left,right,shelf,couch,desk,plant,group,ball,tube,box});
   }
   applyInterior?.(finish);
   lighting=lightKey;sky(r,phase);
   const [, , , ,red,green,blue]=sunlight[phase];
   const shade=(m,amt)=>{
    if(!m.form||m.form.mode===2||m.form.mode===3)return;
    const f=m.form,k=f.base??=f.col;
    const a=q=>1-amt*(1-q);
    f.col=Math.round((k>>16)*a(red))*65536+Math.round(((k>>8)&255)*a(green))*256+Math.round((k&255)*a(blue))
   };
   decor.traverse(o=>shade(o,1));
   for(const p of pets.slice(1))p.root.traverse(o=>shade(o,.56));
  }
  const key=W+'/'+angle+'/'+lightKey;
  r.begin(W,H,span,key===previous?1:0);
  if(key!==previous){draw(decor);r.save();previous=key}
  for(let i=0;i<jewels.length;i++)jewels[i].position.y=-.765+.106*sin(t*1.36+i);
  const cycle=life.postTime;
  const night=phase==='night'||phase==='late';
  lamp.scale.setScalar((night?1.11:1)+.037*sin(t*2.8));
  lamp.visible=left.visible;
  const glowAt=life.action==='receive'||life.action==='check';
  ping.visible=pc.visible&&glowAt;
  ping.position.y=2.39+.08*sin(t*6.2);
  ping.scale.setScalar(.75+.19*sin(t*5));
  for(const [i,m] of dreams.entries()){
   m.visible=!visitor&&life.nap>.15;
   if(!m.visible)continue;
   const k=(i/3+t*.49)%1;
   m.position.set(life.x+.89*cos(az)+.14*sin(k*5),1.48+1.31*k,life.z+.86*sin(az));
   m.scale.setScalar(Math.sin(Math.PI*k)*life.nap*(.68+k*.52));
   m.rotation.y=-az;m.rotation.z=.23*sin(k*5);
  }
  rod.rotation.z=-1.54*(1-hold(cycle,0,.54,17.6,18.2));
  for(let i=0;i<stars.length;i++){
   const a=i*2.4,k=Math.min(1,Math.max(0,(cycle-i*.045)/1.32)),m=stars[i];
   m.visible=k>0&&k<1;
   m.position.set(2.44+.68*sin(a)*k,.82+1.34*k-k*k*.45,2.44+.68*cos(a)*k);
   m.rotation.y=-az;m.rotation.z=a+k;
   m.scale.setScalar(sin(pi*k)**.78);
  }
  pets.forEach((p,i)=>p.tick(t,speaker===i,az,false,angle,tap,{...options,life}));
  if(!visitor&&life.friend>.05){
   const bunny=pets[1].root;
   bunny.rotation.y=arc(bunny.rotation.y,1.48,life.friend);
   bunny.position.y+=life.friend*.18*abs(sin(t*4));
  }
  if(visitor){
   // Stand the remote pet on the open area of the rug.
   const actor=pets[visitor].root;
   actor.position.set(.65+.10*sin(t),0,.95+.10*cos(t));
   actor.rotation.y=-az+.18*sin(t*1.4);
  }
  draw(actors);
  ctx.putImageData(frame,0,0);
  points=pets.map(p=>p.anchor(span));
  if(life.measure){
   // Sample the existing raster, so the spill follows the room without a GPU readback.
   let sum=0;
   for(let j=0;j<10;j++)for(let i=0;i<10;i++){
    const offset=4*(Math.floor(H*(.18+.07*j))*W+Math.floor(W*(.18+.07*i)));
    sum+=frame.data[offset]*.21+frame.data[offset+1]*.72+frame.data[offset+2]*.07;
   }
   points.light=sum/25500;
  }
  if(life.peek!=null){
   const v=cat.joints.pawR.getWorldPosition(new Vector3()).applyMatrix4(view);
   points.contact={x:.5+v.x/span,y:.5-v.y/span*852/736};
  }
  points.targets=[];
  for(const [name,x,y,z,visible] of [['receive',2.44,.68,2.44,true],['check',.97,1.66,-2.05,pc.visible],['stars',.14,2.59,-2.87,right.visible],['read',-1.77,.62,-.58,true]]){
   if(!visible)continue;
   const v=new Vector3(x,y,z).applyMatrix4(view);
   points.targets.push({name,x:.5+v.x/span,y:.5-v.y/span*852/736});
  }
  return points
 }
}
