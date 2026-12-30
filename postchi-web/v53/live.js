import {pressPose,registerFace,rotateTriples} from './letters-src/press-pose.js';
import {plate,printSoftware} from './shell-print.js';
import {studio,shellColors} from './light.js';
// Cache only changing layers. Reuse the same atlas in the shop and at home.
export let deviceRenderer;
function materialCache(cpu){
 const cache=new Map();
 return (name,upload)=>{
  if(!cache.has(name)){
   const atlas=studio(name,cpu,true);
   cache.set(name,[0,1,2,3,14,15,16].map(id=>[id,atlas.slice(id<<18,(id+1)<<18)]));
  }
  for(const [id,pixels] of cache.get(name))upload(id,pixels);
 }
}
async function mesh(){
 const response=await fetch('mesh.gzdata');
 if(!response.ok)throw Error('mesh');
 const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const [nv,nt]=new Uint32Array(bytes,0,2);
 if(nv!==192532||nt!==263840||bytes.byteLength!==8+nv*25+nt*12)throw Error('geometry');
 return {bytes,nv,nt};
}
// Column-major rotation in the plane of the touch radius and Z. Rotate
// the normals with the rubber, keeping the studio lights and bezel fixed.
const neutral=[1,0,0,0,1,0,0,0,1];
function capTilt(depth,x,y){
 const r=Math.hypot(x,y);
 if(!depth||!r)return neutral;
 const a=x/r,b=-y/r,theta=.34*r*depth;
 const c=Math.cos(theta),s=Math.sin(theta),k=c-1;
 return [1+k*a*a,k*a*b,-s*a, k*a*b,1+k*b*b,-s*b, s*a,s*b,c]
}
function software(wasm,model,lut,img){
 const memory=wasm.memory.buffer;
 new Uint8Array(memory,wasm.geo(),model.bytes.byteLength).set(new Uint8Array(model.bytes));
 new Uint8Array(memory,wasm.atlas(),lut.length).set(lut);
 const screen=document.createElement('canvas');screen.width=852;screen.height=736;
 const c=screen.getContext('2d');c.drawImage(img,0,-112);
 new Uint8Array(memory,wasm.screen(),852*736*4).set(c.getImageData(0,0,852,736).data);
 wasm.init();
 // Front cap vertices; do not move the translucent bezel or the antenna.
 const xyz=new Float32Array(memory,wasm.geo()+8,3*model.nv);
 const original=new Float32Array(model.bytes,8,3*model.nv);
 const normals=new Float32Array(memory,wasm.geo()+8+12*model.nv,3*model.nv);
 const restNormals=new Float32Array(model.bytes,8+12*model.nv,3*model.nv);
 const ids=new Uint8Array(model.bytes,8+24*model.nv+12*model.nt,model.nv);
 const caps=[[],[],[]];
 ids.forEach((id,i)=>{const j=3*i;if((id===2||id===15)&&xyz[j+1]<0)caps[1+Math.round(xyz[j]/.299)].push(j)});
 let tilted=false,pressed=-1,current="ice",ink;const materials=materialCache(true);
 return (canvas,t,key=-1,color="ice",pose)=>{
 if(current!==color){
  const layer=plate(color);
  ink=layer&&new Uint32Array(layer.getContext('2d').getImageData(0,0,layer.width,layer.height).data.buffer);
  materials(color,(id,pixels)=>new Uint8Array(memory,wasm.atlas()+(id<<18),pixels.length).set(pixels));
  current=color;
 }
 const [index,d,x,y]=Array.isArray(key)?key:[-1,0,0,0];
 if(tilted){xyz.set(original);normals.set(restNormals)}
 for(const n of new Set([pressed,index]))if(n>=0){
  const k=n===index?d:0,cx=(n-1)*.299,cy=n===1?-.84:-.772;
  const m=capTilt(k,x,y);
  for(const j of caps[n]){
   const dx=original[j]-cx,dy=original[j+1]-cy,dz=original[j+2]-.379;
   xyz[j]=cx+m[0]*dx+m[3]*dy+m[6]*dz;
   xyz[j+1]=cy+m[1]*dx+m[4]*dy+m[7]*dz-.008*k;
   xyz[j+2]=.379+m[2]*dx+m[5]*dy+m[8]*dz-.047*k;
   const u=restNormals[j],v=restNormals[j+1],w=restNormals[j+2];
   normals[j]=m[0]*u+m[3]*v+m[6]*w;
   normals[j+1]=m[1]*u+m[4]*v+m[7]*w;
   normals[j+2]=m[2]*u+m[5]*v+m[8]*w;
  }
 }
 pressed=index;
 tilted=!!pose;
 if(pose){rotateTriples(xyz,pose);rotateTriples(normals,pose)}
 const W=Math.min(1080,Math.max(820,Math.round(devicePixelRatio*(canvas.parentElement?.clientWidth||360))));
 if(canvas.width!==W)canvas.width=canvas.height=W;
 const p=wasm.draw(W,Math.cos(t),Math.sin(t));
 // The bundled raster.wasm lays out its depth plane after the fixed MAX²
 // pixels array. Check the clear sentinel before using that layout.
 const pixels=new Uint32Array(memory,p,W*W),offset=p+1080*1080*4;
 const depth=wasm.depthBuffer?.()??offset;
 const z=depth+W*W*4<=memory.byteLength&&new Float32Array(memory,depth,W*W);
 if(z&&z[0]===-3&&z[z.length-1]===-3){
  for(let i=0;i<pixels.length;i++)if(z[i]===-3)pixels[i]=0;
  if(ink)printSoftware(pixels,z,W,t,ink,pose);
 }
 canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(memory,p,W*W*4),W,W),0,0)
 }
}
const vs=`#version 300 es
precision highp float;
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in float material;
uniform vec2 rot;
uniform vec4 cap;
uniform mat3 tilt;
uniform mat3 lean;
out vec3 point;
out vec3 norm;
flat out int id;
void main(){
 mat3 m=mat3(rot.x,0.,-rot.y,0.,1.,0.,rot.y,0.,rot.x);
 vec3 v=pos;
 vec3 n=normal;
 if((material==2.||material==15.)&&pos.y<0.&&abs(pos.x-cap.x)<.1){
  vec3 pivot=vec3(cap.x,abs(cap.x)<.01?-.84:-.772,.379);
  v=pivot+tilt*(pos-pivot)-cap.y*vec3(0.,.008,.047);
  n=tilt*normal;
 }
 m=m*lean;
 vec3 p=m*v;
 gl_Position=vec4(p.x/1.5,(p.y-.23)/1.5,-p.z/2.,1.);
 point=pos;norm=m*n;id=int(material);
}`;
const fs=`#version 300 es
precision highp float;
precision highp int;
in vec3 point;
in vec3 norm;
flat in int id;
uniform sampler2D lcd;
uniform sampler2D printLayer;
uniform bool printed;
uniform highp sampler2DArray studio;
uniform sampler2D under;
uniform vec3 transmission;
uniform float width;
out vec4 result;
void main(){
 if(id==0){
 bool front=point.z>0.;
 vec2 d=max(abs(point.xy-vec2(0.,front?.024:-.314))-(front?vec2(.49,.42):vec2(.39,.41)),vec2(0.));
 if(dot(d,d)<(front?.0104:.0196))discard;
 }
 if(id==14&&point.z>.35&&abs(point.x)<.571&&abs(point.y-.024)<.496)discard;
 if(id==6){
 result=texture(lcd,vec2(.5+point.x/1.12,(112.+(.5-(point.y-.024)/.968)*736.)/1846.));return;
 }
 vec3 n=normalize(norm);if(n.z<0.)n=-n;
 vec4 light=texture(studio,vec3((n.xy*.5+.5)*(255./256.)+.5/256.,float(id)));
 vec3 c=light.rgb;
 if(id==7||id==8){
 vec2 q=point.xy;
 float r=length(max(abs(q-vec2(0.,.024))-vec2(.65,.585),vec2(0.)));
 float s=length(vec2(abs(q.x)-.779,q.y+.39));
 float shadow=(point.z>0.?.55/(1.+190.*r*r):0.)+.34/(1.+510.*s*s);
 c*=.99-shadow+.12*sin(q.x*4.+q.y*5.);
 }
 if(id==13){
 vec2 v=point.xy+vec2(0.,.32);
 float rad=length(v);
 float k=.94+.38*(v.y*v.y-v.x*v.x)/(.001+dot(v,v))+.035*sin(rad*525.)-.34*pow(min(1.,rad/.34),10.);
 c=c*k+vec3(.16,.17,.2);
 }
 if(id==0||id==1||id==14||id==16){
 vec2 uv=gl_FragCoord.xy/width;
 if(id==0)uv-=n.xy*.016*(1.-n.z);
 vec3 src=texture(under,uv).rgb;
 float f=id==0?clamp(.66+.36*n.z+.075*sin(n.z*27.)*(1.-n.z)+.07*point.y,0.,1.08):1.;
 c+=src*light.a*transmission*f;
 if(id==0)c+=vec3(.055,.096,.14)*max(0.,1.-13.*abs(point.y+.22*(gl_FragCoord.x/width-.5)-.754))*n.z;
 }
 // Registered in object coordinates beneath the polished surface. The
 // plate never touches the screen, key wells, chrome or battery cover.
 if(id==0&&printed){
  vec4 paint=texture(printLayer,.5+point.xy*vec2(1.,-1.)/2.4);
  float illumination=dot(min(c,vec3(1.)),vec3(.3333));
  float shine=max(0.,illumination-.69)*.675;
  c=mix(c,paint.rgb*(.70+.36*illumination)+shine,.89*paint.a);
 }
 result=vec4(c,1.);
}`;
function hardware(output,gl,{bytes,nv,nt},lut,img){
 const program=gl.createProgram();
 for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
 const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));
 gl.attachShader(program,shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const uniform=name=>gl.getUniformLocation(program,name);
 const rot=uniform('rot'),width=uniform('width');
 const ids=new Uint8Array(bytes,8+24*nv+12*nt,nv);
 const indices=new Uint32Array(bytes,8+24*nv,nt*3);
 const passes=[[],[],[]];
 for(let i=0;i<indices.length;i+=3){
  const id=ids[indices[i]],p=id===0?2:(id===1||id===14||id===16)?1:0;
  passes[p].push(indices[i],indices[i+1],indices[i+2]);
 }
 const elements=new Uint32Array(indices.length);
 let cursor=0;
 const ranges=passes.map(pass=>{
  const offset=cursor*elements.BYTES_PER_ELEMENT;
  elements.set(pass,cursor);
  cursor+=pass.length;
  return [pass.length,offset];
 });
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,bytes,gl.STATIC_DRAW);
 for(let i=0;i<3;i++){
 gl.enableVertexAttribArray(i);
 gl.vertexAttribPointer(i,i===2?1:3,i===2?gl.UNSIGNED_BYTE:gl.FLOAT,false,0,i===2?ids.byteOffset:8+i*12*nv);
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,elements,gl.STATIC_DRAW);
 function texture(target,unit){
 gl.activeTexture(gl.TEXTURE0+unit);let tex=gl.createTexture();gl.bindTexture(target,tex);
 gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 return tex;
 }
 gl.uniform1i(uniform('lcd'),0);gl.uniform1i(uniform('studio'),1);gl.uniform1i(uniform('under'),2);
 const printed=uniform('printed');
 gl.uniform1i(uniform('printLayer'),3);
 texture(gl.TEXTURE_2D,3);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 texture(gl.TEXTURE_2D,0);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 texture(gl.TEXTURE_2D_ARRAY,1);gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,256,256,18,0,gl.RGBA,gl.UNSIGNED_BYTE,lut);
 // Do not copy from the browser's multisampled drawing buffer. On some
 // mobile GPUs that left the underlying layer black at both transparent passes.
 // Keep the depth of every pass, alternating the color attachments so the
 // fragment shader only samples a completed, unattached source texture.
 const W=output.width;
 const depth=gl.createRenderbuffer();
 gl.bindRenderbuffer(gl.RENDERBUFFER,depth);
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,W);
 const layer=()=>{
 const tex=texture(gl.TEXTURE_2D,2);
 gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,W,W);
 const fb=gl.createFramebuffer();
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Incomplete material buffer');
 return {tex,fb};
 };
 const a=layer(),b=layer();
 gl.enable(gl.DEPTH_TEST);gl.clearColor(1,1,1,0);
 gl.uniform1f(width,W);gl.viewport(0,0,W,W);
 const draw=i=>gl.drawElements(gl.TRIANGLES,ranges[i][0],gl.UNSIGNED_INT,ranges[i][1]);
 function transfer(from,to){
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,from.fb);
 gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,to);
 gl.blitFramebuffer(0,0,W,W,0,0,W,W,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 }
 const lean=uniform('lean'),cap=uniform('cap'),tilt=uniform('tilt'),transmission=uniform('transmission'),materials=materialCache(false);
 let current='ice';
 gl.uniform3fv(transmission,shellColors.ice.trans);
 function render(t,key=-1,color='ice',pose){
 if(current!==color){
  const layer=plate(color);
  gl.uniform1i(printed,layer?1:0);
  if(layer){
   gl.activeTexture(gl.TEXTURE3);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,layer);
  }
  gl.activeTexture(gl.TEXTURE1);
  materials(color,(id,pixels)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,id,256,256,1,gl.RGBA,gl.UNSIGNED_BYTE,pixels));
  gl.activeTexture(gl.TEXTURE2);
  gl.uniform3fv(transmission,shellColors[color].trans);
  current=color;
 }
 const [index,depth,x,y]=Array.isArray(key)?key:[-1,0,0,0];
 gl.uniformMatrix3fv(lean,false,pose||neutral);
 gl.uniformMatrix3fv(tilt,false,capTilt(depth,x,y));
 gl.uniform4f(cap,(index-1)*.299,depth,x,y);
 gl.uniform2f(rot,Math.cos(t),Math.sin(t));
 gl.bindFramebuffer(gl.FRAMEBUFFER,a.fb);
 gl.bindTexture(gl.TEXTURE_2D,b.tex);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 draw(0);
 transfer(a,b.fb);
 gl.bindTexture(gl.TEXTURE_2D,a.tex);
 draw(1);
 transfer(b,a.fb);
 gl.bindTexture(gl.TEXTURE_2D,b.tex);
 draw(2);
 transfer(a,null);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 }
 // Probe a clear patch of the front shell once. A failed resolve can yield
 // apparently valid pixels with specular highlights but no transmitted light.
 render(0);
 const sample=new Uint8Array(4*32);
 gl.readPixels(Math.floor(W*.79),Math.floor(W*.425),1,32,gl.RGBA,gl.UNSIGNED_BYTE,sample);
 let bright=0;
 for(let i=0;i<sample.length;i+=4)if(sample[i+1]>108&&sample[i+2]>140)bright++;
 if(gl.getError()!==gl.NO_ERROR||bright<16)throw Error('Missing transmission in material preview');
 return (canvas,t,key,color,pose)=>{
 if(gl.isContextLost())throw Error('context lost');
 render(t,key,color,pose);
 if(canvas.width!==W)canvas.width=canvas.height=W;
 const ctx=canvas.getContext('2d');
 ctx.clearRect(0,0,W,W);
 ctx.drawImage(output,0,0);
 }
}
export async function live(img){
 const output=document.createElement('canvas');output.width=output.height=Math.min(1280,Math.max(1000,Math.round(460*devicePixelRatio)));
 const task=mesh(),soft=fetch('raster.wasm').then(r=>r.arrayBuffer()).then(b=>WebAssembly.compile(b)).catch(()=>null);
 const gl=output.getContext('webgl2',{alpha:true,premultipliedAlpha:false,depth:false,antialias:false});
 const lut=studio(),data=await task;let run,backup;
 if(gl)try{run=hardware(output,gl,data,lut,img)}catch(e){console.warn(e)}
 const wasm=await soft;
 const cpu=()=>{
 if(!wasm)throw Error('Software renderer unavailable');
 return backup??=software(new WebAssembly.Instance(wasm).exports,data,lut,img)
 };
 if(!run)run=cpu();
 // Preserve the positional API used by the home screen. Pressing or turning a
 // device must not change its mesh, buffer size or surface reflections.
 return deviceRenderer=(canvas,t,_moving,key,color)=>{
 const pose=pressPose(key);
 try{run(canvas,t,key,color,pose)}
 catch(e){console.warn(e);run=cpu();run(canvas,t,key,color,pose)}
 registerFace(canvas,pose);
 };
}
