// Accessory mould only. The LCD still creates the original courier.
// Dimensions and control stations are in the artist's original 1388-unit space.
import {Group,BufferGeometry,Float32BufferAttribute,Vector3,Matrix3,CatmullRomCurve3} from 'three';
import {courier} from '../../courier.js';
const {sin,cos,PI,abs,min,max,exp}=Math;
const clamp=x=>max(0,min(1,x));
const spot=(x,y,w,h)=>exp(-((x/w)**2+(y/h)**2));
let cached;

// Uniform cubic B-splines with reflected end sections. Radii cross zero
// continuously at closed poles. The tangent at each pole is horizontal.
function section(rows,t,radii){
 const last=rows.length-1,j=min(last-1,Math.floor(t*last)),u=t*last-j;
 const w=[(1-u)**3,4-6*u*u+3*u*u*u,1+3*u+3*u*u-3*u*u*u,u*u*u];
 return rows[0].map((_,k)=>{
  let sum=0;
  for(let i=0;i<4;i++){
   let a=j+i-1,sign=1;
   if(a<0||a>last){
    if(radii.includes(k))sign=-1;
    a=a<0?1:last-1;
   }
   sum+=sign*rows[a][k]*w[i]/6;
  }
  return sum;
 });
}
function studioJoints(){
 const group=(p,x=0,y=0,z=0)=>{
  const g=new Group();g.position.set(x,y,z);p.add(g);return g;
 };
 // Only the official fixed studio bone matrices are used, never its face normals.
 const model=courier({actors:new Group(),group,obj:(p,_,col,x,y,z)=>group(p,x,y,z),
  shape:()=>null,shadow:()=>({form:{},scale:{}}),box:group});
 model.tick(0,false,0,true,0,99,{fixed:true});model.scene.updateMatrixWorld();
 return model.joints;
}
export function nebula(){
 if(cached)return cached;
 const joints=studioJoints(),face=joints.head.children[0],pos=[],norm=[],mark=[],indices=[];
 // Each section is a periodic curve. Differentiate both surface parameters
 // for continuous normals, independent of the direction of the triangle cuts.
 function sweep(parent,N,M,curve,paint){
  const matrix=parent.matrixWorld,normal=new Matrix3().getNormalMatrix(matrix);
  const start=pos.length/3,eps=.0001;
  for(let j=0;j<=M;j++){
   const t=j/M,h=max(.0002,min(.9998,t)),at=curve(t),before=curve(h-eps),after=curve(h+eps),mid=curve(h);
   for(let i=0;i<N;i++){
    const a=2*PI*i/N,p=at(a);
    const du=mid(a+eps).sub(mid(a-eps)),dv=after(a).sub(before(a));
    const n=du.cross(dv).applyNormalMatrix(normal);
    mark.push(...paint(p,a,t));
    p.applyMatrix4(matrix);pos.push(p.x,p.y,p.z);norm.push(n.x,n.y,n.z);
    if(j<M){
     const k=start+j*N+i,l=start+j*N+(i+1)%N;
     indices.push(k,l,k+N,l,l+N,k+N);
    }
   }
  }
 }
 // mark = dark enamel, original contact shading, signed gold inlay, rose ear tip
 const colour=(occlusion=0,gold=-1,tip=-1,navy=0)=>[navy,clamp(occlusion),gold,tip];
 function loft(bone,N,M,rows,ink,square=.018){
  sweep(bone,N,M,t=>{
   const [y,w,l,c=0,z=0]=section(rows,t,[1,2]);
   return a=>{
    const k=1+square*sin(2*a)**2;
    return new Vector3(c+w*sin(a)*k,y,z+l*cos(a)*k)
   };
  },ink);
 }
 // Plump cheeks with a continuous transition from the chin to the brow.
 loft(face,72,36,[[357,0,0],[381,182,173],[422,322,293],[524,417,364],
  [645,442,385],[756,417,370],[855,358,317],[921,248,233],[959,129,122],[974,0,0]],
  ({x,y,z})=>colour(.54*clamp((490-y)/118)**2+clamp(z/160)*(
   .4*spot(abs(x)-193,y-668,113,111)+.15*spot(x,y-530,99,29))+.21*spot(abs(x)-169,y-930,126,58)));
 for(const side of [-1,1]){
  const tag=side<0?'L':'R';
  const ear=joints['ear'+tag].children[0];
  // The front inset is printed on the surface. No intersecting coloured shells.
  loft(ear,44,26,[[766,175,120,169,18],[922,170,130,172,18],[1046,157,118,162,18],
   [1160,145,105,151,18],[1268,112,82,141,18],[1334,70,51,132,18],
   [1371,34,27,125,18],[1396,0,0,124,18]].map(([y,w,d,c,z])=>[y,w,d,side*c,z]),
   ({x,y},a)=>{
    // Store continuous mould coordinates so the screen-printed arch stays
    // smooth even where the pigment cuts across several strips of the mesh.
    return colour(.32*clamp((103-abs(x))/98)*clamp((1240-y)/172)+.24*clamp((1010-y)/128),sin(a),(y-1209)/120,-1.5+.4*cos(a));
   },.028);
  // The gold crescent stays on the viewer's left in BOTH eyes.
  const eye=new Group();eye.position.set(side*193,674,343);eye.rotation.y=side*.305;
  eye.updateMatrix();eye.matrixWorld.multiplyMatrices(face.matrixWorld,eye.matrix);
  sweep(eye,44,22,t=>{
   const v=PI*(t-.5);return a=>new Vector3(94*cos(v)*sin(a),96*sin(v),54*cos(v)*cos(a));
  },({x,y,z})=>colour(.22*clamp(1-z/28),(side<0?-.29:-.54)*max(0,1-(y/96)**2)-x/94,-1,1));
  loft(joints['foot'+tag],26,16,[[-3,0,0,0,43],[6,50,94,0,62],[20,63,107,0,60],
   [43,68,111,0,56],[66,71,103,0,48],[88,72,88,0,20],[111,67,68,0,-1],[144,0,0,0,0]],
   ({y})=>colour(.57*clamp(y/105)+.19*clamp(1-y/27)));
  // Continuous arm and rounded paw, using the courier shoulder pivot.
  loft(joints['shoulder'+tag],26,18,[[-241,0,0,62,37],[-218,50,50,64,37],[-184,63,62,63,35],
   [-135,68,68,55,29],[-70,62,62,34,16],[-5,49,56,4,0],[40,0,0,0,-5]].map(([y,w,d,c,z])=>[y,w,d,c*side,z]),
   ({x,y})=>colour(.33*clamp((y+83)/88)+.15*clamp(1-side*x/84)));
 }
 loft(joints.hips,44,26,[[43,0,0],[62,123,106],[105,197,163],[188,235,194],
  [284,244,202],[359,218,174],[443,162,132],[475,0,0]],
  ({x,y,z})=>colour(.75*clamp((y-230)/155)+.18*clamp((115-y)/50)+.24*spot(abs(x)-220,y-222,85,110)*clamp(z/95)));
 const stations=[
  [0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],
  [412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],
  [505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],
  [617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],
  [770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[871,593,281,0,0,0]
 ];
 sweep(joints.tail,32,51,t=>{
  const [x,y,z,dx,dy,d]=section(stations,t,[3,4,5]);
  return a=>new Vector3(x+dx*cos(a),y+dy*cos(a),z+d*sin(a));
 },({x},a,t)=>colour(.37*clamp((276-x)/160),t-10/17));
 // Seat the original W-shaped smile on the curved cheeks.
 const lip=new CatmullRomCurve3([[-83,18],[-74,0],[-52,-10],[-24,-8],[0,9],[24,-8],[52,-10],[74,0],[83,18]]
  .map(([x,y])=>new Vector3(x,535+y,358+.35*y-8*(x/83)**2)));
 const dark=()=>colour(0,-1,-1,1);
 sweep(face,12,40,t=>{
  const p=lip.getPoint(t),q=lip.getTangent(t),side=new Vector3(q.y,-q.x,0).normalize();
  const up=q.clone().cross(side).normalize();
  return a=>p.clone().addScaledVector(side,13.4*cos(a)).addScaledVector(up,13.4*sin(a));
 },dark);
 for(const t of [0,1]){
  const p=lip.getPoint(t);
  sweep(face,14,8,v=>{
   const h=PI*(v-.5);return a=>p.clone().add(new Vector3(cos(h)*sin(a),sin(h),cos(h)*cos(a)).multiplyScalar(13.45));
  },dark);
 }
 const g=new BufferGeometry();g.setIndex(indices);
 g.setAttribute('position',new Float32BufferAttribute(pos,3));
 g.setAttribute('normal',new Float32BufferAttribute(norm,3));
 g.setAttribute('mark',new Float32BufferAttribute(mark,4));g.computeBoundingBox();
 const bounds=g.boundingBox,scale=.28/(bounds.max.y-bounds.min.y),center=(bounds.min.y+bounds.max.y)*.5;
 const pin=new Vector3(-124.33,1387.67,18).applyMatrix4(joints.earL.children[0].matrixWorld);
 g.translate(0,-center,0);g.scale(scale,scale,scale);pin.y-=center;pin.multiplyScalar(scale);
 return cached={geometry:g,pin};
}
