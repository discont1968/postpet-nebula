// Material lookup indexed by view-space surface normals. For clear parts,
// RGB is the scattered/reflected light and A the transmitted-light weight.
// Optical tints for case, rim, clear spacers and film. The last three
// pigments belong to the key cap, antenna lens and elastomer button skirt.
export const shellColors={
 ice:{name:'アイスブルー',swatch:'#60cdff',rgb:[0x61cbff,0x509cee,0xb5e4ff,0x93c5ff,0xff5a9c,0xff82bb,0xb52c70],trans:[.81,.957,1]},
 mint:{name:'ミントグリーン',swatch:'#59dfbb',rgb:[0x38edbd,0x209e95,0xbaffea,0x69efcf,0xffb72e,0xffcf44,0xc37131],trans:[.73,1,.895]},
 violet:{name:'ラベンダー',swatch:'#b094fa',rgb:[0xb688ff,0x7756da,0xe6cbff,0xb99dff,0x2edbc6,0x6dffd9,0x196594],trans:[.905,.80,1]},
 rose:{name:'サクラピンク',swatch:'#ff89b7',rgb:[0xff82ad,0xe84e89,0xffc8dc,0xff9dc6,0xf33f70,0xff5581,0xab2355],trans:[1,.76,.88]},
 mandarin:{name:'マンダリン',swatch:'#ff973f',rgb:[0xff9035,0xe35b12,0xffda9d,0xffa538,0xf45008,0xff7023,0xab380a],trans:[1,.75,.42]},
 dusk:{name:'ミッドナイト',swatch:'#3655a2',rgb:[0x344191,0x212969,0x8797dc,0x47569f,0xb9d5ee,0xacdeff,0x4c5993],trans:[.54,.62,.86]},
 cherry:{name:'チェリーピクニック',swatch:'#ff91a1',rgb:[0xff92a0,0xea3865,0xffc8ba,0xff987a,0xd81f3a,0xf5233d,0x921a45],trans:[1,.79,.77]},
 stars:{name:'ほしぞら',swatch:'#5161cf',rgb:[0x545dcc,0x242173,0xb0b6ff,0x6761ec,0xffca38,0xffdb68,0x9a5618],trans:[.63,.64,.99]},
 daisy:{name:'デイジー',swatch:'#69dcc1',rgb:[0x4ce6bf,0x14a48c,0xb2ffeb,0x5af0ce,0xffbc21,0xffd932,0xcc761c],trans:[.75,1,.87]},
 checker:{name:'チェッカー',swatch:'#8695ad',rgb:[0x8591a8,0x41455d,0xc9d3de,0x99a4bd,0xef370e,0xff4514,0x962825],trans:[.79,.8,.79]},
 cloud:{name:'わたぐも',swatch:'#5dc2ff',rgb:[0x65caff,0x2884e0,0xc4efff,0x85bfff,0xe0f5ff,0xd2f6ff,0x377ece],trans:[.77,.94,1]},
 love:{name:'ラブレター',swatch:'#ff6495',rgb:[0xff578f,0xe8195b,0xffbcd5,0xff71a3,0xffced2,0xffbfcf,0xa62154],trans:[1,.62,.78]}
};
// Reuse the view-space lighting terms. Switching pigment must not retrace
// the key light, softboxes and caustic bands for each catalogue thumbnail.
const illumination=new Float32Array(65536*13);
let ready=false;
function lightTable(){
 const sat=x=>Math.max(0,Math.min(1,x));
 const soft=(v,t,w)=>sat((t+w-Math.abs(v))/(2*w));
 const smooth=(u,v,wx,wy)=>soft(u,wx,.054)*soft(v,wy,.047);
 for(let i=0;i<65536;i++){
 let x=(i%256-127.5)/127.5,y=((i>>8)-127.5)/127.5;
 const d=Math.sqrt(x*x+y*y);if(d>1){x/=d;y/=d}
 const z=Math.sqrt(Math.max(.00001,1-x*x-y*y)),edge=1-z;
 const rx=2*x*z,ry=2*y*z,rz=2*z*z-1;
 const key=sat(-.51*x+.65*y+.58*z),bounce=sat(.83*x-.53*y+.29*z);
 const white=sat(-.39*x+.55*y+.74*z)**24;
 const strip=(smooth(rx+.39+ry*.28,ry-.60,.32,.09)*.87+smooth(rx+.78-ry*.2,ry-.12,.035,.55)*.9+smooth(rx-.84+ry*.21,ry-.24,.047,.41)*.93+smooth(rx-.33,ry+.79,.43,.03)*.52)*sat(1+rz*2);
 const ribbon=(smooth(rx+.66,ry-.05,.075,.7)+smooth(rx-.53,ry+.02,.19,.73))*sat(-rz*3);
 const glow=sat(rx*.74-ry*.66)**5, rim=edge**2;
 const glint=smooth(rx+.16+ry*.38,ry-.41,.5,.025)*sat(2*rz)+smooth(rx-.67,ry+.07,.019,.62)*sat(2*rz);
 const h=strip*79+ribbon*92+white*29+glint*38+rim*12;
 const shade=1-.54*smooth(ry+.68+rx*.26,rx,.17,.84)*sat(-3*rz)-.51*edge**5-.24*smooth(rx-.87,ry+.24,.073,.48)*sat(rz*8);
 const band=.5+.5*Math.sin(57*z+rx*7+ry*3);
 const sheen=28*band*edge+52*rim*Math.pow(band,4);
 const offset=i*13;
 illumination[offset]=edge;illumination[offset+1]=rim;illumination[offset+2]=key;
 illumination[offset+3]=bounce;illumination[offset+4]=strip;illumination[offset+5]=white;
 illumination[offset+6]=glow;illumination[offset+7]=h;illumination[offset+8]=shade;
 illumination[offset+9]=sheen;illumination[offset+10]=ry;illumination[offset+11]=rx;
 illumination[offset+12]=ribbon;
 }
 ready=true;
}
const parts=[0,1,14,16,2,3,15];
export function studio(finish='ice',cpu=false,partial=false){
 if(!ready)lightTable();
 const size=256,out=new Uint8Array(18*size*size*4);
 const base=[0x61cbff,0x509cee,0xff5a9c,0xff82bb,0xadbcd9,0xf1ba75,0xffffff,0x6493d4,0xb9dcf2,0x233358,0x25468a,0xf4f5ff,0x192655,0xa3b9d5,0xb5e4ff,0xb52c70,0x93c5ff,0xbb7544];
 const {rgb,trans}=shellColors[finish];
 parts.forEach((part,i)=>base[part]=rgb[i]);

 const sat=x=>Math.max(0,Math.min(1,x));
 for(const m of partial?parts:base.keys()){
 const c=base[m],R=c>>16,G=c>>8&255,B=c&255;
 for(let i=0,j=0;i<65536;i++,j+=13){
 const edge=illumination[j],rim=illumination[j+1],key=illumination[j+2],bounce=illumination[j+3];
 const strip=illumination[j+4],white=illumination[j+5],glow=illumination[j+6];
 const h=illumination[j+7],shade=illumination[j+8],sheen=illumination[j+9];
 const ry=illumination[j+10],rx=illumination[j+11],ribbon=illumination[j+12];
 const idx=(m<<18)+i*4;
 let r=R,g=G,b=B,a=0;
 if(m===0||m===1||m===14||m===16){
 const density=(m===0?.13:m===16?.16:m===14?.13:.31)+(finish==='ice'?0:finish==='dusk'?.11:.075);
 const scatter=sat(density+.3*edge+.65*rim+.034*key);
 a=(1-scatter)*255;
 r=(r-44*edge)*scatter*shade+h+glow*38+sheen;
 g=(g-85*edge)*scatter*shade+h+7*key+sheen;
 b=b*scatter*(.31+.69*shade)+h+glow*19+sheen;
 // The portable rasterizer has fixed blue transmission. Approximate
 // the spectral difference in its lookup table under neutral illumination.
 if(cpu&&finish!=='ice'){
 const k=Math.min(trans[0]/.81,trans[1]/.957,trans[2]);
 r+=a*.73*(trans[0]-k*.81);g+=a*.73*(trans[1]-k*.957);b+=a*.73*(trans[2]-k);a*=k;
 }
 }else if(m===2||m===3||m===15){
 const k=.77+.24*key-.07*bounce;
 const sheen=strip*44+white*130+edge*36+23*glow;
 r=r*k+sheen+25;g=g*k+sheen+19*key;b=b*k+sheen+30;
 }else if(m===4||m===5||m===13){
 const k=.42+.45*key+.18*ry+.14*rx+strip*.55+ribbon*.83+.33*rim+.17*Math.sin(ry*15+rx*4);
 r=r*k+25;g=g*k+24;b=b*k+32;
 }else{
 const k=.69+.4*key+.18*bounce;
 const offset=11*strip+12*white+edge*15;
 r=r*k+offset;g=g*k+offset;b=b*k+offset;
 }
 out[idx]=Math.max(0,Math.min(255,r));out[idx+1]=Math.max(0,Math.min(255,g));out[idx+2]=Math.max(0,Math.min(255,b));out[idx+3]=a;
 }}
 return out;
}
