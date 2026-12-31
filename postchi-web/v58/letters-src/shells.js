import {finishFor} from './family-swipe/devices.js';
import {wear} from './wear/control.js';
import css from './shells.css';
import {mountShop} from './shop/Shop.mjs';
import {catalog,createStore,shellColor} from './shop/Catalog.js';

export function makeShells({viewport,paint,reduced}){
 const style=document.createElement('style');style.textContent=css;document.head.append(style);
 wear.init(paint);
 const store=createStore(window);
 const {trigger,close}=mountShop({
  viewer:viewport,store,reduced,
  asset:file=>new URL('./shop/'+file,import.meta.url).href
 });
 trigger.classList.add('color-key');
 let current;
 function apply({equipped}){
  if(current===equipped)return;
  current=equipped;
  const item=catalog.find(item=>item.id===equipped);
  viewport.dataset.shell=item.key;
  trigger.setAttribute('aria-description','現在は'+item.name);
  paint()
 }
 apply(store.state());
 store.subscribe(apply);
 return {
  close,
  watchBalance(show){
   show(store.state().balance);
   return store.subscribe(({balance})=>show(balance));
  },
  color:i=>finishFor(i)??shellColor(current,i),
  enable(on){trigger.hidden=!on}
 };
}
