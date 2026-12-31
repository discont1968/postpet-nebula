// L02. Effects are optional observers: no render loop, app state or user data.
import {installUI} from './ui.js';
import {createRoomAudio} from './room-audio.js';
import url from './l02.wav';
import clips from './clips.json';

const storageKey='postchi.preview.effects.v1';
const keys=['select','enter','back'];
let enabled=true, volume=35;
function restore(){
  try{
    const v=JSON.parse(localStorage.getItem(storageKey));
    if(typeof v?.enabled==='boolean')enabled=v.enabled;
    if(Number.isInteger(v?.volume)&&v.volume>=0&&v.volume<=100)volume=v.volume;
  }catch{} // private browsing
}
restore();
let ctx,master,pcm,loading,ready,epoch=0,booted=false,press=null,wall=null;
let lastKey=-1,lastAt=-Infinity,lastVoice=-Infinity;
const buffers=new Map(),voices=new Set();
const supported=()=>window.AudioContext||window.webkitAudioContext;
const audible=()=>enabled&&volume>0&&!document.hidden;
const life=createRoomAudio(()=>({ctx,master,audible:audible()}));
// Only a verified receiver can call this; there is no DOM receipt listener.
export const receivedSound=event=>life.received(event);
function preload(){
  if(loading||pcm||!enabled||!supported())return;
  life.warm();
  // Generated mono PCM16 with a 44-byte WAV header. Never resample the cuts.
  loading=fetch(new URL(url,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(bytes=>{
    if(!bytes||bytes.byteLength!==44+2*(clips.tab[0]+clips.tab[1]))return;
    const h=new DataView(bytes);
    if(h.getUint32(0)!==0x52494646||h.getUint32(8)!==0x57415645||
       h.getUint32(36)!==0x64617461||h.getUint32(24,true)!==48000||
       h.getUint16(20,true)!==1||h.getUint16(22,true)!==1||h.getUint16(34,true)!==16)return;
    pcm=new DataView(bytes,44);
  }).catch(()=>{});
}
function clip(name){
  if(name==='voice'||name==='sleep'){
    const answer=life.answer(name);
    if(answer)return answer;
    name='voice'; // Unchanged v57 fallback if L05 could not be loaded.
  }
  if(!buffers.has(name)){
    const [at,n]=clips[name],b=ctx.createBuffer(1,n,48000),a=b.getChannelData(0);
    for(let i=0;i<n;i++)a[i]=pcm.getInt16((at+i)*2,true)/32768;
    buffers.set(name,b);
  }
  return buffers.get(name);
}
function unlock(){
  if(!audible()||!supported())return;
  try{
    if(!ctx||ctx.state==='closed'){
      const Audio=supported();
      ctx=new Audio();
      master=ctx.createGain();master.gain.value=volume/100;master.connect(ctx.destination);
      ctx.onstatechange=()=>{if(ctx.state!=='running')silence()};
    }
    // Called synchronously in the gesture, including touchend/click fallback.
    if(ctx.state!=='running')ready=ctx.resume()?.catch(()=>{});
  }catch{}
}
function stopVoices(hard=false){
  for(const v of voices){
    try{
      const t=ctx.currentTime;
      if(!hard)v.g.gain.setTargetAtTime(0,t,.002);
      v.s.stop(hard?0:t+.011);
    }catch{}
  }
  voices.clear();
}
function silence(){
  life.stop();epoch++;wall=null;press=null;stopVoices(true);
}
function play(name,scale=1,delay=0,follow=false){
  if(!audible()||!ctx||!master)return false;
  if(!follow)epoch++;
  if(!pcm||ctx.state!=='running'){
    // Only the latest gesture may finish unlocking. Never replay a backlog.
    const id=epoch,at=performance.now();
    Promise.all([loading,ready]).then(()=>{
      if(id===epoch&&audible()&&pcm&&ctx.state==='running'&&performance.now()-at<160)
        start(name,scale,delay,follow);
    }).catch(()=>{});
    return true;
  }
  return start(name,scale,delay,follow);
}
function start(name,scale,delay,follow){
  try{
    const b=clip(name);
    if(!follow)stopVoices();
    const s=ctx.createBufferSource(),g=ctx.createGain(),v={s,g};
    s.buffer=b;g.gain.value=scale;s.connect(g);g.connect(master);
    s.onended=()=>{voices.delete(v);s.disconnect();g.disconnect()};
    s.start(ctx.currentTime+delay);voices.add(v);
    return true;
  }catch{return false}
}
// Only user actions with a real matching UI event call these methods.
// Mail receipt, dispatch, background activity and AI are intentionally unbound.
let tick;
export const effects={
  ui(e,name="tab"){if(e.isTrusted)tick?.(name)},
  get enabled(){return enabled},
  get volume(){return volume},
  configure(on,value){
    enabled=on;volume=Math.max(0,Math.min(100,Math.round(value)||0));
    try{localStorage.setItem(storageKey,JSON.stringify({enabled,volume}))}catch{}
    if(!audible())silence();
    try{
      if(master)master.gain.setTargetAtTime(enabled?volume/100:0,ctx.currentTime,.005);
      if(enabled){preload();unlock()}
    }catch{}
  },
  begin(index,x,y){
    if(!audible())return;
    unlock();
    const now=performance.now(),scale=index===lastKey&&now-lastAt<240 ? .63 : 1;
    lastAt=now;lastKey=index;
    const key=keys[index]+(Math.hypot(x,y)>.60?'_edge':'');
    const started=play(key+'_down',scale);
    press={key,scale,started,time:ctx?.currentTime||0};
  },
  end(accept,reduced){
    const p=press;press=null;
    if(!accept||!p)return;
    unlock();
    // A very short tap still travels to the physical end stop. A held key
    // returns on release. Keep its original contact even if the finger moved.
    const elapsed=(ctx?.currentTime||0)-p.time;
    const wait=p.started?Math.max(0,(reduced ? .027 : .096)-elapsed):0;
    play(p.key+'_up',p.scale,wait,p.started&&elapsed<.067);
  },
  cancel(){press=null},
  menu(){play('menu')},
  toggle(on){play(on?'on':'off')},
  paper(){play('paper')},
  hello(sleep=false){
    const now=performance.now();
    if(now-lastVoice>=2200&&play(sleep?'sleep':'voice',.76,.205,true))lastVoice=now;
  }
};
export function installEffects(){
  try{preload()}catch{}
  const gesture=e=>{if(e.isTrusted&&!e.repeat&&(e.type!=='pointerup'||e.isPrimary))unlock()};
  for(const type of ['pointerup','touchend','keydown','click']){
    document.addEventListener(type,gesture,{capture:true,passive:true});
  }
  tick=installUI(play);
  life.install();
  window.addEventListener('storage',e=>{
    if(e.key!==storageKey)return;
    restore();
    if(!audible())silence();
    if(master)master.gain.setTargetAtTime(enabled?volume/100:0,ctx.currentTime,.005);
  });
  const arm=new WeakSet(),portrait=new WeakMap(),switches=document.querySelectorAll('header .switch a');
  const handOpen=()=>document.querySelector('dialog.device.playing[open]');
  // Observe the accepted action after the existing handlers. Internal .click()
  // from ENTER and URL-driven openings do not create a second sound.
  for(const type of ['click','pointerup']){
    document.addEventListener(type,e=>{
      if(!e.isTrusted||!audible()||!e.target.closest)return;
      const a=e.target.closest('header .switch a');
      if(a&&type==='click'){
        wall=a.getAttribute('aria-current')==='true'?null:{a,at:performance.now()};
      }else if(e.target.closest('#family nav button[aria-pressed="false"]')&&type==='click'){
        arm.add(e);
      }else if(type==='click'&&e.target.closest('.inspect')&&document.querySelector('.stage.open')){
        portrait.set(e,location.hash);
      }else if(e.target.closest('.inspect,.stage')&&!handOpen()){
        arm.add(e);
      }
    },true);
    document.addEventListener(type,e=>{
      if(portrait.has(e)&&portrait.get(e)!==location.hash)tick(location.hash==='#cat'?'on':'off');
      if(!arm.has(e))return;
      const tab=e.target.closest('#family nav button');
      if(tab){if(tab.getAttribute('aria-pressed')==='true')play('tab');return}
      if(handOpen()){if(booted)tick('on');else booted=play('boot')}
    });
  }
  // A wall switch pressed during inspection first waits for the return pose.
  const observer=new MutationObserver(()=>{
    if(!wall||wall.a.getAttribute('aria-current')!=='true')return;
    if(performance.now()-wall.at<1800){
      const room=wall.a.hash==='#room';
      effects.toggle(room);
      if(room)life.enter();
    }
    wall=null;
  });
  switches.forEach(a=>observer.observe(a,{attributes:true,attributeFilter:['aria-current']}));
  function background(){
    silence();
    try{ctx?.suspend()?.catch(()=>{})}catch{}
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)background()});
  window.addEventListener('pagehide',background);
  window.addEventListener('blur',silence);
}
