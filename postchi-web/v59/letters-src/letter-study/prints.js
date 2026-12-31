const ink='<svg class="art script" viewBox="0 0 163 34" role="img" aria-label="'+'また、ここで。'+'" xmlns="http://www.w3.org/2000/svg"><title>'+'また、ここで。'+'</title><g stroke="#284873" fill="none" stroke-width="1.86" stroke-linecap="round" stroke-linejoin="round" transform="translate(3 2) skewX(-6)"><path d="M3 8q5 1 17-1M5 14q4 1 14-1M13 2c-.7 6 .6 14 .8 19 .1 7-11 5-10 1 1-5 12-3 18 1.7"/><path d="M28 9q6 0 12-2M36 3q-1 11-7 21M41 13q5-1.6 9-1M39 20c-1 5 6 5.6 12 4.6M58 22q2.5 1 5.3 5"/><path d="M75 7q7 1 14 .2l-4 3M73 19c-3 6 10 6 17.5 4M100 8q8 .7 14-.8l-4 3M99 19c-2.5 6 9 6 17 4"/><path d="M121 10q11-3 21-4c-11 3-16 17-3 18M138 12l2.5 3M142 10l2.6 3M155 22c-4-2-6 4-1 5s5-5 1-5z"/></g></svg>';
const frameTitles=['夕暮れ','日没','星の時間'],frameTimes=['17:40','18:25','19:10'];
const lakeFrame=(phase,cl='')=>'<img draggable="false" alt="'+['傾く太陽と湖','夕暮れの湖とテント','星空と焚き火'][phase]+'" class="lake '+cl+'" src="'+landscape(phase)+'">';
const photoPaper=(media,caption='',cl='')=>'<figure class="print '+cl+'">'+media+(caption?'<figcaption>'+caption+'</figcaption>':'')+'</figure>';
const artPrint=()=>'<svg class="art" role="img" aria-label="夕暮れの湖に映るテントと星、焚き火を眺めるNebula" viewBox="134 164 1266 489" overflow="hidden"><image href="art/B.webp" width="1536" height="1024"/></svg>';
const miniaturePrint=()=>'<figure class="camp"><svg class="art" role="img" aria-label="テントと焚き火のジオラマ" viewBox="91 89 1353 694" overflow="hidden"><image href="art/E.webp" width="1536" height="1024"/></svg></figure>';
const framesFor=form=>form==='D'?[0,2]:[0,1,2];
function photoBundle(form,interactive){
 const strip=form==='F',cl=strip?'strip':form==='D'?'pile pile3':'pile pile4';
 const content=framesFor(form).map(i=>{
  if(strip)return '<span>'+lakeFrame(i)+'<time>'+frameTimes[i]+'</time></span>';
  if(form==='D'&&i===2)return photoPaper('<span class="near">'+lakeFrame(i,'close')+'</span>','焚き火');
  return photoPaper(lakeFrame(i),frameTitles[i]);
 }).join('');
 return interactive?btn('expand',content,cl,'aria-label="写真を広げる"'):'<div class="'+cl+'">'+content+'</div>';
}
function expandPrints(m){
 if(!m.form||!'DEF'.includes(m.form))return;
 show(m.title,'<div id="loupe">'+framesFor(m.form).map(i=>photoPaper(lakeFrame(i),frameTimes[i]+'　'+frameTitles[i])).join('')+'</div>');
}
// Body and note appear once. No third pedestal, and no message below the work.
function presentation(m,form,interactive=false){
 const words='<b data-prose>'+esc(m.body)+'</b>'+additions(m);
 switch(form){
  case 'A':return [photoPaper(artPrint(),words,'wide')];
  case 'B':return [photoPaper(lakeFrame(1),'<span data-prose>'+ink+'</span>'+additions(m),'written')];
  case 'C':return ['<figure class="standing"><div class="portrait">'+lakeFrame(2)+additions(m)+'</div><figcaption class="side" data-prose>'+esc(m.body)+'</figcaption></figure>'];
  case 'D':case 'E':case 'F':return [paper(m),photoBundle(form,interactive)];
  case 'G':return [photoPaper(lakeFrame(1),words,'duo'),photoPaper(artPrint(),'','duo')];
  case 'H':return [paper(m),photoPaper(artPrint(),'湖のほとりで','little')];
  case 'I':return [photoPaper(artPrint(),words,'wide'),miniaturePrint()];
  default:return [paper(m)];
 }
}
