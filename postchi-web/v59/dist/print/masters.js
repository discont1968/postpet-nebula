// Monochrome 24-unit artwork. Angles, apertures and optical weights belong to each design.
import pixel from '../icons/data.js';
export const names={a:'ラウンド',b:'精密印刷',c:'ドット由来'};
const circle=(x,y,r)=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z';
const rect=(x,y,w,h,r)=>'M'+(x+r)+' '+y+'h'+(w-2*r)+'q'+r+' 0 '+r+' '+r+'v'+(h-2*r)+'q0 '+r+' '+(-r)+' '+r+'h'+(2*r-w)+'q'+(-r)+' 0 '+(-r)+' '+(-r)+'v'+(2*r-h)+'q0 '+(-r)+' '+r+' '+(-r)+'Z';
const A=Object.fromEntries(Object.entries(pixel).map(([k,v])=>[k,v.line]));
Object.assign(A,{
 mail:rect(2,4.5,20,15,3.6)+'M2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6',
 home:'M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z',
 heart:'M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z',
 device:'M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2'+rect(8,9,8,6,1.6)+'M9 18h.1m2.9 0h.1m2.9 0h.1',
 settings:'M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5'+circle(9,7,3)+circle(15,17,3),
 people:circle(8.5,7.5,4)+'M2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20',
 room:'M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21',
 bell:'M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21',
 sharing:'M7 10V7a5 5 0 0 1 10 0V10'+rect(4,10,16,11,3)+'M12 14v2.5',
 reply:'M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z',
 edit:'M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10',
 photo:rect(2,4,20,16,3)+'M2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2',
 pin:'M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22Z'+circle(12,10,2.7),
 train:rect(4,2.6,16,16.4,5)+'M4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3',
 cat:'M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0',
});
const B={
 mail:rect(2,5,20,14,1)+'M2.65 5.8 11.3 12.55Q12 13.1 12.7 12.55L21.35 5.8',
 home:'M1.5 11.1 12 2.7 22.5 11.1M4.4 8.8V21H10V14H14V21H19.6V8.8',
 date:rect(3,4.5,18,16.5,1.4)+'M7.7 1.7V7M16.3 1.7V7M3 9.7H21M6.6 13.6H9M10.8 13.6H13.2M15 13.6H17.4M6.6 17.3H9M10.8 17.3H13.2',
 heart:'M12 20.6 3.9 12.5A5.15 5.15 0 0 1 11.2 5.2L12 6 12.8 5.2A5.15 5.15 0 0 1 20.1 12.5Z',
 device:'M12 4.4C7.8 4.4 3.7 11.1 3.7 15.1C3.7 24.3 20.3 24.3 20.3 15.1C20.3 11.1 16.2 4.4 12 4.4ZM13.5 4.6Q14.3 2.9 16.2 2.2'+rect(7.8,9.4,8.4,5.4,.7)+'M8 17.9h1.8m1.3 0h1.8m1.3 0H16',
 room:'M2.5 7.5 12 2.7 21.5 7.5V16.6L12 21.4 2.5 16.6ZM2.5 7.5 12 12.3 21.5 7.5M12 12.3V21.4M12 2.7V7.7',
 settings:'M2 7H6.4M11.6 7H22M2 17H12.4M17.6 17H22'+circle(9,7,2.6)+circle(15,17,2.6),
 cat:'M2.2 14 5.3 3H6.7L10 8H14L17.3 3H18.7L21.8 14Q22 17 19 19Q16.6 20.7 12 20.7T5 19Q2 17 2.2 14ZM7.6 12.4v3.1m8.8-3.1v3.1M10 16.5Q11 18 12 16.5Q13 18 14 16.5',
 people:circle(8,7.5,3.6)+'M2 21V19A5 5 0 0 1 7 14H9A5 5 0 0 1 14 19V21ZM15 4A3.6 3.6 0 0 1 15 11.2M16 14H17Q22 14 22 19V21H17',
 user:circle(12,7.4,4.2)+'M4.5 21V19Q4.5 14.2 12 14.2Q19.5 14.2 19.5 19V21Z',
 pin:'M12 22 6.2 14A7.2 7.2 0 1 1 17.8 14Z'+circle(12,9.65,2.65),
 train:rect(4,2.5,16,16,3)+'M4 6.5H20M4 12H20M12 6.5V12M7 15.3H9.3M14.7 15.3H17M8 18.5 5 22M16 18.5 19 22',
 wallet:'M20 7V3.5H4.75A1.75 1.75 0 0 0 3 5.25V19Q3 20.5 4.5 20.5H21V7H4.75A1.75 1.75 0 0 1 3 5.25M21 11H17A2.75 2.75 0 0 0 17 16.5H21',
 ticket:'M2 5H22V9.5A2.5 2.5 0 0 0 22 14.5V19H2V14.5A2.5 2.5 0 0 0 2 9.5ZM14.5 5V8M14.5 10.5V13.5M14.5 16V19',
 bell:'M12 1.6V4M3 17.5 5.8 14.7V10.2a6.2 6.2 0 0 1 12.4 0V14.7L21 17.5ZM9.5 20A2.56 2.56 0 0 0 14.5 20',
 sharing:rect(4.3,10,15.4,11,1)+'M7.4 10V7A4.6 4.6 0 1 1 16.6 7V10M12 13.5V17.5',
 photo:rect(2,4.5,20,15,1.3)+'M2 17 8 11 13.4 16.4 16.7 13.1 22 18.4'+circle(15.4,9,1.1),
 book:'M2 4H8.5Q11 4 12 6Q13 4 15.5 4H22V19H15.5Q13 19 12 21Q11 19 8.5 19H2ZM12 6V21',
 chat:'M2 3H16V13H9L5 16.5V13H2Z'+'M10 16V18H16L20 21.5V18H22V8H19',
 reply:'M2 11.5 10 4.5V8.2H12.5Q21 8.2 21 17V19.6Q17.7 14.8 12.5 14.8H10V18.5Z',
 edit:'M3 21V16.6L16.7 2.9Q17.3 2.3 17.9 2.9L21.1 6.1Q21.7 6.7 21.1 7.3L7.4 21ZM14.2 5.4 18.6 9.8M3 16.6 7.4 21',
 zoom:circle(10,10,7.35)+'M15.2 15.2 21.8 21.8M6.1 10H13.9M10 6.1V13.9',
 trash:'M2 6.5H22M8.5 6.5V3H15.5V6.5M5 6.5 6 21H18L19 6.5M10 10V17.5M14 10V17.5',
 eye:'M2 12Q6.2 4.8 12 4.8T22 12Q17.8 19.2 12 19.2T2 12Z'+circle(12,12,3.4),
 external:'M12 4H3.5V20.5H20V12M14 3H21V10M21 3 10.5 13.5',
 check:'M3.5 12 9.4 17.9 20.5 6.8',plus:'M12 3.5V20.5M3.5 12H20.5',minus:'M3.5 12H20.5',cross:'M5 5 19 19M5 19 19 5',back:'M15.7 4.5 8.2 12 15.7 19.5',next:'M8.3 4.5 15.8 12 8.3 19.5',
 stack:'M2 7.6 12 2.6 22 7.6 12 12.6ZM2 12 12 17 22 12M2 16.4 12 21.4 22 16.4',
 clock:circle(12,12,9.2)+'M12 5.8V12L16.8 14.8'
};
// C keeps the flat sections and 45-degree cuts of the 24-dot master.
const oct=(x,y,w,h,r)=>'M'+(x+r)+' '+y+'h'+(w-2*r)+'l'+r+' '+r+'v'+(h-2*r)+'l-'+r+' '+r+'h'+(2*r-w)+'l-'+r+' -'+r+'v'+(2*r-h)+'Z';
const C={
 mail:oct(2,5,20,14,1)+'M3 6 10 12H14L21 6',
 home:'M2 11 11 3H13L22 11M5 9V21H10V15H14V21H19V9',
 date:oct(3,5,18,16,2)+'M8 2V7M16 2V7M3 10H21M7 14H9M11 14H13M15 14H17M7 17.5H9M11 17.5H13M15 17.5H17',
 heart:'M12 21 2 11V7L5 4H9L12 7 15 4H19L22 7V11Z',
 device:'M10 5H14L17 8 20 14V18L17 21H7L4 18V14L7 8ZM13 5 16 2H18M8 10H16V15H8ZM8 18H10M11 18H13M14 18H16',
 room:'M2 8 11 3H13L22 8V16L13 21H11L2 16ZM2 8 11 13H13L22 8M12 13V21M12 3V8',
 settings:'M2 7H6M12 7H22M2 17H12M18 17H22'+oct(6,4,6,6,2)+oct(12,14,6,6,2),
 cat:'M2 13 5 3H7L10 8H14L17 3H19L22 13V17L18 21H6L2 17ZM7 12V15M17 12V15M10 16V17H14V16',
 people:oct(5,4,7,7,2)+'M2 21V18L6 14H11L15 18V21ZM15 4H18L20 6V9L18 11H15M16 14H18L22 18V21H18',
 user:oct(8,3,8,8,2.5)+'M4 21V18L8 14H16L20 18V21Z',
 pin:'M12 22 5 13V7L9 3H15L19 7V13Z'+oct(9.5,7.5,5,5,1),
 train:oct(4,3,16,16,3)+'M4 11H20M8 7H16M7 15H9M15 15H17M8 19 5 22M16 19 19 22',
 wallet:'M19 7V3H5L3 5V19L5 21H21V7H5L3 5M21 11H16L14 13V15L16 17H21',
 ticket:'M2 5H22V9L20 11V13L22 15V19H2V15L4 13V11L2 9ZM14 5V8M14 11V13M14 16V19',
 bell:'M12 2V5M3 18V17L6 14V9L10 5H14L18 9V14L21 17V18ZM10 21H14',
 sharing:oct(4,10,16,11,2)+'M7 10V6L10 3H14L17 6V10M12 14V18',
 photo:oct(2,4,20,16,2)+'M2 17 8 11 13 16 16 13 22 19M14 9H17',
 book:'M2 4H9L12 6 15 4H22V19H15L12 21 9 19H2ZM12 6V21',
 chat:'M2 5 4 3H14L16 5V11L14 13H8L4 17V13H2ZM10 16 12 18H16L20 22V18H22V10L20 8H19',
 reply:'M2 11 10 4V8H15L19 10 22 15V20L17 16 14 15H10V19Z',
 edit:'M3 21V16L16 3H18L21 6V8L8 21ZM14 5 19 10',
 zoom:oct(3,3,14,14,4)+'M15 15 22 22M6 10H14M10 6V14',
 trash:'M2 6H22M8 6V3H16V6M5 6V19L7 21H17L19 19V6M10 10V17M14 10V17',
 eye:'M2 12 9 5H15L22 12 15 19H9Z'+oct(9,9,6,6,2),
 external:'M12 5H5L3 7V19L5 21H18L20 19V12M14 3H21V10M21 3 10 14',
 check:'M3 12 9 18 21 6',plus:'M12 3V21M3 12H21',minus:'M3 12H21',cross:'M5 5 19 19M5 19 19 5',
 back:'M16 5H14L7 12 14 19H16',next:'M8 5H10L17 12 10 19H8',
 stack:'M2 8 10 3H14L22 8 14 13H10ZM2 12 10 17H14L22 12M2 16 10 21H14L22 16',
 clock:oct(3,3,18,18,5)+'M12 6V12L16 16'
};
const styles={a:A,b:B,c:C};
for(const art of Object.values(styles))art.like=art.heart;
export const ids=Object.keys(pixel);
export function path(k,mode){
 if(mode==='lcd')return '<path d="'+pixel[k][24]+'" fill="currentColor" stroke="none"/>';
 const style=styles[mode];
 if(!style?.[k])throw Error('Missing '+mode+'/'+k);
 const w={a:1.7,b:1.85,c:2}[mode];
 return '<path fill="'+(k==='like'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="'+(mode==='a'?'round':'butt')+'" stroke-linejoin="round" d="'+style[k]+'"/>';
}
export function svg(k,mode,size=24){
 return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+path(k,mode)+'</svg>';
}
export function label(k){return pixel[k].name}
