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
