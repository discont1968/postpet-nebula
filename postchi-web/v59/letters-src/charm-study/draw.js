import {fit,state,articulated,rig} from './fittings.js';
import {Matrix3} from 'three';
export const detail=()=>state.detail&&articulated();
// Share v34 depth across the transparent case, links and coloured samples.
export function mount(gl,shell,resolve=fit,report=()=>{state.ok=true},lens=detail){
 const p=gl.createProgram(),buffers=new WeakMap(),normal=new Matrix3();
 function shader(type,s){
  const h=gl.createShader(type);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(h);
  if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));
  gl.attachShader(p,h);
 }
 shader(gl.VERTEX_SHADER,`
 layout(location=0)in vec3 pos;layout(location=1)in vec3 norm;
 layout(location=2)in vec4 mark;out vec4 ink;uniform vec3 crop;uniform mat4 world;uniform mat3 normals;uniform vec2 turn;out vec3 n;
 void main(){
  mat3 m=mat3(turn.x,0.,-turn.y,0.,1.,0.,turn.y,0.,turn.x);
  vec3 v=m*(world*vec4(pos,1.)).xyz;
  v.xy=(v.xy-crop.xy)*crop.z;ink=mark;n=m*normals*norm;gl_Position=vec4(v.x/1.5,v.y/1.5,-v.z/3.,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 in vec4 ink;in vec3 n;uniform vec4 pigment;out vec4 color;
 void main(){
  vec3 N=normalize(n),R=reflect(vec3(0.,0.,-1.),N);
  float h=R.y*.86-R.x*.47;
  float sky=.14+.56*smoothstep(-.18,.05,h)+.48*smoothstep(.44,.54,h)+.6*(1.-smoothstep(-.56,-.42,h));
  float rim=pow(1.-abs(N.z),3.);
  float light=max(0.,dot(N,normalize(vec3(-.58,.77,.73))));
  vec3 plastic=pigment.rgb*(.54+.64*light)+.082*max(0.,h)+.34*rim;
  vec3 metal=vec3(.93,.96,1.)*sky+.14*rim;
  float glare=pow(max(0.,dot(R,normalize(vec3(-.64,.72,.49)))),19.);
  if(pigment.a<1.5){color=vec4(mix(plastic,metal,pigment.a)+.86*glare,1.);return;}
  float ao=1.-.56*ink.y;
  float edge=pow(clamp(1.-abs(N.z),0.,1.),1.52);
  bool ear=ink.x<-.8;
  float u=abs(ink.z);
  float rose=ear ? ink.w+1.28333*pow(u,1.61) : ink.w;
  float arch=ear ? min((-ink.w-.24)*.46-pow(u/.46,2.35),ink.x+1.5) : ink.z;
  float spread=max(.008,.63*fwidth(rose));
  float tip=smoothstep(-spread,spread,rose);
  float dist=max(fwidth(arch)*.54,.0006);
  float gold=smoothstep(-dist,dist,arch);
  float softbox=pow(max(0.,dot(R,normalize(vec3(-.53,.84,.62)))),45.);
  float bar=pow(max(0.,dot(R,normalize(vec3(.85,.23,.4)))),24.);
  float flash=.77*softbox+.24*bar+.10*glare;
  vec3 resin;
  float opacity=1.;
  if(pigment.a<2.5){
   vec3 porcelain=mix(vec3(1.,.85,.91),vec3(1.,.40,.63),tip);
   vec3 diffuse=mix(vec3(.72,.63,.80),vec3(1.,1.,1.),smoothstep(-.46,.9,dot(N,normalize(vec3(-.58,.77,.73)))));
   resin=porcelain*diffuse*ao+.19*rim+.84*flash+.055*max(0.,h);
   opacity=.91+.09*edge;
  }else if(pigment.a<3.5){
   vec3 tint=mix(vec3(.016,.62,.84),vec3(.05,.48,.83),tip);
   float edgeLight=smoothstep(.22,.54,edge);
   vec3 glass=tint*(.54+.48*light)+.11*sky+1.06*flash+.51*rim;
   glass+=vec3(.41,.71,1.)*.36*smoothstep(.55,.69,-h);
   resin=glass*ao;opacity=min(1.,.26+.60*edgeLight+.22*abs(h)+.75*flash+.13*tip);
  }else{
   vec3 lacquer=mix(vec3(.72,.54,.99),vec3(.44,.27,.84),tip);
   float reflection=.23+.44*smoothstep(-.29,.14,h)+.45*smoothstep(.4,.58,h)+.53*(1.-smoothstep(-.65,-.33,h));
   resin=lacquer*(.27+.78*reflection+.09*light)*ao+.21*edge+1.04*flash;
  }
  vec3 enamel=vec3(.038,.083,.23)*(.71+.35*light)+.76*softbox+.055*rim;
  vec3 honey=vec3(1.,.79,.31)*(.72+.32*light)*ao+.37*flash+.07*rim;
  float dark=max(0.,ink.x);
  color=vec4(mix(mix(resin,enamel,dark),honey,gold),mix(opacity,1.,max(gold,dark)));
 }`);
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const crop=gl.getUniformLocation(p,'crop');
 const [world,normals,turn,pigment]=['world','normals','turn','pigment'].map(s=>gl.getUniformLocation(p,s));
 function upload(g){
  const vao=gl.createVertexArray();gl.bindVertexArray(vao);
  const vertices=g;
  [vertices.attributes.position,vertices.attributes.normal,vertices.attributes.mark].forEach((a,i)=>{
   if(!a)return;gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,a.array,gl.STATIC_DRAW);
   gl.vertexAttribPointer(i,a.itemSize,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(i);
  });
  if(g.index){
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,g.index.array,gl.STATIC_DRAW);
  }
  const run=g.index?()=>gl.drawElements(gl.TRIANGLES,g.index.count,g.index.array.BYTES_PER_ELEMENT===2?gl.UNSIGNED_SHORT:gl.UNSIGNED_INT,0):
   ()=>gl.drawArrays(gl.TRIANGLES,0,g.attributes.position.count);
  buffers.set(g,{vao,run});return buffers.get(g);
 }
 return (yaw,shift=0)=>{
  gl.useProgram(p);gl.uniform2f(turn,Math.cos(yaw),Math.sin(yaw));
  if(lens()){
   const {x,y,b}=rig.pose(yaw,state.ratio,state.count,state.scale);
   const X=x*Math.cos(yaw)-(x-.58)*Math.tan(b)*Math.sin(yaw);
   const k=state.count?state.scale-1:0;
   const dy=state.count===1?.29+.13*k:.214+.15*k;
   const scale=state.count===1?[3.72,2.68,1.99][k]:[3.18,1.94,1.34][k];
   gl.uniform3f(crop,X+(.044+.108*k)*Math.cos(yaw),y-(state.count?dy:-.18),scale);
  }else gl.uniform3f(crop,shift,.23,1);
  const figures=[];
  function paint(m){
   if(!m.isMesh)return;
   const {vao,run}=buffers.get(m.geometry)||upload(m.geometry);
   gl.bindVertexArray(vao);gl.uniform4fv(pigment,m.userData.tint);
   gl.uniformMatrix4fv(world,false,m.matrixWorld.elements);
   gl.uniformMatrix3fv(normals,false,normal.getNormalMatrix(m.matrixWorld).elements);
   const mode=m.userData.tint[3];
   if(mode===2||mode===3){
    // Nearest surface only. Back-to-front figures can transmit the colour
    // of the other drops and the shell without internal double blending.
    gl.colorMask(false,false,false,false);run();
    gl.colorMask(true,true,true,true);gl.depthFunc(gl.EQUAL);
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    run();gl.disable(gl.BLEND);gl.depthFunc(gl.LESS);
   }else run();
  }
  resolve(yaw).traverseVisible(m=>{
   if(!m.isMesh)return;
   if(!m.geometry.attributes.mark){paint(m);return}
   const v=m.matrixWorld.elements;
   figures.push({m,z:v[14]*Math.cos(yaw)-v[12]*Math.sin(yaw)});
  });
  figures.sort((a,b)=>a.z-b.z).forEach(f=>paint(f.m));
  gl.bindVertexArray(null);gl.useProgram(shell);report();
 };
}

// Cache the full resolved opaque+transparent shell and its exact depth.
// The private trial is ice-only and unpressed. A camera change invalidates both.
export function shellCache(gl,W){
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 const store=(format,point)=>{
  const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);
  gl.renderbufferStorage(gl.RENDERBUFFER,format,W,W);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,point,gl.RENDERBUFFER,r);
 };
 store(gl.RGBA8,gl.COLOR_ATTACHMENT0);store(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT);
 const ready=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 let last=null;
 function copy(from,to){
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,from);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,to);
  gl.blitFramebuffer(0,0,W,W,0,0,W,W,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER,to)
 }
 return {
  project(t,target,output,hardwarePass,transfer){
   const layer=document.querySelector('#overlay');
   layer.hidden=detail();
   if(layer.hidden)return;
   if(!ready)throw Error('Depth buffer unavailable');
   if(layer.width!==W)layer.width=layer.height=W;
   // Translate depth by an exact pixel offset. This keeps the product render
   // at native resolution and masks attachments behind the display and shell.
   const shift=Math.round(W*.37*Math.cos(t));
   gl.bindFramebuffer(gl.FRAMEBUFFER,target.fb);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb);
   gl.blitFramebuffer(0,0,W,W,-shift,0,W-shift,W,gl.DEPTH_BUFFER_BIT,gl.NEAREST);
   gl.bindFramebuffer(gl.FRAMEBUFFER,target.fb);
   hardwarePass(t,3*shift/W);
   transfer(target,null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
   const c=layer.getContext('2d');c.clearRect(0,0,W,W);c.drawImage(output,0,0);
   layer.style.setProperty('--shift',100*shift/W+'%');
  },
  reuse(t,target){
   if(!ready||last!==t)return false;
   copy(fb,target);return true;
  },
  save(t,source){
   if(!ready)return;
   copy(source,fb);gl.bindFramebuffer(gl.FRAMEBUFFER,source);last=t;
  }
 };
}
