// F07 two-actor stage, same normal Web courier, room.wasm, materials and rasterizer.
import {courier} from '../../courier.js';
import {applyDelivery} from './motion.js';
function stage(api){
 const {actors,decor,group,box,ball,tube,view,rot,r,buf,ctx,draw}=api;
 if(!ctx)throw Error('2D unavailable');
 const cast=[courier(api),courier(api)];
 const paper=group(actors);
 box(paper,0,0,0,.67,.442,.045,0xfff2cf,.024);
 tube(paper,[[-.317,.20,.03],[0,-.018,.032],[.317,.20,.03]],.012,0xd7a593);
 ball(paper,0,-.016,.044,.058,.058,.016,0xf54b86);
 box(paper,.237,.115,.035,.097,.116,.008,0x937ccc);
 // Neutral two-wall rehearsal space, no furniture or new product room.
 box(decor,-.1,-.115,0,9.15,.21,9.11,0xebe9f1,.09);
 box(decor,-4.45,1.98,0,.13,4,9,0xffeff7,.05);
 box(decor,-1.93,1.98,-4.46,5.08,4,.16,0xe5edff,.05);
 box(decor,1.99,3.63,-4.46,2.81,.69,.16,0xe5edff,.05);
 box(decor,3.91,1.98,-4.46,1.05,4,.16,0xe5edff,.05);
 box(decor,2,-.12,-5.48,2.89,.22,2.4,0xdde0f9);
 box(decor,2,1.65,-6.58,3,3.3,.1,0x8c96c8);
 for(const side of [-1,1]){
  box(decor,2+side*1.39,1.63,-4.36,.13,3.32,.12,0xfffbfe,.04);
  box(decor,2+side*1.4,1.63,-5.52,.08,3.3,2.2,0x949bcc);
 }
 box(decor,2,3.28,-4.36,2.93,.14,.12,0xfffbfe,.045);
 const door=group(decor,2,0,-4.24);
 box(door,0,1.59,0,2.68,3.2,.09,0xbdc5f6,.04);
 ball(door,-.95,1.35,.08,.12,.12,.12,0xffcb77);
 tube(door,[[-.34,1.84,.12],[0,2.11,.12],[.34,1.84,.12]],.036,0xffffff);
 box(door,0,1.73,.12,.53,.31,.06,0xffffff,.03);
 const tints=[0x89cdf8,0x559bdf];
 for(const actor of cast)actor.scene.traverse(o=>{if(o.form)o.form.base=o.form.col});
 let frame,prior,cachedWidth=0;
 return (s,q,sender)=>{
  if(prior!==sender){
   prior=sender;
   cast.forEach((actor,i)=>actor.scene.traverse(o=>{
    const f=o.form;if(!f)return;
    f.col=f.base;
    if(i===sender)return;
    if([0xffa9c6,0xff9cbd,0xffaac8,0xff99bd,0xff9bc0,0xf98bb5].includes(f.base))f.col=tints[0];
    else if(f.base===0xff74a2)f.col=tints[1]
   }))
  }
  applyDelivery(s,cast,paper);
  const W=q==='lite'?400:640,H=Math.round(W*746/864);
  if(!frame||ctx.canvas.width!==W){
   ctx.canvas.width=W;ctx.canvas.height=H;
   frame=new ImageData(new Uint8ClampedArray(buf,r.image(),W*H*4),W,H);
  }
  const k=s.focus;
  door.position.x=2-2.84*Math.min(1,(s.t-9.18)/.33);
  view.makeRotationX(.349-.183*k).multiply(rot.makeRotationY(-Math.PI/4));
  view.elements[13]=-1.31+.05*k;view.elements[12]=-1.35*(1-k);
  // Only the locked close-up has an immutable camera, door and depth.
  const fixed=k===1&&s.t>=9.51, cached=fixed&&cachedWidth===W;
  r.begin(W,H,10.66-4.27*k,cached?1:0);
  if(!cached){
   draw(decor);
   if(fixed)r.save();
   cachedWidth=fixed?W:0;
  }
  draw(actors);ctx.putImageData(frame,0,0);
 };
}
import {Group, Object3D, Vector3, Matrix3, Matrix4, SphereGeometry, BoxGeometry, PlaneGeometry, CylinderGeometry, CatmullRomCurve3, TubeGeometry, BufferGeometry, Float32BufferAttribute} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const pi=Math.PI, sin=Math.sin,cos=Math.cos,abs=Math.abs;
export async function makeDelivery(out){
 const {instance}=await WebAssembly.instantiate(await (await fetch('room.wasm?m=12')).arrayBuffer());
 const r=instance.exports,buf=r.memory.buffer,mt=new Float32Array(buf,r.matrix(),25),norm=new Matrix3(),mv=new Matrix4();

 let vc=0,ic=0;
 const occ=new Float32Array(buf,r.contact(),240000),cache=new Map(),geometry=new Float32Array(buf,r.geometry(),240000*6),idx=new Uint32Array(buf,r.tris(),600000);
 function shape(key,create){
  if(cache.has(key))return cache.get(key);
  const geo=create(),pos=geo.attributes.position,normals=geo.attributes.normal;
  const data={v:vc,n:pos.count,t:ic,count:geo.index?.count||pos.count};
  if(vc+data.n>240000||ic+data.count>600000)throw Error('Room geometry capacity exceeded');
  for(let i=0;i<pos.count;i++,vc++){
   const a=i*3,b=vc*6;
   geometry[b]=pos.array[a];geometry[b+1]=pos.array[a+1];geometry[b+2]=pos.array[a+2];
   geometry[b+3]=normals.array[a];geometry[b+4]=normals.array[a+1];geometry[b+5]=normals.array[a+2];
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
return stage({actors,decor,view,rot,ctx,r,buf,group,obj,shape,shadow,box,ball,cyl,tube,draw})}
