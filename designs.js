export function decorate(root){
 // Keep dates and monetary amounts together at phone widths.
 for (const dd of root.querySelectorAll('dd')) {
 if (dd.children.length) continue;
 const parts=dd.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);
 if(parts.length>1)dd.replaceChildren(...parts.map((p,i)=>i%2?Object.assign(document.createElement('span'),{className:'unit',textContent:p}):p));
 }
 const nav=root.querySelector('nav');
 const lens=document.createElement('i');
 lens.ariaHidden='true';lens.className='lens';nav.append(lens);
 function focusTab(){
  const choice=nav.querySelector('[aria-pressed=true]');
  if(!choice)return;
  lens.style.width=choice.offsetWidth+'px';
  lens.style.transform='translateX('+choice.offsetLeft+'px)';
 }
 new ResizeObserver(focusTab).observe(nav);
 new MutationObserver(focusTab).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 focusTab();
}
