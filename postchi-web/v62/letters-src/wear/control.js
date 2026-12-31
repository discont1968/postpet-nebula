import {effects} from '../sound/index.js';
// Only the local mock's own device. No wallet, inventory, account or family access.
const storageKey='postchi.letters.self.tryon.v1';
const valid=id=>typeof id==='string'&&/^AC-(1[0-9]|2[0-8])$/.test(id);
export function restore(raw){
 try{
  const a=JSON.parse(raw),ids=a.filter(Boolean);
  if(a.length===3&&a.every(x=>x===null||valid(x))&&new Set(ids).size===ids.length)return a;
 }catch{}
 return [null,null,null];
}
export function toggle(a,id){
 if(!valid(id))return;
 const out=a.slice(),remove=a.includes(id),i=a.indexOf(remove?id:null);
 if(i<0)return;
 out[i]=remove?null:id;
 return out;
}
let slots=restore(null),busy=false,failed=false,persistent=true,paint=()=>{},update=()=>{};
let frame,context,system,revision=0,last;
const layers=new Map();
function hide(){for(const l of layers.values()){l.hidden=true;l.parentElement?.classList.remove('wearing')}}
function stop(){system?.pause();hide();last=null}
async function change(next,save){
 if(busy||!next)return false;
 busy=true;failed=false;update();
 try{
  let assembled;
  if(next.some(Boolean)&&(context||!save||!next.every(v=>!v||slots.includes(v)))){
   if(!context)throw Error('WebGL2 unavailable');
   if(!system){
    const m=await import('./studio.js');
    system=m.studio(context);
   }
   assembled=await system.load(next);
  }
  stop();if(!assembled)system?.clear();frame=assembled;slots=next;revision++;
  if(save)try{
   if(next.some(Boolean))localStorage.setItem(storageKey,JSON.stringify(next));
   else localStorage.removeItem(storageKey);
   persistent=true;
  }catch{persistent=false}
  paint();return true
 }catch(error){failed=true;console.warn('試着データを読み込めません',error);return false}
 finally{busy=false;update()}
}
export const wear={
 init(draw){
  paint=draw;
  try{slots=restore(localStorage.getItem(storageKey))}catch{persistent=false}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)system?.pause()});
 },
 bind(args){
  context=args;
  if(slots.some(Boolean))change(slots,false);
 },
 lost(){context=frame=undefined;stop();failed=true;update()},
 get revision(){return revision},
 // Draw only for the two named self surfaces. Never a menu thumbnail or family view.
 draw(target,yaw,cap,isSelf,reduced){
  if(!frame||!isSelf||!context){if(last)stop();return}
  if(target!==last){stop();last=target}
  let l=layers.get(target);
  if(!l){
   l=document.createElement('canvas');l.setAttribute('aria-hidden','true');l.className='self-charms';
   l.style.pointerEvents='none';l.style.mixBlendMode='normal';l.style.position='absolute';l.style.filter='drop-shadow(2px 4px 3px #20396221)';
   if(target.closest('.turn'))l.style.inset='0';
   target.after(l);layers.set(target,l);
  }
  try{
   system.project(frame,l,yaw,cap,reduced);
   if(l.hidden||!target.parentElement.classList.contains('wearing')){
    l.hidden=false;target.parentElement.classList.add('wearing');l.dataset.slots=slots.map(x=>x||'-').join(',');
   }
  }catch(e){console.warn('試着の表示を停止しました',e);wear.lost()}
 },
 sync(canvas){
  const layer=layers.get(canvas);
  if(layer&&!layer.hidden){
   layer.style.transform=canvas.style.transform+' translate('+layer.dataset.shift+'%,'+layer.dataset.dy+'%)';
   layer.style.opacity=canvas.style.opacity;
  }
 },
 panel(root,close){
  const get=s=>root.querySelector(s),btn=get('.fit-toggle'),info=get('.more .disclaimer');
  const defaultText=info.textContent,act=get('.more .fit-actions');
  let current=null;
  function refresh(){
   const count=slots.filter(Boolean).length;
   for(const card of root.querySelectorAll('[data-sku]')){
    const on=slots.includes(card.dataset.sku);
    card.querySelector('.offer-state').textContent=on?'試着中':'試着';
    card.setAttribute('aria-label',card.dataset.label+'、'+(on?'試着中':'試着用')+'、詳細');
    card.toggleAttribute('data-fitted',on);
   }
   const enabled=!!current,on=enabled&&slots.includes(current);
   act.classList.toggle('trying',enabled);btn.hidden=!enabled;
   if(!enabled){info.textContent=defaultText;return}
   const full=!on&&count===3;
   btn.disabled=busy||full||(!context&&!on);
   btn.textContent=busy?'準備中…':on?'外す':full?'3つまで':'試着する';
   info.textContent=busy?'試着を準備しています':!context?'試着にはWebGL 2が必要です':failed?'表示できませんでした。もう一度お試しください。':full?'試着中のチャームを1つ外してください。':persistent?'試着用　·　このブラウザに保存　·　'+count+' / 3':'試着用　·　保存できないため今回のみ';
   get('.more .spec .state').textContent=on?'試着中':'試着用';
  }
  btn.onclick=async e=>{
   const id=current;
   if(!id||btn.disabled)return;
   const ok=await change(toggle(slots,id),true);
   if(ok&&id===current&&get('dialog').open){if(e.isTrusted)effects.menu();close()}
  };
  update=refresh;
  return item=>{
   current=item?.type==='charm'?'AC-'+item.no:null;
   if(!current)get('.more .spec .state').textContent='未所持';
   refresh();
  };
 }
};
