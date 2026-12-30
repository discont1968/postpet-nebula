// The data owner approves complete, ready-to-display media. No URL or HTML input.
const formats={
 A:['illustration'], B:['photo','handwriting'], C:['photo'],
 D:['photo','photo'], E:['photo','photo','photo'], F:['photo','photo','photo'],
 G:['photo','illustration'], H:['illustration'], I:['illustration','miniature']
};
const text=v=>typeof v==='string'&&!!v.trim();
export const dateOK=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&
 Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
function artwork(w){
 if(w?.permitted!==true||!text(w.workId)||!(text(w.version)||Number.isSafeInteger(w.version)&&w.version>0)||
    typeof w.form!=='string'||!Object.hasOwn(formats,w.form)||!Array.isArray(w.pieces))return;
 const kinds=formats[w.form];
 if(w.pieces.length!==kinds.length)return;
 const pieces=[];
 for(const [i,kind] of kinds.entries()){
  const p=w.pieces[i];
  if(p?.permitted!==true||p.kind!==kind||!text(p.alt)||!(p.image instanceof Blob)||
     !['image/png','image/webp','image/jpeg'].includes(p.image.type)||!p.image.size||
     (w.form==='F'&&!(typeof p.time==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(p.time))))return;
  pieces.push({kind,image:p.image,alt:p.alt,time:p.time});
 }
 return {workId:w.workId,version:w.version,form:w.form,pieces,unseen:w.unseen===true};
}
export function records(rows,year){
 const unique=new Map();
 for(const v of rows){
  if(v?.permitted!==true||!text(v.id)||!['memory','card','letter'].includes(v.kind)||
     !dateOK(v.originalDate)||Number(v.originalDate.slice(0,4))!==year||
     typeof v.at!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)$/.test(v.at)||
     !dateOK(v.at.slice(0,10))||!Number.isFinite(Date.parse(v.at))||!text(v.sender)||typeof v.body!=='string')continue;
  const key=JSON.stringify([v.kind,v.id]);
  // An ambiguous source revision is not a displayable record.
  if(unique.has(key)){unique.set(key,null);continue}
  const work=artwork(v.work);
  if(!work&&!text(v.body))continue;
  const {kind,id,at,originalDate,sender,body,bodyRead,replies,likes,liked}=v;
  unique.set(key,{kind,id,at,originalDate,sender,body,bodyRead,replies,likes,liked,work,
    month:Number(originalDate.slice(5,7))});
 }
 return [...unique.values()].filter(Boolean).sort((a,b)=>a.originalDate.localeCompare(b.originalDate)||Date.parse(a.at)-Date.parse(b.at));
}
export function add(parent,tag,cls,content){
 const el=document.createElement(tag);
 if(cls)el.className=cls;
 if(content!=null)el.textContent=content;
 parent.append(el);return el;
}
const paths={
 reply:'M9 5 3 11l6 6v-4c6 0 9 1 12 6 0-9-5-11-12-11Z',
 heart:'M12 20C-4 10 5 0 12 7c7-7 16 3 0 13Z'
};
function credit(base,row,last){
 const f=add(base,'footer');
 add(f,'b','sender',row.sender);
 add(f,'time','',row.originalDate.replaceAll('-','.')).dateTime=row.at;
 if(last)for(const [key,label,n] of [['reply','返信',row.replies],['heart','いいね',row.likes]]){
  if(!Number.isSafeInteger(n)||n<0)continue;
  const count=add(f,'span',key+(key==='heart'&&row.liked===true?' liked':''));
  count.setAttribute('aria-label',label+' '+n);
  count.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
  count.append(String(n));
 }
}
export function card(parent,row,urls,valid){
 const article=add(parent,'article');
 const w=row.work,form=w?.form;
 function base(){return add(article,'div','pedestal')}
 function prose(b){add(b,'div','paper',row.body)}
 function fallback(){
  article.replaceChildren();article.removeAttribute('data-form');
  if(!row.body.trim()){article.remove();return}
  const b=base();prose(b);credit(b,row,true);
 }
 if(!w){fallback();return}
 const local=[];
 let failed=false;
 function fail(){
  if(failed||!article.isConnected||!valid())return;
  failed=true;
  for(const u of local){URL.revokeObjectURL(u);urls.delete(u)}
  fallback();
 }
 function image(container,piece){
  const img=add(container,'img',piece.kind);
  img.loading='lazy';img.decoding='async';img.draggable=false;img.alt=piece.alt;
  img.onerror=fail;
  const url=URL.createObjectURL(piece.image);
  local.push(url);urls.add(url);img.src=url;
 }
 article.dataset.form=form;
 const dual='DEFGHI'.includes(form);
 const first=base();
 if('DEFH'.includes(form))prose(first);
 else{
  const fig=add(first,'figure','print');
  image(fig,w.pieces[0]);
  if(form==='B'){
   const words=add(fig,'figcaption');
   image(words,w.pieces[1]);
   if(row.body)words.querySelector('img').alt=row.body;
  }else if(row.body)add(fig,'figcaption','',row.body);
 }
 credit(first,row,!dual);
 if(dual){
  const second=base(),group=add(second,'div','works');
  for(const item of w.pieces.slice('GI'.includes(form)?1:0)){
   const print=add(group,'figure','print');image(print,item);
   if(form==='F')add(print,'figcaption','',item.time);
  }
  credit(second,row,true);
 }
 // Album viewing never marks the body or a work as seen.
 if(w.unseen)article.lastElementChild.setAttribute('aria-label','未見の作品');
}

