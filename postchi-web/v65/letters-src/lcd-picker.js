import {effects} from './sound/index.js';
import sheet from './lcd-picker.css';
import {menuIcon} from './menu-icon.js';
import {dots} from './wallet.js';
import {lcdPorts} from './lcd-ports.js';
import {visible,canView} from './family-swipe/devices.js';

const destinations=()=>visible.filter(d=>d.id&&!d.owner&&!d.invited&&canView(d));
const options={
 mail:()=>[{name:'手紙を書く'}],
 heart:()=>[{name:'撫でる'}],
 book:()=>[2026,2027].map(year=>({year,name:year+'年'})),
 people:destinations
};

export function createPicker({panel,pixel,body,back,proceed,inbox}){
 const style=document.createElement('style');style.textContent=sheet;document.head.append(style);
 const page=document.createElement('section');
 page.className='lcd-picker lcd-face';page.hidden=true;panel.append(page);
 let key,items,index,choice,pending,albumBack;
 function close(){
  albumBack=pending=choice=items=null;
  page.hidden=true;page.replaceChildren();
 }
 function move(delta){
  if(!items||pending||items.length<2)return;
  index=(index+items.length+delta)%items.length;
  draw();
 }
 function draw(){
  const item=items[index];
  choice.setAttribute('aria-label',item.name);
  if(item.year)choice.innerHTML='<span class="lcd-year">'+dots(String(item.year))+'</span><span>年</span>';
  else choice.textContent=item.name;
  page.querySelector('.lcd-position').textContent=item.name+'　'+(index+1)+' / '+items.length;
 }
 function confirm(){
  if(page.hidden||pending)return;
  if(key==='heart'||key==='mail'){proceed(items[index].receive);return}
  const item=items[index],handler=lcdPorts[key];
  if(typeof handler!=='function'||(key==='people'&&!destinations().some(d=>d.id===item.id))){back();return}
  // Return only to this still-open selection, even if an older screen closes late.
  const restore=()=>{
   if(pending!==restore||page.hidden)return;
   albumBack=pending=null;
   if(key==='people'&&!destinations().some(d=>d.id===item.id)){back();return}
   choice.focus({preventScroll:true});
  };
  pending=restore;
  const selected=key==='people'?{demoId:item.id}:{year:item.year};
  if(key==='book'){
   selected.onBack=fn=>{if(pending===restore)albumBack=fn};
   // Browser Forward is only valid for this exact, still-visible LCD choice.
   selected.resume=()=>{if(!page.hidden&&!pending&&items[index]===item)confirm()};
  }
  try{handler({...selected,panel,restore})}catch(error){restore();throw error}
 }
 function open([kind,title],value){
  if(!options[kind]||((kind==='book'||kind==='people')&&typeof lcdPorts[kind]!=='function'))return false;
  key=kind;items=options[key]();
  if(key==='mail'&&inbox)inbox.preload();
  if(key==='mail'&&inbox)items.unshift({name:inbox.title(),receive:true});
  if(!items.length){back();return true}
  index=value===undefined?0:items.findIndex(d=>(d.year??d.id)===value);
  if(index<0){back();return true}
  page.dataset.key=key;
  page.innerHTML='<div class="purse">'+(key==='people'?menuIcon(key):pixel(key))+'<strong>'+title+'</strong></div>'+
   '<div class="lcd-options" role="group"></div><button type="button" class="lcd-back" aria-label="メニューに戻る">'+pixel('back')+'もどる</button><span class="lcd-position" role="status"></span>';
  const row=page.querySelector('.lcd-options');
  row.setAttribute('aria-label',title);
  // A physical key already plays its own down/up sounds in handheld.
  const activate=fn=>e=>{
   if(page.hidden||pending)return;
   if(e.isTrusted)effects.menu();
   fn();
  };
  function button(name,cls,fn,icon){
   const b=document.createElement('button');
   b.type='button';b.className=cls;b.setAttribute('aria-label',name);b.onclick=activate(fn);
   if(icon)b.innerHTML=pixel(icon);
   row.append(b);return b;
  }
  if(items.length>1)button('前の候補','lcd-step',()=>move(-1),'back');
  choice=button(title,'lcd-action',confirm);
  if(items.length>1)button('次の候補','lcd-step',()=>move(1),'next');
  page.querySelector('.lcd-back').onclick=activate(back);
  draw();page.hidden=false;
  (value===undefined?body:choice).focus({preventScroll:true});
  return true;
 }
 function action(i){
  if(pending){if(i===2)albumBack?.();return}
  if(i===2)back();else if(i===0)move(1);else confirm();
 }
 return {open,close,action,get visible(){return !page.hidden}};
}
