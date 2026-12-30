import {paper} from '../../dist/paper/main.js';
import {samples} from '../../dist/paper/panel.js';
import {technical} from '../../dist/reference-r01/viewer.mjs';
import paperPage from '../../dist/paper/index.html';
import techPage from '../../dist/reference-r01/index.html';
import paperCSS from '../../dist/paper/style.css';
import techCSS from '../../dist/reference-r01/ref.css';
import shelfCSS from '../../dist/paper/panel.css';
import fix from './inserts.css';

const titles=['取扱説明書','行動規定','設定資料','技術仕様書'];
export const shelf='<h3 class="extras-title">付属品　旧版の復元</h3><p style="margin:0 2px 12px;font-size:12px;color:var(--quiet)">分析用の旧資料です。色・寸法は仮です。</p><div class="extras">'+titles.map((name,i)=>
 '<button type="button" class="sample" data-insert="'+i+'" aria-haspopup="dialog"><span><canvas width="480" height="480" aria-hidden="true"></canvas></span><b>'+name+'</b></button>').join('')+'</div>';
export const shelfStyle=shelfCSS+'.sample{gap:0;font-weight:400}@media(prefers-reduced-motion:reduce){.sample canvas{transition:none;transform:none}}';
export function previews(dialog){
 samples(dialog).catch(()=>{for(const c of dialog.querySelectorAll('.sample canvas'))c.hidden=true});
}
export function readInsert(button,chapters){
 const item=Number(button.dataset.insert),tech=item===3;
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
 document.body.append(host);
 const css=(tech?techCSS:paperCSS).replaceAll(':root',':host').replaceAll('body{','.page{').replaceAll('../muse-v16/frost-grain.svg','frost-grain.svg');
 root.innerHTML='<style>'+css+fix+'</style><dialog aria-label="'+titles[item]+'"><div class="page">'+(tech?techPage:paperPage.replace('../muse-v16/postpet-b.webp','shop/postchi-c.webp').replace('alt="PostPet"','alt="Postchi"'))+'</div></dialog>';
 const reader=root.querySelector('dialog'),back=root.querySelector('header a');
 const controller=new AbortController(),{signal}=controller;
 const scroll=button.closest('dialog').scrollTop;
 function close(index=false){
  if(signal.aborted)return;
  controller.abort();reader.close();host.remove();
  if(!button.isConnected)return;
  button.closest('dialog').scrollTop=scroll;
  button.focus({preventScroll:true});
  if(index)chapters();
 }
 back.href='#';back.setAttribute('aria-label','設定に戻る');
 back.onclick=e=>{e.preventDefault();close()};
 reader.oncancel=e=>{e.preventDefault();close()};
 if(tech){
  // The old separate draft sandbox has its own settings. Keep this reader in /letters/.
  root.querySelector('.sample').remove();
 }else{
  root.querySelector('#notice').insertAdjacentHTML('afterend','<button id="chapters" hidden>目次</button>');
  root.querySelector('#chapters').onclick=()=>close(true);
 }
 reader.showModal();
 function fail(){
  if(signal.aborted)return;
  root.getElementById('notice').textContent='紙面を読み込めませんでした。設定に戻ってもう一度お試しください。';
 }
 if(tech)technical(root,signal);
 else paper(root,item,signal,fail).catch(fail);
}
