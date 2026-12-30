// A material study on the F layout. All controls share the original comparison slot.
export function wallStudy(bar, query) {
 const body=document.body;
 const choices={
  finish:[['f','F 現行'],['a','A 一体'],['c','C ガラス']],
  relief:[['100','100%'],['70','70%']],
  white:[['neutral','純白'],['warm','温白']],
  tint:[['gray','グレー'],['ice','水色']],
  cast:[['live','端末に連動'],['still','固定']]
 };
 const opt={};
 for(const [key,items] of Object.entries(choices)){
  opt[key]=items.find(([v])=>query.get(key)===v)?.[0]||items[0][0];
 }
 if(!query.has('finish'))opt.finish='a';
 function group(key,name){
  return '<div role="group" aria-label="'+name+'">'+choices[key].map(([value,title])=>
   '<button type="button" data-key="'+key+'" data-value="'+value+'">'+title+'</button>').join('')+'</div>';
 }
 bar.classList.add('materials');
 bar.innerHTML=group('finish','仕上げ')+group('relief','凹凸の強さ')+
  '<button class="adjust" aria-label="素材を調整" aria-expanded="false" aria-controls="options"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg></button>'+
  '<div id="options" hidden>'+[['white','壁の白'],['tint','差し色'],['cast','端末の影']].map(([key,label])=>'<div><span>'+label+'</span>'+group(key,label)+'</div>').join('')+'</div>';
 const buttons=[...bar.querySelectorAll('[data-key]')];
 const toggle=bar.querySelector('.adjust'),panel=bar.querySelector('#options');
 function expand(v){
  panel.hidden=!v;toggle.setAttribute('aria-expanded',String(v));
  if(v){
   const space=window.innerHeight-bar.getBoundingClientRect().bottom;
   panel.classList.toggle('above',space<190&&bar.getBoundingClientRect().top>180);
  }
 }
 toggle.onclick=()=>expand(panel.hidden);
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!bar.contains(e.target))expand(false)},{passive:true});
 bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))expand(false)});
 bar.onkeydown=e=>{if(e.key==='Escape'){expand(false);toggle.focus({preventScroll:true})}};
 let prior=opt.finish==='f'?'a':opt.finish;
 function sync(update){
  const url=new URL(location.href);
  for(const [key,v] of Object.entries(opt)){
   body.dataset[key]=v;
   if(update)url.searchParams.set(key,v);
  }
  for(const b of buttons)b.setAttribute('aria-pressed',b.dataset.value===opt[b.dataset.key]);
  if(update)history.replaceState(null,'',url);
 }
 for(const b of buttons)b.onclick=()=>{
  const {key,value}=b.dataset;
  if(key!=='finish'&&opt.finish==='f')opt.finish=prior;
  opt[key]=value;
  if(opt.finish!=='f')prior=opt.finish;
  sync(true);
  if(key==='finish'||key==='relief')expand(false);
 };
 sync(false);
}

// Project a small matte from the rendered shell. White in the studio pass is
// empty space. Fill short interior holes (LCD/highlights) one scanline at a time.
export function projectShell(layer,canvas){
 const n=100,plate=document.createElement('canvas'),data=document.body.dataset;
 plate.width=plate.height=n;
 plate.setAttribute('aria-hidden','true');layer.append(plate);
 // A white backing follows only the occupied part of the studio image.
 // This stops its multiply pass from picking up its own wall shadow.
 const backing=document.createElement('canvas');
 backing.width=backing.height=n;
 backing.className='backing';
 backing.setAttribute('aria-hidden','true');
 layer.append(backing);
 const cover=backing.getContext('2d');
 const ctx=plate.getContext('2d',{willReadFrequently:true});
 let previous='',lastT=-1e5;
 return (version,angle,tilt,y,fade,now)=>{
  if(data.finish==='f')return;
  const fixed=data.cast==='still';
  const rad=angle*Math.PI/72;
  const key=version+'/'+Math.round(angle*2);
  const valid=!canvas.hidden;
  if(valid&&key!==previous&&now-lastT>24){
   ctx.fillStyle='white';ctx.fillRect(0,0,n,n);ctx.drawImage(canvas,0,0,n,n);
   const image=ctx.getImageData(0,0,n,n),a=image.data;
   if(document.body.classList.contains('product')){
    let ax=0,ay=0,count=0;
    for(let i=0;i<4*n*30;i+=4){
     if(a[i]>175&&a[i]-a[i+1]>36&&a[i+2]>140){ax+=i/4%n;ay+=Math.floor(i/4/n);count++}
    }
    const t=layer.parentElement.querySelector('.transmitter');
    if(t){
     t.hidden=count<3;
     t.style.setProperty('--ax',(ax/(count||1)+.5)+'%');
     t.style.setProperty('--ay',(ay/(count||1)+.5)+'%');
     layer.style.setProperty('--ax',(ax/(count||1)+.5)+'%');layer.style.setProperty('--ay',(ay/(count||1)+.5)+'%');
    }
   }
   for(let row=0;row<n;row++){
    const base=row*n*4;
    let l=n,r=-1;
    for(let x=0;x<n;x++){
     const i=base+4*x;
     if(Math.min(a[i],a[i+1],a[i+2])<225){l=Math.min(l,x);r=x}
    }
    for(let x=0;x<n;x++){
     const i=base+4*x,dist=Math.min(x-l,r-x);
     a[i]=48;a[i+1]=65;a[i+2]=90;
     a[i+3]=dist<0?0:dist<4?190:242;
    }
   }
   ctx.putImageData(image,0,0);
   for(let i=0;i<a.length;i+=4){
    a[i]=a[i+1]=a[i+2]=255;
    if(a[i+3])a[i+3]=a[i+3]===190?155:245;
   }
   cover.putImageData(image,0,0);
   previous=key;lastT=now;
  }
  const useFallback=fixed||!valid||!previous;
  layer.classList.toggle('posed',useFallback);
  const float=fixed?0:y*100;
  if(data.resin){
   layer.style.setProperty('--penumbra',(3.6-float*.42).toFixed(2)+'cqw');
   layer.style.setProperty('--cast-alpha',(.26+float*.032).toFixed(3));
  }
  layer.style.opacity=fade;
  backing.hidden=!valid;
  backing.style.transform=fixed?'rotate('+(tilt-13)+'deg) translateY('+100*y+'%)':'none';
  layer.style.transform='translate(-50%,'+(float*1.32)+'%) rotate('+(fixed?13:tilt)+'deg)';
  const width=fixed?1:.56+.44*Math.abs(Math.cos(rad));
  if(layer.style.getPropertyValue('--span')!==width.toFixed(3))layer.style.setProperty('--span',width.toFixed(3));
  layer.style.setProperty('--glint',(fixed?0:Math.sin(rad)*22).toFixed(2)+'deg');
 }
}
