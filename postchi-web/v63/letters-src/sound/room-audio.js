// L06. Original L05 mono PCM. No separate AudioContext, storage writes or rAF.
import joy from './l05/B_joy.wav';
import sleep from './l05/B_sleep.wav';
import dawn from './l05/dawn.wav';
import dusk from './l05/dusk.wav';
import mail from './l05/mail1.wav';
import take from './l05/take.wav';

const urls={joy,sleep,dawn,dusk,mail,take};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const jp=()=>new Date(Date.now()+9*3600000);
const day=()=>{const h=jp().getUTCHours();return h>=5&&h<19};
function alertAllowed(){
  try{
    const s=JSON.parse(localStorage.getItem('postpet.preview.panel.v1'))||{};
    if(s.letterAlert===false)return false;
    if(!s.quiet)return true;
    const from=s.from??'22:00',to=s.to??'07:00',now=jp().toISOString().slice(11,16);
    if(![from,to].every(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t))||from===to)return false;
    return from<to?now<from||now>=to:now>=to&&now<from;
  }catch{return false}
}

export function createRoomAudio(bus){
  const assets=new Map(),active=new Set(),seen=new Set();
  let stage,view=false,timer,session,visual,serial=0,lastBell=-Infinity;
  function load(key){
    if(assets.has(key))return assets.get(key).pending;
    const a={};
    assets.set(key,a);
    a.pending=fetch(new URL(urls[key],import.meta.url)).then(async r=>{
      if(!r.ok)throw Error();
      const bytes=await r.arrayBuffer(),h=new DataView(bytes);
      if(h.getUint32(0)!==0x52494646||h.getUint32(8)!==0x57415645||
         h.getUint32(36)!==0x64617461||h.getUint32(24,true)!==48000||
         h.getUint16(20,true)!==1||h.getUint16(22,true)!==1||
         h.getUint16(34,true)!==16||h.getUint32(40,true)!==bytes.byteLength-44)throw Error();
      a.pcm=new DataView(bytes,44);
    }).catch(()=>assets.delete(key));
    return a.pending;
  }
  function clip(key){
    const a=assets.get(key),{ctx}=bus();
    if(!a||!ctx)return;
    if(a.buffer)return a.buffer;
    if(!a.pcm)return;
    const b=ctx.createBuffer(1,a.pcm.byteLength/2,48000),f=b.getChannelData(0);
    for(let i=0;i<f.length;i++)f[i]=a.pcm.getInt16(i*2,true)/32768;
    a.pcm=null;
    return a.buffer=b;
  }
  function ready(){
    const {ctx,audible}=bus();
    return audible&&ctx?.state==='running'&&document.hasFocus()&&!document.querySelector('.device.guest');
  }
  function run(key,loop=false){
    try{
      const {ctx,master}=bus(),b=clip(key);
      if(!b||!ready())return;
      const s=ctx.createBufferSource(),g=ctx.createGain(),item={s,g,loop};
      s.buffer=b;s.loop=loop;s.connect(g);g.connect(master);
      if(loop){
        g.gain.setValueAtTime(0,ctx.currentTime);
        g.gain.linearRampToValueAtTime(1,ctx.currentTime+.82);
      }
      s.onended=()=>{active.delete(item);s.disconnect();g.disconnect()};
      s.start(ctx.currentTime);active.add(item);
      return item;
    }catch{}
  }
  function end(item,fade=0){
    if(!item)return;
    try{
      const {g,s}=item,t=s.context.currentTime;
      if(fade){
        const v=g.gain.value;
        g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(v,t);
        g.gain.linearRampToValueAtTime(0,t+fade);
      }
      s.stop(fade?t+fade:0);
      if(!fade){s.disconnect();g.disconnect();active.delete(item)}
    }catch{}
  }
  function stop(hard=true){
    serial++;session=visual=null;clearTimeout(timer);
    for(const a of active)if(hard||!a.ending){
      a.ending=true;end(a,hard?0:(a.loop ? .08 : .01));
    }
    for(const k of ['dawn','dusk'])if(assets.get(k)?.buffer)assets.delete(k);
  }
  const inRoom=()=>stage?.matches('.stage.open:not(.studio)')&&location.hash==='#room';
  function enter(){
    stop(false);
    if(reduced.matches||navigator.connection?.saveData||!bus().audible)return;
    session={};
    settle();
  }
  function settle(){
    if(!session||session.armed||!inRoom()||!view)return;
    const id=session;
    id.armed=true;
    async function change(){
      if(id!==session||!ready()||!inRoom()||!view||reduced.matches)return;
      const key=day()?'dawn':'dusk';
      if(id.key!==key){
        await load(key);
        if(id!==session||!ready()||!inRoom()||!view||reduced.matches)return;
        const next=run(key,true);
        end(id.item,.82);
        if(id.key)assets.delete(id.key);
        if(!next)return;
        id.item=next;id.key=key;
      }
      const d=jp(),h=d.getUTCHours();
      d.setUTCHours(h<5?5:h<19?19:29,0,0,0);
      timer=setTimeout(change,Math.max(1000,d-jp()+50));
    }
    timer=setTimeout(change,2000);
  }
  // Only the explicit F08r sample has this contract. It is never new mail.
  function onVisual(e){
    const p=e.target,d=e.detail;
    if(!p.matches?.('.hand-lcd')||!d)return;
    const trial=new URL(location.href).searchParams.get('delivery');
    if(!['paper','lake','late'].includes(trial))return;
    const id=trial==='paper'?'paper':'lake';
    if(d.deliveryId!=='demo/'+(id==='paper'?0:1)+'/'+id||d.memoryId!==id||
       d.mediaId!==id+'/body'||d.revision!==1)return;
    if(['skip','cancel','completed','pedestal','feed'].includes(d.phase)){stop(false);return}
    if(!ready()||reduced.matches||!p.closest('.device.playing[open]:not(.guest)')||
       p.dataset.delivery!==d.phase)return;
    const key='take:'+d.deliveryId;
    if(d.phase==='enter'&&!seen.has(key)){
      stop(false);seen.add(key);visual=p;load('take');
    }else if(d.phase==='handoff'&&visual===p){
      visual=null;
      if(p.querySelector('canvas.arrival-scene')?.getClientRects().length)run('take');
    }
  }
  // Transport owns durable deduplication, permissions, device selection and
  // OS arbitration. No caller in v57/F08r. Missed or suppressed cues expire.
  async function received(e){
    if(e?.type!=='received'||e.verified!==true||e.incoming!==true||
       e.liveArrival!==true||e.thisDevice!==true||e.osAlreadyAlerted!==false||
       e.allowBell!==true||e.reading!==false||typeof e.deliveryId!=='string'||
       !e.deliveryId.trim()||!e.current)return false;
    const key='bell:'+e.deliveryId;
    if(seen.has(key))return false;
    seen.add(key);
    const ok=()=>ready()&&!visual&&!document.querySelector('dialog[open]')&&
      alertAllowed()&&e.current()===true;
    try{
      const at=performance.now(),ticket=serial;
      if(at-lastBell<8000||!ok())return false;
      lastBell=at;
      await load('mail');
      return ticket===serial&&performance.now()-at<250&&ok()&&!!run('mail');
    }catch{return false}
  }
  function install(){
    stage=document.querySelector('.stage');
    const device=document.querySelector('dialog.device');
    if(device)new MutationObserver(()=>{
      if(device.matches('.guest')||!device.open)stop();
    }).observe(device,{attributes:true,attributeFilter:['class','open']});
    if(stage){
      new MutationObserver(()=>{
        if(session?.armed&&!inRoom())stop(false);
        else settle();
      }).observe(stage,{attributes:true,attributeFilter:['class']});
      new IntersectionObserver(([v])=>{
        view=v.intersectionRatio>=.65;
        if(!view&&session?.armed)stop(false);
        else settle();
      },{threshold:[.65]}).observe(stage);
    }
    const leave=e=>{
      if(!e.isTrusted||e.composedPath().includes(stage))return;
      if(e.target.closest?.('header .switch [href="#room"]'))return;
      if(session||visual||active.size)stop(false);
    };
    for(const type of ['pointerdown','click','focusin'])document.addEventListener(type,leave,true);
    document.addEventListener('postchi:delivery-visual',onVisual);
    reduced.addEventListener?.('change',()=>{if(reduced.matches)stop()});
    window.addEventListener('hashchange',()=>stop());
  }
  return {enter,install,stop,received,
    warm:()=>{load('joy');load('sleep')},
    answer:name=>clip(name==='sleep'?'sleep':'joy')||clip('joy')};
}
