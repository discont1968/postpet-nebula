
import {Bone,BufferGeometry,Float32BufferAttribute,Vector3,CatmullRomCurve3,TubeGeometry} from 'three';

// Dimensions in the standing character's own space. Y up, +Z towards the letter.
const PI=Math.PI,{sin,cos,abs,pow}=Math;
const pink=0xffa9c6, rose=0xff74a2, lemon=0xffe58c, navy=0x102e6a;
const power=(x,a)=>Math.sign(x)*pow(abs(x),a);
const clamp=x=>Math.max(0,Math.min(x,1));
const spot=(x,y,r,h=r)=>Math.exp(-((x/r)**2+(y/h)**2));
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
export function courier({actors,group,obj,shape,shadow,view,rot,box}){
 const joints={};
 function joint(parent,name,x=0,y=0,z=0){
  const b=new Bone();b.name=name;b.position.set(x,y,z);parent.add(b);joints[name]=b;return b
 }
 const scene=joint(actors,'root'),body=joint(scene,'body'),root=joint(body,'hips');
 const unit=.00206;
 root.scale.setScalar(unit);
 const skull=joint(root,'head',0,684,0),face=group(skull,0,-684,0);
 const gripPoint=joint(root,'grip',0,289,335),letter=group(gripPoint),arms=group(root),shoulders=[];
 const earPivots=[],pupils=[],feet=[];
 const point=new Vector3();
 let seq=0;
 function mesh(p,g,c,gloss=.26,shader=4){
  return obj(p,shape('courier'+seq++,()=>g),c,0,0,0,gloss,shader);
 }
 // Give each triangle a planar normal blended slightly with the sculpt's normals.
 // This keeps the large, flat cheek planes while rounding the eyes and mouth.
 function surface(parent,points,faces,col,flat=.7,ao=()=>0,gloss=.26,mode=4){
  const normals=points.map(()=>new Vector3()),v=points.map(a=>new Vector3(...a));
  const facets=faces.map(([a,b,c])=>{
   const n=v[b].clone().sub(v[a]).cross(v[c].clone().sub(v[a])).normalize();
   if(n.lengthSq())for(const i of [a,b,c])normals[i].add(n);
   return n
  });
  normals.forEach(n=>n.normalize());
  const parts=new Map();
  faces.forEach(([a,b,c,mat],j)=>{
   if(!facets[j].lengthSq())return;
   let color=mat??col;
   if(!parts.has(color))parts.set(color,{pos:[],n:[],shade:[]});
   const {pos,n,shade}=parts.get(color);
   // Sample the contact shadows independently of the visible facet layout.
   if((parent===face||parent===root)&&[a,b,c].some(i=>v[i].z>112)){
    const tri=[a,b,c].map(i=>[v[i],normals[i].clone().lerp(facets[j],flat).normalize()]);
    function sub(A,B,C,nesting){
     if(!nesting){
      for(const [p,u] of [A,B,C]){
       pos.push(p.x,p.y,p.z);n.push(u.x,u.y,u.z);
       shade.push(clamp(ao(p.x,p.y,p.z)));
      }
      return;
     }
     const mid=(a,b)=>[a[0].clone().lerp(b[0],.5),a[1].clone().lerp(b[1],.5)];
     const d=mid(A,B),e=mid(B,C),f=mid(C,A);
     sub(A,d,f,nesting-1);sub(B,e,d,nesting-1);sub(C,f,e,nesting-1);sub(d,e,f,nesting-1)
    }
    sub(...tri,3);return;
   }
   for(const i of [a,b,c]){
    const normal=normals[i].clone().lerp(facets[j],flat).normalize();
    pos.push(...points[i]);n.push(...normal.toArray());shade.push(clamp(ao(...points[i])));

   }
  });
  for(const [color,{pos,n,shade}] of parts){
   const g=new BufferGeometry();
   g.setAttribute('position',new Float32BufferAttribute(pos,3));
   g.setAttribute('normal',new Float32BufferAttribute(n,3));g.ao=shade;
   mesh(parent,g,color,color===navy?.95:gloss,color===navy?5:mode)
  }
 }
 function rings(parent,rows,color,flat,ao,gloss,mat,mode){
  let pts=rows.flat(),f=[],N=rows[0].length;
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<N;i++){
   const a=j*N+i,b=j*N+(i+1)%N,c=b+N,d=a+N,k=mat?.(i,j);
   if((i+j)%2)f.push([a,b,c,k],[c,d,a,k]);else f.push([a,b,d,k],[b,c,d,k]);
  }
  surface(parent,pts,f,color,flat,ao,gloss,mode)
 }
 function loft(p,profile,color,steps=16,curve=1,flat=.72,ao,gloss=.25){
  const rows=profile.map(([y,w,l,x=0,z=0,offset=0])=>Array.from({length:steps},(_,i)=>{
   const a=(i+offset)*2*PI/steps;
   return [x+w*power(sin(a),curve),y,z+l*power(cos(a),curve)]
  }));
  rings(p,rows,color,flat,ao,gloss)
 }
 function ellipsoid(p,x,y,z,w,h,l,c,n=12,m=8,flat=.68,ao,gloss=.22,mode=4){
  const rows=Array.from({length:m+1},(_,j)=>{
   const a=PI*(j/m-.5);
   return Array.from({length:n},(_,i)=>{
    const b=(i+(j%2)*.24)*2*PI/n;
    return [x+w*cos(a)*sin(b),y+h*sin(a),z+l*cos(a)*cos(b)]
   })
  });rings(p,rows,c,flat,ao,gloss,undefined,mode)
 }
 function pipe(p,pts,radius,c,steps,sides,flat,ao,gloss,mode){
  const g=new TubeGeometry(new CatmullRomCurve3(pts.map(a=>new Vector3(...a))),steps,radius,sides,false);
  const rows=Array.from({length:steps+1},(_,j)=>Array.from({length:sides},(_,i)=>{
   const k=(j*(sides+1)+i)*3;return Array.from(g.attributes.position.array.slice(k,k+3))
  }));
  rings(p,rows,c,flat,ao,gloss,undefined,mode)
 }
 const pool=shadow(scene,.17,-.05,1.58,.72,.22,.002);
 const ground=shadow(scene,0,0,1.01,.41,.36,.004);
 for(const v of [pool,ground])v.form.col=0x534579;
 // Broad, slightly flattened hexagonal cheeks. Offset the bands by a fraction
 // of one facet so the highlights break at the brow, not in vertical stripes.
 loft(face,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],
  [644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],
  [919,240,225],[960,126,119,0,0,-.16],[969,0,0]],pink,16,.94,.77,
  (x,y,z)=>.68*clamp((495-y)/108)+clamp(z/120)*(.31*spot(abs(x)-198,y-664,99,98)+.09*spot(abs(x)-196,y-655,117,122)+.18*spot(x,y-524,96,24))+.17*spot(abs(x)-166,y-925,120,54),.37);
 for(const s of [-1,1]){
  const turn=joint(skull,s<0?'earL':'earR',s*175,211,0),ear=group(turn,-s*175,-895,0);
  earPivots.push(turn);
  // A shared grid across all three colours. The upper edge of the pale surround
  // rises to a point and meets the darker ear tip without any nested shells.
  const rows=[];
  const cols=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];
  for(let j=0;j<11;j++){
   const row=[];
   function column(u,back){
    const a=abs(u),ridge=Math.max(0,1-(a/.46)**2);
    const arch=1-a**1.54;
    const [y,c,w,l]=[
     [776,169,177,121],[936,172,166,130],
     [998+arch*61,166,159,124],[1030+arch*99,159,153,117],
     [1041+(a<.5?117+26*ridge:72*arch),154,146,112],[1054+arch*154,151,144,106],
     [1176+arch*97,142,117,84],[1276+arch*39,135,86,62],
     [1347+arch*12,128,55,42],[1372,125,31,25],[1388,124,0,0]
    ][j];
    const shrink=[1,1,.92,.72,.405,1,1,1,1,1,1][j];
    const uu=u*(a<.51?shrink:1);
    const dx=s*(c+w*uu);
    return [dx,y,18+(back?-1:1)*l*pow(Math.max(0,1-uu*uu),.41)+(back?0:9*ridge*(j<5))];
   }
   for(let u of cols)row.push(column(u,false));
   for(let u of cols.slice(1,-1).reverse())row.push(column(u,true));
   rows.push(row);
  }
  rings(ear,rows,pink,.77,(x,y,z)=>.35*clamp((92-abs(x))/90)*clamp((1200-y)/180)+.09*clamp((960-y)/60),.21,
   (i,j)=>j>=5?rose:j<4&&i>=3&&i<7?lemon:0xffaac8);
  // The gold crescents are on the viewer's left in BOTH eyes.
  const eye=group(face,s*193,674,339);eye.rotation.y=s*.305;pupils.push(eye);
  const strips=[];
  for(let j=0;j<=22;j++){
   const a=PI*(j/22-.5),cut=(s<0?-.29:-.54)*cos(a);
   const row=[];
   for(let i=0;i<32;i++){
    const b=i<7?-PI/2+(cut+PI/2)*i/7:i<18?cut+(PI/2-cut)*(i-7)/11:PI/2+PI*(i-18)/14;
    row.push([94*cos(a)*sin(b),96*sin(a),54*cos(a)*cos(b)])
   }
   strips.push(row);
  }
  rings(eye,strips,lemon,.035,(x,y,z)=>.28*clamp(1-z/28),.31,i=>i<7||i>24?lemon:navy);
 }
 const smile=group(face,0,535,352);
 const line=[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]];
 pipe(smile,line,13.4,navy,32,10,.08,()=>0,.53,5);
 for(let s of [-1,1])ellipsoid(smile,s*83,18,-7,13.5,13.5,13.5,navy,12,9,.04,()=>0,.53,5);
 // Pear-shaped body and short shoe-like paws.
 loft(root,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],0xff9cbd,14,.94,.73,
  (x,y,z)=>.7*clamp((y-237)/180)+.33*spot(x,y-259,193,116)*clamp(z/80)+.16*clamp((115-y)/48));
 for(const s of [-1,1]){
  const foot=joint(root,s<0?'footL':'footR',s*108,0,0);feet.push(foot);
  loft(foot,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],0xff99bd,12,.91,.69,
   (x,y,z)=>clamp(y/117)*.65+.31*clamp(1-y/23));
  shadow(scene,s*108*unit,.08,.239,.276,.69,.006).form.col=0x663555;
  const shoulder=joint(root,s<0?'shoulderL':'shoulderR',175*s,333,38);shoulders.push(shoulder);
  const paw=joint(shoulder,s<0?'pawL':'pawR',57*s,-157,30);
  loft(shoulder,[[-204,0,0,57*s,31],[-167,59,61,63*s,32],[-123,66,65,53*s,27],[-65,59,57,35*s,14],[-5,47,54,4*s,0],[26,0,0,0,-5]],0xff9bc0,11,.94,.71,(x,y,z)=>.42*clamp((y+75)/93));
  ellipsoid(paw,5*s,-15,7,60,56,61,0xff9bc0,11,7,.68);
  const hand=group(arms);
  // Cross-sections around a curved arm; palms curl onto the front of the paper.
  const route=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]];
  const rows=route.map(([x,y,z,r],i)=>{
   const [x0,,z0]=route[Math.max(0,i-1)],[x1,,z1]=route[Math.min(i+1,route.length-1)];
   const a=Math.atan2(x1-x0,z1-z0);
   return Array.from({length:10},(_,j)=>{
    const b=j*PI/5;
    return [s*(x+r*cos(b)*cos(a)),y+r*sin(b),z-r*cos(b)*sin(a)]
   });
  });
  rings(hand,rows,0xff99bd,.74,(x,y,z)=>.38*clamp((210-z)/130)+.06*clamp((247-y)/57));
 }
 // Actual paper stock, folded triangular flap, thin shadow under the fold.
 const paper=0xfff4f4,fold=0xfffaf7;
 const board=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]];
 const pts=[...board,...board.map(([x,y])=>[x,y,-14])];
 const faces=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];
 for(let j=0;j<4;j++){let k=(j+1)%4;faces.push([k,j,j+4],[k,j+4,k+4])}
 surface(letter,pts,faces,paper,1,(x,y)=>.054+.09*clamp(-y/120),.12);
 for(let i=0;i<6;i++){
  const y=82+i*2.35;
  surface(letter,[[-141,y,1+i],[0,y-114,1+i],[141,y,1+i],[141,y+3,1+i],[-141,y+3,1+i]],
   [[0,1,2],[0,2,3],[0,3,4]],paper,1,()=>.078+i*.048,.05);
 }
 surface(letter,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],
  [[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],fold,1,()=>0,.29);
 // One connected swept surface, with the colour boundary on a tilted section.
 // Each station is centre, outer-to-inner vector (in the silhouette), and depth.
 const tail=joint(root,'tail',0,122,-139);
 const stations=[
  [0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],
  [333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],
  [484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],
  [532,587,164,-74,45,87],[571,623,191,-62,76,108],
  [617,649,213,-44,105,126],[669,665,232,-22,113,134],
  [724,665,248,2,125,132],[770,650,260,24,121,117],
  [810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]
 ];
 const tuft=stations.map(([x,y,z,dx,dy,depth])=>Array.from({length:12},(_,i)=>{
  const a=i*PI/6;return [x+dx*cos(a),y+dy*cos(a),z+depth*sin(a)]
 }));
 rings(tail,tuft,0xf98bb5,.69,(x,y)=>.38*clamp((276-x)/160)+.08*clamp((y-460)/70)*clamp((620-y)/90),.26,iMat);
 function iMat(i,j){return j>=10?lemon:0xf98bb5}
 const book=joint(gripPoint,'book');
 for(const s of [-1,1]){
  const leaf=group(book,s*71,0,0);leaf.rotation.y=-s*.29;
  box(leaf,0,0,0,145,183,28,0xfff5e7,7);
  box(leaf,0,0,16,151,194,10,0x817bdd,4);
  box(leaf,0,0,22,125,165,3,0xb9b6ff,4);
  if(s===1){
   box(leaf,0,16,25,69,43,3,0xfff7ef);
   for(let i of [-1,1])box(leaf,i*17,25,28,41,6,4,0xe779ae).rotation.z=i*.55;
  }
 }
 box(book,0,0,3,19,193,39,0x675aa8,7);
 // Closed and smiling eyelids are separate strokes rather than flattened pupils.
 const lids=[[],[]];
 for(let k=0;k<2;k++)for(const s of [-1,1]){
  const lid=group(face,s*193,670,357);lid.rotation.y=s*.38;
  const h=k?29:-14;
  pipe(lid,[[-78,0,0],[-48,h*.74,8],[0,h,12],[48,h*.74,8],[78,0,0]],13,navy,12,8,.1,()=>0,.4,5);
  for(const a of [-78,78])ellipsoid(lid,a,0,0,13,13,13,navy,9,6,.2,()=>0,.4,5);
  lids[k].push(lid)
 }
 const mouth=joint(face,'jaw',0,524,364);
 ellipsoid(mouth,0,0,0,43,43,16,navy,16,10,.15,()=>0,.36,5);
 const tongue=group(mouth);
 ellipsoid(tongue,0,-20,14,25,12,5,0xff80a3,14,8,.21);
 // The attachment frame stays local to the palms. New items use this registry.
 const cup=joint(gripPoint,'cup'),steam=[];
 loft(cup,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],0x98ddf5,18,1,.35);
 ellipsoid(cup,0,62,0,109,4,98,0xad533b);
 pipe(cup,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,0x79cfee,12,8,.26,()=>0,.24,4);
 for(const a of [-1,1])ellipsoid(cup,15*a,0,113,13,35,6,0xfffcda);
 for(let i=0;i<3;i++){
  const wisp=group(cup);
  ellipsoid(wisp,0,0,0,13,16,13,0xfff6ed,7,6);steam.push(wisp);
 }
 const items=new Map([['letter',letter],['book',book],['cup',cup]]);
 const light=group(scene);
 for(const a of [-1,1]){
  const l=group(light);l.rotation.z=a*PI/4;
  ellipsoid(l,0,0,0,.052,.19,.043,0xffe06e,8,8,.48,()=>0,.4,1);
 }
 ellipsoid(light,0,0,0,.091,.091,.09,0xfffedd,10,10,.5,()=>0,.6,1);
 const gleams=Array.from({length:5},()=>{const m=group(light);ellipsoid(m,0,0,0,.025,.025,.025,0xffad36,7,7,.5,()=>0,.4,1);return m});
 const affection=group(scene);
 for(const a of [-1,1]){
  const h=group(affection);h.rotation.z=-a*.73;
  ellipsoid(h,a*.037,0,0,.083,.145,.066,0xff5695);
 }
 const sheet=group(book);
 box(sheet,70,0,-17,139,177,4,0xffefbf,1);
 function attach(name,model){if(items.has(name))throw Error('Duplicate prop');gripPoint.add(model);items.set(name,model)}
 function tick(t,speaking,az,studio,angle,tap,options={}){
  const riding=options.ride;
  const pose=studio||riding?{face:options.face||'neutral',prop:options.prop||'none',speed:0,stride:0,
   x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:riding?'ride':'pose',
   grip:options.prop&&options.prop!=='none'?1:0,release:0,offer:0}:options.life;
  const {nap=0,stretch=0,eager=0,play=0,swat=0,hop=0,rest=0,groom=0,sip=0,tea=0,friend=0,extra=0,check=0}=pose;
  const pet=pose.pet||0;
  const breathing=sin(2.17*t+.21*sin(t*.71));
  const flick=Math.pow(Math.max(0,cos(t*2.5+.47*sin(t*2.2))),19);
  const rub=groom*(.56+.42*sin(7.31*rest));
  const nod=nap*(.72+.27*sin(rest*1.72));
  const excited=hop+.06*extra*(1+sin(t*13));
  const game=play*(1-pose.focus);
  light.visible=game>.01;
  light.position.set(1.42*pose.track||0,1.06+.57*cos(rest*2.34)+swat*.44,1.07);
  light.scale.setScalar(.03+game*(.96+.16*sin(t*9)));light.rotation.z=.36*sin(t*3);
  gleams.forEach((m,i)=>{const u=(i*.2+t*1.32)%1;m.position.set(.31*sin(7*i)*u,-.42*u,.31*cos(7*i)*u);m.scale.setScalar(sin(u*PI))});
  affection.visible=!studio&&tap<1.54&&tap>.01;
  affection.position.set(-.93+.13*sin(tap*4),1.85+tap*.66+.15*pet*sin(4*t),.69);affection.scale.setScalar(Math.max(.001,sin(PI*clamp(tap/1.54)))*(1+extra*.45));
  steam.forEach((m,i)=>{const u=(i/3+t*.71)%1;m.position.set(53*sin(i*4+u*1.4),84+u*143,84+u*31);m.scale.setScalar(.01+sin(u*PI))});
  sheet.rotation.y=-PI*smooth((rest-2.23)/.91);
  sheet.visible=pose.read>.5&&rest>2.23&&rest<3.14;

  const {action,read,offer,release,speed,stride,headTurn}=pose;
  const pleased=sin(PI*clamp(tap/1.18))**2;
  const lift=sin(PI*clamp(tap/.54));
  const q=studio?t*.8:t*1.8,b=sin(q*1.53),sway=studio?.3:1;
  const mood=pet||tap<1.1?'happy':pose.face;
  const curious=mood==='curious',tired=mood==='sleepy',talk=mood==='talk',oh=mood==='surprise',happy=mood==='happy';
  const forceEyes=studio&&options.fixed;
  const blink=!forceEyes&&(studio?abs(sin((t+1.3)*.933))<.067:pose.blink);
  const closed=happy||tired||blink;
  const walking=sin(stride)*speed*(1-pose.focus);
  scene.position.set(pose.x,0,pose.z);scene.rotation.y=pose.yaw;
  body.position.set(.041*walking+.034*eager*sin(rest*7),.14*lift+.045*abs(walking)+excited,0);
  root.scale.y=unit*(1+(studio?0:.008*breathing)+.072*stretch-.055*nap-.06*hop);
  root.position.y=-.025*nap;
  body.rotation.z=-.049*walking;
  for(let i=0;i<2;i++){
   const s=2*i-1;
   feet[i].position.z=riding?142:walking*s*97+nap*108;
   feet[i].position.y=riding?43:nap*24+(1-pose.focus)*speed*Math.max(0,s*cos(stride))*78;
   feet[i].rotation.x=riding?-.62:.31*s*walking-nap*.59;
   shoulders[i].scale.y=1+.34*stretch+.22*swat;
   shoulders[i].position.z=38+74*stretch+55*swat;
   shoulders[i].rotation.x=riding?-1.44:.54*s*walking+.07*sin(q+i)-.13-1.13*stretch-.89*swat-.75*check*(.75+.25*sin(rest*9+i*PI))-(i?1.51*groom:0)-.45*nap;
   shoulders[i].rotation.z=s*(.05+.046*sin(q+i)+1.05*stretch+.42*eager+(i?1.03*swat+1.17*friend+.62*groom+.66*rub+1.75*pleased+.65*Number(talk):.25*pleased));
   pupils[i].visible=!closed;
   pupils[i].scale.set(oh?1.04:1,oh?1.14:curious&&i===0?.9:1,1);
   lids[0][i].visible=closed&&!happy;lids[1][i].visible=happy;
   earPivots[i].rotation.z=s*(.03*sin(q*1.13+i)*sway+.12*pleased-.06*Number(oh)+.12*Number(tired)+.21*flick*(i?.4:1)+.13*nap+.15*stretch+.16*pet-.086*swat);
  }
  skull.position.y=684+5*b*sway-46*nod+15*stretch+3*breathing*sway;
  skull.rotation.set((studio?0:riding?-.12:-.303)+sway*.029*sin(q)+.19*read-.20*(pose.stars||0)+.26*nod-.19*stretch-.092*sip-.17*game*cos(rest*2.34)+.18*game+.12*rub+.047*friend*sin(rest*9)+.10*Number(tired)+.031*Number(talk)*sin(7*q)-.10*pleased,
   headTurn+sway*(.11-.08*nap)*sin(q*.71)+.065*read*sin(q*1.75)+.18*groom,
   sway*.042*sin(q*.9)+.17*pleased+.15*Number(curious)-.105*Number(tired)-.19*nod-.1*swat-.14*rub+.19*pet*sin(4*t));
  tail.visible=!riding;
  tail.rotation.x=sway*(.117-.085*nap)*sin(q*1.3-.4)-.092*walking+.16*nap;
  tail.rotation.z=sway*.047*sin(q)+.16*pleased+.086*walking-.31*nap+.08*stretch+.14*eager*sin(rest*6.3)+.14*swat;
  tail.rotation.y=.13*sway*sin(q*.72)+.14*flick+.19*game*sin(rest*4)-.32*nap;
  smile.visible=!oh&&stretch<.65;
  smile.scale.set(happy?1.1:1,talk?.79:1,1);
  mouth.visible=oh||talk||stretch>.65;
  mouth.position.y=oh||stretch>.65?534:504;mouth.scale.set(oh?.77:1,oh?.94:stretch>.65?stretch:.37+.33*(1+sin(t*16+sin(t*5))),1);
  tongue.visible=talk;
  const holding=pose.grip>.12&&!riding;
  for(const j of shoulders)j.visible=!holding;
  arms.visible=holding;
  gripPoint.visible=holding;
  for(const [key,m] of items)m.visible=key===pose.prop;
  const raise=4*b*sway+22*pleased+28*offer+22*read+96*sip;
  arms.position.y=raise;
  gripPoint.position.set(0,289+raise+release*112+156*sin(release*PI),335+release*176+20*read+103*sip);
  gripPoint.rotation.x=-.24*sin(release*PI)-.17*read-.29*sip;
  gripPoint.scale.setScalar(Math.max(.001,pose.grip*(1-.48*release)*(1-smooth((release-.88)/.12))));
  ground.scale.x=1.02-lift*.26-hop*.6+.13*nap;
  scene.children.forEach(o=>{if(o.form?.mode===3)o.visible=!riding});
  // LCD greeting: interpolate the existing rig towards a point on the
  // viewer's axis, then reach forward twice. No extra character or bitmap.
  if(pose.peek!=null){
   const u=pose.peek,k=smooth((u-.12)/1.12)*(1-smooth((u-3.01)/1.14));
   const knock=c=>Math.exp(-Math.pow((u-c)/.108,2));
   const reach=knock(1.72)+knock(2.20);
   const cam=4.1,dy=-.82;
   const depth=cam*cos(.441)-dy*sin(.441);
   scene.position.lerp(new Vector3(-depth*sin(az),dy*cos(.441)+cam*sin(.441)-1.45,depth*cos(az)),k);
   scene.rotation.y+=Math.atan2(sin(-az-scene.rotation.y),cos(-az-scene.rotation.y))*k;
   scene.scale.setScalar(1+k*1.16);
   body.rotation.x=-.25*k;
   body.position.y+=k*(.04*reach-.24+.028*sin(5*u));
   skull.rotation.y*=1-k;
   skull.rotation.z+=k*(.1+.065*sin(4*u));
   skull.rotation.x+=.09*k;
   ground.visible=k<.06;
   if(k>.28){
    arms.visible=gripPoint.visible=false;
    for(const arm of shoulders)arm.visible=true;
   }
   const r=shoulders[1],raise=smooth((u-.88)/.54)*(1-smooth((u-2.42)/.52));
   r.rotation.x+=(-2.52+.92*reach-r.rotation.x)*raise;
   r.rotation.z+=(.88+.12*reach-r.rotation.z)*raise;
   r.position.z+=raise*(30+25*reach);
   r.scale.y+=.28*raise+.16*reach;
  }else{scene.scale.setScalar(1);body.rotation.x=0}
  return pose;
 }
 return {scene,unit,tick,joints,attach,anchor(span){
  point.set(0,312,0).applyMatrix4(skull.matrixWorld).applyMatrix4(view);
  return {front:rot.elements[2]*scene.position.x+rot.elements[10]*scene.position.z>.22,
   x:.5+point.x/span,y:.5-point.y/span*852/736,r:1.03/span,h:1.31/span};
 }}
}
