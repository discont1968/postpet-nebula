// LCD only. Keep the balance out of the menu and discard it on departure.
import sheet from './wallet.css';

// Five-column glyphs, top to bottom. Use the same grouping as the shop.
const glyphs={
 '0':[14,17,17,17,17,17,14], '1':[4,12,4,4,4,4,14],
 '2':[14,17,1,2,4,8,31], '3':[30,1,1,14,1,1,30],
 '4':[2,6,10,18,31,2,2], '5':[31,16,16,30,1,1,30],
 '6':[6,8,16,30,17,17,14], '7':[31,1,2,4,8,8,8],
 '8':[14,17,17,14,17,17,14], '9':[14,17,17,15,1,2,12],
 ',':[0,0,0,0,0,0,8,16], p:[0,0,30,17,17,30,16,16],
 t:[0,8,30,8,8,9,6]
};
export function dots(label){
 let x=0,path='';
 for(const ch of label){
  glyphs[ch].forEach((bits,y)=>{
   for(let col=0;col<5;col++){
    if(bits&(16>>col))path+='M'+(x+col)+' '+y+'h.94v.94h-.94Z';
   }
  });
  x+=ch===','?3:6;
 }
 return '<svg aria-hidden="true" viewBox="0 0 '+(x-1)+' 8" style="width:'+(x-1)+'em"><path d="'+path+'"/></svg>';
}
export function createWallet(panel,watchBalance,pixel,back){
 const style=document.createElement('style');style.textContent=sheet;document.head.append(style);
 const page=document.createElement('div');
 page.hidden=true;
 page.className='lcd-wallet lcd-face';
 panel.append(page);
 let unsubscribe;
 function close(){
  if(page.hidden)return;
  unsubscribe();unsubscribe=null;
  page.hidden=true;page.replaceChildren();
 }
 function open(){
  if(!page.hidden)return;
  page.innerHTML='<div class="purse">'+pixel('wallet')+'<strong>おさいふ</strong></div>'+
   '<div class="amount" role="status"></div>'+
   '<button type="button" aria-label="メニューに戻る">'+pixel('back')+'もどる</button>';
  const amount=page.querySelector('.amount'),button=page.querySelector('button');
  button.onclick=back;
  page.hidden=false;
  unsubscribe=watchBalance(balance=>{
   const label=balance.toLocaleString('ja-JP');
   amount.innerHTML=dots(label)+dots('pt')+'<span>'+label+' pt</span>';
  });
 }
 return {open,close,get visible(){return !page.hidden}};
}
