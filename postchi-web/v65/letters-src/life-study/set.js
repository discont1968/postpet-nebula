import {PI,mix,ease} from './motion.js'
import {Vector3 as V} from 'three'
const {sin,cos}=Math
export function library(api){
 const {decor:d,box,group,ball,cyl,shadow,tube}=api
 // A thin floor seat with a free tail edge and a low book cradle.
 box(d,0,.024,-.248,1.24,.062,.408,0xd7b8ec,.03)
 box(d,0,.016,-.25,1.27,.033,.423,0xb195d3,.016)
 shadow(d,0,-.24,.91,.42,.28,.001)
 shadow(d,0,.99,.63,.35,.30,.003)
 box(d,0,.066,.99,.69,.13,.317,0xe2b5ae,.058)
 box(d,0,.177,.99,.744,.156,.38,0xffdfbd,.072)
 box(d,0,.171,1.175,.183,.051,.019,0xfff7ef,.008)
 return api.left
}
export function journal(api){
 const {actors,group,box,ball,tube}=api
 const book=group(actors),leaves=[],sheet=[],sides=[-1,1],W=.336
 for(const s of sides){
  const p=group(book)
  leaves.push(p)
  box(p,s*.199,0,.023,.383,.487,.046,0x7361ca,.017)
  // Rounded binding strip. Its flat side covers both grip tracks.
  box(p,s*.377,-.035,.0035,.027,.189,.055,0x6955b9,.002)
  box(p,s*.20,0,.048,.333,.429,.007,0xb6a9ff,.003)
  box(p,s*.197,0,-.013,.359,.453,.026,0xfff3da,.009)
  box(p,s*.195,0,-.027,.354,.444,.004,0xfffdfa)
  for(let i=0;i<6;i++)box(p,s*.193,.14-.048*i,-.031,i===5?.14:.23,.009,.002,0xbeaed0)
  // Gold embossed four-point star and small constellation.
  if(s===1){
   const cx=.204
   for(let i=0;i<4;i++){
    const q=group(p,cx,.024,.055)
    q.rotation.z=i*PI/2
    box(q,0,.027,0,.042,.077,.006,0xffdf81,.003).rotation.z=PI/4
   }
   ball(p,.30,.139,.057,.019,.019,.008,0xfff9da)
   ball(p,.114,.091,.057,.010,.010,.006,0xffffff)
  }else{
   for(let i=0;i<2;i++)box(p,-.193,.083-i*.034,.055,.157-i*.057,.015,.006,0xffedb7)
  }
 }
 box(book,0,0,0,.112,.486,.052,0x5841ae,.018)
 for(const y of [-.162,.162])box(book,0,y,.029,.049,.014,.004,0xffd577)
 // Twelve connected strips bend a single leaf. Its hinge stays fixed.
 for(let i=0;i<12;i++){
  const segment=group(book)
  box(segment,W/24,0,0,W/12+.001,.432,.0035,0xfff8e4)
  if(i>=2&&i<10)for(let k=0;k<6;k++)
   box(segment,W/24,.14-.048*k,-.002,W/12,.008,.001,0xb7a4cc)
  sheet.push(segment)
 }
 const tag=group(book)
 box(tag,0,0,0,.027,.126,.007,0xff607b)
 function set(s){
  const angle=mix(PI/2,.315,s.open)
  const pitch=.33*s.open
  book.position.set(0,.255+.2435+.095*s.carry+s.breath*.008*s.carry,.99-.058*s.open)
  book.rotation.set(pitch,0,0)
  for(const [i,p] of leaves.entries()){p.rotation.y=sides[i]*angle;p.position.x=sides[i]*.035*(1-s.open)}
  const start=angle,end=PI-angle,turn=s.turn
  const v=new V(0,0,-.036*s.open)
  for(const [i,p] of sheet.entries()){
   const a=mix(start,end,turn)+.43*sin(PI*turn)*(i/11-.55)
   p.position.copy(v);p.rotation.y=a
   v.x+=W/12*cos(a);v.z-=W/12*sin(a)
  }
  tag.position.set(.028*s.open,.243-.278*ease(s.t,21.69,22.84),-.042)
  tag.position.y-=.142
  tag.rotation.z=.06*sin(s.t*3)*s.carry
  book.updateMatrixWorld(true)
  return {angle,pitch}
 }
 return {book,leaves,sheet,set,tag}
}
