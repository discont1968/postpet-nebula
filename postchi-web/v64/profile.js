// Coordinates are in the face plane (+y down). The Blender master and live
// renderer use the same perimeter, including the softened tips.
export function profile(w,h,urgent=false){
 const p=[],pi=Math.PI;
 function pt(x,y){p.push([x-w/2,y-h/2])}
 function arc(cx,a,b,n){
  for(let i=0;i<=n;i++){
   const t=a+(b-a)*i/n;
   pt(cx+r*Math.cos(t),r+r*Math.sin(t));
  }
 }
 function segment(x,y,u,v){
  const n=Math.max(1,Math.ceil(Math.hypot(x-u,y-v)/4));
  for(let i=1;i<n;i++)pt(x+(u-x)*i/n,y+(v-y)*i/n)
 }
 const c=w/2,r=Math.min(h/2,w*.32);
 function edge(bottom){
  const y=bottom?h:0, sign=bottom?-1:1;
  const emit=(x,t)=>pt(bottom?w-x:x,y-sign*t);
  if(!urgent){
   if(bottom){segment(w-r,h,r,h);return}
   const m=Math.min(27,(w-2*r)*.45);
   segment(r,0,c-m,0);
   for(let i=0;i<=48;i++){
    const t=i/24-1;
    emit(c+m*t,7.9*(1+Math.cos(pi*t)));
   }
   segment(c+m,0,w-r,0);
   return;
  }
  const count=Math.max(3,2*Math.round(((w-2*r)/35-1)/2)+1);
  const dx=(w-2*r)/(2*count);
  // Bevelled saw teeth. Round the peaks and valleys for safe-looking edges.
  for(let i=1;i<2*count;i++){
   const high=i%2===1;
   const x=r+dx*i,z=high?(!bottom&&i===count?21:11):0;
   const a=high?0:(!bottom&&i===count+1?21:11),b=high?0:(!bottom&&i===count-1?21:11);
   const f=.33;
   for(let k=0;k<=9;k++){
    const t=k/9;
    emit(x+f*dx*(2*t-1),z+f*((a-z)*(1-t)**2+(b-z)*t*t));
   }
  }
 }
 arc(r,pi/2,1.5*pi,64);edge(false);
 arc(w-r,-pi/2,pi/2,64);edge(true);
 return p;
}
