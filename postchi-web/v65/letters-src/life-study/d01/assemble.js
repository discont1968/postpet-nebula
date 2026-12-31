import {Shape,ExtrudeGeometry} from 'three';
import {setUp} from '../f06/room.js';
import {courier} from '../../../courier.js';
import {apply} from './rig.js';
export function assemble(api){
 const {group,actors,box,ball,tube,view,rot,r,buf,ctx,draw}=api;
 setUp(api);
 const pair=group(actors);
 const cast=[pair,pair,actors,actors].map((p,i)=>{
  const a=courier({...api,actors:p});
  if(i)a.scene.traverse(o=>{
   const f=o.form;if(!f)return;
   if([0xffa9c6,0xff9cbd,0xffaac8,0xff99bd,0xff9bc0,0xf98bb5].includes(f.col))f.col=[0,0x89cdf8,0xffbd77,0xae9cfa][i];
   else if(f.col===0xff74a2)f.col=[0,0x559bdf,0xff8d59,0x8061d8][i]
  });return a
 });
 // Fictional keepsake, placed on the existing shelf. No family media.
 const base=group(api.shelf,-.54,2.165,.19);
 api.cyl(base,0,-.035,0,.25,.09,0x6747ad);
 api.cyl(base,0,.032,0,.184,.055,0xffdf78);
 const star=group(base,0,.34,.008);star.rotation.y=-.87;
 const shape=new Shape();
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5,m=i%2?.156:.316;
  shape[i?'lineTo':'moveTo'](-m*Math.sin(a),m*Math.cos(a))
 }
 shape.closePath();
 const geometry=api.shape('keepsake-star',()=>new ExtrudeGeometry(shape,{depth:.083,bevelSegments:2,bevelSize:.026,bevelThickness:.034}));
 api.obj(star,geometry,0xffb929,0,0,-.041,.77);
 ball(star,-.022,.021,.073,.052,.052,.023,0xfffaf0);
 let last='',frame;
 return (s,quality='full',wide=false)=>{
  pair.position.x=0;pair.updateMatrixWorld(true);
  const report=apply(s,cast);
  
  const W=quality==='lite'?552:864,H=Math.round(W*746/864);
  if(ctx.canvas.width!==W||!frame){
   ctx.canvas.width=W;ctx.canvas.height=H;
   frame=new ImageData(new Uint8ClampedArray(buf,r.image(),W*H*4),W,H);last=''
  }
  const k=s.focus||0,detail=k===2,span=detail?6.9:k?6.52:14.45;
  view.makeRotationX(detail?.48:k?.30:.441).multiply(rot.makeRotationY(detail?-.14:k?2.05:-.69813));
  view.elements[13]=detail?-2.34:k?-.64:-1.05;view.elements[12]=detail?1.74:.57*k;
  // A cutaway at the shelf. Mask only the foreground during close shots.
  for(const mesh of [api.left,api.right,api.lowLeft,api.lowRight,api.lamp,api.couch,api.basket])mesh.visible=k!==1;
  const key=W+'/'+k;r.begin(W,H,span,Number(last===key));
  if(last!==key){draw(api.decor);r.save();last=key}
  draw(actors);ctx.putImageData(frame,0,0);
  return report
 }
}
