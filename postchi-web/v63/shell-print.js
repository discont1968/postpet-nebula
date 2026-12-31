// Pad-print plates in the mould's coordinates (Y up). Space is reserved
// around the LCD gasket, mounting posts, antenna and the three key wells.
const white='#fffdf4',red='#ed194e';
const motifs={
 cherry(c){
  c.strokeStyle='#19654d';c.lineWidth=.117;c.lineCap='round';
  c.beginPath();c.moveTo(-.5,-.31);c.quadraticCurveTo(.02,.1,.1,.83);
  c.quadraticCurveTo(.14,.14,.54,-.33);c.stroke();
  c.fillStyle='#128654';c.beginPath();c.moveTo(.09,.78);
  c.quadraticCurveTo(-.51,1.1,-.88,.57);c.quadraticCurveTo(-.2,.35,.09,.78);c.fill();
  for(const x of [-.47,.47]){
   const y=x<0?-.38:-.24;
   dot(c,x,y,.46,'#ba1739');dot(c,x,y+.05,.435,'#ff1549');dot(c,x-.18,y+.23,.103,white);
  }
 },
 daisy(c){
  c.fillStyle='#fff';
  for(let i=0;i<6;i++){
   c.beginPath();c.ellipse(.65,0,.35,.152,0,0,Math.PI*2);c.fill();
   c.rotate(Math.PI/3);
  }
  dot(c,0,0,.36,'#ffbf16');
 },
 cloud(c){
  for(const x of [-.575,0,.575])dot(c,x,-.185,.425,'#fff');
  dot(c,0,.012,.63,'#fff');
 },
 love(c,color=white){
  c.fillStyle=color;c.beginPath();c.moveTo(0,.47);
  for(const s of [1,-1]){
   if(s===-1)c.moveTo(0,.47);
   c.bezierCurveTo(s*.43,1.21,s*1.39,.62,s*.81,-.1);
   c.lineTo(0,-.91);c.lineTo(0,.47);
  }
  c.fill();
 },
 stars(c){
  c.fillStyle='#ffda48';c.beginPath();c.moveTo(.91,0);
  for(const s of [1,-1]){
   c.quadraticCurveTo(s*.18,s*.12,0,s*1.1);
   c.quadraticCurveTo(-s*.18,s*.12,-s*.91,0);
  }
  c.fill();
 }
};
function dot(c,x,y,r,color){
 c.beginPath();c.fillStyle=color;c.arc(x,y,r,0,Math.PI*2);c.fill();
}
function letter(c){
 c.fillStyle=white;c.beginPath();c.roundRect(-1,-.64,2,1.28,.1);c.fill();
 c.strokeStyle='#ff91ad';c.lineWidth=.07;
 c.beginPath();c.moveTo(-.96,.58);c.lineTo(0,-.13);c.lineTo(.96,.58);c.stroke();
 c.scale(.4,.4);motifs.love(c,red);
}
function gingham(c){
 // Two curved racing stripes. Vary the cell widths as the surface rolls away.
 for(const s of [-1,1]){
  const edge=y=>s*(.67-.11*y-.24*y*y);
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){
   const y=.32-i*.1,x=j*.093;
   c.fillStyle=(i+j)%2?'#1e2744':white;
   c.beginPath();c.moveTo(edge(y)+s*x,y);c.lineTo(edge(y)+s*(x+.094),y);
   c.lineTo(edge(y-.101)+s*(x+.094),y-.101);c.lineTo(edge(y-.101)+s*x,y-.101);c.fill();
  }
 }
 for(let i=-5;i<5;i++)for(let j=0;j<2;j++){
  const x=i*.103,y=.779+j*.1;
  c.fillStyle=(i+j)%2?'#202741':white;
  c.beginPath();c.moveTo(x,y-.45*x*x);c.lineTo(x+.104,y-.45*(x+.104)**2);
  c.lineTo(x+.104,y+.101-.45*(x+.104)**2);c.lineTo(x,y+.101-.45*x*x);c.fill();
 }
}
// Register the staggered v28 repeats in shell space. The rows run off
// the crown and sides. Keep the LCD, antenna foot and key wells ink-free
// on the software path too, where the depth buffer has no material IDs.
function repeats(c,mark,key){
 c.beginPath();c.rect(-1.02,-1.18,2.04,2.36);
 c.roundRect(-.596,-.496,1.192,1.04,.085);
 c.rect(-.105,1.049,.21,.131);
 for(const x of [-.299,0,.299]){
  const y=x?-.772:-.84;
  c.moveTo(x+.112,y);c.arc(x,y,.112,0,Math.PI*2);
 }
 c.clip('evenodd');
 for(let row=0;row<7;row++){
  const y=1.113-row*.345;
  for(let i=-3;i<=3;i++){
   const x=.051+(i-(row%2?0:.5))*.378;
   mark(x,y,key==='stars'?.108:.116);
   if(key==='stars')dot(c,x-.057,y-.13,.014,'#ffda48');
  }
 }
}
export function plate(key){
 if(!Object.hasOwn(motifs,key)&&key!=='checker')return null;
 const art=document.createElement('canvas');
 art.width=art.height=768;
 const c=art.getContext('2d');
 c.setTransform(320,0,0,-320,384,384);
 function mark(x,y,r,a=0,fn=motifs[key],color){
  c.save();c.translate(x,y);c.rotate(a);c.scale(r,r);fn(c,color);c.restore();
 }
 if(key==='checker')gingham(c);
 else if(key==='stars'||key==='daisy'||key==='cloud')repeats(c,mark,key);
 else{
  const hero=key==='love'?letter:motifs[key];
  mark(0,.837,.151,.09,hero);
  for(const s of [-1,1]){
   mark(s*.489,.67,.078,-s*.29);
   mark(s*.786,.073,.111,-s*.19);
   mark(s*.662,-.553,.069,s*.2);
   dot(c,s*.228,.813,.024,white);
   dot(c,s*.75,-.135,.021,white);
   dot(c,s*.732,.269,.024,white);
   mark(s*.237,-.967,.052,s*.29,motifs[key],white);
  }
 }
 return art;
}

// Inverse of raster.c's orthographic turntable. Sample the visible surface
// from its depth buffer, so the two halves occlude each other even edge-on.
export function printSoftware(pixels,depth,W,t,ink,pose){
 const co=Math.cos(t),si=Math.sin(t),step=3/W;
 for(let j=0;j<W;j++){
  const y=1.73-(j+.5)*step;
  if(Math.abs(y)>(pose?1.12:1.07))continue;
  const row=Math.floor(384-320*y)*768;
  for(let i=0,k=j*W;i<W;i++,k++){
   if(depth[k]===-3)continue;
   const sx=(i+.5)*step-1.5,x=sx*co-depth[k]*si;
   if(Math.abs(x)>.93)continue;
   // Invert the additional orthonormal press rotation to keep the
   // print on the resin as the case tips, including on the WASM path.
   const z=sx*si+depth[k]*co;
   const u=pose?pose[0]*x+pose[1]*y+pose[2]*z:x;
   const v=pose?pose[3]*x+pose[4]*y+pose[5]*z:y;
   const inkAt=ink[(pose?Math.floor(384-320*v)*768:row)+Math.floor(384+320*u)];
   if(!inkAt)continue;
   const base=pixels[k],r=base&255,g=base>>8&255,b=base>>16&255;
   const a=(inkAt>>>24)*(.89/255),illum=(r+g+b)/765;
   const shine=Math.max(0,illum-.69)*172,diffuse=.70+.36*illum;
   const channel=(before,paint)=>Math.min(255,before*(1-a)+(diffuse*paint+shine)*a);
   pixels[k]=0xff000000|channel(r,inkAt&255)|channel(g,inkAt>>8&255)<<8|channel(b,inkAt>>16&255)<<16;
  }
 }
}
