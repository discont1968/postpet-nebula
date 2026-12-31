// Fixed demo only. Actor IDs match the existing LCD and shell palette.
// An invitation grants no access, even to a thumbnail. No travel or delivery.
export const devices=[
 {id:1,name:'モコ',view:true,finish:'cherry'},
 {id:2,name:'ルナ',invited:true},
 {id:3,name:'ソラ',view:true,finish:'stars'},
 {id:0,name:'Nebula',owner:true}
];
export const canView=d=>d?.id===0?d.owner===true:d?.view===true;
export const visible=devices.filter(canView);
export const finishFor=id=>visible.find(device=>device.id===id)?.finish;

// Project the last short stroke without letting a flick skip a device.
export function destination(index,count,dx,velocity,stride){
 const projected=dx+Math.min(65,Math.max(-65,velocity*105));
 const step=Math.abs(projected)>=stride*.25&&Math.abs(dx)>10?-Math.sign(projected):0;
 return Math.max(0,Math.min(count-1,index+step));
}
