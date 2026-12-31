// H03 classic.js, 12x12 room setup only. Snapshot for Studio, no storage or shop.
import {ConeGeometry} from 'three';
const slots=[[1.55,4.58],[1.55,7.61]],world=n=>(n-6)*.75;
export function setUp({decor,left,right,lowLeft,lowRight,tile,jewels,couch,desk,shelf,post,flag,basket,globe,lamp,plant,arch,obj,group,box,cyl,ball,shadow,tube,shape}){
 left.position.x=lowLeft.position.x=right.position.z=lowRight.position.z=-4.37;
 jewels.forEach(o=>{o.position.x*=1.5;o.position.z*=1.5});
 tile.children.at(-1).scale.set(1.5,1,1.5);
 // Keep the v49 profiles, including the arched glass and its UVs.
 const panel=left.children[0],sky=right.children[0];
 panel.scale.set(1.57,1.24,1);panel.position.x=.4;
 sky.position.x=-1.48;sky.scale.set(1.402,1.26,1);
 // Render the floor before furniture contact shadows (mode 3 samples existing pixels).
 decor.children.splice(decor.children.indexOf(tile),1);decor.children.unshift(tile);
 for(const o of left.children.slice(1,3)){o.position.x=-3.76;o.scale.x=1.23}
 for(const o of right.children.slice(1,5)){if(o.position.x<0)o.visible=false;else {o.position.x=4.23;o.scale.x=.35}}
 shelf.position.set(-world(1.55),.02,.45);
 desk.position.set(world(3.04),0,.54);
 // Stack the v49 books on the shelf rather than blocking the enlarged floor.
 basket.position.set(-3.88,2.12,-3.78);
 globe.position.set(1.81,0,.91);lamp.position.set(-3.46,2.18,-1.81);
 const shift=world(11.25)-2.44;
 post.position.x+=shift;post.position.z+=shift;flag.position.x+=shift;flag.position.z+=shift;
 // Entry, two empty frames and a removable display on the reserved memory site.
 const door=group(right,world(9.5),0,.075);
 arch(door,0,2.85,2.33,.97,0xe8d1ff);
 const inset=door.children[0];inset.children.slice(4,-1).forEach(m=>m.visible=false);
 inset.children[1].form.col=0xac8ada;inset.children.at(-1).form.col=0xffeef2;
 box(door,0,.045,.07,3.065,.09,.49,0xffeef5,.035);
 ball(door,-1,.94,.21,.125,.125,.12,0xffd67d,.72);
 tube(door,[[-.3,1.56,.175],[0,1.83,.175],[.3,1.56,.175]],.044,0xfff6e1);
 box(door,0,1.45,.17,.44,.32,.08,0xfff6e1,.035);
 const mat=group(left);
 for(const u of [1.13,.08]){
  const frame=group(left,u,3.15,.18);
  box(frame,0,0,0,.98,.81,.072,0xfff8e5,.03);
  box(frame,0,0,.04,.82,.65,.026,u>.5?0x9da9f8:0xff9fbd);
  ball(frame,-.13,.058,.062,.14,.14,.022,0xffe990);
  box(frame,.105,-.19,.066,.36,.19,.032,0xffe5ed).rotation.z=.52;
 }
 for(let j=-8;j<=8;j++){
  const u=.38*j,h=2.76+1.30*Math.sqrt(1-u*u/13);
  box(mat,u+.4,h/2,.027,.139,h,.03,0xafdcd6)
 }
 const display=group(decor,world(1.35),0,world(10.54));
 shadow(display,0,0,.95,.83);
 cyl(display,0,.085,0,.81,.17,0xffc9ef);
 cyl(display,0,.19,0,.744,.06,0xfff4dc);
 const tent=group(display,0,.58,0);tent.rotation.y=.48;
 const cone=shape('tent',()=>new ConeGeometry(1,1,4));
 for(const [size,y,z,color] of [[.69,0,0,0xffaa60],[.35,-.184,.311,0xbb5667]]){
  const roof=obj(tent,cone,color,0,y,z);roof.rotation.y=Math.PI/4;roof.scale.set(size,size*1.1,size);
 }
 cyl(tent,0,.54,0,.021,.55,0xa06293);
 box(tent,.16,.72,0,.32,.193,.046,0xf75e94);
 const pieces=new Map([[8,couch],[9,plant]]);
 couch.scale.set(.78,1,.78);decor.add(couch,plant);
 // Raised lintel is a test-only prop, leave the lane open.
 inset.children[0].visible=false;
 door.children.slice(2).forEach(x=>x.visible=false);
 for(const [i,p] of [couch,plant].entries()){p.position.set(world(slots[i][0]),0,world(slots[i][1]));p.rotation.y=Math.PI/2}
 mat.visible=false;
}
