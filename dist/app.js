var{abs:Wl,sin:Yt,cos:ir,atan2:ts,PI:Tn}=Math,ns=l=>Math.max(0,Math.min(1,l)),mn=l=>(l=ns(l),l*l*(3-2*l)),oi=(l,e,t)=>l+ts(Yt(e-l),ir(e-l))*t,sr=["neutral","happy","curious","talk","surprise","sleepy"],rr=["none","letter","book","cup"];function ar(l,e){return l?.confirmed===!0&&l?.joined===!0&&l.vehicle==="model3"&&Number.isFinite(l.start)&&Number.isFinite(l.end)&&l.start<=e&&e<l.end}var or=864e5,kn=["morning","noon","dusk","night","late"],ua=[7,13,17,21,1],da=l=>l<5||l>=23?"late":l<10?"morning":l<16?"noon":l<19?"dusk":"night";function fa(l){if(!Number.isFinite(l))return NaN;let e=Math.floor(l/1e4),t=Math.floor(l/100)%100,n=l%100,i=Date.UTC(e,t-1,n),s=new Date(i);return s.getUTCMonth()===t-1&&s.getUTCDate()===n?i/or:NaN}function Vn(l,e=[],t="auto",n=null){let i=new Date(l+324e5),s=Math.floor(i.getTime()/or),r=L=>fa(L.due),a=e.find(L=>!L.type&&L.joined&&r(L)>=s),c=t==="plan"&&a,o=c?r(a):s,h=c?9:kn.includes(t)?ua[kn.indexOf(t)]:i.getUTCHours(),f=da(h),d=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-l)/6e4:1/0,m=e.find(L=>L.type===2&&r(L)>=o&&r(L)<=o+1),p=a?r(a)-o:1/0,g=e.find(L=>L.type===1&&L.active&&(r(L)>=o||!Number.isFinite(r(L)))),_=d>0&&d<=90,v=_?"soon":p===0?"today":m?"task":p===1?"tomorrow":p<=6?"later":g?"interest":"quiet",x=v==="task"?m:v==="interest"?g:v==="soon"||v==="quiet"?null:a,S=x?.place&&x.name.includes(x.place)?x.place:x?.name,I=S&&Array.from(S).length<=15?S:v==="task"?"\u30BF\u30B9\u30AF":v==="interest"?"\u3042\u306E\u30A4\u30D9\u30F3\u30C8":"\u5BB6\u65CF\u306E\u4E88\u5B9A",T=!!x?.pending,R={soon:"\u3082\u3046\u3059\u3050\u51FA\u767A\u306E\u6642\u9593\u306B\u3083\uFF01",today:T?"\u4ECA\u65E5\u306E"+I+"\u3001\u3069\u3046\u306A\u3063\u305F\u304B\u306B\u3083\uFF1F":"\u4ECA\u65E5\u306F"+I+"\u306B\u3083\uFF01",tomorrow:T?"\u660E\u65E5\u306E"+I+"\u3001\u6C7A\u307E\u308B\u304B\u306B\u3083\uFF1F":"\u660E\u65E5\u306F"+I+"\u306B\u3083\uFF01",task:m?.pending?"\u4EEE\u306E\u671F\u9650\u3001\u78BA\u8A8D\u3059\u308B\u306B\u3083":(m&&r(m)===o?"\u4ECA\u65E5":"\u660E\u65E5")+"\u304C\u671F\u9650\u306E\u30BF\u30B9\u30AF\u304C\u3042\u308B\u306B\u3083",later:I+"\u3001\u697D\u3057\u307F\u306B\u3083\u3093",interest:I+"\u3001\u6C17\u306B\u306A\u308B\u306B\u3083"}[v];return{phase:f,kind:v,pending:T,message:R,canSample:!!a,preview:t,days:p,near:_,key:[f,v,T,I,o,t].join("/")}}var ci=[.92,1.27],Qs=[.31,-1.04],pa=[1.64,1.78],er=[-.31,.76],ma=[-.28,-1.33],li=[.22,1.91],is=[1.44,.47],ss=[.34,.28],tr={hello:[ci,2,1,null],stretch:[ci,3.6,.7,null],snooze:[er,10,12,null],read:[er,5.4,3,.86],tea:[li,4.6,1.7,null],stars:[ma,3.4,2,2.68],receive:[Qs,2.35,.4,2.75],deliver:[pa,2.44,.35,.78],check:[Qs,3,1,2.75],chat:[li,3.3,.8,null],play:[ss,4.2,1,null],groom:[is,3.4,1,.37],friend:[li,2.35,1,-1.32],listen:[is,2,1.2,.38],eager:[ci,3.4,.5,null],wander:[ss,1.5,1.8,null]},ga={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},nr={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},es={hello:["\u304A\u304B\u3048\u308A\u306B\u3083\uFF01","\u5F85\u3063\u3066\u305F\u306B\u3083\u3093"],stretch:["\u3075\u308F\u3041\u2026\u304A\u306F\u3088\u3046\u306B\u3083","\u3093\u301C\u3063\u3001\u306E\u3073\u306E\u3073\u306B\u3083"],snooze:["\u3059\u3045\u2026","\u3080\u306B\u3083\u3001\u3080\u306B\u3083\u2026"],read:["\u3082\u3046\u3072\u3068\u30DA\u30FC\u30B8\u3060\u3051\u306B\u3083","\u3053\u3053\u307E\u3067\u8AAD\u3093\u3060\u306B\u3083"],stars:["\u3042\u306E\u661F\u3001\u898B\u3048\u308B\u304B\u306B\u3083\uFF1F","\u304D\u3089\u304D\u3089\u3057\u3066\u308B\u306B\u3083\u2026"],tea:["\u3075\u3046\u3075\u3046\u2026","\u3072\u3068\u3084\u3059\u307F\u3059\u308B\u306B\u3083"],play:["\u3042\u3063\u3001\u3072\u304B\u3063\u3066\u308B\u306B\u3083\uFF01","\u3064\u304B\u307E\u3048\u305F\u306B\u3083\uFF01"],groom:["\u304A\u3066\u3066\u3001\u304D\u308C\u3044\u306B\u3059\u308B\u306B\u3083"],friend:["\u306D\u3048\u306D\u3048\u3001\u3061\u3087\u3063\u3068\u3044\u3044\u304B\u306B\u3083\uFF1F"],listen:["\u3093\uFF1F\u3000\u4F55\u304B\u805E\u3053\u3048\u305F\u306B\u3083"],wander:["\u3053\u3063\u3061\u3082\u898B\u3066\u304F\u308B\u306B\u3083"],receive:["\u304A\u624B\u7D19\u3001\u904B\u3076\u306B\u3083\uFF01"],deliver:["\u30DD\u30B9\u30C8\u306B\u5165\u3063\u305F\u306B\u3083\uFF01"],check:["\u304A\u8FD4\u4E8B\u3001\u6765\u3066\u308B\u304B\u306B\u3083\uFF1F"],chat:["\u4ECA\u65E5\u306F\u4F55\u3057\u3088\u3046\u304B\u306B\u3083\uFF1F"],eager:["\u305D\u308F\u305D\u308F\u3059\u308B\u306B\u3083\u2026"]};function hi(l=Math.random){let e,t=[],n=[],i,s,r=-99,a=-99,c=-99,o=0,h=0,f=-100,u=0,d=null,m=0,p=!1,g=T=>T[Math.floor(l()*T.length)];function _(T,R){if(t.length)return t.shift();let{phase:L,kind:b}=T,F=b==="today"||b==="soon",A=F?19:b==="tomorrow"||b==="task"?32:55;if(b!=="quiet"&&(L!=="late"||T.near)&&R-r>A)return r=R,F?(t.push(T.pending?"check":"chat"),"eager"):b==="task"||b==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let X={...ga[L]};L!=="late"&&R-a>38&&(X.receive=R-a>72?17:6),T.pending&&L!=="late"&&(X.check=3),!F&&L!=="late"&&(X.hello=2),F&&L!=="late"&&(X.eager=5);let B=Object.entries(X).filter(([j])=>!n.slice(-2).includes(j)),W=l()*B.reduce((j,[,he])=>j+he,0),ge=B.find(([,j])=>(W-=j)<=0)?.[0]||"wander";return ge==="receive"&&t.push("deliver"),ge}function v(T,R,L,b=!1){let[F,A,X,B]=tr[T];T==="wander"&&(F=g([ss,ci,is,li]));let W=b?F:e.to,ge=F[0]-W[0],j=F[1]-W[1],he=Math.hypot(ge,j),pe=(L.phase==="late"?.67:L.near||L.kind==="today"?1.52:1.1)*(.89+.22*l()),ie=he>.04?.36+he/pe:0,Me=A+l()*X,ue=R+ie,Ee=g(es[T]);["eager","chat","check"].includes(T)&&L.message&&(Ee=L.message),T==="stretch"&&L.phase!=="morning"&&(Ee=es.stretch[1]),T==="receive"&&(a=R),(T==="eager"||T==="chat")&&(r=R),T==="deliver"&&(c=ue+1.38),T==="hello"&&(Ee=p?"\u304A\u304B\u3048\u308A\u306B\u3083\uFF01":g(["\u3053\u3053\u306B\u3044\u308B\u306B\u3083\u3093","\u3053\u3063\u3061\u898B\u3066\u306B\u3083\uFF01"]),p=!1),T==="check"&&L.pending&&(Ee="\u304A\u8FD4\u4E8B\u3001\u6765\u3066\u308B\u304B\u306B\u3083\uFF1F"),T==="chat"&&L.kind==="today"&&!L.pending&&(Ee="\u305D\u308D\u305D\u308D\u6E96\u5099\u3059\u308B\u306B\u3083\uFF01");let Xe=b?B:e.yaw;e={id:++m,name:T,from:W,to:F,yaw:B,fromYaw:Xe,heading:ts(ge,j),d:he,walk:ie,wait:Me,start:R,arrive:ue,end:ue+Me,pace:pe,say:Ee,vocal:b||!n.length||["chat","eager","deliver","friend","check"].includes(T)||l()<.44,sign:l()<.5?-1:1},n=[...n.slice(-3),T]}function x(T,R,L,b,F,A){let X=A.key!==i;if(!e||X){let z=!e||A.preview!==e.preview;if(t=[],d=null,r=-99,z){c=a=-99,n=[];let q=A.kind==="soon"||A.kind==="today"&&A.preview==="auto"&&A.phase!=="late"||A.preview==="plan",J=q?"eager":nr[A.phase];q&&(r=T,t.push(A.pending?"check":"chat")),v(J,T,A,!0)}else e.name==="receive"&&t.push("deliver"),A.phase!=="late"&&A.kind!=="quiet"&&s===A.phase&&e.name!=="receive"&&e.name!=="deliver"&&(A.kind==="soon"||A.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(T<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,T-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),s!==A.phase&&!A.near&&t.push(nr[A.phase]);s=A.phase,i=A.key}if(T>=e.end){let z;e.name==="receive"?(z="deliver",t[0]===z&&t.shift()):d?(z=d,d=null,t=[],z==="receive"&&t.push("deliver")):z=_(A,T),v(z,T,A)}e.preview=A.preview;let B=e,W=T-B.arrive,ge=T-B.start,j=W<0,he=B.walk?ns(ge/B.walk):1,pe=he<.15?he*he/.255:he>.85?1-(1-he)**2/.255:(he-.075)/.85,ie=Math.min(1,he/.15,(1-he)/.15),Me=B.from[0]+(B.to[0]-B.from[0])*pe,ue=B.from[1]+(B.to[1]-B.from[1])*pe,Ee=-L-.12,Xe=B.fromYaw??Ee,Fe=B.yaw??Ee,Vt=B.walk?oi(B.heading,Fe,mn((W+.24)/.63)):Fe,je=oi(Xe,Vt,mn(ge/.48)),st=(1-mn((b-1.45)/.63))*mn(b/.23),Ie=(z,q)=>mn((W-z)/q),Ze=Ie(.06,.49)*(1-Ie(B.wait-.6,.6)),ce=j?"walk":B.name,$e=z=>ce===z?Ze:0,ke=z=>ce===z?Ie(.22,.42)*(1-Ie(B.wait-.64,.45)):0,tt="neutral",ht=B.name==="deliver"?"letter":"none",Pe=+(ht==="letter"),mt=0,lt=0,Ve=ke("read"),gt=ke("tea"),Ht=$e("snooze")*(1-st),M=$e("eager"),V=$e("stretch")*Math.sin(Tn*ns((W-.22)/(B.wait-.46))),Q=gt*(Ie(1.14,.82)-Ie(2.7,.6));ce==="receive"?(ht="letter",Pe=Ie(.57,.57),mt=Yt(Tn*Ie(.22,1.04)),tt=W<.88?"surprise":"happy"):ce==="deliver"?(mt=Ie(.15,.55)-Ie(1.22,.48),lt=Ie(.68,.68),Pe=1-Ie(1.32,.4),tt=W<1.3?"neutral":"happy"):Ve||gt?(ht=Ve?"book":"cup",Pe=Ve||gt,tt=Ve?W>3.5&&["night","late"].includes(A.phase)?"sleepy":"curious":Q>.65?"happy":"neutral"):ce==="snooze"||ce==="stretch"?tt=ce==="stretch"&&W>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(ce)?tt=ce==="play"&&W>2.9?"happy":"curious":ce==="eager"&&(tt=W<.66?"surprise":"happy"),ce==="snooze"&&b>=1.35&&b<2.1&&(tt="neutral"),b<1.35?tt=u>1&&b<.35?"surprise":"happy":F&&!j&&["hello","chat","friend","listen"].includes(ce)&&(tt="talk"),ce==="deliver"||ce==="receive"||(je=oi(je,Ee,st));let ae=z=>Math.max(-.94,Math.min(.94,ts(Yt(z-je),ir(z-je)))),y=j?ae(B.heading)*(1-mn(ge/.45))+ae(Fe)*mn((W+.48)/.48):0;o||(o=R+1.5+l()*2),R>=o&&(h=R+.09+.07*l(),o=R+(l()<.15?.29:1.95+l()*3.3));let U=$e("play"),N=U*Yt(Tn*Ie(2.24,.75)),D=Yt(W*2.15)*.62,P=oi(y+.24*$e("listen")*B.sign+U*D+.18*Ve*Yt(W*2.76)+.34*M*Yt(5*W),ae(Ee),st),H=Yt(Tn*Ie(1,.51))*.21*M+.37*N+M*Yt(Tn*Ie(1.87,.47))*.25,O=ce==="deliver"?1.35:ce==="play"&&B.say===es.play[1]?2.87:.18,k=B.vocal&&W>=O&&W<O+(ce==="snooze"?2.45:3.45)?B.say:"";return{id:B.id,x:Me,z:ue,yaw:je,action:ce,face:tt,prop:ht,grip:Pe,offer:mt,release:lt,read:Ve,speed:ie,headTurn:P,nap:Ht,stretch:V,tea:gt,sip:Q,play:U,swat:N,hop:H,eager:M,rest:W,track:D,stars:$e("stars"),groom:$e("groom"),friend:$e("friend"),check:$e("check"),blink:R<h,extra:u>1?st:0,say:k,postTime:T-c,phase:A.phase,stride:pe*Math.ceil(B.d/.39)*Tn,focus:st}}function S(T,R){return u=T-f<3?u+1:1,f=T,u>=3?"\u3075\u3075\u3063\u3001\u304F\u3059\u3050\u3063\u305F\u3044\u306B\u3083\uFF01":u===2?"\u3082\u3063\u3068\u306A\u3067\u3066\u307B\u3057\u3044\u306B\u3083\u3093":e?.name==="snooze"?"\u3093\u306B\u3085\u2026\uFF1F\u3000\u304A\u306F\u3088\u3046\u306B\u3083":R.message||g(["\u547C\u3093\u3060\u304B\u306B\u3083\uFF1F","\u3053\u3063\u3061\u306B\u3044\u308B\u306B\u3083\uFF01","\u306A\u3067\u3066\u304F\u308C\u305F\u306B\u3083\u3093"])}function I(T,R){!tr[T]||!e||T==="receive"&&(e.name==="receive"||e.name==="deliver")||(d=T,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,R+.76)),e.wait=e.end-e.arrive))}return{sample:x,touch:S,visit:I,returning(T){p=!0,I("hello",T)}}}var Is=0,Ps=1,Ls=2,Ds=3,Us=4,Ns=5,Fs=6,Os=7;var Bs=300;var xs=1e3,Yn=1001,vs=1002;var yr=1006;var Mr=1008;var Sr=1009;var br=1015;var Er=1023;var Kn=2300,Si=2301,yi=2302,ys=2400,Ms=2401,Ss=2402;var zs="",Dt="srgb",bs="srgb-linear",Es="linear",Mi="srgb";var Ts=35044;var Zn=2e3,ws=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,_a=180/Math.PI;function Xi(){let l=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ut[l&255]+ut[l>>8&255]+ut[l>>16&255]+ut[l>>24&255]+"-"+ut[e&255]+ut[e>>8&255]+"-"+ut[e>>16&15|64]+ut[e>>24&255]+"-"+ut[t&63|128]+ut[t>>8&255]+"-"+ut[t>>16&255]+ut[t>>24&255]+ut[n&255]+ut[n>>8&255]+ut[n>>16&255]+ut[n>>24&255]).toLowerCase()}function Ne(l,e,t){return Math.max(e,Math.min(t,l))}function xa(l,e){return(l%e+e)%e}function rs(l,e,t){return(1-t)*l+t*e}function Hn(l,e){switch(e.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function St(l,e){switch(e.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}var be=class l{constructor(e=0,t=0){l.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let c=n[i+0],o=n[i+1],h=n[i+2],f=n[i+3],u=s[r+0],d=s[r+1],m=s[r+2],p=s[r+3];if(a===0){e[t+0]=c,e[t+1]=o,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=p;return}if(f!==p||c!==u||o!==d||h!==m){let g=1-a,_=c*u+o*d+h*m+f*p,v=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let I=Math.sqrt(x),T=Math.atan2(I,_*v);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let S=a*v;if(c=c*g+u*S,o=o*g+d*S,h=h*g+m*S,f=f*g+p*S,g===1-a){let I=1/Math.sqrt(c*c+o*o+h*h+f*f);c*=I,o*=I,h*=I,f*=I}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],c=n[i+1],o=n[i+2],h=n[i+3],f=s[r],u=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+h*f+c*d-o*u,e[t+1]=c*m+h*u+o*f-a*d,e[t+2]=o*m+h*d+a*u-c*f,e[t+3]=h*m-a*f-c*u-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,c=Math.sin,o=a(n/2),h=a(i/2),f=a(s/2),u=c(n/2),d=c(i/2),m=c(s/2);switch(r){case"XYZ":this._x=u*h*f+o*d*m,this._y=o*d*f-u*h*m,this._z=o*h*m+u*d*f,this._w=o*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+o*d*m,this._y=o*d*f-u*h*m,this._z=o*h*m-u*d*f,this._w=o*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-o*d*m,this._y=o*d*f+u*h*m,this._z=o*h*m+u*d*f,this._w=o*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-o*d*m,this._y=o*d*f+u*h*m,this._z=o*h*m-u*d*f,this._w=o*h*f+u*d*m;break;case"YZX":this._x=u*h*f+o*d*m,this._y=o*d*f+u*h*m,this._z=o*h*m-u*d*f,this._w=o*h*f-u*d*m;break;case"XZY":this._x=u*h*f-o*d*m,this._y=o*d*f-u*h*m,this._z=o*h*m+u*d*f,this._w=o*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],c=t[9],o=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-o)*d,this._z=(r-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+o)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-o)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(r-i)/d,this._x=(s+o)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ne(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+r*a+i*o-s*c,this._y=i*h+r*c+s*a-n*o,this._z=s*h+r*o+n*c-i*a,this._w=r*h-n*a-i*c-s*o,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let o=Math.sqrt(c),h=Math.atan2(o,a),f=Math.sin((1-t)*h)/o,u=Math.sin(t*h)/o;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class l{constructor(e=0,t=0,n=0){l.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,c=e.w,o=2*(r*i-a*n),h=2*(a*t-s*i),f=2*(s*n-r*t);return this.x=t+c*o+r*f-a*h,this.y=n+c*h+a*o-s*f,this.z=i+c*f+s*h-r*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ne(this.x,e.x,t.x),this.y=Ne(this.y,e.y,t.y),this.z=Ne(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ne(this.x,e,t),this.y=Ne(this.y,e,t),this.z=Ne(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return as.copy(this).projectOnVector(e),this.sub(as)}reflect(e){return this.sub(as.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ne(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},as=new C,cr=new jt,fe=class l{constructor(e,t,n,i,s,r,a,c,o){l.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,o)}set(e,t,n,i,s,r,a,c,o){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],c=n[6],o=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],p=i[0],g=i[3],_=i[6],v=i[1],x=i[4],S=i[7],I=i[2],T=i[5],R=i[8];return s[0]=r*p+a*v+c*I,s[3]=r*g+a*x+c*T,s[6]=r*_+a*S+c*R,s[1]=o*p+h*v+f*I,s[4]=o*g+h*x+f*T,s[7]=o*_+h*S+f*R,s[2]=u*p+d*v+m*I,s[5]=u*g+d*x+m*T,s[8]=u*_+d*S+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],o=e[7],h=e[8];return t*r*h-t*a*o-n*s*h+n*a*c+i*s*o-i*r*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],o=e[7],h=e[8],f=h*r-a*o,u=a*c-h*s,d=o*s-r*c,m=t*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=f*p,e[1]=(i*o-h*n)*p,e[2]=(a*n-i*r)*p,e[3]=u*p,e[4]=(h*t-i*c)*p,e[5]=(i*s-a*t)*p,e[6]=d*p,e[7]=(n*c-o*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let c=Math.cos(s),o=Math.sin(s);return this.set(n*c,n*o,-n*(c*r+o*a)+r+e,-i*o,i*c,-i*(-o*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(os.makeScale(e,t)),this}rotate(e){return this.premultiply(os.makeRotation(-e)),this}translate(e,t){return this.premultiply(os.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},os=new fe;function Tr(l){for(let e=l.length-1;e>=0;--e)if(l[e]>=65535)return!0;return!1}function As(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}var lr={};function Rs(l){l in lr||(lr[l]=!0,console.warn(l))}var hr=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ur=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function va(){let l={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Mi&&(i.r=Jt(i.r),i.g=Jt(i.g),i.b=Jt(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Mi&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zs?Es:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),l.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),l.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return l.define({[bs]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:hr,fromXYZ:ur,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Mi,toXYZ:hr,fromXYZ:ur,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),l}var Lt=va();function Jt(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function Un(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}var wn,bi=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=As("canvas")),wn.width=e.width,wn.height=e.height;let i=wn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Jt(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jt(t[n]/255)*255):t[n]=Jt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ya=0,Ei=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(cs(i[r].image)):s.push(cs(i[r]))}else s=cs(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function cs(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?bi.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ma=0,ls=new C,Fn=class l extends Nn{constructor(e=l.DEFAULT_IMAGE,t=l.DEFAULT_MAPPING,n=Yn,i=Yn,s=yr,r=Mr,a=Er,c=Sr,o=l.DEFAULT_ANISOTROPY,h=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ma++}),this.uuid=Xi(),this.name="",this.source=new Ei(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ls).x}get height(){return this.source.getSize(ls).y}get depth(){return this.source.getSize(ls).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bs)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Bs;Fn.DEFAULT_ANISOTROPY=1;var on=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ot.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ot.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ot.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Ot):Ot.fromBufferAttribute(s,r),Ot.applyMatrix4(e.matrixWorld),this.expandByPoint(Ot);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ui.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ui.copy(n.boundingBox)),ui.applyMatrix4(e.matrixWorld),this.union(ui)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ot),Ot.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gn),di.subVectors(this.max,Gn),An.subVectors(e.a,Gn),Rn.subVectors(e.b,Gn),Cn.subVectors(e.c,Gn),nn.subVectors(Rn,An),sn.subVectors(Cn,Rn),gn.subVectors(An,Cn);let t=[0,-nn.z,nn.y,0,-sn.z,sn.y,0,-gn.z,gn.y,nn.z,0,-nn.x,sn.z,0,-sn.x,gn.z,0,-gn.x,-nn.y,nn.x,0,-sn.y,sn.x,0,-gn.y,gn.x,0];return!hs(t,An,Rn,Cn,di)||(t=[1,0,0,0,1,0,0,0,1],!hs(t,An,Rn,Cn,di))?!1:(fi.crossVectors(nn,sn),t=[fi.x,fi.y,fi.z],hs(t,An,Rn,Cn,di))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ot).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ot).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zt=[new C,new C,new C,new C,new C,new C,new C,new C],Ot=new C,ui=new on,An=new C,Rn=new C,Cn=new C,nn=new C,sn=new C,gn=new C,Gn=new C,di=new C,fi=new C,_n=new C;function hs(l,e,t,n,i){for(let s=0,r=l.length-3;s<=r;s+=3){_n.fromArray(l,s);let a=i.x*Math.abs(_n.x)+i.y*Math.abs(_n.y)+i.z*Math.abs(_n.z),c=e.dot(_n),o=t.dot(_n),h=n.dot(_n);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>a)return!1}return!0}var Sa=new on,Wn=new C,us=new C,Ti=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sa.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wn.subVectors(e,this.center);let t=Wn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(us.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wn.copy(e.center).add(us)),this.expandByPoint(Wn.copy(e.center).sub(us))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var _t=class l{constructor(e,t,n,i,s,r,a,c,o,h,f,u,d,m,p,g){l.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,o,h,f,u,d,m,p,g)}set(e,t,n,i,s,r,a,c,o,h,f,u,d,m,p,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=c,_[2]=o,_[6]=h,_[10]=f,_[14]=u,_[3]=d,_[7]=m,_[11]=p,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new l().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/In.setFromMatrixColumn(e,0).length(),s=1/In.setFromMatrixColumn(e,1).length(),r=1/In.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),o=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=r*h,d=r*f,m=a*h,p=a*f;t[0]=c*h,t[4]=-c*f,t[8]=o,t[1]=d+m*o,t[5]=u-p*o,t[9]=-a*c,t[2]=p-u*o,t[6]=m+d*o,t[10]=r*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,m=o*h,p=o*f;t[0]=u+p*a,t[4]=m*a-d,t[8]=r*o,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=d*a-m,t[6]=p+u*a,t[10]=r*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,m=o*h,p=o*f;t[0]=u-p*a,t[4]=-r*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*h,t[9]=p-u*a,t[2]=-r*o,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let u=r*h,d=r*f,m=a*h,p=a*f;t[0]=c*h,t[4]=m*o-d,t[8]=u*o+p,t[1]=c*f,t[5]=p*o+u,t[9]=d*o-m,t[2]=-o,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let u=r*c,d=r*o,m=a*c,p=a*o;t[0]=c*h,t[4]=p-u*f,t[8]=m*f+d,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-o*h,t[6]=d*f+m,t[10]=u-p*f}else if(e.order==="XZY"){let u=r*c,d=r*o,m=a*c,p=a*o;t[0]=c*h,t[4]=-f,t[8]=o*h,t[1]=u*f+p,t[5]=r*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=p*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ba,e,Ea)}lookAt(e,t,n){let i=this.elements;return Tt.subVectors(e,t),Tt.lengthSq()===0&&(Tt.z=1),Tt.normalize(),rn.crossVectors(n,Tt),rn.lengthSq()===0&&(Math.abs(n.z)===1?Tt.x+=1e-4:Tt.z+=1e-4,Tt.normalize(),rn.crossVectors(n,Tt)),rn.normalize(),pi.crossVectors(Tt,rn),i[0]=rn.x,i[4]=pi.x,i[8]=Tt.x,i[1]=rn.y,i[5]=pi.y,i[9]=Tt.y,i[2]=rn.z,i[6]=pi.z,i[10]=Tt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],c=n[8],o=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],p=n[6],g=n[10],_=n[14],v=n[3],x=n[7],S=n[11],I=n[15],T=i[0],R=i[4],L=i[8],b=i[12],F=i[1],A=i[5],X=i[9],B=i[13],W=i[2],ge=i[6],j=i[10],he=i[14],pe=i[3],ie=i[7],Me=i[11],ue=i[15];return s[0]=r*T+a*F+c*W+o*pe,s[4]=r*R+a*A+c*ge+o*ie,s[8]=r*L+a*X+c*j+o*Me,s[12]=r*b+a*B+c*he+o*ue,s[1]=h*T+f*F+u*W+d*pe,s[5]=h*R+f*A+u*ge+d*ie,s[9]=h*L+f*X+u*j+d*Me,s[13]=h*b+f*B+u*he+d*ue,s[2]=m*T+p*F+g*W+_*pe,s[6]=m*R+p*A+g*ge+_*ie,s[10]=m*L+p*X+g*j+_*Me,s[14]=m*b+p*B+g*he+_*ue,s[3]=v*T+x*F+S*W+I*pe,s[7]=v*R+x*A+S*ge+I*ie,s[11]=v*L+x*X+S*j+I*Me,s[15]=v*b+x*B+S*he+I*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],c=e[9],o=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],p=e[7],g=e[11],_=e[15];return m*(+s*c*f-i*o*f-s*a*u+n*o*u+i*a*d-n*c*d)+p*(+t*c*d-t*o*u+s*r*u-i*r*d+i*o*h-s*c*h)+g*(+t*o*f-t*a*d-s*r*f+n*r*d+s*a*h-n*o*h)+_*(-i*a*h-t*c*f+t*a*u+i*r*f-n*r*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],o=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],p=e[13],g=e[14],_=e[15],v=f*g*o-p*u*o+p*c*d-a*g*d-f*c*_+a*u*_,x=m*u*o-h*g*o-m*c*d+r*g*d+h*c*_-r*u*_,S=h*p*o-m*f*o+m*a*d-r*p*d-h*a*_+r*f*_,I=m*f*c-h*p*c-m*a*u+r*p*u+h*a*g-r*f*g,T=t*v+n*x+i*S+s*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=v*R,e[1]=(p*u*s-f*g*s-p*i*d+n*g*d+f*i*_-n*u*_)*R,e[2]=(a*g*s-p*c*s+p*i*o-n*g*o-a*i*_+n*c*_)*R,e[3]=(f*c*s-a*u*s-f*i*o+n*u*o+a*i*d-n*c*d)*R,e[4]=x*R,e[5]=(h*g*s-m*u*s+m*i*d-t*g*d-h*i*_+t*u*_)*R,e[6]=(m*c*s-r*g*s-m*i*o+t*g*o+r*i*_-t*c*_)*R,e[7]=(r*u*s-h*c*s+h*i*o-t*u*o-r*i*d+t*c*d)*R,e[8]=S*R,e[9]=(m*f*s-h*p*s-m*n*d+t*p*d+h*n*_-t*f*_)*R,e[10]=(r*p*s-m*a*s+m*n*o-t*p*o-r*n*_+t*a*_)*R,e[11]=(h*a*s-r*f*s-h*n*o+t*f*o+r*n*d-t*a*d)*R,e[12]=I*R,e[13]=(h*p*i-m*f*i+m*n*u-t*p*u-h*n*g+t*f*g)*R,e[14]=(m*a*i-r*p*i-m*n*c+t*p*c+r*n*g-t*a*g)*R,e[15]=(r*f*i-h*a*i+h*n*c-t*f*c-r*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,c=e.z,o=s*r,h=s*a;return this.set(o*r+n,o*a-i*c,o*c+i*a,0,o*a+i*c,h*a+n,h*c-i*r,0,o*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,a=t._z,c=t._w,o=s+s,h=r+r,f=a+a,u=s*o,d=s*h,m=s*f,p=r*h,g=r*f,_=a*f,v=c*o,x=c*h,S=c*f,I=n.x,T=n.y,R=n.z;return i[0]=(1-(p+_))*I,i[1]=(d+S)*I,i[2]=(m-x)*I,i[3]=0,i[4]=(d-S)*T,i[5]=(1-(u+_))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(m+x)*R,i[9]=(g-v)*R,i[10]=(1-(u+p))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=In.set(i[0],i[1],i[2]).length(),r=In.set(i[4],i[5],i[6]).length(),a=In.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Bt.copy(this);let o=1/s,h=1/r,f=1/a;return Bt.elements[0]*=o,Bt.elements[1]*=o,Bt.elements[2]*=o,Bt.elements[4]*=h,Bt.elements[5]*=h,Bt.elements[6]*=h,Bt.elements[8]*=f,Bt.elements[9]*=f,Bt.elements[10]*=f,t.setFromRotationMatrix(Bt),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=Zn,c=!1){let o=this.elements,h=2*s/(t-e),f=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),m,p;if(c)m=s/(r-s),p=r*s/(r-s);else if(a===Zn)m=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===ws)m=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=f,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=Zn,c=!1){let o=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),m,p;if(c)m=1/(r-s),p=r/(r-s);else if(a===Zn)m=-2/(r-s),p=-(r+s)/(r-s);else if(a===ws)m=-1/(r-s),p=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=h,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=f,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=m,o[14]=p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},In=new C,Bt=new _t,ba=new C(0,0,0),Ea=new C(1,1,1),rn=new C,pi=new C,Tt=new C,dr=new _t,fr=new jt,jn=class l{constructor(e=0,t=0,n=0,i=l.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],c=i[1],o=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fr.setFromEuler(this),this.setFromQuaternion(fr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var wi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ta=0,pr=new C,Pn=new jt,$t=new _t,mi=new C,Xn=new C,wa=new C,Aa=new jt,mr=new C(1,0,0),gr=new C(0,1,0),_r=new C(0,0,1),xr={type:"added"},Ra={type:"removed"},Ln={type:"childadded",child:null},ds={type:"childremoved",child:null},zt=class l extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=l.DEFAULT_UP.clone();let e=new C,t=new jn,n=new jt,i=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new fe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=l.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=l.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.multiply(Pn),this}rotateOnWorldAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.premultiply(Pn),this}rotateX(e){return this.rotateOnAxis(mr,e)}rotateY(e){return this.rotateOnAxis(gr,e)}rotateZ(e){return this.rotateOnAxis(_r,e)}translateOnAxis(e,t){return pr.copy(e).applyQuaternion(this.quaternion),this.position.add(pr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mr,e)}translateY(e){return this.translateOnAxis(gr,e)}translateZ(e){return this.translateOnAxis(_r,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mi.copy(e):mi.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(Xn,mi,this.up):$t.lookAt(mi,Xn,this.up),this.quaternion.setFromRotationMatrix($t),i&&($t.extractRotation(i.matrixWorld),Pn.setFromRotationMatrix($t),this.quaternion.premultiply(Pn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xr),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ra),ds.child=e,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$t.multiply(e.parent.matrixWorld)),e.applyMatrix4($t),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xr),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,e,wa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,Aa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let f=c[o];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,o=this.material.length;c<o;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),o=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),d=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(a){let c=[];for(let o in a){let h=a[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};zt.DEFAULT_UP=new C(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},gi={h:0,s:0,l:0};function fs(l,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?l+(e-l)*6*t:t<1/2?e:t<2/3?l+(e-l)*6*(2/3-t):l}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Lt.workingColorSpace){if(e=xa(e,1),t=Ne(t,0,1),n=Ne(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=fs(r,s,e+1/3),this.g=fs(r,s,e),this.b=fs(r,s,e-1/3)}return Lt.colorSpaceToWorking(this,i),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=wr[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}copyLinearToSRGB(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Lt.workingToColorSpace(dt.copy(this),e),Math.round(Ne(dt.r*255,0,255))*65536+Math.round(Ne(dt.g*255,0,255))*256+Math.round(Ne(dt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(dt.copy(this),t);let n=dt.r,i=dt.g,s=dt.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,o,h=(a+r)/2;if(a===r)c=0,o=0;else{let f=r-a;switch(o=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(i-s)/f+(i<s?6:0);break;case i:c=(s-n)/f+2;break;case s:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(dt.copy(this),t),e.r=dt.r,e.g=dt.g,e.b=dt.b,e}getStyle(e=Dt){Lt.workingToColorSpace(dt.copy(this),e);let t=dt.r,n=dt.g,i=dt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(an),this.setHSL(an.h+e,an.s+t,an.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(an),e.getHSL(gi);let n=rs(an.h,gi.h,t),i=rs(an.s,gi.s,t),s=rs(an.l,gi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dt=new ot;ot.NAMES=wr;var et=new C,_i=new be,Ca=0,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ts,this.updateRanges=[],this.gpuType=br,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix3(e),this.setXY(t,_i.x,_i.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyMatrix3(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyMatrix4(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyNormalMatrix(e),this.setXYZ(t,et.x,et.y,et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.transformDirection(e),this.setXYZ(t,et.x,et.y,et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ts&&(e.usage=this.usage),e}};var Ai=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ri=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ia=0,Pt=new _t,ps=new zt,Dn=new C,wt=new on,qn=new on,at=new C,xt=class l extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ia++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tr(e)?Ri:Ai)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pt.makeRotationFromQuaternion(e),this.applyMatrix4(Pt),this}rotateX(e){return Pt.makeRotationX(e),this.applyMatrix4(Pt),this}rotateY(e){return Pt.makeRotationY(e),this.applyMatrix4(Pt),this}rotateZ(e){return Pt.makeRotationZ(e),this.applyMatrix4(Pt),this}translate(e,t,n){return Pt.makeTranslation(e,t,n),this.applyMatrix4(Pt),this}scale(e,t,n){return Pt.makeScale(e,t,n),this.applyMatrix4(Pt),this}lookAt(e){return ps.lookAt(e),ps.updateMatrix(),this.applyMatrix4(ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dn).negate(),this.translate(Dn.x,Dn.y,Dn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];wt.setFromBufferAttribute(s),this.morphTargetsRelative?(at.addVectors(this.boundingBox.min,wt.min),this.boundingBox.expandByPoint(at),at.addVectors(this.boundingBox.max,wt.max),this.boundingBox.expandByPoint(at)):(this.boundingBox.expandByPoint(wt.min),this.boundingBox.expandByPoint(wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(wt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];qn.setFromBufferAttribute(a),this.morphTargetsRelative?(at.addVectors(wt.min,qn.min),wt.expandByPoint(at),at.addVectors(wt.max,qn.max),wt.expandByPoint(at)):(wt.expandByPoint(qn.min),wt.expandByPoint(qn.max))}wt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)at.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(at));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],c=this.morphTargetsRelative;for(let o=0,h=a.count;o<h;o++)at.fromBufferAttribute(a,o),c&&(Dn.fromBufferAttribute(e,o),at.add(Dn)),i=Math.max(i,n.distanceToSquared(at))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new C,c[L]=new C;let o=new C,h=new C,f=new C,u=new be,d=new be,m=new be,p=new C,g=new C;function _(L,b,F){o.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,F),u.fromBufferAttribute(s,L),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,F),h.sub(o),f.sub(o),d.sub(u),m.sub(u);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[L].add(p),a[b].add(p),a[F].add(p),c[L].add(g),c[b].add(g),c[F].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,b=v.length;L<b;++L){let F=v[L],A=F.start,X=F.count;for(let B=A,W=A+X;B<W;B+=3)_(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new C,S=new C,I=new C,T=new C;function R(L){I.fromBufferAttribute(i,L),T.copy(I);let b=a[L];x.copy(b),x.sub(I.multiplyScalar(I.dot(b))).normalize(),S.crossVectors(T,b);let A=S.dot(c[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,A)}for(let L=0,b=v.length;L<b;++L){let F=v[L],A=F.start,X=F.count;for(let B=A,W=A+X;B<W;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new C,s=new C,r=new C,a=new C,c=new C,o=new C,h=new C,f=new C;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),p=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),o.fromBufferAttribute(n,g),a.add(h),c.add(h),o.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(g,o.x,o.y,o.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)at.fromBufferAttribute(e,t),at.normalize(),e.setXYZ(t,at.x,at.y,at.z)}toNonIndexed(){function e(a,c){let o=a.array,h=a.itemSize,f=a.normalized,u=new o.constructor(c.length*h),d=0,m=0;for(let p=0,g=c.length;p<g;p++){a.isInterleavedBufferAttribute?d=c[p]*a.data.stride+a.offset:d=c[p]*h;for(let _=0;_<h;_++)u[m++]=o[d++]}return new Kt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new l,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],o=e(c,n);t.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let c=[],o=s[a];for(let h=0,f=o.length;h<f;h++){let u=o[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let o=r[a];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let f=0,u=o.length;f<u;f++){let d=o[f];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let o in i){let h=i[o];this.setAttribute(o,h.clone(t))}let s=e.morphAttributes;for(let o in s){let h=[],f=s[o];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let o=0,h=r.length;o<h;o++){let f=r[o];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xn=class l extends xt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],o=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2));function m(p,g,_,v,x,S,I,T,R,L,b){let F=S/R,A=I/L,X=S/2,B=I/2,W=T/2,ge=R+1,j=L+1,he=0,pe=0,ie=new C;for(let Me=0;Me<j;Me++){let ue=Me*A-B;for(let Ee=0;Ee<ge;Ee++){let Xe=Ee*F-X;ie[p]=Xe*v,ie[g]=ue*x,ie[_]=W,o.push(ie.x,ie.y,ie.z),ie[p]=0,ie[g]=0,ie[_]=T>0?1:-1,h.push(ie.x,ie.y,ie.z),f.push(Ee/R),f.push(1-Me/L),he+=1}}for(let Me=0;Me<L;Me++)for(let ue=0;ue<R;ue++){let Ee=u+ue+ge*Me,Xe=u+ue+ge*(Me+1),Fe=u+(ue+1)+ge*(Me+1),Vt=u+(ue+1)+ge*Me;c.push(Ee,Xe,Vt),c.push(Xe,Fe,Vt),pe+=6}a.addGroup(d,pe,b),d+=pe,u+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ar(l){let e={};for(let t in l){e[t]={};for(let n in l[t]){let i=l[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function vt(l){let e={};for(let t=0;t<l.length;t++){let n=Ar(l[t]);for(let i in n)e[i]=n[i]}return e}var Qt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Qn=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}};var ei=class l extends xt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};let o=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],u=[],d=[],m=0,p=[],g=n/2,_=0;v(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function v(){let S=new C,I=new C,T=0,R=(t-e)/n;for(let L=0;L<=s;L++){let b=[],F=L/s,A=F*(t-e)+e;for(let X=0;X<=i;X++){let B=X/i,W=B*c+a,ge=Math.sin(W),j=Math.cos(W);I.x=A*ge,I.y=-F*n+g,I.z=A*j,f.push(I.x,I.y,I.z),S.set(ge,R,j).normalize(),u.push(S.x,S.y,S.z),d.push(B,1-F),b.push(m++)}p.push(b)}for(let L=0;L<i;L++)for(let b=0;b<s;b++){let F=p[b][L],A=p[b+1][L],X=p[b+1][L+1],B=p[b][L+1];(e>0||b!==0)&&(h.push(F,A,B),T+=3),(t>0||b!==s-1)&&(h.push(A,X,B),T+=3)}o.addGroup(_,T,0),_+=T}function x(S){let I=m,T=new be,R=new C,L=0,b=S===!0?e:t,F=S===!0?1:-1;for(let X=1;X<=i;X++)f.push(0,g*F,0),u.push(0,F,0),d.push(.5,.5),m++;let A=m;for(let X=0;X<=i;X++){let W=X/i*c+a,ge=Math.cos(W),j=Math.sin(W);R.x=b*j,R.y=g*F,R.z=b*ge,f.push(R.x,R.y,R.z),u.push(0,F,0),T.x=ge*.5+.5,T.y=j*.5*F+.5,d.push(T.x,T.y),m++}for(let X=0;X<i;X++){let B=I+X,W=A+X;S===!0?h.push(W,W+1,B):h.push(W+1,W,B),L+=3}o.addGroup(_,L,S===!0?1:2),_+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ut=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;t?r=t:r=e*n[s-1];let a=0,c=s-1,o;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),o=n[i]-r,o<0)a=i+1;else if(o>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);let h=n[i],u=n[i+1]-h,d=(r-h)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),c=t||(r.isVector2?new be:new C);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],s=[],r=[],a=new C,c=new _t;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new C)}s[0]=new C,r[0]=new C;let o=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=o&&(o=h,n.set(1,0,0)),f<=o&&(o=f,n.set(0,1,0)),u<=o&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ne(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Ne(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ti=class extends Ut{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),o=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=o-this.aY;c=u*h-d*f+this.aX,o=u*f+d*h+this.aY}return n.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ci=class extends ti{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function ks(){let l=0,e=0,t=0,n=0;function i(s,r,a,c){l=s,e=a,t=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,o){i(r,a,o*(a-s),o*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,o,h,f){let u=(r-s)/o-(a-s)/(o+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+f)+(c-a)/f;u*=h,d*=h,i(r,a,u,d)},calc:function(s){let r=s*s,a=r*s;return l+e*s+t*r+n*a}}}var xi=new C,ms=new ks,gs=new ks,_s=new ks,cn=class extends Ut{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let o,h;this.closed||a>0?o=i[(a-1)%s]:(xi.subVectors(i[0],i[1]).add(i[0]),o=xi);let f=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(xi.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=xi),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);p<1e-4&&(p=1),m<1e-4&&(m=p),g<1e-4&&(g=p),ms.initNonuniformCatmullRom(o.x,f.x,u.x,h.x,m,p,g),gs.initNonuniformCatmullRom(o.y,f.y,u.y,h.y,m,p,g),_s.initNonuniformCatmullRom(o.z,f.z,u.z,h.z,m,p,g)}else this.curveType==="catmullrom"&&(ms.initCatmullRom(o.x,f.x,u.x,h.x,this.tension),gs.initCatmullRom(o.y,f.y,u.y,h.y,this.tension),_s.initCatmullRom(o.z,f.z,u.z,h.z,this.tension));return n.set(ms.calc(c),gs.calc(c),_s.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vr(l,e,t,n,i){let s=(n-e)*.5,r=(i-t)*.5,a=l*l,c=l*a;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*a+s*l+t}function Pa(l,e){let t=1-l;return t*t*e}function La(l,e){return 2*(1-l)*l*e}function Da(l,e){return l*l*e}function $n(l,e,t,n){return Pa(l,e)+La(l,t)+Da(l,n)}function Ua(l,e){let t=1-l;return t*t*t*e}function Na(l,e){let t=1-l;return 3*t*t*l*e}function Fa(l,e){return 3*(1-l)*l*l*e}function Oa(l,e){return l*l*l*e}function Jn(l,e,t,n,i){return Ua(l,e)+Na(l,t)+Fa(l,n)+Oa(l,i)}var Ii=class extends Ut{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Jn(e,i.x,s.x,r.x,a.x),Jn(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pi=class extends Ut{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Jn(e,i.x,s.x,r.x,a.x),Jn(e,i.y,s.y,r.y,a.y),Jn(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Li=class extends Ut{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Di=class extends Ut{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ui=class extends Ut{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set($n(e,i.x,s.x,r.x),$n(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ni=class extends Ut{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set($n(e,i.x,s.x,r.x),$n(e,i.y,s.y,r.y),$n(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ni=class extends Ut{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,c=i[r===0?r:r-1],o=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(vr(a,c.x,o.x,h.x,f.x),vr(a,c.y,o.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:Ci,CatmullRomCurve3:cn,CubicBezierCurve:Ii,CubicBezierCurve3:Pi,EllipseCurve:ti,LineCurve:Li,LineCurve3:Di,QuadraticBezierCurve:Ui,QuadraticBezierCurve3:ni,SplineCurve:Ni});var ii=class l extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),c=Math.floor(i),o=a+1,h=c+1,f=e/a,u=t/c,d=[],m=[],p=[],g=[];for(let _=0;_<h;_++){let v=_*u-r;for(let x=0;x<o;x++){let S=x*f-s;m.push(S,-v,0),p.push(0,0,1),g.push(x/a),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let v=0;v<a;v++){let x=v+o*_,S=v+o*(_+1),I=v+1+o*(_+1),T=v+1+o*_;d.push(x,S,T),d.push(S,I,T)}this.setIndex(d),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.width,e.height,e.widthSegments,e.heightSegments)}};var On=class l extends xt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),o=0,h=[],f=new C,u=new C,d=[],m=[],p=[],g=[];for(let _=0;_<=n;_++){let v=[],x=_/n,S=0;_===0&&r===0?S=.5/t:_===n&&c===Math.PI&&(S=-.5/t);for(let I=0;I<=t;I++){let T=I/t;f.x=-e*Math.cos(i+T*s)*Math.sin(r+x*a),f.y=e*Math.cos(r+x*a),f.z=e*Math.sin(i+T*s)*Math.sin(r+x*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),p.push(u.x,u.y,u.z),g.push(T+S,1-x),v.push(o++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let x=h[_][v+1],S=h[_][v],I=h[_+1][v],T=h[_+1][v+1];(_!==0||r>0)&&d.push(x,S,T),(_!==n-1||c<Math.PI)&&d.push(S,I,T)}this.setIndex(d),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(p,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new l(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class l extends xt{constructor(e=new ni(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new C,c=new C,o=new be,h=new C,f=[],u=[],d=[],m=[];p(),this.setIndex(m),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function p(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),v(),_()}function g(x){h=e.getPointAt(x/t,h);let S=r.normals[x],I=r.binormals[x];for(let T=0;T<=i;T++){let R=T/i*Math.PI*2,L=Math.sin(R),b=-Math.cos(R);c.x=b*S.x+L*I.x,c.y=b*S.y+L*I.y,c.z=b*S.z+L*I.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function _(){for(let x=1;x<=t;x++)for(let S=1;S<=i;S++){let I=(i+1)*(x-1)+(S-1),T=(i+1)*x+(S-1),R=(i+1)*x+S,L=(i+1)*(x-1)+S;m.push(I,T,L),m.push(T,R,L)}}function v(){for(let x=0;x<=t;x++)for(let S=0;S<=i;S++)o.x=x/t,o.y=S/i,d.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new l(new Ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function vi(l,e){return!l||l.constructor===e?l:typeof e.BYTES_PER_ELEMENT=="number"?new e(l):Array.prototype.slice.call(l)}function za(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}var yn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fi=class extends yn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ms:s=e,a=2*t-n;break;case Ss:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ms:r=e,c=2*n-t;break;case Ss:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-a),this._weightNext=o/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,o=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),p=m*m,g=p*m,_=-u*g+2*u*p-u*m,v=(1+u)*g+(-1.5-2*u)*p+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*p+.5*m,S=d*g-d*p;for(let I=0;I!==a;++I)s[I]=_*r[h+I]+v*r[o+I]+x*r[c+I]+S*r[f+I];return s}},Oi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,o=c-a,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==a;++u)s[u]=r[o+u]*f+r[c+u]*h;return s}},Bi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},At=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vi(t,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vi(e.times,Array),values:vi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fi(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Kn:t=this.InterpolantFactoryMethodDiscrete;break;case Si:t=this.InterpolantFactoryMethodLinear;break;case yi:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kn;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return yi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(i!==void 0&&za(i))for(let a=0,c=i.length;a!==c;++a){let o=i[a];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yi,s=e.length-1,r=1;for(let a=1;a<s;++a){let c=!1,o=e[a],h=e[a+1];if(o!==h&&(a!==1||o!==e[0]))if(i)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let p=t[f+m];if(p!==t[u+m]||p!==t[d+m]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,c=r*n,o=0;o!==n;++o)t[c+o]=t[a+o];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};At.prototype.ValueTypeName="";At.prototype.TimeBufferType=Float32Array;At.prototype.ValueBufferType=Float32Array;At.prototype.DefaultInterpolation=Si;var ln=class extends At{constructor(e,t,n){super(e,t,n)}};ln.prototype.ValueTypeName="bool";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=Kn;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends At{constructor(e,t,n,i){super(e,t,n,i)}};zi.prototype.ValueTypeName="color";var ki=class extends At{constructor(e,t,n,i){super(e,t,n,i)}};ki.prototype.ValueTypeName="number";var Vi=class extends yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),o=e*a;for(let h=o+a;o!==h;o+=4)jt.slerpFlat(s,0,r,o-a,r,o,c);return s}},si=class extends At{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Vi(this.times,this.values,this.getValueSize(),e)}};si.prototype.ValueTypeName="quaternion";si.prototype.InterpolantFactoryMethodSmooth=void 0;var hn=class extends At{constructor(e,t,n){super(e,t,n)}};hn.prototype.ValueTypeName="string";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=Kn;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends At{constructor(e,t,n,i){super(e,t,n,i)}};Hi.prototype.ValueTypeName="vector";var Gi=class{constructor(e,t,n){let i=this,s=!1,r=0,a=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return o.push(h,f),this},this.removeHandler=function(h){let f=o.indexOf(h);return f!==-1&&o.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=o.length;f<u;f+=2){let d=o[f],m=o[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rr=new Gi,Wi=class{constructor(e){this.manager=e!==void 0?e:Rr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs="\\[\\]\\.:\\/",ka=new RegExp("["+Vs+"]","g"),Hs="[^"+Vs+"]",Va="[^"+Vs.replace("\\.","")+"]",Ha=/((?:WC+[\/:])*)/.source.replace("WC",Hs),Ga=/(WCOD+)?/.source.replace("WCOD",Va),Wa=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hs),Xa=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hs),qa=new RegExp("^"+Ha+Ga+Wa+Xa+"$"),Ya=["material","materials","bones","map"],Cs=class{constructor(e,t,n){let i=n||Ge.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ge=class l{constructor(e,t,n){this.path=t,this.parsedPath=n||l.parseTrackName(t),this.node=l.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new l.Composite(e,t,n):new l(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ka,"")}static parseTrackName(e){let t=qa.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ya.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=l.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let r=e[i];if(r===void 0){let o=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Cs;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Za=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$a=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ja=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ka=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ja=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qa=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eo=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,to=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,no=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,io=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,so=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ro=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ao=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,oo=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,co=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ho=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,po=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mo=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,go=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_o=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xo=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vo=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yo=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,So=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bo=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,To="gl_FragColor = linearToOutputTexel( gl_FragColor );",wo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ao=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ro=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Co=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Io=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Po=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Do=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uo=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,No=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fo=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Oo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bo=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zo=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ko=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vo=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ho=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Go=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wo=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xo=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qo=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yo=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zo=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$o=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jo=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ko=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jo=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qo=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ec=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ic=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ac=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fc=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_c=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ec=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ac=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ic=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vc=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$c=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,el=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nl=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,il=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,al=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ol=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ll=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hl=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ul=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dl=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fl=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pl=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ml=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gl=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_l=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xl=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vl=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yl=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ml=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sl=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bl=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,El=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tl=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wl=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Al=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ye={alphahash_fragment:Za,alphahash_pars_fragment:$a,alphamap_fragment:Ja,alphamap_pars_fragment:Ka,alphatest_fragment:ja,alphatest_pars_fragment:Qa,aomap_fragment:eo,aomap_pars_fragment:to,batching_pars_vertex:no,batching_vertex:io,begin_vertex:so,beginnormal_vertex:ro,bsdfs:ao,iridescence_fragment:oo,bumpmap_pars_fragment:co,clipping_planes_fragment:lo,clipping_planes_pars_fragment:ho,clipping_planes_pars_vertex:uo,clipping_planes_vertex:fo,color_fragment:po,color_pars_fragment:mo,color_pars_vertex:go,color_vertex:_o,common:xo,cube_uv_reflection_fragment:vo,defaultnormal_vertex:yo,displacementmap_pars_vertex:Mo,displacementmap_vertex:So,emissivemap_fragment:bo,emissivemap_pars_fragment:Eo,colorspace_fragment:To,colorspace_pars_fragment:wo,envmap_fragment:Ao,envmap_common_pars_fragment:Ro,envmap_pars_fragment:Co,envmap_pars_vertex:Io,envmap_physical_pars_fragment:Vo,envmap_vertex:Po,fog_vertex:Lo,fog_pars_vertex:Do,fog_fragment:Uo,fog_pars_fragment:No,gradientmap_pars_fragment:Fo,lightmap_pars_fragment:Oo,lights_lambert_fragment:Bo,lights_lambert_pars_fragment:zo,lights_pars_begin:ko,lights_toon_fragment:Ho,lights_toon_pars_fragment:Go,lights_phong_fragment:Wo,lights_phong_pars_fragment:Xo,lights_physical_fragment:qo,lights_physical_pars_fragment:Yo,lights_fragment_begin:Zo,lights_fragment_maps:$o,lights_fragment_end:Jo,logdepthbuf_fragment:Ko,logdepthbuf_pars_fragment:jo,logdepthbuf_pars_vertex:Qo,logdepthbuf_vertex:ec,map_fragment:tc,map_pars_fragment:nc,map_particle_fragment:ic,map_particle_pars_fragment:sc,metalnessmap_fragment:rc,metalnessmap_pars_fragment:ac,morphinstance_vertex:oc,morphcolor_vertex:cc,morphnormal_vertex:lc,morphtarget_pars_vertex:hc,morphtarget_vertex:uc,normal_fragment_begin:dc,normal_fragment_maps:fc,normal_pars_fragment:pc,normal_pars_vertex:mc,normal_vertex:gc,normalmap_pars_fragment:_c,clearcoat_normal_fragment_begin:xc,clearcoat_normal_fragment_maps:vc,clearcoat_pars_fragment:yc,iridescence_pars_fragment:Mc,opaque_fragment:Sc,packing:bc,premultiplied_alpha_fragment:Ec,project_vertex:Tc,dithering_fragment:wc,dithering_pars_fragment:Ac,roughnessmap_fragment:Rc,roughnessmap_pars_fragment:Cc,shadowmap_pars_fragment:Ic,shadowmap_pars_vertex:Pc,shadowmap_vertex:Lc,shadowmask_pars_fragment:Dc,skinbase_vertex:Uc,skinning_pars_vertex:Nc,skinning_vertex:Fc,skinnormal_vertex:Oc,specularmap_fragment:Bc,specularmap_pars_fragment:zc,tonemapping_fragment:kc,tonemapping_pars_fragment:Vc,transmission_fragment:Hc,transmission_pars_fragment:Gc,uv_pars_fragment:Wc,uv_pars_vertex:Xc,uv_vertex:qc,worldpos_vertex:Yc,background_vert:Zc,background_frag:$c,backgroundCube_vert:Jc,backgroundCube_frag:Kc,cube_vert:jc,cube_frag:Qc,depth_vert:el,depth_frag:tl,distanceRGBA_vert:nl,distanceRGBA_frag:il,equirect_vert:sl,equirect_frag:rl,linedashed_vert:al,linedashed_frag:ol,meshbasic_vert:cl,meshbasic_frag:ll,meshlambert_vert:hl,meshlambert_frag:ul,meshmatcap_vert:dl,meshmatcap_frag:fl,meshnormal_vert:pl,meshnormal_frag:ml,meshphong_vert:gl,meshphong_frag:_l,meshphysical_vert:xl,meshphysical_frag:vl,meshtoon_vert:yl,meshtoon_frag:Ml,points_vert:Sl,points_frag:bl,shadow_vert:El,shadow_frag:Tl,sprite_vert:wl,sprite_frag:Al},Y={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Cr={basic:{uniforms:vt([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:vt([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new ot(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:vt([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:vt([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:vt([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new ot(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:vt([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:vt([Y.points,Y.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:vt([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:vt([Y.common,Y.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:vt([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:vt([Y.sprite,Y.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:vt([Y.common,Y.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:vt([Y.lights,Y.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Cr.physical={uniforms:vt([Cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Mn=(1+Math.sqrt(5))/2,Bn=1/Mn,a0=[new C(-Mn,Bn,0),new C(Mn,Bn,0),new C(-Bn,0,Mn),new C(Bn,0,Mn),new C(0,Mn,-Bn),new C(0,Mn,Bn),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];var o0=new Float32Array(16),c0=new Float32Array(9),l0=new Float32Array(4);var h0={[Is]:Ps,[Ls]:Fs,[Us]:Os,[Ds]:Ns,[Ps]:Is,[Fs]:Ls,[Os]:Us,[Ns]:Ds};function Ir({shape:l,obj:e,group:t,box:n,ball:i,tube:s,shadow:r,cyl:a}){let c=new Qt,o=t(c),h=[],f=[],u=2304326,d=4084096,m=13490937,p=15068671,g=16776442,_=t(o,-.22,.951,.39);_.name="seat.driver",_.rotation.y=-.96,_.scale.setScalar(.62);function v(x,S,I){let T=l(x,()=>{let R=[],L=[];S.forEach(([A,X,B,W,ge],j)=>{for(let he=0;he<48;he++){let pe=Math.PI*2*he/48,ie=j*48+he,Me=j*48+(he+1)%48,ue=Ee=>Math.sign(Ee)*Math.pow(Math.abs(Ee),ge);R.push(A+B*ue(Math.cos(pe)),X,W*ue(Math.sin(pe))),j&&L.push(ie-48,ie,Me,Me,Me-48,ie-48)}});let F=new xt;return F.setAttribute("position",new Oe(R,3)),F.setIndex(L),F.computeVertexNormals(),F});e(o,T,I,0,0,0,.59)}r(c,0,0,3.55,1.71,.52),n(o,0,.345,0,4.92,.21,1.97,u,.1),v("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],p),v("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],u),n(o,.96,1.24,0,.72,.56,1.58,d,.17),n(o,-1.15,1.24,0,.26,.27,1.49,d,.106);for(let x of[-1,1]){s(o,[[-1.52,1.06,.78*x],[-1.14,1.46,.73*x],[-1.02,1.6,.72*x]],.043,u),s(o,[[.76,1.52,.72*x],[1.22,1.38,.76*x],[1.82,1.07,.78*x]],.047,u),s(o,[[-1.04,1.09,x*.89],[.02,1.09,x*.96],[1.27,1.1,x*.88]],.028,d),i(o,-1,1.13,x*1.05,.17,.077,.133,p);for(let S of[.12,1.15])n(o,S,.89,(S>1?1.026:1.081)*x,.24,.036,.034,d,.016);for(let S of[-1.62,1.61]){r(c,S,x,.63,.34,.68);let I=t(o,S,.486,x*1.02);h.push(I);let T=(R,L,b,F)=>{a(I,0,0,x*b,R,L,F).rotation.x=Math.PI/2};T(.482,.338,0,1382705),T(.372,.348,0,m),T(.332,.35,0,u);for(let R=0;R<10;R++){let L=t(I,0,0,x*.181);L.rotation.z=R*Math.PI/5,n(L,.177,0,0,.32,.074,.019,m).rotation.z=.22*x}T(.113,.39,0,d),T(.065,.4,0,g)}s(o,[[-2.56,.74,.4*x],[-2.47,.79,.69*x],[-2.21,.856,.9*x]],.081,u),s(o,[[-2.601,.781,.41*x],[-2.5,.837,.71*x],[-2.19,.917,.91*x]],.046,g),s(o,[[2.58,.77,.31*x],[2.48,.79,.69*x],[2.25,.84,.89*x]],.07,16075378)}s(o,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,u),s(o,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,d),s(o,Array.from({length:17},(x,S)=>[-.766+.07*Math.cos(S*Math.PI/8),1.42+.19*Math.cos(S*Math.PI/8),.485+.207*Math.sin(S*Math.PI/8)]),.04,u);for(let x of[-1,1])for(let S=0;S<4;S++)f.push(n(c,0,.014,x*1.63,.81,.018,.078,12172530,.009));return{seat:_,world:c,update(x){o.position.y=.016*Math.sin(x*8),o.rotation.z=.006*Math.sin(x*5);for(let S of h)S.rotation.z=6*x;f.forEach((S,I)=>{S.position.x=(I*1.72+x*2.89)%6.88-3.44,S.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(S.position.x))*2.3))})}}}var Ke=Math.PI,{sin:ee,cos:ct,abs:dn,pow:Ur}=Math,Pr=16755142,Rl=16741538,qi=16770444,un=1060458,Lr=(l,e)=>Math.sign(l)*Ur(dn(l),e),We=l=>Math.max(0,Math.min(l,1)),ri=(l,e,t,n=t)=>Math.exp(-((l/t)**2+(e/n)**2)),Dr=l=>(l=We(l),l*l*(3-2*l));function Nr({actors:l,group:e,obj:t,shape:n,shadow:i,view:s,rot:r,box:a}){let c={};function o(M,V,Q=0,re=0,ae=0){let y=new Qn;return y.name=V,y.position.set(Q,re,ae),M.add(y),c[V]=y,y}let h=o(l,"root"),f=o(h,"body"),u=o(f,"hips"),d=.00206;u.scale.setScalar(d);let m=o(u,"head",0,684,0),p=e(m,0,-684,0),g=o(u,"grip",0,289,335),_=e(g),v=e(u),x=[],S=[],I=[],T=[],R=new C,L=0;function b(M,V,Q,re=.26,ae=4){return t(M,n("courier"+L++,()=>V),Q,0,0,0,re,ae)}function F(M,V,Q,re,ae=.7,y=()=>0,U=.26,N=4){let D=V.map(()=>new C),P=V.map(k=>new C(...k)),H=Q.map(([k,z,q])=>{let J=P[z].clone().sub(P[k]).cross(P[q].clone().sub(P[k])).normalize();if(J.lengthSq())for(let $ of[k,z,q])D[$].add(J);return J});D.forEach(k=>k.normalize());let O=new Map;Q.forEach(([k,z,q,J],$)=>{if(!H[$].lengthSq())return;let te=J??re;O.has(te)||O.set(te,{pos:[],n:[],shade:[]});let{pos:Ae,n:se,shade:Re}=O.get(te);if((M===p||M===u)&&[k,z,q].some(xe=>P[xe].z>112)){let ne=function(oe,we,Le,ze){if(!ze){for(let[De,Te]of[oe,we,Le])Ae.push(De.x,De.y,De.z),se.push(Te.x,Te.y,Te.z),Re.push(We(y(De.x,De.y,De.z)));return}let nt=(De,Te)=>[De[0].clone().lerp(Te[0],.5),De[1].clone().lerp(Te[1],.5)],He=nt(oe,we),de=nt(we,Le),Ce=nt(Le,oe);ne(oe,He,Ce,ze-1),ne(we,de,He,ze-1),ne(Le,Ce,de,ze-1),ne(He,de,Ce,ze-1)},xe=[k,z,q].map(oe=>[P[oe],D[oe].clone().lerp(H[$],ae).normalize()]);ne(...xe,3);return}for(let xe of[k,z,q]){let ne=D[xe].clone().lerp(H[$],ae).normalize();Ae.push(...V[xe]),se.push(...ne.toArray()),Re.push(We(y(...V[xe])))}});for(let[k,{pos:z,n:q,shade:J}]of O){let $=new xt;$.setAttribute("position",new Oe(z,3)),$.setAttribute("normal",new Oe(q,3)),$.ao=J,b(M,$,k,k===un?.95:U,k===un?5:N)}}function A(M,V,Q,re,ae,y,U,N){let D=V.flat(),P=[],H=V[0].length;for(let O=0;O<V.length-1;O++)for(let k=0;k<H;k++){let z=O*H+k,q=O*H+(k+1)%H,J=q+H,$=z+H,te=U?.(k,O);(k+O)%2?P.push([z,q,J,te],[J,$,z,te]):P.push([z,q,$,te],[q,J,$,te])}F(M,D,P,Q,re,ae,y,N)}function X(M,V,Q,re=16,ae=1,y=.72,U,N=.25){let D=V.map(([P,H,O,k=0,z=0,q=0])=>Array.from({length:re},(J,$)=>{let te=($+q)*2*Ke/re;return[k+H*Lr(ee(te),ae),P,z+O*Lr(ct(te),ae)]}));A(M,D,Q,y,U,N)}function B(M,V,Q,re,ae,y,U,N,D=12,P=8,H=.68,O,k=.22,z=4){let q=Array.from({length:P+1},(J,$)=>{let te=Ke*($/P-.5);return Array.from({length:D},(Ae,se)=>{let Re=(se+$%2*.24)*2*Ke/D;return[V+ae*ct(te)*ee(Re),Q+y*ee(te),re+U*ct(te)*ct(Re)]})});A(M,q,N,H,O,k,void 0,z)}function W(M,V,Q,re,ae,y,U,N,D,P){let H=new vn(new cn(V.map(k=>new C(...k))),ae,Q,y,!1),O=Array.from({length:ae+1},(k,z)=>Array.from({length:y},(q,J)=>{let $=(z*(y+1)+J)*3;return Array.from(H.attributes.position.array.slice($,$+3))}));A(M,O,re,U,N,D,void 0,P)}let ge=i(h,.17,-.05,1.58,.72,.22,.002),j=i(h,0,0,1.01,.41,.36,.004);for(let M of[ge,j])M.form.col=5457273;X(p,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],Pr,16,.94,.77,(M,V,Q)=>.68*We((495-V)/108)+We(Q/120)*(.31*ri(dn(M)-198,V-664,99,98)+.09*ri(dn(M)-196,V-655,117,122)+.18*ri(M,V-524,96,24))+.17*ri(dn(M)-166,V-925,120,54),.37);for(let M of[-1,1]){let V=o(m,M<0?"earL":"earR",M*175,211,0),Q=e(V,-M*175,-895,0);S.push(V);let re=[],ae=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let N=0;N<11;N++){let P=function(H,O){let k=dn(H),z=Math.max(0,1-(k/.46)**2),q=1-k**1.54,[J,$,te,Ae]=[[776,169,177,121],[936,172,166,130],[998+q*61,166,159,124],[1030+q*99,159,153,117],[1041+(k<.5?117+26*z:72*q),154,146,112],[1054+q*154,151,144,106],[1176+q*97,142,117,84],[1276+q*39,135,86,62],[1347+q*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][N],se=[1,1,.92,.72,.405,1,1,1,1,1,1][N],Re=H*(k<.51?se:1);return[M*($+te*Re),J,18+(O?-1:1)*Ae*Ur(Math.max(0,1-Re*Re),.41)+(O?0:9*z*(N<5))]},D=[];for(let H of ae)D.push(P(H,!1));for(let H of ae.slice(1,-1).reverse())D.push(P(H,!0));re.push(D)}A(Q,re,Pr,.77,(N,D,P)=>.35*We((92-dn(N))/90)*We((1200-D)/180)+.09*We((960-D)/60),.21,(N,D)=>D>=5?Rl:D<4&&N>=3&&N<7?qi:16755400);let y=e(p,M*193,674,339);y.rotation.y=M*.305,I.push(y);let U=[];for(let N=0;N<=22;N++){let D=Ke*(N/22-.5),P=(M<0?-.29:-.54)*ct(D),H=[];for(let O=0;O<32;O++){let k=O<7?-Ke/2+(P+Ke/2)*O/7:O<18?P+(Ke/2-P)*(O-7)/11:Ke/2+Ke*(O-18)/14;H.push([94*ct(D)*ee(k),96*ee(D),54*ct(D)*ct(k)])}U.push(H)}A(y,U,qi,.035,(N,D,P)=>.28*We(1-P/28),.31,N=>N<7||N>24?qi:un)}let he=e(p,0,535,352);W(he,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,un,32,10,.08,()=>0,.53,5);for(let M of[-1,1])B(he,M*83,18,-7,13.5,13.5,13.5,un,12,9,.04,()=>0,.53,5);X(u,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(M,V,Q)=>.7*We((V-237)/180)+.33*ri(M,V-259,193,116)*We(Q/80)+.16*We((115-V)/48));for(let M of[-1,1]){let V=o(u,M<0?"footL":"footR",M*108,0,0);T.push(V),X(V,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(N,D,P)=>We(D/117)*.65+.31*We(1-D/23)),i(h,M*108*d,.08,.239,.276,.69,.006).form.col=6698325;let Q=o(u,M<0?"shoulderL":"shoulderR",175*M,333,38);x.push(Q);let re=o(Q,M<0?"pawL":"pawR",57*M,-157,30);X(Q,[[-204,0,0,57*M,31],[-167,59,61,63*M,32],[-123,66,65,53*M,27],[-65,59,57,35*M,14],[-5,47,54,4*M,0],[26,0,0,0,-5]],16751552,11,.94,.71,(N,D,P)=>.42*We((D+75)/93)),B(re,5*M,-15,7,60,56,61,16751552,11,7,.68);let ae=e(v),y=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],U=y.map(([N,D,P,H],O)=>{let[k,,z]=y[Math.max(0,O-1)],[q,,J]=y[Math.min(O+1,y.length-1)],$=Math.atan2(q-k,J-z);return Array.from({length:10},(te,Ae)=>{let se=Ae*Ke/5;return[M*(N+H*ct(se)*ct($)),D+H*ee(se),P-H*ct(se)*ee($)]})});A(ae,U,16751037,.74,(N,D,P)=>.38*We((210-P)/130)+.06*We((247-D)/57))}let ie=16774388,Me=16775927,ue=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],Ee=[...ue,...ue.map(([M,V])=>[M,V,-14])],Xe=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let M=0;M<4;M++){let V=(M+1)%4;Xe.push([V,M,M+4],[V,M+4,V+4])}F(_,Ee,Xe,ie,1,(M,V)=>.054+.09*We(-V/120),.12);for(let M=0;M<6;M++){let V=82+M*2.35;F(_,[[-141,V,1+M],[0,V-114,1+M],[141,V,1+M],[141,V+3,1+M],[-141,V+3,1+M]],[[0,1,2],[0,2,3],[0,3,4]],ie,1,()=>.078+M*.048,.05)}F(_,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],Me,1,()=>0,.29);let Fe=o(u,"tail",0,122,-139),je=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([M,V,Q,re,ae,y])=>Array.from({length:12},(U,N)=>{let D=N*Ke/6;return[M+re*ct(D),V+ae*ct(D),Q+y*ee(D)]}));A(Fe,je,16354229,.69,(M,V)=>.38*We((276-M)/160)+.08*We((V-460)/70)*We((620-V)/90),.26,st);function st(M,V){return V>=10?qi:16354229}let Ie=o(g,"book");for(let M of[-1,1]){let V=e(Ie,M*71,0,0);if(V.rotation.y=-M*.29,a(V,0,0,0,145,183,28,16774631,7),a(V,0,0,16,151,194,10,8485853,4),a(V,0,0,22,125,165,3,12171007,4),M===1){a(V,0,16,25,69,43,3,16775151);for(let Q of[-1,1])a(V,Q*17,25,28,41,6,4,15169966).rotation.z=Q*.55}}a(Ie,0,0,3,19,193,39,6773416,7);let Ze=[[],[]];for(let M=0;M<2;M++)for(let V of[-1,1]){let Q=e(p,V*193,670,357);Q.rotation.y=V*.38;let re=M?29:-14;W(Q,[[-78,0,0],[-48,re*.74,8],[0,re,12],[48,re*.74,8],[78,0,0]],13,un,12,8,.1,()=>0,.4,5);for(let ae of[-78,78])B(Q,ae,0,0,13,13,13,un,9,6,.2,()=>0,.4,5);Ze[M].push(Q)}let ce=o(p,"jaw",0,524,364);B(ce,0,0,0,43,43,16,un,16,10,.15,()=>0,.36,5);let $e=e(ce);B($e,0,-20,14,25,12,5,16744611,14,8,.21);let ke=o(g,"cup"),tt=[];X(ke,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),B(ke,0,62,0,109,4,98,11359035),W(ke,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let M of[-1,1])B(ke,15*M,0,113,13,35,6,16776410);for(let M=0;M<3;M++){let V=e(ke);B(V,0,0,0,13,16,13,16774893,7,6),tt.push(V)}let ht=new Map([["letter",_],["book",Ie],["cup",ke]]),Pe=e(h);for(let M of[-1,1]){let V=e(Pe);V.rotation.z=M*Ke/4,B(V,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}B(Pe,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let mt=Array.from({length:5},()=>{let M=e(Pe);return B(M,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),M}),lt=e(h);for(let M of[-1,1]){let V=e(lt);V.rotation.z=-M*.73,B(V,M*.037,0,0,.083,.145,.066,16733845)}let Ve=e(Ie);a(Ve,70,0,-17,139,177,4,16773055,1);function gt(M,V){if(ht.has(M))throw Error("Duplicate prop");g.add(V),ht.set(M,V)}function Ht(M,V,Q,re,ae,y,U={}){let N=U.ride,D=re||N?{face:U.face||"neutral",prop:U.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:N?"ride":"pose",grip:U.prop&&U.prop!=="none"?1:0,release:0,offer:0}:U.life,{nap:P=0,stretch:H=0,eager:O=0,play:k=0,swat:z=0,hop:q=0,rest:J=0,groom:$=0,sip:te=0,tea:Ae=0,friend:se=0,extra:Re=0,check:xe=0}=D,ne=D.pet||0,oe=ee(2.17*M+.21*ee(M*.71)),we=Math.pow(Math.max(0,ct(M*2.5+.47*ee(M*2.2))),19),Le=$*(.56+.42*ee(7.31*J)),ze=P*(.72+.27*ee(J*1.72)),nt=q+.06*Re*(1+ee(M*13)),He=k*(1-D.focus);Pe.visible=He>.01,Pe.position.set(1.42*D.track||0,1.06+.57*ct(J*2.34)+z*.44,1.07),Pe.scale.setScalar(.03+He*(.96+.16*ee(M*9))),Pe.rotation.z=.36*ee(M*3),mt.forEach((le,rt)=>{let Et=(rt*.2+M*1.32)%1;le.position.set(.31*ee(7*rt)*Et,-.42*Et,.31*ct(7*rt)*Et),le.scale.setScalar(ee(Et*Ke))}),lt.visible=!re&&y<1.54&&y>.01,lt.position.set(-.93+.13*ee(y*4),1.85+y*.66+.15*ne*ee(4*M),.69),lt.scale.setScalar(Math.max(.001,ee(Ke*We(y/1.54)))*(1+Re*.45)),tt.forEach((le,rt)=>{let Et=(rt/3+M*.71)%1;le.position.set(53*ee(rt*4+Et*1.4),84+Et*143,84+Et*31),le.scale.setScalar(.01+ee(Et*Ke))}),Ve.rotation.y=-Ke*Dr((J-2.23)/.91),Ve.visible=D.read>.5&&J>2.23&&J<3.14;let{action:de,read:Ce,offer:De,release:Te,speed:Ft,stride:Ct,headTurn:tn}=D,Ye=ee(Ke*We(y/1.18))**2,E=ee(Ke*We(y/.54)),w=re?M*.8:M*1.8,G=ee(w*1.53),K=re?.3:1,Z=ne||y<1.1?"happy":D.face,_e=Z==="curious",me=Z==="sleepy",Se=Z==="talk",Qe=Z==="surprise",Je=Z==="happy",Wt=!(re&&U.fixed)&&(re?dn(ee((M+1.3)*.933))<.067:D.blink),En=Je||me||Wt,Ue=ee(Ct)*Ft*(1-D.focus);h.position.set(D.x,0,D.z),h.rotation.y=D.yaw,f.position.set(.041*Ue+.034*O*ee(J*7),.14*E+.045*dn(Ue)+nt,0),u.scale.y=d*(1+(re?0:.008*oe)+.072*H-.055*P-.06*q),u.position.y=-.025*P,f.rotation.z=-.049*Ue;for(let le=0;le<2;le++){let rt=2*le-1;T[le].position.z=N?142:Ue*rt*97+P*108,T[le].position.y=N?43:P*24+(1-D.focus)*Ft*Math.max(0,rt*ct(Ct))*78,T[le].rotation.x=N?-.62:.31*rt*Ue-P*.59,x[le].scale.y=1+.34*H+.22*z,x[le].position.z=38+74*H+55*z,x[le].rotation.x=N?-1.44:.54*rt*Ue+.07*ee(w+le)-.13-1.13*H-.89*z-.75*xe*(.75+.25*ee(J*9+le*Ke))-(le?1.51*$:0)-.45*P,x[le].rotation.z=rt*(.05+.046*ee(w+le)+1.05*H+.42*O+(le?1.03*z+1.17*se+.62*$+.66*Le+1.75*Ye+.65*Number(Se):.25*Ye)),I[le].visible=!En,I[le].scale.set(Qe?1.04:1,Qe?1.14:_e&&le===0?.9:1,1),Ze[0][le].visible=En&&!Je,Ze[1][le].visible=Je,S[le].rotation.z=rt*(.03*ee(w*1.13+le)*K+.12*Ye-.06*Number(Qe)+.12*Number(me)+.21*we*(le?.4:1)+.13*P+.15*H+.16*ne-.086*z)}m.position.y=684+5*G*K-46*ze+15*H+3*oe*K,m.rotation.set((re?0:N?-.12:-.303)+K*.029*ee(w)+.19*Ce-.2*(D.stars||0)+.26*ze-.19*H-.092*te-.17*He*ct(J*2.34)+.18*He+.12*Le+.047*se*ee(J*9)+.1*Number(me)+.031*Number(Se)*ee(7*w)-.1*Ye,tn+K*(.11-.08*P)*ee(w*.71)+.065*Ce*ee(w*1.75)+.18*$,K*.042*ee(w*.9)+.17*Ye+.15*Number(_e)-.105*Number(me)-.19*ze-.1*z-.14*Le+.19*ne*ee(4*M)),Fe.visible=!N,Fe.rotation.x=K*(.117-.085*P)*ee(w*1.3-.4)-.092*Ue+.16*P,Fe.rotation.z=K*.047*ee(w)+.16*Ye+.086*Ue-.31*P+.08*H+.14*O*ee(J*6.3)+.14*z,Fe.rotation.y=.13*K*ee(w*.72)+.14*we+.19*He*ee(J*4)-.32*P,he.visible=!Qe&&H<.65,he.scale.set(Je?1.1:1,Se?.79:1,1),ce.visible=Qe||Se||H>.65,ce.position.y=Qe||H>.65?534:504,ce.scale.set(Qe?.77:1,Qe?.94:H>.65?H:.37+.33*(1+ee(M*16+ee(M*5))),1),$e.visible=Se;let it=D.grip>.12&&!N;for(let le of x)le.visible=!it;v.visible=it,g.visible=it;for(let[le,rt]of ht)rt.visible=le===D.prop;let Gt=4*G*K+22*Ye+28*De+22*Ce+96*te;return v.position.y=Gt,g.position.set(0,289+Gt+Te*112+156*ee(Te*Ke),335+Te*176+20*Ce+103*te),g.rotation.x=-.24*ee(Te*Ke)-.17*Ce-.29*te,g.scale.setScalar(Math.max(.001,D.grip*(1-.48*Te)*(1-Dr((Te-.88)/.12)))),j.scale.x=1.02-E*.26-q*.6+.13*P,h.children.forEach(le=>{le.form?.mode===3&&(le.visible=!N)}),D}return{scene:h,unit:d,tick:Ht,joints:c,attach:gt,anchor(M){return R.set(0,312,0).applyMatrix4(m.matrixWorld).applyMatrix4(s),{front:r.elements[2]*h.position.x+r.elements[10]*h.position.z>.22,x:.5+R.x/M,y:.5-R.y/M*852/736,r:1.03/M,h:1.31/M}}}}var ai=new C;function Nt(l,e,t,n,i,s){let r=2*Math.PI*i/4,a=Math.max(s-2*i,0),c=Math.PI/4;ai.copy(e),ai[n]=0,ai.normalize();let o=.5*r/(r+a),h=1-ai.angleTo(l)/c;return Math.sign(ai[t])===1?h*o:a/(r+a)+o+o*(1-h)}var Yi=class l extends xn{constructor(e=1,t=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new C,o=new C,h=new C(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,p=new C,g=.5/r;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(c.fromArray(f,_),o.copy(c),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),f[_+0]=h.x*Math.sign(c.x)+o.x*s,f[_+1]=h.y*Math.sign(c.y)+o.y*s,f[_+2]=h.z*Math.sign(c.z)+o.z*s,u[_+0]=o.x,u[_+1]=o.y,u[_+2]=o.z,Math.floor(_/m)){case 0:p.set(1,0,0),d[v+0]=Nt(p,o,"z","y",s,n),d[v+1]=1-Nt(p,o,"y","z",s,t);break;case 1:p.set(-1,0,0),d[v+0]=1-Nt(p,o,"z","y",s,n),d[v+1]=1-Nt(p,o,"y","z",s,t);break;case 2:p.set(0,1,0),d[v+0]=1-Nt(p,o,"x","z",s,e),d[v+1]=Nt(p,o,"z","x",s,n);break;case 3:p.set(0,-1,0),d[v+0]=1-Nt(p,o,"x","z",s,e),d[v+1]=1-Nt(p,o,"z","x",s,n);break;case 4:p.set(0,0,1),d[v+0]=1-Nt(p,o,"x","y",s,e),d[v+1]=1-Nt(p,o,"y","x",s,t);break;case 5:p.set(0,0,-1),d[v+0]=Nt(p,o,"x","y",s,e),d[v+1]=1-Nt(p,o,"y","x",s,t);break}}static fromJSON(e){return new l(e.width,e.height,e.depth,e.segments,e.radius)}};var yt=Math.PI,ve=Math.sin,kt=Math.cos,Gs=Math.abs,Rt=16775675,Zi=16772538;var Ws=2105425,Fr={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function Cl(l,e){let t=Fr[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((h,f)=>s.addColorStop(f/3,h)),i.fillStyle=s,i.fillRect(0,0,512,512);let r=8578,a=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296;function c(h,f,u,d){let m=i.createRadialGradient(h,f,0,h,f,u);m.addColorStop(0,d),m.addColorStop(1,"transparent"),i.fillStyle=m,i.fillRect(h-u,f-u,2*u,2*u)}i.globalCompositeOperation="lighter";for(let h=0;h<(e==="late"?90:e==="night"?165:63);h++){let f=a()*512;c(f,396-.51*f+100*(a()+a()-1),a()*73+12,"#fa62bc20")}for(let h=0;h<560;h++){let f=512*a(),u=512*a(),d=a()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+a()*.68)+")",i.beginPath(),i.arc(f,u,d,0,yt*2),i.fill(),h%29===0&&(c(f,u,17,"#e5a2ffad"),i.fillRect(f-6,u-1,12,2),i.fillRect(f-1,u-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let o=i.createLinearGradient(0,-48,0,46);o.addColorStop(0,"#fff7dc"),o.addColorStop(.55,"#ffb4e3"),o.addColorStop(1,"#9870ed"),c(0,0,96,"#ffbfed99"),i.fillStyle=o,i.beginPath(),i.arc(0,0,44,0,2*yt),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,yt+1),i.stroke(),new Uint8Array(l.memory.buffer,l.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function Or(l){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new fe,r=new _t,a="",c=hi(),o=0,h=0,f=new Float32Array(n,t.contact(),24e4),u=new Map,d=new Float32Array(n,t.geometry(),24e4*6),m=new Uint32Array(n,t.tris(),6e5);function p(y,U){if(u.has(y))return u.get(y);let N=U(),D=N.attributes.position,P=N.attributes.normal,H={v:o,n:D.count,t:h,count:N.index?.count||D.count};if(o+H.n>24e4||h+H.count>6e5)throw Error("Room geometry capacity exceeded");for(let O=0;O<D.count;O++,o++)d.set(D.array.subarray(O*3,O*3+3),o*6),d.set(P.array.subarray(O*3,O*3+3),o*6+3),N.ao&&(f[o]=N.ao[O]);if(N.index)m.set(N.index.array,h);else for(let O=0;O<H.count;O++)m[h+O]=O;return h+=H.count,u.set(y,H),H}function g(y,U=0,N=0,D=0){let P=new Qt;return y.add(P),P.position.set(U,N,D),P}function _(y,U,N,D,P,H,O=.16,k=0){let z=new zt;return y.add(z),z.position.set(D,P,H),z.form={...U,col:N,gloss:O,mode:k},z}function v(y,U,N,D,P,H,O,k,z=0,q=.24){let J=z?p([P,H,O,z].join(","),()=>new Yi(P,H,O,1,z)):p("box",()=>new xn),$=_(y,J,k,U,N,D,q);return z||$.scale.set(P,H,O),$}function x(y,U,N,D,P,H,O,k,z=.22){let q=_(y,p("egg",()=>new On(1,20,14)),k,U,N,D,z);return q.scale.set(P,H,O),q}function S(y,U,N,D,P=.25){let H=p(JSON.stringify(U)+"r"+N,()=>new vn(new cn(U.map(O=>new C(...O))),Math.max(8,U.length*2),N,7,!1));return _(y,H,D,0,0,0,P)}function I(y,U,N,D,P,H,O,k=P){let z=_(y,p("c"+k/P,()=>new ei(1,k/P,1,24)),O,U,N,D);return z.scale.set(P,H,P),z}let T=(y,U,N)=>{let D=Math.min(1,Math.max(0,(y-U)/(N-U)));return D*D*(3-2*D)},R=(y,U,N,D,P)=>T(y,U,N)-T(y,D,P),L=(y,U,N)=>y+Math.atan2(ve(U-y),kt(U-y))*N,b=(y,U,N,D,P,H=.4,O=.018)=>{let k=_(y,p("shadow",()=>new ii(2,2).rotateX(-yt/2)),10037113,U,O,N,H,3);return k.scale.set(D,1,P),k},F=new Qt,A=new Qt,X=g(F,-2.87,0,0),B=g(F,0,0,-2.87),W=g(F,-2.87,0,0),ge=g(F,0,0,-2.87);W.rotation.y=yt/2,X.rotation.y=yt/2;let j=g(F);v(j,0,-.16,0,6.07,.3,6.07,16351941,.075,.8);for(let y=0;y<8;y++)for(let U=0;U<8;U++)v(j,(y-3.5)*.75,-.036,(U-3.5)*.75,.748,.073,.748,(y+U)%2?16750278:16756441,.022,.36);for(let y of[-1,1]){for(let U of[-.258,-.042])v(j,0,U,3.028*y,5.97,.019,.014,16771326),v(j,3.028*y,U,0,.014,.019,5.97,16771326);for(let U=1;U<8;U++)v(j,(U-4)*.75,-.15,3.032*y,.012,.22,.012,16767487),v(j,3.032*y,-.15,(U-4)*.75,.012,.22,.012,16767487)}function he(y,U,N,D,P,H){let O=g(y,U,N,D);v(O,0,0,0,P,P,P,H,.04,.77);for(let k of[-1,1])for(let z of[-1,1])v(O,0,k*P/2,z*P/2,P,.018,.018,16772863),v(O,k*P/2,0,z*P/2,.018,P,.018,16772863),v(O,k*P/2,z*P/2,0,.018,.018,P,16772863);return O}let pe=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([y,U,N],D)=>he(A,y,-.75,U,N,D%2?15112935:11841532));v(j,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function ie(y,U,N,D,P,H,O=!1){let k=g(y,U,0,0),z=Array.from({length:33},(te,Ae)=>[N*.5*kt(Ae*yt/32),D+P*ve(Ae*yt/32),0]),q=p("arch"+N,()=>{let te=new xt,Ae=[],se=[];for(let Re=0;Re<z.length;Re++){let[xe,ne]=z[Re];if(Ae.push(xe/N,-.5,0,xe/N,ne/(D+P)-.5,0),Re){let oe=2*Re;se.push(oe-2,oe-1,oe,oe,oe-1,oe+1)}}return te.setIndex(se),te.setAttribute("position",new Oe(Ae,3)),te.computeVertexNormals(),te});_(k,q,H,0,(D+P)/2,0,.08,O?2:1).scale.set(N,D+P,1);let $=[[N/2,.01,0],[N/2,D*.88,0],...z,[-N/2,D*.88,0],[-N/2,.01,0]];if(S(k,$,.105,O?9864174:15434689,.68),S(k,$,.043,O?15782655:16766185,.55).position.z=.088,S(k,$,.023,Rt,.15).position.z=.124,!O){for(let te of[-1,0,1]){let Ae=D+P*Math.sqrt(1-te*te*.31);v(k,te*N*.277,Ae/2,.03,.061,Ae,.075,14385595,.016),v(k,te*N*.277,Ae/2,.075,.022,Ae,.015,16774907)}v(k,0,D*.94,.05,N,.062,.075,14189765,.012),v(k,0,D*.94,.09,N,.02,.02,Rt)}v(k,0,.12,.1,N+.14,.19,.25,16754644,.038)}ie(X,.36,4.63,2.31,1.09,16767981),ie(B,.12,3.65,2.05,1.47,5652906,!0);for(let[y,U,N]of[[X,-2.39,1],[B,2.48,.95],[B,-2.44,.84]])v(y,U,.49,0,N,.97,.11,16760031,.035,.59),v(y,U,.97,0,N,.055,.15,16772351,.018,.75);let Me=g(X,1.19,.02,.37);v(Me,0,1.01,0,2.09,2,.51,13588376,.05);for(let y of[1.37,2.03,.71])v(Me,0,y,.02,2.18,.072,.62,16755924,.022);for(let y=0;y<11;y++)for(let U of[0,1]){let N=.35+.19*Gs(ve(y*4+U));v(Me,-.89+y*.174,.75+U*.66+N*.5,.29,.146,N,.22,[14385339,16225731,11113179,16761565,16764060][(y+U*3)%5],.013),v(Me,-.89+y*.174,.84+U*.66,.405,.116,.025,.016,16772341)}let ue=g(W,.58,0,1.09);b(ue,0,0,1.75,.91,.55),v(ue,0,.43,-.51,2.63,.94,.37,16082590,.16),v(ue,0,.29,0,2.64,.36,1.04,15160727,.13);for(let y of[-1,1]){v(ue,y*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,v(ue,y*.52,.53,.05,1.03,.25,.92,16751300,.11),v(ue,y*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let U of[-1,1])I(ue,y*1.03,.095,U*.37,.071,.19,13587357)}v(ue,.68,.88,-.09,.57,.52,.24,Zi,.116).rotation.z=.25;let Ee=g(X,-1.76,0,.49);b(Ee,0,0,.64,.57),I(Ee,0,.35,0,.36,.66,12100078,.26),I(Ee,0,.65,0,.38,.074,16569850),I(Ee,0,.69,0,.31,.024,7627949);for(let y=0;y<9;y++)I(Ee,0,.76+y*.17,0,.09,.17,y%2?7625640:8877254,.128);for(let y=0;y<12;y++){let U=g(Ee,0,2.12,0);U.rotation.y=y*2.4;let N=[],D=[];for(let P=0;P<=9;P++){let H=P/9,O=.158*ve(H*yt)**.74,k=.62*ve(2.9*H)+H*(y%2?.47:-.28),z=H*(y%2?.66:1.02);if(N.push(z,k,-O,z,k+.55*O,0,z,k,O),P)for(let q=0;q<2;q++){let J=P*3+q;D.push(J-3,J-2,J,J,J-2,J+1)}}_(U,p("leaf"+y%2,()=>{let P=new xt;return P.setAttribute("position",new Oe(N,3)),P.setIndex(D),P.computeVertexNormals(),P}),[11573990,9476325,9073100][y%3],0,0,0,.47)}let Xe=g(ge,.74,0,.68);b(Xe,0,0,1.43,.68,.42);for(let y of[-.86,.86])for(let U of[-.31,.31])v(Xe,y,.47,U,.11,.93,.11,14844866,.03);v(Xe,0,.96,0,2.13,.15,1.04,16755418,.065);let Fe=g(Xe,.23,1.08,-.12);Fe.rotation.y=-.22,v(Fe,0,.02,0,.64,.14,.52,14128601,.05),v(Fe,0,.54,0,1.08,.93,.65,16767983,.12,.6),v(Fe,0,.56,.33,.91,.72,.07,6769042,.034),v(Fe,0,.56,.37,.8,.6,.04,5723834,.02),v(Fe,0,.56,.396,.4,.26,.014,16770796);for(let y of[-1,1])v(Fe,y*.094,.626,.408,.235,.026,.018,16739751).rotation.z=y*.58;v(Xe,.2,1.073,.34,.94,.081,.3,Rt,.03);for(let y=0;y<9;y++)for(let U=0;U<3;U++)v(Xe,-.183+y*.095,1.12,.248+U*.091,.08,.024,.071,16230870);v(Xe,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let y of[-1,1])v(Xe,y*.44,.68,-.417,.83,.31,.06,16758486,.025),x(Xe,y*.44,.68,-.459,.059,.059,.039,Zi,.74);for(let y=-2;y<=2;y++)v(Fe,y*.096,.6,-.329,.036,.28,.02,11306680,.009);let Vt=g(F,-2.39,.01,-2.33);b(Vt,0,0,.75,.74);for(let y=0;y<3;y++){let U=g(Vt,0,y*.129+.076,0);U.rotation.y=.17*y,v(U,0,0,0,.67,.113,.74,[11766998,16745388,8360427][y],.023),v(U,-.02,0,0,.66,.066,.746,Rt)}let je=g(F,2.44,.016,2.44);je.rotation.y=-2.36,b(je,0,0,.52,.43),I(je,0,.048,0,.22,.09,15492522),I(je,0,.275,0,.056,.48,12160987),v(je,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let y of[-1,1]){v(je,0,.66,y*.196,.306,.193,.021,Rt,.01);for(let U of[-1,1])v(je,U*.077,.705,y*.21,.189,.02,.014,16738721).rotation.z=U*.54}v(je,0,.892,0,.415,.018,.07,8597870,.009);let st=g(A,2.661,.673,2.254);st.rotation.y=-2.36;let Ie=g(st);I(Ie,0,.227,0,.022,.45,9981842),v(Ie,.099,.422,0,.24,.152,.025,16736409,.012),x(Ie,0,0,0,.065,.065,.06,Zi);let Ze=Array.from({length:9},(y,U)=>{let N=g(A);for(let D=0;D<2;D++)x(N,0,0,0,.027,.117,.026,U%3?16774845:Rt).rotation.z=D*yt/2;return N}),ce=g(X,1.72,0,.88);I(ce,0,2.8,0,.022,1.02,11299753),I(ce,0,2.45,0,.11,.12,16755320);let $e=g(A,-1.99,2.18,-1.72);x($e,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let ke=g(A,.97,2.4,-2.13);v(ke,0,0,0,.46,.29,.04,16774652,.018);for(let y of[-1,1])v(ke,y*.11,.06,.027,.26,.03,.02,16206492).rotation.z=y*.59;let tt=Array.from({length:3},()=>{let y=g(A);for(let U of[-1,1])v(y,0,.092*U,0,.18,.044,.045,16773286,.018);return v(y,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,y});function ht(y,U,N,D,P,H){let O=g(A,U,0,N);O.scale.setScalar(D);let k=b(O,0,0,1.28,.91,.52,.035);b(O,0,0,.64,.41,.56,.042);let z=g(O),q=g(z,0,1.23,.02),J=[],$=[],te=[],Ae=[],se=y===1,Re=y===2,xe=y===3;x(q,0,0,0,.79,.6,.572,P,.26);let ne=g(z,0,.39,-.19);xe?(x(ne,.63,.19,0,.27,.56,.26,P).rotation.z=-.79,x(ne,.94,.51,0,.213,.267,.204,Rt).rotation.z=-.79):x(ne,.04,.1,-.26,.245,.245,.245,Rt),x(z,0,.49,0,.43,.49,.35,P),x(z,0,.48,.21,.308,.34,.18,Rt);let oe=g(q,0,-.178,.552);x(q,0,-.141,.507,xe?.31:.237,.178,.092,Rt),x(oe,0,.102,.048,.068,.043,.031,Ws),oe.position.z+=.052,S(oe,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,Ws,.04);let we=x(oe,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let de of[-1,1]){let Ce=g(q,(Re?.561:se?.304:.37)*de,.345,0);if(Ae.push(Ce),Re)x(Ce,0,.065,0,.263,.251,.168,P),x(Ce,0,.074,.083,.174,.157,.104,H);else if(se)x(Ce,0,.414,0,.215,.592,.153,P),x(Ce,0,.448,.07,.127,.438,.104,H);else{let Ft=p("pointed",()=>{let Ye=new On(1,16,14),E=Ye.attributes.position;for(let w=0;w<E.count;w++){let G=1-.51*E.getY(w);E.setX(w,E.getX(w)*G),E.setZ(w,E.getZ(w)*G)}return Ye.computeVertexNormals(),Ye});_(Ce,Ft,P,0,.229,0,.16).scale.set(.274,xe?.462:.602,.219),_(Ce,Ft,H,0,.208,.12,.1).scale.set(.163,xe?.316:.39,.125)}let De=g(q,.298*de,.044,.51);De.rotation.y=de*.282,te.push(De),x(De,0,0,.036,.086,.126,.064,Ws,.13),x(De,-.032,.053,.095,.024,.026,.014,Rt,.03).form.mode=1,x(q,.48*de,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=de*.57,J.push(x(O,.235*de,.106,.093,.175,.114,.206,P));let Te=g(z,de*.34,.59,.175);$.push(Te),x(Te,0,-.101,.085,.124,.188,.153,P).rotation.x=-.28,xe&&x(Te,0,-.19,.141,.111,.099,.125,Rt)}if(se){for(let de of[-1,1])x(q,.407+de*.106,.499,.211,.134,.105,.061,6414299).rotation.z=de*.43;x(q,.407,.499,.277,.075,.072,.046,Zi)}Re&&(I(z,0,.698,0,.433,.146,8940772),v(z,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let Le=new C,ze=Re?Array.from({length:3},(de,Ce)=>{let De=g(A);return x(De,0,0,0,.079,.079,.075,12312575,.74),x(De,-.029,.042,.053,.019,.019,.019,Rt),De}):[],nt=-1,He=0;return{root:O,point:Le,tick(de,Ce,De){let Te=de*(1.95+y*.21)+y*1.7,Ft=ve(de*.94+y*2.11),Ct=ve(Te*1.24),tn=Math.max(0,kt(Te*.91))**8*(Ce?.135:.057);He+=(Number(Ce)-He)*(1-Math.exp(-8*Math.max(0,Math.min(.25,de-nt)))),nt=de;let Ye=de%42,E=Re?R(Ye,6,7.8,17,19)*(1-He):0,w=xe?R(Ye,3,5,14,16):0,G=xe?R(Ye,5,5.6,13.4,14):0,K=se?R(Ye,22,24,31,33):0,Z=se?R(Ye,2,4.5,10.5,13)+R(Ye,25,27,30,32):0,_e=se?ve(yt*Z):xe?ve(yt*w):0,me=_e*Math.abs(ve(7*de))*(se?.31:.12),Se=Re?ue.scale.y*.65:0;O.position.set(U+.048*Ft+(se?.38*Z:xe?-.64*w:0),Se,N+.042*kt(de*1.05+y*2.11)-(se?.52*Z:xe?.39*w:0));let Qe=-De+.47*ve(De+.69813)*(1-He)+ve(Te*.65)*.17+(se?.29:xe?-.21:0),Je=xe?R(Ye,2.3,3.3,13.9,14.9):0,pn=xe?Je:se?K:.64*E;O.rotation.y=L(Qe,xe?3.4:se?2.86:1.1,pn*(1-He));let Wt=E*.18;z.position.y=.02+.025*Ct+tn+me-Wt,q.rotation.x=-.365+.054*ve(Te*1.38)+.062*He*ve(Te*3)+E*.53+.18*G-.32*K,q.rotation.y=.13*kt(Te*.96)+ve(de*2.2)*.13*G,q.rotation.z=.065*Ct+.29*E;let En=Gs(ve(de*.864+y*1.472+.51));for(let Ue=0;Ue<2;Ue++){let it=Ue*2-1;te[Ue].scale.y=Math.max(.069,Math.min(1,En*13+.055)*(1-E)),Ae[Ue].rotation.z=it*(se?-.21:xe?-.31:-.082)+.075*ve(Te*1.72+it)+it*(me*.87+E*.12),$[Ue].rotation.z=it*(.25+.16*Ct+He*(1+.65*ve(3*Te))+me),$[Ue].rotation.x=-G*(1.89+.48*ve(de*10+Ue*yt)),$[Ue].position.y=.59+.51*G,J[Ue].position.y=.112+tn+me+.05*Math.max(0,it*ve(Te*1.78))+.09*_e*Math.max(0,it*ve(de*9)),J[Ue].position.z=.093+Wt+.144*_e*it*kt(de*9)}for(let Ue=0;Ue<ze.length;Ue++){let it=ze[Ue],Gt=(de*.57+Ue/3)%1;it.visible=E>.05,it.position.copy(O.position),it.position.y+=1.19+.81*Gt,it.position.x+=.44+.14*ve(4*Gt),it.position.z+=.39,it.scale.setScalar((.58+Gt)*E*ve(yt*Gt))}ne.rotation.z=.19*Ct,ne.rotation.y=.35*ve(Te*.98),we.scale.y=.006+He*(.042+.032*ve(de*18)),k.scale.x=1.02-tn-me*.64},anchor(){return Le.set(0,.62,0).applyMatrix4(q.matrixWorld).applyMatrix4(Pe),{front:mt.elements[2]*O.position.x+mt.elements[10]*O.position.z>.35,x:.5+Le.x/M,y:.5-Le.y/M*852/736,r:D/M,h:D*(se?1.33:1.08)/M}}}}let Pe=new _t,mt=new _t,lt=l.getContext("2d",{alpha:!1}),Ve=Nr({actors:A,group:g,obj:_,shape:p,shadow:b,view:Pe,rot:mt,box:v}),gt,Ht=[Ve,ht(1,-1.34,2.25,.743,16774117,16754877),ht(2,-1.54,-.21,.785,7459327,12363004),ht(3,2.13,-.94,.81,16751173,16769968)],M=9.25,V="",Q,re=[];function ae(y){y.updateMatrixWorld(!0),y.traverseVisible(U=>{if(!U.form)return;let{v:N,n:D,t:P,count:H,col:O,gloss:k,mode:z}=U.form;r.multiplyMatrices(Pe,U.matrixWorld),i.set(r.elements),i.set(s.getNormalMatrix(r).elements,16),t.object(N,D,P,H,O,k,z)})}return(y,U,N,D,P=!1,H=99,O={})=>{let k=U-.69813,z=.441,q=Math.max(1,Math.min(1160,Math.round(D))),J=Math.round(q*736/852);if((l.width!==q||!Q)&&(l.width=q,l.height=J,Q=new ImageData(new Uint8ClampedArray(n,t.image(),q*J*4),q,J)),O.ride)return gt??=Ir({shape:p,obj:_,group:g,box:v,ball:x,tube:S,shadow:b,cyl:I}),Ve.scene.parent!==gt.seat&&gt.seat.add(Ve.scene),M=7.35,Pe.makeRotationX(.245).multiply(mt.makeRotationY(U+.55)),Pe.elements[13]=-1.31,t.begin(q,J,M,0),V="",Ve.tick(y,!1,0,!0,U,H,{...O,prop:"none"}),gt.update(y),ae(gt.world),lt.putImageData(Q,0,0),[];if(Ve.scene.parent!==A&&A.add(Ve.scene),P)return M=1830*Ve.unit,Pe.makeRotationX(.126).multiply(mt.makeRotationY(U-.204)),Pe.elements[13]=-690*Ve.unit,Pe.elements[12]=-185*kt(U-.204)*Ve.unit,t.begin(q,J,M,0),V="",Ve.tick(y,!1,0,!0,U,H,O),ae(Ve.scene),lt.putImageData(Q,0,0),[];M=9.25,Pe.makeRotationX(z).multiply(mt.makeRotationY(k)),Pe.elements[13]=-.89,X.visible=ve(k)<-.06,B.visible=kt(k)>.06,Fe.visible=kt(k)>-.16,ue.scale.y=.72+.28*Math.min(1,Math.max(0,1-ve(k)*2));let $=O.life||c.sample(O.roomClock??y,y,k,H,N===0,Vn(Date.now())),te=$.phase;if(te!==a){a=te,Cl(t,te);let[,,,,ne,oe,we]=Fr[te],Le=(ze,nt)=>{if(!ze.form||ze.form.mode===2||ze.form.mode===3)return;let He=ze.form,de=He.base??=He.col,Ce=De=>1-nt*(1-De);He.col=Math.round((de>>16)*Ce(ne))*65536+Math.round((de>>8&255)*Ce(oe))*256+Math.round((de&255)*Ce(we))};F.traverse(ze=>Le(ze,1));for(let ze of Ht.slice(1))ze.root.traverse(nt=>Le(nt,.56))}let Ae=q+"/"+U+"/"+te;t.begin(q,J,M,Ae===V?1:0),Ae!==V&&(ae(F),t.save(),V=Ae);for(let ne=0;ne<pe.length;ne++)pe[ne].position.y=-.765+.106*ve(y*1.36+ne);let se=$.postTime,Re=te==="night"||te==="late";$e.scale.setScalar((Re?1.11:1)+.037*ve(y*2.8)),$e.visible=X.visible;let xe=$.action==="receive"||$.action==="check";ke.visible=Fe.visible&&xe,ke.position.y=2.39+.08*ve(y*6.2),ke.scale.setScalar(.75+.19*ve(y*5));for(let[ne,oe]of tt.entries()){if(oe.visible=$.nap>.15,!oe.visible)continue;let we=(ne/3+y*.49)%1;oe.position.set($.x+.89*kt(k)+.14*ve(we*5),1.48+1.31*we,$.z+.86*ve(k)),oe.scale.setScalar(Math.sin(Math.PI*we)*$.nap*(.68+we*.52)),oe.rotation.y=-k,oe.rotation.z=.23*ve(we*5)}Ie.rotation.z=-1.54*(1-R(se,0,.54,17.6,18.2));for(let ne=0;ne<Ze.length;ne++){let oe=ne*2.4,we=Math.min(1,Math.max(0,(se-ne*.045)/1.32)),Le=Ze[ne];Le.visible=we>0&&we<1,Le.position.set(2.44+.68*ve(oe)*we,.82+1.34*we-we*we*.45,2.44+.68*kt(oe)*we),Le.rotation.y=-k,Le.rotation.z=oe+we,Le.scale.setScalar(ve(yt*we)**.78)}if(Ht.forEach((ne,oe)=>ne.tick(y,N===oe,k,!1,U,H,{...O,life:$})),$.friend>.05){let ne=Ht[1].root;ne.rotation.y=L(ne.rotation.y,1.48,$.friend),ne.position.y+=$.friend*.18*Gs(ve(y*4))}ae(A),lt.putImageData(Q,0,0),re=Ht.map(ne=>ne.anchor(M)),re.targets=[];for(let[ne,oe,we,Le,ze]of[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Fe.visible],["stars",.14,2.59,-2.87,B.visible],["read",-1.77,.62,-.58,!0]]){if(!ze)continue;let nt=new C(oe,we,Le).applyMatrix4(Pe);re.targets.push({name:ne,x:.5+nt.x/M,y:.5-nt.y/M*852/736})}return re}}var Br=(l,e)=>l?.querySelector(e)?.textContent.trim()||"";function zr(l,e){return[...l.querySelectorAll("dt")].find(n=>n.textContent.trim()===e)?.nextElementSibling?.textContent.trim()||""}function Il(l){return[...l.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,t,n,i])=>Number(t)*1e4+Number(n)*100+Number(i))}var kr=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),Vr=l=>l.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),Sn=(l,e=24)=>[...l].length>e?[...l].slice(0,e-1).join("")+"\u2026":l;function Hr(l,e,t){let n=[...l.querySelectorAll("section")],i=[],s="",r,a=e.cloneNode(!0);function c(){r=kr();let h=[];function f(p,g){let _=Br(p,"h2"),v=zr(p,g===2?"\u671F\u9650":"\u3044\u3064"),x=zr(p,"\u3069\u3053"),S=Il(v),I=S.at(-1);if(!_||I<r||p.querySelector('[data-state="visited"]'))return;let T=!!p.querySelector('[data-act="join"][aria-pressed="true"]'),R=/相談中|未定|候補|仮決定/.test(Br(p,".flag"))||v.includes("\uFF08\u4EEE\uFF09"),L=p.querySelector('[data-state="like"]'),b=S.length>1&&S[0]<=r?I:S[0],F=Vr(v.split("\u301C").at(-1))+(v.includes("\uFF08\u4EEE\uFF09")?"\uFF08\u4EEE\uFF09":""),A=[];if(g===0){let[X,B]=F.split(/\s+/),W=x&&_.includes(x)?x:_;A=[X?X+"\u306F"+W+"\u306B\u3083\uFF01":_+"\u306B\u3083\uFF01",B?B+"\u306E\u4E88\u5B9A\u3060\u3088\uFF01":_+"\u3001\u697D\u3057\u307F\u3060\u306D\uFF01",(x||W)+"\u3001\u697D\u3057\u307F\u3060\u306D\u266A",X?X+"\u306E\u4E88\u5B9A\u3092\u898B\u3066\u306D\uFF01":_+"\u3092\u898B\u3066\u306D\uFF01"]}else g===2?A=[_+"\u3001\u78BA\u8A8D\u3057\u3066\u306D\uFF01",F?Sn(_,12)+"\u306E\u671F\u9650\u306F"+F+"\u3060\u3088\uFF01":_+"\u3001\u5FD8\u308C\u305A\u306B\u306D\uFF01"]:(A=[Sn(_,18)+(L?"\u3001\u6C17\u306B\u306A\u308B\u306D\uFF01":"\u3001\u3069\u3046\u304B\u306A\uFF1F")],F&&A.push(Sn(_,12)+"\u306F"+F+(S.length>1?"\u307E\u3067\u3060\u3088\uFF01":"\u3060\u3088\uFF01")),x&&A.push(Sn(_,13)+"\u306F"+Sn(x.split("\uFF08")[0],12)+"\u3060\u3088"));h.push({card:p,type:g,joined:T,pending:R,lines:A.map(X=>Sn(X,28)),due:b??1/0,when:v,place:x,name:_,active:!!L})}n.forEach((p,g)=>p.querySelectorAll(":scope > article:not(.logs)").forEach(_=>f(_,g))),h.sort((p,g)=>p.due-g.due||p.type-g.type||Number(g.active)-Number(p.active));let u=h[0],d=h.find(p=>!p.type),m=JSON.stringify(h.map(p=>[p.name,p.when,p.place,p.type,p.active,p.joined,p.pending]));if(m!==s){if(s=m,t(h),i=u?[...u.lines,...h.slice(1).flatMap(p=>p.lines.slice(0,2))]:["\u304A\u624B\u7D19\u3001\u6765\u308B\u304B\u306A\uFF1F","\u6B21\u306F\u3069\u3053\u306B\u884C\u3053\u3046\uFF1F"],d&&d.when==="2026\u5E7412\u670831\u65E5\uFF08\u6728\uFF09 \u304A\u663C"&&d.place==="\u3073\u3063\u304F\u308A\u30C9\u30F3\u30AD\u30FC"&&d.name==="\u5BB6\u65CF\u3067\u3073\u3063\u304F\u308A\u30C9\u30F3\u30AD\u30FC")e.innerHTML=a.innerHTML;else{let p=d||u,g=e.querySelector(".label");g.lastChild.textContent=d?"\u6B21\u306E\u96C6\u307E\u308A":p?.type===2?"\u30BF\u30B9\u30AF":"\u6C17\u306B\u306A\u308B\u30A4\u30D9\u30F3\u30C8",e.lastElementChild.textContent=p?Sn([Vr(p.when),p.name].filter(Boolean).join("\u3000"),42):""}e.hidden=!u,e.onclick=()=>{let p=d||u;p&&(l.querySelectorAll("nav button")[p.type].click(),p.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}c();let o=new MutationObserver(c);for(let h of n)o.observe(h,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||c()}),setInterval(()=>{r!==kr()&&c()},6e4),h=>i[h%i.length]}function Gr(){let e=new Uint8Array(4718592),t=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],n=t.map(a=>[a>>16,a>>8&255,a&255]),i=a=>Math.max(0,Math.min(1,a)),s=(a,c,o)=>i((c+o-Math.abs(a))/(2*o)),r=(a,c,o,h)=>s(a,o,.054)*s(c,h,.047);for(let a=0;a<65536;a++){let c=(a%256-127.5)/127.5,o=((a>>8)-127.5)/127.5,h=Math.sqrt(c*c+o*o);h>1&&(c/=h,o/=h);let f=Math.sqrt(Math.max(1e-5,1-c*c-o*o)),u=1-f,d=2*c*f,m=2*o*f,p=2*f*f-1,g=i(-.51*c+.65*o+.58*f),_=i(.83*c-.53*o+.29*f),v=i(-.39*c+.55*o+.74*f)**24,x=(r(d+.39+m*.28,m-.6,.32,.09)*.87+r(d+.78-m*.2,m-.12,.035,.55)*.9+r(d-.84+m*.21,m-.24,.047,.41)*.93+r(d-.33,m+.79,.43,.03)*.52)*i(1+p*2),S=(r(d+.66,m-.05,.075,.7)+r(d-.53,m+.02,.19,.73))*i(-p*3),I=i(d*.74-m*.66)**5,T=u**2;for(let R=0;R<t.length;R++){let L=(R<<18)+a*4,[b,F,A]=n[R],X=0;if(R===0||R===1||R===14||R===16){let W=i((R===0?.13:R===16?.16:R===14?.13:.31)+.3*u+.65*T+.034*g);X=(1-W)*255;let ge=r(d+.16+m*.38,m-.41,.5,.025)*i(2*p)+r(d-.67,m+.07,.019,.62)*i(2*p),j=x*79+S*92+v*29+ge*38+T*12,he=1-.54*r(m+.68+d*.26,d,.17,.84)*i(-3*p)-.51*u**5-.24*r(d-.87,m+.24,.073,.48)*i(p*8),pe=.5+.5*Math.sin(57*f+d*7+m*3),ie=28*pe*u+52*T*Math.pow(pe,4);b=(b-44*u)*W*he+j+I*38+ie,F=(F-85*u)*W*he+j+7*g+ie,A=A*W*(.31+.69*he)+j+I*19+ie}else if(R===2||R===3||R===15){let B=.77+.24*g-.07*_,W=x*44+v*130+u*36+23*I;b=b*B+W+25,F=F*B+W+19*g,A=A*B+W+30}else if(R===4||R===5||R===13){let B=.42+.45*g+.18*m+.14*d+x*.55+S*.83+.33*T+.17*Math.sin(m*15+d*4);b=b*B+25,F=F*B+24,A=A*B+32}else{let B=.69+.4*g+.18*_,W=11*x+12*v+u*15;b=b*B+W,F=F*B+W,A=A*B+W}e[L]=Math.max(0,Math.min(255,b)),e[L+1]=Math.max(0,Math.min(255,F)),e[L+2]=Math.max(0,Math.min(255,A)),e[L+3]=X}}return e}async function Pl(){let l=await fetch("mesh.gzdata");if(!l.ok)throw Error("mesh");let e=await new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,n]=new Uint32Array(e,0,2);if(t!==192532||n!==263840||e.byteLength!==8+t*25+n*12)throw Error("geometry");return{bytes:e,nv:t,nt:n}}function Ll(l,e,t,n){let i=l.memory.buffer;new Uint8Array(i,l.geo(),e.bytes.byteLength).set(new Uint8Array(e.bytes)),new Uint8Array(i,l.atlas(),t.length).set(t);let s=document.createElement("canvas");s.width=852,s.height=736;let r=s.getContext("2d");return r.drawImage(n,0,-112),new Uint8Array(i,l.screen(),852*736*4).set(r.getImageData(0,0,852,736).data),l.init(),(a,c,o)=>{let h=o?384:Math.min(1080,Math.max(820,Math.round(devicePixelRatio*a.parentElement.clientWidth)));a.width!==h&&(a.width=a.height=h);let f=l.draw(h,Math.cos(c),Math.sin(c));a.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,f,h*h*4),h,h),0,0)}}var Dl=`#version 300 es
precision highp float;
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in float material;
uniform vec2 rot;
out vec3 point;
out vec3 norm;
flat out int id;
void main(){
 mat3 m=mat3(rot.x,0.,-rot.y,0.,1.,0.,rot.y,0.,rot.x);
 vec3 p=m*pos;
 gl_Position=vec4(p.x/1.5,(p.y-.23)/1.5,-p.z/2.,1.);
 point=pos;norm=m*normal;id=int(material);
}`,Ul=`#version 300 es
precision highp float;
precision highp int;
in vec3 point;
in vec3 norm;
flat in int id;
uniform sampler2D lcd;
uniform highp sampler2DArray studio;
uniform sampler2D under;
uniform float width;
out vec4 result;
void main(){
 if(id==0){
 bool front=point.z>0.;
 vec2 d=max(abs(point.xy-vec2(0.,front?.024:-.314))-(front?vec2(.49,.42):vec2(.39,.41)),vec2(0.));
 if(dot(d,d)<(front?.0104:.0196))discard;
 }
 if(id==14&&point.z>.35&&abs(point.x)<.571&&abs(point.y-.024)<.496)discard;
 if(id==6){
 result=texture(lcd,vec2(.5+point.x/1.12,(112.+(.5-(point.y-.024)/.968)*736.)/1846.));return;
 }
 vec3 n=normalize(norm);if(n.z<0.)n=-n;
 vec4 light=texture(studio,vec3((n.xy*.5+.5)*(255./256.)+.5/256.,float(id)));
 vec3 c=light.rgb;
 if(id==7||id==8){
 vec2 q=point.xy;
 float r=length(max(abs(q-vec2(0.,.024))-vec2(.65,.585),vec2(0.)));
 float s=length(vec2(abs(q.x)-.779,q.y+.39));
 float shadow=(point.z>0.?.55/(1.+190.*r*r):0.)+.34/(1.+510.*s*s);
 c*=.99-shadow+.12*sin(q.x*4.+q.y*5.);
 }
 if(id==13){
 vec2 v=point.xy+vec2(0.,.32);
 float rad=length(v);
 float k=.94+.38*(v.y*v.y-v.x*v.x)/(.001+dot(v,v))+.035*sin(rad*525.)-.34*pow(min(1.,rad/.34),10.);
 c=c*k+vec3(.16,.17,.2);
 }
 if(id==0||id==1||id==14||id==16){
 vec2 uv=gl_FragCoord.xy/width;
 if(id==0)uv-=n.xy*.016*(1.-n.z);
 vec3 src=texture(under,uv).rgb;
 float f=id==0?clamp(.66+.36*n.z+.075*sin(n.z*27.)*(1.-n.z)+.07*point.y,0.,1.08):1.;
 c+=src*light.a*vec3(.81,.957,1.)*f;
 if(id==0)c+=vec3(.055,.096,.14)*max(0.,1.-13.*abs(point.y+.22*(gl_FragCoord.x/width-.5)-.754))*n.z;
 }
 result=vec4(c,1.);
}`;function Nl(l,e,{bytes:t,nv:n,nt:i},s,r){let a=e.createProgram();for(let[b,F]of[[e.VERTEX_SHADER,Dl],[e.FRAGMENT_SHADER,Ul]]){let A=e.createShader(b);if(e.shaderSource(A,F),e.compileShader(A),!e.getShaderParameter(A,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(A));e.attachShader(a,A)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));e.useProgram(a);let c=b=>e.getUniformLocation(a,b),o=c("rot"),h=c("width"),f=new Uint8Array(t,8+24*n+12*i,n),u=new Uint32Array(t,8+24*n,i*3),d=[[],[],[]];for(let b=0;b<u.length;b+=3){let F=f[u[b]],A=F===0?2:[1,14,16].includes(F)?1:0;d[A].push(u[b],u[b+1],u[b+2])}let m=d.map(b=>b.length);e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let b=0;b<3;b++)e.enableVertexAttribArray(b),e.vertexAttribPointer(b,b===2?1:3,b===2?e.UNSIGNED_BYTE:e.FLOAT,!1,0,b===2?f.byteOffset:8+b*12*n);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint32Array(d.flat()),e.STATIC_DRAW);function p(b,F){e.activeTexture(e.TEXTURE0+F);let A=e.createTexture();return e.bindTexture(b,A),e.texParameteri(b,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(b,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(b,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(b,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),A}e.uniform1i(c("lcd"),0),e.uniform1i(c("studio"),1),e.uniform1i(c("under"),2),p(e.TEXTURE_2D,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),p(e.TEXTURE_2D_ARRAY,1),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA8,256,256,18,0,e.RGBA,e.UNSIGNED_BYTE,s);let g=l.width,_=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,_),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,g,g);let v=()=>{let b=p(e.TEXTURE_2D,2);e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,g,g);let F=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,F),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,_),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:b,fb:F}},x=v(),S=v();e.enable(e.DEPTH_TEST),e.clearColor(1,1,1,1),e.uniform1f(h,g),e.viewport(0,0,g,g);function I(b,F){e.bindFramebuffer(e.READ_FRAMEBUFFER,b.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,F),e.blitFramebuffer(0,0,g,g,0,0,g,g,e.COLOR_BUFFER_BIT,e.NEAREST)}function T(b){e.uniform2f(o,Math.cos(b),Math.sin(b)),e.bindFramebuffer(e.FRAMEBUFFER,x.fb),e.bindTexture(e.TEXTURE_2D,S.tex),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.drawElements(e.TRIANGLES,m[0],e.UNSIGNED_INT,0),I(x,S.fb),e.bindTexture(e.TEXTURE_2D,x.tex),e.drawElements(e.TRIANGLES,m[1],e.UNSIGNED_INT,m[0]*4),I(S,x.fb),e.bindTexture(e.TEXTURE_2D,S.tex),e.drawElements(e.TRIANGLES,m[2],e.UNSIGNED_INT,(m[0]+m[1])*4),I(x,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}T(0);let R=new Uint8Array(128);e.readPixels(Math.floor(g*.79),Math.floor(g*.425),1,32,e.RGBA,e.UNSIGNED_BYTE,R);let L=0;for(let b=0;b<R.length;b+=4)R[b+1]>108&&R[b+2]>140&&L++;if(e.getError()!==e.NO_ERROR||L<16)throw Error("Missing transmission in material preview");return(b,F)=>{if(e.isContextLost())throw Error("context lost");T(F),b.width!==g&&(b.width=b.height=g),b.getContext("2d").drawImage(l,0,0)}}async function Wr(l){let e=document.createElement("canvas");e.width=e.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let t=Pl(),n=fetch("raster.wasm").then(f=>f.arrayBuffer()).then(f=>WebAssembly.compile(f)).catch(()=>null),i=e.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1}),s=Gr(),r=await t,a,c;if(i)try{a=Nl(e,i,r,s,l)}catch(f){console.warn(f)}let o=await n,h=()=>{if(!o)throw Error("Software renderer unavailable");return c??=Ll(new WebAssembly.Instance(o).exports,r,s,l)};return a||(a=h()),(f,u,d)=>{try{a(f,u,d)}catch(m){console.warn(m),a=h(),a(f,u,d)}}}var Fl={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},Be=l=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Fl[l]+'"/></svg>',fn=(l="nebula",e="nebula")=>'<img class="pet" src="muse/'+l+(l==="moco"?".webp":".png")+'" alt="'+e+'">',$i="\u81EA\u5206",Zr="nebula\uFF08"+$i+"\uFF09",bt=(l,e,t,n="")=>"<dt>"+Be(l)+e+'</dt><dd class="'+n+'">'+t+"</dd>",Ys=(l,e,t)=>'<a class="'+t+'" href="'+l+'" target="_blank" rel="noopener noreferrer">'+e+"</a>",$r=l=>Ys(l,"<span>\u516C\u5F0F\u30DA\u30FC\u30B8\u3092\u898B\u308B</span>"+Be("external"),"official"),Jr=l=>Ys("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(l),l,"venue"),Zs='<button data-act="edit">'+Be("edit")+'\u7DE8\u96C6</button><button data-act="delete" aria-label="\u524A\u9664">'+Be("trash")+"</button>",$s=(l=!1)=>'<div class="actions">'+(l?'<button class="favorite" data-act="like" aria-label="\u3044\u3044\u306D" aria-pressed="true">'+Be("heart")+"<span>1</span></button>":"")+Zs+"</div>",Xr="\u5BB6\u65CF\u3067\u3073\u3063\u304F\u308A\u30C9\u30F3\u30AD\u30FC\u306B\u884C\u304F\u6848\u304C\u51FA\u3066\u3044\u307E\u3059\u3002\u304A\u663C\u3054\u98EF\u306E\u5019\u88DC\u3067\u3059\u3002\u6642\u9593\u3068\u5E97\u8217\u306F\u76F8\u8AC7\u4E2D\u3067\u3059\u3002";function qr(l,e,t,n){return'<div class="message '+(l?"mine":"")+'">'+(l?fn("mail"):fn("moco","\u30E2\u30B3"))+"<div><b>"+e+"</b><p>"+t+"</p></div><time>"+n+"</time></div>"}function Yr(l,e,t,n){return'<button class="log" data-jump="'+l+'">'+fn("mail")+'<span><span class="loghead"><b>'+Zr+"</b><strong>"+e+"\u2026</strong><time>"+t+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+Be("mail")+"nebula\u304C\u30EA\u30DE\u30A4\u30F3\u30C9\u306E\u304A\u624B\u7D19\u3092\u6301\u3063\u3066\u304D\u305F\u306B\u3083</span></span></button>"}var Ol=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">\u5019\u88DC\u3092\u76F8\u8AC7\u4E2D</span><img src="muse/donkey.png" alt="\u3073\u3063\u304F\u308A\u30C9\u30F3\u30AD\u30FC"></div>
 <div class="pad">
 <div class="author">\u5BB6\u65CF\u304C\u8FFD\u52A0</div>
 <h2>\u5BB6\u65CF\u3067\u3073\u3063\u304F\u308A\u30C9\u30F3\u30AD\u30FC</h2>
 <p class="description">\u6728\u88FD\u30C7\u30A3\u30C3\u30B7\u30E5\u306B\u76DB\u308A\u3001\u304A\u7BB8\u3067\u98DF\u3079\u308B\u72EC\u81EA\u30B9\u30BF\u30A4\u30EB\u306E\u30CF\u30F3\u30D0\u30FC\u30B0\u304C\u7279\u5FB4\u306E\u30CF\u30F3\u30D0\u30FC\u30B0\u30EC\u30B9\u30C8\u30E9\u30F3\u3002\u5B89\u5168\u30FB\u5B89\u5FC3\u3067\u5065\u5EB7\u306A\u98DF\u306E\u63D0\u4F9B\u3092\u76EE\u6307\u3057\u3066\u3044\u307E\u3059\u3002</p>
 <dl>
 ${bt("people","\u3060\u308C",'<div class="attend"><span>'+fn()+fn("fox","\u53C2\u52A0\u8005")+'</span><button data-act="join" aria-pressed="true">'+Be("check")+"\u53C2\u52A0\u4E2D</button></div>")}
 ${bt("date","\u3044\u3064","2026\u5E7412\u670831\u65E5\uFF08\u6728\uFF09 \u304A\u663C")}
 ${bt("pin","\u3069\u3053",Jr("\u3073\u3063\u304F\u308A\u30C9\u30F3\u30AD\u30FC"),"place")}
 ${bt("train","\u6700\u5BC4","\u672A\u78BA\u8A8D","muted")}
 ${bt("wallet","\u6599\u91D1","1\u4EBA\u3042\u305F\u308A1,000\u301C1,600\u5186\u304F\u3089\u3044\uFF08\u76EE\u5B89\uFF09")}
 </dl>
 ${$r("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${Be("chat")}\u307E\u3068\u3081</h3>
 <p>${Xr}</p>
 <p class="hint">\u305D\u308C\u305E\u308C\u306EMuse\u304C\u3001\u304A\u624B\u7D19\u3092\u904B\u3093\u3067\u6301\u3061\u4E3B\u306E\u58F0\u3092\u5C4A\u3051\u5408\u3063\u3066\u3044\u307E\u3059\u3002</p>
 ${qr(!1,"\u30E2\u30B3\uFF08\u5BB6\u65CF\uFF09",Xr,"12/29 10:00")}
 ${qr(!0,Zr,"\u304A\u663C\u306E\u5019\u88DC\u3060\u306B\u3083\u3002\u304A\u5E97\u3068\u6642\u9593\u306F\u3053\u308C\u304B\u3089\u6C7A\u3081\u3088\u3046\u306B\u3083\u3002","12/29 11:00")}
 </div>
 ${$s(!0)}
 </div>
</article>
<article class="logs">
 <h3>${Be("chat")}\u307F\u3093\u306A\u306E\u30ED\u30B0</h3>
 <p class="hint">\u305D\u308C\u305E\u308C\u306EMuse\u304C\u304A\u624B\u7D19\u3092\u904B\u3093\u3067\u5C4A\u3051\u305F\u3001\u6C7A\u307E\u3063\u305F\u3053\u3068\u3084\u7BC0\u76EE\u306E\u30C0\u30A4\u30B8\u30A7\u30B9\u30C8\u3067\u3059\u3002\u8A73\u3057\u3044\u3084\u308A\u53D6\u308A\u306F\u5404\u30AB\u30FC\u30C9\u306E\u300C\u307E\u3068\u3081\u300D\u306B\u3042\u308A\u307E\u3059\u3002</p>
 ${Yr("beyond","\u30E8","12/28","\u3042\u306813\u65E5\u3067\u7D42\u4E86\u306B\u3083\uFF081\u670811\u65E5\u307E\u3067\uFF09")}
 ${Yr("payment","\u65C5","12/22","\u671F\u9650\u307E\u3067\u3042\u30687\u65E5\u306B\u3083\uFF081\u67085\u65E5\u307E\u3067\uFF09")}
</article>`,Bl=[{id:"beyond",title:"\u30E8\u30B7\u30ED\u30C3\u30C8\u30F3\u5C55 \u5F7C\u65B9\u3068\u306E\u4EA4\u4FE1\uFF0FBEYOND EARTH",image:"beyond.webp",tag:"\u3082\u3046\u3059\u3050\u7D42\u308F\u308B\u30FB\u3042\u306813\u65E5\u3000\u6C17\u306B\u306A\u308B",status:"visited",review:!0,description:"\u30A2\u30FC\u30C6\u30A3\u30B9\u30C8\u30FB\u30E8\u30B7\u30ED\u30C3\u30C8\u30F3\u306E\u6771\u4EAC\u3067\u306F8\u5E74\u3076\u308A\u306E\u5927\u578B\u500B\u5C55\u3002JAXA\u5354\u529B\u306E\u5149\u3068\u97F3\u306E\u30A4\u30F3\u30B9\u30BF\u30EC\u30FC\u30B7\u30E7\u30F3\u3084\u30DD\u30B1\u30AB\u30B3\u30E9\u30DC\u5C55\u793A\u3092\u697D\u3057\u3081\u308B\u3002",date:"2026\u5E7410\u670830\u65E5\uFF08\u91D1\uFF09\u301C2027\u5E741\u670811\u65E5\uFF08\u6708\u30FB\u795D\uFF09",place:"TOKYO NODE\uFF08\u864E\u30CE\u9580\u30D2\u30EB\u30BA \u30B9\u30C6\u30FC\u30B7\u30E7\u30F3\u30BF\u30EF\u30FC45\u968E\u30FB49\u968E\uFF09",station:"\u672A\u78BA\u8A8D",price:"\u4E00\u822C \u5E73\u65E52,200\u5186\uFF0F\u571F\u65E5\u795D2,500\u5186\u3001\u5927\u5B66\u751F \u5E73\u65E51,800\u5186\uFF0F\u571F\u65E5\u795D2,000\u5186\u3001\u4E2D\u9AD8\u751F \u5E73\u65E51,300\u5186\uFF0F\u571F\u65E5\u795D1,500\u5186\u3001\u5C0F\u5B66\u751F \u5E73\u65E5600\u5186\uFF0F\u571F\u65E5\u795D800\u5186",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"\u96E8\u7A74\u306E\u5909\u306A\u4E16\u754C\u5C55\u3002",image:"uketsu.webp",status:"like",description:"\u96E8\u7A74\u306E\u300C\u5909\u306A\u4E16\u754C\u300D\u3092\u4E38\u3054\u3068\u5473\u308F\u3046\u30C6\u30FC\u30DE\u30D1\u30FC\u30AF\u578B\u5C55\u89A7\u4F1A\u3002\u300E\u5909\u306A\u5BB6\u300F\u306A\u3069\u306E\u4F5C\u54C1\u4E16\u754C\u3084\u518D\u73FE\u3055\u308C\u305F\u90E8\u5C4B\u306A\u3069\u3001\u3055\u307E\u3056\u307E\u306A\u5C55\u793A\u304C\u96C6\u7D50\u3059\u308B\u3002",date:"2026\u5E7410\u670823\u65E5\uFF08\u91D1\uFF09\u301C2027\u5E741\u670817\u65E5\uFF08\u65E5\uFF09",place:"\u5BFA\u7530\u5009\u5EAB G1\u30D3\u30EB",station:"\u308A\u3093\u304B\u3044\u7DDA\u5929\u738B\u6D32\u30A2\u30A4\u30EB\u99C5B\u51FA\u53E3\u304B\u3089\u5F92\u6B694\u5206",price:"\u524D\u58F2\u5238\uFF1A\u5927\u4EBA2,700\u5186\uFF08\u901A\u5E38\u65E5\uFF09\u30FB2,900\u5186\uFF08\u7279\u5B9A\u65E5\uFF09\uFF0F\u4E2D\u9AD8\u751F1,800\u5186\u30FB2,000\u5186\uFF0F4\u6B73\u301C\u5C0F\u5B66\u751F700\u5186\u30FB900\u5186\uFF0F3\u6B73\u4EE5\u4E0B\u7121\u6599",deadline:"\u524D\u58F2\u5238\u306F\u3054\u6765\u5834\u524D\u65E523:59\u307E\u3067",url:"https://uketsu.jp/museum/"},{id:"musical",title:"\u30DF\u30E5\u30FC\u30B8\u30AB\u30EB\u300E\u30D0\u30C3\u30AF\u30FB\u30C8\u30A5\u30FB\u30B6\u30FB\u30D5\u30E5\u30FC\u30C1\u30E3\u30FC\u300F",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function zl(l){return`<article id="${l.id}">
 <div class="hero art"><img src="muse/${l.image}" alt="${l.tag||"\u6C17\u306B\u306A\u308B"}"></div>
 <div class="pad">
 ${l.date?`<div class="author">${l.review?"<span>"+Be("eye")+"\u8981\u78BA\u8A8D</span>":""}${$i}\u304C\u8FFD\u52A0</div>`:""}
 <h2>${l.title}</h2>
 ${l.date?`<p class="description">${l.description}</p><dl>
 ${bt("date","\u3044\u3064",l.date)}
 ${bt("pin","\u3069\u3053",Jr(l.place),"place")}
 ${bt("train","\u6700\u5BC4",l.station,l.station==="\u672A\u78BA\u8A8D"?"muted":"regular")}
 ${bt("wallet","\u6599\u91D1",l.price)}
 ${l.deadline?bt("ticket","\u7DE0\u5207",l.deadline,"deadline"):""}</dl>`:""}
 ${$r(l.url)}
 ${l.status?`<div class="response" data-state="${l.status}"></div>`:""}
 ${$s()}
 </div></article>`}function Xs(l){let e=l.dataset.state==="like",t=l.dataset.state==="visited";l.innerHTML=`<div class="interest">${e?"<b>\u8208\u5473\u304C\u3042\u308B\u4EBA 1\u4EBA</b>"+fn():"\u307E\u3060\u8AB0\u3082\u300C\u8208\u5473\u304C\u3042\u308B\u300D\u3068\u8A00\u3063\u3066\u3044\u307E\u305B\u3093\u3002"}</div>
 <p class="hint">\u3042\u3068${e?2:3}\u4EBA\u304C\u8208\u5473\u3092\u6301\u3064\u3068\u3001\u65E5\u7A0B\u8ABF\u6574\u304C\u306F\u3058\u307E\u308A\u307E\u3059\u3002</p>
 ${t?'<div class="visited">\u3082\u3046\u884C\u3063\u305F\u4EBA 1\u4EBA <span>'+fn()+Be("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${e}">${Be("heart")}<span>\u8208\u5473\u304C\u3042\u308B${e?"\uFF08\u53D6\u308A\u6D88\u3059\uFF09":""}</span></button>
 <button data-act="visited" aria-pressed="${t}">${Be("check")}<span>\u3082\u3046\u884C\u3063\u305F${t?"\uFF08\u53D6\u308A\u6D88\u3059\uFF09":""}</span></button>
 </div>`}var kl=`<article class="task" id="payment"><div class="pad">
 <div class="flags"><span>${Be("bell")}\u3082\u3046\u3059\u3050\u671F\u9650\u30FB\u3042\u30687\u65E5</span><span>${Be("circle")}\u672A\u5B8C\u4E86</span><span>${Be("sparkle")}\u30B5\u30F3\u30D7\u30EB\uFF08\u4EEE\uFF09</span></div>
 <div class="author">${$i}\u304C\u8FFD\u52A0</div>
 <h2>\u65C5\u884C\u4EE3\u91D1\u3092\u6255\u3046</h2>
 <p class="description">\u65C5\u884C\u4EE3\u91D1\u306E\u652F\u6255\u3044\u3002\u91D1\u984D\u30FB\u671F\u9650\u30FB\u652F\u6255\u5148\u306F\u4EEE\u306E\u60C5\u5831\u3067\u3059\u3002</p>
 <dl>${bt("user","\u62C5\u5F53",fn()+$i,"owner")}${bt("date","\u671F\u9650","2027\u5E741\u67085\u65E5\uFF08\u4EEE\uFF09")}${bt("wallet","\u91D1\u984D","5\u4E07\u5186\uFF08\u4EEE\uFF09")}${bt("hand","\u652F\u6255\u5148","\u5BB6\u65CF\uFF08\u4EEE\uFF09")}</dl>
 <div class="finish"><button data-act="complete">${Be("check")}\u5B8C\u4E86\u306B\u3059\u308B</button>${Zs}</div></div></article>`,qs=["home","events","tasks"];function Kr(l,e,t){let n=new URL(location.href),i=qs.indexOf(n.searchParams.get("board")),s=i!==-1,r=m=>'<button class="create" data-act="add">'+Be("plus")+m+"\u3092\u8FFD\u52A0</button>";if(l.innerHTML=`
 <nav aria-label="\u5BB6\u65CF\u306E\u63B2\u793A\u677F">
 <button>${Be("home")}\u30DB\u30FC\u30E0 <small>1</small></button>
 <button>\u6C17\u306B\u306A\u308B\u30A4\u30D9\u30F3\u30C8 <small>3</small></button>
 <button>\u30BF\u30B9\u30AF <small>1</small></button>
 </nav>
 <section>${Ol}</section>
 <section hidden>${r("\u30A4\u30D9\u30F3\u30C8")}${Bl.map(zl).join("")}</section>
 <section hidden>${r("\u30BF\u30B9\u30AF")}${kl}<details hidden><summary>\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u898B\u308B</summary></details></section>
 <p class="end">\u66F8\u3044\u305F\u3053\u3068\u306F\u3001\u5BB6\u65CF\u307F\u3093\u306A\u306E\u753B\u9762\u306B\u3059\u3050\u53CD\u6620\u3055\u308C\u307E\u3059\u3002</p>`,s){document.body.classList.add("board-only");let m=new URL(location.href);m.searchParams.delete("board"),m.hash="device";let p=document.createElement("div");p.className="frame-title",p.innerHTML=Ys(m.href,Be("back"),"return")+'\u5BB6\u65CF\u30B9\u30DA\u30FC\u30B9<span aria-hidden="true">'+Be("more")+"</span>";let g=p.querySelector("a");g.target="_self",g.setAttribute("aria-label","\u7AEF\u672B\u306B\u623B\u308B"),l.before(p);let _=document.createElement("div");_.className="glass-dock",_.ariaHidden="true",_.innerHTML=["speech","note","idea","square","family"].map(v=>"<span>"+Be(v)+"</span>").join(""),l.after(_)}let a=[...l.querySelectorAll("nav button")],c=[...l.querySelectorAll("section")];function o(m){if(a.forEach((p,g)=>p.setAttribute("aria-pressed",m===g)),c.forEach((p,g)=>p.hidden=m!==g),s){let p=new URL(location.href);p.searchParams.set("board",qs[m]),history.replaceState(null,"",p)}}function h(){c.forEach((p,g)=>a[g].querySelector("small").textContent=p.querySelectorAll(":scope > article:not(.logs)").length);let m=c[2].querySelector("details");m.hidden=!m.querySelector("article");for(let p of l.querySelectorAll("[data-jump]"))p.hidden=!document.getElementById(p.dataset.jump)}let f=m=>m?.scrollIntoView({block:"start",behavior:t?"instant":"smooth"});a.forEach((m,p)=>m.onclick=()=>o(p)),e.onclick=()=>{o(0),f(l.querySelector("#dinner")||l)},l.querySelectorAll(".response").forEach(Xs),o(Math.max(0,i,qs.indexOf(n.searchParams.get("tab"))));let u=document.createElement("dialog");u.className="sheet",document.body.append(u);function d(m,p,g){let _=m==="delete",v=m==="add",x=g===c[2],S=_?"\u524A\u9664":v?"\u8FFD\u52A0":"\u4FDD\u5B58",I=v?x?"\u30BF\u30B9\u30AF\u3092\u8FFD\u52A0":"\u30A4\u30D9\u30F3\u30C8\u3092\u8FFD\u52A0":p.querySelector("h2").textContent;u.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">\u30AD\u30E3\u30F3\u30BB\u30EB</button><button type="submit">'+S+"</button></div></form>",u.querySelector("h3").textContent=I,u.querySelector("[type=button]").onclick=()=>u.close();let T=[];function R(L,b,F=!1){let A=document.createElement(F?"textarea":"input"),X=document.createElement("label");X.textContent=L,A.value=b?.textContent||"",A.required=T.length===0,A.maxLength=F?1200:200,X.append(A),u.querySelector(".inputs").append(X),T.push({input:A,el:b})}if(!_&&(R(v&&!x?"\u30A4\u30D9\u30F3\u30C8\u540D\u30FBURL\u30FB\u8AAC\u660E":x?"\u30BF\u30B9\u30AF\u540D":"\u30BF\u30A4\u30C8\u30EB",p?.querySelector("h2")),!v)){let L=p.querySelector(".description");L&&R("\u6982\u8981",L,!0),p.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(b=>R(b.previousElementSibling.textContent,b.querySelector("a")||b))}u.querySelector("form").onsubmit=L=>{if(L.preventDefault(),_)p.remove();else if(v){let b=document.createElement("article");b.className=x?"task":"",b.innerHTML='<div class="pad"><h2></h2>'+(x?'<div class="finish"><button data-act="complete">'+Be("check")+"\u5B8C\u4E86\u306B\u3059\u308B</button>"+Zs+"</div>":'<div class="response"></div>'+$s())+"</div>",b.querySelector("h2").textContent=T[0].input.value.trim(),g.querySelector(".create").after(b),x||Xs(b.querySelector(".response"))}else for(let{input:b,el:F}of T)F.textContent=b.value.trim(),F.matches(".venue")&&(F.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(F.textContent));u.close(),h()},u.showModal()}l.onclick=m=>{let p=m.target.closest("button");if(!p)return;if(p.dataset.jump){let S=document.getElementById(p.dataset.jump);if(!S)return;o(c.indexOf(S.closest("section"))),S.closest("details")&&(S.closest("details").open=!0),f(S);return}let g=p.dataset.act;if(!g)return;let _=p.getAttribute("aria-pressed")==="true",v=p.closest("article"),x=p.closest("section");if(g==="join")p.setAttribute("aria-pressed",!_),p.innerHTML=_?"\u53C2\u52A0\u3059\u308B":Be("check")+"\u53C2\u52A0\u4E2D",v.querySelector(".attend img").hidden=_;else if(g==="like")p.setAttribute("aria-pressed",!_),p.querySelector("span").textContent=_?"0":"1";else if(g==="interested"||g==="visited"){let S=p.closest(".response");S.dataset.state=_?"none":g==="visited"?"visited":"like",Xs(S),S.querySelector('[data-act="'+g+'"]').focus({preventScroll:!0})}else if(g==="complete"){let S=x.querySelector("details"),I=!v.closest("details");I?(S.append(v),S.open=!0):S.before(v),p.innerHTML=Be("check")+(I?"\u672A\u5B8C\u4E86\u306B\u623B\u3059":"\u5B8C\u4E86\u306B\u3059\u308B");let T=v.querySelector(".flags span:nth-child(2)");T&&(T.innerHTML=I?Be("check")+"\u5B8C\u4E86":Be("circle")+"\u672A\u5B8C\u4E86",T.previousElementSibling.hidden=I),h()}else d(g,v,x)}}var Ki={a:"\u30AF\u30EA\u30A2",b:"\u30D4\u30AF\u30BB\u30EB",c:"\u30A8\u30A2\u30E1\u30FC\u30EB",d:"\u30B0\u30E9\u30B9",e:"\u30A2\u30AF\u30EA\u30EB",f:"\u30BD\u30D5\u30C8",original:"\u73FE\u884C"},Ji=["home","events","tasks"],Qr=Object.keys(Ki),en=new URL(location.href).searchParams,bn=en.get("compare")==="glass",jr=en.get("ui"),ea=l=>l==="d"?"\u30EA\u30AD\u30C3\u30C9\u30B0\u30E9\u30B9":l==="e"?"\u30A2\u30AF\u30EA\u30EB\u30B0\u30E9\u30B9":Ki[l],ta=l=>"<b>"+(l==="original"?"":l.toUpperCase())+"</b>"+(bn?ea(l):Ki[l]),Vl=`<svg class="postmark" viewBox="0 0 128 70" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.4">
 <circle cx="35" cy="35" r="32"/><circle cx="35" cy="35" r="28" stroke-dasharray="2 2"/>
 <path d="M19 32a16 16 0 0 1 31-2m1 7a16 16 0 0 1-31 3"/>
 <ellipse cx="35" cy="35" rx="24" ry="4.5" transform="rotate(-18 35 35)"/>
 <path d="M17 19h6m-3-3v6m24 31h6m-3-3v6M48 16h5m-2.5-2.5v5"/>
 <path d="M54 30c16 0 23 15 41 10s24-4 32 2M53 36c16 0 23 15 41 10s24-4 32 2M52 42c16 0 23 15 41 10s24-4 32 2"/>
</svg>`,Hl=`<svg aria-hidden="true" class="pixel-letter" viewBox="0 0 24 16" style="stroke:none;fill:currentColor" shape-rendering="crispEdges">
<path d="M1 3h17v12H1zM19 0h1v1h-1zm2 1h1v2h2v1h-2v2h-1V4h-2V3h2z"/><path fill="white" d="M2 4h15v10H2z"/><path d="M2 4h2v1H2zm2 1h2v1H4zm2 1h2v1H6zm9-2h2v1h-2zm-2 1h2v1h-2zm-2 1h2v1h-2zM2 13h2v-1h2v-1h1v1H6v1H4v1H2zm15 0h-2v-1h-2v-1h-1v1h1v1h2v1h2z"/>
<path fill="#ff4288" d="M6 7h3v1h1V7h3v3h-1v1h-1v1h-1v1H9v-1H8v-1H7v-1H6Z"/></svg>`;function na(l){for(let g of l.querySelectorAll("dd")){if(g.children.length)continue;let _=g.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);_.length>1&&g.replaceChildren(..._.map((v,x)=>x%2?Object.assign(document.createElement("span"),{className:"unit",textContent:v}):v))}let e=en.has("panel"),t=document.body.classList.contains("board-only");l.querySelector(".dinner").insertAdjacentHTML("beforeend",Vl+'<i class="twinkles" aria-hidden="true"></i>');for(let g of l.querySelectorAll("article")){let _=document.createElement("div");_.className="console-strip",_.innerHTML=Hl+"<i></i><em></em><em></em><em></em>",g.id==="dinner"&&_.appendChild(g.querySelector(".flag")),g.prepend(_)}let n=l.querySelector(".flag"),i=l.querySelector(".dinner"),s=l.querySelector(".console-strip"),r=document.createElement("div");r.className="designs",r.setAttribute("role","group"),r.ariaLabel="\u4E0B\u90E8UI\u3092\u6BD4\u8F03";let a=bn?["d","e"]:Qr;bn&&r.classList.add("glass-pair"),r.innerHTML=a.map(g=>'<button data-look="'+g+'" aria-label="'+(g==="original"?"":g.toUpperCase()+" ")+ea(g)+'">'+ta(g)+"</button>").join("")+'<a href="?compare=1" aria-label="6\u6848\u3092\u4E26\u3079\u308B" title="6\u6848\u3092\u4E26\u3079\u308B"><svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M5.33 4v16M8.67 4v16M12 4v16M15.33 4v16M18.67 4v16"/></svg></a>',!e&&!t&&l.before(r);let c=l.querySelector("nav");l.insertAdjacentHTML("afterbegin",'<div aria-hidden="true" class="optics"><div><i></i><i></i><i></i></div></div>');let o=0;function h(g){document.body.dataset.ui!=="e"||o||matchMedia("(prefers-reduced-motion:reduce)").matches||(o=requestAnimationFrame(()=>{let _=l.getBoundingClientRect(),v=Math.min(1,Math.max(0,(g.clientX-_.left)/_.width));l.style.setProperty("--shine",v*72+14+"%"),o=0}))}l.addEventListener("pointermove",h,{passive:!0}),l.addEventListener("pointerdown",h,{passive:!0});let f=document.createElement("i");f.ariaHidden="true",f.className="lens",c.append(f);function u(){if(!["d","e","f"].includes(document.body.dataset.ui))return;let g=c.querySelector("[aria-pressed=true]");f.style.width=g.offsetWidth+"px",f.style.transform="translateX("+g.offsetLeft+"px)"}new ResizeObserver(u).observe(c),new MutationObserver(u).observe(c,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]});let d=[...r.querySelectorAll("button")];function m(){let g=Ji[[...l.querySelectorAll("nav button")].findIndex(_=>_.getAttribute("aria-pressed")==="true")]||"home";if(r.querySelector("a").href="?compare=1&tab="+g,!t&&!e){let _=new URL(location.href);_.searchParams.set("tab",g),history.replaceState(null,"",_)}}!e&&!t&&(new MutationObserver(m).observe(l.querySelector("nav"),{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),r.querySelector("a").href="?compare=1&tab="+(en.get("tab")||"home"));function p(g,_){let v=r.getBoundingClientRect().bottom,x=_&&v<65&&[...l.querySelectorAll("nav, section:not([hidden]) :is(article,h2,.description,dl,.letters,.message,.response,.log,.actions)")].filter(I=>I.getBoundingClientRect().top<=v+45).at(-1),S=x&&x.getBoundingClientRect().top;if(document.body.dataset.ui=g,u(),(g==="b"?s:i).appendChild(n),d.forEach(I=>I.setAttribute("aria-pressed",I.dataset.look===g)),_){let I=new URL(location.href);I.searchParams.set("ui",g),history.replaceState(null,"",I),x&&scrollBy({top:x.getBoundingClientRect().top-S,behavior:"instant"})}}d.forEach(g=>g.onclick=()=>p(g.dataset.look,!0)),p(a.includes(jr)?jr:bn?"e":t?"original":"a",!1),!e&&!t&&en.has("compare")&&requestAnimationFrame(()=>window.scrollTo(0,l.offsetTop-r.offsetHeight))}function ia(){if(en.has("panel"))return document.body.classList.add("panel-view"),!1;if(!en.has("compare")||!matchMedia(bn?"(min-width:720px)":"(min-width:1050px)").matches)return!1;document.body.className=bn?"multi duo":"multi all-looks";let l=Ji.includes(en.get("tab"))?en.get("tab"):"home";document.body.innerHTML='<div class="gallery">'+(bn?["d","e"]:Qr.filter(a=>a!=="original")).map(a=>'<div><a href="?ui='+a+'" data-look="'+a+'">'+(a==="d"?"<b>D</b>\u30EA\u30AD\u30C3\u30C9\u30B0\u30E9\u30B9":a==="e"?"<b>E</b>\u30A2\u30AF\u30EA\u30EB\u30B0\u30E9\u30B9":ta(a))+'<span>\u7AEF\u672B\u3068\u898B\u308B \u2197</span></a><iframe title="'+Ki[a]+'" src="?panel=1&ui='+a+"&tab="+l+'"></iframe></div>').join("")+"</div>";let e=[...document.querySelectorAll("iframe")];function t(a){for(let c of document.querySelectorAll(".gallery a"))c.href="?ui="+c.dataset.look+"&tab="+a}t(l);let n=new Set,i=null;function s(a){let c=a.document,o=Math.max(0,c.documentElement.scrollHeight-a.innerHeight);return[0,...[...c.querySelectorAll("section:not([hidden]) > article,section:not([hidden]) .letters")].map(h=>h.getBoundingClientRect().top+a.scrollY-64).filter(h=>h>0).map(h=>Math.min(h,o)),o]}function r(a){if(n.size!==e.length||i!==a)return;let c=s(a),o=a.scrollY;if(!c.at(-1))return;let h=Math.max(1,c.findIndex((u,d)=>d&&o<=u+1)),f=Math.max(0,Math.min(1,(o-c[h-1])/Math.max(1,c[h]-c[h-1])));for(let u of n)if(a!==u){let d=s(u),m=d.length===c.length?d[h-1]+f*(d[h]-d[h-1]):o/c.at(-1)*d.at(-1);u.scrollTo(0,m)}}for(let a of e)a.onload=()=>{let c=a.contentWindow,o=c.document;n.add(c);for(let f of["wheel","pointerdown","touchstart","keydown","pointerenter"])c.addEventListener(f,()=>i=c,{passive:!0});c.addEventListener("scroll",()=>r(c),{passive:!0});let h=[...o.querySelectorAll("nav button")];o.addEventListener("click",f=>{if(!f.isTrusted)return;let u=f.target.closest("button");if(!u)return;i=c;let d=u.dataset.jump,m=d?d==="payment"?2:1:h.indexOf(u);if(m!==-1){let p=new URL(location.href);p.searchParams.set("tab",Ji[m]),t(Ji[m]),history.replaceState(null,"",p)}for(let p of n)if(p!==c){let g=p.document;if(m!==-1)g.querySelectorAll("nav button")[m].click();else if(["like","join","complete","visited","interested"].includes(u.dataset.act)){let _=u.closest("article")?.id;_&&g.getElementById(_)?.querySelector('[data-act="'+u.dataset.act+'"]')?.click()}}})};return!0}var qe=l=>document.querySelector(l),zn=l=>Array.from(document.querySelectorAll(l)),Mt=qe(".stage"),ft=qe(".room"),sa=qe(".shadow"),ji=qe("canvas"),ra=zn("header a"),pt=matchMedia("(prefers-reduced-motion:reduce)").matches;ia()||(Kr(qe("#family"),qe(".bubble"),pt),na(qe("#family")),document.body.matches(".board-only,.panel-view")||Gl());function Gl(){let l=qe("dialog"),e=qe(".inspect"),t=qe(".turn canvas"),n=zn(".sides button"),i=E=>Math.min(1,Math.max(0,E)),s=E=>(E=i(E),E*E*(3-2*E)),r=E=>(E%144+144)%144,a=[],c=new WeakMap,o=0,h,f=!1,u=location.hash==="#cat",d=0,m=-1e4,p=u||location.hash==="#room",g=location.hash==="#back"?72:-10,_=null,v=null,x=null,S=0,I=0,T=0,R=0,L=!0,b,F=0,A=0,X=0,B=-500,W=[],ge=0,j=0,he=0,pe=!0,ie=ft.querySelector(".voice"),Me=ft.querySelector(".scene"),ue=hi(),Ee=zn(".rhythm-bar button"),Xe=qe(".rhythm-note span"),Fe=qe(".rhythm-note button"),Vt=["\u671D","\u663C","\u5915\u65B9","\u591C","\u6DF1\u591C"],je=[],st=null,Ie,Ze,ce=new URLSearchParams(location.search).get("time")||"auto",$e="",ke=-1,tt=9200,ht=-1,Pe=0,mt="";[...kn,"plan"].includes(ce)||(ce="auto");function lt(){let E=Date.now();if(Ze=Vn(E,je,ce,st),!Ze.canSample&&ce==="plan"){ce="auto",Ze=Vn(E,je,ce,st);let G=new URL(location.href);G.searchParams.delete("time"),history.replaceState(null,"",G)}let w=Vt[kn.indexOf(Ze.phase)];Xe.textContent=ce==="auto"?"\u65E5\u672C\u6642\u9593 \xB7 "+w:ce==="plan"?"\u30D7\u30EC\u30D3\u30E5\u30FC \xB7 \u6B21\u306E\u96C6\u307E\u308A\u306E\u5F53\u65E5\u671D":"\u30D7\u30EC\u30D3\u30E5\u30FC \xB7 "+w;for(let G of Ee)G.hidden=G.dataset.time==="plan"&&!Ze.canSample,G.setAttribute("aria-pressed",G.dataset.time===ce);mt!==Ze.key&&(mt=Ze.key,$e="",ke=-1,ht=-1,tt=A+9500),pe=!0,M()}Fe.onclick=()=>{let E=qe(".rhythm-help");E.hidden=!E.hidden,Fe.setAttribute("aria-expanded",String(!E.hidden))},Ee.forEach(E=>E.onclick=()=>{ce=E.dataset.time;let w=new URL(location.href);ce==="auto"?w.searchParams.delete("time"):w.searchParams.set("time",ce),history.replaceState(null,"",w),m=-1e4,lt(),pt||ft.animate([{opacity:.42},{opacity:1}],{duration:400})});let Ve=Hr(qe("#family"),qe(".bubble"),E=>{je=E,ge=0,ke=-1,lt()});setInterval(lt,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){Ct(),Pe=Date.now();return}lt(),Pe&&Date.now()-Pe>9e4&&Ze.phase!=="late"&&ue.returning(o)});let gt=()=>ce==="auto"&&ar(st,Date.now()),Ht=["#ff75b0","#48b9bb","#8381ef","#f69a54"];function M(){!I&&!document.hidden&&(L||l.open||v)&&(I=requestAnimationFrame(tn))}new IntersectionObserver(([E])=>{L=E.isIntersecting,X=0,L&&M()},{rootMargin:"80px"}).observe(Mt),document.addEventListener("visibilitychange",()=>{X=0,M()}),Or(Me).then(E=>{b=E,M()}).catch(E=>{console.error(E),ft.classList.add("static-room"),M()});let V=zn(".nebula-controls button"),Q=new URLSearchParams(location.search),re=sr.includes(Q.get("face"))?Q.get("face"):"neutral",ae=[...rr,"ride"].includes(Q.get("pose"))?Q.get("pose"):"none";function y(){for(let E of V)E.setAttribute("aria-pressed",E.dataset.face===re||E.dataset.pose===ae)}y(),V.forEach(E=>E.onclick=()=>{re=E.dataset.face||re,E.dataset.pose&&ae!==E.dataset.pose&&(ae=E.dataset.pose,d=0,x=null,S=0);let w=new URL(location.href);w.searchParams.set("face",re),w.searchParams.set("pose",ae),history.replaceState(null,"",w),m=-1e4,pe=!0,y(),M()});function U(){clearTimeout(Ie),lt();let E=Date.now(),w=st?.start>E?st.start:st?.end;Number.isFinite(w)&&w>E&&(Ie=setTimeout(U,Math.min(w-E,2147483647)))}window.addEventListener("postpet:trip",E=>{st=E.detail,U()});let N=()=>ae==="ride"?.5*Math.PI-.55:.204;function D(){m=A,pt&&setTimeout(()=>{m=-1e4,pe=!0,M()},1150),pe=!0,M()}function P(E,w=!1,G=""){E===0&&w&&D(),j=E,ge++,he=A,$e=w&&E===0?ue.touch(A/1e3,Ze):G,ke=A+(w?3350:2900),tt=A+8e3+Math.random()*5100,pe=!0,M()}function H(E){let w=Mt.getBoundingClientRect(),G=(E.clientX-w.left)/w.width,K=(E.clientY-w.top)/w.height,Z=-1,_e=1.14;W.forEach((Se,Qe)=>{let Je=Math.hypot((G-Se.x)/Se.r,(K-Se.y-Se.h*.62)/(Se.h*1.43));Je<_e&&(Z=Qe,_e=Je)});let me=W.targets?.find(Se=>Math.hypot((Se.x-G)*1.16,Se.y-K)<(Se.name==="receive"?.059:.082));return me&&(_e>.74||me.name==="receive")&&!pt?(ue.visit(me.name,o),P(0,!1,{receive:"\u30DD\u30B9\u30C8\u307E\u3067\u904B\u3093\u3067\u304F\u308B\u306B\u3083\uFF01",read:"\u672C\u3092\u8AAD\u3082\u3046\u304B\u306B\u3083",stars:"\u304A\u7A7A\u3092\u898B\u3066\u304F\u308B\u306B\u3083",check:"\u30D1\u30BD\u30B3\u30F3\u3092\u898B\u3066\u304F\u308B\u306B\u3083"}[me.name]),!0):Z>=0?(P(Z,!0),!0):!1}function O(E,w,G=null,K=0,Z=1,_e=0,me=0){let Se=se==="legacy",Qe=Se&&xe==="css",Je=l.open,pn=g*Math.PI/72,Wt=Math.cos(pn),En=Math.sin(pn),Ue=w?Mt:Qe&&G?G.querySelector(".face div"):Je?qe(".turn"):Mt;ft.parentNode!==Ue&&Ue.append(ft);let Gt=!(b||ft.classList.contains("static-room"))||!w&&(Wt<.09||!G||G.hidden);if(ft.hidden=Gt,Gt)return;let le=!w&&me<.44;if(ft.classList.toggle("small",le),w)ft.style.transform="none",ft.style.borderRadius="0";else if(Qe)ft.style.transform="none",ft.style.borderRadius="13%";else{let qt=Se?.36:.37333333333333335,It=Se?.1225:.36/3,ca=Se?.0546:.206/3,la=Je?1:.95*736/852,ha=Je?.5*852/736-.5:-.025*(1-me)+.95*_e;ft.style.transform="translateY("+ha*100+"%) rotate("+K+"deg) scale("+la*Z+") translate("+100*It*En+"%,"+100*ca*852/736*(1-me)+"%) scale("+qt*Wt+","+qt+")",ft.style.borderRadius=Se?"11.4% / 13.2%":"5.8% / 6.7%"}if(!b)return;let rt=gt();if(ie.hidden=u||rt,u||rt){W=[];let qt=_?.moved||S;(qt||pe||E-B>32)&&(b(A/1e3,u?d:F,0,le?368:qt?764:1120,!0,(A-m)/1e3,u?{face:re,prop:ae,ride:ae==="ride"}:{ride:!0}),B=E,pe=!1);return}let Et=w&&(_?.moved||S),Js=Et?480:le&&!Je?368:Je?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),aa=le?67:33;if(pe||Et||Me.width!==Js||E-B>=aa){let qt=(A-m)/1e3,It=ue.sample(o,A/1e3,F-.69813,qt,j===0&&A<ke,Ze);It.pet=f?1:0,!f&&It.say&&ht!==It.id&&A>=ke&&qt>2.2?(ht=It.id,P(0,!1,It.say),(It.action==="chat"||It.action==="hello")&&(It.face="talk")):!f&&A>tt&&Ze.phase!=="late"&&!pt&&It.action==="walk"&&ce!=="plan"&&P(1+ge%3),pt&&ke<0&&($e=Ze.message||Ve(0),j=0,ke=1/0),W=b(A/1e3,F,A<ke?j:-1,Js,!1,qt,{roomClock:o,life:It}),B=E,pe=!1}let Xt=W[j];if(!Xt)return;if(A>=ke){ie.style.opacity="0",Mt.removeAttribute("aria-description");return}let Qi=$e||Ve(ge);ie.textContent!==Qi&&(ie.textContent=Qi,Mt.setAttribute("aria-description",Qi));let Ks=Xt.front,js=le?Xt.x:Math.max(.38,Math.min(.62,Xt.x)),oa=Ks?Math.min(.721,Xt.y+Xt.h*1.96+.025):Math.max(.24,Xt.y-Xt.h*.72-.024);ie.classList.toggle("under",Ks),ie.style.left=js*100+"%",ie.style.top=oa*100+"%",ie.style.setProperty("--tip","clamp(16px,calc(50% + "+(Xt.x-js)*100+"cqw),100% - 16px)"),ie.style.setProperty("--speaker",Ht[j]),ie.style.opacity=Et?"0":"1"}function k(E,w){let G=new Image;G.decoding="async",G.onload=()=>{a[E]=G,M()},G.src=w}async function z(E){let w=await fetch("spin/turn"+E+".bin");if(!w.ok)throw Error("turn "+w.status);let G=await w.blob(),K=new DataView(await G.arrayBuffer());for(let Z=0;Z<K.byteLength;){let _e=K.getUint8(Z),me=K.getUint32(Z+1,!0);if(Z+=5,_e>143||!me||Z+me>K.byteLength)throw Error("turn data");k(_e,URL.createObjectURL(G.slice(Z,Z+me,"image/webp"))),Z+=me}}async function q(){for(let E of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(E.map(z))}function J(E,w){let G=r(Math.round(w)),K=a[G];for(let _e=1;!K&&_e<=72;_e++)K=a[r(G-_e)]||a[r(G+_e)];if(!K)return!1;if(c.get(E)===K)return!0;E.width<996&&(E.width=E.height=E===ji?1100:1320);let Z=E.getContext("2d",{alpha:!1});return Z.imageSmoothingQuality="high",Z.drawImage(K,0,0,E.width,E.height),c.set(E,K),!0}let $=new Image;$.src="home.png";let te=$.decode(),Ae=new WeakMap,se,Re,xe,ne=!1,oe=!1,we=!1,Le=zn(".versions button");function ze(E){let w=document.createElement("div");w.className="oldtoy",w.hidden=!0;let G=document.createElement("div");return G.className="fallback",G.innerHTML='<i class="stick"></i>'+Array.from({length:26},(K,Z)=>'<i class="layer" style="transform:translateZ('+(Z-13)*.66+"cqw) scale("+(1-.125*Math.pow((Z-13)/13,4))+');"></i>').join("")+'<div class="back"><b></b><em></em></div><div class="face"><div></div><i></i><i></i><i></i><b></b><b></b><b></b></div>',w.append(G),E.after(w),w}function nt(E){se=E,S=0,_=x=null;for(let w of Le)w.setAttribute("aria-pressed",w.dataset.v===se);if(E==="blue"&&!ne){ne=!0;for(let w of[134,0,72])k(w,"spin/f"+String(w).padStart(3,"0")+".webp");q()}E==="ice"&&!oe&&(oe=!0,te.then(()=>Wr($)).then(w=>{Re=w,M()}).catch(w=>{console.error(w),oe=!1,Le.filter(G=>G.dataset.v==="ice").forEach(G=>{G.disabled=!0,G.title="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F"}),se==="ice"&&nt("blue")})),E==="legacy"&&!we&&(we=!0,Promise.all([import("./legacy.js"),te]).then(([{build:w}])=>{let G=document.createElement("canvas"),K=w(G,$);xe=(Z,_e)=>{K(0,_e,0,0,-.3174),Z.width!==996&&(Z.width=Z.height=996);let me=Z.getContext("2d");me.clearRect(0,0,996,996),me.drawImage(G,78,0,996,996,0,0,996,996)}}).catch(()=>{xe="css",ze(ji),ze(t)}).finally(M)),M()}Le.forEach(E=>E.onclick=()=>{if(v)return;nt(E.dataset.v);let w=new URL(location.href);se==="ice"?w.searchParams.delete("v"):w.searchParams.set("v",se),history.replaceState(null,"",w)});function He(E,w){let G=E.parentElement,K=G.querySelector(".oldtoy"),Z=!!(_||x||S||v&&w!==0),_e=w*Math.PI/72,me=se==="legacy"&&xe==="css",Se=!0;if(K&&(K.hidden=!me),se==="blue")Ae.delete(E),Se=J(E,w);else{c.delete(E);let Qe=se==="ice"?Re:xe;Se=!!Qe;let Je=se+"/"+w+"/"+Z;Se&&Ae.get(E)!==Je&&(me?K.firstChild.style.transform="translateY(8.9cqw) rotateY("+_e+"rad)":Qe(E,_e,Z),Ae.set(E,Je))}return E.hidden=!Se||me,G.classList.toggle("busy",!Se),me?K:E}function de(){ra.forEach((E,w)=>E.setAttribute("aria-current",w===+!p)),Mt.setAttribute("aria-label",u?"\u30D4\u30F3\u30AF\u306E\u732B\u3002\u5DE6\u53F3\u306B\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u56DE\u8EE2\u3001\u30BF\u30C3\u30D7\u3067\u3042\u3044\u3055\u3064":p?"\u5DE6\u53F3\u306B\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u90E8\u5C4B\u3092\u56DE\u8EE2\u3001\u30AD\u30E3\u30E9\u3092\u30BF\u30C3\u30D7\u3067\u304A\u8A71\u3001\u4F59\u767D\u3092\u30BF\u30C3\u30D7\u3067\u7AEF\u672B\u3078":"\u5DE6\u53F3\u306B\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u56DE\u8EE2\u3001\u30BF\u30C3\u30D7\u3067\u90E8\u5C4B\u3078"),Mt.classList.toggle("open",p&&!v),e.hidden=!!v,e.title=u?"\u90E8\u5C4B\u306B\u623B\u308B":p?"\u30D4\u30F3\u30AF\u306E\u732B\u3092\u62E1\u5927":"\u7AEF\u672B\u3092\u62E1\u5927",e.setAttribute("aria-label",e.title),e.classList.toggle("exit-cat",u),qe(".rhythm").hidden=u||!p||!!v,qe(".poses").hidden=!u,qe(".nebula-controls").hidden=!u,Mt.classList.toggle("studio",u),u&&Mt.removeAttribute("aria-description"),qe("main .versions").hidden=p&&!v,M()}function Ce(E){v||l.open||!p||(u=E,d=0,S=0,x=_=null,pe=!0,m=-1e4,history.replaceState(null,"",E?"#cat":"#room"),de(),pt||ft.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}let De=zn(".poses button");De.forEach((E,w)=>E.onclick=()=>{let G=N()+w*Math.PI*.5-d;x={from:d,t:performance.now(),diff:Math.atan2(Math.sin(G),Math.cos(G))},S=0,_=null,M()});function Te(E){u&&Ce(!1),!(v||p===E)&&(p=E,S=0,x=_=null,history.replaceState(null,"",E?"#room":"#device"),v={t:performance.now(),angle:p?r(g+72)-72:-10},de())}ra.forEach((E,w)=>E.onclick=G=>{G.preventDefault(),Te(!w)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){p=!0,Ce(!0);return}if(location.hash==="#back"){u=!1,g=72,p=!1,v=null,de(),Ft();return}l.open&&l.close(),Te(location.hash==="#room")});function Ft(){p||v||l.open||(S=0,x=_=null,l.showModal(),qe(".turn").focus({preventScroll:!0}),M())}e.onclick=()=>p?Ce(!u):Ft,qe(".close").onclick=()=>l.close(),l.onclose=()=>{S=0,x=_=null,location.hash==="#back"&&history.replaceState(null,"","#device"),M()},n.forEach((E,w)=>E.onclick=()=>{S=0,_=null,x={t:performance.now(),from:g,diff:r(w*36-g+72)-72},M()});function Ct(){clearTimeout(h),f&&(f=!1,pe=!0,M())}for(let E of[Mt,qe(".turn")])E.onpointerdown=w=>{if(!(v||!w.isPrimary||w.button!==0)){if(E.setPointerCapture(w.pointerId),S=0,x=null,p&&!u&&!pt&&W[0]&&E===Mt){let G=Mt.getBoundingClientRect(),K=W[0];Math.hypot(((w.clientX-G.left)/G.width-K.x)/K.r,((w.clientY-G.top)/G.height-K.y-K.h*.62)/K.h)<1.09&&(h=setTimeout(()=>{!_||_.moved||_.id!==w.pointerId||(_.held=!0,f=!0,D(),P(0,!1,"\u3054\u308D\u3054\u308D\u2026\u6C17\u6301\u3061\u3044\u3044\u306B\u3083\u3093"))},410))}_={id:w.pointerId,x:w.clientX,y:w.clientY,last:w.clientX,t:w.timeStamp,angle:p?(u?d:F)*72/Math.PI:g,moved:!1},M()}},E.onpointermove=w=>{if(!_||w.pointerId!==_.id||_.held)return;let G=w.clientX-_.x;if(Math.hypot(G,w.clientY-_.y)>6&&(_.moved=!0),!_.moved)return;let K=144/(Math.min(E.clientWidth,window.innerWidth)*.94);if(p){let Z=(_.angle+G*K)*Math.PI/72;u?d=Z:F=Z,pe=!0}else g=_.angle+G*K;S=Math.max(-.25,Math.min(.25,.45*S+.55*(w.clientX-_.last)*K/Math.max(8,w.timeStamp-_.t))),_.last=w.clientX,_.t=w.timeStamp,M()},E.onpointerup=w=>{if(!_||_.id!==w.pointerId)return;let G=_;if(_=null,Ct(),!G.held){if(!G.moved&&E===Mt){if(u){D();return}if(p&&H(w))return;Te(!p);return}(pt||w.timeStamp-G.t>85)&&(S=0),M()}},E.onlostpointercapture=E.onpointercancel=()=>{Ct(),_=null,M()},E.onkeydown=w=>{if(p&&!v){if(w.key==="ArrowLeft"||w.key==="ArrowRight"){w.preventDefault();let G=w.key==="ArrowLeft"?-.19:.19;x=null,u?d+=G:F+=G,pe=!0,S=0,M()}else u&&w.key==="Escape"?Ce(!1):!u&&/^[1-4]$/.test(w.key)&&P(+w.key-1,!0);return}!p&&!v&&["ArrowLeft","ArrowRight"].includes(w.key)&&(w.preventDefault(),x=null,g+=w.key==="ArrowLeft"?-3:3,S=0,M())};Mt.onclick=E=>{E.detail===0&&(u?D():Te(!p))};function tn(E){I=0;let w=Math.min(42,Math.max(0,E-T));if(T=E,f&&(m=Math.max(m,A-590)),X&&!pt){let Z=Math.min(400,E-X);A+=Z;let _e=A-m;b&&!u&&!gt()&&(o+=.001*Z*(1-s(_e/170)+s((_e-1420)/510)))}if(X=E,p&&!v){if(u&&x){let Z=pt?1:i((E-x.t)/480);d=x.from+x.diff*s(Z),pe=!0,Z===1&&(x=null)}if(u&&De.forEach((Z,_e)=>{let me=Math.cos(d-N()-_e*Math.PI/2)>.998;Z.getAttribute("aria-pressed")!==String(me)&&Z.setAttribute("aria-pressed",me)}),!_&&S){let Z=S*w*Math.PI/72;u?d+=Z:F+=Z,S*=Math.exp(-w*.0064),Math.abs(S)<.001&&(S=0)}O(E,!0),(S||x||!pt)&&M();return}let G=0,K=0;if(v){let Z=pt?1:i((E-v.t)/(p?1090:930)),_e=p?Z:1-Z;if(K=s(_e/.48),g=v.angle*(1-K),G=s((_e-.38)/.62),Z===1&&(v=null,de(),p)){O(E,!0);return}}else if(x){let Z=pt?1:i((E-x.t)/(200+Math.abs(x.diff)*5.8));g=x.from+x.diff*s(Z),Z===1&&(x=null)}else!_&&!pt&&(g=r(g+S*w),S*=Math.exp(-w*.0054),Math.abs(S)<.001&&(S=0),l.open||(R+=w*.001));if(l.open){let Z=He(t,g);O(E,!1,Z),n.forEach((_e,me)=>_e.setAttribute("aria-pressed",Math.abs(r(g-me*36+72)-72)<1.5||me===1&&Math.abs(r(g-108+72)-72)<1.5))}else{let Z=He(ji,g),_e=(13+1.25*Math.sin(R*1.3))*(1-K),me=se==="legacy"?.36:1.12/3,Se=1+G*(1/(.95*736/852*me)-1),Qe=se==="legacy"?Z===ji?.0546:.049:.206/3,Je=.008*Math.sin(R*1.62)*(1-K),pn=Je-Qe*Se*G+.025*G/.95,Wt=s((G-.64)/.355);Z.style.transform="translate(-50%,"+100*pn+"%) rotate("+_e+"deg) scale("+Se+")",Z.style.opacity=1-Wt,sa.style.opacity=(1-s(G*3))*(.9+.1*Math.sin(R*1.62)),sa.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(g*Math.PI/72)))+")",O(E,!1,Z,_e,Se,Je,G)}(v||x||S||!pt)&&M()}let Ye=new URLSearchParams(location.search).get("v");nt(["blue","legacy"].includes(Ye)?Ye:"ice"),de(),location.hash==="#back"&&Ft()}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
