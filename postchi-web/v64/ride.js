import {Group,BufferGeometry,Float32BufferAttribute} from 'three';
// Separate vehicle space. The rider continues to use the room rig at the seat anchor.
export function model3({shape,obj,group,box,ball,tube,shadow,cyl}){
 const world=new Group(),body=group(world),wheels=[],marks=[];
 const dark=0x232946,glass=0x3e5180,silver=0xcddaf9,pearl=0xe5edff,white=0xfffcfa;
 const seat=group(body,-.22,.951,.39);
 seat.name='seat.driver';seat.rotation.y=-.96;seat.scale.setScalar(.62);
 // Rings around the belt line. The cabin is cut away to show the occupant.
 function shell(id,rings,tint){
  const mesh=shape(id,()=>{
   const pts=[],faces=[],n=48;
   rings.forEach(([x,y,a,b,p],i)=>{
    for(let j=0;j<n;j++){
     const u=Math.PI*2*j/n,k=i*n+j,h=i*n+(j+1)%n;
     const pow=v=>Math.sign(v)*Math.pow(Math.abs(v),p);
     pts.push(x+a*pow(Math.cos(u)),y,b*pow(Math.sin(u)));
     if(i)faces.push(k-n,k,h,h,h-n,k-n);
    }
   });
   const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(pts,3));geo.setIndex(faces);geo.computeVertexNormals();return geo;
  });
  obj(body,mesh,tint,0,0,0,.59);
 }
 shadow(world,0,0,3.55,1.71,.52);
 box(body,0,.345,0,4.92,.21,1.97,dark,.10);
 shell('sedan',[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],pearl);
 shell('windows',[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],dark);
 box(body,.96,1.24,0,.72,.56,1.58,glass,.17);
 box(body,-1.15,1.24,0,.26,.27,1.49,glass,.106);
 for(let s of [-1,1]){
  tube(body,[[-1.52,1.06,.78*s],[-1.14,1.46,.73*s],[-1.02,1.60,.72*s]],.043,dark);
  tube(body,[[.76,1.52,.72*s],[1.22,1.38,.76*s],[1.82,1.07,.78*s]],.047,dark);
  tube(body,[[-1.04,1.09,s*.89],[.02,1.09,s*.96],[1.27,1.1,s*.88]],.028,glass);
  ball(body,-1,1.13,s*1.05,.17,.077,.133,pearl);
  for(let x of [.12,1.15])box(body,x,.89,(x>1?1.026:1.081)*s,.24,.036,.034,glass,.016);
  for(let x of [-1.62,1.61]){
   shadow(world,x,s,.63,.34,.68);
   const wheel=group(body,x,.486,s*1.02);wheels.push(wheel);
   const disk=(r,d,z,color)=>{cyl(wheel,0,0,s*z,r,d,color).rotation.x=Math.PI/2};
   disk(.482,.338,0,0x151931);disk(.372,.348,0,silver);disk(.332,.35,0,dark);
   for(let i=0;i<10;i++){
    const hub=group(wheel,0,0,s*.181);hub.rotation.z=i*Math.PI/5;
    box(hub,.177,0,0,.32,.074,.019,silver).rotation.z=.22*s;
   }
   disk(.113,.39,0,glass);disk(.065,.4,0,white);
  }
  tube(body,[[-2.56,.74,.4*s],[-2.47,.79,.69*s],[-2.21,.856,.90*s]],.081,dark);
  tube(body,[[-2.601,.781,.41*s],[-2.5,.837,.71*s],[-2.19,.917,.91*s]],.046,white);
  tube(body,[[2.58,.77,.31*s],[2.48,.79,.69*s],[2.25,.84,.89*s]],.07,0xf54a72);
 }
 tube(body,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,dark);
 // Windshield lip and steering wheel.
 tube(body,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.60,.72]],.034,glass);
 tube(body,Array.from({length:17},(_,i)=>[-.766+.07*Math.cos(i*Math.PI/8),1.42+.19*Math.cos(i*Math.PI/8),.485+.207*Math.sin(i*Math.PI/8)]),.04,dark);
 for(let s of [-1,1])for(let i=0;i<4;i++)marks.push(box(world,0,.014,s*1.63,.81,.018,.078,0xb9bcf2,.009));
 return {seat,world,update(t){
  body.position.y=.016*Math.sin(t*8);body.rotation.z=.006*Math.sin(t*5);
  for(let w of wheels)w.rotation.z=6*t;
  marks.forEach((m,i)=>{m.position.x=(i*1.72+t*2.89)%6.88-3.44;m.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(m.position.x))*2.3))})
 }};
}
