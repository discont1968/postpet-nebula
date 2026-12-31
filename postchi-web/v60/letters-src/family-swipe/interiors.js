// Temporary finishes on the current model only. No layout, placement or store changes.
// The renderer owns lighting. Swap the unlit material, never the last shaded color.
const finishes={
 cherry:{
  floor:[0xf07477,0xffdac2,0xffefa9],wall:[0xffeddb,0xe86575,0xd25057],
  seat:[0x398b85,0x51bbae,0x90edd2,0xff4a63],desk:[0xe98e75,0xffc794,0xfff2e6],
  plant:[0x2c887b,0x58c596,0x8ad476],shelf:[0xce5d58,0xff9575]
 },
 stars:{
  floor:[0x293f88,0x719bd6,0x8fb8e4],wall:[0x4757a5,0x4f65c2,0x84a5e9],
  seat:[0xc26d32,0xf59847,0xffc662,0x466cb9],desk:[0x38569a,0x68b8cf,0xb5f3fa],
  plant:[0x3052b8,0x5784df,0x6ecae8],shelf:[0x304383,0x66adc9]
 }
};

export function createInteriors({tile,left,right,shelf,couch,desk,plant,group,ball,tube,box}){
 const changes=[];
 function bind(parent,slot,colors){
  parent.traverse(({form})=>{
   if(!form)return;
   const index=colors.indexOf(form.col);
   if(index>=0)changes.push({form,slot,index,original:form.col});
  });
 }
 bind(tile,'floor',[0xf982c5,0xff96c6,0xffaed9]);
 for(const wall of [left,right])bind(wall,'wall',[0xffdbed,0xeb83c1,0xdb81bb,0xffbcdf,0xd884c5,0xffa7d4]);
 bind(shelf,'shelf',[0xcf5798,0xffacd4]);
 bind(couch,'seat',[0xe75597,0xf5669e,0xff88b4,0xffedba,0xff80b0,0xff9ac4,0xcf539d]);
 bind(desk,'desk',[0xe283c2,0xffaada,0xffdbef,0xef8ec1,0xffb6d6]);
 bind(plant,'plant',[0xb09ae6,0x9098e5,0x8a71cc]);
 // Shelf ornaments inherit the existing cutaway and occlusion rules.
 const fruit=group(shelf,-.27,2.07,0);
 for(const side of [-1,1]){
  ball(fruit,side*.17,.15,0,.17,.16,.17,0xe82e48,.64);
  tube(fruit,[[side*.17,.27,0],[side*.13,.46,0],[0,.62,0]],.024,0x246956);
 }
 ball(fruit,.16,.58,0,.19,.075,.044,0x319961).rotation.z=-.3;
 const scope=group(shelf,-.25,2.07,0);
 for(const x of [-1,1])box(scope,.13*x,.18,0,.056,.42,.06,0xffbf5b).rotation.z=.65*x;
 const barrel=group(scope,0,.48,0);
 barrel.rotation.z=-.46;
 box(barrel,0,0,0,.83,.23,.24,0xffe5ad,.08);
 box(barrel,-.39,0,0,.16,.31,.31,0x284a93,.07);
 box(barrel,.48,0,0,.2,.13,.14,0x40529a,.04);
 const pin=group(left,-.06,2.66,.16);
 for(let i=0;i<4;i++)box(pin,0,0,0,.49,.065,.065,0xffcd4f,.025).rotation.z=i*Math.PI/4;
 return key=>{
  const finish=finishes[key];
  fruit.visible=key==='cherry';
  scope.visible=pin.visible=key==='stars';
  for(const {form,slot,index,original} of changes){
   const palette=finish?.[slot];
   form.base=palette?palette[index%palette.length]:original;
  }
 };
}
