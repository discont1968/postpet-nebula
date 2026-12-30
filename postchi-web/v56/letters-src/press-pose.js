// The v25 roll was ±0.65°. Press along the actual face normal as well.
// Model Y is up, Z towards the viewer. Roll follows the projected key;
// pitch supplies about 2 CSS px of travel at the LCD on a 390 px phone.
export function pressPose(key){
 if(!key?.[4]||!key[1])return null;
 const [i,depth,x,y]=key;
 const yaw=((i-1)*.031+.013*x)*depth;
 const pitch=(.021+.012*y)*depth;
 const roll=-((i-1)*.65+.22*x)*depth*Math.PI/180;
 const c=Math.cos(yaw),s=Math.sin(yaw),p=Math.cos(pitch),q=Math.sin(pitch);
 const a=Math.cos(roll),b=Math.sin(roll);
 // Column-major Rz * Rx * Ry. Leave the user's turntable angle alone.
 return [a*c-b*q*s,b*c+a*q*s,-p*s, -b*p,a*p,q, a*s+b*q*c,b*s-a*q*c,p*c]
}

// Project the LCD, printed legends and hit targets in the same draw as
// the mesh. The room's existing transform already handles turntable yaw.
export function registerFace(canvas,m){
 const body=canvas.parentElement;
 if(!body?.classList.contains('turn'))return;
 if(!m){
  if(body.hasAttribute('data-lean')){
   body.removeAttribute('data-lean');
   for(const name of ['screen','keys','roll','offset','shade'])body.style.removeProperty('--lean-'+name);
  }
  return
 }
 const prop=(name,value)=>body.style.setProperty('--lean-'+name,value);
 const unit=v=>(v*100/3)+'cqw';
 const vec=(x,y)=>unit(x)+' '+unit(y);
 const dx=.024*m[3]+.36*m[6],dy=.024*(1-m[4])-.36*m[7];
 const rotation=Math.atan2(-m[1],m[0]);
 // The room's pivot is at the centre of a 852:736 surface anchored at
 // the top of the square turntable. Compensate for its existing offset.
 const offset=.206+1.5*(1-736/852);
 prop('offset',vec(dx+offset*Math.sin(rotation),dy+offset*(1-Math.cos(rotation))));
 prop('roll',rotation+'rad');
 const plane='matrix('+[m[0],-m[1],-m[3],m[4],0,0].join(',')+')';
 prop('screen','translate('+unit(dx)+','+unit(dy)+') '+plane);
 prop('keys','translate('+unit(.36*m[6])+','+unit(-.36*m[7])+') '+plane);
 prop('shade',vec(dx*.45,dy*.55));
 body.setAttribute('data-lean','');
}

// The software rasterizer only supplies a yaw. Transform both buffers
// before that final turn and always restart from the original mesh.
export function rotateTriples(buffer,m){
 for(let j=0;j<buffer.length;j+=3){
  const x=buffer[j],y=buffer[j+1],z=buffer[j+2];
  buffer[j]=m[0]*x+m[3]*y+m[6]*z;
  buffer[j+1]=m[1]*x+m[4]*y+m[7]*z;
  buffer[j+2]=m[2]*x+m[5]*y+m[8]*z;
 }
}
