import {Matrix3} from 'three';
import {assemble} from './rig.js';
import {loadProduct} from './glb.js';

// A second pass on v56's existing WebGL2 context. The product framebuffer
// and camera stay intact. Translate its depth by whole pixels for extra room.
export function studio({gl,W,program,a,b,output,transfer,pressPose}){
 const shaders=gl.createProgram(),loc={},saved=new Map(),normal=new Matrix3(),tilt=new Matrix3();
 function compile(type,body){
  const s=gl.createShader(type);
  gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+body);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(shaders,s);gl.deleteShader(s);
 }
 compile(gl.VERTEX_SHADER,`
 layout(location=0)in vec3 pos;layout(location=1)in vec3 nor;layout(location=2)in vec2 uv;
 uniform mat4 world;uniform mat3 normal;uniform mat3 lean;uniform vec2 turn,shift;
 out vec3 n;out vec2 st;
 void main(){
  mat3 view=mat3(turn.x,0.,-turn.y,0.,1.,0.,turn.y,0.,turn.x)*lean;
  vec3 p=view*(world*vec4(pos,1.)).xyz;
  n=view*normal*nor;st=uv;
  gl_Position=vec4((p.xy-vec2(0.,.23)-shift)/1.5,-p.z/2.,1.);
 }`);
 compile(gl.FRAGMENT_SHADER,`
 in vec3 n;in vec2 st;out vec4 ink;
 uniform vec4 pigment,surface;uniform bool printOn;uniform sampler2D printTex;
 void main(){
  vec4 c=pigment;
  if(printOn){vec4 tex=texture(printTex,st);if(tex.a<.32)discard;c*=tex;}
  vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;
  vec3 R=reflect(vec3(0.,0.,-1.),N);
  float edge=pow(1.-abs(N.z),2.),h=R.y*.86-R.x*.47;
  float light=max(0.,dot(N,normalize(vec3(-.58,.77,.73))));
  float sky=.19+.60*smoothstep(-.18,.05,h)+.47*smoothstep(.43,.58,h)+.57*(1.-smoothstep(-.57,-.38,h));
  float soft=pow(max(0.,dot(R,normalize(vec3(-.53,.84,.62)))),mix(56.,12.,surface.y));
  float bar=pow(max(0.,dot(R,normalize(vec3(.85,.23,.4)))),28.);
  float shine=(.84*soft+.38*bar)*(1.-surface.y);
  vec3 shade=c.rgb*(vec3(.55,.54,.62)+vec3(.59,.58,.49)*light+.10*N.y);
  vec3 metal=c.rgb*sky+.18*edge;
  vec3 color=mix(shade,metal,surface.x)+shine+.13*edge;
  color+=surface.z*.14*cos(vec3(.5,1.6,2.8)+7.*h)+surface.w*.18*edge;
  if(c.a<.999){
   color+=vec3(.13,.16,.19)*edge+.09*sky;
   c.a=clamp(c.a+.38*edge+.7*shine,0.,1.);
  }
  ink=vec4(color,c.a);
 }`);
 gl.linkProgram(shaders);
 if(!gl.getProgramParameter(shaders,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(shaders));
 for(const key of ['world','normal','lean','turn','shift','pigment','surface','printOn','printTex'])loc[key]=gl.getUniformLocation(shaders,key);
 const fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();
 gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,W);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,b.tex,0);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
 const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 if(!ok)throw Error('Incomplete overlay');
 const target={fb};
 function upload(mesh){
  const g=mesh.geometry,vao=gl.createVertexArray(),buffers=[];
  gl.bindVertexArray(vao);
  function send(type,attr){
   const buffer=gl.createBuffer();buffers.push(buffer);gl.bindBuffer(type,buffer);gl.bufferData(type,attr.array,gl.STATIC_DRAW);
  }
  for(const [i,attr] of [g.attributes.position,g.attributes.normal,g.attributes.uv].entries()){
   if(!attr)continue;send(gl.ARRAY_BUFFER,attr);gl.vertexAttribPointer(i,attr.itemSize,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(i);
  }
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
  send(gl.ELEMENT_ARRAY_BUFFER,g.index);
  let tex;
  const {image}=mesh.userData;
  if(image){
   tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
   gl.generateMipmap(gl.TEXTURE_2D);
  }
  const type=g.index.array instanceof Uint32Array?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;
  const entry={vao,buffers,tex,type,count:g.index.count};saved.set(g,entry);return entry;
 }
 let cache=new Map(),active,previous,stamp,prevFrame;
 function pause(){active?.rig.rest();previous=stamp=prevFrame=null}
 function prune(){
  for(const v of saved.values()){
   gl.deleteVertexArray(v.vao);v.buffers.forEach(b=>gl.deleteBuffer(b));if(v.tex)gl.deleteTexture(v.tex);
  }
  saved.clear();
 }
 async function load(ids){
  const items=await Promise.all(ids.filter(Boolean).map(async sku=>{
   if(cache.has(sku))return cache.get(sku);
   const resp=await fetch(new URL('./models/'+sku+'.glb',import.meta.url));
   if(!resp.ok)throw Error(sku);
   return loadProduct(sku,await resp.arrayBuffer());
  }));
  const next=assemble(items);
  cache=new Map(items.map(m=>[m.sku,m]));return next;
 }
 function project(model,canvas,t,key,reduced){
  const now=performance.now(),rig=model.rig;
  if(active!==model){prune();pause();active=model}
  const pose=pressPose(key),finger=pose?.[3]||0;
  const signature=[t,...(pose||[])].join(',');
  if(previous!=null&&!reduced&&now-stamp<450){
   const dx=Math.atan2(Math.sin(t-previous),Math.cos(t-previous));
   if(dx||finger!==prevFrame?.finger)rig.push(dx,(finger-(prevFrame?.finger||0))*5);
   if(!rig.moving&&prevFrame?.signature===signature){stamp=now;return}
   rig.advance((now-stamp)/1000,model.drops.length,1.5,3);
  }else{
   if(!rig.moving&&prevFrame?.signature===signature)return;
   rig.rest()
  }
  previous=t;stamp=now;prevFrame={signature,finger};
  model.pose(t);
  const co=Math.cos(t),si=Math.sin(t),x=Math.round(W*.216*co),y=-Math.round(W*.105);
  try{
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,a.fb);
   gl.blitFramebuffer(0,0,W,W,-x,-y,W-x,W-y,gl.DEPTH_BUFFER_BIT,gl.NEAREST);
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.useProgram(shaders);
   gl.uniformMatrix3fv(loc.lean,false,(pose?tilt.fromArray(pose):tilt.identity()).elements);
   gl.uniform2f(loc.turn,co,si);gl.uniform2f(loc.shift,3*x/W,3*y/W);
   gl.activeTexture(gl.TEXTURE4);gl.uniform1i(loc.printTex,4);
   const translucent=[];
   function paint(m){
    const v=saved.get(m.geometry)||upload(m),o=m.userData;
    gl.bindVertexArray(v.vao);gl.uniform4fv(loc.pigment,o.color);
    gl.uniform4f(loc.surface,o.metal,o.rough,+!!o.pearl,+!!o.soft);
    gl.uniform1i(loc.printOn,+!!v.tex);if(v.tex)gl.bindTexture(gl.TEXTURE_2D,v.tex);
    gl.uniformMatrix4fv(loc.world,false,m.matrixWorld.elements);
    gl.uniformMatrix3fv(loc.normal,false,normal.getNormalMatrix(m.matrixWorld).elements);
    const draw=()=>gl.drawElements(gl.TRIANGLES,v.count,v.type,0);
    if(o.color[3]>=1)draw();else{
     gl.colorMask(false,false,false,false);draw();gl.colorMask(true,true,true,true);gl.depthFunc(gl.EQUAL);
     gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
     draw();gl.disable(gl.BLEND);gl.depthFunc(gl.LESS)
    }
   }
   model.frame.traverseVisible(m=>{
    if(!m.isMesh)return;
    if(m.userData.color[3]>=1)paint(m);
    else{const e=m.matrixWorld.elements;translucent.push({m,z:e[14]*co-e[12]*si})}
   });
   translucent.sort((a,b)=>a.z-b.z).forEach(d=>paint(d.m));
   transfer(target,null);
   if(canvas.width!==W)canvas.width=canvas.height=W;
   const ctx=canvas.getContext('2d');
   ctx.clearRect(0,0,W,W);ctx.drawImage(output,0,0);
   canvas.dataset.shift=x*100/W;
   // The shift must rotate and scale in the case's local coordinates.
   canvas.style.transform='translate('+x*100/W+'%,'+(-100*y/W)+'%)';
   canvas.dataset.dy=-100*y/W;
  }finally{
   gl.disable(gl.BLEND);gl.depthFunc(gl.LESS);gl.colorMask(true,true,true,true);
   gl.bindVertexArray(null);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,b.tex);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(program);
  }
 }
 return {load,project,pause,clear(){pause();prune();cache.clear();active=null}};
}
