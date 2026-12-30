// Generate only the selected artwork in the normal mock. The study pages keep the full set.
import {ids,path} from '../dist/print/masters.js';
export const selected='a';
const aliases={post:'mail',delivery:'mail',family:'people',alerts:'bell',pen:'edit',exit:'cross',tick:'check'};
const artwork=Object.fromEntries(ids.map(k=>[k,path(k,selected)]));
artwork.heart='<g style="display:var(--pp-hollow,inline)">'+artwork.heart+'</g><g style="display:var(--pp-solid,none)">'+artwork.like+'</g>';
export const heartState='button[aria-pressed=true] svg[data-print=heart]{--pp-hollow:none;--pp-solid:inline}';
export function printControls(html){
 const names=['room','device','zoom','mail','cross'];
 let i=0;
 const result=html.replace(/<svg viewBox="[^"]+">.*?<\/svg>/g,()=>{
  const id=names[i++];
  if(!id)throw Error('Check new header symbol');
  return '<svg viewBox="0 0 24 24" data-print="'+id+'" aria-hidden="true">'+artwork[id]+'</svg>';
 });
 if(i!==names.length)throw Error('Header artwork mismatch');
 return result.replace('</head>','<style>'+heartState+'</style></head>');
}
export function printModule(source){
 const re=/const icon=([^\n]+);/;
 if(!re.test(source))throw Error('Icon function missing');
 const klass=source.includes('class="pic"')?' class="pic"':'';
 const prefix='<svg'+klass+' viewBox="0 0 24 24" aria-hidden="true" data-print="';
 return source.replace(re,(_,fallback)=>
  'const defaultIcon='+fallback+';const icon=(name)=>{const k=('+JSON.stringify(aliases)+')[name]||name;const drawing=ppArt[k];return drawing?'+JSON.stringify(prefix)+'+k+\'">\'+drawing+"</svg>":defaultIcon(name)};'
 ).replace(/^/,'import {ppArt} from "pp-selected";\n');
}
export const selectedModule='export const ppArt='+JSON.stringify(artwork);
