import {studio} from './light.js';
async function mesh(){
 const response=await fetch('mesh.gzdata');
 if(!response.ok)throw Error('mesh');
 const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const [nv,nt]=new Uint32Array(bytes,0,2);
 if(nv!==192532||nt!==263840||bytes.byteLength!==8+nv*25+nt*12)throw Error('geometry');
 return {bytes,nv,nt};
}
function software(wasm,model,lut,img){
 const memory=wasm.memory.buffer;
 new Uint8Array(memory,wasm.geo(),model.bytes.byteLength).set(new Uint8Array(model.bytes));
 new Uint8Array(memory,wasm.atlas(),lut.length).set(lut);
 const screen=document.createElement('canvas');screen.width=852;screen.height=736;
 const c=screen.getContext('2d');c.drawImage(img,0,-112);
 new Uint8Array(memory,wasm.screen(),852*736*4).set(c.getImageData(0,0,852,736).data);
 wasm.init();
 return (canvas,t,moving)=>{
 const W=moving?384:Math.min(1080,Math.max(820,Math.round(devicePixelRatio*canvas.parentElement.clientWidth)));
 if(canvas.width!==W)canvas.width=canvas.height=W;
 const p=wasm.draw(W,Math.cos(t),Math.sin(t));
 canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(memory,p,W*W*4),W,W),0,0)
 }
}
const vs=`#version 300 es
precision highp float;
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in float material;
uniform vec2 rot;
out vec3 point;
out vec3 norm;
flat out int id;
void main(){
 mat3 m=mat3(rot.x,0.,-rot.y,0.,1.,0.,rot.y,0.,rot.x);
 vec3 p=m*pos;
 gl_Position=vec4(p.x/1.5,(p.y-.23)/1.5,-p.z/2.,1.);
 point=pos;norm=m*normal;id=int(material);
}`;
const fs=`#version 300 es
precision highp float;
precision highp int;
in vec3 point;
in vec3 norm;
flat in int id;
uniform sampler2D lcd;
uniform highp sampler2DArray studio;
uniform sampler2D under;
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
 c+=src*light.a*vec3(.81,.957,1.)*f;
 if(id==0)c+=vec3(.055,.096,.14)*max(0.,1.-13.*abs(point.y+.22*(gl_FragCoord.x/width-.5)-.754))*n.z;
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
 let id=ids[indices[i]],p=id===0?2:[1,14,16].includes(id)?1:0;
 passes[p].push(indices[i],indices[i+1],indices[i+2])
 }
 const counts=passes.map(p=>p.length);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,bytes,gl.STATIC_DRAW);
 for(let i=0;i<3;i++){
 gl.enableVertexAttribArray(i);
 gl.vertexAttribPointer(i,i===2?1:3,i===2?gl.UNSIGNED_BYTE:gl.FLOAT,false,0,i===2?ids.byteOffset:8+i*12*nv);
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(passes.flat()),gl.STATIC_DRAW);
 function texture(target,unit){
 gl.activeTexture(gl.TEXTURE0+unit);let tex=gl.createTexture();gl.bindTexture(target,tex);
 gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 return tex;
 }
 gl.uniform1i(uniform('lcd'),0);gl.uniform1i(uniform('studio'),1);gl.uniform1i(uniform('under'),2);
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
 gl.enable(gl.DEPTH_TEST);gl.clearColor(1,1,1,1);
 gl.uniform1f(width,W);gl.viewport(0,0,W,W);
 function transfer(from,to){
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,from.fb);
 gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,to);
 gl.blitFramebuffer(0,0,W,W,0,0,W,W,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 }
 function render(t){
 gl.uniform2f(rot,Math.cos(t),Math.sin(t));
 gl.bindFramebuffer(gl.FRAMEBUFFER,a.fb);
 gl.bindTexture(gl.TEXTURE_2D,b.tex);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.drawElements(gl.TRIANGLES,counts[0],gl.UNSIGNED_INT,0);
 transfer(a,b.fb);
 gl.bindTexture(gl.TEXTURE_2D,a.tex);
 gl.drawElements(gl.TRIANGLES,counts[1],gl.UNSIGNED_INT,counts[0]*4);
 transfer(b,a.fb);
 gl.bindTexture(gl.TEXTURE_2D,b.tex);
 gl.drawElements(gl.TRIANGLES,counts[2],gl.UNSIGNED_INT,(counts[0]+counts[1])*4);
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
 return (canvas,t)=>{
 if(gl.isContextLost())throw Error('context lost');
 render(t);
 if(canvas.width!==W)canvas.width=canvas.height=W;
 canvas.getContext('2d').drawImage(output,0,0);
 }
}
export async function live(img){
 const output=document.createElement('canvas');output.width=output.height=Math.min(1280,Math.max(1000,Math.round(460*devicePixelRatio)));
 const task=mesh(),soft=fetch('raster.wasm').then(r=>r.arrayBuffer()).then(b=>WebAssembly.compile(b)).catch(()=>null);
 const gl=output.getContext('webgl2',{alpha:false,depth:false,antialias:false});
 const lut=studio(),data=await task;let run,backup;
 if(gl)try{run=hardware(output,gl,data,lut,img)}catch(e){console.warn(e)}
 const wasm=await soft;
 const cpu=()=>{
 if(!wasm)throw Error('Software renderer unavailable');
 return backup??=software(new WebAssembly.Instance(wasm).exports,data,lut,img)
 };
 if(!run)run=cpu();
 return (canvas,t,moving)=>{
 try{run(canvas,t,moving)}
 catch(e){console.warn(e);run=cpu();run(canvas,t,moving)}
 };
}
