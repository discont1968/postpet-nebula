// Postchi L04. The host maps the current member's preferences into a read-only port.
import {clips} from './clips.js';
const file=new URL('../v50/letters-src/sound/l02.wav',import.meta.url);
const names=['select','enter','back'];
const control=['tab','menu','on','off','paper','voice','boot'];
const gestures=['pointerdown','pointerup','click','keydown','keyup'];
let active=false;
export function connectEffects({read,subscribe}){
 if(active||typeof read!=='function'||typeof subscribe!=='function')throw TypeError('Check Postchi effects binding');
 let dead=false,ctx,master,pcm,loading,controller,contact,last=-1,at=-Infinity,voiceAt=-Infinity,generation=0;
 const used=new WeakSet(),buffers=new Map(),sources=new Set(),listeners=new AbortController();
 function volume(){
  if(dead||document.hidden)return 0;
  try{
   const s=read();
   return s?.enabled===true&&s.muted===false&&Number.isInteger(s.volume)&&s.volume>0&&s.volume<=100?s.volume/100:0;
  }catch{return 0}
 }
 function stop(){
  generation++;contact=null;
  for(const s of sources)try{s.stop();s.disconnect()}catch{}
  sources.clear();
 }
 function refresh(){
  stop();
  const v=volume();
  if(!v){controller?.abort();controller=loading=null}
  if(master)try{master.gain.value=v}catch{}
 }
 function load(){
  if(pcm)return Promise.resolve();
  if(loading)return loading;
  const ac=controller=new AbortController();
  loading=fetch(file,{signal:ac.signal,credentials:'same-origin',mode:'same-origin',redirect:'error'})
   .then(r=>r.ok?r.arrayBuffer():null).then(b=>{
    if(!b||ac.signal.aborted||!volume()||b.byteLength!==44+2*(clips.tab[0]+clips.tab[1]))return;
    const v=new DataView(b);
    if(v.getUint32(0)===0x52494646&&v.getUint32(8)===0x57415645&&v.getUint32(36)===0x64617461&&
       v.getUint32(24,true)===48000&&v.getUint16(20,true)===1&&v.getUint16(22,true)===1&&v.getUint16(34,true)===16)
     pcm=new DataView(b,44);
   }).catch(()=>{}).finally(()=>{if(controller===ac)controller=loading=null});
  return loading;
 }
 function unlock(){
  if(!ctx||ctx.state==='closed'){
   const Audio=window.AudioContext||window.webkitAudioContext;
   ctx=new Audio();master=ctx.createGain();master.connect(ctx.destination);
   ctx.onstatechange=()=>{if(ctx.state==='interrupted'||ctx.state==='closed')stop()};
  }
  master.gain.value=volume();
  return ctx.state==='running'?Promise.resolve():Promise.resolve(ctx.resume()).catch(()=>{});
 }
 function start(label,scale,time){
  if(!volume()||!pcm||ctx.state!=='running')return;
  if(!buffers.has(label)){
   const [offset,n]=clips[label],buf=ctx.createBuffer(1,n,48000),out=buf.getChannelData(0);
   for(let i=0;i<n;i++)out[i]=pcm.getInt16((offset+i)*2,true)/32768;
   buffers.set(label,buf);
  }
  const s=ctx.createBufferSource(),level=ctx.createGain();
  s.buffer=buffers.get(label);level.gain.value=scale;s.connect(level);level.connect(master);
  s.onended=()=>{sources.delete(s);s.disconnect();level.disconnect()};
  s.start(time);sources.add(s);
 }
 function trusted(e){
  if(!(e instanceof Event)||!e.isTrusted||used.has(e)||!gestures.includes(e.type)||e.repeat||(e.type.startsWith('pointer')&&e.isPrimary===false)||
     e.metaKey||e.ctrlKey||e.altKey||e.button>0||!volume())return false;
  if(!e.eventPhase&&performance.now()-e.timeStamp>160)return false;
  used.add(e);return true;
 }
 function dispatch(label,scale,pair,up=false){
  const gen=generation,t=performance.now();
  try{
   // Keep resume in the user's gesture. Do not retain a delayed queue.
   const ready=unlock();
   const run=()=>{
    if(gen!==generation||performance.now()-t>160||!volume()||!pcm||ctx.state!=='running')return;
    master.gain.value=volume();
    let when=ctx.currentTime;
    if(pair){
     if(up){
      if(pair.down==null)return;
      when=Math.max(when,pair.down+(matchMedia('(prefers-reduced-motion: reduce)').matches ? .027:.096));
     }else pair.down=when;
    }
    start(label,scale,when);
   };
   if(pcm&&ctx.state==='running')run();
   else Promise.all([ready,load()]).then(run).catch(()=>{});
  }catch{stop()}
 }
 function cue(e,name){
  if(!control.includes(name)||!trusted(e))return;
  const now=performance.now();
  if(name==='voice'){if(now-voiceAt<2200)return;voiceAt=now}
  stop();dispatch(name,name==='voice' ? .76:1);
 }
 function down(e,i,x=0,y=0){
  if(!Number.isInteger(i)||i<0||i>2||!trusted(e))return;
  stop();const now=performance.now();
  const pair=contact={i,key:names[i]+(Math.hypot(x,y)>.6?'_edge':''),scale:last===i&&now-at<240 ? .63:1};
  last=i;at=now;
  dispatch(pair.key+'_down',pair.scale,pair);
 }
 function up(e,i){
  const pair=contact;
  if(!pair||i!==pair.i||!trusted(e))return;
  contact=null;dispatch(pair.key+'_up',pair.scale,pair,true);
 }
 function background(){
  stop();controller?.abort();controller=loading=null;
  try{ctx?.suspend()?.catch(()=>{})}catch{}
 }
 const unsubscribe=subscribe(refresh);
 if(typeof unsubscribe!=='function')throw TypeError('Missing member settings disposer');
 active=true;
 const on=(el,k,f)=>el.addEventListener(k,f,{signal:listeners.signal});
 on(document,'visibilitychange',()=>{if(document.hidden)background()});
 on(window,'pagehide',background);on(window,'blur',background);
 return {cue,down,up,cancel:stop,destroy(){
  if(dead)return;
  dead=true;active=false;listeners.abort();stop();controller?.abort();buffers.clear();pcm=null;
  try{if(ctx){ctx.onstatechange=null;ctx.close()?.catch(()=>{})}}catch{}
  unsubscribe();
 }};
}

