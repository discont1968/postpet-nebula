import {center,table,chairs,seat,W as world} from './score.js';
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
 const pads=chairs.map(({x,z,yaw},i)=>{
  const mat=group(api.decor,world(x),0,world(z));mat.rotation.y=yaw;
  const rim=[0xc45383,0x3f76b9,0xc26840,0x7e6fc4][i];
  api.cyl(mat,0,.006,0,seat.radius,.012,rim);
  api.cyl(mat,0,.015,0,seat.radius,.006,[0xffe5ef,0xdbf6ff,0xffe4b4,0xe5dfff][i]);
  return mat;
 });
 const desk=group(api.decor,world(center[0]),0,world(center[1])),round=(y,r,h,c,b=r)=>api.cyl(desk,0,y,0,r,h,c,b);
 api.shadow(desk,0,0,1.16,1.16,.41);
 round(.052,.57,.10,0x786bb2,.63);
 round(.14,.256,.125,0xffebd0,.466);
 round(.243,.397,.177,0xffe6cc,.256);
 round(.314,.87,.078,0xaf719c,.754);
 round(.375,table.radius,.085,0xffddbc,.906);
 round(.418,.907,.04,0xfff8de);
 round(.4385,.879,.009,0x3b7d91);
 round(.4445,table.topRadius,.003,0x6fabb8);
 const prop=group(actors,world(center[0]),0,world(center[1]));
 const card=group(prop);
 box(card,0,table.height+.009,0,.296,.018,.42,0xfff7d5,.008);
 box(card,0,table.height+.019,0,.26,.002,.384,0x8a67cd);
 box(card,0,table.height+.021,0,.228,.002,.352,0xffeddf);
 box(card,0,table.height+.023,0,.212,.002,.336,0x9478da);
 let last='',frame;
 return (s,quality='full',wide=false)=>{
  pair.position.x=0;pair.updateMatrixWorld(true);
  const report=apply(s,cast);
  for(const [i,m] of pads.entries())m.visible=i<s.count;
  card.visible=s.card.visible;card.position.set(s.card.x,0,s.card.z);card.rotation.y=s.card.yaw;
  
  const W=quality==='lite'?552:864,H=Math.round(W*746/864);
  if(ctx.canvas.width!==W||!frame){
   ctx.canvas.width=W;ctx.canvas.height=H;
   frame=new ImageData(new Uint8ClampedArray(buf,r.image(),W*H*4),W,H);last=''
  }
  const k=s.focus||0,span=k?8.48:14.45,az=k?(s.count===2?.02:-.785):-.41,el=k?(s.count===2?.36:1.02):.514;
  view.makeRotationX(el).multiply(rot.makeRotationY(az));
  const tx=world(center[0]),tz=world(center[1]);
  view.elements[13]=k?-.85*Math.cos(el)+Math.sin(el)*(-tx*Math.sin(az)+tz*Math.cos(az)):-1.02;
  view.elements[12]=k?-(tx*Math.cos(az)+tz*Math.sin(az)):0;
  const key=W+'/'+k+'/'+s.count;r.begin(W,H,span,Number(last===key));
  if(last!==key){draw(api.decor);r.save();last=key}
  draw(actors);ctx.putImageData(frame,0,0);
  return report
 }
}
