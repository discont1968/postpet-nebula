import {createHash} from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
export function renderer(test=false){
let s=fs.readFileSync('room.js','utf8');
function swap(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,()=>b)}
const part=s.slice(s.indexOf(' const tile=group(decor);'),s.indexOf(' function jewel('));
swap(part,` const tile=group(decor),edges=[],panels=[];
 const base=box(tile,0,-.16,0,6.07,.3,6.07,0xf982c5,.075,.8);
 for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  const m=box(tile,(i-3.5)*.75,-.036,(j-3.5)*.75,.748,.073,.748,(i+j)%2?0xff96c6:0xffaed9,.022,.36);
  if(i>=8||j>=8)panels.push([m,i,j]);
 }
 for(const side of [-1,1])for(const horizontal of [true,false]){
  const axis=horizontal?'x':'z',normal=horizontal?'z':'x';
  for(const y of [-.258,-.042]){
   const m=box(tile,0,y,0,.014,.019,.014,0xffe8fe);
   edges.push([m,axis,normal,side,0]);
  }
  for(let j=1;j<12;j++){
   const m=box(tile,0,-.15,0,.012,.22,.012,0xffd9ff);
   m.position[axis]=(j-4)*.75;edges.push([m,axis,normal,side,j]);
  }
 }
 function expose(progress){
   const extra=progress*3,n=8+4*progress;
   base.scale.x=base.scale.z=1+extra/6.07;
   base.position.x=base.position.z=extra*.5;
   for(const [m,i,j] of panels){
    const u=Math.min(1,n-i),v=Math.min(1,n-j);
    m.visible=u>.001&&v>.001;
    if(!m.visible)continue;
    m.position.x=(i-4+u/2)*.75;m.position.z=(j-4+v/2)*.75;
    m.scale.x=u;m.scale.z=v;
   }
   for(const [m,a,o,d,j] of edges){
    m.position[o]=d*(j?3.032:3.028)+(d>0?extra:0);
    if(j)m.visible=j<n-.02;
    else {m.position[a]=extra/2;m.scale[a]=5.97+extra}
   }
 }
`);
swap('  span=9.25;',`  const reveal=options.reveal??0;
  expose(reveal);span=9.25+(13.875/1.04-9.25)*reveal;`);
swap('  view.elements[13]=-.89;',`  view.elements[13]=-.89;
  const mid=1.5*reveal,e=view.elements;
  e[12]-=(e[0]+e[8])*mid;e[13]-=(e[1]+e[9])*mid;`);
swap("const key=W+'/'+angle+'/'+lightKey;","const key=W+'/'+angle+'/'+lightKey+'/'+reveal;");

swap('  draw(actors);',`  if(options.demo){
   pets[1].root.visible=pets[3].root.visible=false;
   const bear=pets[2].root;
   bear.scale.setScalar(1.126);
   bear.position.set(-1.80,.65,-.75);
  }else pets[2].root.scale.setScalar(.785);
  draw(actors);`);
// Retain the contact shadows on a matte apron while the 8x8 grid opens.
// The aperture never masks a body. Only the physical LCD clips the actors.
swap(' const base=box(tile,',` const apron=box(tile,1.5,-.076,1.5,8.995,.004,8.995,0xffd2ee,0,.08);
 const base=box(tile,`);
swap('  expose(reveal);',`  apron.visible=!!options.group&&reveal<1;
  expose(reveal);`);
swap('tick(t,speaking,az){','tick(t,speaking,az,studio,angle,tap,options){');
swap('   const cycle=t%42;', '   const route=options.group?.[kind],cycle=route?0:t%42;');
swap('   for(let i=0;i<doze.length;i++){',`   if(route){
    root.position.set(route.x,0,route.z);root.rotation.y=route.yaw;
    torso.position.y+=.032*Math.abs(sin(route.stride));
    for(let i=0;i<2;i++){
     const side=i*2-1;
     feet[i].position.set(.235*side,.112+.121*Math.max(0,side*cos(route.stride)),.093+.164*side*sin(route.stride));
     arms[i].rotation.x=.47*side*sin(route.stride)
    }
   }
   for(let i=0;i<doze.length;i++){`);
swap('  if(options.demo){',`  if(options.group) {
   for(let i=1;i<4;i++)pets[i].root.scale.setScalar(1.126);
  }else if(options.demo){`);
swap('  }else pets[2].root.scale.setScalar(.785);',`  }else {
   pets[1].root.scale.setScalar(.743);pets[2].root.scale.setScalar(.785);pets[3].root.scale.setScalar(.81);
  }`);
if(test){
 swap('  draw(actors);',`  draw(actors);
  if(options.measure){
   const v=new Vector3();
   const bounds=[pets[0],pets[2]].map((p,n)=>{
    let post=Infinity;const limit=[Infinity,Infinity,-Infinity,-Infinity];
    const actor=n?p.root:p.scene;
    actor.traverseVisible(m=>{
     if(!m.form||m.form.mode===3)return;
     for(let j=m.form.v*6;j<(m.form.v+m.form.n)*6;j+=6){
      v.fromArray(geometry,j).applyMatrix4(m.matrixWorld);
      if(v.y<1.04)post=Math.min(post,Math.hypot(v.x-2.44,v.z-2.44));limit[0]=Math.min(limit[0],v.x);limit[1]=Math.min(limit[1],v.z);
      limit[2]=Math.max(limit[2],v.x);limit[3]=Math.max(limit[3],v.z)
     }
    });
    return {post,limit,xyz:actor.position.toArray(),yaw:actor.rotation.y}
   });
   options.measure(bounds)
  }`);

}
return s
}
export async function buildExpand(build,out){
 const {outputFiles}=await build({entryPoints:['letters-src/room-expand/main.js'],bundle:true,minify:true,charset:'utf8',format:'esm',write:false,loader:{'.css':'text'},plugins:[{name:'room-expand',setup(b){
  b.onLoad({filter:/[/\\]room\.js$/},x=>x.path===path.resolve('room.js')?{contents:renderer()}:undefined)
 }}]});
 const code=outputFiles[0].contents,version=createHash('sha256').update(code).digest('hex').slice(0,12);
 fs.writeFileSync(out+'room-expand.js',code);
 return source=>{
 let s=source;
 const put=(a,b)=>{if(s.split(a).length!==2)throw Error('Review H08r '+a);s=s.replace(a,()=>b)};
 put('makeRoom(scene).then',`const floorMode=!compare&&new URLSearchParams(location.search).get('roomExpand');
 const expandRequest=floorMode==='1'||floorMode==='2';
 let expansion=null;
 const loadRoom=async()=>{
  if(!expandRequest)return makeRoom(scene);
  const mod=await import(new URL('./room-expand.js?m=${version}',import.meta.url).href);
  const render=await mod.makeRoom(scene);
  expansion=floorMode==='2'?mod.mountWalk(stage.parentElement,reduced):mod.mount(stage.parentElement,reduced,()=>{needsFrame=true;schedule()},()=>hand?.active?hand.exit(()=>go(true)):go(!open));
  return render
 };
 loadRoom().then`);
 put('const detailView=detail.open;',`const detailView=detail.open;
 expansion?.sync(!!(studio||hand?.visitor||ridingNow()||detailView&&!hand?.active),open,!!transition);`);
 put('  const motion=life.sample',`  if(expansion&&!hand?.visitor){
    voice.hidden=true;
    points=expansion.draw(world,now,wide,z,resolution,hand?.active);
    needsFrame=false;paintTime=now;return
  }
  const motion=life.sample`);
 put('if(transition||open===to)return;',`if(transition&&expansion&&open!==to){
   const now=performance.now(),progress=clamp((now-transition.t)/(open?1090:930));
   open=to;
   transition.t=now-(1-progress)*(open?1090:930);
   history.replaceState(null,'',to?'#room':'#device');needsFrame=true;mark();return
 }
 if(transition||open===to)return;`);
 put('open=to;speed=0;', 'open=to;if(expansion)needsFrame=true;speed=0;');
 put('if(open){showWorld(now,true);return}', 'if(open){showWorld(now,true);if(expansion&&!reduced)schedule();return}');
 return s
 }
}
