import {BufferGeometry,BufferAttribute} from 'three';
// Narrow reader for the 19 verified self-contained, static G product meshes.
// No network URIs, substitutions, skinning or transform flattening.
export async function loadProduct(sku,bytes){
 const dv=new DataView(bytes),n=dv.getUint32(12,true);
 if(dv.getUint32(0,true)!==0x46546c67||dv.getUint32(4,true)!==2||dv.getUint32(8,true)!==bytes.byteLength)throw Error('Invalid GLB');
 const g=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,n))),base=28+n;
 if(g.extras?.sku!==sku||!g.extras.mount||g.buffers.length!==1||g.buffers[0].uri)throw Error('Unexpected SKU');
 function chunk(i){const v=g.bufferViews[i];if(v.buffer||v.byteStride)throw Error('Unexpected view');return [base+(v.byteOffset||0),v.byteLength]}
 function attribute(index){
  const a=g.accessors[index],width={SCALAR:1,VEC2:2,VEC3:3}[a.type],T={5123:Uint16Array,5126:Float32Array}[a.componentType];
  if(!T||!width)throw Error('Unexpected attribute');
  return new BufferAttribute(new T(bytes,chunk(a.bufferView)[0]+(a.byteOffset||0),a.count*width),width);
 }
 const images=await Promise.all((g.images||[]).map(async x=>{
  if(x.uri||x.mimeType!=='image/png')throw Error('Embedded PNG only');
  const image=new Image(),data=new Uint8Array(bytes,...chunk(x.bufferView));
  let binary='';
  for(let i=0;i<data.length;i+=8192)binary+=String.fromCharCode(...data.subarray(i,i+8192));
  await new Promise((ok,fail)=>{
   image.onload=ok;image.onerror=()=>fail(Error('Invalid embedded print'));
   image.src='data:image/png;base64,'+btoa(binary);
  });
  return image;
 }));
 const parts=[];
 for(const node of g.nodes){
  if(node.mesh===undefined)continue;
  if(node.matrix||node.translation||node.rotation||node.scale)throw Error('Review anchor transform');
  for(const p of g.meshes[node.mesh].primitives){
   const geometry=new BufferGeometry(),attr=p.attributes;
   geometry.setAttribute('position',attribute(attr.POSITION));geometry.setAttribute('normal',attribute(attr.NORMAL));
   if(attr.TEXCOORD_0!==undefined)geometry.setAttribute('uv',attribute(attr.TEXCOORD_0));
   geometry.setIndex(attribute(p.indices));
   const mat=g.materials[p.material],src=mat.pbrMetallicRoughness,tex=src.baseColorTexture;
   const color=(src.baseColorFactor||[1,1,1,1]).map((x,i)=>i===3?x:Math.pow(x,1/2.2));
   const material={color,metal:src.metallicFactor??1,rough:src.roughnessFactor??1,image:tex&&images[g.textures[tex.index].source],pearl:!!mat.extensions?.KHR_materials_iridescence,soft:!!mat.extensions?.KHR_materials_sheen};
   parts.push({name:node.name,geometry,material});
  }
 }
 if(!parts.some(x=>x.name==='Body'))throw Error('Missing body');
 return {sku,parts,mount:g.extras.mount};
}
