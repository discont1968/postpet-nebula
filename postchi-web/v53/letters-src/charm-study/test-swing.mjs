// Composed projection of the fixed 78cqw frame and the v45 13° case roll.
// Exercise one turn at rest, then two successive reversal amplitudes.
import assert from 'node:assert/strict';
import {assembly,suspend,clearance} from './eyelet.js';
import {Rig,roll} from './pendulum.js';
import {Vector3} from 'three';
const deg=180/Math.PI;
for(const mode of ['classic','light','natural'])
for(const finish of (mode==='classic'?[0]:[0,1,2]))
for(const count of [1,2,3])for(const scale of (finish===0?[1,2,3]:[3])){
 let edge=0,free=9,sep=9,gap=9,left=9,at;
 const m=assembly(1.5,4,scale,count,true),r=new Rig();
 r.mode=mode;
 const state={view:4,count,scale,finish};
 suspend(m,state,r,0);
 const balls=m.joint.children.filter(m=>m.userData.kind==='bead');
 for(let k=0;k<288;k++){
  const y=(k<72?k*5:k<144?Math.sin(k*.18)*56:Math.sin(k*.211)*176)/deg;
  if(k>=72){r.push(.67*Math.cos(k*.203),.22*Math.sin(k*.107));r.advance(1/30,count,1.5,scale)}
  suspend(m,state,r,y);
  const centers=[];
  const c=Math.cos(y),s=Math.sin(y),cr=Math.cos(roll),sr=Math.sin(roll);
  for(const {body,g,hinge} of m.pendants){
   const pivot=g.getWorldPosition(new Vector3());
   assert(balls.some(b=>b.getWorldPosition(new Vector3()).distanceTo(pivot)<1e-8));
   assert(g.parent===hinge);
   gap=Math.min(gap,clearance(body));
   const eye=g.children.find(m=>m.userData.kind==='eye'),v=eye.matrixWorld.clone().invert();
   for(const ball of balls){
    const p=ball.getWorldPosition(new Vector3()).applyMatrix4(v);
    free=Math.min(free,Math.hypot(Math.hypot(p.x,p.y)-.042-.002*(scale-1),p.z)-.024-.0065-.0017*(scale-1));
   }
   const mat=body.matrixWorld.elements,p=body.geometry.attributes.position.array;
   // Conservative cheek proxy, not a full soft-body collision solver.
   centers.push(new Vector3(0,-.007,0).applyMatrix4(body.matrixWorld));
   for(let i=0;i<p.length;i+=3){
    const x=p[i],u=p[i+1],z=p[i+2];
    const X=x*mat[0]+u*mat[4]+z*mat[8]+mat[12],Y=x*mat[1]+u*mat[5]+z*mat[9]+mat[13],Z=x*mat[2]+u*mat[6]+z*mat[10]+mat[14];
    const projected=Math.abs((X*c+Z*s)*cr+Y*sr);
    left=Math.min(left,X);
    if(projected>edge){edge=projected;at=k}
   }
  }
  for(let i=1;i<centers.length;i++)sep=Math.min(sep,centers[i-1].distanceTo(centers[i])-.176*scale)
 }
 const margin=195-390*.78*edge/3;
 if(count<3)assert(margin>0,JSON.stringify({mode,finish,count,scale,margin,at}));
 assert(left>.53&&gap>0&&free>0);
 if(count>1)assert(sep>0,JSON.stringify({mode,finish,count,scale,sep}));
 console.log(JSON.stringify({mode,finish,count,scale,margin,at,left,gap,free,headGap:count>1?sep:null}));
}
