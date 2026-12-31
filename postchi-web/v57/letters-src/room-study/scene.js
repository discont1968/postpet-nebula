import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {courier} from '../../courier.js';
import {slots} from './model.js';

const PI=Math.PI, ivory=0xfffaf0, brass=0xc18541;
function group(p,x=0,y=0,z=0){const o=new T.Group();p.add(o);o.position.set(x,y,z);o.form={};return o}
function mesh(p,g,c,x=0,y=0,z=0,shine=.25){
 const mat=new T.MeshStandardMaterial({color:c,roughness:Math.max(.24,.84-shine*.52),metalness:c===brass?.33:0});
 if(g.ao){
  const a=[];for(const s of g.ao){const l=1-.65*s;a.push(l,l,l)}
  g.setAttribute('color',new T.Float32BufferAttribute(a,3));mat.vertexColors=true;
 }
 const o=new T.Mesh(g,mat);p.add(o);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;o.form={};return o;
}
function box(p,x,y,z,w,h,d,c,r=.05){
 return mesh(p,r?new RoundedBoxGeometry(w,h,d,2,Math.min(w/2,h/2,d/2,r)):new T.BoxGeometry(w,h,d),c,x,y,z)
}
function oval(p,x,y,z,w,h,d,c){
 const o=mesh(p,new T.SphereGeometry(1,28,18),c,x,y,z);o.scale.set(w,h,d);return o;
}
function disk(p,x,y,z,r,h,c,b=r){return mesh(p,new T.CylinderGeometry(r,b,h,40),c,x,y,z)}
let shade;
function pool(p,x,z,w,d,y=.012,alpha=.27){
 if(!shade){
 const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d'),f=g.createRadialGradient(48,48,1,48,48,48);
 f.addColorStop(0,'#331540');f.addColorStop(.55,'#33154099');f.addColorStop(1,'#33154000');g.fillStyle=f;g.fillRect(0,0,96,96);shade=new T.CanvasTexture(c)
 }
 const o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shade,transparent:true,opacity:alpha,depthWrite:false}));
 p.add(o);o.position.set(x,y,z);o.rotation.x=-PI/2;return o
}
export function furniture(i){
 const p=new T.Group();
 if(i===0){
  for(const a of [-1,1])for(const b of [-1,1]){
   disk(p,.74*a,.27,.57*b,.115,.54,0x975332,.085).rotation.z=.1*a;
   pool(p,.77*a,.57*b,.48,.4)
  }
  box(p,0,.54,0,2.14,.28,1.58,0xd79853,.11);
  pool(p,.11,.065,1.39,.93,1.102,.36);
  const red=0xef655a;
  box(p,0,1.34,-.586,2.23,1.7,.56,red,.26).rotation.x=-.11;
  for(const a of [-1,1])box(p,.892*a,.975,0,.446,.88,1.68,red,.215);
  box(p,0,.852,.215,1.47,.49,1.35,0xff7869,.228);
  const cushion=box(p,.14,1.534,.032,.95,.94,.417,0xfff0d2,.19);
  cushion.rotation.set(-.32,.04,-.14);
 }else if(i===1){
  disk(p,0,.06,0,.55,.12,brass);disk(p,0,.161,0,.357,.146,ivory);
  disk(p,0,.88,0,.067,1.35,brass);
  oval(p,0,1.57,0,.748,.58,.748,0xffb225);
  disk(p,0,1.46,0,.759,.22,0xffb225);
  disk(p,0,1.346,0,.70,.024,0xffe29e);
  disk(p,0,2.16,0,.08,.045,brass);
  disk(p,.51,1.12,0,.012,.54,brass);
  oval(p,.51,.86,0,.052,.069,.052,brass);
 }else if(i===2){
  disk(p,0,.99,0,1.158,.146,0xe4b475);
  for(let j=0;j<3;j++){
   const o=group(p);o.rotation.y=j*PI*2/3+.32;
   disk(o,0,.46,.741,.087,.966,0x985634).rotation.x=-.26;
   pool(o,0,.85,.34,.36)
  }
  box(p,-.25,1.108,0,.806,.092,.56,0x296280,.015).rotation.y=.2;
  box(p,-.2,1.203,0,.73,.097,.52,ivory,.015).rotation.y=-.12;
  disk(p,.49,1.24,.065,.18,.35,ivory);
  disk(p,.49,1.417,.065,.135,.008,0x694123);
  mesh(p,new T.TorusGeometry(.106,.029,10,28),ivory,.676,1.25,.065);
 }else{
  disk(p,0,.32,0,.421,.64,ivory,.34);disk(p,0,.648,0,.354,.02,0x7b4332);
  for(let j=0;j<7;j++){
   const o=group(p);o.rotation.y=j*2.4;
   const h=1.34+.3*Math.sin(j+1);
   disk(o,0,(h+.61)/2,.21,.022,h-.47,0x507d52).rotation.x=.46;
   oval(o,0,h,.41,.218,.438,.084,j%2?0x208a62:0x92c977).rotation.x=.86
  }
 }
 pool(p,0,0,i===0||i===2?3:1.8,2.12);
 return p
}
export function home(){
 const stage=new T.Group(),walls=[],tiles=[];
 box(stage,6,-.33,6,12.15,.57,12.15,0xc78cbe,.16);
 box(stage,6,-.167,6,12.19,.162,12.19,0xffeffa,.075);
 const tileGeo=new RoundedBoxGeometry(.993,.12,.993,1,.014);
 for(let x=0;x<12;x++)for(let z=0;z<12;z++){
  const o=mesh(stage,tileGeo,0xffffff,x+.5,-.055,z+.5);o.castShadow=false;
  tiles.push([o,(x+z)%2])
 }
 const stripe=group(stage);
 for(let j=0;j<2;j++){
  const w=group(stage,0,0,j?12:0);w.rotation.y=j?PI/2:0;
  walls.push(box(w,6,2.73,0,12.18,5.51,.275,0xffcddf,.139));
  box(w,6,.23,.162,12,.175,.145,ivory);
  box(w,6,5.477,0,12.12,.125,.3,0xd497bf);
  const lines=group(stripe,0,0,j?12:0);lines.rotation.y=w.rotation.y;
  for(let u=.33;u<12;u+=.635)box(lines,u,2.84,.146,.319,5.08,.012,0x95d9cf,0);
 }
 function arch(z,r,c){
  const s=new T.Shape();s.moveTo(-r,0);s.lineTo(-r,2.86);s.absarc(0,2.86,r,PI,0,true);s.lineTo(r,0);
  const o=mesh(stage,new T.ExtrudeGeometry(s,{depth:.05,bevelThickness:.025,bevelSize:.022,bevelSegments:3}),c,9.5,.04,z);o.castShadow=false;
 }
 arch(.16,2.22,ivory);arch(.26,2.10,0x70639e);arch(.365,2.04,0x94aaf3);
 oval(stage,7.99,1.65,.56,.17,.17,.17,0xffbd50);
 box(stage,9.5,.075,.41,4.26,.15,.71,ivory);
 function line(p,ax,ay,bx,by,z,c,r=.03){
  const o=box(p,(ax+bx)/2,(ay+by)/2,z,Math.hypot(ax-bx,ay-by)+r,r*2,r*2,c,r);
  o.rotation.z=Math.atan2(by-ay,bx-ax)
 }
 for(const a of [-1,1]){
  line(stage,9.5,3.19,9.5+a*.407,2.8,.507,ivory,.052);
  line(stage,9.5+a*.318,2.865,9.5+a*.318,2.46,.507,ivory,.044);
 }
 line(stage,9.18,2.46,9.82,2.46,.507,ivory,.046);
 const post=group(stage,11.25,0,11.25);post.rotation.y=.69;
 disk(post,0,.096,0,.452,.19,0xff6798);disk(post,0,.61,0,.112,1.1,0xdc4678);
 box(post,0,1.322,0,1.063,.911,.729,0xf3437a,.165);
 box(post,0,1.348,.37,.652,.4,.03,ivory,.015);
 for(const a of [-1,1])line(post,0,1.31,.31*a,1.52,.39,0xdc4678);
 pool(stage,11.25,11.25,1.45,1.2);
 const shelf=group(stage,.8,0,1.55);shelf.rotation.y=PI/2;
 box(shelf,0,.818,0,2.33,1.59,.93,0xbc7992);
 for(let k=0;k<3;k++){
  box(shelf,0,.085+k*.8,.03,2.38,.108,1.02,ivory);
  if(k<2)for(let i=0;i<9;i++){
   const h=.44+.174*Math.abs(Math.sin(i+k));box(shelf,-.975+i*.244,.144+k*.8+h/2,.41,.223,h,.261,[0xb9a6ea,0xf07697,0x39b9b1,0xffab5a][i%4],.022);
   box(shelf,-.975+i*.244,.292+k*.8,.55,.14,.035,.02,ivory,.009)
  }
 }
 for(const z of [4.6,7.5]){
  const f=group(stage,.186,3.96,z);f.rotation.y=PI/2;box(f,0,0,0,2.25,1.77,.178,ivory);
  box(f,0,0,.1,1.976,1.51,.078,0x8ecaef);
  disk(f,.52,.349,.162,.226,.04,0xffd451).rotation.x=PI/2;
  for(const a of [-1,1])oval(f,.38*a,-.41,.16,.59,.31,.033,a===1?0x38aead:0x418ac2)
 }
 const desk=group(stage,3.04,0,.8);
 for(const x of [-1,1])for(const z of [-.48,.48])box(desk,x,.575,z,.16,1.15,.16,0xcd7597);
 box(desk,0,1.18,0,2.43,.186,1.31,0xff9ac3);
 box(desk,.1,1.912,-.175,1.43,1.27,.81,0xfff5fe,.15);
 box(desk,.1,1.967,.23,1.16,.894,.102,0x5d528a);box(desk,.1,1.97,.292,.993,.74,.028,0x9081d7);
 box(desk,.1,1.326,.416,1.24,.11,.325,ivory);
 const star=new T.Shape();
 for(let j=0;j<10;j++){const r=j%2?.116:.25;star[j?'lineTo':'moveTo'](r*Math.sin(j*PI/5),r*Math.cos(j*PI/5))}
 mesh(desk,new T.ShapeGeometry(star),0xffe768,.1,1.98,.32).material.side=T.DoubleSide;
 const plinth=group(stage,1.36,0,10.54);disk(plinth,0,.105,0,1.096,.21,0xffda94);disk(plinth,0,.22,0,.971,.046,ivory);
 const tent=mesh(plinth,new T.ConeGeometry(.944,1.45,4),0xff8d35,0,.964,0);tent.rotation.y=PI/4;
 mesh(plinth,new T.ConeGeometry(.452,.749,4),0xb73f4d,0,.608,.493).rotation.y=PI/4;
 disk(plinth,0,1.801,0,.029,.56,brass);box(plinth,.239,1.962,0,.44,.25,.046,0xec406a);
 const actor=group(stage,6.25,0,6.5);actor.rotation.y=.72;actor.scale.setScalar(1/.75);
 const pet=courier({actors:actor,group,obj:mesh,shape:(_,factory)=>factory(),box,shadow:p=>group(p),view:new T.Matrix4(),rot:new T.Matrix4()});
 pet.tick(.68,false,0,true,0,3,{prop:'none'});
 pet.joints.head.rotation.x-=.16;
 pool(stage,6.25,6.5,3.2,2.06);
 const goods=[0,1,2,3].map(furniture);stage.add(...goods);
 function apply(s,points=slots){
  walls.forEach((m,i)=>m.material.color.set(s.wall===4?0xfff7df:i?0xffcbdf:0xc9b9ed));
  stripe.visible=s.wall===4;
  for(const [o,i] of tiles)o.material.color.set((s.floor===5?[0x94d9db,0xd3f8ec]:[0xffa8cc,0xffd0e0])[i]);
  goods.forEach(m=>m.visible=false);
  s.placements.forEach((v,i)=>{
   if(!v)return;
   const m=goods[v.id];m.visible=true;m.position.set(points[i][0],0,points[i][1]);m.rotation.y=v.turn*PI/2
  });
 }
 return {stage,apply,actor}
}
function litScene(){
 const scene=new T.Scene();scene.add(new T.HemisphereLight(0xfff9ff,0xffeff2,2.08));
 const sun=new T.DirectionalLight(0xfff1df,1.89);sun.position.set(6,13,10);scene.add(sun);
 const fill=new T.DirectionalLight(0xe3f6ff,.56);fill.position.set(-4,6,2);scene.add(fill);
 return scene
}
export function makeStudio(){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
 const canvas=renderer.domElement;canvas.className='render';canvas.setAttribute('aria-hidden','true');
 let room,display,spin,obj,cam,world,id=-1,lastRoom='';
 function resize(host,ratio){
  const w=Math.ceil(host.clientWidth*ratio),h=Math.ceil(host.clientHeight*ratio);
  if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
  host.append(canvas);return w/h
 }
 function drawRoom(host,s){
  if(!room){
   room=home();world=litScene();world.add(room.stage);
   const lamp=world.children[1];lamp.target.position.set(6,0,6);world.add(lamp.target);lamp.position.set(11,18,16);lamp.castShadow=true;
   Object.assign(lamp.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:1,far:40});lamp.shadow.camera.updateProjectionMatrix();
   lamp.shadow.mapSize.set(1024,1024);lamp.shadow.normalBias=.026;lamp.shadow.bias=-.0004;
  }
  const fingerprint=JSON.stringify([s.wall,s.floor,s.placements,host.clientWidth,host.clientHeight,devicePixelRatio]);
  if(fingerprint===lastRoom){host.append(canvas);return project}
  room.apply(s);
  const asp=resize(host,Math.min(3,Math.max(2,devicePixelRatio))),half=8.92/asp;
  cam=new T.OrthographicCamera(-8.92,8.92,half,-half,.15,90);cam.position.set(22,18.85,24);cam.lookAt(6,1.86,6);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.render(world,cam);
  lastRoom=fingerprint;return project;
 }
 function project(x,y,z){const v=new T.Vector3(x,y,z).project(cam);return [50+50*v.x,50-50*v.y]}
 function setup(host,i){
  lastRoom='';
  if(!display){
   display=litScene();spin=group(display);
   disk(spin,0,-.072,0,1.64,.144,0xf0c282);
   disk(spin,0,-.042,0,1.663,.05,brass);
   box(spin,0,-.047,1.661,.14,.039,.014,ivory,.005)
  }
  if(id!==i){
   if(obj){spin.remove(obj);release(obj)}
   id=i;obj=furniture(i);spin.add(obj);
   // Keep every swept vertex within the circular turntable and opening.
   let radius=0,height=0;obj.updateMatrixWorld(true);
   obj.traverse(o=>{if(!o.isMesh||o.material.transparent)return;
    const a=o.geometry.attributes.position;
    for(let j=0;j<a.count;j++){
     const v=new T.Vector3().fromBufferAttribute(a,j).applyMatrix4(o.matrixWorld);
     radius=Math.max(radius,Math.hypot(v.x,v.z));height=Math.max(height,v.y)
    }});
   obj.scale.setScalar(Math.min(1.49/radius,2.74/height));
  }
  const asp=resize(host,2.5);
  cam=new T.OrthographicCamera(-1.84,1.84,1.84/asp,-1.84/asp,.1,50);
  cam.position.set(0,2.45,12);cam.lookAt(0,1.66,0);
  renderer.shadowMap.enabled=false;
 }
 function frame(rad){spin.rotation.y=rad;renderer.render(display,cam)}
 function release(root){root?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
 return {drawRoom,setup,frame,canvas,stats:()=>({calls:renderer.info.render.calls,...renderer.info.memory}),
  dispose(){release(display);release(world);shade?.dispose();shade=null;renderer.dispose();canvas.remove()}}
}
