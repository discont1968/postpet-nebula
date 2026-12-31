var Pd=Object.defineProperty;var rn=(r,e)=>()=>(r&&(e=r(r=0)),e);var Ld=(r,e)=>{for(var t in e)Pd(r,t,{get:e[t],enumerable:!0})};function Sr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xt[r&255]+xt[r>>8&255]+xt[r>>16&255]+xt[r>>24&255]+"-"+xt[e&255]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[t&63|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[n&255]+xt[n>>8&255]+xt[n>>16&255]+xt[n>>24&255]).toLowerCase()}function Xe(r,e,t){return Math.max(e,Math.min(t,r))}function $d(r,e){return(r%e+e)%e}function _o(r,e,t){return(1-t)*r+t*e}function sr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function Yc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function oa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function aa(r){r in Tc||(Tc[r]=!0,console.warn(r))}function Jd(){let r={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===as&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===as&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===va?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return aa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return aa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ta]:{primaries:e,whitePoint:n,transfer:na,toXYZ:Ac,fromXYZ:Hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:as,toXYZ:Ac,fromXYZ:Hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),r}function Sn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ni(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Eo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ao(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ii.fromArray(r,s);let a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),h=e.dot(ii),c=t.dot(ii),l=n.dot(ii);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}function Bo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function lu(r,e,t,n,i,s,o,a){let h;if(e.side===Oc?h=n.intersectTriangle(o,s,i,!0,a):h=n.intersectTriangle(i,s,o,e.side===cs,a),h===null)return null;ns.copy(a),ns.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(ns);return c<t.near||c>t.far?null:{distance:c,point:ns.clone(),object:r}}function is(r,e,t,n,i,s,o,a,h,c){r.getVertexPosition(a,jr),r.getVertexPosition(h,Kr),r.getVertexPosition(c,es);let l=lu(r,e,t,n,jr,Kr,es,Fc);if(l){let f=new B;Un.getBarycoord(Fc,jr,Kr,es,f),i&&(l.uv=Un.getInterpolatedAttribute(i,a,h,c,f,new Ye)),s&&(l.uv1=Un.getInterpolatedAttribute(s,a,h,c,f,new Ye)),o&&(l.normal=Un.getInterpolatedAttribute(o,a,h,c,f,new B),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:h,c,normal:new B,materialIndex:0};Un.getNormal(jr,Kr,es,d.normal),l.face=d,l.barycoord=f}return l}function Jc(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function wt(r){let e={};for(let t=0;t<r.length;t++){let n=Jc(r[t]);for(let i in n)e[i]=n[i]}return e}function xa(){let r=0,e=0,t=0,n=0;function i(s,o,a,h){r=s,e=a,t=-3*s+3*o-2*a-h,n=2*s-2*o+a+h}return{initCatmullRom:function(s,o,a,h,c){i(o,a,c*(a-s),c*(h-o))},initNonuniformCatmullRom:function(s,o,a,h,c,l,f){let d=(o-s)/c-(a-s)/(c+l)+(a-o)/l,u=(a-o)/l-(h-o)/(l+f)+(h-a)/f;d*=l,u*=l,i(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}function Bc(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,h=r*a;return(2*t-2*n+s+o)*h+(-3*t+3*n-2*s-o)*a+s*r+t}function hu(r,e){let t=1-r;return t*t*e}function du(r,e){return 2*(1-r)*r*e}function uu(r,e){return r*r*e}function ur(r,e,t,n){return hu(r,e)+du(r,t)+uu(r,n)}function fu(r,e){let t=1-r;return t*t*t*e}function pu(r,e){let t=1-r;return 3*t*t*r*e}function mu(r,e){return 3*(1-r)*r*r*e}function gu(r,e){return r*r*r*e}function fr(r,e,t,n,i){return fu(r,e)+pu(r,t)+mu(r,n)+gu(r,i)}function ss(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function xu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var cs,Oc,Wo,Xo,Yo,$o,la,ha,da,pr,ua,fa,pa,ma,zc,ga,Jo,hr,Qo,Vc,Gc,qc,Wc,Xc,mr,ls,os,jo,Ko,ea,va,Xt,ta,na,as,si,ia,ra,dr,sa,oi,xt,wm,Yd,Ye,En,B,wo,Ec,Oe,So,Tc,Ac,Hc,Wt,Ai,hs,Qd,ds,jd,To,Ui,Fi,un,Mn,sn,zr,Hi,Ci,Ri,Pn,Ln,ni,or,Vr,Gr,ii,Kd,ar,Ho,gr,yn,Co,qr,kn,Ro,Wr,Io,us,yt,Ii,on,eu,tu,Dn,Xr,Pt,Cc,Rc,Bi,fs,nu,Ic,Zi,bn,Yr,cr,iu,ru,Zc,Pc,Lc,kc,su,Pi,Zo,Yt,an,_n,Po,wn,Li,ki,Dc,Lo,ko,Do,No,Uo,Fo,Un,$c,Nn,$r,ct,Mt,ou,ps,ms,at,Jr,au,kt,gs,vs,Qe,cu,qt,Oo,Di,Lt,lr,ut,st,Nc,ri,Qr,Uc,jr,Kr,es,zo,ts,Fc,ns,Oi,ai,ft,vr,ci,xr,Ct,Mr,xs,rs,Vo,Go,qo,Tn,Ms,ys,bs,_s,ws,yr,Ss,vu,br,cn,_r,fn,li,Es,Ts,As,Dt,Fn,Hs,Cs,Rs,wr,Bn,Is,Zs,Qc,Ps,Ma,Mu,ya,yu,bu,_u,wu,Su,Eu,Tu,ca,tt,Sm,ba=rn(()=>{cs=0,Oc=1,Wo=1,Xo=100,Yo=204,$o=205,la=0,ha=1,da=2,pr=3,ua=4,fa=5,pa=6,ma=7,zc=0,ga=300,Jo=1e3,hr=1001,Qo=1002,Vc=1006,Gc=1008,qc=1009,Wc=1015,Xc=1023,mr=2300,ls=2301,os=2302,jo=2400,Ko=2401,ea=2402,va="",Xt="srgb",ta="srgb-linear",na="linear",as="srgb",si=7680,ia=519,ra=35044,dr=2e3,sa=2001,oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wm=Math.PI/180,Yd=180/Math.PI;Ye=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let h=n[i+0],c=n[i+1],l=n[i+2],f=n[i+3],d=s[o+0],u=s[o+1],p=s[o+2],g=s[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=g;return}if(f!==g||h!==d||c!==u||l!==p){let x=1-a,m=h*d+c*u+l*p+f*g,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let A=Math.sqrt(v),M=Math.atan2(A,m*_);x=Math.sin(x*M)/A,a=Math.sin(a*M)/A}let w=a*_;if(h=h*x+d*w,c=c*x+u*w,l=l*x+p*w,f=f*x+g*w,x===1-a){let A=1/Math.sqrt(h*h+c*c+l*l+f*f);h*=A,c*=A,l*=A,f*=A}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],h=n[i+1],c=n[i+2],l=n[i+3],f=s[o],d=s[o+1],u=s[o+2],p=s[o+3];return e[t]=a*p+l*f+h*u-c*d,e[t+1]=h*p+l*d+c*f-a*u,e[t+2]=c*p+l*u+a*d-h*f,e[t+3]=l*p-a*f-h*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(i/2),f=a(s/2),d=h(n/2),u=h(i/2),p=h(s/2);switch(o){case"XYZ":this._x=d*l*f+c*u*p,this._y=c*u*f-d*l*p,this._z=c*l*p+d*u*f,this._w=c*l*f-d*u*p;break;case"YXZ":this._x=d*l*f+c*u*p,this._y=c*u*f-d*l*p,this._z=c*l*p-d*u*f,this._w=c*l*f+d*u*p;break;case"ZXY":this._x=d*l*f-c*u*p,this._y=c*u*f+d*l*p,this._z=c*l*p+d*u*f,this._w=c*l*f-d*u*p;break;case"ZYX":this._x=d*l*f-c*u*p,this._y=c*u*f+d*l*p,this._z=c*l*p-d*u*f,this._w=c*l*f+d*u*p;break;case"YZX":this._x=d*l*f+c*u*p,this._y=c*u*f+d*l*p,this._z=c*l*p-d*u*f,this._w=c*l*f-d*u*p;break;case"XZY":this._x=d*l*f-c*u*p,this._y=c*u*f-d*l*p,this._z=c*l*p+d*u*f,this._w=c*l*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],h=t[9],c=t[2],l=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-h)*u,this._y=(s-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(l-h)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(s+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(h+l)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(s+c)/u,this._y=(h+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+i*c-s*h,this._y=i*l+o*h+s*a-n*c,this._z=s*l+o*c+n*h-i*a,this._w=o*l-n*a-i*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,a),f=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*i-a*n),l=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+h*c+o*f-a*l,this.y=n+h*l+a*c-s*f,this.z=i+h*f+s*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=i*h-s*a,this.y=s*o-n*h,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new B,Ec=new En,Oe=class r{constructor(e,t,n,i,s,o,a,h,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c)}set(e,t,n,i,s,o,a,h,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],f=n[7],d=n[2],u=n[5],p=n[8],g=i[0],x=i[3],m=i[6],_=i[1],v=i[4],w=i[7],A=i[2],M=i[5],H=i[8];return s[0]=o*g+a*_+h*A,s[3]=o*x+a*v+h*M,s[6]=o*m+a*w+h*H,s[1]=c*g+l*_+f*A,s[4]=c*x+l*v+f*M,s[7]=c*m+l*w+f*H,s[2]=d*g+u*_+p*A,s[5]=d*x+u*v+p*M,s[8]=d*m+u*w+p*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*s*l+n*a*h+i*s*c-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],f=l*o-a*c,d=a*h-l*s,u=c*s-o*h,p=t*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(i*c-l*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(l*t-i*h)*g,e[5]=(i*s-a*t)*g,e[6]=u*g,e[7]=(n*h-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-i*c,i*h,-i*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new Oe;Tc={};Ac=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt=Jd();hs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ai===void 0&&(Ai=oa("canvas")),Ai.width=e.width,Ai.height=e.height;let i=Ai.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Sn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sn(t[n]/255)*255):t[n]=Sn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qd=0,ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Eo(i[o].image)):s.push(Eo(i[o]))}else s=Eo(i);n.url=s}return t||(e.images[this.uuid]=n),n}};jd=0,To=new B,Ui=class r extends oi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=hr,i=hr,s=Vc,o=Gc,a=Xc,h=qc,c=r.DEFAULT_ANISOTROPY,l=va){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Sr(),this.name="",this.source=new ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ga)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jo:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jo:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ui.DEFAULT_IMAGE=null;Ui.DEFAULT_MAPPING=ga;Ui.DEFAULT_ANISOTROPY=1;Fi=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,h=e.elements,c=h[0],l=h[4],f=h[8],d=h[1],u=h[5],p=h[9],g=h[2],x=h[6],m=h[10];if(Math.abs(l-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,w=(u+1)/2,A=(m+1)/2,M=(l+d)/4,H=(f+g)/4,y=(p+x)/4;return v>w&&v>A?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=M/n,s=H/n):w>A?w<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(w),n=M/i,s=y/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=H/s,i=y/s),this.set(n,i,s,t),this}let _=Math.sqrt((x-p)*(x-p)+(f-g)*(f-g)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(f-g)/_,this.z=(d-l)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},un=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,sn):sn.fromBufferAttribute(s,o),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Vr.subVectors(this.max,or),Hi.subVectors(e.a,or),Ci.subVectors(e.b,or),Ri.subVectors(e.c,or),Pn.subVectors(Ci,Hi),Ln.subVectors(Ri,Ci),ni.subVectors(Hi,Ri);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-ni.z,ni.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,ni.z,0,-ni.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-ni.y,ni.x,0];return!Ao(t,Hi,Ci,Ri,Vr)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,Hi,Ci,Ri,Vr))?!1:(Gr.crossVectors(Pn,Ln),t=[Gr.x,Gr.y,Gr.z],Ao(t,Hi,Ci,Ri,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new B,new B,new B,new B,new B,new B,new B,new B],sn=new B,zr=new un,Hi=new B,Ci=new B,Ri=new B,Pn=new B,Ln=new B,ni=new B,or=new B,Vr=new B,Gr=new B,ii=new B;Kd=new un,ar=new B,Ho=new B,gr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Ho)),this.expandByPoint(ar.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yn=new B,Co=new B,qr=new B,kn=new B,Ro=new B,Wr=new B,Io=new B,us=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Co.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Co);let s=e.distanceTo(t)*.5,o=-this.direction.dot(qr),a=kn.dot(this.direction),h=-kn.dot(qr),c=kn.lengthSq(),l=Math.abs(1-o*o),f,d,u,p;if(l>0)if(f=o*h-a,d=o*a-h,p=s*l,f>=0)if(d>=-p)if(d<=p){let g=1/l;f*=g,d*=g,u=f*(f+o*d+2*a)+d*(o*f+d+2*h)+c}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*h)+c;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*h)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-h),s),u=-f*f+d*(d+2*h)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-h),s),u=d*(d+2*h)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-h),s),u=-f*f+d*(d+2*h)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Co).addScaledVector(qr,d),u}intersectSphere(e,t){yn.subVectors(e.center,this.origin);let n=yn.dot(this.direction),i=yn.dot(yn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,h,c=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),l>=0?(s=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(s=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,h=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,h=(e.min.z-d.z)*f),n>h||a>i)||((a>n||n!==n)&&(n=a),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,n,i,s){Ro.subVectors(t,e),Wr.subVectors(n,e),Io.crossVectors(Ro,Wr);let o=this.direction.dot(Io),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,e);let h=a*this.direction.dot(Wr.crossVectors(kn,Wr));if(h<0)return null;let c=a*this.direction.dot(Ro.cross(kn));if(c<0||h+c>o)return null;let l=-a*kn.dot(Io);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class r{constructor(e,t,n,i,s,o,a,h,c,l,f,d,u,p,g,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c,l,f,d,u,p,g,x)}set(e,t,n,i,s,o,a,h,c,l,f,d,u,p,g,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=h,m[2]=c,m[6]=l,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),o=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(i),c=Math.sin(i),l=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*l,u=o*f,p=a*l,g=a*f;t[0]=h*l,t[4]=-h*f,t[8]=c,t[1]=u+p*c,t[5]=d-g*c,t[9]=-a*h,t[2]=g-d*c,t[6]=p+u*c,t[10]=o*h}else if(e.order==="YXZ"){let d=h*l,u=h*f,p=c*l,g=c*f;t[0]=d+g*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*l,t[9]=-a,t[2]=u*a-p,t[6]=g+d*a,t[10]=o*h}else if(e.order==="ZXY"){let d=h*l,u=h*f,p=c*l,g=c*f;t[0]=d-g*a,t[4]=-o*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*l,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let d=o*l,u=o*f,p=a*l,g=a*f;t[0]=h*l,t[4]=p*c-u,t[8]=d*c+g,t[1]=h*f,t[5]=g*c+d,t[9]=u*c-p,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let d=o*h,u=o*c,p=a*h,g=a*c;t[0]=h*l,t[4]=g-d*f,t[8]=p*f+u,t[1]=f,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=u*f+p,t[10]=d-g*f}else if(e.order==="XZY"){let d=o*h,u=o*c,p=a*h,g=a*c;t[0]=h*l,t[4]=-f,t[8]=c*l,t[1]=d*f+g,t[5]=o*l,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*l,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eu,e,tu)}lookAt(e,t,n){let i=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),Dn.crossVectors(n,Pt),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),Dn.crossVectors(n,Pt)),Dn.normalize(),Xr.crossVectors(Pt,Dn),i[0]=Dn.x,i[4]=Xr.x,i[8]=Pt.x,i[1]=Dn.y,i[5]=Xr.y,i[9]=Pt.y,i[2]=Dn.z,i[6]=Xr.z,i[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],f=n[5],d=n[9],u=n[13],p=n[2],g=n[6],x=n[10],m=n[14],_=n[3],v=n[7],w=n[11],A=n[15],M=i[0],H=i[4],y=i[8],E=i[12],T=i[1],b=i[5],R=i[9],S=i[13],C=i[2],U=i[6],q=i[10],W=i[14],k=i[3],Z=i[7],P=i[11],z=i[15];return s[0]=o*M+a*T+h*C+c*k,s[4]=o*H+a*b+h*U+c*Z,s[8]=o*y+a*R+h*q+c*P,s[12]=o*E+a*S+h*W+c*z,s[1]=l*M+f*T+d*C+u*k,s[5]=l*H+f*b+d*U+u*Z,s[9]=l*y+f*R+d*q+u*P,s[13]=l*E+f*S+d*W+u*z,s[2]=p*M+g*T+x*C+m*k,s[6]=p*H+g*b+x*U+m*Z,s[10]=p*y+g*R+x*q+m*P,s[14]=p*E+g*S+x*W+m*z,s[3]=_*M+v*T+w*C+A*k,s[7]=_*H+v*b+w*U+A*Z,s[11]=_*y+v*R+w*q+A*P,s[15]=_*E+v*S+w*W+A*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],h=e[9],c=e[13],l=e[2],f=e[6],d=e[10],u=e[14],p=e[3],g=e[7],x=e[11],m=e[15];return p*(+s*h*f-i*c*f-s*a*d+n*c*d+i*a*u-n*h*u)+g*(+t*h*u-t*c*d+s*o*d-i*o*u+i*c*l-s*h*l)+x*(+t*c*f-t*a*u-s*o*f+n*o*u+s*a*l-n*c*l)+m*(-i*a*l-t*h*f+t*a*d+i*o*f-n*o*d+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],f=e[9],d=e[10],u=e[11],p=e[12],g=e[13],x=e[14],m=e[15],_=f*x*c-g*d*c+g*h*u-a*x*u-f*h*m+a*d*m,v=p*d*c-l*x*c-p*h*u+o*x*u+l*h*m-o*d*m,w=l*g*c-p*f*c+p*a*u-o*g*u-l*a*m+o*f*m,A=p*f*h-l*g*h-p*a*d+o*g*d+l*a*x-o*f*x,M=t*_+n*v+i*w+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/M;return e[0]=_*H,e[1]=(g*d*s-f*x*s-g*i*u+n*x*u+f*i*m-n*d*m)*H,e[2]=(a*x*s-g*h*s+g*i*c-n*x*c-a*i*m+n*h*m)*H,e[3]=(f*h*s-a*d*s-f*i*c+n*d*c+a*i*u-n*h*u)*H,e[4]=v*H,e[5]=(l*x*s-p*d*s+p*i*u-t*x*u-l*i*m+t*d*m)*H,e[6]=(p*h*s-o*x*s-p*i*c+t*x*c+o*i*m-t*h*m)*H,e[7]=(o*d*s-l*h*s+l*i*c-t*d*c-o*i*u+t*h*u)*H,e[8]=w*H,e[9]=(p*f*s-l*g*s-p*n*u+t*g*u+l*n*m-t*f*m)*H,e[10]=(o*g*s-p*a*s+p*n*c-t*g*c-o*n*m+t*a*m)*H,e[11]=(l*a*s-o*f*s-l*n*c+t*f*c+o*n*u-t*a*u)*H,e[12]=A*H,e[13]=(l*g*i-p*f*i+p*n*d-t*g*d-l*n*x+t*f*x)*H,e[14]=(p*a*i-o*g*i-p*n*h+t*g*h+o*n*x-t*a*x)*H,e[15]=(o*f*i-l*a*i+l*n*h-t*f*h-o*n*d+t*a*d)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,c=s*o,l=s*a;return this.set(c*o+n,c*a-i*h,c*h+i*a,0,c*a+i*h,l*a+n,l*h-i*o,0,c*h-i*a,l*h+i*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,c=s+s,l=o+o,f=a+a,d=s*c,u=s*l,p=s*f,g=o*l,x=o*f,m=a*f,_=h*c,v=h*l,w=h*f,A=n.x,M=n.y,H=n.z;return i[0]=(1-(g+m))*A,i[1]=(u+w)*A,i[2]=(p-v)*A,i[3]=0,i[4]=(u-w)*M,i[5]=(1-(d+m))*M,i[6]=(x+_)*M,i[7]=0,i[8]=(p+v)*H,i[9]=(x-_)*H,i[10]=(1-(d+g))*H,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ii.set(i[0],i[1],i[2]).length(),o=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],on.copy(this);let c=1/s,l=1/o,f=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=l,on.elements[5]*=l,on.elements[6]*=l,on.elements[8]*=f,on.elements[9]*=f,on.elements[10]*=f,t.setFromRotationMatrix(on),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=dr,h=!1){let c=this.elements,l=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,g;if(h)p=s/(o-s),g=o*s/(o-s);else if(a===dr)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===sa)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=dr,h=!1){let c=this.elements,l=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),p,g;if(h)p=1/(o-s),g=o/(o-s);else if(a===dr)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===sa)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ii=new B,on=new yt,eu=new B(0,0,0),tu=new B(1,1,1),Dn=new B,Xr=new B,Pt=new B,Cc=new yt,Rc=new En,Bi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],h=i[1],c=i[5],l=i[9],f=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";fs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nu=0,Ic=new B,Zi=new En,bn=new yt,Yr=new B,cr=new B,iu=new B,ru=new En,Zc=new B(1,0,0),Pc=new B(0,1,0),Lc=new B(0,0,1),kc={type:"added"},su={type:"removed"},Pi={type:"childadded",child:null},Zo={type:"childremoved",child:null},Yt=class r extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new B,t=new Bi,n=new En,i=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new Oe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Lc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(cr,Yr,this.up):bn.lookAt(Yr,cr,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(bn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(su),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let f=h[c];s(e.shapes,f)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(e.materials,this.material[h]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];i.animations.push(s(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),l=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let h=[];for(let c in a){let l=a[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Yt.DEFAULT_UP=new B(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;an=new B,_n=new B,Po=new B,wn=new B,Li=new B,ki=new B,Dc=new B,Lo=new B,ko=new B,Do=new B,No=new Fi,Uo=new Fi,Fo=new Fi,Un=class r{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){an.subVectors(i,t),_n.subVectors(n,t),Po.subVectors(e,t);let o=an.dot(an),a=an.dot(_n),h=an.dot(Po),c=_n.dot(_n),l=_n.dot(Po),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*h-a*l)*d,p=(o*l-a*h)*d;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,i,s,o,a,h){return this.getBarycoord(e,t,n,i,wn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,wn.x),h.addScaledVector(o,wn.y),h.addScaledVector(a,wn.z),h)}static getInterpolatedAttribute(e,t,n,i,s,o){return No.setScalar(0),Uo.setScalar(0),Fo.setScalar(0),No.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(No,s.x),o.addScaledVector(Uo,s.y),o.addScaledVector(Fo,s.z),o}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),_n.subVectors(e,t),an.cross(_n).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),an.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Li.subVectors(i,n),ki.subVectors(s,n),Lo.subVectors(e,n);let h=Li.dot(Lo),c=ki.dot(Lo);if(h<=0&&c<=0)return t.copy(n);ko.subVectors(e,i);let l=Li.dot(ko),f=ki.dot(ko);if(l>=0&&f<=l)return t.copy(i);let d=h*f-l*c;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Li,o);Do.subVectors(e,s);let u=Li.dot(Do),p=ki.dot(Do);if(p>=0&&u<=p)return t.copy(s);let g=u*c-h*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ki,a);let x=l*p-u*f;if(x<=0&&f-l>=0&&u-p>=0)return Dc.subVectors(s,i),a=(f-l)/(f-l+(u-p)),t.copy(i).addScaledVector(Dc,a);let m=1/(x+g+d);return o=g*m,a=d*m,t.copy(n).addScaledVector(Li,o).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},$r={h:0,s:0,l:0};ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Wt.workingColorSpace){if(e=$d(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Bo(o,s,e+1/3),this.g=Bo(o,s,e),this.b=Bo(o,s,e-1/3)}return Wt.colorSpaceToWorking(this,i),this}setStyle(e,t=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=$c[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Wt.workingToColorSpace(Mt.copy(this),e),Math.round(Xe(Mt.r*255,0,255))*65536+Math.round(Xe(Mt.g*255,0,255))*256+Math.round(Xe(Mt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Mt.copy(this),t);let n=Mt.r,i=Mt.g,s=Mt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),h,c,l=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=l<=.5?f/(o+a):f/(2-o-a),o){case n:h=(i-s)/f+(i<s?6:0);break;case i:h=(s-n)/f+2;break;case s:h=(n-i)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=Xt){Wt.workingToColorSpace(Mt.copy(this),e);let t=Mt.r,n=Mt.g,i=Mt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL($r);let n=_o(Nn.h,$r.h,t),i=_o(Nn.s,$r.s,t),s=_o(Nn.l,$r.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new ct;ct.NAMES=$c;ou=0,ps=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Wo,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=$o,this.blendEquation=Xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ia,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wo&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Xo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ia&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ms=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},at=new B,Jr=new Ye,au=0,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:au++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ra,this.updateRanges=[],this.gpuType=Wc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix3(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix4(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyNormalMatrix(e),this.setXYZ(t,at.x,at.y,at.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.transformDirection(e),this.setXYZ(t,at.x,at.y,at.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ra&&(e.usage=this.usage),e}},gs=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vs=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Qe=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cu=0,qt=new yt,Oo=new Yt,Di=new B,Lt=new un,lr=new un,ut=new B,st=class r extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yc(e)?vs:gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Oe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return Oo.lookAt(e),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Lt.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(ut.addVectors(Lt.min,lr.min),Lt.expandByPoint(ut),ut.addVectors(Lt.max,lr.max),Lt.expandByPoint(ut)):(Lt.expandByPoint(lr.min),Lt.expandByPoint(lr.max))}Lt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)ut.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ut));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)ut.fromBufferAttribute(a,c),h&&(Di.fromBufferAttribute(e,c),ut.add(Di)),i=Math.max(i,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let y=0;y<n.count;y++)a[y]=new B,h[y]=new B;let c=new B,l=new B,f=new B,d=new Ye,u=new Ye,p=new Ye,g=new B,x=new B;function m(y,E,T){c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),d.fromBufferAttribute(s,y),u.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),l.sub(c),f.sub(c),u.sub(d),p.sub(d);let b=1/(u.x*p.y-p.x*u.y);isFinite(b)&&(g.copy(l).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(b),x.copy(f).multiplyScalar(u.x).addScaledVector(l,-p.x).multiplyScalar(b),a[y].add(g),a[E].add(g),a[T].add(g),h[y].add(x),h[E].add(x),h[T].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let y=0,E=_.length;y<E;++y){let T=_[y],b=T.start,R=T.count;for(let S=b,C=b+R;S<C;S+=3)m(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let v=new B,w=new B,A=new B,M=new B;function H(y){A.fromBufferAttribute(i,y),M.copy(A);let E=a[y];v.copy(E),v.sub(A.multiplyScalar(A.dot(E))).normalize(),w.crossVectors(M,E);let b=w.dot(h[y])<0?-1:1;o.setXYZW(y,v.x,v.y,v.z,b)}for(let y=0,E=_.length;y<E;++y){let T=_[y],b=T.start,R=T.count;for(let S=b,C=b+R;S<C;S+=3)H(e.getX(S+0)),H(e.getX(S+1)),H(e.getX(S+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new B,s=new B,o=new B,a=new B,h=new B,c=new B,l=new B,f=new B;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),l.subVectors(o,s),f.subVectors(i,s),l.cross(f),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(l),h.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,s),f.subVectors(i,s),l.cross(f),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(a,h){let c=a.array,l=a.itemSize,f=a.normalized,d=new c.constructor(h.length*l),u=0,p=0;for(let g=0,x=h.length;g<x;g++){a.isInterleavedBufferAttribute?u=h[g]*a.data.stride+a.offset:u=h[g]*l;for(let m=0;m<l;m++)d[p++]=c[u++]}return new kt(d,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let h=i[a],c=e(h,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let h=[],c=s[a];for(let l=0,f=c.length;l<f;l++){let d=c[l],u=e(d,n);h.push(u)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];l.push(u.toJSON(e.data))}l.length>0&&(i[h]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],f=s[c];for(let d=0,u=f.length;d<u;d++)l.push(f[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nc=new yt,ri=new us,Qr=new gr,Uc=new B,jr=new B,Kr=new B,es=new B,zo=new B,ts=new B,Fc=new B,ns=new B,Oi=class extends Yt{constructor(e=new st,t=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ts.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=a[h],f=s[h];l!==0&&(zo.fromBufferAttribute(f,e),o?ts.addScaledVector(zo,l):ts.addScaledVector(zo.sub(t),l))}t.add(ts)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),ri.copy(e.ray).recast(e.near),!(Qr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Qr,Uc)===null||ri.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(s).invert(),ri.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=o[x.materialIndex],_=Math.max(x.start,u.start),v=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let w=_,A=v;w<A;w+=3){let M=a.getX(w),H=a.getX(w+1),y=a.getX(w+2);i=is(this,m,e,n,c,l,f,M,H,y),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let x=p,m=g;x<m;x+=3){let _=a.getX(x),v=a.getX(x+1),w=a.getX(x+2);i=is(this,o,e,n,c,l,f,_,v,w),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],m=o[x.materialIndex],_=Math.max(x.start,u.start),v=Math.min(h.count,Math.min(x.start+x.count,u.start+u.count));for(let w=_,A=v;w<A;w+=3){let M=w,H=w+1,y=w+2;i=is(this,m,e,n,c,l,f,M,H,y),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(h.count,u.start+u.count);for(let x=p,m=g;x<m;x+=3){let _=x,v=x+1,w=x+2;i=is(this,o,e,n,c,l,f,_,v,w),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};ai=class r extends st{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let h=[],c=[],l=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(f,2));function p(g,x,m,_,v,w,A,M,H,y,E){let T=w/H,b=A/y,R=w/2,S=A/2,C=M/2,U=H+1,q=y+1,W=0,k=0,Z=new B;for(let P=0;P<q;P++){let z=P*b-S;for(let G=0;G<U;G++){let F=G*T-R;Z[g]=F*_,Z[x]=z*v,Z[m]=C,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[x]=0,Z[m]=M>0?1:-1,l.push(Z.x,Z.y,Z.z),f.push(G/H),f.push(1-P/y),W+=1}}for(let P=0;P<y;P++)for(let z=0;z<H;z++){let G=d+z+U*P,F=d+z+U*(P+1),J=d+(z+1)+U*(P+1),L=d+(z+1)+U*P;h.push(G,F,L),h.push(F,J,L),k+=6}a.addGroup(u,k,E),u+=k,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};ft=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vr=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ci=class r extends st{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],f=[],d=[],u=[],p=0,g=[],x=n/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(u,2));function _(){let w=new B,A=new B,M=0,H=(t-e)/n;for(let y=0;y<=s;y++){let E=[],T=y/s,b=T*(t-e)+e;for(let R=0;R<=i;R++){let S=R/i,C=S*h+a,U=Math.sin(C),q=Math.cos(C);A.x=b*U,A.y=-T*n+x,A.z=b*q,f.push(A.x,A.y,A.z),w.set(U,H,q).normalize(),d.push(w.x,w.y,w.z),u.push(S,1-T),E.push(p++)}g.push(E)}for(let y=0;y<i;y++)for(let E=0;E<s;E++){let T=g[E][y],b=g[E+1][y],R=g[E+1][y+1],S=g[E][y+1];(e>0||E!==0)&&(l.push(T,b,S),M+=3),(t>0||E!==s-1)&&(l.push(b,R,S),M+=3)}c.addGroup(m,M,0),m+=M}function v(w){let A=p,M=new Ye,H=new B,y=0,E=w===!0?e:t,T=w===!0?1:-1;for(let R=1;R<=i;R++)f.push(0,x*T,0),d.push(0,T,0),u.push(.5,.5),p++;let b=p;for(let R=0;R<=i;R++){let C=R/i*h+a,U=Math.cos(C),q=Math.sin(C);H.x=E*q,H.y=x*T,H.z=E*U,f.push(H.x,H.y,H.z),d.push(0,T,0),M.x=U*.5+.5,M.y=q*.5*T+.5,u.push(M.x,M.y),p++}for(let R=0;R<i;R++){let S=A+R,C=b+R;w===!0?l.push(C,C+1,S):l.push(C+1,C,S),y+=3}c.addGroup(m,y,w===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class r extends ci{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ct=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,h=s-1,c;for(;a<=h;)if(i=Math.floor(a+(h-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)h=i-1;else{h=i;break}if(i=h,n[i]===o)return i/(s-1);let l=n[i],d=n[i+1]-l,u=(o-l)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),h=t||(o.isVector2?new Ye:new B);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,i=[],s=[],o=[],a=new B,h=new yt;for(let u=0;u<=e;u++){let p=u/e;i[u]=this.getTangentAt(p,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Xe(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(h.makeRotationAxis(a,p))}o[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Xe(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(h.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends Ct{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ye){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=h-this.aX,u=c-this.aY;h=d*l-u*f+this.aX,c=d*f+u*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xs=class extends Mr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};rs=new B,Vo=new xa,Go=new xa,qo=new xa,Tn=class extends Ct{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new B){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:h===0&&a===s-1&&(a=s-2,h=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:(rs.subVectors(i[0],i[1]).add(i[0]),c=rs);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:(rs.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=rs),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(l),u);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),Vo.initNonuniformCatmullRom(c.x,f.x,d.x,l.x,p,g,x),Go.initNonuniformCatmullRom(c.y,f.y,d.y,l.y,p,g,x),qo.initNonuniformCatmullRom(c.z,f.z,d.z,l.z,p,g,x)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(c.x,f.x,d.x,l.x,this.tension),Go.initCatmullRom(c.y,f.y,d.y,l.y,this.tension),qo.initCatmullRom(c.z,f.z,d.z,l.z,this.tension));return n.set(Vo.calc(h),Go.calc(h),qo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new B().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ms=class extends Ct{constructor(e=new Ye,t=new Ye,n=new Ye,i=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ye){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,i.x,s.x,o.x,a.x),fr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ys=class extends Ct{constructor(e=new B,t=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new B){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(fr(e,i.x,s.x,o.x,a.x),fr(e,i.y,s.y,o.y,a.y),fr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bs=class extends Ct{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends Ct{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Ct{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ur(e,i.x,s.x,o.x),ur(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yr=class extends Ct{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(ur(e,i.x,s.x,o.x),ur(e,i.y,s.y,o.y),ur(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Ct{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,h=i[o===0?o:o-1],c=i[o],l=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Bc(a,h.x,c.x,l.x,f.x),Bc(a,h.y,c.y,l.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ye().fromArray(i))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:xs,CatmullRomCurve3:Tn,CubicBezierCurve:Ms,CubicBezierCurve3:ys,EllipseCurve:Mr,LineCurve:bs,LineCurve3:_s,QuadraticBezierCurve:ws,QuadraticBezierCurve3:yr,SplineCurve:Ss}),br=class r extends st{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),h=Math.floor(i),c=a+1,l=h+1,f=e/a,d=t/h,u=[],p=[],g=[],x=[];for(let m=0;m<l;m++){let _=m*d-o;for(let v=0;v<c;v++){let w=v*f-s;p.push(w,-_,0),g.push(0,0,1),x.push(v/a),x.push(1-m/h)}}for(let m=0;m<h;m++)for(let _=0;_<a;_++){let v=_+c*m,w=_+c*(m+1),A=_+1+c*(m+1),M=_+1+c*m;u.push(v,w,M),u.push(w,A,M)}this.setIndex(u),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(g,3)),this.setAttribute("uv",new Qe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},cn=class r extends st{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,l=[],f=new B,d=new B,u=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let _=[],v=m/n,w=0;m===0&&o===0?w=.5/t:m===n&&h===Math.PI&&(w=-.5/t);for(let A=0;A<=t;A++){let M=A/t;f.x=-e*Math.cos(i+M*s)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(i+M*s)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),x.push(M+w,1-v),_.push(c++)}l.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let v=l[m][_+1],w=l[m][_],A=l[m+1][_],M=l[m+1][_+1];(m!==0||o>0)&&u.push(v,w,M),(m!==n-1||h<Math.PI)&&u.push(w,A,M)}this.setIndex(u),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(g,3)),this.setAttribute("uv",new Qe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_r=class r extends st{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],h=[],c=[],l=new B,f=new B,d=new B;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){let g=p/i*s,x=u/n*Math.PI*2;f.x=(e+t*Math.cos(x))*Math.cos(g),f.y=(e+t*Math.cos(x))*Math.sin(g),f.z=t*Math.sin(x),a.push(f.x,f.y,f.z),l.x=e*Math.cos(g),l.y=e*Math.sin(g),d.subVectors(f,l).normalize(),h.push(d.x,d.y,d.z),c.push(p/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){let g=(i+1)*u+p-1,x=(i+1)*(u-1)+p-1,m=(i+1)*(u-1)+p,_=(i+1)*u+p;o.push(g,x,_),o.push(x,m,_)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},fn=class r extends st{constructor(e=new yr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,h=new B,c=new Ye,l=new B,f=[],d=[],u=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(u,2));function g(){for(let v=0;v<t;v++)x(v);x(s===!1?t:0),_(),m()}function x(v){l=e.getPointAt(v/t,l);let w=o.normals[v],A=o.binormals[v];for(let M=0;M<=i;M++){let H=M/i*Math.PI*2,y=Math.sin(H),E=-Math.cos(H);h.x=E*w.x+y*A.x,h.y=E*w.y+y*A.y,h.z=E*w.z+y*A.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let w=1;w<=i;w++){let A=(i+1)*(v-1)+(w-1),M=(i+1)*v+(w-1),H=(i+1)*v+w,y=(i+1)*(v-1)+w;p.push(A,M,y),p.push(M,H,y)}}function _(){for(let v=0;v<=t;v++)for(let w=0;w<=i;w++)c.x=v/t,c.y=w/i,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new vu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};li=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Es=class extends li{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jo,endingEnd:jo}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],h=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ko:s=e,a=2*t-n;break;case ea:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ko:o=e,h=2*n-t;break;case ea:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),g=p*p,x=g*p,m=-d*x+2*d*g-d*p,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,v=(-1-u)*x+(1.5+u)*g+.5*p,w=u*x-u*g;for(let A=0;A!==a;++A)s[A]=m*o[l+A]+_*o[c+A]+v*o[h+A]+w*o[f+A];return s}},Ts=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=(n-t)/(i-t),f=1-l;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[h+d]*l;return s}},As=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ss(t,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ss(e.times,Array),values:ss(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new As(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Es(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case ls:t=this.InterpolantFactoryMethodLinear;break;case os:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return ls;case this.InterpolantFactoryMethodSmooth:return os}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(i!==void 0&&xu(i))for(let a=0,h=i.length;a!==h;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===os,s=e.length-1,o=1;for(let a=1;a<s;++a){let h=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(i)h=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[d+p]||g!==t[u+p]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Dt.prototype.ValueTypeName="";Dt.prototype.TimeBufferType=Float32Array;Dt.prototype.ValueBufferType=Float32Array;Dt.prototype.DefaultInterpolation=ls;Fn=class extends Dt{constructor(e,t,n){super(e,t,n)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=mr;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;Hs=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}};Hs.prototype.ValueTypeName="color";Cs=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}};Cs.prototype.ValueTypeName="number";Rs=class extends li{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)En.slerpFlat(s,0,o,c-a,o,c,h);return s}},wr=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Rs(this.times,this.values,this.getValueSize(),e)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;Bn=class extends Dt{constructor(e,t,n){super(e,t,n)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=mr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;Is=class extends Dt{constructor(e,t,n,i){super(e,t,n,i)}};Is.prototype.ValueTypeName="vector";Zs=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,f){return c.push(l,f),this},this.removeHandler=function(l){let f=c.indexOf(l);return f!==-1&&c.splice(f,2),this},this.getHandler=function(l){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qc=new Zs,Ps=class{constructor(e){this.manager=e!==void 0?e:Qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";Ma="\\[\\]\\.:\\/",Mu=new RegExp("["+Ma+"]","g"),ya="[^"+Ma+"]",yu="[^"+Ma.replace("\\.","")+"]",bu=/((?:WC+[\/:])*)/.source.replace("WC",ya),_u=/(WCOD+)?/.source.replace("WCOD",yu),wu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ya),Su=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ya),Eu=new RegExp("^"+bu+_u+wu+Su+"$"),Tu=["material","materials","bones","map"],ca=class{constructor(e,t,n){let i=n||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mu,"")}static parseTrackName(e){let t=Eu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Tu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=ca;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Sm=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var Pu,Lu,ku,Du,Nu,Uu,Fu,Bu,Ou,zu,Vu,Gu,qu,Wu,Xu,Yu,$u,Ju,Qu,ju,Ku,ef,tf,nf,rf,sf,of,af,cf,lf,hf,df,uf,ff,pf,mf,gf,vf,xf,Mf,yf,bf,_f,wf,Sf,Ef,Tf,Af,Hf,Cf,Rf,If,Zf,Pf,Lf,kf,Df,Nf,Uf,Ff,Bf,Of,zf,Vf,Gf,qf,Wf,Xf,Yf,$f,Jf,Qf,jf,Kf,ep,tp,np,ip,rp,sp,op,ap,cp,lp,hp,dp,up,fp,pp,mp,gp,vp,xp,Mp,yp,bp,_p,wp,Sp,Ep,Tp,Ap,Hp,Cp,Rp,Ip,Zp,Pp,Lp,kp,Dp,Np,Up,Fp,Bp,Op,zp,Vp,Gp,qp,Wp,Xp,Yp,$p,Jp,Qp,jp,Kp,e1,t1,n1,i1,r1,s1,o1,a1,c1,l1,h1,d1,u1,$e,He,jc,hi,zi,fy,py,my,gy,vy,ln=rn(()=>{ba();ba();Pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lu=`#ifdef USE_ALPHAHASH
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
#endif`,ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fu=`#ifdef USE_AOMAP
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
#endif`,Bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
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
#endif`,zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Xu=`#ifdef USE_BUMPMAP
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Zf=`struct PhysicalMaterial {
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
}`,Pf=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vf=`#if defined( USE_POINTS_UV )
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
#endif`,Gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Bp=`#if DEPTH_PACKING == 3200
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
}`,Op=`#define DISTANCE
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
}`,zp=`#define DISTANCE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,Yp=`uniform vec3 diffuse;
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
}`,$p=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,t1=`#define PHONG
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
}`,n1=`#define PHONG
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
}`,i1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,o1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,h1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,u1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Pu,alphahash_pars_fragment:Lu,alphamap_fragment:ku,alphamap_pars_fragment:Du,alphatest_fragment:Nu,alphatest_pars_fragment:Uu,aomap_fragment:Fu,aomap_pars_fragment:Bu,batching_pars_vertex:Ou,batching_vertex:zu,begin_vertex:Vu,beginnormal_vertex:Gu,bsdfs:qu,iridescence_fragment:Wu,bumpmap_pars_fragment:Xu,clipping_planes_fragment:Yu,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Ju,clipping_planes_vertex:Qu,color_fragment:ju,color_pars_fragment:Ku,color_pars_vertex:ef,color_vertex:tf,common:nf,cube_uv_reflection_fragment:rf,defaultnormal_vertex:sf,displacementmap_pars_vertex:of,displacementmap_vertex:af,emissivemap_fragment:cf,emissivemap_pars_fragment:lf,colorspace_fragment:hf,colorspace_pars_fragment:df,envmap_fragment:uf,envmap_common_pars_fragment:ff,envmap_pars_fragment:pf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:Tf,envmap_vertex:gf,fog_vertex:vf,fog_pars_vertex:xf,fog_fragment:Mf,fog_pars_fragment:yf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:_f,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Sf,lights_pars_begin:Ef,lights_toon_fragment:Af,lights_toon_pars_fragment:Hf,lights_phong_fragment:Cf,lights_phong_pars_fragment:Rf,lights_physical_fragment:If,lights_physical_pars_fragment:Zf,lights_fragment_begin:Pf,lights_fragment_maps:Lf,lights_fragment_end:kf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:Ff,map_fragment:Bf,map_pars_fragment:Of,map_particle_fragment:zf,map_particle_pars_fragment:Vf,metalnessmap_fragment:Gf,metalnessmap_pars_fragment:qf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:Yf,morphtarget_pars_vertex:$f,morphtarget_vertex:Jf,normal_fragment_begin:Qf,normal_fragment_maps:jf,normal_pars_fragment:Kf,normal_pars_vertex:ep,normal_vertex:tp,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:sp,iridescence_pars_fragment:op,opaque_fragment:ap,packing:cp,premultiplied_alpha_fragment:lp,project_vertex:hp,dithering_fragment:dp,dithering_pars_fragment:up,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:vp,shadowmask_pars_fragment:xp,skinbase_vertex:Mp,skinning_pars_vertex:yp,skinning_vertex:bp,skinnormal_vertex:_p,specularmap_fragment:wp,specularmap_pars_fragment:Sp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:Hp,uv_pars_fragment:Cp,uv_pars_vertex:Rp,uv_vertex:Ip,worldpos_vertex:Zp,background_vert:Pp,background_frag:Lp,backgroundCube_vert:kp,backgroundCube_frag:Dp,cube_vert:Np,cube_frag:Up,depth_vert:Fp,depth_frag:Bp,distanceRGBA_vert:Op,distanceRGBA_frag:zp,equirect_vert:Vp,equirect_frag:Gp,linedashed_vert:qp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:Yp,meshlambert_vert:$p,meshlambert_frag:Jp,meshmatcap_vert:Qp,meshmatcap_frag:jp,meshnormal_vert:Kp,meshnormal_frag:e1,meshphong_vert:t1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:r1,meshtoon_vert:s1,meshtoon_frag:o1,points_vert:a1,points_frag:c1,shadow_vert:l1,shadow_frag:h1,sprite_vert:d1,sprite_frag:u1},He={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},jc={basic:{uniforms:wt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:wt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ct(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:wt([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:wt([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:wt([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new ct(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:wt([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:wt([He.points,He.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:wt([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:wt([He.common,He.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:wt([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:wt([He.sprite,He.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:wt([He.common,He.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:wt([He.lights,He.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};jc.physical={uniforms:wt([jc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};hi=(1+Math.sqrt(5))/2,zi=1/hi,fy=[new B(-hi,zi,0),new B(hi,zi,0),new B(-zi,0,hi),new B(zi,0,hi),new B(0,hi,-zi),new B(0,hi,zi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],py=new Float32Array(16),my=new Float32Array(9),gy=new Float32Array(4),vy={[la]:ha,[da]:pa,[ua]:ma,[pr]:fa,[ha]:la,[pa]:da,[ma]:ua,[fa]:pr}});function $t(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),h=Math.PI/4;Er.copy(e),Er[n]=0,Er.normalize();let c=.5*o/(o+a),l=1-Er.angleTo(r)/h;return Math.sign(Er[t])===1?l*c:a/(o+a)+c+c*(1-l)}var Er,Vi,_a=rn(()=>{ln();Er=new B;Vi=class r extends ai{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,g=new B,x=.5/o;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(h.fromArray(f,m),c.copy(h),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[m+0]=l.x*Math.sign(h.x)+c.x*s,f[m+1]=l.y*Math.sign(h.y)+c.y*s,f[m+2]=l.z*Math.sign(h.z)+c.z*s,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),u[_+0]=$t(g,c,"z","y",s,n),u[_+1]=1-$t(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),u[_+0]=1-$t(g,c,"z","y",s,n),u[_+1]=1-$t(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),u[_+0]=1-$t(g,c,"x","z",s,e),u[_+1]=$t(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),u[_+0]=1-$t(g,c,"x","z",s,e),u[_+1]=1-$t(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),u[_+0]=1-$t(g,c,"x","y",s,e),u[_+1]=1-$t(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),u[_+0]=$t(g,c,"x","y",s,e),u[_+1]=1-$t(g,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}}});function el(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,h=new st,c=0;for(let l=0;l<r.length;++l){let f=r[l],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,u,l),c+=u}}if(t){let l=0,f=[];for(let d=0;d<r.length;++d){let u=r[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+l);l+=r[d].attributes.position.count}h.setIndex(f)}for(let l in s){let f=Kc(s[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,f)}for(let l in o){let f=o[l][0].length;if(f===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let d=0;d<f;++d){let u=[];for(let g=0;g<o[l].length;++g)u.push(o[l][g][d]);let p=Kc(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(p)}}return h}function Kc(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let l=r[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let o=new e(s),a=new kt(o,t,n),h=0;for(let c=0;c<r.length;++c){let l=r[c];if(l.isInterleavedBufferAttribute){let f=h/t;for(let d=0,u=l.count;d<u;d++)for(let p=0;p<t;p++){let g=l.getComponent(d,p);a.setComponent(d+f,p,g)}}else o.set(l.array,h);h+=l.count*t}return i!==void 0&&(a.gpuType=i),a}var tl=rn(()=>{ln()});function il(r,e){if(r===1)return Sa;let t=(r-1)/2,n=e===1?[[.095,-.57,0],[0,0,0],[0,0,0]]:[[.121,-.806,.586],[-.069,-.567,0],[.231,-.644,-.616]];return Sa.map((i,s)=>i.map((o,a)=>o+(n[s][a]-o)*t))}function rl(r){let n=(u,p)=>{let g=p<=1?p:2-p;return[u*g,(.064+(p<=1?.066:-.066))*Rt(wa*g),.009*Rt(p*wa)]},i=u=>{let p=[],g=0,x;for(let m=0;m<=160;m++){let _=n(u,m/80);x&&(g+=Math.hypot(..._.map((v,w)=>v-x[w]))),p.push({p:_,length:g}),x=_}return{list:p,length:g}},s=.4,o=.9;for(let u=0;u<22;u++){let p=(s+o)/2;i(p).length<p1*r?s=p:o=p}let a=(s+o)/2,{length:h,list:c}=i(a),l=Math.round(h/.055),f=1,d=Array.from({length:l},(u,p)=>{let g=(p+.5)*h/l;for(;c[f].length<g;)f++;let x=c[f-1],m=c[f],_=(g-x.length)/(m.length-x.length);return x.p.map((v,w)=>v+(m.p[w]-v)*_)});return{d:a,length:h,beads:d,base:r===1.25?.865:.762}}function Ls(r,e,t,n,i,s){r.v+=Jt*(n-e*Rt(r.q)-t*r.v),r.q+=Jt*r.v,(r.q<i||r.q>s)&&(r.q=ui(r.q,i,s),r.v*=-.18)}var Rt,St,nl,ks,di,wa,ui,Jt,pn,f1,Sa,ol,p1,Tr,m1,sl,g1,Ds,Ea=rn(()=>{({sin:Rt,cos:St,atan2:nl,max:ks,min:di,PI:wa}=Math),ui=(r,e,t)=>ks(e,di(t,r)),Jt=1/120,pn=13*wa/180,f1=Array.from({length:3},()=>[.188,.28,.184]),Sa=[[.044,-.389,.193],[-.132,-.223,0],[.056,-.244,-.223]];ol=[-.055,.052,-.093],p1=1.1107026633;Tr={1.25:rl(1.25),1.5:rl(1.5)},m1=()=>({q:0,v:0}),sl=[1.12,.94,.69];g1=[[1,.004,.084,1],[.84,-.01,.073,1.08],[1.35,.017,.1,.94]],Ds=class{constructor(){this.mode="natural",this.loads=[],this.axes=Array.from({length:5},m1),this.rest()}rest(){for(let e of this.axes)e.q=e.v=0;this.lag=this.t=this.speed=this.lift=this.dx=this.dy=0,this.moving=!1}configure(e,t,n){if(this.mounts===e&&this.finish===n&&this.preset===this.mode)return;this.mounts=e,this.finish=n,this.preset=this.mode;let i=this.mode==="light";this.loads=e.map(({body:s,hinge:o,slot:a},h)=>{let[c,l,f,d]=g1[(n+h)%3],u=s.position.clone();u.x+=.019*t,u.y-=(.007+l)*t;let p=u.length(),g=p+(f*t)**2/p;u.applyQuaternion(o.quaternion).add(o.position);let x=u.z/g,m=o.position.y;return{gravity:(i?40:30)/g+16/(c*g),damping:(i?5.6:3.55)*d/Math.sqrt(c),tangent:.076+.405*x,lift:.14+a*.08,arm:(.33-m)*.58,depth:.18*x,gain:i?.6:1,limit:i?.195:.28}})}push(e,t=0){this.dx+=ui(e,-.68,.68),this.dy+=ui(t,-.28,.28),this.moving=!0,this.t=0}advance(e,t,n,i=1){if(!this.moving)return;this.lag+=ui(e,0,.1);let s=Math.floor(this.lag/Jt+1e-8);if(!s)return;let o=ui(this.dx/(s*Jt),-9,9),a=ui(this.dy/(s*Jt),-4,4);this.dx=this.dy=0;let h=il(i,t),c=1+.18*(i-1),{d:l}=Tr[n],f=sl.slice(0,t).reduce((g,x)=>g+x,0),[d,u,...p]=this.axes;for(let g=0;g<s;g++){let x=(o-this.speed)*21,m=(a-this.lift)*23;this.speed+=x*Jt,this.lift+=m*Jt;let _=52/l/c,v=-.2*x+.42*m+.105*this.speed**2,w=d.v,A=u.v;Ls(d,_,5.5-.35*f,v/c,-.1,.175),Ls(u,44/l/c,5.1,-.31*x/c,-.33,.33);for(let M=0;M<t;M++){let H=this.loads[M];if(H&&this.mode!=="classic"){let E=-H.tangent*x+H.lift*m-H.arm*(d.v-w)/Jt-H.depth*(u.v-A)/Jt;Ls(p[M],H.gravity,H.damping,H.gain*E/c,-H.limit,H.limit);continue}let y=sl[M];Ls(p[M],39/-h[M][1],5.9/y,(-.205*x-.48*(d.v-w)/Jt+.065*m)/(y*c),-.34,.34)}this.t+=Jt}this.lag-=s*Jt,(this.t>3.25||this.t>.27&&this.axes.every(g=>Math.abs(g.q)<.002&&Math.abs(g.v)<.02))&&this.rest()}pose(e,t,n,i=1){let[s,o,...a]=this.axes,{base:h,d:c}=Tr[t],l=nl(Rt(pn)*St(e),St(pn)),f=-nl(Rt(pn)*Rt(e),St(pn)),d=a.map((m,_)=>l+m.q),u=h+.037+.115*(l-pn)+s.q,p=o.q;if(i>1&&n){let m=il(i,n);u=ui(u+.022*(i-1),.72,1.01);let _=.58+c*Rt(u)*St(p),v=1.197-c*St(u)-.036,w=2;for(let A=0;A<n;A++){let[M,H]=m[A],y=.09*i+.022,E=b=>_+M*St(b)-H*Rt(b)-y-1.023,T=d[A];for(let b=0;b<6&&E(T)<0;b++)T+=di(.2,-E(T)/(-H*.77));d[A]=T,w=di(w,E(T))}return{a:u,b:p,angles:d,pitch:f,gap:w,x:_,y:v}}n&&t===1.5&&(u=di(u,.799+.23*(1-St(e))));let g=m=>Math.sqrt(ks(0,1-(m/1.177)**2))*(1-.148*m/1.177);function x(){let m=10,_=.58+c*Rt(u)*St(p),v=1.197-c*St(u)-.036;m=di(m,_-.061-g(ks(0,v-.064)));for(let w=0;w<n;w++){let[A,M]=Sa[w],[H,y]=f1[w],E=d[w]+ol[w],T=A*St(d[w])-M*Rt(d[w])-Math.abs(St(E))*H/2-Math.abs(Rt(E))*y/2,b=v+A*Rt(d[w])+M*St(d[w])-Math.abs(Rt(E))*H/2-Math.abs(St(E))*y/2-.018;m=di(m,_+T-g(ks(0,b))-.015)}return m}for(let m=0;m<5;m++){let _=x();if(_>=-.024)break;u+=di(.125,(-_-.024)/(.75*c))}return{a:u,b:p,angles:d,pitch:f,gap:x()+.024,x:.58+c*Rt(u)*St(p),y:1.197-c*St(u)-.036}}}});function Ta({actors:r,group:e,obj:t,shape:n,shadow:i,view:s,rot:o,box:a}){let h={};function c(N,Q,ve=0,xe=0,Ce=0){let Re=new vr;return Re.name=Q,Re.position.set(ve,xe,Ce),N.add(Re),h[Q]=Re,Re}let l=c(r,"root"),f=c(l,"body"),d=c(f,"hips"),u=.00206;d.scale.setScalar(u);let p=c(d,"head",0,684,0),g=e(p,0,-684,0),x=c(d,"grip",0,289,335),m=e(x),_=e(d),v=[],w=[],A=[],M=[],H=new B,y=0;function E(N,Q,ve,xe=.26,Ce=4){return t(N,n("courier"+y++,()=>Q),ve,0,0,0,xe,Ce)}function T(N,Q,ve,xe,Ce=.7,Re=()=>0,Le=.26,be=4){let pe=Q.map(()=>new B),Ie=Q.map(me=>new B(...me)),we=ve.map(([me,fe,V])=>{let he=Ie[fe].clone().sub(Ie[me]).cross(Ie[V].clone().sub(Ie[me])).normalize();if(he.lengthSq())for(let Me of[me,fe,V])pe[Me].add(he);return he});pe.forEach(me=>me.normalize());let ge=new Map;ve.forEach(([me,fe,V,he],Me)=>{if(!we[Me].lengthSq())return;let Se=he??xe;ge.has(Se)||ge.set(Se,{pos:[],n:[],shade:[]});let{pos:Pe,n:Fe,shade:I}=ge.get(Se);if((N===g||N===d)&&[me,fe,V].some(X=>Ie[X].z>112)){let se=function(Ee,Te,De,Ue){if(!Ue){for(let[_e,ae]of[Ee,Te,De])Pe.push(_e.x,_e.y,_e.z),Fe.push(ae.x,ae.y,ae.z),I.push(nt(Re(_e.x,_e.y,_e.z)));return}let Be=(_e,ae)=>[_e[0].clone().lerp(ae[0],.5),_e[1].clone().lerp(ae[1],.5)],D=Be(Ee,Te),ee=Be(Te,De),de=Be(De,Ee);se(Ee,D,de,Ue-1),se(Te,ee,D,Ue-1),se(De,de,ee,Ue-1),se(D,ee,de,Ue-1)},X=[me,fe,V].map(Ee=>[Ie[Ee],pe[Ee].clone().lerp(we[Me],Ce).normalize()]);se(...X,3);return}for(let X of[me,fe,V]){let se=pe[X].clone().lerp(we[Me],Ce).normalize();Pe.push(...Q[X]),Fe.push(...se.toArray()),I.push(nt(Re(...Q[X])))}});for(let[me,{pos:fe,n:V,shade:he}]of ge){let Me=new st;Me.setAttribute("position",new Qe(fe,3)),Me.setAttribute("normal",new Qe(V,3)),Me.ao=he,E(N,Me,me,me===On?.95:Le,me===On?5:be)}}function b(N,Q,ve,xe,Ce,Re,Le,be){let pe=Q.flat(),Ie=[],we=Q[0].length;for(let ge=0;ge<Q.length-1;ge++)for(let me=0;me<we;me++){let fe=ge*we+me,V=ge*we+(me+1)%we,he=V+we,Me=fe+we,Se=Le?.(me,ge);(me+ge)%2?Ie.push([fe,V,he,Se],[he,Me,fe,Se]):Ie.push([fe,V,Me,Se],[V,he,Me,Se])}T(N,pe,Ie,ve,xe,Ce,Re,be)}function R(N,Q,ve,xe=16,Ce=1,Re=.72,Le,be=.25){let pe=Q.map(([Ie,we,ge,me=0,fe=0,V=0])=>Array.from({length:xe},(he,Me)=>{let Se=(Me+V)*2*ot/xe;return[me+we*cl(Ne(Se),Ce),Ie,fe+ge*cl(rt(Se),Ce)]}));b(N,pe,ve,Re,Le,be)}function S(N,Q,ve,xe,Ce,Re,Le,be,pe=12,Ie=8,we=.68,ge,me=.22,fe=4){let V=Array.from({length:Ie+1},(he,Me)=>{let Se=ot*(Me/Ie-.5);return Array.from({length:pe},(Pe,Fe)=>{let I=(Fe+Me%2*.24)*2*ot/pe;return[Q+Ce*rt(Se)*Ne(I),ve+Re*Ne(Se),xe+Le*rt(Se)*rt(I)]})});b(N,V,be,we,ge,me,void 0,fe)}function C(N,Q,ve,xe,Ce,Re,Le,be,pe,Ie){let we=new fn(new Tn(Q.map(me=>new B(...me))),Ce,ve,Re,!1),ge=Array.from({length:Ce+1},(me,fe)=>Array.from({length:Re},(V,he)=>{let Me=(fe*(Re+1)+he)*3;return Array.from(we.attributes.position.array.slice(Me,Me+3))}));b(N,ge,xe,Le,be,pe,void 0,Ie)}let U=i(l,.17,-.05,1.58,.72,.22,.002),q=i(l,0,0,1.01,.41,.36,.004);for(let N of[U,q])N.form.col=5457273;R(g,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],al,16,.94,.77,(N,Q,ve)=>.68*nt((495-Q)/108)+nt(ve/120)*(.31*Ar(zn(N)-198,Q-664,99,98)+.09*Ar(zn(N)-196,Q-655,117,122)+.18*Ar(N,Q-524,96,24))+.17*Ar(zn(N)-166,Q-925,120,54),.37);for(let N of[-1,1]){let Q=c(p,N<0?"earL":"earR",N*175,211,0),ve=e(Q,-N*175,-895,0);w.push(Q);let xe=[],Ce=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let be=0;be<11;be++){let Ie=function(we,ge){let me=zn(we),fe=Math.max(0,1-(me/.46)**2),V=1-me**1.54,[he,Me,Se,Pe]=[[776,169,177,121],[936,172,166,130],[998+V*61,166,159,124],[1030+V*99,159,153,117],[1041+(me<.5?117+26*fe:72*V),154,146,112],[1054+V*154,151,144,106],[1176+V*97,142,117,84],[1276+V*39,135,86,62],[1347+V*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][be],Fe=[1,1,.92,.72,.405,1,1,1,1,1,1][be],I=we*(me<.51?Fe:1);return[N*(Me+Se*I),he,18+(ge?-1:1)*Pe*ll(Math.max(0,1-I*I),.41)+(ge?0:9*fe*(be<5))]},pe=[];for(let we of Ce)pe.push(Ie(we,!1));for(let we of Ce.slice(1,-1).reverse())pe.push(Ie(we,!0));xe.push(pe)}b(ve,xe,al,.77,(be,pe,Ie)=>.35*nt((92-zn(be))/90)*nt((1200-pe)/180)+.09*nt((960-pe)/60),.21,(be,pe)=>pe>=5?v1:pe<4&&be>=3&&be<7?Ns:16755400);let Re=e(g,N*193,674,339);Re.rotation.y=N*.305,A.push(Re);let Le=[];for(let be=0;be<=22;be++){let pe=ot*(be/22-.5),Ie=(N<0?-.29:-.54)*rt(pe),we=[];for(let ge=0;ge<32;ge++){let me=ge<7?-ot/2+(Ie+ot/2)*ge/7:ge<18?Ie+(ot/2-Ie)*(ge-7)/11:ot/2+ot*(ge-18)/14;we.push([94*rt(pe)*Ne(me),96*Ne(pe),54*rt(pe)*rt(me)])}Le.push(we)}b(Re,Le,Ns,.035,(be,pe,Ie)=>.28*nt(1-Ie/28),.31,be=>be<7||be>24?Ns:On)}let W=e(g,0,535,352);C(W,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,On,32,10,.08,()=>0,.53,5);for(let N of[-1,1])S(W,N*83,18,-7,13.5,13.5,13.5,On,12,9,.04,()=>0,.53,5);R(d,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(N,Q,ve)=>.7*nt((Q-237)/180)+.33*Ar(N,Q-259,193,116)*nt(ve/80)+.16*nt((115-Q)/48));for(let N of[-1,1]){let Q=c(d,N<0?"footL":"footR",N*108,0,0);M.push(Q),R(Q,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(be,pe,Ie)=>nt(pe/117)*.65+.31*nt(1-pe/23)),i(l,N*108*u,.08,.239,.276,.69,.006).form.col=6698325;let ve=c(d,N<0?"shoulderL":"shoulderR",175*N,333,38);v.push(ve);let xe=c(ve,N<0?"pawL":"pawR",57*N,-157,30);R(ve,[[-204,0,0,57*N,31],[-167,59,61,63*N,32],[-123,66,65,53*N,27],[-65,59,57,35*N,14],[-5,47,54,4*N,0],[26,0,0,0,-5]],16751552,11,.94,.71,(be,pe,Ie)=>.42*nt((pe+75)/93)),S(xe,5*N,-15,7,60,56,61,16751552,11,7,.68);let Ce=e(_),Re=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],Le=Re.map(([be,pe,Ie,we],ge)=>{let[me,,fe]=Re[Math.max(0,ge-1)],[V,,he]=Re[Math.min(ge+1,Re.length-1)],Me=Math.atan2(V-me,he-fe);return Array.from({length:10},(Se,Pe)=>{let Fe=Pe*ot/5;return[N*(be+we*rt(Fe)*rt(Me)),pe+we*Ne(Fe),Ie-we*rt(Fe)*Ne(Me)]})});b(Ce,Le,16751037,.74,(be,pe,Ie)=>.38*nt((210-Ie)/130)+.06*nt((247-pe)/57))}let Z=16774388,P=16775927,z=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],G=[...z,...z.map(([N,Q])=>[N,Q,-14])],F=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let N=0;N<4;N++){let Q=(N+1)%4;F.push([Q,N,N+4],[Q,N+4,Q+4])}T(m,G,F,Z,1,(N,Q)=>.054+.09*nt(-Q/120),.12);for(let N=0;N<6;N++){let Q=82+N*2.35;T(m,[[-141,Q,1+N],[0,Q-114,1+N],[141,Q,1+N],[141,Q+3,1+N],[-141,Q+3,1+N]],[[0,1,2],[0,2,3],[0,3,4]],Z,1,()=>.078+N*.048,.05)}T(m,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],P,1,()=>0,.29);let J=c(d,"tail",0,122,-139),Y=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([N,Q,ve,xe,Ce,Re])=>Array.from({length:12},(Le,be)=>{let pe=be*ot/6;return[N+xe*rt(pe),Q+Ce*rt(pe),ve+Re*Ne(pe)]}));b(J,Y,16354229,.69,(N,Q)=>.38*nt((276-N)/160)+.08*nt((Q-460)/70)*nt((620-Q)/90),.26,re);function re(N,Q){return Q>=10?Ns:16354229}let O=c(x,"book");for(let N of[-1,1]){let Q=e(O,N*71,0,0);if(Q.rotation.y=-N*.29,a(Q,0,0,0,145,183,28,16774631,7),a(Q,0,0,16,151,194,10,8485853,4),a(Q,0,0,22,125,165,3,12171007,4),N===1){a(Q,0,16,25,69,43,3,16775151);for(let ve of[-1,1])a(Q,ve*17,25,28,41,6,4,15169966).rotation.z=ve*.55}}a(O,0,0,3,19,193,39,6773416,7);let ie=[[],[]];for(let N=0;N<2;N++)for(let Q of[-1,1]){let ve=e(g,Q*193,670,357);ve.rotation.y=Q*.38;let xe=N?29:-14;C(ve,[[-78,0,0],[-48,xe*.74,8],[0,xe,12],[48,xe*.74,8],[78,0,0]],13,On,12,8,.1,()=>0,.4,5);for(let Ce of[-78,78])S(ve,Ce,0,0,13,13,13,On,9,6,.2,()=>0,.4,5);ie[N].push(ve)}let j=c(g,"jaw",0,524,364);S(j,0,0,0,43,43,16,On,16,10,.15,()=>0,.36,5);let oe=e(j);S(oe,0,-20,14,25,12,5,16744611,14,8,.21);let ce=c(x,"cup"),$=[];R(ce,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),S(ce,0,62,0,109,4,98,11359035),C(ce,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let N of[-1,1])S(ce,15*N,0,113,13,35,6,16776410);for(let N=0;N<3;N++){let Q=e(ce);S(Q,0,0,0,13,16,13,16774893,7,6),$.push(Q)}let K=new Map([["letter",m],["book",O],["cup",ce]]),ne=e(l);for(let N of[-1,1]){let Q=e(ne);Q.rotation.z=N*ot/4,S(Q,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}S(ne,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let ue=Array.from({length:5},()=>{let N=e(ne);return S(N,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),N}),ye=e(l);for(let N of[-1,1]){let Q=e(ye);Q.rotation.z=-N*.73,S(Q,N*.037,0,0,.083,.145,.066,16733845)}let ke=e(O);a(ke,70,0,-17,139,177,4,16773055,1);function te(N,Q){if(K.has(N))throw Error("Duplicate prop");x.add(Q),K.set(N,Q)}function le(N,Q,ve,xe,Ce,Re,Le={}){let be=Le.ride,pe=xe||be?{face:Le.face||"neutral",prop:Le.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:be?"ride":"pose",grip:Le.prop&&Le.prop!=="none"?1:0,release:0,offer:0}:Le.life,{nap:Ie=0,stretch:we=0,eager:ge=0,play:me=0,swat:fe=0,hop:V=0,rest:he=0,groom:Me=0,sip:Se=0,tea:Pe=0,friend:Fe=0,extra:I=0,check:X=0}=pe,se=pe.pet||0,Ee=Ne(2.17*N+.21*Ne(N*.71)),Te=Math.pow(Math.max(0,rt(N*2.5+.47*Ne(N*2.2))),19),De=Me*(.56+.42*Ne(7.31*he)),Ue=Ie*(.72+.27*Ne(he*1.72)),Be=V+.06*I*(1+Ne(N*13)),D=me*(1-pe.focus);ne.visible=D>.01,ne.position.set(1.42*pe.track||0,1.06+.57*rt(he*2.34)+fe*.44,1.07),ne.scale.setScalar(.03+D*(.96+.16*Ne(N*9))),ne.rotation.z=.36*Ne(N*3),ue.forEach((Ze,Je)=>{let At=(Je*.2+N*1.32)%1;Ze.position.set(.31*Ne(7*Je)*At,-.42*At,.31*rt(7*Je)*At),Ze.scale.setScalar(Ne(At*ot))}),ye.visible=!xe&&Re<1.54&&Re>.01,ye.position.set(-.93+.13*Ne(Re*4),1.85+Re*.66+.15*se*Ne(4*N),.69),ye.scale.setScalar(Math.max(.001,Ne(ot*nt(Re/1.54)))*(1+I*.45)),$.forEach((Ze,Je)=>{let At=(Je/3+N*.71)%1;Ze.position.set(53*Ne(Je*4+At*1.4),84+At*143,84+At*31),Ze.scale.setScalar(.01+Ne(At*ot))}),ke.rotation.y=-ot*Gi((he-2.23)/.91),ke.visible=pe.read>.5&&he>2.23&&he<3.14;let{action:ee,read:de,offer:_e,release:ae,speed:Ae,stride:ze,headTurn:Ge}=pe,We=Ne(ot*nt(Re/1.18))**2,Ke=Ne(ot*nt(Re/.54)),je=xe?N*.8:N*1.8,zt=Ne(je*1.53),gt=xe?.3:1,Zt=se||Re<1.1?"happy":pe.face,dt=Zt==="curious",Tt=Zt==="sleepy",Vt=Zt==="talk",tn=Zt==="surprise",wi=Zt==="happy",ji=!(xe&&Le.fixed)&&(xe?zn(Ne((N+1.3)*.933))<.067:pe.blink),Ki=wi||Tt||ji,nn=Ne(ze)*Ae*(1-pe.focus);l.position.set(pe.x,0,pe.z),l.rotation.y=pe.yaw,f.position.set(.041*nn+.034*ge*Ne(he*7),.14*Ke+.045*zn(nn)+Be,0),d.scale.y=u*(1+(xe?0:.008*Ee)+.072*we-.055*Ie-.06*V),d.position.y=-.025*Ie,f.rotation.z=-.049*nn;for(let Ze=0;Ze<2;Ze++){let Je=2*Ze-1;M[Ze].position.z=be?142:nn*Je*97+Ie*108,M[Ze].position.y=be?43:Ie*24+(1-pe.focus)*Ae*Math.max(0,Je*rt(ze))*78,M[Ze].rotation.x=be?-.62:.31*Je*nn-Ie*.59,v[Ze].scale.y=1+.34*we+.22*fe,v[Ze].position.z=38+74*we+55*fe,v[Ze].rotation.x=be?-1.44:.54*Je*nn+.07*Ne(je+Ze)-.13-1.13*we-.89*fe-.75*X*(.75+.25*Ne(he*9+Ze*ot))-(Ze?1.51*Me:0)-.45*Ie,v[Ze].rotation.z=Je*(.05+.046*Ne(je+Ze)+1.05*we+.42*ge+(Ze?1.03*fe+1.17*Fe+.62*Me+.66*De+1.75*We+.65*Number(Vt):.25*We)),A[Ze].visible=!Ki,A[Ze].scale.set(tn?1.04:1,tn?1.14:dt&&Ze===0?.9:1,1),ie[0][Ze].visible=Ki&&!wi,ie[1][Ze].visible=wi,w[Ze].rotation.z=Je*(.03*Ne(je*1.13+Ze)*gt+.12*We-.06*Number(tn)+.12*Number(Tt)+.21*Te*(Ze?.4:1)+.13*Ie+.15*we+.16*se-.086*fe)}p.position.y=684+5*zt*gt-46*Ue+15*we+3*Ee*gt,p.rotation.set((xe?0:be?-.12:-.303)+gt*.029*Ne(je)+.19*de-.2*(pe.stars||0)+.26*Ue-.19*we-.092*Se-.17*D*rt(he*2.34)+.18*D+.12*De+.047*Fe*Ne(he*9)+.1*Number(Tt)+.031*Number(Vt)*Ne(7*je)-.1*We,Ge+gt*(.11-.08*Ie)*Ne(je*.71)+.065*de*Ne(je*1.75)+.18*Me,gt*.042*Ne(je*.9)+.17*We+.15*Number(dt)-.105*Number(Tt)-.19*Ue-.1*fe-.14*De+.19*se*Ne(4*N)),J.visible=!be,J.rotation.x=gt*(.117-.085*Ie)*Ne(je*1.3-.4)-.092*nn+.16*Ie,J.rotation.z=gt*.047*Ne(je)+.16*We+.086*nn-.31*Ie+.08*we+.14*ge*Ne(he*6.3)+.14*fe,J.rotation.y=.13*gt*Ne(je*.72)+.14*Te+.19*D*Ne(he*4)-.32*Ie,W.visible=!tn&&we<.65,W.scale.set(wi?1.1:1,Vt?.79:1,1),j.visible=tn||Vt||we>.65,j.position.y=tn||we>.65?534:504,j.scale.set(tn?.77:1,tn?.94:we>.65?we:.37+.33*(1+Ne(N*16+Ne(N*5))),1),oe.visible=Vt;let er=pe.grip>.12&&!be;for(let Ze of v)Ze.visible=!er;_.visible=er,x.visible=er;for(let[Ze,Je]of K)Je.visible=Ze===pe.prop;let Gt=4*zt*gt+22*We+28*_e+22*de+96*Se;if(_.position.y=Gt,x.position.set(0,289+Gt+ae*112+156*Ne(ae*ot),335+ae*176+20*de+103*Se),x.rotation.x=-.24*Ne(ae*ot)-.17*de-.29*Se,x.scale.setScalar(Math.max(.001,pe.grip*(1-.48*ae)*(1-Gi((ae-.88)/.12)))),q.scale.x=1.02-Ke*.26-V*.6+.13*Ie,l.children.forEach(Ze=>{Ze.form?.mode===3&&(Ze.visible=!be)}),pe.peek!=null){let Ze=pe.peek,Je=Gi((Ze-.12)/1.12)*(1-Gi((Ze-3.01)/1.14)),At=go=>Math.exp(-Math.pow((Ze-go)/.108,2)),Jn=At(1.72)+At(2.2),rc=4.1,sc=-.82,oc=rc*rt(.441)-sc*Ne(.441);if(l.position.lerp(new B(-oc*Ne(ve),sc*rt(.441)+rc*Ne(.441)-1.45,oc*rt(ve)),Je),l.rotation.y+=Math.atan2(Ne(-ve-l.rotation.y),rt(-ve-l.rotation.y))*Je,l.scale.setScalar(1+Je*1.16),f.rotation.x=-.25*Je,f.position.y+=Je*(.04*Jn-.24+.028*Ne(5*Ze)),p.rotation.y*=1-Je,p.rotation.z+=Je*(.1+.065*Ne(4*Ze)),p.rotation.x+=.09*Je,q.visible=Je<.06,Je>.28){_.visible=x.visible=!1;for(let go of v)go.visible=!0}let Si=v[1],Zr=Gi((Ze-.88)/.54)*(1-Gi((Ze-2.42)/.52));Si.rotation.x+=(-2.52+.92*Jn-Si.rotation.x)*Zr,Si.rotation.z+=(.88+.12*Jn-Si.rotation.z)*Zr,Si.position.z+=Zr*(30+25*Jn),Si.scale.y+=.28*Zr+.16*Jn}else l.scale.setScalar(1),f.rotation.x=0;return pe}return{scene:l,unit:u,tick:le,joints:h,attach:te,anchor(N){return H.set(0,312,0).applyMatrix4(p.matrixWorld).applyMatrix4(s),{front:o.elements[2]*l.position.x+o.elements[10]*l.position.z>.22,x:.5+H.x/N,y:.5-H.y/N*852/736,r:1.03/N,h:1.31/N}}}}var ot,Ne,rt,zn,ll,al,v1,Ns,On,cl,nt,Ar,Gi,Aa=rn(()=>{ln();ot=Math.PI,{sin:Ne,cos:rt,abs:zn,pow:ll}=Math,al=16755142,v1=16741538,Ns=16770444,On=1060458,cl=(r,e)=>Math.sign(r)*ll(zn(r),e),nt=r=>Math.max(0,Math.min(r,1)),Ar=(r,e,t,n=t)=>Math.exp(-((r/t)**2+(e/n)**2)),Gi=r=>(r=nt(r),r*r*(3-2*r))});var Hy,Cy,Ry,Iy,Zy,Py,Ly,hl=rn(()=>{Aa();({sin:Hy,cos:Cy,PI:Ry,abs:Iy,min:Zy,max:Py,exp:Ly}=Math)});function dl(r,e,t){let n=Tr[r].length,i=Tr[r].beads.length,s=t===2,o=[0,.946,.815,.883,.946][e]+(t===3?.075:t===2?-.014:-.045),a=t===3?-.36:s?-.53:-.27,h=Ca(Us(o),-Ha(o),0),c=Ca(Ha(o)*Us(a),Us(o)*Us(a),Ha(a)),l=(s?.373:t===3?.305:.381)*r/1.5;class f extends Ct{constructor(v){super(),this.end=h.clone().multiplyScalar(v),this.arcLengthDivisions=768}getPoint(v,w=Ca()){let A=1-Math.abs(1-2*v),M=1-A,H=A*(A*(3-2*A)+1.17*M*M),y=3*A*M*(A+.56*M)*(v<.5?-1:1);return w.copy(this.end).multiplyScalar(H).addScaledVector(c,l*y)}}let d=.18,u=n/2;for(let _=0;_<23;_++){let v=(d+u)/2;new f(v).getLength()<n?d=v:u=v}let p=new f((d+u)/2),g=Array.from({length:i},(_,v)=>p.getPointAt((.5+v/i)%1));return{line:p,balls:g,at:_=>g[(i+3*_)%i],tangent:_=>p.getTangentAt(.5+3*_/i)}}var By,Us,Ha,Oy,zy,Vy,Ca,qi,ul=rn(()=>{ln();hl();Ea();({PI:By,sin:Us,cos:Ha,max:Oy,min:zy}=Math),Vy=new cn(.024,16,12),Ca=(...r)=>new B(...r);qi=[[0,1.012,1.087,1.175],[.2,1.005,1.08,1.176],[.4,1.055,1.146,1.267],[.6,1.157,1.239,1.36],[.8,1.301,1.366,1.454],[1,1.473,1.534,1.607]]});function Wi(r,e,t,n=x1){let i=new Oi(e,null);return i.userData=n,i.position.copy(t),r.add(i),i}function Ra(r,e,t,n,i,s,o,a){let h=Wi(r,new _r(t,n,10,40).scale(1,o,1),e,a);return h.rotation.set(0,i,s),h}function M1(r){let e=[],t=new Set,n=[];for(let i of r){let s=i.geometry.attributes.position;for(let o=0;o<s.count;o++)n.push(vt().fromBufferAttribute(s,o))}for(let i=0;i<150;i++){let s=i*2.399963,o=1-2*(i+.5)/150,a=Math.sqrt(1-o*o),h=vt(a*Math.cos(s),o,a*Math.sin(s)),c=-1/0,l;for(let f of n){let d=h.dot(f);d>c&&(c=d,l=f)}t.has(l)||(t.add(l),e.push(l))}return e}function fl(r){let e=new ft,t=new ft,n=new ft,i=new Ds,s=r.length;Ra(e,vt(.457,1.065,.008),.069,.028,.25,0,1,{color:[.36,.83,.96,.73],metal:.25,rough:.15}),Ra(e,vt(.527,1.128,.009),.057,.012,.88,-.69,1.55),e.add(t),t.position.set(.58,1.197,0),t.add(n),Wi(t,new Vi(.075,.049,.05,3,.019),vt(.017,.005,0)).rotation.z=.25;let{line:o,balls:a}=dl(1.5,4,s),h=s===1?[0]:s===2?[1,-1]:[1,0,-1],c=s===1?[0]:s===2?[.65,-.55]:[.81,0,-.65],l=1/a.length;Wi(n,new fn(o,144,.0075,10),vt());let f=new cn(.024,14,10),d=h.map((m,_)=>.5+m*(s===2?4:3)*l+(r[_].mount.chainEndEyeCenter?0:.5*l));Wi(n,el(a.map((m,_)=>{let v=.5+_*l;for(let w of d)Math.abs(v-w-Math.round(v-w))<.51*l&&!r[d.indexOf(w)].mount.chainEndEyeCenter&&(v+=Math.sign(v-w-Math.round(v-w))*.003);return f.clone().translate(...o.getPointAt(v%1).toArray())})),vt());let u=r.map(({mount:m,parts:_,sku:v},w)=>{let A=h[w],M=d[w],H=new ft,y=new ft,E=new ft;H.position.copy(o.getPointAt(M)),n.add(H),H.add(y),y.add(E);let T=m.bodyToStudy,b=vt(...m.chainEndEyeAxis||m.eyeAxis),R=vt(...m.chainEndEyeCenter||m.eye);E.scale.setScalar(T),E.position.copy(R).multiplyScalar(-T);let S=_.filter(J=>J.name==="Body");for(let J of _)(J.name!=="JumpRing"||m.chainEndEyeCenter)&&Wi(E,J.geometry,vt(),J.material);let C=!m.chainEndEyeCenter;C?y.position.y=-(m.innerRadius*T-.008):(Ra(y,vt(),96e-5*T,23e-5*T,0,0,1).quaternion.setFromUnitVectors(vt(0,0,1),b),y.position.y=-.054,Wi(y,new cn(.014,12,8).scale(1,1.42,1),vt(0,.025,0)));let U=new un;for(let J of S)J.geometry.computeBoundingBox(),U.union(J.geometry.boundingBox);let q=(m.bodyCOM?vt(...m.bodyCOM):U.getCenter(vt())).sub(R).multiplyScalar(T),W=C?-Math.atan2(q.x,-q.y):0,k=o.getTangentAt(M),Z=C?Math.atan2(k.x,k.z)-Math.atan2(b.x,b.z):0,P={10:[.6,0],11:[.6,0],12:[.6,0],13:[.74,0],14:[.26,.93],15:[.74,.62],16:[.43,.34],18:[-.72,-.34],20:[.74,0],21:[.6,0],23:[.89,.34],24:[.43,.62],25:[.43,0],26:[.6,0],28:[.6,0]}[v.slice(3)]||[.24,0],z=v==="AC-15"?.71*A:v==="AC-18"&&!A?1.1:v==="AC-24"&&!A?.4:0,G=(C?Z:v==="AC-18"?.46:0)+(s===1?P[1]:z),F=s===1?P[0]:v==="AC-24"&&A<0?-.25:c[w];return H.rotation.set(-F,G,0,"XYZ"),{sku:v,slot:A,hinge:H,g:y,body:E,lean:F,yaw:G,center:W,com:q,axis:b,pivot:R,seat:M,weight:v==="AC-12"?2:v==="AC-11"?1:0,points:M1(S),anchor:H.position.clone(),direct:C}});i.configure(u.map(m=>({...m,body:{position:m.com.clone().add(vt(-.057,.021,0))}})),3,0);for(let[m,_]of u.entries()){let v=i.loads[m];v.damping*=_.weight===2?.95:_.weight===1?1.12:1,v.gravity*=1-.035*_.weight}let p=vt();function g(m,_){m.body.updateWorldMatrix(!0,!1);let v=m.body.matrixWorld,w=Math.cos(_),A=Math.sin(_),M=[1/0,1/0,1/0,1/0,1/0],H=v.elements[14]-v.elements[6]*.015<0?-1:1,y=0,E=0;for(let T of m.points){let{x:b,y:R,z:S}=p.copy(T).applyMatrix4(v),C=S*H;M[0]=Math.min(M[0],b-qi[0][1]),M[1]=Math.min(M[1],b+.4*R-qi[2][1]),M[2]=Math.min(M[2],b+.6*C-qi[0][2]),M[3]=Math.min(M[3],b+.4*R+.6*C-qi[2][2]),M[4]=Math.min(M[4],b+C-qi[0][3]);let U=w*b+A*S;y=Math.max(y,Math.abs(.97437*U+.22495*(R-.23))),E=Math.max(E,.22495*U-.97437*(R-.23))}return{gap:Math.max(...M),extent:y,bottom:E}}function x(m){let _=Math.atan2(Math.sin(pn)*Math.cos(m),Math.cos(pn));t.rotation.y=Fs(i.axes[1].q,-.19,.19);let v=Fs(i.axes[0].q+.115*(_-pn),-.055,s===1?.045:.076);n.rotation.z=v;for(let[w,A]of u.entries()){let M=Fs(i.axes[w+2].q,-.14,.14);A.hinge.rotation.set(-A.lean,A.yaw,0,"XYZ"),A.g.rotation.z=A.center+.14+.48*_-v*.88+M,s===3&&A.slot===0&&(A.g.rotation.z+=.1);let H=g(A,m);for(let y=0;y<13&&H.gap<.009;y++)A.g.rotation.z+=Fs((.013-H.gap)*1.9,.012,.135),H=g(A,m);A.result=H}e.updateMatrixWorld(!0)}return{frame:e,rig:i,drops:u,pose:x}}var vt,Fs,x1,pl=rn(()=>{ln();_a();tl();Ea();ul();vt=(...r)=>new B(...r),Fs=(r,e,t)=>Math.max(e,Math.min(r,t)),x1={color:[.88,.91,.96,1],metal:1,rough:.23}});async function ml(r,e){let t=new DataView(e),n=t.getUint32(12,!0);if(t.getUint32(0,!0)!==1179937895||t.getUint32(4,!0)!==2||t.getUint32(8,!0)!==e.byteLength)throw Error("Invalid GLB");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n))),s=28+n;if(i.extras?.sku!==r||!i.extras.mount||i.buffers.length!==1||i.buffers[0].uri)throw Error("Unexpected SKU");function o(l){let f=i.bufferViews[l];if(f.buffer||f.byteStride)throw Error("Unexpected view");return[s+(f.byteOffset||0),f.byteLength]}function a(l){let f=i.accessors[l],d={SCALAR:1,VEC2:2,VEC3:3}[f.type],u={5123:Uint16Array,5126:Float32Array}[f.componentType];if(!u||!d)throw Error("Unexpected attribute");return new kt(new u(e,o(f.bufferView)[0]+(f.byteOffset||0),f.count*d),d)}let h=await Promise.all((i.images||[]).map(async l=>{if(l.uri||l.mimeType!=="image/png")throw Error("Embedded PNG only");let f=new Image,d=new Uint8Array(e,...o(l.bufferView)),u="";for(let p=0;p<d.length;p+=8192)u+=String.fromCharCode(...d.subarray(p,p+8192));return await new Promise((p,g)=>{f.onload=p,f.onerror=()=>g(Error("Invalid embedded print")),f.src="data:image/png;base64,"+btoa(u)}),f})),c=[];for(let l of i.nodes)if(l.mesh!==void 0){if(l.matrix||l.translation||l.rotation||l.scale)throw Error("Review anchor transform");for(let f of i.meshes[l.mesh].primitives){let d=new st,u=f.attributes;d.setAttribute("position",a(u.POSITION)),d.setAttribute("normal",a(u.NORMAL)),u.TEXCOORD_0!==void 0&&d.setAttribute("uv",a(u.TEXCOORD_0)),d.setIndex(a(f.indices));let p=i.materials[f.material],g=p.pbrMetallicRoughness,x=g.baseColorTexture,_={color:(g.baseColorFactor||[1,1,1,1]).map((v,w)=>w===3?v:Math.pow(v,1/2.2)),metal:g.metallicFactor??1,rough:g.roughnessFactor??1,image:x&&h[i.textures[x.index].source],pearl:!!p.extensions?.KHR_materials_iridescence,soft:!!p.extensions?.KHR_materials_sheen};c.push({name:l.name,geometry:d,material:_})}}if(!c.some(l=>l.name==="Body"))throw Error("Missing body");return{sku:r,parts:c,mount:i.extras.mount}}var gl=rn(()=>{ln()});var vl={};Ld(vl,{studio:()=>y1});function y1({gl:r,W:e,program:t,a:n,b:i,output:s,transfer:o,pressPose:a}){let h=r.createProgram(),c={},l=new Map,f=new Oe,d=new Oe;function u(R,S){let C=r.createShader(R);if(r.shaderSource(C,`#version 300 es
precision highp float;
`+S),r.compileShader(C),!r.getShaderParameter(C,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(C));r.attachShader(h,C),r.deleteShader(C)}if(u(r.VERTEX_SHADER,`
 layout(location=0)in vec3 pos;layout(location=1)in vec3 nor;layout(location=2)in vec2 uv;
 uniform mat4 world;uniform mat3 normal;uniform mat3 lean;uniform vec2 turn,shift;
 out vec3 n;out vec2 st;
 void main(){
  mat3 view=mat3(turn.x,0.,-turn.y,0.,1.,0.,turn.y,0.,turn.x)*lean;
  vec3 p=view*(world*vec4(pos,1.)).xyz;
  n=view*normal*nor;st=uv;
  gl_Position=vec4((p.xy-vec2(0.,.23)-shift)/1.5,-p.z/2.,1.);
 }`),u(r.FRAGMENT_SHADER,`
 in vec3 n;in vec2 st;out vec4 ink;
 uniform vec4 pigment,surface;uniform bool printOn;uniform sampler2D printTex;
 void main(){
  vec4 c=pigment;
  if(printOn){vec4 tex=texture(printTex,st);if(tex.a<.32)discard;c*=tex;}
  vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;
  vec3 R=reflect(vec3(0.,0.,-1.),N);
  float edge=pow(1.-abs(N.z),2.),h=R.y*.86-R.x*.47;
  float light=max(0.,dot(N,normalize(vec3(-.58,.77,.73))));
  float sky=.19+.60*smoothstep(-.18,.05,h)+.47*smoothstep(.43,.58,h)+.57*(1.-smoothstep(-.57,-.38,h));
  float soft=pow(max(0.,dot(R,normalize(vec3(-.53,.84,.62)))),mix(56.,12.,surface.y));
  float bar=pow(max(0.,dot(R,normalize(vec3(.85,.23,.4)))),28.);
  float shine=(.84*soft+.38*bar)*(1.-surface.y);
  vec3 shade=c.rgb*(vec3(.55,.54,.62)+vec3(.59,.58,.49)*light+.10*N.y);
  vec3 metal=c.rgb*sky+.18*edge;
  vec3 color=mix(shade,metal,surface.x)+shine+.13*edge;
  color+=surface.z*.14*cos(vec3(.5,1.6,2.8)+7.*h)+surface.w*.18*edge;
  if(c.a<.999){
   color+=vec3(.13,.16,.19)*edge+.09*sky;
   c.a=clamp(c.a+.38*edge+.7*shine,0.,1.);
  }
  ink=vec4(color,c.a);
 }`),r.linkProgram(h),!r.getProgramParameter(h,r.LINK_STATUS))throw Error(r.getProgramInfoLog(h));for(let R of["world","normal","lean","turn","shift","pigment","surface","printOn","printTex"])c[R]=r.getUniformLocation(h,R);let p=r.createFramebuffer(),g=r.createRenderbuffer();r.bindRenderbuffer(r.RENDERBUFFER,g),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,e,e),r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i.tex,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,g);let x=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;if(r.bindFramebuffer(r.FRAMEBUFFER,null),!x)throw Error("Incomplete overlay");let m={fb:p};function _(R){let S=R.geometry,C=r.createVertexArray(),U=[];r.bindVertexArray(C);function q(z,G){let F=r.createBuffer();U.push(F),r.bindBuffer(z,F),r.bufferData(z,G.array,r.STATIC_DRAW)}for(let[z,G]of[S.attributes.position,S.attributes.normal,S.attributes.uv].entries())G&&(q(r.ARRAY_BUFFER,G),r.vertexAttribPointer(z,G.itemSize,r.FLOAT,!1,0,0),r.enableVertexAttribArray(z));S.index||S.setIndex(Array.from({length:S.attributes.position.count},(z,G)=>G)),q(r.ELEMENT_ARRAY_BUFFER,S.index);let W,{image:k}=R.userData;k&&(W=r.createTexture(),r.bindTexture(r.TEXTURE_2D,W),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,k),r.generateMipmap(r.TEXTURE_2D));let Z=S.index.array instanceof Uint32Array?r.UNSIGNED_INT:r.UNSIGNED_SHORT,P={vao:C,buffers:U,tex:W,type:Z,count:S.index.count};return l.set(S,P),P}let v=new Map,w,A,M,H;function y(){w?.rig.rest(),A=M=H=null}function E(){for(let R of l.values())r.deleteVertexArray(R.vao),R.buffers.forEach(S=>r.deleteBuffer(S)),R.tex&&r.deleteTexture(R.tex);l.clear()}async function T(R){let S=await Promise.all(R.filter(Boolean).map(async U=>{if(v.has(U))return v.get(U);let q=await fetch(new URL("./models/"+U+".glb",import.meta.url));if(!q.ok)throw Error(U);return ml(U,await q.arrayBuffer())})),C=fl(S);return v=new Map(S.map(U=>[U.sku,U])),C}function b(R,S,C,U,q){let W=performance.now(),k=R.rig;w!==R&&(E(),y(),w=R);let Z=a(U),P=Z?.[3]||0,z=[C,...Z||[]].join(",");if(A!=null&&!q&&W-M<450){let Y=Math.atan2(Math.sin(C-A),Math.cos(C-A));if((Y||P!==H?.finger)&&k.push(Y,(P-(H?.finger||0))*5),!k.moving&&H?.signature===z){M=W;return}k.advance((W-M)/1e3,R.drops.length,1.5,3)}else{if(!k.moving&&H?.signature===z)return;k.rest()}A=C,M=W,H={signature:z,finger:P},R.pose(C);let G=Math.cos(C),F=Math.sin(C),J=Math.round(e*.216*G),L=-Math.round(e*.105);try{let re=function(ie){let j=l.get(ie.geometry)||_(ie),oe=ie.userData;r.bindVertexArray(j.vao),r.uniform4fv(c.pigment,oe.color),r.uniform4f(c.surface,oe.metal,oe.rough,+!!oe.pearl,+!!oe.soft),r.uniform1i(c.printOn,+!!j.tex),j.tex&&r.bindTexture(r.TEXTURE_2D,j.tex),r.uniformMatrix4fv(c.world,!1,ie.matrixWorld.elements),r.uniformMatrix3fv(c.normal,!1,f.getNormalMatrix(ie.matrixWorld).elements);let ce=()=>r.drawElements(r.TRIANGLES,j.count,j.type,0);oe.color[3]>=1?ce():(r.colorMask(!1,!1,!1,!1),ce(),r.colorMask(!0,!0,!0,!0),r.depthFunc(r.EQUAL),r.enable(r.BLEND),r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),ce(),r.disable(r.BLEND),r.depthFunc(r.LESS))};r.bindFramebuffer(r.FRAMEBUFFER,p),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.bindFramebuffer(r.READ_FRAMEBUFFER,n.fb),r.blitFramebuffer(0,0,e,e,-J,-L,e-J,e-L,r.DEPTH_BUFFER_BIT,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,p),r.useProgram(h),r.uniformMatrix3fv(c.lean,!1,(Z?d.fromArray(Z):d.identity()).elements),r.uniform2f(c.turn,G,F),r.uniform2f(c.shift,3*J/e,3*L/e),r.activeTexture(r.TEXTURE4),r.uniform1i(c.printTex,4);let Y=[];R.frame.traverseVisible(ie=>{if(ie.isMesh)if(ie.userData.color[3]>=1)re(ie);else{let j=ie.matrixWorld.elements;Y.push({m:ie,z:j[14]*G-j[12]*F})}}),Y.sort((ie,j)=>ie.z-j.z).forEach(ie=>re(ie.m)),o(m,null),S.width!==e&&(S.width=S.height=e);let O=S.getContext("2d");O.clearRect(0,0,e,e),O.drawImage(s,0,0),S.dataset.shift=J*100/e,S.style.transform="translate("+J*100/e+"%,"+-100*L/e+"%)",S.dataset.dy=-100*L/e}finally{r.disable(r.BLEND),r.depthFunc(r.LESS),r.colorMask(!0,!0,!0,!0),r.bindVertexArray(null),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,i.tex),r.bindFramebuffer(r.FRAMEBUFFER,null),r.useProgram(t)}}return{load:T,project:b,pause:y,clear(){y(),E(),v.clear(),w=null}}}var xl=rn(()=>{ln();pl();gl()});var tr=r=>r.getAttribute("aria-pressed")==="true",vo=()=>performance.now();function kd(r,e){let t=e.querySelector(".shop");if(t?.open)if(r.matches(".station button,.types button")){if(!tr(r))return()=>tr(r)&&"tab"}else if(r.matches(".accessory-tabs button")){if(r.tabIndex!==0)return()=>r.tabIndex===0&&"tab"}else if(r.matches(".pedestal")){let n=e.querySelector(r.dataset.kind?".more":"#detail");if(n.hidden)return()=>!n.hidden&&"tab"}else if(r.matches(".prev,.next,#left,#right")){let n=e.querySelector(r.matches(".prev,.next")?"#ref":"#model"),i=n.textContent;return()=>i!==n.textContent&&"tab"}else{if(r.matches("#turn"))return()=>"tab";if(r.matches("#close"))return()=>!t.open&&"off";if(r.matches("#back,.return")){let n=e.querySelector(".more:not([hidden]),#detail:not([hidden]):not(.returning)");if(n)return()=>(n.hidden||n.classList.contains("returning"))&&"tab"}}}function Dd(r,e){if(e.host?.hasAttribute("data-pp-shop"))return kd(r,e);if(r.matches(".pp-settings"))return()=>document.documentElement.classList.contains("pp-panel-open")&&"tab";if(r.matches("[data-nav]")){let n=r.closest("dialog");return()=>n.open?!r.isConnected&&"tab":"off"}if(r.matches(".pp-shop-key"))return()=>r.getAttribute("aria-expanded")==="true"&&"on";if(r.matches("#family [data-act]")){let n=r.dataset.act;if(["join","like","interested","visited"].includes(n)){let i=tr(r);return()=>(!r.isConnected||i!==tr(r))&&"tab"}if(["add","edit","delete"].includes(n))return()=>document.querySelector("dialog.sheet[open]")&&"tab"}if(r.matches("dialog.sheet [type=button]")){let n=r.closest("dialog");return()=>!n.open&&"tab"}if(r.matches(".bubble,[data-jump]")){let n=document.querySelector("#family nav [aria-pressed=true]");if(n)return()=>!tr(n)&&"tab"}if(r.matches(".device .close")&&!r.closest(".returning"))return()=>document.querySelector(".viewer.returning")&&"off";if(r.matches(".lcd-wallet button")){let n=r.closest(".lcd-wallet");return()=>n.hidden&&"menu"}}function ac(r){let e=new WeakMap,t=-1/0;function n(s){if(!s)return;let o=vo();if(o-t<58)return;let a=o-t<220?.47:.72;t=o,r(s,a)}function i(s){if(!s.isTrusted||s.type==="pointerup"&&!s.isPrimary)return;let o=s.composedPath()[0],a=o.closest?.("button");if(s.type==="pointerup"&&o.closest?.(".touch-room")){let h=document.querySelector(".lcd-menu"),c=h.classList.contains("shown");e.set(s,()=>c!==h.classList.contains("shown")&&"menu");return}if(!(!a||a.disabled)&&s.type==="click"){let h=Dd(a,a.getRootNode());h&&e.set(s,h)}}for(let s of["click","pointerup"])document.addEventListener(s,i,!0),document.addEventListener(s,o=>{let a=e.get(o);a&&n(a())});return document.addEventListener("keydown",s=>{if(!s.isTrusted||s.repeat||!["ArrowLeft","ArrowRight","Home","End"].includes(s.key))return;let o=s.composedPath()[0];if(o.matches?.(".accessory-tabs button")&&o.tabIndex===0){let a=vo();setTimeout(()=>{o.isConnected&&o.tabIndex!==0&&vo()-a<100&&n("tab")},0)}},!0),n}var cc="./l02-GDURGLU2.wav";var Pr={select_down:[0,3216],select_up:[3216,3936],select_edge_down:[7152,3216],select_edge_up:[10368,3936],enter_down:[14304,3216],enter_up:[17520,5136],enter_edge_down:[22656,3216],enter_edge_up:[25872,5136],back_down:[31008,3216],back_up:[34224,4272],back_edge_down:[38496,3216],back_edge_up:[41712,4272],boot:[45984,27360],menu:[73344,3840],paper:[77184,14640],voice:[91824,20448],on:[112272,5760],off:[118032,5328],tab:[123360,3744]};var pc="postchi.preview.effects.v1",Fd=["select","enter","back"],Zn=!0,jn=35;function Bd(){try{let r=JSON.parse(localStorage.getItem(pc));typeof r?.enabled=="boolean"&&(Zn=r.enabled),Number.isInteger(r?.volume)&&r.volume>=0&&r.volume<=100&&(jn=r.volume)}catch{}}Bd();var it,Kn,ir,Mo,mc,Lr=0,lc=!1,nr=null,Qn=null,hc=-1,dc=-1/0,uc=-1/0,xo=new Map,Nr=new Set,yo=()=>window.AudioContext||window.webkitAudioContext,Ei=()=>Zn&&jn>0&&!document.hidden;function gc(){Mo||ir||!Zn||!yo()||(Mo=fetch(new URL(cc,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(r=>{if(!r||r.byteLength!==44+2*(Pr.tab[0]+Pr.tab[1]))return;let e=new DataView(r);e.getUint32(0)!==1380533830||e.getUint32(8)!==1463899717||e.getUint32(36)!==1684108385||e.getUint32(24,!0)!==48e3||e.getUint16(20,!0)!==1||e.getUint16(22,!0)!==1||e.getUint16(34,!0)!==16||(ir=new DataView(r,44))}).catch(()=>{}))}function Od(r){if(!xo.has(r)){let[e,t]=Pr[r],n=it.createBuffer(1,t,48e3),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=ir.getInt16((e+s)*2,!0)/32768;xo.set(r,n)}return xo.get(r)}function kr(){if(!(!Ei()||!yo()))try{if(!it||it.state==="closed"){let r=yo();it=new r,Kn=it.createGain(),Kn.gain.value=jn/100,Kn.connect(it.destination),it.onstatechange=()=>{(it.state==="interrupted"||it.state==="closed")&&Ur()}}it.state!=="running"&&(mc=it.resume()?.catch(()=>{}))}catch{}}function vc(r=!1){for(let e of Nr)try{let t=it.currentTime;r||e.g.gain.setTargetAtTime(0,t,.002),e.s.stop(r?0:t+.011)}catch{}Nr.clear()}function Ur(){Lr++,Qn=null,nr=null,vc(!0)}function xn(r,e=1,t=0,n=!1){if(!Ei()||!it||!Kn)return!1;if(n||Lr++,!ir||it.state!=="running"){let i=Lr,s=performance.now();return Promise.all([Mo,mc]).then(()=>{i===Lr&&Ei()&&ir&&it.state==="running"&&performance.now()-s<160&&fc(r,e,t,n)}).catch(()=>{}),!0}return fc(r,e,t,n)}function fc(r,e,t,n){try{let i=Od(r);n||vc();let s=it.createBufferSource(),o=it.createGain(),a={s,g:o};return s.buffer=i,o.gain.value=e,s.connect(o),o.connect(Kn),s.onended=()=>{Nr.delete(a),s.disconnect(),o.disconnect()},s.start(it.currentTime+t),Nr.add(a),!0}catch{return!1}}var Dr,Ve={ui(r,e="tab"){r.isTrusted&&Dr?.(e)},get enabled(){return Zn},get volume(){return jn},configure(r,e){Zn=r,jn=Math.max(0,Math.min(100,Math.round(e)||0));try{localStorage.setItem(pc,JSON.stringify({enabled:Zn,volume:jn}))}catch{}Ei()||Ur();try{Kn&&Kn.gain.setTargetAtTime(Zn?jn/100:0,it.currentTime,.005),Zn&&(gc(),kr())}catch{}},begin(r,e,t){if(!Ei())return;kr();let n=performance.now(),i=r===hc&&n-dc<240?.63:1;dc=n,hc=r;let s=Fd[r]+(Math.hypot(e,t)>.6?"_edge":""),o=xn(s+"_down",i);nr={key:s,scale:i,started:o,time:it?.currentTime||0}},end(r,e){let t=nr;if(nr=null,!r||!t)return;kr();let n=(it?.currentTime||0)-t.time,i=t.started?Math.max(0,(e?.027:.096)-n):0;xn(t.key+"_up",t.scale,i,t.started&&n<.067)},cancel(){nr=null},menu(){xn("menu")},toggle(r){xn(r?"on":"off")},paper(){xn("paper")},hello(){let r=performance.now();r-uc>=2200&&xn("voice",.76,.205,!0)&&(uc=r)}};function xc(){try{gc()}catch{}let r=a=>{a.isTrusted&&!a.repeat&&(a.type!=="pointerup"||a.isPrimary)&&kr()};for(let a of["pointerup","touchend","keydown","click"])document.addEventListener(a,r,{capture:!0,passive:!0});Dr=ac(xn);let e=new WeakSet,t=new WeakMap,n=document.querySelectorAll("header .switch a"),i=()=>document.querySelector("dialog.device.playing[open]");for(let a of["click","pointerup"])document.addEventListener(a,h=>{if(!h.isTrusted||!Ei()||!h.target.closest)return;let c=h.target.closest("header .switch a");c&&a==="click"?Qn=c.getAttribute("aria-current")==="true"?null:{a:c,at:performance.now()}:h.target.closest('#family nav button[aria-pressed="false"]')&&a==="click"?e.add(h):a==="click"&&h.target.closest(".inspect")&&document.querySelector(".stage.open")?t.set(h,location.hash):h.target.closest(".inspect,.stage")&&!i()&&e.add(h)},!0),document.addEventListener(a,h=>{if(t.has(h)&&t.get(h)!==location.hash&&Dr(location.hash==="#cat"?"on":"off"),!e.has(h))return;let c=h.target.closest("#family nav button");if(c){c.getAttribute("aria-pressed")==="true"&&xn("tab");return}i()&&(lc?Dr("on"):lc=xn("boot"))});let s=new MutationObserver(()=>{!Qn||Qn.a.getAttribute("aria-current")!=="true"||(performance.now()-Qn.at<1800&&Ve.toggle(Qn.a.hash==="#room"),Qn=null)});n.forEach(a=>s.observe(a,{attributes:!0,attributeFilter:["aria-current"]}));function o(){Ur();try{it?.suspend()?.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),window.addEventListener("pagehide",o),window.addEventListener("blur",Ur)}var Mc=`/* Inherit the original wallet's grid, ink, header, rhythm and back control. */
.lcd-picker .lcd-options{display:flex;align-items:center;justify-content:center;height:5.52cqw;width:94%;flex:none}
.lcd-picker .lcd-options button{position:relative;min-width:44px;height:44px;flex:none;border:0;padding:0;background:none;white-space:nowrap;touch-action:manipulation}
.lcd-picker .lcd-options button:focus-visible{outline:2px solid #1b4763;outline-offset:-3px}
.lcd-picker .lcd-options .lcd-action{
 font:700 clamp(17px,2.84cqw,25px)/1.15 var(--seed);letter-spacing:.06em;
 color:#193f5a;gap:.23em;min-width:52%;text-shadow:0 0 2px #ffffffcc}
.lcd-picker .lcd-action::after{content:"";position:absolute;bottom:0;width:17px;height:3px;background:#dd2a64;left:50%;transform:translateX(-50%)}
.lcd-picker .lcd-step svg{width:clamp(16px,2.6cqw,22px);height:auto}
.lcd-picker .lcd-year{font-size:clamp(2.75px,.45cqw,4px)}
.lcd-picker .lcd-year svg{height:8em}
.lcd-picker .lcd-position{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.lcd-picker[data-key=people] .purse svg path:last-child{display:none}
`;var Vd={mail:["M0 3h17v1H0ZM0 4h1v1H0ZM16 4h1v1H16ZM0 5h3v1H0ZM14 5h3v1H14ZM0 6h4v1H0ZM13 6h4v1H13ZM0 7h1v1H0ZM3 7h3v1H3ZM11 7h3v1H11ZM16 7h1v1H16ZM0 8h1v1H0ZM4 8h3v1H4ZM10 8h3v1H10ZM16 8h1v1H16ZM0 9h1v1H0ZM6 9h2v1H6ZM9 9h2v1H9ZM16 9h1v1H16ZM0 10h1v1H0ZM7 10h3v1H7ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM16 12h1v1H16ZM0 13h1v1H0ZM16 13h1v1H16ZM0 14h17v1H0Z","M0 3h17v1H0ZM0 4h17v1H0ZM0 5h1v1H0ZM3 5h11v1H3ZM16 5h1v1H16ZM0 6h1v1H0ZM4 6h9v1H4ZM16 6h1v1H16ZM0 7h3v1H0ZM6 7h5v1H6ZM14 7h3v1H14ZM0 8h4v1H0ZM7 8h3v1H7ZM13 8h4v1H13ZM0 9h6v1H0ZM8 9h1v1H8ZM11 9h6v1H11ZM0 10h7v1H0ZM10 10h7v1H10ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h17v1H0ZM0 13h17v1H0ZM0 14h17v1H0Z"],book:["M0 2h5v1H0ZM12 2h5v1H12ZM0 3h1v1H0ZM5 3h3v1H5ZM9 3h3v1H9ZM16 3h1v1H16ZM0 4h1v1H0ZM8 4h1v1H8ZM16 4h1v1H16ZM0 5h1v1H0ZM8 5h1v1H8ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h1v1H0ZM8 7h1v1H8ZM16 7h1v1H16ZM0 8h1v1H0ZM8 8h1v1H8ZM16 8h1v1H16ZM0 9h1v1H0ZM8 9h1v1H8ZM16 9h1v1H16ZM0 10h1v1H0ZM8 10h1v1H8ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM8 12h1v1H8ZM16 12h1v1H16ZM0 13h5v1H0ZM8 13h1v1H8ZM12 13h5v1H12ZM5 14h7v1H5ZM8 15h1v1H8Z","M0 2h5v1H0ZM12 2h5v1H12ZM0 3h8v1H0ZM9 3h8v1H9ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h8v1H0ZM9 5h8v1H9ZM0 6h8v1H0ZM9 6h8v1H9ZM0 7h8v1H0ZM9 7h8v1H9ZM0 8h8v1H0ZM9 8h8v1H9ZM0 9h8v1H0ZM9 9h8v1H9ZM0 10h8v1H0ZM9 10h8v1H9ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h8v1H0ZM9 12h8v1H9ZM0 13h8v1H0ZM9 13h8v1H9ZM5 14h7v1H5ZM8 15h1v1H8Z"],heart:["M2 2h4v1H2ZM11 2h4v1H11ZM1 3h1v1H1ZM5 3h2v1H5ZM10 3h2v1H10ZM15 3h1v1H15ZM0 4h1v1H0ZM6 4h2v1H6ZM9 4h2v1H9ZM16 4h1v1H16ZM0 5h1v1H0ZM7 5h3v1H7ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h2v1H0ZM15 7h2v1H15ZM1 8h2v1H1ZM14 8h2v1H14ZM2 9h2v1H2ZM13 9h2v1H13ZM3 10h2v1H3ZM12 10h2v1H12ZM4 11h2v1H4ZM11 11h2v1H11ZM5 12h2v1H5ZM10 12h2v1H10ZM6 13h2v1H6ZM9 13h2v1H9ZM7 14h3v1H7ZM8 15h1v1H8Z","M2 2h4v1H2ZM11 2h4v1H11ZM1 3h6v1H1ZM10 3h6v1H10ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h17v1H0ZM0 6h17v1H0ZM0 7h17v1H0ZM1 8h15v1H1ZM2 9h13v1H2ZM3 10h11v1H3ZM4 11h9v1H4ZM5 12h7v1H5ZM6 13h5v1H6ZM7 14h3v1H7ZM8 15h1v1H8Z"],people:["M2 0h1v1H2ZM14 0h1v1H14ZM1 1h1v1H1ZM15 1h1v1H15ZM0 2h1v1H0ZM4 2h1v1H4ZM12 2h1v1H12ZM16 2h1v1H16ZM0 3h1v1H0ZM3 3h1v1H3ZM7 3h3v1H7ZM13 3h1v1H13ZM16 3h1v1H16ZM0 4h1v1H0ZM3 4h1v1H3ZM6 4h2v1H6ZM9 4h2v1H9ZM13 4h1v1H13ZM16 4h1v1H16ZM0 5h1v1H0ZM3 5h1v1H3ZM6 5h2v1H6ZM9 5h2v1H9ZM13 5h1v1H13ZM16 5h1v1H16ZM0 6h1v1H0ZM3 6h1v1H3ZM7 6h3v1H7ZM13 6h1v1H13ZM16 6h1v1H16ZM0 7h1v1H0ZM4 7h1v1H4ZM8 7h1v1H8ZM12 7h1v1H12ZM16 7h1v1H16ZM1 8h1v1H1ZM8 8h1v1H8ZM15 8h1v1H15ZM2 9h1v1H2ZM7 9h3v1H7ZM14 9h1v1H14ZM7 10h3v1H7ZM6 11h1v1H6ZM10 11h1v1H10ZM6 12h1v1H6ZM10 12h1v1H10ZM5 13h7v1H5ZM5 14h1v1H5ZM11 14h1v1H11ZM5 15h1v1H5ZM11 15h1v1H11ZM4 16h2v1H4ZM11 16h2v1H11Z","M2 0h2v1H2ZM13 0h2v1H13ZM1 1h2v1H1ZM14 1h2v1H14ZM0 2h2v1H0ZM4 2h2v1H4ZM11 2h2v1H11ZM15 2h2v1H15ZM0 3h2v1H0ZM3 3h2v1H3ZM7 3h3v1H7ZM12 3h2v1H12ZM15 3h2v1H15ZM0 4h2v1H0ZM3 4h2v1H3ZM6 4h5v1H6ZM12 4h2v1H12ZM15 4h2v1H15ZM0 5h2v1H0ZM3 5h2v1H3ZM6 5h5v1H6ZM12 5h2v1H12ZM15 5h2v1H15ZM0 6h2v1H0ZM3 6h2v1H3ZM7 6h3v1H7ZM12 6h2v1H12ZM15 6h2v1H15ZM0 7h2v1H0ZM4 7h2v1H4ZM8 7h1v1H8ZM11 7h2v1H11ZM15 7h2v1H15ZM1 8h2v1H1ZM8 8h1v1H8ZM14 8h2v1H14ZM2 9h2v1H2ZM7 9h3v1H7ZM13 9h2v1H13ZM7 10h3v1H7ZM6 11h5v1H6ZM6 12h5v1H6ZM5 13h7v1H5ZM5 14h7v1H5ZM5 15h7v1H5ZM4 16h9v1H4Z"],wallet:["M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h1v1H0ZM15 6h1v1H15ZM0 7h1v1H0ZM15 7h1v1H15ZM0 8h1v1H0ZM10 8h7v1H10ZM0 9h1v1H0ZM10 9h1v1H10ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h1v1H0ZM10 10h1v1H10ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h1v1H0ZM10 11h7v1H10ZM0 12h1v1H0ZM15 12h1v1H15ZM0 13h1v1H0ZM15 13h1v1H15ZM0 14h16v1H0Z","M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h10v1H0ZM16 8h1v1H16ZM0 9h10v1H0ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h10v1H0ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h10v1H0ZM16 11h1v1H16ZM0 12h16v1H0ZM0 13h16v1H0ZM0 14h16v1H0Z"]};function Fr(r){let[e,t]=Vd[r];return'<svg aria-hidden="true" viewBox="0 0 17 17" shape-rendering="crispEdges"><path d="'+e+'"/><path d="'+t+'"/></svg>'}var yc=`.playing .turn:has(.lcd-face:not([hidden])) .voice{visibility:hidden}
.playing .lcd-face:not([hidden]){
 position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;
 justify-content:center;gap:2.25cqw;color:#1b4763;
 background:radial-gradient(#2953700e .6px,transparent .9px) 0 0/3px 3px,rgb(255 255 255 / 30%);
 box-shadow:inset 0 2px 9px #16365526;
}
.lcd-face .purse,.lcd-wallet .amount,.lcd-face button{display:flex;align-items:center;justify-content:center}
.lcd-face svg{display:block;fill:currentColor;stroke:none}
.lcd-face .purse{flex-direction:column;gap:.5cqw;font:700 clamp(13px,2cqw,18px)/1.2 var(--seed);letter-spacing:.1em}
.lcd-face .purse svg{width:6cqw;height:6cqw}
.lcd-wallet .amount{align-items:flex-end;gap:1.35cqw;font-size:.69cqw;max-width:94%}
.lcd-wallet .amount svg{height:8em}
.lcd-wallet .amount svg+svg{font-size:62%;margin-bottom:.35em}
.lcd-wallet .amount span{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
.lcd-face button{height:44px;gap:.55cqw;min-width:88px;color:inherit;font:700 clamp(12px,1.8cqw,16px)/1 var(--seed);letter-spacing:.08em}
.lcd-face button svg{width:16px;height:16px}
.lcd-face button:active{opacity:.6}
/* A translucent LCD must never show the old menu's 180 ms exit fade. */
.hand-lcd:has(.lcd-face:not([hidden])) .lcd-menu:not(.shown){visibility:hidden;transition:none}
`;var qd={0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],",":[0,0,0,0,0,0,8,16],p:[0,0,30,17,17,30,16,16],t:[0,8,30,8,8,9,6]};function Br(r){let e=0,t="";for(let n of r)qd[n].forEach((i,s)=>{for(let o=0;o<5;o++)i&16>>o&&(t+="M"+(e+o)+" "+s+"h.94v.94h-.94Z")}),e+=n===","?3:6;return'<svg aria-hidden="true" viewBox="0 0 '+(e-1)+' 8" style="width:'+(e-1)+'em"><path d="'+t+'"/></svg>'}function bc(r,e,t,n){let i=document.createElement("style");i.textContent=yc,document.head.append(i);let s=document.createElement("div");s.hidden=!0,s.className="lcd-wallet lcd-face",r.append(s);let o;function a(){s.hidden||(o(),o=null,s.hidden=!0,s.replaceChildren())}function h(){if(!s.hidden)return;s.innerHTML='<div class="purse">'+t("wallet")+'<strong>おさいふ</strong></div><div class="amount" role="status"></div><button type="button" aria-label="メニューに戻る">'+t("back")+"もどる</button>";let c=s.querySelector(".amount"),l=s.querySelector("button");l.onclick=n,s.hidden=!1,o=e(f=>{let d=f.toLocaleString("ja-JP");c.innerHTML=Br(d)+Br("pt")+"<span>"+d+" pt</span>"})}return{open:h,close:a,get visible(){return!s.hidden}}}var ei={};var Wd=[{id:1,name:"モコ",view:!0,finish:"cherry"},{id:2,name:"ルナ",invited:!0},{id:3,name:"ソラ",view:!0,finish:"stars"},{id:0,name:"Nebula",owner:!0}],rr=r=>r?.id===0?r.owner===!0:r?.view===!0,ti=Wd.filter(rr),Or=r=>ti.find(e=>e.id===r)?.finish;var bo=()=>ti.filter(r=>r.id&&!r.owner&&!r.invited&&rr(r)),_c={mail:()=>[{name:"手紙を書く"}],heart:()=>[{name:"撫でる"}],book:()=>[2026,2027].map(r=>({year:r,name:r+"年"})),people:bo};function wc({panel:r,pixel:e,body:t,back:n,proceed:i}){let s=document.createElement("style");s.textContent=Mc,document.head.append(s);let o=document.createElement("section");o.className="lcd-picker lcd-face",o.hidden=!0,r.append(o);let a,h,c,l,f,d;function u(){d=f=l=h=null,o.hidden=!0,o.replaceChildren()}function p(v){!h||f||h.length<2||(c=(c+h.length+v)%h.length,g())}function g(){let v=h[c];l.setAttribute("aria-label",v.name),v.year?l.innerHTML='<span class="lcd-year">'+Br(String(v.year))+"</span><span>年</span>":l.textContent=v.name,o.querySelector(".lcd-position").textContent=v.name+"　"+(c+1)+" / "+h.length}function x(){if(o.hidden||f)return;if(a==="heart"||a==="mail"){i();return}let v=h[c],w=ei[a];if(typeof w!="function"||a==="people"&&!bo().some(H=>H.id===v.id)){n();return}let A=()=>{if(!(f!==A||o.hidden)){if(d=f=null,a==="people"&&!bo().some(H=>H.id===v.id)){n();return}l.focus({preventScroll:!0})}};f=A;let M=a==="people"?{demoId:v.id}:{year:v.year};a==="book"&&(M.onBack=H=>{f===A&&(d=H)},M.resume=()=>{!o.hidden&&!f&&h[c]===v&&x()});try{w({...M,panel:r,restore:A})}catch(H){throw A(),H}}function m([v,w],A){if(!_c[v]||(v==="book"||v==="people")&&typeof ei[v]!="function")return!1;if(a=v,h=_c[a](),!h.length||(c=A===void 0?0:h.findIndex(E=>(E.year??E.id)===A),c<0))return n(),!0;o.dataset.key=a,o.innerHTML='<div class="purse">'+(a==="people"?Fr(a):e(a))+"<strong>"+w+'</strong></div><div class="lcd-options" role="group"></div><button type="button" class="lcd-back" aria-label="メニューに戻る">'+e("back")+'もどる</button><span class="lcd-position" role="status"></span>';let M=o.querySelector(".lcd-options");M.setAttribute("aria-label",w);let H=E=>T=>{o.hidden||f||(T.isTrusted&&Ve.menu(),E())};function y(E,T,b,R){let S=document.createElement("button");return S.type="button",S.className=T,S.setAttribute("aria-label",E),S.onclick=H(b),R&&(S.innerHTML=e(R)),M.append(S),S}return h.length>1&&y("前の候補","lcd-step",()=>p(-1),"back"),l=y(w,"lcd-action",x),h.length>1&&y("次の候補","lcd-step",()=>p(1),"next"),o.querySelector(".lcd-back").onclick=H(n),g(),o.hidden=!1,(A===void 0?t:l).focus({preventScroll:!0}),!0}function _(v){if(f){v===2&&d?.();return}v===2?n():v===0?p(1):x()}return{open:m,close:u,action:_,get visible(){return!o.hidden}}}var Xd={cherry:{floor:[15758455,16767682,16773033],wall:[16772571,15230325,13783127],seat:[3771269,5356462,9498066,16730723],desk:[15306357,16762772,16773862],plant:[2918523,5817750,9098358],shelf:[13524312,16749941]},stars:{floor:[2703240,7445462,9418980],wall:[4675493,5203394,8693225],seat:[12741938,16095303,16762466,4615353],desk:[3692186,6863055,11924474],plant:[3166904,5735647,7260904],shelf:[3163011,6729161]}};function Sc({tile:r,left:e,right:t,shelf:n,couch:i,desk:s,plant:o,group:a,ball:h,tube:c,box:l}){let f=[];function d(m,_,v){m.traverse(({form:w})=>{if(!w)return;let A=v.indexOf(w.col);A>=0&&f.push({form:w,slot:_,index:A,original:w.col})})}d(r,"floor",[16351941,16750278,16756441]);for(let m of[e,t])d(m,"wall",[16767981,15434689,14385595,16760031,14189765,16754644]);d(n,"shelf",[13588376,16755924]),d(i,"seat",[15160727,16082590,16746676,16772538,16744624,16751300,13587357]),d(s,"desk",[14844866,16755418,16767983,15699649,16758486]),d(o,"plant",[11573990,9476325,9073100]);let u=a(n,-.27,2.07,0);for(let m of[-1,1])h(u,m*.17,.15,0,.17,.16,.17,15216200,.64),c(u,[[m*.17,.27,0],[m*.13,.46,0],[0,.62,0]],.024,2386262);h(u,.16,.58,0,.19,.075,.044,3250529).rotation.z=-.3;let p=a(n,-.25,2.07,0);for(let m of[-1,1])l(p,.13*m,.18,0,.056,.42,.06,16760667).rotation.z=.65*m;let g=a(p,0,.48,0);g.rotation.z=-.46,l(g,0,0,0,.83,.23,.24,16770477,.08),l(g,-.39,0,0,.16,.31,.31,2640531,.07),l(g,.48,0,0,.2,.13,.14,4215450,.04);let x=a(e,-.06,2.66,.16);for(let m=0;m<4;m++)l(x,0,0,0,.49,.065,.065,16764239,.025).rotation.z=m*Math.PI/4;return m=>{let _=Xd[m];u.visible=m==="cherry",p.visible=x.visible=m==="stars";for(let{form:v,slot:w,index:A,original:M}of f){let H=_?.[w];v.base=H?H[A%H.length]:M}}}var Ti={mail:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h6v1H0ZM10 5h6v1H10ZM0 6h2v1H0ZM3 6h4v1H3ZM9 6h4v1H9ZM14 6h2v1H14ZM0 7h2v1H0ZM5 7h6v1H5ZM14 7h2v1H14ZM0 8h2v1H0ZM6 8h4v1H6ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM14 10h2v1H14ZM0 11h2v1H0ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M2 4h20v1H2ZM1 5h22v1H1ZM1 6h5v1H1ZM18 6h5v1H18ZM1 7h2v1H1ZM4 7h3v1H4ZM17 7h3v1H17ZM21 7h2v1H21ZM1 8h2v1H1ZM5 8h4v1H5ZM15 8h4v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM6 9h4v1H6ZM14 9h4v1H14ZM21 9h2v1H21ZM1 10h2v1H1ZM8 10h3v1H8ZM13 10h3v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM9 11h6v1H9ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM21 13h2v1H21ZM1 14h2v1H1ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h2v1H1ZM21 17h2v1H21ZM1 18h22v1H1ZM2 19h20v1H2Z",name:"お手紙",line:"M2 4H22V20H2ZM2 5L12 13 22 5"},home:{16:"M6 1h4v1H6ZM5 2h6v1H5ZM4 3h3v1H4ZM9 3h3v1H9ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM12 6h3v1H12ZM0 7h4v1H0ZM12 7h4v1H12ZM0 8h4v1H0ZM12 8h4v1H12ZM2 9h2v1H2ZM6 9h4v1H6ZM12 9h2v1H12ZM2 10h2v1H2ZM6 10h4v1H6ZM12 10h2v1H12ZM2 11h2v1H2ZM6 11h4v1H6ZM12 11h2v1H12ZM2 12h2v1H2ZM6 12h4v1H6ZM12 12h2v1H12ZM2 13h12v1H2ZM2 14h12v1H2Z",24:"M10 2h4v1H10ZM9 3h6v1H9ZM8 4h3v1H8ZM13 4h3v1H13ZM7 5h3v1H7ZM14 5h3v1H14ZM5 6h4v1H5ZM15 6h4v1H15ZM4 7h4v1H4ZM16 7h4v1H16ZM3 8h3v1H3ZM18 8h3v1H18ZM2 9h4v1H2ZM18 9h4v1H18ZM1 10h5v1H1ZM18 10h5v1H18ZM1 11h2v1H1ZM4 11h2v1H4ZM18 11h2v1H18ZM21 11h2v1H21ZM4 12h2v1H4ZM18 12h2v1H18ZM4 13h2v1H4ZM9 13h6v1H9ZM18 13h2v1H18ZM4 14h2v1H4ZM9 14h6v1H9ZM18 14h2v1H18ZM4 15h2v1H4ZM9 15h2v1H9ZM13 15h2v1H13ZM18 15h2v1H18ZM4 16h2v1H4ZM9 16h2v1H9ZM13 16h2v1H13ZM18 16h2v1H18ZM4 17h2v1H4ZM9 17h2v1H9ZM13 17h2v1H13ZM18 17h2v1H18ZM4 18h2v1H4ZM9 18h2v1H9ZM13 18h2v1H13ZM18 18h2v1H18ZM4 19h2v1H4ZM9 19h2v1H9ZM13 19h2v1H13ZM18 19h2v1H18ZM4 20h7v1H4ZM13 20h7v1H13ZM4 21h7v1H4ZM13 21h7v1H13Z",name:"ホーム",line:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8"},date:{16:"M3 0h2v1H3ZM11 0h2v1H11ZM3 1h2v1H3ZM11 1h2v1H11ZM1 2h14v1H1ZM0 3h16v1H0ZM0 4h2v1H0ZM3 4h2v1H3ZM11 4h2v1H11ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h2v1H0ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h2v1H3ZM7 10h2v1H7ZM11 10h2v1H11ZM14 10h2v1H14ZM0 11h2v1H0ZM3 11h2v1H3ZM7 11h2v1H7ZM11 11h2v1H11ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h2v1H0ZM14 13h2v1H14ZM0 14h16v1H0ZM1 15h14v1H1Z",24:"M6 1h2v1H6ZM16 1h2v1H16ZM6 2h2v1H6ZM16 2h2v1H16ZM6 3h2v1H6ZM16 3h2v1H16ZM3 4h18v1H3ZM2 5h20v1H2ZM2 6h2v1H2ZM6 6h2v1H6ZM16 6h2v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM6 7h2v1H6ZM16 7h2v1H16ZM20 7h2v1H20ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h20v1H2ZM2 10h20v1H2ZM2 11h2v1H2ZM20 11h2v1H20ZM2 12h2v1H2ZM6 12h2v1H6ZM10 12h2v1H10ZM14 12h2v1H14ZM20 12h2v1H20ZM2 13h2v1H2ZM6 13h2v1H6ZM10 13h2v1H10ZM14 13h2v1H14ZM20 13h2v1H20ZM2 14h2v1H2ZM20 14h2v1H20ZM2 15h2v1H2ZM20 15h2v1H20ZM2 16h2v1H2ZM6 16h2v1H6ZM10 16h2v1H10ZM14 16h2v1H14ZM20 16h2v1H20ZM2 17h2v1H2ZM6 17h2v1H6ZM10 17h2v1H10ZM14 17h2v1H14ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h2v1H2ZM20 19h2v1H20ZM2 20h20v1H2ZM3 21h18v1H3Z",name:"イベント",line:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"},heart:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h3v1H0ZM6 4h4v1H6ZM13 4h3v1H13ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM14 7h2v1H14ZM0 8h3v1H0ZM13 8h3v1H13ZM1 9h3v1H1ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h3v1H4ZM9 12h3v1H9ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h3v1H2ZM9 5h6v1H9ZM19 5h3v1H19ZM1 6h3v1H1ZM10 6h4v1H10ZM20 6h3v1H20ZM1 7h2v1H1ZM11 7h2v1H11ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h2v1H1ZM21 9h2v1H21ZM1 10h2v1H1ZM21 10h2v1H21ZM1 11h3v1H1ZM20 11h3v1H20ZM2 12h3v1H2ZM19 12h3v1H19ZM3 13h3v1H3ZM18 13h3v1H18ZM4 14h3v1H4ZM17 14h3v1H17ZM5 15h3v1H5ZM16 15h3v1H16ZM6 16h3v1H6ZM15 16h3v1H15ZM7 17h3v1H7ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},like:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h16v1H0ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h16v1H0ZM1 9h14v1H1ZM2 10h12v1H2ZM3 11h10v1H3ZM4 12h8v1H4ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h20v1H2ZM1 6h22v1H1ZM1 7h22v1H1ZM1 8h22v1H1ZM1 9h22v1H1ZM1 10h22v1H1ZM1 11h22v1H1ZM2 12h20v1H2ZM3 13h18v1H3ZM4 14h16v1H4ZM5 15h14v1H5ZM6 16h12v1H6ZM7 17h10v1H7ZM8 18h8v1H8ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート済み",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},device:{16:"M11 0h2v1H11ZM10 1h3v1H10ZM9 2h3v1H9ZM5 3h6v1H5ZM4 4h8v1H4ZM3 5h3v1H3ZM10 5h3v1H10ZM2 6h3v1H2ZM11 6h3v1H11ZM2 7h2v1H2ZM5 7h6v1H5ZM12 7h2v1H12ZM2 8h2v1H2ZM5 8h6v1H5ZM12 8h3v1H12ZM1 9h3v1H1ZM5 9h6v1H5ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h2v1H1ZM13 11h2v1H13ZM1 12h2v1H1ZM5 12h1v1H5ZM7 12h1v1H7ZM9 12h1v1H9ZM13 12h2v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M15 0h3v1H15ZM15 1h3v1H15ZM14 2h4v1H14ZM13 3h3v1H13ZM8 4h8v1H8ZM7 5h10v1H7ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM4 9h2v1H4ZM7 9h10v1H7ZM18 9h2v1H18ZM3 10h3v1H3ZM7 10h10v1H7ZM18 10h3v1H18ZM3 11h2v1H3ZM7 11h2v1H7ZM15 11h2v1H15ZM19 11h2v1H19ZM3 12h2v1H3ZM7 12h2v1H7ZM15 12h2v1H15ZM19 12h2v1H19ZM2 13h3v1H2ZM7 13h2v1H7ZM15 13h2v1H15ZM19 13h3v1H19ZM2 14h2v1H2ZM7 14h10v1H7ZM20 14h2v1H20ZM2 15h2v1H2ZM7 15h10v1H7ZM20 15h2v1H20ZM2 16h2v1H2ZM20 16h2v1H20ZM2 17h2v1H2ZM7 17h2v1H7ZM11 17h2v1H11ZM15 17h2v1H15ZM20 17h2v1H20ZM2 18h3v1H2ZM7 18h2v1H7ZM11 18h2v1H11ZM15 18h2v1H15ZM19 18h3v1H19ZM3 19h3v1H3ZM18 19h3v1H18ZM4 20h3v1H4ZM17 20h3v1H17ZM5 21h14v1H5ZM6 22h12v1H6Z",name:"端末",line:"M12 4C7 4 3 12 4 17c1 7 15 7 16 0 1-5-3-13-8-13Zm1 0 2-2 M8 9h8v6H8Z M9 18h.1m3 0h.1m3 0h.1"},room:{16:"M7 0h2v1H7ZM5 1h6v1H5ZM3 2h10v1H3ZM1 3h5v1H1ZM10 3h5v1H10ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h4v1H0ZM12 5h4v1H12ZM0 6h6v1H0ZM10 6h6v1H10ZM0 7h2v1H0ZM3 7h10v1H3ZM14 7h2v1H14ZM0 8h2v1H0ZM5 8h6v1H5ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h4v1H0ZM7 11h2v1H7ZM12 11h4v1H12ZM1 12h5v1H1ZM7 12h2v1H7ZM10 12h5v1H10ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 1h2v1H11ZM9 2h6v1H9ZM7 3h10v1H7ZM5 4h5v1H5ZM11 4h2v1H11ZM14 4h5v1H14ZM3 5h5v1H3ZM11 5h2v1H11ZM16 5h5v1H16ZM1 6h5v1H1ZM11 6h2v1H11ZM18 6h5v1H18ZM1 7h4v1H1ZM19 7h4v1H19ZM1 8h6v1H1ZM17 8h6v1H17ZM1 9h2v1H1ZM4 9h5v1H4ZM15 9h5v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM6 10h5v1H6ZM13 10h5v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM8 11h8v1H8ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h4v1H1ZM11 17h2v1H11ZM19 17h4v1H19ZM2 18h5v1H2ZM11 18h2v1H11ZM17 18h5v1H17ZM4 19h5v1H4ZM11 19h2v1H11ZM15 19h5v1H15ZM6 20h12v1H6ZM8 21h8v1H8ZM10 22h4v1H10Z",name:"部屋",line:"M2 8 12 3l10 5v9l-10 5-10-5zM2 8l10 5 10-5M12 13v9m0-19v5"},settings:{16:"M3 2h4v1H3ZM2 3h6v1H2ZM0 4h4v1H0ZM6 4h10v1H6ZM0 5h4v1H0ZM6 5h10v1H6ZM2 6h6v1H2ZM3 7h4v1H3ZM9 8h4v1H9ZM8 9h6v1H8ZM0 10h10v1H0ZM12 10h4v1H12ZM0 11h10v1H0ZM12 11h4v1H12ZM8 12h6v1H8ZM9 13h4v1H9Z",24:"M6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM1 6h5v1H1ZM10 6h13v1H10ZM1 7h5v1H1ZM10 7h13v1H10ZM4 8h3v1H4ZM9 8h3v1H9ZM5 9h6v1H5ZM6 10h4v1H6ZM14 13h4v1H14ZM13 14h6v1H13ZM12 15h3v1H12ZM17 15h3v1H17ZM1 16h13v1H1ZM18 16h5v1H18ZM1 17h13v1H1ZM18 17h5v1H18ZM12 18h3v1H12ZM17 18h3v1H17ZM13 19h6v1H13ZM14 20h4v1H14Z",name:"設定",line:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0"},cat:{16:"M3 1h3v1H3ZM10 1h3v1H10ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h5v1H2ZM9 3h5v1H9ZM2 4h2v1H2ZM5 4h2v1H5ZM9 4h2v1H9ZM12 4h2v1H12ZM2 5h2v1H2ZM5 5h6v1H5ZM12 5h3v1H12ZM1 6h3v1H1ZM6 6h4v1H6ZM13 6h2v1H13ZM1 7h2v1H1ZM6 7h4v1H6ZM13 7h2v1H13ZM0 8h3v1H0ZM13 8h3v1H13ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM4 10h2v1H4ZM10 10h2v1H10ZM14 10h2v1H14ZM0 11h2v1H0ZM4 11h2v1H4ZM10 11h2v1H10ZM14 11h2v1H14ZM0 12h3v1H0ZM13 12h3v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M5 1h4v1H5ZM15 1h4v1H15ZM5 2h5v1H5ZM15 2h4v1H15ZM4 3h3v1H4ZM8 3h2v1H8ZM14 3h6v1H14ZM4 4h2v1H4ZM8 4h3v1H8ZM14 4h2v1H14ZM18 4h2v1H18ZM4 5h2v1H4ZM9 5h2v1H9ZM13 5h3v1H13ZM18 5h2v1H18ZM4 6h2v1H4ZM9 6h3v1H9ZM13 6h2v1H13ZM18 6h2v1H18ZM3 7h3v1H3ZM10 7h5v1H10ZM18 7h3v1H18ZM3 8h2v1H3ZM10 8h4v1H10ZM19 8h2v1H19ZM3 9h2v1H3ZM19 9h3v1H19ZM2 10h3v1H2ZM20 10h2v1H20ZM2 11h2v1H2ZM20 11h3v1H20ZM1 12h3v1H1ZM21 12h2v1H21ZM1 13h2v1H1ZM6 13h3v1H6ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h3v1H6ZM15 14h3v1H15ZM21 14h2v1H21ZM1 15h2v1H1ZM6 15h3v1H6ZM15 15h3v1H15ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h3v1H1ZM10 17h1v1H10ZM12 17h1v1H12ZM14 17h1v1H14ZM20 17h3v1H20ZM2 18h3v1H2ZM11 18h1v1H11ZM13 18h1v1H13ZM19 18h3v1H19ZM3 19h4v1H3ZM17 19h4v1H17ZM4 20h16v1H4ZM6 21h12v1H6Z",name:"Nebula",line:"M2 14 5 3Q6 1 8 4L11 9H13L16 4Q18 1 19 3L22 14Q24 22 12 22T2 14ZM7 15v1m10-1v1"},people:{16:"M3 1h5v1H3ZM2 2h7v1H2ZM10 2h3v1H10ZM2 3h2v1H2ZM7 3h2v1H7ZM10 3h4v1H10ZM2 4h2v1H2ZM7 4h2v1H7ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h7v1H2ZM10 6h4v1H10ZM3 7h5v1H3ZM10 7h3v1H10ZM3 8h5v1H3ZM11 8h2v1H11ZM2 9h7v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM7 10h3v1H7ZM12 10h3v1H12ZM0 11h3v1H0ZM8 11h3v1H8ZM13 11h3v1H13ZM0 12h2v1H0ZM9 12h2v1H9ZM14 12h2v1H14ZM0 13h11v1H0ZM12 13h4v1H12ZM0 14h11v1H0ZM12 14h4v1H12Z",24:"M6 2h5v1H6ZM5 3h7v1H5ZM15 3h4v1H15ZM4 4h3v1H4ZM10 4h3v1H10ZM15 4h5v1H15ZM4 5h2v1H4ZM11 5h2v1H11ZM18 5h3v1H18ZM4 6h2v1H4ZM11 6h2v1H11ZM19 6h2v1H19ZM4 7h2v1H4ZM11 7h2v1H11ZM19 7h2v1H19ZM4 8h2v1H4ZM11 8h2v1H11ZM19 8h2v1H19ZM4 9h3v1H4ZM10 9h3v1H10ZM18 9h3v1H18ZM5 10h7v1H5ZM15 10h5v1H15ZM6 11h5v1H6ZM15 11h4v1H15ZM5 13h7v1H5ZM16 13h4v1H16ZM4 14h9v1H4ZM16 14h5v1H16ZM3 15h3v1H3ZM11 15h3v1H11ZM19 15h3v1H19ZM2 16h3v1H2ZM12 16h3v1H12ZM20 16h3v1H20ZM1 17h3v1H1ZM13 17h3v1H13ZM21 17h2v1H21ZM1 18h2v1H1ZM14 18h2v1H14ZM21 18h2v1H21ZM1 19h2v1H1ZM14 19h2v1H14ZM21 19h2v1H21ZM1 20h15v1H1ZM18 20h5v1H18ZM1 21h15v1H1ZM18 21h5v1H18Z",name:"家族",line:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4"},user:{16:"M6 0h4v1H6ZM5 1h6v1H5ZM4 2h3v1H4ZM9 2h3v1H9ZM4 3h2v1H4ZM10 3h2v1H10ZM4 4h2v1H4ZM10 4h2v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM4 9h8v1H4ZM3 10h10v1H3ZM2 11h3v1H2ZM11 11h3v1H11ZM1 12h3v1H1ZM12 12h3v1H12ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM1 15h14v1H1Z",24:"M10 1h4v1H10ZM9 2h6v1H9ZM8 3h3v1H8ZM13 3h3v1H13ZM7 4h3v1H7ZM14 4h3v1H14ZM7 5h2v1H7ZM15 5h2v1H15ZM7 6h2v1H7ZM15 6h2v1H15ZM7 7h2v1H7ZM15 7h2v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM7 13h10v1H7ZM6 14h12v1H6ZM5 15h3v1H5ZM16 15h3v1H16ZM4 16h3v1H4ZM17 16h3v1H17ZM3 17h3v1H3ZM18 17h3v1H18ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM3 21h18v1H3Z",name:"プロフィール",line:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"},pin:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h3v1H2ZM11 3h3v1H11ZM2 4h2v1H2ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM12 7h2v1H12ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h2v1H3ZM11 9h2v1H11ZM3 10h3v1H3ZM10 10h3v1H10ZM4 11h3v1H4ZM9 11h3v1H9ZM5 12h6v1H5ZM6 13h4v1H6ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M8 1h8v1H8ZM7 2h10v1H7ZM6 3h3v1H6ZM15 3h3v1H15ZM5 4h3v1H5ZM16 4h3v1H16ZM4 5h3v1H4ZM17 5h3v1H17ZM4 6h2v1H4ZM10 6h4v1H10ZM18 6h2v1H18ZM4 7h2v1H4ZM9 7h6v1H9ZM18 7h2v1H18ZM4 8h2v1H4ZM9 8h2v1H9ZM13 8h2v1H13ZM18 8h2v1H18ZM4 9h2v1H4ZM9 9h2v1H9ZM13 9h2v1H13ZM18 9h2v1H18ZM4 10h2v1H4ZM9 10h6v1H9ZM18 10h2v1H18ZM4 11h2v1H4ZM10 11h4v1H10ZM18 11h2v1H18ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM5 14h3v1H5ZM16 14h3v1H16ZM6 15h3v1H6ZM15 15h3v1H15ZM7 16h3v1H7ZM15 16h2v1H15ZM8 17h2v1H8ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM10 21h4v1H10ZM11 22h2v1H11Z",name:"場所",line:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},train:{16:"M5 0h6v1H5ZM2 1h12v1H2ZM1 2h14v1H1ZM1 3h2v1H1ZM13 3h2v1H13ZM1 4h2v1H1ZM13 4h2v1H13ZM1 5h2v1H1ZM5 5h6v1H5ZM13 5h2v1H13ZM1 6h2v1H1ZM5 6h6v1H5ZM13 6h2v1H13ZM1 7h2v1H1ZM13 7h2v1H13ZM1 8h2v1H1ZM4 8h2v1H4ZM10 8h2v1H10ZM13 8h2v1H13ZM1 9h2v1H1ZM4 9h2v1H4ZM10 9h2v1H10ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h14v1H1ZM2 12h12v1H2ZM2 13h3v1H2ZM11 13h3v1H11ZM1 14h3v1H1ZM12 14h3v1H12ZM1 15h2v1H1ZM13 15h2v1H13Z",24:"M8 0h8v1H8ZM8 1h8v1H8ZM5 2h14v1H5ZM4 3h16v1H4ZM3 4h3v1H3ZM18 4h3v1H18ZM3 5h2v1H3ZM6 5h12v1H6ZM19 5h2v1H19ZM3 6h2v1H3ZM6 6h12v1H6ZM19 6h2v1H19ZM3 7h2v1H3ZM6 7h2v1H6ZM16 7h2v1H16ZM19 7h2v1H19ZM3 8h2v1H3ZM6 8h2v1H6ZM16 8h2v1H16ZM19 8h2v1H19ZM3 9h2v1H3ZM6 9h2v1H6ZM16 9h2v1H16ZM19 9h2v1H19ZM3 10h2v1H3ZM6 10h12v1H6ZM19 10h2v1H19ZM3 11h2v1H3ZM6 11h12v1H6ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM6 13h2v1H6ZM16 13h2v1H16ZM19 13h2v1H19ZM3 14h2v1H3ZM6 14h2v1H6ZM16 14h2v1H16ZM19 14h2v1H19ZM3 15h2v1H3ZM19 15h2v1H19ZM3 16h3v1H3ZM18 16h3v1H18ZM4 17h16v1H4ZM5 18h14v1H5ZM5 19h3v1H5ZM16 19h3v1H16ZM4 20h3v1H4ZM17 20h3v1H17ZM3 21h3v1H3ZM18 21h3v1H18ZM3 22h2v1H3ZM19 22h2v1H19Z",name:"最寄り駅",line:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3"},wallet:{16:"M2 1h11v1H2ZM1 2h12v1H1ZM0 3h3v1H0ZM11 3h2v1H11ZM0 4h15v1H0ZM0 5h16v1H0ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM9 7h7v1H9ZM0 8h2v1H0ZM9 8h7v1H9ZM0 9h2v1H0ZM9 9h2v1H9ZM14 9h2v1H14ZM0 10h2v1H0ZM9 10h7v1H9ZM0 11h2v1H0ZM9 11h7v1H9ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM1 14h14v1H1Z",24:"M4 3h14v1H4ZM3 4h15v1H3ZM2 5h3v1H2ZM16 5h2v1H16ZM2 6h19v1H2ZM2 7h20v1H2ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h2v1H2ZM20 9h2v1H20ZM2 10h2v1H2ZM14 10h8v1H14ZM2 11h2v1H2ZM13 11h9v1H13ZM2 12h2v1H2ZM13 12h2v1H13ZM16 12h2v1H16ZM20 12h2v1H20ZM2 13h2v1H2ZM13 13h2v1H13ZM16 13h2v1H16ZM20 13h2v1H20ZM2 14h2v1H2ZM13 14h2v1H13ZM20 14h2v1H20ZM2 15h2v1H2ZM13 15h9v1H13ZM2 16h2v1H2ZM14 16h8v1H14ZM2 17h2v1H2ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h20v1H2ZM3 20h18v1H3Z",name:"料金",line:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"},ticket:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h2v1H0ZM9 4h2v1H9ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h4v1H0ZM12 6h4v1H12ZM1 7h3v1H1ZM9 7h2v1H9ZM12 7h3v1H12ZM2 8h2v1H2ZM9 8h2v1H9ZM12 8h2v1H12ZM0 9h4v1H0ZM12 9h4v1H12ZM0 10h3v1H0ZM13 10h3v1H13ZM0 11h2v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M1 4h22v1H1ZM1 5h22v1H1ZM1 6h2v1H1ZM14 6h2v1H14ZM21 6h2v1H21ZM1 7h2v1H1ZM14 7h2v1H14ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h4v1H1ZM19 9h4v1H19ZM2 10h4v1H2ZM14 10h2v1H14ZM18 10h4v1H18ZM4 11h2v1H4ZM14 11h2v1H14ZM18 11h2v1H18ZM4 12h2v1H4ZM14 12h2v1H14ZM18 12h2v1H18ZM2 13h4v1H2ZM18 13h4v1H18ZM1 14h4v1H1ZM19 14h4v1H19ZM1 15h2v1H1ZM14 15h2v1H14ZM21 15h2v1H21ZM1 16h2v1H1ZM14 16h2v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM14 17h2v1H14ZM21 17h2v1H21ZM1 18h22v1H1ZM1 19h22v1H1Z",name:"チケット",line:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"},bell:{16:"M7 0h2v1H7ZM7 1h2v1H7ZM5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM3 5h2v1H3ZM11 5h2v1H11ZM3 6h2v1H3ZM11 6h2v1H11ZM3 7h2v1H3ZM11 7h2v1H11ZM3 8h2v1H3ZM11 8h2v1H11ZM2 9h3v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM12 10h3v1H12ZM1 11h14v1H1ZM1 12h14v1H1ZM6 14h4v1H6ZM6 15h4v1H6Z",24:"M11 1h2v1H11ZM11 2h2v1H11ZM9 3h6v1H9ZM8 4h8v1H8ZM7 5h3v1H7ZM14 5h3v1H14ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM17 9h2v1H17ZM5 10h2v1H5ZM17 10h2v1H17ZM5 11h2v1H5ZM17 11h2v1H17ZM5 12h2v1H5ZM17 12h2v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM4 14h3v1H4ZM17 14h3v1H17ZM3 15h3v1H3ZM18 15h3v1H18ZM3 16h2v1H3ZM19 16h2v1H19ZM3 17h18v1H3ZM3 18h18v1H3ZM9 20h2v1H9ZM13 20h2v1H13ZM9 21h6v1H9ZM10 22h4v1H10Z",name:"お知らせ",line:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5"},sharing:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM3 3h2v1H3ZM11 3h2v1H11ZM3 4h2v1H3ZM11 4h2v1H11ZM3 5h2v1H3ZM11 5h2v1H11ZM2 6h12v1H2ZM1 7h14v1H1ZM1 8h2v1H1ZM13 8h2v1H13ZM1 9h2v1H1ZM7 9h2v1H7ZM13 9h2v1H13ZM1 10h2v1H1ZM7 10h2v1H7ZM13 10h2v1H13ZM1 11h2v1H1ZM7 11h2v1H7ZM13 11h2v1H13ZM1 12h2v1H1ZM7 12h2v1H7ZM13 12h2v1H13ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM2 15h12v1H2Z",24:"M9 2h6v1H9ZM8 3h8v1H8ZM7 4h3v1H7ZM14 4h3v1H14ZM6 5h3v1H6ZM15 5h3v1H15ZM6 6h2v1H6ZM16 6h2v1H16ZM6 7h2v1H6ZM16 7h2v1H16ZM6 8h2v1H6ZM16 8h2v1H16ZM4 9h16v1H4ZM3 10h18v1H3ZM3 11h2v1H3ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM11 13h2v1H11ZM19 13h2v1H19ZM3 14h2v1H3ZM11 14h2v1H11ZM19 14h2v1H19ZM3 15h2v1H3ZM11 15h2v1H11ZM19 15h2v1H19ZM3 16h2v1H3ZM11 16h2v1H11ZM19 16h2v1H19ZM3 17h2v1H3ZM11 17h2v1H11ZM19 17h2v1H19ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM4 21h16v1H4Z",name:"共有とプライバシー",line:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2"},photo:{16:"M0 1h16v1H0ZM0 2h16v1H0ZM0 3h2v1H0ZM14 3h2v1H14ZM0 4h2v1H0ZM10 4h2v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM10 5h2v1H10ZM14 5h2v1H14ZM0 6h2v1H0ZM5 6h2v1H5ZM14 6h2v1H14ZM0 7h2v1H0ZM4 7h4v1H4ZM11 7h2v1H11ZM14 7h2v1H14ZM0 8h2v1H0ZM3 8h13v1H3ZM0 9h5v1H0ZM7 9h9v1H7ZM0 10h4v1H0ZM8 10h3v1H8ZM13 10h3v1H13ZM0 11h3v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM0 14h16v1H0Z",24:"M2 3h20v1H2ZM1 4h22v1H1ZM1 5h2v1H1ZM21 5h2v1H21ZM1 6h2v1H1ZM21 6h2v1H21ZM1 7h2v1H1ZM15 7h3v1H15ZM21 7h2v1H21ZM1 8h2v1H1ZM15 8h3v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM8 9h2v1H8ZM15 9h3v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM7 10h4v1H7ZM17 10h2v1H17ZM21 10h2v1H21ZM1 11h2v1H1ZM6 11h6v1H6ZM16 11h4v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM5 12h3v1H5ZM10 12h3v1H10ZM15 12h8v1H15ZM1 13h2v1H1ZM4 13h3v1H4ZM11 13h6v1H11ZM19 13h4v1H19ZM1 14h5v1H1ZM12 14h4v1H12ZM20 14h3v1H20ZM1 15h4v1H1ZM13 15h3v1H13ZM21 15h2v1H21ZM1 16h3v1H1ZM14 16h3v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM15 17h2v1H15ZM21 17h2v1H21ZM1 18h2v1H1ZM21 18h2v1H21ZM1 19h22v1H1ZM2 20h20v1H2Z",name:"写真",line:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},book:{16:"M0 2h6v1H0ZM10 2h6v1H10ZM0 3h16v1H0ZM0 4h2v1H0ZM5 4h6v1H5ZM14 4h2v1H14ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM7 6h2v1H7ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h2v1H7ZM14 7h2v1H14ZM0 8h2v1H0ZM7 8h2v1H7ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h2v1H0ZM7 11h2v1H7ZM14 11h2v1H14ZM0 12h6v1H0ZM7 12h2v1H7ZM10 12h6v1H10ZM0 13h16v1H0ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M1 4h8v1H1ZM15 4h8v1H15ZM1 5h10v1H1ZM13 5h10v1H13ZM1 6h2v1H1ZM8 6h8v1H8ZM21 6h2v1H21ZM1 7h2v1H1ZM10 7h4v1H10ZM21 7h2v1H21ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h2v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h2v1H1ZM11 17h2v1H11ZM21 17h2v1H21ZM1 18h8v1H1ZM11 18h2v1H11ZM15 18h8v1H15ZM1 19h22v1H1ZM8 20h8v1H8ZM10 21h4v1H10Z",name:"取扱説明書",line:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},chat:{16:"M1 1h11v1H1ZM0 2h12v1H0ZM0 3h2v1H0ZM10 3h2v1H10ZM0 4h2v1H0ZM10 4h2v1H10ZM0 5h2v1H0ZM10 5h2v1H10ZM13 5h2v1H13ZM0 6h2v1H0ZM10 6h2v1H10ZM13 6h3v1H13ZM0 7h2v1H0ZM10 7h2v1H10ZM14 7h2v1H14ZM0 8h2v1H0ZM10 8h2v1H10ZM14 8h2v1H14ZM0 9h2v1H0ZM4 9h8v1H4ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h9v1H3ZM14 10h2v1H14ZM0 11h5v1H0ZM14 11h2v1H14ZM0 12h4v1H0ZM7 12h6v1H7ZM14 12h2v1H14ZM0 13h2v1H0ZM7 13h9v1H7ZM12 14h4v1H12ZM14 15h2v1H14Z",24:"M3 2h13v1H3ZM2 3h15v1H2ZM1 4h3v1H1ZM15 4h3v1H15ZM1 5h2v1H1ZM16 5h2v1H16ZM1 6h2v1H1ZM16 6h2v1H16ZM1 7h2v1H1ZM16 7h2v1H16ZM19 7h2v1H19ZM1 8h2v1H1ZM5 8h2v1H5ZM8 8h2v1H8ZM11 8h2v1H11ZM16 8h2v1H16ZM19 8h3v1H19ZM1 9h2v1H1ZM5 9h2v1H5ZM8 9h2v1H8ZM11 9h2v1H11ZM16 9h2v1H16ZM20 9h3v1H20ZM1 10h2v1H1ZM16 10h2v1H16ZM21 10h2v1H21ZM1 11h2v1H1ZM16 11h2v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM16 12h2v1H16ZM21 12h2v1H21ZM1 13h2v1H1ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h11v1H6ZM21 14h2v1H21ZM1 15h2v1H1ZM5 15h11v1H5ZM21 15h2v1H21ZM1 16h6v1H1ZM21 16h2v1H21ZM1 17h5v1H1ZM21 17h2v1H21ZM1 18h3v1H1ZM10 18h9v1H10ZM21 18h2v1H21ZM1 19h2v1H1ZM10 19h10v1H10ZM21 19h2v1H21ZM18 20h5v1H18ZM19 21h4v1H19ZM21 22h2v1H21Z",name:"会話",line:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"},reply:{16:"M6 1h2v1H6ZM5 2h3v1H5ZM4 3h4v1H4ZM3 4h5v1H3ZM2 5h3v1H2ZM6 5h6v1H6ZM1 6h3v1H1ZM6 6h7v1H6ZM0 7h3v1H0ZM11 7h3v1H11ZM0 8h3v1H0ZM12 8h3v1H12ZM1 9h3v1H1ZM6 9h3v1H6ZM13 9h2v1H13ZM2 10h3v1H2ZM6 10h6v1H6ZM13 10h2v1H13ZM3 11h13v1H3ZM4 12h4v1H4ZM11 12h5v1H11ZM5 13h3v1H5ZM12 13h4v1H12ZM6 14h2v1H6ZM14 14h2v1H14Z",24:"M9 3h2v1H9ZM8 4h3v1H8ZM7 5h4v1H7ZM6 6h5v1H6ZM5 7h3v1H5ZM9 7h2v1H9ZM4 8h3v1H4ZM9 8h7v1H9ZM3 9h3v1H3ZM9 9h9v1H9ZM2 10h3v1H2ZM15 10h5v1H15ZM1 11h3v1H1ZM17 11h4v1H17ZM1 12h3v1H1ZM19 12h2v1H19ZM2 13h3v1H2ZM19 13h3v1H19ZM3 14h3v1H3ZM9 14h5v1H9ZM20 14h2v1H20ZM4 15h3v1H4ZM9 15h9v1H9ZM20 15h3v1H20ZM5 16h3v1H5ZM9 16h2v1H9ZM13 16h6v1H13ZM21 16h2v1H21ZM6 17h5v1H6ZM17 17h6v1H17ZM7 18h4v1H7ZM18 18h5v1H18ZM8 19h3v1H8ZM20 19h3v1H20ZM9 20h2v1H9ZM21 20h2v1H21Z",name:"返信",line:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z"},edit:{16:"M10 1h2v1H10ZM9 2h4v1H9ZM8 3h6v1H8ZM7 4h4v1H7ZM12 4h3v1H12ZM6 5h9v1H6ZM5 6h3v1H5ZM10 6h4v1H10ZM4 7h3v1H4ZM10 7h3v1H10ZM3 8h3v1H3ZM9 8h3v1H9ZM2 9h3v1H2ZM8 9h3v1H8ZM1 10h3v1H1ZM7 10h3v1H7ZM1 11h2v1H1ZM6 11h3v1H6ZM1 12h2v1H1ZM5 12h3v1H5ZM0 13h7v1H0ZM0 14h6v1H0ZM0 15h4v1H0Z",24:"M16 1h2v1H16ZM15 2h4v1H15ZM14 3h6v1H14ZM13 4h3v1H13ZM18 4h3v1H18ZM12 5h4v1H12ZM19 5h3v1H19ZM11 6h6v1H11ZM20 6h3v1H20ZM10 7h3v1H10ZM15 7h3v1H15ZM20 7h3v1H20ZM9 8h3v1H9ZM16 8h6v1H16ZM8 9h3v1H8ZM17 9h4v1H17ZM7 10h3v1H7ZM17 10h3v1H17ZM6 11h3v1H6ZM16 11h3v1H16ZM5 12h3v1H5ZM15 12h3v1H15ZM4 13h3v1H4ZM14 13h3v1H14ZM3 14h3v1H3ZM13 14h3v1H13ZM3 15h3v1H3ZM12 15h3v1H12ZM3 16h4v1H3ZM11 16h3v1H11ZM3 17h5v1H3ZM10 17h3v1H10ZM2 18h3v1H2ZM6 18h6v1H6ZM2 19h2v1H2ZM6 19h5v1H6ZM2 20h8v1H2ZM2 21h5v1H2Z",name:"書く",line:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4"},zoom:{16:"M3 0h6v1H3ZM2 1h8v1H2ZM1 2h3v1H1ZM8 2h3v1H8ZM0 3h3v1H0ZM5 3h1v1H5ZM9 3h3v1H9ZM0 4h2v1H0ZM5 4h1v1H5ZM10 4h2v1H10ZM0 5h2v1H0ZM3 5h5v1H3ZM10 5h2v1H10ZM0 6h2v1H0ZM5 6h1v1H5ZM10 6h2v1H10ZM0 7h2v1H0ZM5 7h1v1H5ZM10 7h2v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h10v1H2ZM3 11h6v1H3ZM10 11h3v1H10ZM11 12h3v1H11ZM12 13h3v1H12ZM13 14h3v1H13ZM14 15h2v1H14Z",24:"M5 1h8v1H5ZM4 2h10v1H4ZM3 3h3v1H3ZM12 3h3v1H12ZM2 4h3v1H2ZM13 4h3v1H13ZM1 5h3v1H1ZM8 5h2v1H8ZM14 5h3v1H14ZM1 6h2v1H1ZM8 6h2v1H8ZM15 6h2v1H15ZM1 7h2v1H1ZM8 7h2v1H8ZM15 7h2v1H15ZM1 8h2v1H1ZM5 8h8v1H5ZM15 8h2v1H15ZM1 9h2v1H1ZM5 9h8v1H5ZM15 9h2v1H15ZM1 10h2v1H1ZM8 10h2v1H8ZM15 10h2v1H15ZM1 11h2v1H1ZM8 11h2v1H8ZM15 11h2v1H15ZM1 12h3v1H1ZM8 12h2v1H8ZM14 12h3v1H14ZM2 13h3v1H2ZM13 13h3v1H13ZM3 14h3v1H3ZM12 14h4v1H12ZM4 15h13v1H4ZM5 16h8v1H5ZM15 16h3v1H15ZM16 17h3v1H16ZM17 18h3v1H17ZM18 19h3v1H18ZM19 20h3v1H19ZM20 21h3v1H20ZM21 22h2v1H21Z",name:"拡大",line:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"},trash:{16:"M5 0h6v1H5ZM5 1h6v1H5ZM5 2h2v1H5ZM9 2h2v1H9ZM0 3h16v1H0ZM0 4h16v1H0ZM2 5h2v1H2ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM7 7h2v1H7ZM12 7h2v1H12ZM2 8h2v1H2ZM7 8h2v1H7ZM12 8h2v1H12ZM2 9h2v1H2ZM7 9h2v1H7ZM12 9h2v1H12ZM2 10h2v1H2ZM7 10h2v1H7ZM12 10h2v1H12ZM2 11h2v1H2ZM7 11h2v1H7ZM12 11h2v1H12ZM2 12h2v1H2ZM7 12h2v1H7ZM12 12h2v1H12ZM2 13h2v1H2ZM12 13h2v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M8 2h8v1H8ZM8 3h8v1H8ZM8 4h2v1H8ZM14 4h2v1H14ZM2 5h20v1H2ZM2 6h20v1H2ZM5 7h2v1H5ZM17 7h2v1H17ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM9 9h2v1H9ZM13 9h2v1H13ZM17 9h2v1H17ZM5 10h2v1H5ZM9 10h2v1H9ZM13 10h2v1H13ZM17 10h2v1H17ZM5 11h2v1H5ZM9 11h2v1H9ZM13 11h2v1H13ZM17 11h2v1H17ZM5 12h2v1H5ZM9 12h2v1H9ZM13 12h2v1H13ZM17 12h2v1H17ZM5 13h2v1H5ZM9 13h2v1H9ZM13 13h2v1H13ZM17 13h2v1H17ZM5 14h2v1H5ZM9 14h2v1H9ZM13 14h2v1H13ZM17 14h2v1H17ZM5 15h2v1H5ZM9 15h2v1H9ZM13 15h2v1H13ZM17 15h2v1H17ZM5 16h2v1H5ZM9 16h2v1H9ZM13 16h2v1H13ZM17 16h2v1H17ZM5 17h2v1H5ZM9 17h2v1H9ZM13 17h2v1H13ZM17 17h2v1H17ZM5 18h2v1H5ZM17 18h2v1H17ZM5 19h2v1H5ZM17 19h2v1H17ZM5 20h14v1H5ZM6 21h12v1H6Z",name:"削除",line:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"},eye:{16:"M5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM6 6h4v1H6ZM12 6h3v1H12ZM0 7h3v1H0ZM6 7h4v1H6ZM13 7h3v1H13ZM0 8h3v1H0ZM6 8h4v1H6ZM13 8h3v1H13ZM1 9h3v1H1ZM6 9h4v1H6ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h8v1H4ZM5 13h6v1H5Z",24:"M7 5h10v1H7ZM6 6h12v1H6ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM3 9h3v1H3ZM10 9h4v1H10ZM18 9h3v1H18ZM2 10h3v1H2ZM9 10h6v1H9ZM19 10h3v1H19ZM1 11h3v1H1ZM9 11h2v1H9ZM13 11h2v1H13ZM20 11h3v1H20ZM1 12h3v1H1ZM9 12h2v1H9ZM13 12h2v1H13ZM20 12h3v1H20ZM2 13h3v1H2ZM9 13h6v1H9ZM19 13h3v1H19ZM3 14h3v1H3ZM10 14h4v1H10ZM18 14h3v1H18ZM4 15h3v1H4ZM17 15h3v1H17ZM5 16h3v1H5ZM16 16h3v1H16ZM6 17h12v1H6ZM7 18h10v1H7Z",name:"確認",line:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},external:{16:"M9 0h7v1H9ZM9 1h7v1H9ZM0 2h7v1H0ZM12 2h4v1H12ZM0 3h7v1H0ZM11 3h5v1H11ZM0 4h2v1H0ZM10 4h3v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM9 5h3v1H9ZM14 5h2v1H14ZM0 6h2v1H0ZM8 6h3v1H8ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h3v1H7ZM0 8h2v1H0ZM6 8h3v1H6ZM0 9h2v1H0ZM6 9h2v1H6ZM12 9h2v1H12ZM0 10h2v1H0ZM12 10h2v1H12ZM0 11h2v1H0ZM12 11h2v1H12ZM0 12h2v1H0ZM12 12h2v1H12ZM0 13h2v1H0ZM12 13h2v1H12ZM0 14h14v1H0ZM0 15h14v1H0Z",24:"M14 2h8v1H14ZM14 3h8v1H14ZM2 4h10v1H2ZM18 4h4v1H18ZM2 5h10v1H2ZM17 5h5v1H17ZM2 6h2v1H2ZM16 6h3v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM15 7h3v1H15ZM20 7h2v1H20ZM2 8h2v1H2ZM14 8h3v1H14ZM20 8h2v1H20ZM2 9h2v1H2ZM13 9h3v1H13ZM20 9h2v1H20ZM2 10h2v1H2ZM12 10h3v1H12ZM2 11h2v1H2ZM11 11h3v1H11ZM2 12h2v1H2ZM10 12h3v1H10ZM18 12h2v1H18ZM2 13h2v1H2ZM10 13h2v1H10ZM18 13h2v1H18ZM2 14h2v1H2ZM18 14h2v1H18ZM2 15h2v1H2ZM18 15h2v1H18ZM2 16h2v1H2ZM18 16h2v1H18ZM2 17h2v1H2ZM18 17h2v1H18ZM2 18h2v1H2ZM18 18h2v1H18ZM2 19h2v1H2ZM18 19h2v1H18ZM2 20h18v1H2ZM2 21h18v1H2Z",name:"外部ページ",line:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"},check:{16:"M14 3h2v1H14ZM13 4h3v1H13ZM12 5h3v1H12ZM11 6h3v1H11ZM0 7h2v1H0ZM10 7h3v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h3v1H2ZM7 10h3v1H7ZM3 11h6v1H3ZM4 12h4v1H4ZM5 13h2v1H5Z",24:"M20 5h2v1H20ZM19 6h3v1H19ZM18 7h3v1H18ZM17 8h3v1H17ZM16 9h3v1H16ZM15 10h3v1H15ZM2 11h2v1H2ZM14 11h3v1H14ZM2 12h3v1H2ZM13 12h3v1H13ZM3 13h3v1H3ZM12 13h3v1H12ZM4 14h3v1H4ZM11 14h3v1H11ZM5 15h3v1H5ZM10 15h3v1H10ZM6 16h6v1H6ZM7 17h4v1H7ZM8 18h2v1H8Z",name:"チェック",line:"M4 12l5 5L20 6"},plus:{16:"M7 2h2v1H7ZM7 3h2v1H7ZM7 4h2v1H7ZM7 5h2v1H7ZM7 6h2v1H7ZM2 7h12v1H2ZM2 8h12v1H2ZM7 9h2v1H7ZM7 10h2v1H7ZM7 11h2v1H7ZM7 12h2v1H7ZM7 13h2v1H7Z",24:"M11 4h2v1H11ZM11 5h2v1H11ZM11 6h2v1H11ZM11 7h2v1H11ZM11 8h2v1H11ZM11 9h2v1H11ZM11 10h2v1H11ZM4 11h16v1H4ZM4 12h16v1H4ZM11 13h2v1H11ZM11 14h2v1H11ZM11 15h2v1H11ZM11 16h2v1H11ZM11 17h2v1H11ZM11 18h2v1H11ZM11 19h2v1H11Z",name:"追加",line:"M12 4V20M4 12H20"},minus:{16:"M2 7h12v1H2ZM2 8h12v1H2Z",24:"M4 11h16v1H4ZM4 12h16v1H4Z",name:"減らす",line:"M4 12H20"},cross:{16:"M2 2h2v1H2ZM12 2h2v1H12ZM2 3h3v1H2ZM11 3h3v1H11ZM3 4h3v1H3ZM10 4h3v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM6 8h4v1H6ZM5 9h6v1H5ZM4 10h3v1H4ZM9 10h3v1H9ZM3 11h3v1H3ZM10 11h3v1H10ZM2 12h3v1H2ZM11 12h3v1H11ZM2 13h2v1H2ZM12 13h2v1H12Z",24:"M4 4h2v1H4ZM18 4h2v1H18ZM4 5h3v1H4ZM17 5h3v1H17ZM5 6h3v1H5ZM16 6h3v1H16ZM6 7h3v1H6ZM15 7h3v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM10 12h4v1H10ZM9 13h6v1H9ZM8 14h3v1H8ZM13 14h3v1H13ZM7 15h3v1H7ZM14 15h3v1H14ZM6 16h3v1H6ZM15 16h3v1H15ZM5 17h3v1H5ZM16 17h3v1H16ZM4 18h3v1H4ZM17 18h3v1H17ZM4 19h2v1H4ZM18 19h2v1H18Z",name:"閉じる",line:"M5 5L19 19M5 19L19 5"},back:{16:"M10 2h2v1H10ZM9 3h3v1H9ZM8 4h3v1H8ZM6 5h4v1H6ZM5 6h4v1H5ZM4 7h3v1H4ZM4 8h3v1H4ZM5 9h3v1H5ZM6 10h4v1H6ZM7 11h4v1H7ZM9 12h3v1H9ZM10 13h2v1H10Z",24:"M16 4h2v1H16ZM15 5h3v1H15ZM13 6h4v1H13ZM12 7h4v1H12ZM11 8h3v1H11ZM9 9h4v1H9ZM8 10h4v1H8ZM7 11h3v1H7ZM7 12h3v1H7ZM8 13h4v1H8ZM9 14h4v1H9ZM11 15h3v1H11ZM12 16h4v1H12ZM13 17h4v1H13ZM15 18h3v1H15ZM16 19h2v1H16Z",name:"戻る",line:"M15 5l-7 7 7 7"},next:{16:"M4 2h2v1H4ZM4 3h3v1H4ZM5 4h3v1H5ZM6 5h4v1H6ZM7 6h4v1H7ZM9 7h3v1H9ZM9 8h3v1H9ZM8 9h3v1H8ZM6 10h4v1H6ZM5 11h4v1H5ZM4 12h3v1H4ZM4 13h2v1H4Z",24:"M6 4h2v1H6ZM6 5h3v1H6ZM7 6h4v1H7ZM8 7h4v1H8ZM10 8h3v1H10ZM11 9h4v1H11ZM12 10h4v1H12ZM14 11h3v1H14ZM14 12h3v1H14ZM12 13h4v1H12ZM11 14h4v1H11ZM10 15h3v1H10ZM8 16h4v1H8ZM7 17h4v1H7ZM6 18h3v1H6ZM6 19h2v1H6Z",name:"進む",line:"M9 5l7 7-7 7"},stack:{16:"M7 2h2v1H7ZM6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM3 6h3v1H3ZM10 6h3v1H10ZM2 7h3v1H2ZM11 7h3v1H11ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h3v1H3ZM10 9h3v1H10ZM4 10h3v1H4ZM9 10h3v1H9ZM2 11h2v1H2ZM5 11h6v1H5ZM12 11h2v1H12ZM2 12h12v1H2ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 4h2v1H11ZM10 5h4v1H10ZM9 6h6v1H9ZM8 7h3v1H8ZM13 7h3v1H13ZM7 8h3v1H7ZM14 8h3v1H14ZM6 9h3v1H6ZM15 9h3v1H15ZM5 10h3v1H5ZM16 10h3v1H16ZM4 11h3v1H4ZM17 11h3v1H17ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h3v1H5ZM16 13h3v1H16ZM6 14h3v1H6ZM15 14h3v1H15ZM4 15h2v1H4ZM7 15h3v1H7ZM14 15h3v1H14ZM18 15h2v1H18ZM4 16h3v1H4ZM8 16h3v1H8ZM13 16h3v1H13ZM17 16h3v1H17ZM5 17h3v1H5ZM9 17h6v1H9ZM16 17h3v1H16ZM6 18h3v1H6ZM10 18h4v1H10ZM15 18h3v1H15ZM7 19h3v1H7ZM11 19h2v1H11ZM14 19h3v1H14ZM8 20h3v1H8ZM13 20h3v1H13ZM9 21h6v1H9ZM10 22h4v1H10ZM11 23h2v1H11Z",name:"重ねる",line:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"},clock:{16:"M5 1h6v1H5ZM4 2h8v1H4ZM3 3h3v1H3ZM10 3h3v1H10ZM2 4h3v1H2ZM7 4h2v1H7ZM11 4h3v1H11ZM1 5h3v1H1ZM7 5h2v1H7ZM12 5h3v1H12ZM1 6h2v1H1ZM7 6h2v1H7ZM13 6h2v1H13ZM1 7h2v1H1ZM7 7h2v1H7ZM13 7h2v1H13ZM1 8h2v1H1ZM7 8h4v1H7ZM13 8h2v1H13ZM1 9h2v1H1ZM8 9h3v1H8ZM13 9h2v1H13ZM1 10h3v1H1ZM12 10h3v1H12ZM2 11h3v1H2ZM11 11h3v1H11ZM3 12h3v1H3ZM10 12h3v1H10ZM4 13h8v1H4ZM5 14h6v1H5Z",24:"M7 1h10v1H7ZM6 2h12v1H6ZM5 3h3v1H5ZM16 3h3v1H16ZM4 4h3v1H4ZM17 4h3v1H17ZM3 5h3v1H3ZM11 5h2v1H11ZM18 5h3v1H18ZM2 6h3v1H2ZM11 6h2v1H11ZM19 6h3v1H19ZM1 7h3v1H1ZM11 7h2v1H11ZM20 7h3v1H20ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h4v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM12 13h4v1H12ZM21 13h2v1H21ZM1 14h2v1H1ZM14 14h2v1H14ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h3v1H1ZM20 16h3v1H20ZM2 17h3v1H2ZM19 17h3v1H19ZM3 18h3v1H3ZM18 18h3v1H18ZM4 19h3v1H4ZM17 19h3v1H17ZM5 20h3v1H5ZM16 20h3v1H16ZM6 21h12v1H6ZM7 22h10v1H7Z",name:"時間",line:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"}};var Ia="postchi.letters.self.tryon.v1",yl=r=>typeof r=="string"&&/^AC-(1[0-9]|2[0-8])$/.test(r);function bl(r){try{let e=JSON.parse(r),t=e.filter(Boolean);if(e.length===3&&e.every(n=>n===null||yl(n))&&new Set(t).size===t.length)return e}catch{}return[null,null,null]}function b1(r,e){if(!yl(e))return;let t=r.slice(),n=r.includes(e),i=r.indexOf(n?e:null);if(!(i<0))return t[i]=n?null:e,t}var mn=bl(null),Xi=!1,Gs=!1,qs=!0,_l=()=>{},Ws=()=>{},Bs,Vn,fi,wl=0,Os,zs=new Map;function _1(){for(let r of zs.values())r.hidden=!0,r.parentElement?.classList.remove("wearing")}function Vs(){fi?.pause(),_1(),Os=null}async function Ml(r,e){if(Xi||!r)return!1;Xi=!0,Gs=!1,Ws();try{let t;if(r.some(Boolean)&&(Vn||!e||!r.every(n=>!n||mn.includes(n)))){if(!Vn)throw Error("WebGL2 unavailable");fi||(fi=(await Promise.resolve().then(()=>(xl(),vl))).studio(Vn)),t=await fi.load(r)}if(Vs(),t||fi?.clear(),Bs=t,mn=r,wl++,e)try{r.some(Boolean)?localStorage.setItem(Ia,JSON.stringify(r)):localStorage.removeItem(Ia),qs=!0}catch{qs=!1}return _l(),!0}catch(t){return Gs=!0,console.warn("試着データを読み込めません",t),!1}finally{Xi=!1,Ws()}}var Qt={init(r){_l=r;try{mn=bl(localStorage.getItem(Ia))}catch{qs=!1}document.addEventListener("visibilitychange",()=>{document.hidden&&fi?.pause()})},bind(r){Vn=r,mn.some(Boolean)&&Ml(mn,!1)},lost(){Vn=Bs=void 0,Vs(),Gs=!0,Ws()},get revision(){return wl},draw(r,e,t,n,i){if(!Bs||!n||!Vn){Os&&Vs();return}r!==Os&&(Vs(),Os=r);let s=zs.get(r);s||(s=document.createElement("canvas"),s.setAttribute("aria-hidden","true"),s.className="self-charms",s.style.pointerEvents="none",s.style.mixBlendMode="normal",s.style.position="absolute",s.style.filter="drop-shadow(2px 4px 3px #20396221)",r.closest(".turn")&&(s.style.inset="0"),r.after(s),zs.set(r,s));try{fi.project(Bs,s,e,t,i),(s.hidden||!r.parentElement.classList.contains("wearing"))&&(s.hidden=!1,r.parentElement.classList.add("wearing"),s.dataset.slots=mn.map(o=>o||"-").join(","))}catch(o){console.warn("試着の表示を停止しました",o),Qt.lost()}},sync(r){let e=zs.get(r);e&&!e.hidden&&(e.style.transform=r.style.transform+" translate("+e.dataset.shift+"%,"+e.dataset.dy+"%)",e.style.opacity=r.style.opacity)},panel(r,e){let t=c=>r.querySelector(c),n=t(".fit-toggle"),i=t(".more .disclaimer"),s=i.textContent,o=t(".more .fit-actions"),a=null;function h(){let c=mn.filter(Boolean).length;for(let u of r.querySelectorAll("[data-sku]")){let p=mn.includes(u.dataset.sku);u.querySelector(".offer-state").textContent=p?"試着中":"試着",u.setAttribute("aria-label",u.dataset.label+"、"+(p?"試着中":"試着用")+"、詳細"),u.toggleAttribute("data-fitted",p)}let l=!!a,f=l&&mn.includes(a);if(o.classList.toggle("trying",l),n.hidden=!l,!l){i.textContent=s;return}let d=!f&&c===3;n.disabled=Xi||d||!Vn&&!f,n.textContent=Xi?"準備中…":f?"外す":d?"3つまで":"試着する",i.textContent=Xi?"試着を準備しています":Vn?Gs?"表示できませんでした。もう一度お試しください。":d?"試着中のチャームを1つ外してください。":qs?"試着用　·　このブラウザに保存　·　"+c+" / 3":"試着用　·　保存できないため今回のみ":"試着にはWebGL 2が必要です",t(".more .spec .state").textContent=f?"試着中":"試着用"}return n.onclick=async c=>{let l=a;if(!l||n.disabled)return;await Ml(b1(mn,l),!0)&&l===a&&t("dialog").open&&(c.isTrusted&&Ve.menu(),e())},Ws=h,c=>{a=c?.type==="charm"?"AC-"+c.no:null,a||(t(".more .spec .state").textContent="未所持"),h()}}};var Sl=`body.product .viewer .color-key{position:absolute;right:3%;bottom:4%;width:44px;height:44px;color:var(--mute,#516079);z-index:3;touch-action:manipulation;border-radius:50%}
body.product .viewer .color-key svg{width:23px;height:23px;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}
body.product .viewer .color-key[aria-expanded=true]{background:#e9ecf1;box-shadow:inset 2px 3px 6px #57667a35,inset -2px -2px 4px white;color:#195b7b}
body.product .viewer:has(.color-key:not([hidden])) .inspect{bottom:calc(4% + 45px)}
body.product .viewer .color-key[hidden],body.product .viewer.in-hand .color-key{display:none}
body.product .viewer:is([data-shell=dusk],[data-shell=stars]) .playing:not(.guest) .cap-key span{color:#fff;text-shadow:0 1px 2px #172551}
/* A due plan lights the plate only. Keep the lens reflections and cast
   shadow intact, and reserve the antenna pulse for incoming letters. */
body.product[data-signal=plan] .stage .transmitter{display:none}

/* Clear the right-hand product and the short hardware when a charm is on. */
body.product .viewer:has(>.stage.wearing:not(.open))>:is(.inspect,.color-key){left:3%;right:auto;border-radius:50%}
`;var El=`.fit-actions.trying{display:flex;gap:12px;padding:15px 6px}
.more .fit-actions.trying .return{margin:0;flex:.95;font-size:14px}
.more .fit-toggle{color:#12648a}
.more .fit-toggle:not(:disabled):before,.extras [data-fitted] .offer-state:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#fa568d;box-shadow:0 0 5px #fa568d77,inset 0 1px 2px #fff9;margin-right:6px}
.extras [data-fitted] .offer-state{color:#12648a}
.extras [data-fitted] .offer-state:before{margin-right:3px}
.more:has(.trying) .spec b:last-child,.extras [data-sku] .offer b{display:none}
.extras [data-sku] .offer{justify-content:center;gap:6px}
@media(max-width:360px){.more .fit-actions.trying .key{font-size:13px}}
`;var Tl=`*{box-sizing:border-box} .pack{--eo:#e44081;--slate:#334660;position:relative;display:block;isolation:isolate;container-type:inline-size;aspect-ratio:168/242;width:100%;text-align:left;font-family:var(--seed);color:#203753}
.frame{position:absolute;inset:0;display:block;border-radius:7.74cqw 7.74cqw 4.17cqw 4.17cqw;background:white;overflow:hidden;box-shadow:inset .24cqw .43cqw .3cqw #fff,inset -.4cqw -.5cqw .5cqw #586b8536}
.frame:after{content:"";position:absolute;inset:0;pointer-events:none;background:url(art/rag.svg) 0 0/93cqw 93cqw;mix-blend-mode:multiply;opacity:.095}
.in{position:absolute;inset:0 0 23.14%;isolation:isolate}
.logoP{display:block;position:absolute;top:10.55cqw;left:6.54cqw;width:40.8cqw;height:10.38cqw;background:url(shop/postchi-c.webp) center/contain no-repeat;z-index:3}
.idx{position:absolute;display:flex;align-items:baseline;gap:2cqw;top:10.35cqw;right:7cqw;color:#405471;font-weight:700;font-size:5.95cqw;line-height:1;letter-spacing:.022em;z-index:3}
.idx b{font-size:10.85cqw;letter-spacing:.01em}
.in:after{content:'';position:absolute;left:0;bottom:0;right:0;height:1.8cqw;background:linear-gradient(90deg,#adbace 75%,var(--eo) 75%)}
.pack .item{height:76cqw;width:71cqw;position:absolute;top:28.8cqw;left:14.5cqw;object-fit:contain;display:block;filter:saturate(1.09) drop-shadow(.3cqw .66cqw .75cqw #222a4465) drop-shadow(2.35cqw 3.8cqw 2.1cqw #172c533f) drop-shadow(4cqw 7cqw 4.4cqw #35407520)}
.pack .inkP{position:absolute;bottom:0;left:0;right:0;height:23.14%;display:flex;flex-direction:column;justify-content:center;gap:1.78cqw;padding:0 7.143cqw;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(145deg,#fff,#fcfcfd);line-height:1.3;color:#203753;text-shadow:0 .14cqw .2cqw #25375124}
.inkP b{letter-spacing:.035em;font-size:7.44cqw;line-height:1.35}
.inkP span{letter-spacing:.085em;font-size:5.952cqw;color:#546579;line-height:1.3}
.inkP:after{content:"";position:absolute;right:7.143cqw;bottom:8.19cqw;width:14.881cqw;height:5.952cqw;opacity:.76;background:repeating-linear-gradient(90deg,#364a64 0 .595cqw,transparent .595cqw 1.155cqw,#364a64 1.155cqw 1.43cqw,transparent 1.43cqw 2.03cqw,#364a64 2.03cqw 2.95cqw,transparent 2.95cqw 3.57cqw,#364a64 3.57cqw 3.84cqw,transparent 3.84cqw 4.6cqw)}
.pack .film,.pack .window,.pack .peg,.pack .screw,.pack .trace{display:none}
.pack.mini .inkP b{font-size:10.25cqw;letter-spacing:.025em;white-space:nowrap}
.pack.mini .inkP span{font-size:8.39cqw}
.pack.mini .idx{font-size:6.6cqw}
.pack.mini .idx b{font-size:11.4cqw}
.pack.mini .inkP:after{height:7.3cqw;bottom:6.5cqw;width:17cqw}
.pack.mini .inkP{gap:1.25cqw}
.pack.mini .logoP{width:43cqw;height:11cqw}
.flexbox .frame{overflow:visible;background:none;box-shadow:none;border-radius:0}
.flexbox .frame:after,.flexbox .in:after{display:none}
.flexbox .in{inset:0;isolation:auto}
.flexbox .film{display:block;position:absolute;inset:25cqw 2cqw 0;z-index:4;background:url(shop/ac-foldcube.webp) center/100% 100%;opacity:.9;pointer-events:none}
.flexbox.loops .film{background-image:url(shop/ac-foldloop.webp)}
.flexbox .item{top:36cqw;height:75cqw;left:14.5cqw;z-index:3;filter:saturate(1.14) drop-shadow(.1cqw .54cqw .57cqw #2834478f) drop-shadow(1.4cqw 1.7cqw 1.24cqw #1223403f) drop-shadow(3cqw 4.4cqw 2.2cqw #192a4438)}
.flexbox .inkP{z-index:3;inset:auto 6cqw 5.65cqw;height:30.7cqw;padding:0 5cqw;border-radius:1.6cqw;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(141deg,#fff 10%,#fafbfd);box-shadow:0 .4cqw .23cqw #48526950,0 .68cqw 1.12cqw #4555701a}
.flexbox .inkP:before{content:'';position:absolute;top:0;left:0;right:0;border-radius:1.5cqw 1.5cqw 0 0;height:1.4cqw;background:linear-gradient(90deg,#9eb0c5 75%,#df5187 75%)}
.flexbox .inkP:after{right:4.85cqw}
.flexbox .inkP b{font-size:7.44cqw;letter-spacing:.027em}
.flexbox.mini .inkP b{font-size:10.25cqw}
.flexbox.mini .inkP span{font-size:8.39cqw}
.flexbox.mini .inkP:after{bottom:5.45cqw}
.flexbox .window{display:block;position:absolute;inset:26.4cqw 1.45cqw .1cqw;background:linear-gradient(113deg,#fff8 2%,#adb6ca38 7%,#fff5 12%,#eaecf248 27%,#fdfdff54 54%,#bdc9d933 74%,#fcfdffaa 97%),linear-gradient(72deg,#cbd3df53,#eff3fa76);box-shadow:inset -.35cqw -.21cqw .45cqw #7d829953,inset .31cqw .45cqw .55cqw #fff,0 .17cqw .19cqw #49558088;border-radius:.2cqw .4cqw .68cqw 1.4cqw;clip-path:polygon(.14% 0,99.8% 0,99.5% 23%,100% 36%,99.44% 72%,99.93% 99.65%,79% 99.55%,67% 99.9%,52% 99.58%,24% 100%,2% 99.52%,.1% 99.65%,.34% 81%,0 52%,.42% 33%)}
.flexbox .window:before{content:'';position:absolute;inset:0;border:1.63cqw solid #fafbff59;border-top:0;box-shadow:inset .33cqw 0 .2cqw #919fb14f,inset -.39cqw -.54cqw .43cqw #65728156,inset 0 -.73cqw .48cqw #ffffffe3;outline:.26cqw solid #aab2c284;outline-offset:-.37cqw}
.flexbox .window:after{content:'';position:absolute;inset:auto 0 0;height:1.8cqw;background:repeating-linear-gradient(90deg,#ffffffc0 0 .25cqw,#94abc478 .31cqw .55cqw,#f9fafc4a .68cqw .9cqw)}
.flexbox .trace{display:block;position:absolute;inset:0 0 auto 0;height:31.24cqw;z-index:5;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(172deg,#fff,#f7f9fc 65%,#e7ebf1);border-radius:.68cqw .8cqw .26cqw .18cqw;box-shadow:inset 0 .52cqw .3cqw #fff9,inset 0 -.54cqw .18cqw #8b7c7438,inset -.16cqw 0 .28cqw #5b5c6823,0 .43cqw .17cqw #5b4a49b5,.05cqw 1.1cqw .65cqw #262b3c45,.6cqw 2.5cqw 1.4cqw #29365a1b;mask:radial-gradient(circle at 50% 5.23cqw,transparent 2.36cqw,#000 2.53cqw)}
.flexbox .trace:before{content:'';position:absolute;inset:.3cqw 0 auto;height:.55cqw;background:linear-gradient(180deg,#0002,#fff9)}
.flexbox .trace:after{content:'';position:absolute;inset:0;background:url(art/rag.svg) center/75cqw;mix-blend-mode:multiply;opacity:.2}
.flexbox .paper-hole{position:absolute;left:47.49cqw;top:2.72cqw;width:5.02cqw;height:5.02cqw;border-radius:50%;box-shadow:inset .25cqw .63cqw .44cqw #453e3885,0 .32cqw .2cqw #ffffffbc;z-index:6}
.flexbox .logoP{left:8cqw;top:9.5cqw;width:43cqw;height:10.98cqw;z-index:7}
.flexbox .idx{top:9.6cqw;right:7.8cqw;z-index:7}
.flexbox .staple{position:absolute;z-index:7;top:25.15cqw;left:8cqw;display:block;height:.86cqw;width:12.25cqw;background:linear-gradient(#505556 0%,#f4f5fc 24%,#fff 35%,#879299 56%,#343945 83%);border-radius:1cqw;box-shadow:.08cqw .35cqw .17cqw #151a2a88,.24cqw .55cqw .5cqw #39354251;transform:rotate(.9deg)}
.flexbox .staple.right{left:auto;right:8cqw;transform:rotate(-1.3deg)}
.staple:before,.staple:after{content:'';position:absolute;top:-.05cqw;left:-.15cqw;width:.74cqw;height:1cqw;border-radius:100%;background:linear-gradient(90deg,#2c2729,#c9d4da 88%);box-shadow:0 .06cqw .21cqw #33242098}
.staple:after{right:-.13cqw;left:auto;transform:scaleX(-1)}
.flexbox .catch{position:absolute;left:47.68cqw;top:29.4cqw;height:16.6cqw;width:1.36cqw;background:linear-gradient(90deg,#b1c3d8,#fff 28%,#b5bdc5 44%,#434a59 81%,#cedde2);z-index:2;box-shadow:.3cqw .69cqw .49cqw #2c396250;transform:rotate(-3deg);transform-origin:top}
.flexbox .catch:after{content:'';position:absolute;left:-1.84cqw;bottom:-2.23cqw;width:5cqw;height:6.4cqw;border-radius:50%;background:linear-gradient(65deg,#505463,#e4eff9 32%,#30384c 56%,#fff 74%,#475970 96%);mask:radial-gradient(ellipse at center,transparent 38%,#000 42%)}
.flexbox .catch.l1,.flexbox .catch.l7,.flexbox .catch.l8{left:52cqw;transform:rotate(-7deg);height:14.2cqw}
.flexbox .catch.l2{left:44cqw;transform:rotate(.8deg);height:18.5cqw}
.flexbox .catch.l3,.flexbox .catch.l4,.flexbox .catch.l5{left:49cqw;height:16.5cqw}
.pg .trace{background-color:var(--hue,#ffbece);background-image:url(frost-grain.svg),linear-gradient(135deg,#fff3,#fffbef06 54%,#5544460a);background-size:94px,cover}
.pg .idx{color:#283d58}
.pg.n0,.pg.n8{--hue:#ffacc5}
.pg.n1,.pg.n6{--hue:#90e4d9}
.pg.n2,.pg.n7{--hue:#ffda7a}
.pg.n3{--hue:#a9d7ff}
.pg.n4{--hue:#ffb59e}
.pg.n5{--hue:#cfc6eb}
.pe .catch,.pe .staple,.pe .paper-hole{display:none}
.pe .window{inset:.18cqw .12cqw .12cqw;border-radius:5.14cqw;clip-path:none;background:linear-gradient(105deg,#a7b4c8 0,#ecf3fb 2%,#aab8c8 4%,#fafcfe 5%,#d2dbe6 14%,#e6edf4 26%,#d4ddeb 46%,#f8fbff 69%,#dddfea 79%,#f1f5fa 95%,#9aabba 97%,#dde2e9);box-shadow:inset .32cqw .44cqw .43cqw #fff,inset -.22cqw -.28cqw .38cqw #718298,0 .31cqw .25cqw #68788875}
.pe .window:before{border-radius:5cqw;inset:.22cqw;border-width:4.6cqw;border-style:solid;box-shadow:inset 0 0 0 .32cqw #bac8d9,0 0 .26cqw #8792a6, inset 0 .83cqw .58cqw #fff;outline:none;border-image:repeating-linear-gradient(64deg,#79879a82 0 .13cqw,#fdfdff91 .32cqw .6cqw) 9% round}
.pe .window:after{inset:22.3cqw 4.3cqw 4.25cqw;height:auto;background:url(shop/ac-foil.webp) center bottom/100% 119%;border-radius:.75cqw;opacity:.47;box-shadow:inset .25cqw .4cqw .3cqw #606c8088}
.pe .trace{inset:.4cqw 4.4cqw auto 4.4cqw;mask:none;border-radius:.77cqw;height:22.6cqw;background:linear-gradient(113deg,#b5becb 1%,#fff 14%,#e0e8f4 22%,#fafcfd 69%,#c4ccdb 94%,#e0e9f3 97%);box-shadow:inset .22cqw .28cqw .31cqw #fff,inset -.3cqw .2cqw .48cqw #a9b4c6,0 .69cqw .69cqw #44536c52}
.pe .trace:after{inset:auto -1cqw 1.2cqw;height:7.7cqw;mix-blend-mode:normal;opacity:.87;background:linear-gradient(180deg,#52667ca3,#f2f5fe .6cqw,#a9b5c6 1.25cqw,#fafcff 1.6cqw,#858ea3 2cqw,#fff 2.57cqw,#8c9fb9 3.35cqw,#acb9cd 3.7cqw,#fff 4.1cqw,#b4bfce 5.11cqw,#fff 5.42cqw,#71829a 6.16cqw,#fff 6.61cqw,#afb9c9 7.5cqw);box-shadow:0 .54cqw .57cqw #44557399}
.pe .trace:before{height:1.6cqw;inset:8.2cqw -.4cqw auto;box-shadow:0 .38cqw .41cqw #2c415956;background:linear-gradient(180deg,#fff,#cdd9e6 68%,#acb9c5 100%)}
.pe .logoP{top:29.2cqw;left:13.1cqw;width:36cqw;height:9.1cqw;z-index:3}
.pe .idx{top:29.15cqw;right:13.1cqw;font-size:5.4cqw;z-index:3}
.pe .idx b{font-size:9.2cqw}
.pe .film{inset:21cqw 4.1cqw 4cqw;z-index:4;background-image:url(shop/ac-zipcube.webp);opacity:.93}
.pe.loops .film{background-image:url(shop/ac-ziploop.webp)}
.pe .insert{position:absolute;inset:24.8cqw 9.3cqw 7.9cqw;display:block;z-index:1;border-radius:1.45cqw;background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(152deg,#fff,#f5f8fb 46%,#eff4fa 88%,#f1f4f9);box-shadow:0 0 .6cqw #7580915c,-.08cqw .55cqw .26cqw #79869977,1.55cqw 1.31cqw 1.85cqw #475b773e}
.pe .item{top:34.9cqw;height:75cqw}
.pe .inkP{inset:104cqw 9.3cqw 7.9cqw;height:auto;border-radius:0 0 1.38cqw 1.38cqw;box-shadow:none;z-index:5;padding:0 4cqw;background:linear-gradient(125deg,#fff9,#fffc 47%,#fff7)}
.pe .inkP:after{right:3.75cqw}
.pe.mini .inkP b{letter-spacing:.012em}
.pe .zipseal{z-index:6;position:absolute;inset:0 1cqw auto;height:5.1cqw;display:block;border-radius:10cqw 10cqw 0 0;background:linear-gradient(168deg,#ffffff91 4%,#ffffff00 97%)}

.flexbox .inkP{z-index:5}
.flexbox .trace:after{opacity:.075}
.flexbox .film{opacity:.79;mask:radial-gradient(ellipse 33% 32% at 50% 34%,#0001 0%,#0004 76%,#000 134%)}
:is(.pf,.pg) .window{background-color:#f9fbff91}
:is(.pf,.pg) .inkP{box-shadow:0 .2cqw .23cqw #30394d64,0 .48cqw .55cqw #3f4a6148}
.pe .logoP,.pe .idx{z-index:6}
.pe .film{opacity:.82;mask:radial-gradient(ellipse 42% 39% at 50% 36%,#0002 0%,#0003 56%,#000 117%)}
.pe .inkP{background:linear-gradient(100deg,#fffc,#fffd,#fffa)}
.pg.n0,.pg.n8{--hue:#ffc9d4}
.pg.n1,.pg.n6{--hue:#afece1}
.pg.n2,.pg.n7{--hue:#ffe18e}
.pg.n3{--hue:#b7ddff}
.pg.n4{--hue:#ffcdaf}
.pg.n5{--hue:#d4ccef}

.pe.pack.mini .logoP{width:37cqw;height:9.5cqw}.pe.pack.mini .idx{font-size:5.6cqw;gap:1.5cqw}.pe.pack.mini .idx b{font-size:9.8cqw}
`;var Al=`.bar{padding-bottom:11px}
.bar #panelTitle{font-size:17px}
dialog:not(:has(#list[inert])) .bar:after{content:'';position:absolute;top:calc(25px + env(safe-area-inset-top));left:15px;width:78px;height:22px;background:url(shop/postchi-c.webp) center/contain no-repeat;pointer-events:none}
.station{margin-inline:-1px}
.station button{gap:5px;white-space:nowrap;min-width:0}
.station svg{width:18px;height:18px}
.station button[aria-pressed=true] svg{stroke-width:1.9}
.wallet{margin:1px 5px 17px}
dialog{--dot:#0879ac;--label:#236386}
.types{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-radius:0;background:none;box-shadow:none;padding:0;min-height:45px}
.types .lens{display:none}
.types button{font-size:clamp(11.5px,3.23vw,14px);letter-spacing:.025em;position:relative;justify-content:center;gap:5px;min-height:44px;font-weight:700;white-space:nowrap;color:var(--quiet);text-shadow:0 .3px .45px #1120383d}
.types button+button:after{content:'';position:absolute;left:0;top:35%;height:30%;width:1px;background:#b1bac883}
.types button[aria-pressed=true]{color:var(--label)}
.types button[aria-pressed=true]:before{content:'';height:6px;width:6px;border-radius:50%;background:var(--dot);box-shadow:inset 1px 1px 1px #10406055,0 1px 0 white}
.types button:active{transform:translateY(1px)}
dialog:not([data-section=device]) .device-grid{position:absolute;inset-inline:15px;top:140px;max-height:0;overflow:hidden;visibility:hidden}
dialog[data-section=room] .wallet{display:none}
.room-slot{margin:22px 0;padding:54px 8px;text-align:center}
.room-slot svg{margin:0 auto 16px;width:42px;height:42px;color:#397360}
.room-slot p{margin-top:8px;font-size:13px;color:var(--quiet)}
#list{container-type:inline-size}
#list .extras{margin-inline:-12px;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px 8px;grid-auto-rows:calc((100cqw - 28px)*.48016 + 45.4px)}
.extras .pedestal{padding:7px 6px 0;display:flex;flex-direction:column;justify-content:space-between;gap:0;border-radius:16px}
.extras .sleeve{width:100%}
.extras .offer{width:100%;margin:0;gap:2px;padding-inline:1.5px;font-size:11px;min-height:38px}
.extras .offer b{font-size:12px}
.extras .offer svg:first-child{width:13px;height:14px}
.extras .offer svg:last-child{width:9px;height:12px;margin-left:1px}
.extras .hero{grid-column:span 2;grid-row:span 2;padding:20px 9px 0;border-radius:23px}
.extras .hero .offer{font-size:12px;gap:5px;min-height:38px;padding-inline:5px 7px}
.extras .hero .offer b{font-size:13px}
.extras .hero .offer svg:first-child{width:16px;height:16px}
.extras .hero .offer svg:last-child{width:11px;height:14px}
.hero .inkP b{font-size:6.68cqw}
.hero .inkP span{font-size:5cqw}
.pack .in img.item{bottom:auto;right:auto}
.more .stand{display:grid;gap:22px}
.view-pack{display:flex;align-items:center;justify-content:space-between;padding-inline:3%;gap:5px}
.large-pack{width:min(70%,max(145px,62dvh - 125px));transform-origin:top left}
.more .cap{flex:0 0 44px}
.more .spec{justify-content:flex-start}
.more .state{color:var(--quiet);font-size:13px}
.more .spec b:last-child{margin-left:auto;font-size:17px}
.more .return{width:calc(100% - 12px);margin:15px auto}
@media(max-width:365px){
 .station button{gap:3px;font-size:11px}
 .station svg{width:15px;height:15px}
 .extras .offer{font-size:10px;gap:1px;padding:0}
 .extras .offer svg:first-child{width:11px}
 .extras .offer svg:last-child{width:7px;margin-left:0}
 .extras .offer b{font-size:11px}
 .view-pack{padding-inline:1%}
 .pack.mini .inkP b{font-size:10.7cqw}
 .pack.mini .inkP span{font-size:9.2cqw}
}
@media(prefers-reduced-motion:reduce){.shuttle,#list,.extras .pedestal{transition:none!important}}
.shuttle{position:absolute;top:4px;left:4px;width:calc((100% - 8px)/3);height:calc(100% - 8px);border-radius:50px}
nav .shuttle{
 pointer-events:none;
 background:url(frost-grain.svg) 0 0/92px 92px repeat,linear-gradient(1.5deg,rgb(var(--flash)/.16),transparent 36%,transparent 82%,rgb(var(--flash)/.13)),
  linear-gradient(0deg,rgb(var(--pool)/.32),transparent 15%,transparent 85%,rgb(var(--pool)/.26)),rgb(var(--dye));
 box-shadow:inset 0 .8px 1px #efffffeb,inset 1px 0 1px #ffffff89,inset 0 -1.1px .9px rgb(var(--rim-dye)/.88),
    inset 0 -2.4px 1px rgb(var(--flash)/.44),inset 0 0 4px 1.4px rgb(var(--pool)/.9),
    0 0 0 .55px rgb(var(--rim-dye)/.46),0 1px 1px rgb(var(--rim-dye)/.45),1px 2px 3px #222c492b,
    2px 4px 7px -2px rgb(var(--pool)/.39),3px 7px 12px -6px rgb(var(--pool)/.36);
 transition:transform .3s cubic-bezier(.2,.78,.24,1.045),width .3s cubic-bezier(.2,.78,.24,1.045),translate .16s ease-out;
}
nav .shuttle:after{
 content:'';position:absolute;inset:1px 4px auto;height:21%;pointer-events:none;
 border-radius:40px 40px 60% 50%;background:linear-gradient(173deg,#ffffff70,transparent 40%);
 mask-image:linear-gradient(90deg,transparent 1%,black 14%,transparent 90%);
}
nav:has(button:active) .shuttle{translate:0 1px;filter:brightness(.96)}
/* Keep the store switch usable after browsing the entire shelf. */
#list{scroll-padding-top:102px}
.switchboard{position:sticky;top:6px;z-index:4;isolation:isolate}
.switchboard:before{content:'';position:absolute;inset:-7px -15px 0;z-index:-1;background:var(--base);background:url(frost-grain.svg) 0 0/92px 92px repeat,var(--base)}
[data-section=device] .types{margin-block:-2px -5px;min-height:44px}
[data-section=device] .wallet{margin:0 5px 10px}

[data-section=device] .switchboard{top:0}
[data-section=device] .switchboard:before{bottom:4px}
@media(max-width:370px){
 .switchboard:before{inset-inline:-9px}
 #list .extras{margin-inline:-6px;grid-auto-rows:calc((100cqw - 40px)*.48016 + 45.4px)}
 .pack.mini.n7 .inkP b{font-size:10cqw;letter-spacing:0}
 .pack.mini.n7 .inkP{padding-inline:4cqw}
}
/* Same printed rail as the device categories, with two accessory tabs. */
[data-section=accessory] .switchboard{top:0}
[data-section=accessory] .departments{display:flow-root}
.accessory-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));min-height:45px}
.accessory-tabs button{
 position:relative;justify-content:center;min-height:44px;gap:6px;white-space:nowrap;
 font-size:clamp(12px,3.23vw,14px);font-weight:700;letter-spacing:.035em;color:var(--quiet);
 text-shadow:0 .3px .45px #1120383d;
}
.accessory-tabs button+button:after{content:'';position:absolute;left:0;top:35%;height:30%;width:1px;background:#b1bac883}
.accessory-tabs .pic{width:17px;height:17px}
.accessory-tabs [aria-selected=true]{color:#963059;--signal:#c83b77}
.accessory-tabs [aria-selected=true]:last-child{color:#236386;--signal:#0879ac}
.accessory-tabs [aria-selected=true]:before{
 content:'';width:6px;height:6px;border-radius:50%;background:var(--signal);
 box-shadow:inset 1px 1px 1px #10406055,0 1px 0 white;
}
.accessory-tabs button:active{transform:translateY(1px)}
.accessory-tabs button:focus-visible{outline-offset:-4px;border-radius:12px}
.departments .feature-note{color:#775327;text-align:right;font-size:11px;letter-spacing:.03em;font-weight:700;margin:-7px 5px 14px}
.large-pack.highlighted .inkP:before,.extras .hero .inkP:before{background:linear-gradient(105deg,#ac7b3f,#f1d799 23%,#a17139 49%,#f6e5a9 84%,#bc9056)}
#list .extras .offer{line-height:1.6}
[data-section=accessory] .more .spec{gap:9px;font-size:13px}
[data-section=accessory] .more .spec span{letter-spacing:.02em}
[data-section=accessory] .more .spec b{white-space:nowrap}
dialog:not([data-section=device]) #list>:is(#reset,#askReset,.warning){display:none}
dialog[data-embedded=room]>:is(.bar,.surfaces){display:none}
dialog[data-embedded=room]{padding:0}
.room-host{width:100%;height:100%;min-height:0;position:relative}
@media(max-width:346px){
 .more .spec #ref{font-size:11px}
}
/* Match the optical print baseline of the smaller neighbour. */
.extras .hero .offer b{position:relative;bottom:.6px}
@media(max-width:365px){.extras .hero .offer b{bottom:1.2px}}

.room-slot a.key{display:flex;align-items:center;width:min(218px,90%);margin:20px auto 0;text-decoration:none}
`;var A1=[["10","Nebula Milk","Nebula 乳白",0,76,.414349,.091473],["11","Nebula Aqua","Nebula クリア",3,76,.414349,.091473],["12","Nebula Lilac","Nebula ライラック",5,76,.414349,.091473],["13","Floppy Disk","ミニフロッピーディスク",3,76,.278548,.092991],["14","UFO","UFO",1,84,.54954,.206639],["15","Letter","封筒",0,83,.255178,.205188],["16","Stamp","切手",5,76,.582588,.119892],["17","Crescent","三日月",3,76,.429843,.117772],["18","Mint Dice","サイコロ",1,76,.263637,.232179],["19","Gummy Bear","グミベア",2,76,.436892,.12701],["20","Headphones","ミニヘッドホン",5,76,.556666,.123805],["21","Planet","惑星",0,81,.5,.155233],["22","Pixel Bolt","ピクセル稲妻",2,78,.579231,.116711],["23","Voxel Toy","ボクセル端末",3,76,.459988,.159386],["24","Air Mail","ラバーストラップ",4,86,.191773,.414808],["25","Postchi","Postchi ロゴ",0,87,.187528,.339502],["26","inue","inue",3,76,.476348,.09911],["27","Nebula Tail","Nebulaのしっぽ",2,78,.477886,.10617],["28","Ice Blue Mini","ミニパッケージ",1,77,.543772,.079929]].map(([r,e,t,n,i,s,o])=>Object.freeze({id:Number(r)-1,no:r,en:e,ja:t,tone:n,size:i,x:s,y:o,type:"charm",chain:!1})),H1=[[3,"Ball Chain","ボールチェーン","chain"],[4,"Red Ring","レッドリング","connector"],[5,"Black Loop","ブラックループ","connector"]].map(([r,e,t,n="charm"])=>Object.freeze({id:r,en:e,ja:t,type:n,chain:n!=="charm",no:"0"+(r+1)})),Hl=[...A1,...H1];function Cl(r){let e=r?.rare===!0&&r.priceBand==="high"?Hl.find(t=>"AC-"+t.no===r.model):null;return["チャーム","チェーンと連結部品"].map((t,n)=>{let i=Hl.filter(o=>o.chain===!!n),s=i.includes(e)?e:null;return s&&i.unshift(...i.splice(i.indexOf(s),1)),{name:t,items:i,feature:s}})}var C1=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'],Gn=r=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+C1[r]+"</svg>";function Rl(r,e,t,n=!1){let{id:i,no:s,en:o,chain:a,tone:h,size:c,x:l,y:f}=r,d=a?"ac-p"+i+".webp":"ac-"+s+(n?"-detail":"-card")+".webp",u="",p="",g='class="catch l'+i+'"';if(!a){let x=50-c/2,m=70.8-c/2;u=` style="width:${c}cqw;height:${c}cqw;left:${x}cqw;top:${m}cqw"`,g=`class="catch" style="left:${x+c*l-.68}cqw;top:30cqw;transform:none;height:${m+c*f-31}cqw"`,p=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(o.length+.7))}cqw"`}return`<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${h??i} ${e?"mini":""} ${a?"pe loops":"pg"}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${s}</b></span>
   <span class="window"></span><img class="item"${u} draggable="false" alt="" src="${t(d)}">
  </span><span class="inkP"><b${p}>${o}</b><span>AC-${s}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${g}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`}function Il(r,{trigger:e,asset:t,close:n,spotlight:i,roomMount:s}){let o=F=>r.querySelector(F),a=o("dialog"),h=o("#list"),c=o("nav"),l=o(".grid"),f=o("#back"),d=document.createElement("style");d.textContent=Tl+`
`+Al+El,r.append(d),e.title="ストア",e.setAttribute("aria-label",e.title),o("#panelTitle").textContent="ストア",c.className="types",l.classList.add("device-grid"),c.insertAdjacentHTML("beforebegin",`<nav class="station" aria-label="売り場"><i class="shuttle"></i>
  ${["端末","アクセサリー","ルーム"].map((F,J)=>"<button>"+Gn(J)+F+"</button>").join("")}</nav>`),l.insertAdjacentHTML("afterend",`<div class="departments" hidden></div>
  <section class="room-slot slab" hidden aria-label="ルーム売り場">${Gn(2)}<h2>ルーム</h2><p>家具・壁・床を別画面で試せます。<br>本体の残高や持ち物は変わりません。</p><a class="key" href="/letters/room-study">ROOM試作を開く</a></section>`),o(".surfaces").insertAdjacentHTML("beforeend",`<section class="content more" aria-labelledby="item-title" hidden>
  <div class="stand"><div class="view-pack">
    <button class="cap prev" aria-label="前の商品">${Gn(4)}</button><div class="large-pack"></div>
    <button class="cap next" aria-label="次の商品">${Gn(3)}</button>
   </div>
   <div class="imprintArea ink" aria-live="polite"><div class="caption"><span class="kind"></span><h2 tabindex="-1" id="item-title"></h2></div>
    <div class="spec"><span id="ref"></span><b class="state">未所持</b><b>— pt</b></div></div>
  </div><small class="disclaimer" role="status">展示サンプルのため、購入できません。</small>
  <div class="fit-actions"><button class="key return">一覧に戻る</button><button class="key fit-toggle" hidden>試着する</button></div>
 </section>`);let u=document.createElement("div");u.className="switchboard",h.prepend(u),u.append(o(".station"),c);let p=Qt.panel(r,n),g=[...r.querySelectorAll(".station button")],x=o(".departments"),m=o(".more"),_=o(".large-pack"),v=matchMedia("(prefers-reduced-motion: reduce)"),w=0,A=0,M=-1,H,y,E,T=document.createElement("div");T.className="accessory-tabs",T.setAttribute("role","tablist"),T.setAttribute("aria-label","アクセサリーの種類"),T.hidden=!0,u.append(T);let b=Cl(i),R=[0,0,0],S=b.map(()=>0),C=0;function U(F){if(F!==C){S[C]=h.scrollTop,C=F;for(let[J,L]of[...T.children].entries())L.setAttribute("aria-selected",String(J===C)),L.tabIndex=J===C?0:-1,x.children[J].hidden=J!==C;h.scrollTop=S[C]}}T.addEventListener("keydown",F=>{if(F.altKey||F.metaKey||F.ctrlKey)return;let J=b.length-1,L={ArrowLeft:C===0?J:C-1,ArrowRight:C===J?0:C+1,Home:0,End:J}[F.key];Number.isInteger(L)&&(F.preventDefault(),F.stopPropagation(),U(L),T.children[C].focus({preventScroll:!0}))});function q(){for(let[F,{items:J,feature:L}]of b.entries()){let Y=document.createElement("button");Y.type="button",Y.id="accessory-tab-"+F,Y.setAttribute("role","tab"),Y.setAttribute("aria-controls","accessory-panel-"+F),Y.setAttribute("aria-selected",String(F===C)),Y.tabIndex=F===C?0:-1,Y.innerHTML=Gn(F?5:1)+(F?"チェーン":"チャーム"),F&&Y.setAttribute("aria-description","連結部品を含む"),Y.onclick=()=>U(F),T.append(Y);let re=document.createElement("section");re.id="accessory-panel-"+F,re.setAttribute("role","tabpanel"),re.setAttribute("aria-labelledby",Y.id),re.hidden=F!==C,re.innerHTML=(L?'<small class="feature-note ink">No. '+L.no+"　希少・高価格帯（仮）</small>":"")+'<div class="grid extras"></div>';let O=re.querySelector(".extras");for(let[ie,j]of J.entries()){let oe=j===L,ce=document.createElement("button");ce.className="pedestal"+(oe?" hero":""),ce.dataset.state="未所持",ce.dataset.kind=j.type;let $={charm:"チャーム",chain:"チェーン",connector:"連結部品"}[j.type];ce.setAttribute("aria-label",j.ja+"、"+$+"、AC-"+j.no+(oe?"、希少・高価格帯（仮）":"")+"、未所持、価格未定、詳細"),ce.innerHTML=Rl(j,!oe,t)+'<span class="offer ink">'+Gn(j.chain?5:1)+'<span class="offer-state">未所持</span><b>— pt</b>'+Gn(3)+"</span>",j.chain||(ce.dataset.sku="AC-"+j.no,ce.dataset.label=j.ja+"、チャーム、AC-"+j.no),ce.onclick=()=>P(ie,ce),O.append(ce)}x.append(re)}p(null)}function W(){if(!E)return;let{api:F,host:J}=E;E=null;try{F?.destroy()}finally{J.remove(),delete a.dataset.embedded}}function k(){if(!s)return;let F=document.createElement("div");F.className="room-host",a.append(F),a.dataset.embedded="room";let J=E={host:F};try{if(J.api=s(F,{entry:"store",onClose:()=>{E===J&&n()},onSection:L=>{E!==J||!["device","accessories"].includes(L)||(Z(L==="device"?0:1),g[A].focus({preventScroll:!0}))}}),typeof J.api?.destroy!="function")throw new TypeError("Expected ROOM destroy()");E!==J&&J.api.destroy()}catch(L){E===J&&(J.api=null,W()),console.error(L)}}function Z(F){F===A&&E||(W(),R[A]=h.scrollTop,A=F,a.dataset.section=["device","accessory","room"][F],g.forEach((J,L)=>J.setAttribute("aria-pressed",String(F===L))),o(".shuttle").style.transform="translateX("+100*F+"%)",c.hidden=F!==0,l.inert=F!==0,x.hidden=F!==1,o(".room-slot").hidden=F!==2,F===1&&!T.childElementCount&&q(),T.hidden=F!==1,h.scrollTop=R[F],F===2&&k())}function P(F,J){M=F;let L=b[C].items[F];if(J&&(w=h.scrollTop,H=J,h.inert=!0,m.hidden=!1,f.style.visibility="",m.scrollTop=0),_.classList.toggle("highlighted",L===b[C].feature),_.innerHTML=Rl(L,!1,t,!0),o("#item-title").textContent=L.ja,o("#ref").textContent="AC-"+L.no+"　"+{charm:"チャーム",chain:"チェーン",connector:"連結部品"}[L.type],o(".kind").innerHTML=Gn(L.chain?5:1),p(L),J&&o("#item-title").focus({preventScroll:!0}),y?.cancel(),!v.matches){let Y=H.querySelector(".pack").getBoundingClientRect(),re=_.getBoundingClientRect(),O=J?{transform:"translate("+(Y.left-re.left)+"px,"+(Y.top-re.top)+"px) scale("+Y.width/re.width+")"}:{opacity:.3,transform:"translateY(8px)"};y=_.animate([O,{opacity:1,transform:"none"}],{duration:J?460:210,easing:"cubic-bezier(.18,.74,.24,1)"})}}function z(F=!0){M<0||(y?.cancel(),m.hidden=!0,h.inert=!1,f.style.visibility="hidden",F&&(H.focus({preventScroll:!0}),h.scrollTop=w),M=-1,H=null,p(null))}g.forEach((F,J)=>F.onclick=()=>Z(J));function G(F){let J=b[C].items.length;P((M+F+J)%J)}return o(".prev").onclick=()=>G(-1),o(".next").onclick=()=>G(1),o(".return").onclick=()=>z(),a.addEventListener("keydown",F=>{F.key==="Escape"&&M>=0&&!F.isComposing&&(F.preventDefault(),F.stopPropagation(),z())},!0),Z(0),{back(){return M<0?!1:(z(),!0)},reset(){z(!1),Z(0),R.fill(0),S.fill(0),h.scrollTop=0}}}var qn={mail:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5.6 4.5h12.8q3.6 0 3.6 3.6v7.8q0 3.6 -3.6 3.6h-12.8q-3.6 0 -3.6 -3.6v-7.8q0 -3.6 3.6 -3.6ZM2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6"/>',home:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z"/>',date:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"/>',heart:'<g style="display:var(--pp-hollow,inline)"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g><g style="display:var(--pp-solid,none)"><path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g>',like:'<path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/>',device:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2M9.6 9h4.8q1.6 0 1.6 1.6v2.8q0 1.6 -1.6 1.6h-4.8q-1.6 0 -1.6 -1.6v-2.8q0 -1.6 1.6 -1.6ZM9 18h.1m2.9 0h.1m2.9 0h.1"/>',room:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21"/>',settings:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5M6 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM12 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"/>',cat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"/>',people:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 7.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20"/>',user:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"/>',pin:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22ZM9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z"/>',train:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 2.6h6q5 0 5 5v6.399999999999999q0 5 -5 5h-6q-5 0 -5 -5v-6.399999999999999q0 -5 5 -5ZM4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3"/>',wallet:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"/>',ticket:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"/>',bell:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21"/>',sharing:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M7 10V7a5 5 0 0 1 10 0V10M7 10h10q3 0 3 3v5q0 3 -3 3h-10q-3 0 -3 -3v-5q0 -3 3 -3ZM12 14v2.5"/>',photo:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q3 0 3 3v10q0 3 -3 3h-14q-3 0 -3 -3v-10q0 -3 3 -3ZM2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2"/>',book:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',chat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"/>',reply:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z"/>',edit:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10"/>',zoom:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"/>',trash:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"/>',eye:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/>',external:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"/>',check:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12l5 5L20 6"/>',plus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4V20M4 12H20"/>',minus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12H20"/>',cross:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 5L19 19M5 19L19 5"/>',back:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>',next:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',stack:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"/>',clock:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"/>'};var Xs=`:host{font:15px/1.55 var(--seed);color:#26354c;--print:#203650;--quiet:#59677b}
*{box-sizing:border-box}
dialog{position:fixed;inset:0;width:min(100%,460px);height:100dvh;max-height:100dvh;max-width:100%;overscroll-behavior:contain;overflow:auto;margin:auto;border:0;padding:0 5px max(24px,env(safe-area-inset-bottom));background:var(--matte);color:inherit;box-shadow:0 15px 76px #1a304722;scrollbar-width:thin}
dialog::backdrop{background:#eff1f5d9;backdrop-filter:blur(14px)}
@media(min-width:510px) and (min-height:680px){dialog{max-height:min(880px,94dvh);border-radius:34px;border:1px solid white}}
button,input{font:inherit;color:inherit}button,label,summary{cursor:pointer;-webkit-tap-highlight-color:transparent}
button{border:0;padding:0;background:none;min-height:44px;text-align:left;display:flex;align-items:center;gap:12px}
button:focus-visible,summary:focus-visible,input:focus-visible{outline:2px solid #1284b8;outline-offset:2px}
.pic{display:block;width:21px;height:21px;flex:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round;fill:none}
h2,h3,p{margin:0}h2{font-size:18px;letter-spacing:.04em;outline:none}h3{font-size:13px;color:var(--quiet);margin:27px 5px 11px}h3:first-child{margin-top:6px}
small{display:block;font-size:12px;line-height:1.65;font-weight:400;color:var(--quiet)}
.bar{position:sticky;z-index:4;top:0;background:var(--matte);padding:calc(14px + env(safe-area-inset-top)) 15px 18px;display:grid;align-items:center;grid-template-columns:44px 1fr 44px;text-align:center}
.cap{border-radius:50%;justify-content:center;box-shadow:var(--lift);background:var(--top);color:#314761}
.cap:active,.manual:active,.jump:active{box-shadow:var(--recess);transform:translateY(1px)}
.content{padding:6px 15px 10px;animation:arrive .21s ease-out}
@keyframes arrive{from{opacity:.35;transform:translateY(6px)}}
.idplate{border-radius:24px;padding:14px 20px 14px 15px;display:flex;align-items:center;gap:17px;background:var(--grain),linear-gradient(110deg,#f3faff,#d9eaf7);box-shadow:inset 1px 1px 1px #fff,inset -1px -1px 2px #7c98ae4f,1px 2px 1px #c0d2e1,3px 7px 12px -4px #53688248,-6px -5px 14px white;position:relative}
.idplate b{font-size:24px;letter-spacing:.018em;color:var(--print)}.idplate small{font-weight:700;color:#436880;letter-spacing:.04em}
.screen{width:76px;height:70px;display:grid;place-items:center;border-radius:14px;box-shadow:var(--groove);background:repeating-linear-gradient(#35678107 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,#35678107 0 1px,transparent 1px 3px),#e2f0f8}
.screen img{width:58px;filter:drop-shadow(0 2px 0 #33537619)}
.led{margin-left:auto;align-self:flex-start;margin-top:9px;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 34% 23%,white,#ffc9e6 19%,#f278b3 48%,#d24988 77%,#ffe2f3);box-shadow:0 0 1px 2px #fff9,0 2px 2px #85265946,inset 0 0 1px #923c74}
.slab,.manual{box-shadow:var(--card);border-radius:23px;background:var(--matte);margin:0;width:100%;padding:2px 17px;border:none;min-width:0}
.menu,.manual{margin-top:24px}
.slab>*+*{border-top:1px solid #c8cfd977}
.menu button,.person,.toggle,.option{display:flex;gap:12px;width:100%;min-height:61px;align-items:center;padding:14px 0}
.menu button:active,.index:active{color:#0d7bad}
.menu button>.pic:first-child{color:#205775}
.menu b,.person b{white-space:nowrap}
.menu small,.person small{text-align:right;margin-left:auto}
.menu button>.pic:last-child,.index>.pic{width:16px;color:#63788b}
.menu small{max-width:44%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.disclaimer,.message{font-size:12px;line-height:1.8;color:var(--quiet);text-align:center;margin:22px auto 0}
.message{margin:18px 5px 25px}.message:empty{margin:24px 0 0}
.manual{position:relative;padding:17px 18px 20px;justify-content:center}
.jacket,.sheet{position:relative;isolation:isolate;color:#243e61;background:var(--grain),linear-gradient(120deg,#fffdf6,#fcf4e8);box-shadow:0 1px #b8a893,0 2px #fcf3e6,0 3px #beae98,0 4px #f8eee0,0 5px #a79986,1px 6px 3px #2f30482b,3px 9px 10px #2e344722}
.jacket:before,.sheet:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:-1;background:url(art/rag.svg) 0 0 / 140px;mix-blend-mode:multiply;opacity:.074}
.jacket{display:flex;align-items:center;width:100%;min-height:127px;padding:16px 2% 16px 9%;border-radius:3px 1px 1px 3px}
.jacket:after,.sheet:after{content:"";position:absolute;inset:0 auto 0 0;width:15px;background:linear-gradient(90deg,#bf5278,#e590a6 11%,#dc7794 44%,#a54e67 50%,#fff0 53%,#694a3828 78%,#fff6 90%,#f9efe900);border-radius:3px 0 0 3px}
.coverText{white-space:nowrap;display:flex;flex-direction:column;align-items:flex-start;gap:5px;mix-blend-mode:multiply}
.coverText b{font-size:clamp(18px,5.1vw,22px);letter-spacing:.075em}
.coverText small,.imprint b{color:#ae416c;font-weight:700;letter-spacing:.02em;font-size:14px}
.coverText>span{font-size:11px;letter-spacing:.02em}
.drawing{width:44%;max-height:125px;margin-left:auto;color:#2b5075;mix-blend-mode:multiply;overflow:visible;min-width:0}
.sheet{margin:6px 1px 0;padding:22px 19px 26px 27px;min-height:420px}
.imprint,.pages,.jump,.info summary{display:flex;justify-content:space-between;align-items:center}
.imprint{border-bottom:1px solid #344e703b;padding-bottom:9px}
.sheet h2{margin:19px 0 15px}
.index{width:100%;padding:13px 0;border-top:1px solid #24426025;gap:16px}
.index em,.folio{font-size:13px;font-style:normal;color:#9f4263;letter-spacing:.06em;font-variant-numeric:tabular-nums}
.index .pic{margin-left:auto}
.leaf h3{color:#a53d61;margin:30px 0 0}.leaf h2{font-size:24px;margin:5px 0 0}.leaf p{font-size:14px}
.lines{margin:25px 0 20px;min-height:210px;line-height:30px;white-space:pre-wrap;overflow-wrap:anywhere;background:repeating-linear-gradient(transparent 0 29px,#213b591c 29px 30px)}
.lines small{line-height:30px}
.folio{text-align:center}
.pages{gap:10px;justify-content:center}
.jump{margin:20px auto 0;padding:9px 16px;border-radius:26px;box-shadow:var(--lift);background:var(--top);color:var(--cue);font-size:14px;font-weight:700;gap:6px}
.jump .pic{width:15px}.pages .jump{font-size:13px;padding:9px 13px}.pages .pic{display:none}
.toggle{justify-content:space-between}.toggle small,.option small{margin-top:4px}
.toggle i{flex:none;position:relative;width:54px;height:31px;border-radius:30px;background:var(--grain),#dfe5ec;box-shadow:var(--groove);transition:background-color .2s}
.toggle i:before{content:"";position:absolute;inset:3px auto auto 3px;width:25px;height:25px;border-radius:50%;background:var(--grain),linear-gradient(#fff,#f3f6fa);box-shadow:0 1px 1px #69768b66,1px 2px 5px #14244540,inset 0 0 1px 1px white;transition:transform .21s ease}
.toggle[aria-checked=true] i{background:linear-gradient(169deg,#8cdef8,#298fc4 40%,#0d74aa 80%,#47bee8);box-shadow:inset 1px 2px 3px #14457369,inset 0 -1px 2px #96eaff,0 1px 1px white}
.toggle[aria-checked=true] i:before{transform:translateX(23px)}
.option{align-items:flex-start}.option input{flex:none;margin:2px 0 0;width:22px;height:22px;appearance:none;background:#e5ebf0;box-shadow:var(--groove);border-radius:50%}
.option input:checked{background:radial-gradient(circle at 40% 35%,#62caf2,#137aaa 50%,#025681);box-shadow:var(--groove),inset 0 0 0 4px #e7f4fb}
.option:has(input:checked) b{color:#076a9a}
.info{padding:17px;color:var(--quiet);font-size:13px;line-height:1.85}
.info summary{font-weight:bold;color:var(--cue);min-height:42px;list-style:none}
.info summary:after{content:"＋";font-size:18px}.info[open] summary:after{content:"−"}.info p{margin-top:7px}
.person img,.person i{width:39px;height:39px;object-fit:contain;border-radius:50%;background:white;display:grid;place-items:center;box-shadow:var(--lift);color:var(--quiet)}
#times:not([hidden]){display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:23px 5px}
#times input{background:#edf0f5;box-shadow:var(--recess);border:0;padding:8px;border-radius:11px;width:100%;display:block;margin-top:5px}
#times small{grid-column:1/-1}
@media(max-width:370px){.bar{padding-inline:10px}.content{padding-inline:9px}.slab{padding-inline:13px}.menu button{gap:7px;font-size:14px}.menu small{font-size:11px;max-width:38%}.manual{padding:14px}.jacket{padding-left:8%}.coverText>span{font-size:10px}.sheet{padding-inline:22px 12px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

.sound-controls{margin-top:12px}
.sound-controls label{display:flex;gap:14px;min-height:54px;align-items:center;font-weight:600}
.sound-controls input{min-width:0;flex:1;accent-color:#237eb0;height:40px}
.sound-controls output{min-width:44px;text-align:right;font-size:13px;color:var(--quiet);font-variant-numeric:tabular-nums}
`;var Zl=`/* Settings and shop share panel.css. Use the family tab's resin insert here, too. */
:host{font-synthesis:none;-webkit-text-size-adjust:100%;font-variant-numeric:tabular-nums}
[hidden]{display:none!important}
dialog[open]{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}
.bar{position:relative;flex:none}
.surfaces{position:relative;flex:1;min-height:0}
.content{position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;padding-bottom:max(22px,env(safe-area-inset-bottom));animation:none}
.content::-webkit-scrollbar{display:none}
button{touch-action:manipulation}
nav{position:relative;display:grid;grid-template-columns:repeat(3,1fr);padding:4px;border-radius:50px;background:var(--grain),#eceef1;box-shadow:var(--groove)}
nav button{z-index:1;min-height:40px;border-radius:50px;justify-content:center;font-size:clamp(12px,3.38vw,14px);font-weight:700;color:#515d6c;transition:color .16s}
nav button[aria-pressed=true]{color:white}
.lens{position:absolute;top:4px;left:4px;width:calc((100% - 8px)/3);height:calc(100% - 8px);border-radius:50px}
nav .lens{
 pointer-events:none;
 background:var(--grain),linear-gradient(1.5deg,rgb(var(--flash)/.16),transparent 36%,transparent 82%,rgb(var(--flash)/.13)),
  linear-gradient(0deg,rgb(var(--pool)/.32),transparent 15%,transparent 85%,rgb(var(--pool)/.26)),rgb(var(--dye));
 box-shadow:inset 0 .8px 1px #efffffeb,inset 1px 0 1px #ffffff89,inset 0 -1.1px .9px rgb(var(--rim-dye)/.88),
    inset 0 -2.4px 1px rgb(var(--flash)/.44),inset 0 0 4px 1.4px rgb(var(--pool)/.9),
    0 0 0 .55px rgb(var(--rim-dye)/.46),0 1px 1px rgb(var(--rim-dye)/.45),1px 2px 3px #222c492b,
    2px 4px 7px -2px rgb(var(--pool)/.39),3px 7px 12px -6px rgb(var(--pool)/.36);
 transition:transform .3s cubic-bezier(.2,.78,.24,1.045),width .3s cubic-bezier(.2,.78,.24,1.045),translate .16s ease-out;
}
nav .lens:after{
 content:'';position:absolute;inset:1px 4px auto;height:21%;pointer-events:none;
 border-radius:40px 40px 60% 50%;background:linear-gradient(173deg,#ffffff70,transparent 40%);
 mask-image:linear-gradient(90deg,transparent 1%,black 14%,transparent 90%);
}
nav:has(button:active) .lens{translate:0 1px;filter:brightness(.96)}

.ink{
 color:var(--print);mix-blend-mode:multiply;
 -webkit-mask-image:url(art/press.svg);mask-image:url(art/press.svg);mask-size:163px 163px;
 text-shadow:0 .32px .48px #1120383d,0 -.22px .3px #11203820
}
.wallet{display:flex;align-items:center;margin:18px 5px 17px;color:var(--quiet);font-size:13px;line-height:23px}
.wallet .pic{width:18px;height:18px;color:var(--cue);margin-right:7px}
.wallet b{margin-left:auto;font-size:16px;letter-spacing:.015em;color:var(--print)}
.stand:before{background:var(--matte);box-shadow:var(--card);border-radius:24px}
.big{display:block;margin:auto;aspect-ratio:1;position:relative;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
canvas,img{display:block;width:100%;height:auto;pointer-events:none}
img{position:absolute;inset:0;height:100%;object-fit:contain}
.caption,.spec{display:flex;align-items:center;gap:6px}
.caption{font-size:clamp(12px,3.38vw,14px);line-height:1.4;letter-spacing:.01em}
.caption .pic{color:#d74b86;width:1.34em;height:1.34em}
.spec{justify-content:space-between;margin-top:6px;line-height:1.4;font-size:clamp(11px,2.98vw,13px);color:var(--quiet)}
.spec span{letter-spacing:.075em}
.spec b{font-size:1.06em;letter-spacing:.025em;color:var(--print)}
#status{color:#a73364}
#reset{color:var(--quiet);font-size:12px;margin:20px auto 0}
#askReset{font-size:14px;margin:28px 0 10px}
#restore{color:#a73364}
.warning{color:#a73364;margin:12px 4px 0}

/* Stack both surfaces so the original shelf never loses its scroll offset. */
#list{transition:opacity .32s ease}
#list[inert]{opacity:0;pointer-events:none}
#list.returning{opacity:1;transition-delay:.14s}
#detail{display:flex;flex-direction:column}
.stand{position:relative;padding:clamp(10px,3.3dvh,30px) 0 20px;isolation:isolate}
.stand:before{content:'';position:absolute;inset:0;z-index:-1}
#detail:not(.returning) .stand:before{animation:plate-in .36s ease both}
@keyframes plate-in{from{opacity:0}}
#detail.returning .stand:before{opacity:0;transition:opacity .22s}
.stage{position:relative}
.big{width:min(100%,max(180px,100dvh - 394px - env(safe-area-inset-top) - env(safe-area-inset-bottom)));touch-action:none;cursor:grab;border-radius:30%;outline-offset:-1px}
.big:active{cursor:grabbing}
.big canvas,.big img{filter:drop-shadow(1px 3px 3px #1c29473b) drop-shadow(7px 11px 7px #27304d38) drop-shadow(13px 18px 13px #27345321)}
.stage .cap{width:44px;height:44px;position:absolute;top:50%;margin-top:-22px}
#left{left:1.8%}
#right{right:1.8%}
.rotate{display:flex;align-items:center;justify-content:space-between;margin:clamp(4px,2.4dvh,22px) 6.5% 11px;gap:4px}
#turn{gap:5px;justify-content:center;font-size:13px;color:var(--cue);font-weight:700;margin-left:auto}
#turn:active{transform:translateY(1px)}
.imprintArea{margin:0 6.5%;border-top:1px solid var(--edge);padding-top:16px}
.imprintArea .caption{gap:8px}
.imprintArea .pic{width:24px;height:24px}
#name{font-size:clamp(18px,5.2vw,23px)}
.imprintArea .spec{font-size:14px;gap:16px;margin-top:10px}
#price{margin-left:auto;font-size:17px}
.controls{margin:24px 2px auto}
#summary{text-align:center;min-height:45px;display:grid;align-content:center}
#message{font-size:15px;font-weight:700}
#calculation{font-size:13px}
.keys{display:flex;gap:16px;margin:14px 0 6px}
.key{flex:1;justify-content:center;min-height:52px;border-radius:30px;box-shadow:var(--lift);background:var(--top);color:var(--cue);font-weight:700;transition:transform .16s}
.key:disabled{color:var(--quiet);box-shadow:var(--recess);background:var(--matte);cursor:default}
.key:active:not(:disabled){transform:translateY(1.5px);box-shadow:var(--recess)}
#buy{color:#a73364}
#keep,#cancel{font-weight:400;color:var(--quiet)}
#detail:not(.returning) :is(.controls,.imprintArea,.rotate,.stage .cap){animation:arrive .44s .16s both}
#detail.returning{pointer-events:none}
#detail.returning :is(.controls,.imprintArea,.rotate,.stage .cap){opacity:0;transition:opacity .19s}
@media(max-width:370px){
 .caption{gap:4px}
 .rotate{margin-inline:5%}
 #turn,.rotate small{font-size:11.5px}
 .stage .cap{box-shadow:none;background:none}
 #left{left:0}
 #right{right:0}
}
@media(max-height:700px){
 .stand{padding:10px 0 16px}
 .big{width:min(100%,max(190px,100dvh - 370px - env(safe-area-inset-top) - env(safe-area-inset-bottom)))}
 .rotate{margin-block:6px 5px}
 .imprintArea{padding-top:12px}
 .controls{margin-top:14px}
 .keys{margin-top:9px}
}
`;var Pl=`/* Shelf dimensions at 390px: 182px plinth, 168px card, 150.3px device.
   Keep the canvas and fallback in one square so lift() uses the same camera. */
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 10px;margin:-7px -12px 0}
@media(max-width:370px){.grid{margin-inline:-6px}}
.pedestal{
 display:block;min-width:0;padding:8px 7px 0;container-type:inline-size;isolation:isolate;
 background:var(--matte);box-shadow:var(--card);border-radius:21px;transition:transform .2s ease;
}
.pedestal:active{transform:translateY(1px)}
.sleeve{
 display:block;
 filter:drop-shadow(.1px .88px .24px #9da4af) drop-shadow(.35px 1.7px 1.1px #20283547)
        drop-shadow(2px 4.1px 3px #1a2a4720) drop-shadow(4px 6px 5px #161e360d);
}
.package{
 --accent:#a3b6cc;--pale:#e8ecf3;--key-color:#dc4c83;--deep:#495f7b;
 display:block;position:relative;overflow:hidden;border-radius:13px 13px 7px 7px;
 background:var(--grain),linear-gradient(142deg,#fff 30%,#fdfdfd 80%,#f9fafb);
 box-shadow:inset .6px .9px .7px #fff,inset -.5px -.55px .55px #53627a38;
 /* Die cut through the backing, independent of the card's display size. */
 --die:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 168 277' preserveAspectRatio='none'%3E%3Cpath fill-rule='evenodd' d='M0 0H168V277H0ZM66 9h11q2-4 6-4t6 4h11a3.1 3.1 0 0 1 0 6.2H66a3.1 3.1 0 0 1 0-6.2Z'/%3E%3C/svg%3E");
 -webkit-mask:var(--die) center/100% 100%;mask:var(--die) center/100% 100%;
}
.package:after{
 content:"";position:absolute;inset:0;pointer-events:none;
 background:url(art/rag.svg) 0 0/153px 153px;mix-blend-mode:multiply;opacity:.065;
}
.backing{
 display:block;position:relative;aspect-ratio:168/219;isolation:isolate;
 background:var(--grain),linear-gradient(121deg,color-mix(in srgb,var(--pale) 55%,white),var(--pale) 62%,color-mix(in srgb,var(--accent) 55%,var(--pale)));
}
.backing:before{
 content:"";position:absolute;top:26.03%;left:3.57%;width:92.86%;aspect-ratio:1;border-radius:50%;
 background:linear-gradient(120deg,#ffffffdc,#ffffff63);box-shadow:0 0 0 4px #ffffff51,0 0 0 5px #ffffff90;
}
.backing:after{
 content:"";position:absolute;bottom:0;left:0;right:0;height:1.48%;
 background:linear-gradient(90deg,var(--accent) 75%,var(--key-color) 75%);
}
.brand{position:absolute;top:9.13%;left:6.55%;width:41.07%;aspect-ratio:1140/290;background:url(shop/postchi-c.webp) center/contain no-repeat}
.number{
 position:absolute;top:8.22%;right:7.14%;display:flex;align-items:baseline;gap:4px;
 font-weight:700;font-size:clamp(9px,5.95cqi,12px);letter-spacing:.02em;line-height:11.31cqi;color:var(--deep);
}
.number strong{font-size:10.71cqi;letter-spacing:.01em}
.toy{display:block;position:absolute;top:25.11%;left:5.27%;width:89.46%;aspect-ratio:1;pointer-events:none}
.toy canvas,.toy img{
 transform:rotate(10deg);
 filter:drop-shadow(.55px 1.35px 1.2px #101c3e6b) drop-shadow(2.6px 5.4px 3.5px #13284039) drop-shadow(9px 13px 9px #34475d22);
}
/* Keep the transparent film separate from the rotating device and its shadow. */
.blister{
 position:absolute;top:20.09%;left:5.65%;width:88.69%;aspect-ratio:740/860;
 background:url(shop/blister.webp) center/contain no-repeat;pointer-events:none;
}
/* White label A, measured against a 168px-wide card at 390px. */
.spoken-name{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.package-print{
 display:flex;position:relative;flex-direction:column;justify-content:center;gap:1.786cqi;
 min-height:34.524cqi;padding:0 7.143%;letter-spacing:.035em;line-height:1.3;
 color:#203753;text-shadow:0 .23px .37px #25375124;
}
.package-name{font-size:clamp(11px,7.44cqi,14px);font-weight:700}
.package-model{
 display:flex;align-items:baseline;gap:4.167cqi;
 color:#546579;font-size:clamp(9px,5.952cqi,11.5px);letter-spacing:.085em;
}
.edition{
 color:#8a6426;letter-spacing:.12em;font-size:clamp(8px,5.06cqi,10px);font-weight:700;
 padding-left:4.167cqi;border-left:.6px solid #bc934eb0;line-height:1.09;
}
/* Decorative bars only. They do not encode a product or purchase ID. */
.package-print:after{
 content:"";position:absolute;right:7.143%;bottom:8.185cqi;width:14.881cqi;height:5.952cqi;opacity:.76;
 background:repeating-linear-gradient(90deg,#364a64 0 1px,transparent 1px 1.94px,#364a64 1.94px 2.4px,
  transparent 2.4px 3.42px,#364a64 3.42px 4.95px,transparent 4.95px 6px,#364a64 6px 6.45px,transparent 6.45px 7.72px);
}
/* Special editions follow product identity even on the mixed owned shelf. */
[data-print-key=cherry]{--accent:#d64e74;--pale:#ffced5;--deep:#972440}
[data-print-key=stars]{--deep:#273d82}
[data-print-key=daisy]{--accent:#279b8c;--pale:#8bdec3;--deep:#156b68}
[data-print-key=cloud]{--deep:#246095}
[data-print-key=stars] .backing{background:var(--grain),linear-gradient(151deg,#c4d2fa,#8099df 40%,#374880 96%)}
[data-print-key=stars] .backing:before{background:linear-gradient(120deg,#ffffffc5,#ffffff45)}
[data-print-key=cloud] .backing{background:var(--grain),linear-gradient(150deg,#b6e7ff,#69aee8 76%,#83b8df)}
.motifs{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.package:not([data-print-key=pearl]) .backing:before{width:85.12%;top:26.94%;left:7.44%}
.package:not([data-print-key=pearl]) .backing:after{background:linear-gradient(111deg,#b78d48 2%,#f9dd9b 27%,#b49047 54%,#fff1b7 79%,#ba914a)}
.offer{
 display:flex;align-items:center;gap:5px;margin:0 7px 0 5px;min-height:38px;
 color:#273c57;font-size:12px;line-height:1.6;white-space:nowrap;
}
.offer .pic{width:16px;height:16px;color:#db6294}
.offer .pic:last-child{width:11px;height:14px;margin-left:3px}
.offer b{font-size:13px;letter-spacing:.015em;margin-left:auto}
.offer-state{color:#596273}
[data-state="使用中"] .offer-state{font-weight:700;color:#ac3363}
[data-state="所持中"] .offer-state{font-weight:700;color:#16618a}
@container(max-width:150px){
 .offer{margin:0 3px;gap:3px;font-size:11px}
 .offer b{font-size:12px}
 .offer .pic:last-child{margin-left:0}
 .package-print{min-height:48px}
 .package-model{gap:3cqi}
 .edition{padding-left:3cqi}
}
`;var Ll={cherry:`<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,stars:`<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,daisy:Array.from({length:6},(r,e)=>`<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${e*60})" fill="#fffefa"/>`).join("")+'<circle r="2.8" fill="#f7b01e"/>',cloud:`<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`},P1=[[11,8,.84,-12],[44,8,.52,11],[129,10,.63,-8],[156,7,.82,16],[7,44,.68,-14],[88,38,.54,11],[117,51,.74,20],[148,61,1.14,-12],[168,43,.52,16],[26,55,1.02,11],[56,46,.72,-6],[4,76,.82,5],[12,105,1.12,-15],[2,133,.66,10],[8,161,.9,15],[21,188,1.15,-20],[5,208,.65,-6],[47,208,.87,13],[84,207,.56,0],[125,208,.84,-10],[157,201,1.08,20],[140,183,.6,8],[163,164,1.25,-16],[156,142,.66,3],[164,116,.9,10],[154,94,1.1,-8],[166,73,.76,11]],L1=[[24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],[7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]];function k1(r){if(!Object.hasOwn(Ll,r))return"";let e="shop-print-"+r,t=r==="stars"?L1.map(([i,s])=>`<circle cx="${i}" cy="${s}" r="1" fill="#fff7c9"/>`).join(""):"",n=P1.map(([i,s,o,a],h)=>(r==="daisy"&&h>3&&(s+=h%2?1.35:-2,a+=h*7),r==="cloud"&&(a=0,h>5&&(s+=h%2?2.7:-2.5,o*=.92)),r==="cherry"&&h>5&&(a-=8,o*=.96),`<use href="#${e}" transform="translate(${i} ${s}) rotate(${a}) scale(${o})" opacity="${o>.7?.94:.71}"/>`)).join("");return`<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${e}">${Ll[r]}</g></defs>${t}${n}</svg>`}var D1={ice:"Ice Blue",mint:"Mint Green",violet:"Lavender",rose:"Sakura Pink",mandarin:"Mandarin",dusk:"Midnight",cherry:"Cherry Picnic",stars:"Starry Sky",daisy:"Daisy",cloud:"Cotton Cloud"};function kl({id:r,key:e,pattern:t,name:n,model:i}){return`<span class="sleeve">
    <span class="package" data-print-key="${t?e:"pearl"}">
      <span class="backing" aria-hidden="true">
        ${t?k1(e):""}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${r}</strong></span>
        <span class="toy"><canvas></canvas><img alt="" draggable="false" hidden></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${n}</span>
        <b class="package-name" lang="en" aria-hidden="true">${D1[e]??n}</b>
        <span class="package-model">${i}${t?'<span class="edition">SPECIAL</span>':""}</span>
      </span>
    </span>
  </span>`}var pi=[["01","アイスブルー","ice",!1],["02","チェリーピクニック","cherry",!0],["03","ミントグリーン","mint",!1],["04","ほしぞら","stars",!0],["05","ラベンダー","violet",!1],["06","デイジー","daisy",!0],["07","サクラピンク","rose",!1],["08","チェッカー","checker",!0],["09","マンダリン","mandarin",!1],["10","わたぐも","cloud",!0],["11","ミッドナイト","dusk",!1],["12","ラブレター","love",!0]].map(([r,e,t,n])=>({id:r,name:e,key:t,pattern:n,model:"PP-"+r,price:n?600:300})),Dl=new Set(["08","12"]),Nl=pi.filter(r=>!Dl.has(r.id)),Ys=new Map(pi.map(r=>[r.id,r])),N1=["ice","rose","mint","violet"];function Ul(r,e=0){return e?N1[e]:Ys.get(r).key}var U1="postpet.letters.shell.v1",Za="postpet.letters.shop.demo.v1",Fl=1200,F1=["ice","mint","violet","rose","dusk"];function B1(r){let e=F1.includes(r)?pi.find(t=>t.key===r).id:"01";return{owned:[...new Set(["01","03",e])],equipped:e,balance:Fl}}function O1(r,e){if(!r)return e;try{let{owned:t,equipped:n,balance:i}=JSON.parse(r);if(Array.isArray(t)&&t.every(s=>Ys.has(s))&&t.includes(n)&&t.includes("01")&&t.includes("03")&&Number.isSafeInteger(i)&&i>=0&&i<=Fl)return{owned:[...new Set(t)],equipped:n,balance:i}}catch{}return e}function Bl(r){let e,t;try{e=r.localStorage,t=e.getItem(U1)}catch{e=null}let n=B1(t),i=new Set,s=n;function o(){if(e)try{s=O1(e.getItem(Za),n)}catch{e=null}}function a(){return{...s,owned:[...s.owned],persistent:!!e}}function h(){i.forEach(l=>l(a()))}function c(l){s=l;try{e?.setItem(Za,JSON.stringify(s))}catch{e=null}return h(),{ok:!0,reason:"ok"}}return o(),r.addEventListener("storage",l=>{e&&(l.key===Za||l.key===null)&&(o(),h())}),{state:a,subscribe(l){return i.add(l),()=>i.delete(l)},buy(l){o();let f=Ys.get(l);return!f||Dl.has(l)?{ok:!1,reason:"invalid"}:s.owned.includes(l)?{ok:!1,reason:"owned"}:f.price>s.balance?{ok:!1,reason:"insufficient"}:c({...s,owned:[...s.owned,l],balance:s.balance-f.price})},equip(l){return o(),Ys.has(l)?s.owned.includes(l)?c({...s,equipped:l}):{ok:!1,reason:"unowned"}:{ok:!1,reason:"invalid"}},reset(){return c(n)}}}function Pa(r){if(!r?.[4]||!r[1])return null;let[e,t,n,i]=r,s=((e-1)*.031+.013*n)*t,o=(.021+.012*i)*t,a=-((e-1)*.65+.22*n)*t*Math.PI/180,h=Math.cos(s),c=Math.sin(s),l=Math.cos(o),f=Math.sin(o),d=Math.cos(a),u=Math.sin(a);return[d*h-u*f*c,u*h+d*f*c,-l*c,-u*l,d*l,f,d*c+u*f*h,u*c-d*f*h,l*h]}function Ol(r,e){let t=r.parentElement;if(!t?.classList.contains("turn"))return;if(!e){if(t.hasAttribute("data-lean")){t.removeAttribute("data-lean");for(let f of["screen","keys","roll","offset","shade"])t.style.removeProperty("--lean-"+f)}return}let n=(f,d)=>t.style.setProperty("--lean-"+f,d),i=f=>f*100/3+"cqw",s=(f,d)=>i(f)+" "+i(d),o=.024*e[3]+.36*e[6],a=.024*(1-e[4])-.36*e[7],h=Math.atan2(-e[1],e[0]),c=.206+1.5*(1-736/852);n("offset",s(o+c*Math.sin(h),a+c*(1-Math.cos(h)))),n("roll",h+"rad");let l="matrix("+[e[0],-e[1],-e[3],e[4],0,0].join(",")+")";n("screen","translate("+i(o)+","+i(a)+") "+l),n("keys","translate("+i(.36*e[6])+","+i(-.36*e[7])+") "+l),n("shade",s(o*.45,a*.55)),t.setAttribute("data-lean","")}function La(r,e){for(let t=0;t<r.length;t+=3){let n=r[t],i=r[t+1],s=r[t+2];r[t]=e[0]*n+e[3]*i+e[6]*s,r[t+1]=e[1]*n+e[4]*i+e[7]*s,r[t+2]=e[2]*n+e[5]*i+e[8]*s}}var An="#fffdf4",z1="#ed194e",Hr={cherry(r){r.strokeStyle="#19654d",r.lineWidth=.117,r.lineCap="round",r.beginPath(),r.moveTo(-.5,-.31),r.quadraticCurveTo(.02,.1,.1,.83),r.quadraticCurveTo(.14,.14,.54,-.33),r.stroke(),r.fillStyle="#128654",r.beginPath(),r.moveTo(.09,.78),r.quadraticCurveTo(-.51,1.1,-.88,.57),r.quadraticCurveTo(-.2,.35,.09,.78),r.fill();for(let e of[-.47,.47]){let t=e<0?-.38:-.24;gn(r,e,t,.46,"#ba1739"),gn(r,e,t+.05,.435,"#ff1549"),gn(r,e-.18,t+.23,.103,An)}},daisy(r){r.fillStyle="#fff";for(let e=0;e<6;e++)r.beginPath(),r.ellipse(.65,0,.35,.152,0,0,Math.PI*2),r.fill(),r.rotate(Math.PI/3);gn(r,0,0,.36,"#ffbf16")},cloud(r){for(let e of[-.575,0,.575])gn(r,e,-.185,.425,"#fff");gn(r,0,.012,.63,"#fff")},love(r,e=An){r.fillStyle=e,r.beginPath(),r.moveTo(0,.47);for(let t of[1,-1])t===-1&&r.moveTo(0,.47),r.bezierCurveTo(t*.43,1.21,t*1.39,.62,t*.81,-.1),r.lineTo(0,-.91),r.lineTo(0,.47);r.fill()},stars(r){r.fillStyle="#ffda48",r.beginPath(),r.moveTo(.91,0);for(let e of[1,-1])r.quadraticCurveTo(e*.18,e*.12,0,e*1.1),r.quadraticCurveTo(-e*.18,e*.12,-e*.91,0);r.fill()}};function gn(r,e,t,n,i){r.beginPath(),r.fillStyle=i,r.arc(e,t,n,0,Math.PI*2),r.fill()}function V1(r){r.fillStyle=An,r.beginPath(),r.roundRect(-1,-.64,2,1.28,.1),r.fill(),r.strokeStyle="#ff91ad",r.lineWidth=.07,r.beginPath(),r.moveTo(-.96,.58),r.lineTo(0,-.13),r.lineTo(.96,.58),r.stroke(),r.scale(.4,.4),Hr.love(r,z1)}function G1(r){for(let e of[-1,1]){let t=n=>e*(.67-.11*n-.24*n*n);for(let n=0;n<6;n++)for(let i=0;i<2;i++){let s=.32-n*.1,o=i*.093;r.fillStyle=(n+i)%2?"#1e2744":An,r.beginPath(),r.moveTo(t(s)+e*o,s),r.lineTo(t(s)+e*(o+.094),s),r.lineTo(t(s-.101)+e*(o+.094),s-.101),r.lineTo(t(s-.101)+e*o,s-.101),r.fill()}}for(let e=-5;e<5;e++)for(let t=0;t<2;t++){let n=e*.103,i=.779+t*.1;r.fillStyle=(e+t)%2?"#202741":An,r.beginPath(),r.moveTo(n,i-.45*n*n),r.lineTo(n+.104,i-.45*(n+.104)**2),r.lineTo(n+.104,i+.101-.45*(n+.104)**2),r.lineTo(n,i+.101-.45*n*n),r.fill()}}function q1(r,e,t){r.beginPath(),r.rect(-1.02,-1.18,2.04,2.36),r.roundRect(-.596,-.496,1.192,1.04,.085),r.rect(-.105,1.049,.21,.131);for(let n of[-.299,0,.299]){let i=n?-.772:-.84;r.moveTo(n+.112,i),r.arc(n,i,.112,0,Math.PI*2)}r.clip("evenodd");for(let n=0;n<7;n++){let i=1.113-n*.345;for(let s=-3;s<=3;s++){let o=.051+(s-(n%2?0:.5))*.378;e(o,i,t==="stars"?.108:.116),t==="stars"&&gn(r,o-.057,i-.13,.014,"#ffda48")}}}function ka(r){if(!Object.hasOwn(Hr,r)&&r!=="checker")return null;let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d");t.setTransform(320,0,0,-320,384,384);function n(i,s,o,a=0,h=Hr[r],c){t.save(),t.translate(i,s),t.rotate(a),t.scale(o,o),h(t,c),t.restore()}if(r==="checker")G1(t);else if(r==="stars"||r==="daisy"||r==="cloud")q1(t,n,r);else{let i=r==="love"?V1:Hr[r];n(0,.837,.151,.09,i);for(let s of[-1,1])n(s*.489,.67,.078,-s*.29),n(s*.786,.073,.111,-s*.19),n(s*.662,-.553,.069,s*.2),gn(t,s*.228,.813,.024,An),gn(t,s*.75,-.135,.021,An),gn(t,s*.732,.269,.024,An),n(s*.237,-.967,.052,s*.29,Hr[r],An)}return e}function zl(r,e,t,n,i,s){let o=Math.cos(n),a=Math.sin(n),h=3/t;for(let c=0;c<t;c++){let l=1.73-(c+.5)*h;if(Math.abs(l)>(s?1.12:1.07))continue;let f=Math.floor(384-320*l)*768;for(let d=0,u=c*t;d<t;d++,u++){if(e[u]===-3)continue;let p=(d+.5)*h-1.5,g=p*o-e[u]*a;if(Math.abs(g)>.93)continue;let x=p*a+e[u]*o,m=s?s[0]*g+s[1]*l+s[2]*x:g,_=s?s[3]*g+s[4]*l+s[5]*x:l,v=i[(s?Math.floor(384-320*_)*768:f)+Math.floor(384+320*m)];if(!v)continue;let w=r[u],A=w&255,M=w>>8&255,H=w>>16&255,y=(v>>>24)*(.89/255),E=(A+M+H)/765,T=Math.max(0,E-.69)*172,b=.7+.36*E,R=(S,C)=>Math.min(255,S*(1-y)+(b*C+T)*y);r[u]=4278190080|R(A,v&255)|R(M,v>>8&255)<<8|R(H,v>>16&255)<<16}}}var Yi={ice:{name:"アイスブルー",swatch:"#60cdff",rgb:[6409215,5283054,11920639,9684479,16734876,16745147,11873392],trans:[.81,.957,1]},mint:{name:"ミントグリーン",swatch:"#59dfbb",rgb:[3730877,2137749,12255210,6942671,16758574,16764740,12808497],trans:[.73,1,.895]},violet:{name:"ラベンダー",swatch:"#b094fa",rgb:[11962623,7821018,15125503,12164607,3070918,7208921,1664404],trans:[.905,.8,1]},rose:{name:"サクラピンク",swatch:"#ff89b7",rgb:[16745133,15224457,16763100,16752070,15941488,16733569,11215701],trans:[1,.76,.88]},mandarin:{name:"マンダリン",swatch:"#ff973f",rgb:[16748597,14899986,16767645,16753976,16011272,16740387,11221002],trans:[1,.75,.42]},dusk:{name:"ミッドナイト",swatch:"#3655a2",rgb:[3424657,2173289,8886236,4675231,12178926,11329279,5003667],trans:[.54,.62,.86]},cherry:{name:"チェリーピクニック",swatch:"#ff91a1",rgb:[16749216,15349861,16763066,16750714,14163770,16065341,9574981],trans:[1,.79,.77]},stars:{name:"ほしぞら",swatch:"#5161cf",rgb:[5529036,2367859,11581183,6775276,16763448,16767848,10114584],trans:[.63,.64,.99]},daisy:{name:"デイジー",swatch:"#69dcc1",rgb:[5039807,1352844,11730923,5959886,16759841,16767282,13399580],trans:[.75,1,.87]},checker:{name:"チェッカー",swatch:"#8695ad",rgb:[8753576,4277597,13226974,10069181,15677198,16729364,9840677],trans:[.79,.8,.79]},cloud:{name:"わたぐも",swatch:"#5dc2ff",rgb:[6671103,2655456,12906495,8765439,14743039,13825791,3636942],trans:[.77,.94,1]},love:{name:"ラブレター",swatch:"#ff6495",rgb:[16734095,15210843,16760021,16740771,16764626,16760783,10887508],trans:[1,.62,.78]}},et=new Float32Array(65536*13),Gl=!1;function W1(){let r=n=>Math.max(0,Math.min(1,n)),e=(n,i,s)=>r((i+s-Math.abs(n))/(2*s)),t=(n,i,s,o)=>e(n,s,.054)*e(i,o,.047);for(let n=0;n<65536;n++){let i=(n%256-127.5)/127.5,s=((n>>8)-127.5)/127.5,o=Math.sqrt(i*i+s*s);o>1&&(i/=o,s/=o);let a=Math.sqrt(Math.max(1e-5,1-i*i-s*s)),h=1-a,c=2*i*a,l=2*s*a,f=2*a*a-1,d=r(-.51*i+.65*s+.58*a),u=r(.83*i-.53*s+.29*a),p=r(-.39*i+.55*s+.74*a)**24,g=(t(c+.39+l*.28,l-.6,.32,.09)*.87+t(c+.78-l*.2,l-.12,.035,.55)*.9+t(c-.84+l*.21,l-.24,.047,.41)*.93+t(c-.33,l+.79,.43,.03)*.52)*r(1+f*2),x=(t(c+.66,l-.05,.075,.7)+t(c-.53,l+.02,.19,.73))*r(-f*3),m=r(c*.74-l*.66)**5,_=h**2,v=t(c+.16+l*.38,l-.41,.5,.025)*r(2*f)+t(c-.67,l+.07,.019,.62)*r(2*f),w=g*79+x*92+p*29+v*38+_*12,A=1-.54*t(l+.68+c*.26,c,.17,.84)*r(-3*f)-.51*h**5-.24*t(c-.87,l+.24,.073,.48)*r(f*8),M=.5+.5*Math.sin(57*a+c*7+l*3),H=28*M*h+52*_*Math.pow(M,4),y=n*13;et[y]=h,et[y+1]=_,et[y+2]=d,et[y+3]=u,et[y+4]=g,et[y+5]=p,et[y+6]=m,et[y+7]=w,et[y+8]=A,et[y+9]=H,et[y+10]=l,et[y+11]=c,et[y+12]=x}Gl=!0}var Vl=[0,1,14,16,2,3,15];function Da(r="ice",e=!1,t=!1){Gl||W1();let n=256,i=new Uint8Array(18*n*n*4),s=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],{rgb:o,trans:a}=Yi[r];Vl.forEach((c,l)=>s[c]=o[l]);let h=c=>Math.max(0,Math.min(1,c));for(let c of t?Vl:s.keys()){let l=s[c],f=l>>16,d=l>>8&255,u=l&255;for(let p=0,g=0;p<65536;p++,g+=13){let x=et[g],m=et[g+1],_=et[g+2],v=et[g+3],w=et[g+4],A=et[g+5],M=et[g+6],H=et[g+7],y=et[g+8],E=et[g+9],T=et[g+10],b=et[g+11],R=et[g+12],S=(c<<18)+p*4,C=f,U=d,q=u,W=0;if(c===0||c===1||c===14||c===16){let k=(c===0?.13:c===16?.16:c===14?.13:.31)+(r==="ice"?0:r==="dusk"?.11:.075),Z=h(k+.3*x+.65*m+.034*_);if(W=(1-Z)*255,C=(C-44*x)*Z*y+H+M*38+E,U=(U-85*x)*Z*y+H+7*_+E,q=q*Z*(.31+.69*y)+H+M*19+E,e&&r!=="ice"){let P=Math.min(a[0]/.81,a[1]/.957,a[2]);C+=W*.73*(a[0]-P*.81),U+=W*.73*(a[1]-P*.957),q+=W*.73*(a[2]-P),W*=P}}else if(c===2||c===3||c===15){let k=.77+.24*_-.07*v,Z=w*44+A*130+x*36+23*M;C=C*k+Z+25,U=U*k+Z+19*_,q=q*k+Z+30}else if(c===4||c===5||c===13){let k=.42+.45*_+.18*T+.14*b+w*.55+R*.83+.33*m+.17*Math.sin(T*15+b*4);C=C*k+25,U=U*k+24,q=q*k+32}else{let k=.69+.4*_+.18*v,Z=11*w+12*A+x*15;C=C*k+Z,U=U*k+Z,q=q*k+Z}i[S]=Math.max(0,Math.min(255,C)),i[S+1]=Math.max(0,Math.min(255,U)),i[S+2]=Math.max(0,Math.min(255,q)),i[S+3]=W}}return i}var $s;function ql(r){let e=new Map;return(t,n)=>{if(!e.has(t)){let i=Da(t,r,!0);e.set(t,[0,1,2,3,14,15,16].map(s=>[s,i.slice(s<<18,s+1<<18)]))}for(let[i,s]of e.get(t))n(i,s)}}async function X1(){let r=await fetch("mesh.gzdata");if(!r.ok)throw Error("mesh");let e=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,n]=new Uint32Array(e,0,2);if(t!==192532||n!==263840||e.byteLength!==8+t*25+n*12)throw Error("geometry");return{bytes:e,nv:t,nt:n}}var Wl=[1,0,0,0,1,0,0,0,1];function Xl(r,e,t){let n=Math.hypot(e,t);if(!r||!n)return Wl;let i=e/n,s=-t/n,o=.34*n*r,a=Math.cos(o),h=Math.sin(o),c=a-1;return[1+c*i*i,c*i*s,-h*i,c*i*s,1+c*s*s,-h*s,h*i,h*s,a]}function Y1(r,e,t,n){let i=r.memory.buffer;new Uint8Array(i,r.geo(),e.bytes.byteLength).set(new Uint8Array(e.bytes)),new Uint8Array(i,r.atlas(),t.length).set(t);let s=document.createElement("canvas");s.width=852,s.height=736;let o=s.getContext("2d");o.drawImage(n,0,-112),new Uint8Array(i,r.screen(),852*736*4).set(o.getImageData(0,0,852,736).data),r.init();let a=new Float32Array(i,r.geo()+8,3*e.nv),h=new Float32Array(e.bytes,8,3*e.nv),c=new Float32Array(i,r.geo()+8+12*e.nv,3*e.nv),l=new Float32Array(e.bytes,8+12*e.nv,3*e.nv),f=new Uint8Array(e.bytes,8+24*e.nv+12*e.nt,e.nv),d=[[],[],[]];f.forEach((_,v)=>{let w=3*v;(_===2||_===15)&&a[w+1]<0&&d[1+Math.round(a[w]/.299)].push(w)});let u=!1,p=-1,g="ice",x,m=ql(!0);return(_,v,w=-1,A="ice",M)=>{if(g!==A){let W=ka(A);x=W&&new Uint32Array(W.getContext("2d").getImageData(0,0,W.width,W.height).data.buffer),m(A,(k,Z)=>new Uint8Array(i,r.atlas()+(k<<18),Z.length).set(Z)),g=A}let[H,y,E,T]=Array.isArray(w)?w:[-1,0,0,0];u&&(a.set(h),c.set(l));for(let W of new Set([p,H]))if(W>=0){let k=W===H?y:0,Z=(W-1)*.299,P=W===1?-.84:-.772,z=Xl(k,E,T);for(let G of d[W]){let F=h[G]-Z,J=h[G+1]-P,L=h[G+2]-.379;a[G]=Z+z[0]*F+z[3]*J+z[6]*L,a[G+1]=P+z[1]*F+z[4]*J+z[7]*L-.008*k,a[G+2]=.379+z[2]*F+z[5]*J+z[8]*L-.047*k;let Y=l[G],re=l[G+1],O=l[G+2];c[G]=z[0]*Y+z[3]*re+z[6]*O,c[G+1]=z[1]*Y+z[4]*re+z[7]*O,c[G+2]=z[2]*Y+z[5]*re+z[8]*O}}p=H,u=!!M,M&&(La(a,M),La(c,M));let b=Math.min(1080,Math.max(820,Math.round(devicePixelRatio*(_.parentElement?.clientWidth||360))));_.width!==b&&(_.width=_.height=b);let R=r.draw(b,Math.cos(v),Math.sin(v)),S=new Uint32Array(i,R,b*b),C=R+1080*1080*4,U=r.depthBuffer?.()??C,q=U+b*b*4<=i.byteLength&&new Float32Array(i,U,b*b);if(q&&q[0]===-3&&q[q.length-1]===-3){for(let W=0;W<S.length;W++)q[W]===-3&&(S[W]=0);x&&zl(S,q,b,v,x,M)}_.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,R,b*b*4),b,b),0,0)}}var $1=`#version 300 es
precision highp float;
layout(location=0)in vec3 pos;
layout(location=1)in vec3 normal;
layout(location=2)in float material;
uniform vec2 rot;
uniform vec4 cap;
uniform mat3 tilt;
uniform mat3 lean;
out vec3 point;
out vec3 norm;
flat out int id;
void main(){
 mat3 m=mat3(rot.x,0.,-rot.y,0.,1.,0.,rot.y,0.,rot.x);
 vec3 v=pos;
 vec3 n=normal;
 if((material==2.||material==15.)&&pos.y<0.&&abs(pos.x-cap.x)<.1){
  vec3 pivot=vec3(cap.x,abs(cap.x)<.01?-.84:-.772,.379);
  v=pivot+tilt*(pos-pivot)-cap.y*vec3(0.,.008,.047);
  n=tilt*normal;
 }
 m=m*lean;
 vec3 p=m*v;
 gl_Position=vec4(p.x/1.5,(p.y-.23)/1.5,-p.z/2.,1.);
 point=pos;norm=m*n;id=int(material);
}`,J1=`#version 300 es
precision highp float;
precision highp int;
in vec3 point;
in vec3 norm;
flat in int id;
uniform sampler2D lcd;
uniform sampler2D printLayer;
uniform bool printed;
uniform highp sampler2DArray studio;
uniform sampler2D under;
uniform vec3 transmission;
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
 c+=src*light.a*transmission*f;
 if(id==0)c+=vec3(.055,.096,.14)*max(0.,1.-13.*abs(point.y+.22*(gl_FragCoord.x/width-.5)-.754))*n.z;
 }
 // Registered in object coordinates beneath the polished surface. The
 // plate never touches the screen, key wells, chrome or battery cover.
 if(id==0&&printed){
  vec4 paint=texture(printLayer,.5+point.xy*vec2(1.,-1.)/2.4);
  float illumination=dot(min(c,vec3(1.)),vec3(.3333));
  float shine=max(0.,illumination-.69)*.675;
  c=mix(c,paint.rgb*(.70+.36*illumination)+shine,.89*paint.a);
 }
 result=vec4(c,1.);
}`;function Q1(r,e,{bytes:t,nv:n,nt:i},s,o){let a=e.createProgram();for(let[Z,P]of[[e.VERTEX_SHADER,$1],[e.FRAGMENT_SHADER,J1]]){let z=e.createShader(Z);if(e.shaderSource(z,P),e.compileShader(z),!e.getShaderParameter(z,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(z));e.attachShader(a,z)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));e.useProgram(a);let h=Z=>e.getUniformLocation(a,Z),c=h("rot"),l=h("width"),f=new Uint8Array(t,8+24*n+12*i,n),d=new Uint32Array(t,8+24*n,i*3),u=[[],[],[]];for(let Z=0;Z<d.length;Z+=3){let P=f[d[Z]];u[P===0?2:P===1||P===14||P===16?1:0].push(d[Z],d[Z+1],d[Z+2])}let p=new Uint32Array(d.length),g=0,x=u.map(Z=>{let P=g*p.BYTES_PER_ELEMENT;return p.set(Z,g),g+=Z.length,[Z.length,P]});e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let Z=0;Z<3;Z++)e.enableVertexAttribArray(Z),e.vertexAttribPointer(Z,Z===2?1:3,Z===2?e.UNSIGNED_BYTE:e.FLOAT,!1,0,Z===2?f.byteOffset:8+Z*12*n);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,p,e.STATIC_DRAW);function m(Z,P){e.activeTexture(e.TEXTURE0+P);let z=e.createTexture();return e.bindTexture(Z,z),e.texParameteri(Z,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(Z,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(Z,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(Z,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),z}e.uniform1i(h("lcd"),0),e.uniform1i(h("studio"),1),e.uniform1i(h("under"),2);let _=h("printed");e.uniform1i(h("printLayer"),3),m(e.TEXTURE_2D,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),m(e.TEXTURE_2D,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),m(e.TEXTURE_2D_ARRAY,1),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA8,256,256,18,0,e.RGBA,e.UNSIGNED_BYTE,s);let v=r.width,w=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,w),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,v,v);let A=()=>{let Z=m(e.TEXTURE_2D,2);e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,v,v);let P=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Z,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,w),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:Z,fb:P}},M=A(),H=A();e.enable(e.DEPTH_TEST),e.clearColor(1,1,1,0),e.uniform1f(l,v),e.viewport(0,0,v,v);let y=Z=>e.drawElements(e.TRIANGLES,x[Z][0],e.UNSIGNED_INT,x[Z][1]);function E(Z,P){e.bindFramebuffer(e.READ_FRAMEBUFFER,Z.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,P),e.blitFramebuffer(0,0,v,v,0,0,v,v,e.COLOR_BUFFER_BIT,e.NEAREST)}let T=h("lean"),b=h("cap"),R=h("tilt"),S=h("transmission"),C=ql(!1),U="ice";e.uniform3fv(S,Yi.ice.trans);function q(Z,P=-1,z="ice",G){if(U!==z){let re=ka(z);e.uniform1i(_,re?1:0),re&&(e.activeTexture(e.TEXTURE3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,re)),e.activeTexture(e.TEXTURE1),C(z,(O,ie)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,O,256,256,1,e.RGBA,e.UNSIGNED_BYTE,ie)),e.activeTexture(e.TEXTURE2),e.uniform3fv(S,Yi[z].trans),U=z}let[F,J,L,Y]=Array.isArray(P)?P:[-1,0,0,0];e.uniformMatrix3fv(T,!1,G||Wl),e.uniformMatrix3fv(R,!1,Xl(J,L,Y)),e.uniform4f(b,(F-1)*.299,J,L,Y),e.uniform2f(c,Math.cos(Z),Math.sin(Z)),e.bindFramebuffer(e.FRAMEBUFFER,M.fb),e.bindTexture(e.TEXTURE_2D,H.tex),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),y(0),E(M,H.fb),e.bindTexture(e.TEXTURE_2D,M.tex),y(1),E(H,M.fb),e.bindTexture(e.TEXTURE_2D,H.tex),y(2),E(M,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}q(0);let W=new Uint8Array(128);e.readPixels(Math.floor(v*.79),Math.floor(v*.425),1,32,e.RGBA,e.UNSIGNED_BYTE,W);let k=0;for(let Z=0;Z<W.length;Z+=4)W[Z+1]>108&&W[Z+2]>140&&k++;if(e.getError()!==e.NO_ERROR||k<16)throw Error("Missing transmission in material preview");return Qt.bind({gl:e,W:v,program:a,a:M,b:H,output:r,transfer:E,pressPose:Pa}),(Z,P,z,G,F)=>{if(e.isContextLost())throw Error("context lost");q(P,z,G,F),Z.width!==v&&(Z.width=Z.height=v);let J=Z.getContext("2d");J.clearRect(0,0,v,v),J.drawImage(r,0,0)}}async function Yl(r){let e=document.createElement("canvas");e.width=e.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let t=X1(),n=fetch("raster.wasm").then(f=>f.arrayBuffer()).then(f=>WebAssembly.compile(f)).catch(()=>null),i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,depth:!1,antialias:!1}),s=Da(),o=await t,a,h;if(i)try{a=Q1(e,i,o,s,r)}catch(f){console.warn(f)}let c=await n,l=()=>{if(!c)throw Error("Software renderer unavailable");return h??=Y1(new WebAssembly.Instance(c).exports,o,s,r)};return a||(a=l()),$s=(f,d,u,p,g)=>{let x=Pa(p);try{a(f,d,p,g,x)}catch(m){console.warn(m),Qt.lost(),a=l(),a(f,d,p,g,x)}Ol(f,x)}}var Na,$l,Jl;function Js(r,e,t=0){if(!$s||!Object.hasOwn(Yi,e))return!1;Na??=document.createElement("canvas"),(e!==$l||t!==Jl)&&($s(Na,t,!1,-1,e),$l=e,Jl=t);let n=r.getContext("2d"),i=r.width;n.clearRect(0,0,i,i),n.drawImage(Na,0,0,i,i);let s=Math.cos(t),o=document.querySelector(".room canvas.scene");return s>.09&&o?.width&&o.height&&!o.closest(".static-room")&&(n.save(),n.translate(i*(.5+.12*Math.sin(t)),i*(.5+.206/3)),n.scale(i*s/3,i/3),n.beginPath(),n.roundRect(-.56,-.484,1.12,.968,.064),n.clip(),n.drawImage(o,-.56,-.484,1.12,.968),n.restore()),!0}var Qs=-.28,j1=2*Math.PI,K1=(r,e)=>Math.atan2(Math.sin(e-r),Math.cos(e-r));function Ql(r,e,t,n){let i=r.querySelector("canvas"),s=r.querySelector("img"),o=e.querySelector("span"),a=r.getRootNode().querySelector("#gesture"),h,c,l,f,d,u,p,g,x;function m(){clearTimeout(d),h&&!f&&(f=requestAnimationFrame(_))}function _(M){if(f=0,!h)return;let H=Math.max(0,Math.min(M-u,70));if(u=M,l){let{from:b,distance:R,time:S,ms:C}=l,U=Math.max(0,Math.min((M-S)/C,1));p=b+R*U*U*(3-2*U),U===1&&(l=null)}else if(!c&&g){let b=Math.exp(-H*.0054);p+=g*(1-b)/.0054,g*=b,Math.abs(g)<8e-5&&(g=0)}let y=!!(l||g||c),E=Math.cos(p)<0,T=Js(i,h.key,p);E!==x&&(x=E,o.textContent=x?"表面を見る":"裏面を見る",T||n(s,h,x)),a.hidden=!T,s.hidden=T,y&&!c?m():(!T||!t&&!E)&&(d=setTimeout(m,T?75:400))}function v(M,H){g=0,t?(p+=M,l=null):l={time:performance.now(),from:p,distance:M,ms:H},m()}function w(){let M=(Math.floor(p/Math.PI+.5)+1)*Math.PI;v(M-p,830)}e.onclick=w,r.onclick=M=>{M.detail||w()},r.onkeydown=M=>{(M.key==="ArrowRight"||M.key==="ArrowLeft")&&(M.preventDefault(),v(M.key==="ArrowLeft"?-Math.PI/6:Math.PI/6,220))},r.onpointerdown=M=>{!M.isPrimary||M.button!==0||(r.setPointerCapture(M.pointerId),c={id:M.pointerId,x:M.clientX,last:M.clientX,time:M.timeStamp,from:p,moved:!1},g=0,l=null)},r.onpointermove=M=>{if(!c||c.id!==M.pointerId)return;let H=M.clientX-c.x;if(!c.moved&&Math.abs(H)<4)return;c.moved=!0;let y=j1/(r.clientWidth*.94);p=c.from+H*y;let E=(M.clientX-c.last)*y/Math.max(8,M.timeStamp-c.time);g=Math.max(-.022,Math.min(.022,.45*g+.55*E)),c.time=M.timeStamp,c.last=M.clientX,m()},r.onpointerup=M=>{if(!c||c.id!==M.pointerId)return;let H=c;if(c=null,!H.moved){w();return}(t||M.timeStamp-H.time>85)&&(g=0),m()},r.onpointercancel=r.onlostpointercapture=M=>{c?.id===M.pointerId&&(g=0,c=null,m())};function A(){cancelAnimationFrame(f),clearTimeout(d),f=0,c=l=h=null,g=0}return{start(M,H){A(),h=M,x=null,i.width=i.height=Math.min(1080,Math.ceil(r.clientWidth*Math.max(2,devicePixelRatio))),s.hidden=!0,u=performance.now(),p=H&&!t?Qs:0,p&&(l={time:u,from:p,distance:-p,ms:720}),_(u)},returnToShelf(){c=null,v(K1(p,Qs),520)},stop:A}}var Wn=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+r+'">'+qn[r]+"</svg>",Xn=r=>r.toLocaleString("ja-JP")+" pt",js=new WeakMap;function jl(r,e){let t=0,n=[350,1100];r.style.opacity="0",delete r.dataset.failed;function i(){r.onload=r.onerror=null}function s(){r.onload===s&&(r.style.opacity="",i())}function o(){if(r.onerror===o){if(t===n.length){r.dataset.failed="1",i();return}setTimeout(()=>{r.onerror===o&&r.isConnected&&(r.src=e)},n[t++])}}r.onload=s,r.onerror=o,r.src=e}function Kl({viewer:r,asset:e,store:t,reduced:n,roomMount:i,spotlight:s}){if(js.has(r))return js.get(r);let o=document.createElement("div");o.dataset.ppShop="1";let a=o.attachShadow({mode:"open"});a.innerHTML=`
 <style>${Xs}
${Zl}
${Pl}</style>
 <dialog class="shop" aria-labelledby="panelTitle">
  <div class="bar">
   <button class="cap" id="back" aria-label="戻る">${Wn("back")}</button>
   <h2 tabindex="-1" id="panelTitle">端末ショップ</h2>
   <button class="cap" id="close" aria-label="閉じる">${Wn("cross")}</button>
  </div>
  <div class="surfaces">
   <section class="content" id="list">
    <nav aria-label="種類">
     <i class="lens"></i><button>カラー</button><button>スペシャル</button><button>所持中</button>
    </nav>
    <div class="wallet ink">${Wn("wallet")}<span>所持ポイント</span><small>（試作）</small><b id="balance"></b></div>
    <div class="grid"></div>
    <small class="warning" hidden></small>
    <button id="reset">試作の購入履歴とポイントをリセット</button>
    <div id="askReset" hidden>
     <p>購入した端末とポイントを最初の状態に戻しますか？</p>
     <div class="keys"><button class="key" id="keep">やめる</button><button class="key" id="restore">リセットする</button></div>
    </div>
   </section>
   <section class="content" id="detail" hidden aria-labelledby="name">
    <div class="stand">
     <div class="stage">
      <button class="big" aria-label="端末を回す" aria-describedby="gesture">
       <canvas></canvas><img alt="" draggable="false" hidden>
      </button>
      <button class="cap" id="left" aria-label="前の端末">${Wn("back")}</button>
      <button class="cap" id="right" aria-label="次の端末">${Wn("next")}</button>
     </div>
     <div class="rotate">
      <small id="gesture">左右にドラッグして回転</small>
      <button id="turn">
       <svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7C-4 9 2 17 12 17s16-8 3-10m3-3-3 3 3 3"/></svg>
       <span>裏面を見る</span>
      </button>
     </div>
     <div class="imprintArea ink">
      <div class="caption">${Wn("device")}<h2 tabindex="-1" id="name"></h2></div>
      <div class="spec"><span id="model"></span><b id="status"></b><b id="price"></b></div>
     </div>
    </div>
    <div class="controls">
     <div id="summary" role="status">
      <p id="message"></p>
      <small id="calculation"></small>
      <small class="warning" hidden></small>
     </div>
     <div class="keys">
      <button class="key" id="cancel">やめる</button>
      <button class="key" id="action"></button>
      <button class="key" id="buy">購入を確定</button>
     </div>
    </div>
   </section>
  </div>
 </dialog>`;let h=document.createElement("button");h.type="button",h.className="pp-shop-key",h.title="端末ショップ",h.setAttribute("aria-label",h.title),h.setAttribute("aria-haspopup","dialog"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 1 0 0 18.4c1.9 0 2.7-1.6 1.6-3.1-1.6-2.3.1-3.9 2.5-3.9h1.8c2.3 0 3.4-1.4 3.4-3.5C21.3 6.2 16.8 2.8 12 2.8Z"/><g fill="currentColor" stroke="none"><circle cx="7.1" cy="12.6" r="1.35"/><circle cx="9.3" cy="8.1" r="1.35"/><circle cx="14.7" cy="7.7" r="1.35"/></g></svg>';let c=document.createElement("style");c.textContent=".pp-shop-key{display:grid;place-items:center;position:absolute;right:3%;bottom:4%;width:44px;height:44px;z-index:3;touch-action:manipulation;background:none;border:none;padding:0;color:var(--mute,#596273);cursor:pointer}.pp-shop-key svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}.viewer:has(.pp-shop-key):not(:has(.stage.open)):not(.in-hand) .inspect{bottom:calc(4% + 45px)}.viewer:has(.stage.open) .pp-shop-key,.viewer.in-hand .pp-shop-key{display:none}html.pp-shop-open{overflow:hidden}",document.head.append(c),document.body.append(o),r.append(h);let l=$=>a.querySelector($),f=l("dialog"),d=l("#list"),u=l(".grid"),p=[...a.querySelectorAll("nav button")],g=l("#detail"),x=l(".big"),m=l("#action"),_=l("#buy"),v=$=>$.focus({preventScroll:!0}),w=($,K)=>e("d"+pi.indexOf($)+"-"+Number(K)+".webp"),A=Ql(x,l("#turn"),n,($,K,ne)=>jl($,w(K,ne))),M=new Map,H=0,y=[],E=null,T=!1,b=!1,R,S,C,U=($,K)=>K.owned.includes($.id),q=($,K)=>K.equipped===$.id?"使用中":U($,K)?"所持中":"";function W($){let K=document.createElement("button");return K.className="pedestal",K.innerHTML=kl($)+`
    <span class="offer ink">
     ${Wn("device")}<span class="offer-state"></span>
     <b>${Xn($.price)}</b>${Wn("next")}
    </span>`,K.onclick=()=>J($),K}function k(){if(!f.open||E)return;let $=y.filter(te=>!M.get(te).dataset.rendered);if(!$.length)return;let K=$.find(te=>M.get(te).querySelector("img").hidden)||$[0],ne=M.get(K),ue=ne.querySelector("canvas"),ye=ne.querySelector("img"),ke=Math.min(420,Math.ceil(ue.offsetWidth*Math.max(2,devicePixelRatio)));if(ue.width=ue.height=ke,Js(ue,K.key,Qs))ne.dataset.rendered="1",ye.hidden=!0;else if((ye.hidden||ye.dataset.failed)&&(ye.hidden=!1,jl(ye,w(K,!1))),!$.some(te=>M.get(te).querySelector("img").hidden)){C=setTimeout(k,500);return}R=requestAnimationFrame(k)}function Z(){let $=t.state();l("#balance").textContent=Xn($.balance);for(let ne of a.querySelectorAll(".warning"))ne.hidden=$.persistent,ne.textContent="保存できないため、変更はこのページを開いている間だけ有効です。";y=Nl.filter(ne=>H===0?!ne.pattern:H===1?ne.pattern:U(ne,$));for(let ne of y){M.has(ne)||M.set(ne,W(ne));let ue=M.get(ne),ye=q(ne,$);ue.dataset.state=ye,ue.querySelector(".offer-state").textContent=ye||"未所持"}let K=y.map(ne=>M.get(ne));(K.length!==u.children.length||K.some((ne,ue)=>ne!==u.children[ue]))&&u.replaceChildren(...K),cancelAnimationFrame(R),clearTimeout(C),E?b||G():R=requestAnimationFrame(k)}function P($){H=$,z(!1),p.forEach((K,ne)=>K.setAttribute("aria-pressed",ne===H)),l(".lens").style.transform="translateX("+H*100+"%)",Z(),d.scrollTop=0}p.forEach(($,K)=>$.onclick=()=>P(K));function z($){l("#reset").hidden=$,l("#askReset").hidden=!$,$&&(l("#keep").focus(),d.scrollTop=d.scrollHeight)}l("#reset").onclick=()=>z(!0),l("#keep").onclick=()=>{z(!1),v(l("#reset"))},l("#restore").onclick=()=>{t.reset(),P(0),v(p[0])};function G($=!1){let K=t.state(),ne=E,ue=U(ne,K),ye=K.equipped===ne.id,ke=ne.price-K.balance;(ue||ke>0)&&(T=!1),l("#name").textContent=ne.name,l("#model").textContent=ne.model,l("#status").textContent=q(ne,K),l("#price").textContent=Xn(ne.price),l("#message").textContent=T?"この端末を購入しますか？":$?"購入しました":!ue&&ke>0?"あと "+Xn(ke)+" 必要です":"",l("#calculation").textContent=T?"購入後の残高　"+Xn(K.balance)+" → "+Xn(K.balance-ne.price):"所持ポイント（試作）　"+Xn(K.balance),m.hidden=T,m.disabled=ye||!ue&&ke>0,m.textContent=ye?"使用中":ue?"着せ替える":Xn(ne.price)+" で購入する",l("#buy").hidden=l("#cancel").hidden=!T,l("#left").hidden=l("#right").hidden=y.length<2||T}m.onclick=()=>{b||!E||(U(E,t.state())?t.equip(E.id).ok?j():G():(T=!0,G(),T&&l("#cancel").focus()))},l("#cancel").onclick=()=>{T=!1,G(),m.focus()},_.onclick=()=>{if(!T||!E||b)return;T=!1;let $=t.buy(E.id);G($.ok),m.focus()};function F($,K=!1){S?.cancel();let ne=M.get($).querySelector(".toy");ne.style.visibility="hidden";let ue=ne.getBoundingClientRect(),ye=x.getBoundingClientRect(),ke=ue.x+ue.width/2-ye.x-ye.width/2,te=ue.y+ue.height/2-ye.y-ye.height/2,le=[{transform:"translate("+ke+"px,"+te+"px) scale("+ue.width/ye.width+") rotate(10deg)"},{transform:"translate(0,-3px) scale(1.014) rotate(-2deg)",offset:.74},{transform:"none"}];n||(K&&(le.reverse(),le[1].offset=.16),S=x.animate(le,{duration:K?600:900,fill:"both",easing:K?"cubic-bezier(.45,0,.14,1)":"cubic-bezier(.18,.62,.24,1)"}))}function J($,K=0){b||(E&&(M.get(E).querySelector(".toy").style.visibility=""),E=$,T=!1,G(),d.inert=!0,g.hidden=!1,g.scrollTop=0,l("#back").style.visibility="",A.start($,!K),K?n||(S?.cancel(),S=x.animate([{opacity:.3,transform:"translateX("+K*42+"px) scale(.96)"},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.74,.24,1)"})):(v(l("#name")),F($)))}function L($){E&&!T&&J(y[(y.indexOf(E)+$+y.length)%y.length],$)}l("#left").onclick=()=>L(-1),l("#right").onclick=()=>L(1);function Y(){b=!1,T=!1;for(let $ of u.querySelectorAll(".toy"))$.style.visibility="";d.classList.remove("returning"),S?.cancel(),S=null,A.stop(),g.hidden=!0,g.inert=!1,g.classList.remove("returning"),d.inert=!1,l("#back").style.visibility="hidden",E=null}let re=Il(a,{trigger:h,asset:e,close:j,roomMount:i,spotlight:s});function O(){if(re.back()||b)return;if(T){l("#cancel").click();return}if(!E){j();return}let $=M.get(E),K=()=>{Y(),Z(),v($.isConnected?$:p[H])};if(n||!$.isConnected){K();return}b=!0;let ne=$.getBoundingClientRect(),ue=d.getBoundingClientRect();(ne.bottom>ue.bottom||ne.top<ue.top)&&(d.scrollTop+=ne.top-ue.top+(ne.height-ue.height)/2),d.classList.add("returning"),g.classList.add("returning"),g.inert=!0,A.returnToShelf(),F(E,!0),S.onfinish=K}l("#back").onclick=O,f.oncancel=$=>{$.preventDefault(),O()},f.onclick=$=>{if($.target!==f)return;let K=f.getBoundingClientRect();($.clientX<K.left||$.clientX>K.right||$.clientY<K.top||$.clientY>K.bottom)&&j()};function ie(){f.open||document.querySelector(":modal")||(Y(),f.showModal(),h.setAttribute("aria-expanded","true"),document.documentElement.classList.add("pp-shop-open"),P(0),v(l("#panelTitle")))}function j(){f.open&&(cancelAnimationFrame(R),clearTimeout(C),re.reset(),f.close(),Y(),document.documentElement.classList.remove("pp-shop-open"),h.setAttribute("aria-expanded","false"),h.isConnected&&v(h))}h.onclick=ie,l("#close").onclick=j;let oe=t.subscribe(()=>{f.open&&Z()}),ce={open:ie,close:j,trigger:h,destroy(){j(),oe(),h.remove(),o.remove(),c.remove(),js.delete(r)}};return js.set(r,ce),ce}function eh({viewport:r,paint:e,reduced:t}){let n=document.createElement("style");n.textContent=Sl,document.head.append(n),Qt.init(e);let i=Bl(window),{trigger:s,close:o}=Kl({viewer:r,store:i,reduced:t,asset:c=>new URL("./shop/"+c,import.meta.url).href});s.classList.add("color-key");let a;function h({equipped:c}){if(a===c)return;a=c;let l=pi.find(f=>f.id===c);r.dataset.shell=l.key,s.setAttribute("aria-description","現在は"+l.name),e()}return h(i.state()),i.subscribe(h),{close:o,watchBalance(c){return c(i.state().balance),i.subscribe(({balance:l})=>c(l))},color:c=>Or(c)??Ul(a,c),enable(c){s.hidden=!c}}}var th=`.hand-lcd,.hardware,.hand-badge,.hand-status{display:none}
dialog.device.playing{background:#f4f5f7;isolation:isolate;font-family:var(--seed);color:#234460;overscroll-behavior:none}
dialog.device.playing::backdrop{background:transparent}
.playing [hidden]{display:none!important}
.playing .close{width:44px;height:44px;z-index:12;top:calc(max(14px,env(safe-area-inset-top)) + 2px);right:max(16px,env(safe-area-inset-right));background:#f8fafdde;box-shadow:inset 1px 1px 1px white,0 3px 13px #29456728,0 1px 1px #2c39532e;border-radius:50%;backdrop-filter:blur(8px);color:#284962}
.playing .close svg{height:23px;width:23px}
body.product dialog.device.playing .turn{width:min(205vw,98dvh);position:relative;isolation:isolate;container-type:inline-size;mix-blend-mode:multiply;touch-action:none;cursor:default;flex:none}
@media(max-aspect-ratio: 7/10){
 body.product dialog.device.playing .turn{width:min(205vw,115dvh);top:clamp(-8dvh,49dvh - 98vw,0px)}
}
.playing .turn:before{content:"";position:absolute;inset:15% 15% 1%;border-radius:50%;background:#384e7519;filter:blur(3.5cqw);transform:translate(2cqw,1cqw);z-index:-1}
.playing .turn>canvas{mix-blend-mode:multiply}
.playing .turn>.room{z-index:1;pointer-events:none;mix-blend-mode:normal}
.playing .turn>.room .voice{font:700 clamp(27px,3.9cqw,38px)/1.36 var(--seed);padding:10px 24px;border-radius:38px;box-shadow:0 4px 13px #78307124,0 0 0 3px var(--speaker)}
.playing .turn:has(.lcd-menu.shown) .voice{visibility:hidden}
.playing .turn>.room .voice:after{width:19px;height:19px;border-width:0 3px 3px 0}
.playing .turn.busy :is(.hand-lcd,.hardware){visibility:hidden}
.playing .turn.busy:after{content:"端末を準備しています";font:700 14px var(--seed);position:absolute;inset:46% 0 auto;text-align:center;color:#374f69}
.playing .hand-lcd{display:block;position:absolute;left:31.3333%;top:40.7333%;width:37.3333%;height:32.2667%;border-radius:5.8%/6.7%;z-index:3;overflow:hidden;touch-action:none}
.touch-room{width:100%;height:100%;cursor:grab;touch-action:none}
.touch-room:active{cursor:grabbing}
/* Bare LCD glyphs. Keep the touch area larger than the artwork. */
.lcd-menu{position:absolute;inset:0;opacity:0;transition:opacity .18s;pointer-events:none;
 display:flex;align-items:flex-end;justify-content:center;--glyph:clamp(17px,2.81cqw,22px)}
.lcd-menu.shown{opacity:1}
.lcd-title{position:absolute;top:1.6%;width:100%;text-align:center;color:#193e59;
 font:700 clamp(10px,1.54cqw,12px)/1.35 var(--seed);letter-spacing:.055em}
.lcd-choice{position:relative;display:grid;place-items:center;flex:0 0 clamp(44px,18.48%,54px);
 height:44px;padding:0;background:none;color:#1a3f56}
/* Below 220px the transparent edge targets extend onto the bezel.
   Pull the ink inwards by the difference between the touch and visual pitch. */
.playing .hand-lcd:has(.lcd-menu.shown){overflow:visible}
.lcd-menu{--inset:max(0px,44px - 7.46667cqw)}
.lcd-choice:nth-of-type(1){--shift:calc(2 * var(--inset))}
.lcd-choice:nth-of-type(2){--shift:var(--inset)}
.lcd-choice:nth-of-type(4){--shift:calc(-1 * var(--inset))}
.lcd-choice:nth-of-type(5){--shift:calc(-2 * var(--inset))}
.lcd-choice svg,.lcd-choice::after{translate:var(--shift,0) 0}
.lcd-menu.shown .lcd-choice{pointer-events:auto}
.lcd-choice svg{position:absolute;bottom:calc(2.64cqw - var(--glyph)/2);width:var(--glyph);height:var(--glyph);fill:currentColor;stroke:none}
.lcd-choice[aria-pressed=false] path:last-child,.lcd-choice[aria-pressed=true] path:first-child{display:none}
.lcd-choice[aria-pressed=true]{color:#133d59}
.lcd-choice[aria-pressed=true]::after{content:"";position:absolute;bottom:.72cqw;width:13px;height:2.5px;background:#dd2a64}
.playing .hardware{display:block;position:absolute;inset:0;pointer-events:none;z-index:4}
.cap-key{position:absolute;pointer-events:auto;top:83.4%;left:40.03333%;width:max(7.8%,44px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;touch-action:none;user-select:none;-webkit-user-select:none}
.cap-key:nth-child(2){left:50%;top:85.66667%}
.cap-key:nth-child(3){left:59.96667%}
.cap-key span{position:absolute;top:calc(50% + 5.65cqw);font:700 clamp(9px,1.4cqw,16px)/1.1 var(--seed);letter-spacing:.085em;color:#133c62;text-shadow:0 1px 2px #ffffffa3;pointer-events:auto}
.cap-key.down span{color:#53264c}
.playing:not(.exhibiting) .turn{animation:breathe-hand 5.6s ease-in-out infinite;animation-delay:.72s}
@keyframes breathe-hand{0%,100%{translate:0 0}50%{translate:0 -3px}}
.playing.exhibiting .turn{visibility:hidden;animation:none}
.playing .hand-badge{display:flex;gap:7px;background:#f6f8faef;box-shadow:var(--lift);border-radius:30px;font-weight:700;font-size:14px;min-height:44px;padding:12px 20px;flex:none}
.hand-badge svg{width:17px;height:17px}
.playing .hand-badge{position:absolute;z-index:5;top:max(16px,env(safe-area-inset-top));left:max(14px,env(safe-area-inset-left));box-shadow:0 2px 9px #25396420}
.hand-status:not(:empty){display:block;z-index:6;position:absolute;bottom:10%;background:#234563ef;color:white;border-radius:40px;padding:8px 15px;font-size:13px}
@media(prefers-reduced-motion:reduce){.playing *{transition:none!important;animation:none!important}}
/* The zoomed shell stays in the same page. Header, plate and tabs remain live. */
body.product:has(.in-hand):not(:has(dialog:modal)){overflow-x:clip;overflow-y:auto}
body.product .viewer{--case-width:clamp(164cqw,calc((100svh - 49cqw - 140px)/.655),204cqw);--case-height:calc(var(--case-width)*.655);padding-bottom:0;transition:padding-bottom .93s cubic-bezier(.4,0,.24,1)}
body.product .viewer.in-hand:not(.returning){padding-bottom:calc(var(--case-height) - 86.38498cqw);transition:padding-bottom 1.09s cubic-bezier(.42,0,.18,1)}
.in-hand .stage,.in-hand .inspect{visibility:hidden;pointer-events:none}
body.product .viewer dialog.device.playing{position:absolute;inset:0 auto auto 0;width:100%;height:var(--case-height);margin:0;overflow:visible;background:transparent;display:block;pointer-events:none;z-index:2}
body.product .viewer dialog.device.playing .turn{position:absolute;top:calc(var(--case-height) - var(--case-width)*.97);left:calc((100% - var(--case-width))*.5);width:var(--case-width);mix-blend-mode:multiply}
body.product .viewer .playing :is(.close,.hand-lcd,.hand-badge){pointer-events:auto}
body.product .viewer .playing .close{top:10px;right:12px;width:40px;height:40px;background:#fafcffed}
body.product .viewer .hand-badge{top:10px;left:12px;min-height:40px}
body.product .viewer .hand-status{left:50%;transform:translateX(-50%);white-space:nowrap}
body.product .viewer .playing .turn{animation-delay:1.09s}
body.product .viewer .playing .turn:has(.down){animation-play-state:paused}
body.product .viewer .playing .cap-key{--cap-stroke:0;overflow:visible;box-shadow:none;background:transparent}
body.product .viewer .cap-key>i{position:absolute;border-radius:50%;width:5.38cqw;height:5.38cqw;left:50%;top:50%;transform:translate(-50%,-50%) translateY(calc(var(--cap-stroke,0)*.22cqw)) scale(calc(1 - var(--cap-stroke,0)*.035));background:transparent;box-shadow:inset var(--shade-x,.1cqw) var(--shade-y,.35cqw) .87cqw #28092f9e,inset -.08cqw -.15cqw .4cqw #5719516b;opacity:var(--cap-stroke,0);transition:none;pointer-events:none}
body.product .viewer .cap-key span{top:calc(50% + 5.38cqw);font-size:clamp(9px,1.6cqw,15px);text-shadow:0 1px 3px #fff;pointer-events:none}
body.product .viewer .cap-key.down span{color:#133c62}
/* Keep the wall's horizontal clip during zoom. The 164–204cqw turntable
   must not enlarge the page, but the shell can still rise above the viewer. */
body.product:has(.in-hand) header{z-index:5}
body.product .viewer.in-hand .playing .turn:before{inset:30% 21% 2%;filter:blur(2cqw)}
body.product .viewer .playing.exhibiting .turn{visibility:hidden}
@media(prefers-reduced-motion:reduce){body.product .viewer,body.product .viewer.in-hand:not(.returning){transition:none}}
/* Back the small legends with white ink over the guests' shell prints. */
body.product .viewer .playing.guest .cap-key span{paint-order:stroke fill;-webkit-text-stroke:.22cqw #fffefaed}

/* Motion belongs to the mesh. Only the LCD overlays, key hit targets and
   contact shadow follow its projection. Keep the zoom and wall untouched. */
.playing .turn[data-lean]>.room{translate:var(--lean-offset);rotate:var(--lean-roll)}
.playing .turn[data-lean]>.hand-lcd{transform:var(--lean-screen)}
.playing .turn[data-lean]>.hardware{transform-origin:50% 57.666667%;transform:var(--lean-keys)}
.playing .turn[data-lean]:before{translate:var(--lean-shade);rotate:var(--lean-roll)}
`;var Ut=(r,e,t)=>"M"+(r-t)+" "+e+"a"+t+" "+t+" 0 1 0 "+2*t+" 0a"+t+" "+t+" 0 1 0 "+-2*t+" 0Z",hn=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"q"+i+" 0 "+i+" "+i+"v"+(n-2*i)+"q0 "+i+" "+-i+" "+i+"h"+(2*i-t)+"q"+-i+" 0 "+-i+" "+-i+"v"+(2*i-n)+"q0 "+-i+" "+i+" "+-i+"Z",nh=Object.fromEntries(Object.entries(Ti).map(([r,e])=>[r,e.line]));Object.assign(nh,{mail:hn(2,4.5,20,15,3.6)+"M2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6",home:"M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z",heart:"M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z",device:"M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2"+hn(8,9,8,6,1.6)+"M9 18h.1m2.9 0h.1m2.9 0h.1",settings:"M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5"+Ut(9,7,3)+Ut(15,17,3),people:Ut(8.5,7.5,4)+"M2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20",room:"M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21",bell:"M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21",sharing:"M7 10V7a5 5 0 0 1 10 0V10"+hn(4,10,16,11,3)+"M12 14v2.5",reply:"M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z",edit:"M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10",photo:hn(2,4,20,16,3)+"M2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2",pin:"M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22Z"+Ut(12,10,2.7),train:hn(4,2.6,16,16.4,5)+"M4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3",cat:"M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"});var t0={mail:hn(2,5,20,14,1)+"M2.65 5.8 11.3 12.55Q12 13.1 12.7 12.55L21.35 5.8",home:"M1.5 11.1 12 2.7 22.5 11.1M4.4 8.8V21H10V14H14V21H19.6V8.8",date:hn(3,4.5,18,16.5,1.4)+"M7.7 1.7V7M16.3 1.7V7M3 9.7H21M6.6 13.6H9M10.8 13.6H13.2M15 13.6H17.4M6.6 17.3H9M10.8 17.3H13.2",heart:"M12 20.6 3.9 12.5A5.15 5.15 0 0 1 11.2 5.2L12 6 12.8 5.2A5.15 5.15 0 0 1 20.1 12.5Z",device:"M12 4.4C7.8 4.4 3.7 11.1 3.7 15.1C3.7 24.3 20.3 24.3 20.3 15.1C20.3 11.1 16.2 4.4 12 4.4ZM13.5 4.6Q14.3 2.9 16.2 2.2"+hn(7.8,9.4,8.4,5.4,.7)+"M8 17.9h1.8m1.3 0h1.8m1.3 0H16",room:"M2.5 7.5 12 2.7 21.5 7.5V16.6L12 21.4 2.5 16.6ZM2.5 7.5 12 12.3 21.5 7.5M12 12.3V21.4M12 2.7V7.7",settings:"M2 7H6.4M11.6 7H22M2 17H12.4M17.6 17H22"+Ut(9,7,2.6)+Ut(15,17,2.6),cat:"M2.2 14 5.3 3H6.7L10 8H14L17.3 3H18.7L21.8 14Q22 17 19 19Q16.6 20.7 12 20.7T5 19Q2 17 2.2 14ZM7.6 12.4v3.1m8.8-3.1v3.1M10 16.5Q11 18 12 16.5Q13 18 14 16.5",people:Ut(8,7.5,3.6)+"M2 21V19A5 5 0 0 1 7 14H9A5 5 0 0 1 14 19V21ZM15 4A3.6 3.6 0 0 1 15 11.2M16 14H17Q22 14 22 19V21H17",user:Ut(12,7.4,4.2)+"M4.5 21V19Q4.5 14.2 12 14.2Q19.5 14.2 19.5 19V21Z",pin:"M12 22 6.2 14A7.2 7.2 0 1 1 17.8 14Z"+Ut(12,9.65,2.65),train:hn(4,2.5,16,16,3)+"M4 6.5H20M4 12H20M12 6.5V12M7 15.3H9.3M14.7 15.3H17M8 18.5 5 22M16 18.5 19 22",wallet:"M20 7V3.5H4.75A1.75 1.75 0 0 0 3 5.25V19Q3 20.5 4.5 20.5H21V7H4.75A1.75 1.75 0 0 1 3 5.25M21 11H17A2.75 2.75 0 0 0 17 16.5H21",ticket:"M2 5H22V9.5A2.5 2.5 0 0 0 22 14.5V19H2V14.5A2.5 2.5 0 0 0 2 9.5ZM14.5 5V8M14.5 10.5V13.5M14.5 16V19",bell:"M12 1.6V4M3 17.5 5.8 14.7V10.2a6.2 6.2 0 0 1 12.4 0V14.7L21 17.5ZM9.5 20A2.56 2.56 0 0 0 14.5 20",sharing:hn(4.3,10,15.4,11,1)+"M7.4 10V7A4.6 4.6 0 1 1 16.6 7V10M12 13.5V17.5",photo:hn(2,4.5,20,15,1.3)+"M2 17 8 11 13.4 16.4 16.7 13.1 22 18.4"+Ut(15.4,9,1.1),book:"M2 4H8.5Q11 4 12 6Q13 4 15.5 4H22V19H15.5Q13 19 12 21Q11 19 8.5 19H2ZM12 6V21",chat:"M2 3H16V13H9L5 16.5V13H2ZM10 16V18H16L20 21.5V18H22V8H19",reply:"M2 11.5 10 4.5V8.2H12.5Q21 8.2 21 17V19.6Q17.7 14.8 12.5 14.8H10V18.5Z",edit:"M3 21V16.6L16.7 2.9Q17.3 2.3 17.9 2.9L21.1 6.1Q21.7 6.7 21.1 7.3L7.4 21ZM14.2 5.4 18.6 9.8M3 16.6 7.4 21",zoom:Ut(10,10,7.35)+"M15.2 15.2 21.8 21.8M6.1 10H13.9M10 6.1V13.9",trash:"M2 6.5H22M8.5 6.5V3H15.5V6.5M5 6.5 6 21H18L19 6.5M10 10V17.5M14 10V17.5",eye:"M2 12Q6.2 4.8 12 4.8T22 12Q17.8 19.2 12 19.2T2 12Z"+Ut(12,12,3.4),external:"M12 4H3.5V20.5H20V12M14 3H21V10M21 3 10.5 13.5",check:"M3.5 12 9.4 17.9 20.5 6.8",plus:"M12 3.5V20.5M3.5 12H20.5",minus:"M3.5 12H20.5",cross:"M5 5 19 19M5 19 19 5",back:"M15.7 4.5 8.2 12 15.7 19.5",next:"M8.3 4.5 15.8 12 8.3 19.5",stack:"M2 7.6 12 2.6 22 7.6 12 12.6ZM2 12 12 17 22 12M2 16.4 12 21.4 22 16.4",clock:Ut(12,12,9.2)+"M12 5.8V12L16.8 14.8"},Nt=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"l"+i+" "+i+"v"+(n-2*i)+"l-"+i+" "+i+"h"+(2*i-t)+"l-"+i+" -"+i+"v"+(2*i-n)+"Z",n0={mail:Nt(2,5,20,14,1)+"M3 6 10 12H14L21 6",home:"M2 11 11 3H13L22 11M5 9V21H10V15H14V21H19V9",date:Nt(3,5,18,16,2)+"M8 2V7M16 2V7M3 10H21M7 14H9M11 14H13M15 14H17M7 17.5H9M11 17.5H13M15 17.5H17",heart:"M12 21 2 11V7L5 4H9L12 7 15 4H19L22 7V11Z",device:"M10 5H14L17 8 20 14V18L17 21H7L4 18V14L7 8ZM13 5 16 2H18M8 10H16V15H8ZM8 18H10M11 18H13M14 18H16",room:"M2 8 11 3H13L22 8V16L13 21H11L2 16ZM2 8 11 13H13L22 8M12 13V21M12 3V8",settings:"M2 7H6M12 7H22M2 17H12M18 17H22"+Nt(6,4,6,6,2)+Nt(12,14,6,6,2),cat:"M2 13 5 3H7L10 8H14L17 3H19L22 13V17L18 21H6L2 17ZM7 12V15M17 12V15M10 16V17H14V16",people:Nt(5,4,7,7,2)+"M2 21V18L6 14H11L15 18V21ZM15 4H18L20 6V9L18 11H15M16 14H18L22 18V21H18",user:Nt(8,3,8,8,2.5)+"M4 21V18L8 14H16L20 18V21Z",pin:"M12 22 5 13V7L9 3H15L19 7V13Z"+Nt(9.5,7.5,5,5,1),train:Nt(4,3,16,16,3)+"M4 11H20M8 7H16M7 15H9M15 15H17M8 19 5 22M16 19 19 22",wallet:"M19 7V3H5L3 5V19L5 21H21V7H5L3 5M21 11H16L14 13V15L16 17H21",ticket:"M2 5H22V9L20 11V13L22 15V19H2V15L4 13V11L2 9ZM14 5V8M14 11V13M14 16V19",bell:"M12 2V5M3 18V17L6 14V9L10 5H14L18 9V14L21 17V18ZM10 21H14",sharing:Nt(4,10,16,11,2)+"M7 10V6L10 3H14L17 6V10M12 14V18",photo:Nt(2,4,20,16,2)+"M2 17 8 11 13 16 16 13 22 19M14 9H17",book:"M2 4H9L12 6 15 4H22V19H15L12 21 9 19H2ZM12 6V21",chat:"M2 5 4 3H14L16 5V11L14 13H8L4 17V13H2ZM10 16 12 18H16L20 22V18H22V10L20 8H19",reply:"M2 11 10 4V8H15L19 10 22 15V20L17 16 14 15H10V19Z",edit:"M3 21V16L16 3H18L21 6V8L8 21ZM14 5 19 10",zoom:Nt(3,3,14,14,4)+"M15 15 22 22M6 10H14M10 6V14",trash:"M2 6H22M8 6V3H16V6M5 6V19L7 21H17L19 19V6M10 10V17M14 10V17",eye:"M2 12 9 5H15L22 12 15 19H9Z"+Nt(9,9,6,6,2),external:"M12 5H5L3 7V19L5 21H18L20 19V12M14 3H21V10M21 3 10 14",check:"M3 12 9 18 21 6",plus:"M12 3V21M3 12H21",minus:"M3 12H21",cross:"M5 5 19 19M5 19 19 5",back:"M16 5H14L7 12 14 19H16",next:"M8 5H10L17 12 10 19H8",stack:"M2 8 10 3H14L22 8 14 13H10ZM2 12 10 17H14L22 12M2 16 10 21H14L22 16",clock:Nt(3,3,18,18,5)+"M12 6V12L16 16"},ih={a:nh,b:t0,c:n0};for(let r of Object.values(ih))r.like=r.heart;var e3=Object.keys(Ti);function i0(r,e){if(e==="lcd")return'<path d="'+Ti[r][24]+'" fill="currentColor" stroke="none"/>';let t=ih[e];if(!t?.[r])throw Error("Missing "+e+"/"+r);let n={a:1.7,b:1.85,c:2}[e];return'<path fill="'+(r==="like"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="'+(e==="a"?"round":"butt")+'" stroke-linejoin="round" d="'+t[r]+'"/>'}function rh(r,e,t=24){return'<svg viewBox="0 0 24 24" width="'+t+'" height="'+t+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+i0(r,e)+"</svg>"}var sh=`/* Project about the same LCD centre as the handheld (40.7333% + 32.2667% / 2). */
body.product .viewer .playing[data-communicating] .turn{
 animation-play-state:paused;transform-origin:50% 56.8667%;pointer-events:none
}
.playing[data-communicating] .turn>*{pointer-events:none!important}
.playing[data-communicating] .turn>.voice,.playing[data-communicating] .voice{visibility:hidden}
.playing[data-communicating]>.turn{z-index:2}
.playing[data-communicating]>.close,.playing[data-communicating]>.hand-badge{z-index:8}
.lcd-departure{position:absolute;inset:-100px 0 -12px;z-index:1;pointer-events:none;overflow:hidden;mask-image:linear-gradient(#000 calc(100% - 85px),transparent 100%);mask-size:100% calc(100% + 96px);mask-repeat:no-repeat;isolation:isolate}
.lcd-departure .hand-lcd .lcd-grid{display:grid;place-content:center;position:absolute;inset:0;background:radial-gradient(#2953700e .6px,transparent .9px) 0 0/3px 3px,#f4f6f8;box-shadow:inset 0 2px 9px #16365526}
.lcd-departure .turn:before{display:none}
.playing[data-communicating]>.turn>canvas{filter:drop-shadow(8px 15px 12px #18345222) drop-shadow(26px 36px 24px #1f365722)}
.playing[data-communicating]>.turn{animation:none!important}

.lcd-source{position:absolute;inset:100px 0 12px}
`;var oh="cubic-bezier(.42,0,.18,1)",Fa=870,Ks=Fa+1090,Ua=r=>ti.find(e=>e.id===r&&e.id!==0&&!e.owner&&!e.invited&&rr(e)),ah=r=>r.focus({preventScroll:!0});function ch({detail:r,body:e,panel:t,pad:n,badge:i,reduced:s,change:o,ready:a}){let h=document.createElement("style");h.textContent=sh,document.head.append(h);let c=t.querySelector(".lcd-picker"),l,f=!1,d,u,p=[],g=(y,E,T)=>{let b=y.animate(E,{duration:T,fill:"both",id:"communication"});return p.push(b),b};function x(){f=!1,cancelAnimationFrame(d);for(let y of p)y.onfinish=null,y.cancel();p.length=0,u?.remove(),u=null,r.removeAttribute("data-communicating"),i.removeAttribute("aria-label"),e.inert=!1}function m(){x(),l=null}function _(){if(!l)return;let{restore:y}=l;m(),o(0),c.hidden=!1,n.inert=!0,y(),s||e.animate([{opacity:.45},{opacity:1}],{duration:180,easing:"ease-out"})}function v(){let y=document.createElement("div"),E=document.createElement("div");y.className="lcd-departure",E.className="lcd-source",y.inert=!0,y.setAttribute("aria-hidden","true");let T=e.cloneNode(!0),b=e.querySelectorAll("canvas");T.querySelectorAll("[id]").forEach(S=>S.removeAttribute("id")),T.querySelectorAll("canvas").forEach((S,C)=>{S.getContext("2d").drawImage(b[C],0,0)});let R=document.createElement("div");return R.className="lcd-grid",T.querySelector(".hand-lcd").append(R),E.append(T),y.append(E),r.append(y),u=y,{source:T,grid:R}}function w(y){if(y===l){if(!Ua(y.demoId)){_();return}x(),o(y.demoId),ah(e)}}function A(y){if(l!==y)return;if(!Ua(y.demoId)){_();return}if(s){c.hidden=!0,n.inert=!1,w(y);return}let{source:E,grid:T}=v();c.hidden=!0,n.inert=!1,o(y.demoId),r.setAttribute("data-communicating",""),i.lastChild.textContent=" 取り消す",i.setAttribute("aria-label","通信を取り消す"),ah(i);let b=r.clientHeight/e.offsetWidth,R=Math.min(.48,b*.658),S=Math.max(1.86,b/.239);g(u,[{maskPosition:"0px 0px"},{maskPosition:"0px -96px"}],200),g(E.querySelector(":scope > canvas"),[{opacity:1},{opacity:0}],465),g(E.querySelector(".hardware"),[{opacity:1},{opacity:0}],185),g(E,[{transform:"scale(1)",easing:oh},{transform:"scale("+S+")"}],845),g(T,[{opacity:0},{opacity:1}],235),g(u,[{opacity:1},{opacity:1,offset:.54},{opacity:0}],Fa);let C=g(e,[{transform:"scale(.19)",opacity:0},{transform:"scale(.19)",opacity:0,offset:175/Ks,easing:"cubic-bezier(.33,.04,.16,1)"},{transform:"scale(.305)",opacity:1,offset:432/Ks,easing:"cubic-bezier(.22,.68,.18,1)"},{transform:"scale("+R+")",opacity:1,offset:Fa/Ks,easing:oh},{transform:"scale(1)",opacity:1}],Ks);C.onfinish=()=>w(y)}function M(y){if(l||y.panel!==t||!Ua(y.demoId)||!c||c.hidden||c.dataset.key!=="people"||!r.open){y.restore();return}l=y,f=!0,e.inert=!0;let E=()=>{if(y===l){if(!a()){d=requestAnimationFrame(E);return}A(y)}};s?E():d=requestAnimationFrame(E)}let H;return c.addEventListener("pointerdown",y=>{y.isPrimary&&c.dataset.key==="people"&&(H={id:y.pointerId,x:y.clientX,y:y.clientY,button:y.target.closest("button")})}),c.addEventListener("pointermove",y=>{H?.id===y.pointerId&&Math.hypot(H.x-y.clientX,H.y-y.clientY)>8&&(H=null)}),c.addEventListener("pointercancel",()=>H=null),c.addEventListener("click",y=>{if(c.dataset.key!=="people")return;let E=H;H=null,(y.pointerType||y.detail)&&E?.button!==y.target.closest("button")&&(y.preventDefault(),y.stopImmediatePropagation())},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&f&&_()}),{open:M,stop:m,back:_,get busy(){return f}}}var lh=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Ti[r][24]+'"/></svg>',mi=[["mail","お手紙"],["book","本棚"],["heart","ふれあい"],["people","通信"],["wallet","おさいふ"]],s0=["SELECT","ENTER","BACK"];function Ba({detail:r,canvas:e,large:t,room:n,stage:i,reduced:s,paint:o,tap:a,hello:h,turn:c,face:l}){let f=document.createElement("style");f.textContent=th,document.head.append(f);let d=r.querySelector(".turn"),u=r.querySelector(".close"),p=(I,X,se,Ee="")=>{let Te=document.createElement(X);return Te.className=se,Te.innerHTML=Ee,I.append(Te),Te},g=p(d,"div","hand-lcd"),x=p(g,"button","touch-room");x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転");let m=p(g,"div","lcd-menu"),_=p(m,"span","lcd-title");_.setAttribute("aria-live","polite");let v=mi.map(([I,X],se)=>{let Ee=p(m,"button","lcd-choice",Fr(I));return Ee.dataset.item=I,Ee.setAttribute("aria-label",X),Ee.onclick=()=>{E&&!b&&!S&&Ve.menu(),y=se,ne()},Ee}),w=p(d,"div","hardware"),A=s0.map((I,X)=>{let se=p(w,"button","cap-key",'<i aria-hidden="true"></i><span>'+I+"</span>");return se.setAttribute("aria-label",I+"　"+["選択","決定","戻る"][X]),se}),M=p(r,"button","hand-badge"),H=p(r,"span","hand-status");H.setAttribute("role","status");let y=0,E=!1,T=-1,b=0,R=!1,S=!1,C,U,q,W=0,k,Z,P,z,G=i.parentElement,F=eh({viewport:G,paint:o,reduced:s}),J=bc(g,F.watchBalance,lh,()=>ie(y)),L=wc({panel:g,pixel:lh,body:d,back:()=>ie(y),proceed:()=>ne(!0)}),Y=r.getAttribute("aria-label");function re(I){H.textContent=I,clearTimeout(z),z=setTimeout(()=>{H.textContent=""},1800)}function O(){L.close(),J.close(),x.inert=!1,clearTimeout(C),R=!1,m.classList.remove("shown"),m.inert=!0,m.setAttribute("aria-hidden","true")}function ie(I=0){!E||b||S||((J.visible||L.visible)&&(L.close(),J.close(),x.inert=!1,d.focus({preventScroll:!0})),y=I,R=!0,m.inert=!1,m.setAttribute("aria-hidden","false"),m.classList.add("shown"),_.textContent=mi[I][1],v.forEach((X,se)=>X.setAttribute("aria-pressed",String(se===I))),clearTimeout(C),C=setTimeout(()=>{m.contains(document.activeElement)||O()},4100))}m.addEventListener("focusout",()=>{R&&ie(y)});let j=0;function oe(){j&&c(-j),j=0}let ce=ch({detail:r,body:d,panel:g,pad:x,badge:M,reduced:s,change:$,ready:()=>T<0&&!d.hasAttribute("data-lean")});ei.people=ce.open;function $(I){let X=ti.find(Ee=>Ee.id===I);if(I&&!X)return;let se=X?.name??"Nebula";oe(),b=I,k=null,r.classList.toggle("guest",I!==0),M.innerHTML=rh("back","a",18)+se+"の端末　・　閲覧中",M.hidden=!I,r.setAttribute("aria-label",se+"の端末"),x.setAttribute("aria-label",I?"閲覧のみ、ドラッグで部屋を回転":"液晶をタップでメニュー、ドラッグで部屋を回転"),o()}M.onclick=I=>{I.isTrusted&&(b||ce.busy)&&Ve.menu(),ce.back()},document.querySelector("#family nav")?.addEventListener("click",I=>{(b||ce.busy||L.visible)&&I.target.closest("button")&&Se()});function K(I,X){return!E||b||S||(O(),y=I,!L.open(mi[I],X))?!1:(L.visible&&(clearTimeout(P),k=null,x.inert=!0),!0)}function ne(I=!1){if(!(!E||b||S)){if(!I&&y<4){if(K(y))return}else O();if(y===0){let X=document.querySelectorAll("#family nav button")[1];X&&Se(()=>{X.click(),document.querySelector("#family").scrollIntoView({behavior:s?"instant":"smooth",block:"start"})})}else if(y===1){let X=document.querySelector(".read-shelf");X&&X.click()}else y===2?(h(),Ve.hello()):mi[y][0]==="people"?K(3):mi[y][0]==="wallet"&&(clearTimeout(P),k=null,x.inert=!0,J.open(),d.focus({preventScroll:!0}))}}function ue(I){let X={receive:0,read:1,check:3}[I];return X===void 0||b||L.visible||J.visible?!1:(y=X,ne(!0),!0)}function ye(I){if(!(!E||S)){if(clearTimeout(P),ce.busy){I===2&&ce.back();return}if(b){I===2?ce.back():re("閲覧のみ　・　BACKで端末選択へ");return}if(L.visible){L.action(I);return}if(J.visible){ie(I===0?(y+1)%mi.length:y);return}if(I===2){R?O():Se();return}if(I===0){ie(R?(y+1)%mi.length:0);return}R?ne():ie()}}let ke=null,te=null,le=0,N=0,Q=0,ve=0,xe=0,Ce=()=>T<0?-1:[T,le,N,Q,!s];function Re(I){le=I,T>=0&&A[T].style.setProperty("--cap-stroke",Math.max(0,I)),o()}function Le(I,X,se){cancelAnimationFrame(xe);let Ee=performance.now(),Te=le;if(s){Re(I),se?.();return}function De(Ue){let Be=Math.max(0,Math.min(1,(Ue-Ee)/X)),D=I?1-(1-Be)**3*(1+1.4*Be):1-Math.exp(-6.7*Be)*(Math.cos(8.25*Be)+6.7/8.25*Math.sin(8.25*Be));Re(Be===1?I:Te+(I-Te)*D),Be<1?xe=requestAnimationFrame(De):se?.()}xe=requestAnimationFrame(De)}let be;function pe(I,X){return X.clientX>=I.left&&X.clientX<=I.right&&X.clientY>=I.top&&X.clientY<=I.bottom}function Ie(I,X){let{r:se,radius:Ee}=be,Te=X?(X.clientX-se.left-se.width/2)/Ee:0,De=X?(X.clientY-se.top-se.height/2)/Ee:0,Ue=Math.max(1,Math.hypot(Te,De));N=Te/Ue,Q=De/Ue,I.style.setProperty("--shade-x",N*.25+.1+"cqw"),I.style.setProperty("--shade-y",Q*.22+.35+"cqw")}function we(I,X){!E||S||(clearTimeout(U),clearTimeout(P),T!==I&&(T>=0&&A[T].style.removeProperty("--cap-stroke"),le=0),clearTimeout(C),T=I,ve=performance.now(),be={r:A[I].getBoundingClientRect(),radius:d.offsetWidth*.026},Ie(A[I],X),Ve.begin(I,N,Q),A.forEach((se,Ee)=>se.classList.toggle("down",I===Ee)),s||navigator.vibrate?.(8),Re(Math.max(.14,le)),Le(1,120))}function ge(I=!1){if(I&&Ve.cancel(),ke=null,te=null,be=null,clearTimeout(U),T<0)return;let X=()=>{A[T]?.style.removeProperty("--cap-stroke"),T=-1,le=0,o()};if(A.forEach(Ee=>Ee.classList.remove("down")),I){cancelAnimationFrame(xe),X();return}let se=s?0:Math.max(0,96-(performance.now()-ve));se?U=setTimeout(()=>Le(0,320,X),se):Le(0,320,X)}function me(I,X){Ve.end(X,s),ge(),X?ye(I):R&&ie(y)}function fe(){(ke!==null||te!==null||T>=0)&&ge(!0),k=null,R&&ie(y)}A.forEach((I,X)=>{I.onpointerdown=se=>{!se.isPrimary||se.button!==0||ke!==null||te!==null||k||S||(se.preventDefault(),ke=se.pointerId,I.setPointerCapture(ke),we(X,se))},I.onpointermove=se=>{T!==X||ke!==se.pointerId||!pe(be.r,se)||(Ie(I,se),o())},I.onpointerup=se=>{T!==X||ke!==se.pointerId||me(X,pe(be.r,se)||pe(I.getBoundingClientRect(),se))},I.onlostpointercapture=I.onpointercancel=se=>{ke===se.pointerId&&fe()},I.oncontextmenu=se=>se.preventDefault(),I.onclick=se=>{!se.pointerType&&se.detail===0&&ke===null&&te===null&&!k&&(we(X),me(X,!0))}}),window.addEventListener("blur",fe),document.addEventListener("visibilitychange",()=>{document.hidden&&fe()}),r.addEventListener("focusout",I=>{te!==null&&!r.contains(I.relatedTarget)&&fe()}),x.onpointerdown=I=>{!I.isPrimary||I.button!==0||ke!==null||te!==null||k||S||(clearTimeout(P),x.setPointerCapture(I.pointerId),k={id:I.pointerId,x:I.clientX,y:I.clientY,last:I.clientX,moved:!1})},x.onpointermove=I=>{if(k?.id===I.pointerId&&(Math.hypot(k.x-I.clientX,k.y-I.clientY)>6&&(k.moved=!0),k.moved)){let X=(I.clientX-k.last)*Math.PI*2/x.clientWidth;b&&(j+=X),b||O(),c(X),k.last=I.clientX}},x.onpointerup=I=>{if(k?.id!==I.pointerId)return;let X=k;if(k=null,!X.moved){if(b){re("左右にドラッグで部屋を回転");return}if(a(I)){L.visible||O();return}R?O():ie()}},x.onlostpointercapture=x.onpointercancel=I=>{k?.id===I.pointerId&&(k=null)},x.onclick=I=>{!I.pointerType&&I.detail===0&&ke===null&&te===null&&!k&&(b?re("左右にドラッグで部屋を回転"):ie())},r.addEventListener("keydown",I=>{if(!E||S||I.altKey||I.metaKey||I.ctrlKey)return;if(ce.busy){I.key==="Backspace"&&(I.preventDefault(),I.repeat||ce.back());return}if(b&&(I.key==="ArrowLeft"||I.key==="ArrowRight")){I.preventDefault();let se=I.key==="ArrowLeft"?-.19:.19;j+=se,c(se);return}let X={ArrowLeft:0,ArrowRight:0,Backspace:2}[I.key];if(I.key==="Enter"||I.key===" ")if(A.includes(I.target))X=A.indexOf(I.target);else if(I.target===d||I.target===x)X=1;else return;X!==void 0&&(I.preventDefault(),!(I.repeat||ke!==null||te!==null||k)&&(te=I.key,we(X)))}),r.addEventListener("keyup",I=>{te!==I.key||T<0||(I.preventDefault(),me(T,!0))}),document.addEventListener("keydown",I=>{if(!(!E||I.key!=="Escape"||I.defaultPrevented||document.querySelector(":modal")||I.composedPath().some(X=>X.matches?.(":modal")))){if(I.repeat){I.preventDefault();return}I.preventDefault(),fe(),ye(2)}});let V="cubic-bezier(.42,0,.18,1)";function he(){let I=i.getBoundingClientRect(),X=r.getBoundingClientRect(),se=.95*I.height/d.offsetWidth,Ee=I.left+I.width/2-(X.left+X.width/2),Te=I.top+.475*I.height-(X.top+d.offsetTop+d.offsetHeight/2),De=e.style.transform.match(/rotate\(([-.0-9]+)deg/);return"translate("+Ee+"px,"+Te+"px) rotate("+(De?.[1]||13)+"deg) scale("+se+")"}function Me(I){W=I,E=!0,S=!1,y=0,G.append(r),r.classList.add("playing"),r.setAttribute("aria-label","Nebulaの端末"),G.classList.add("in-hand"),i.inert=!0,r.show(),d.focus({preventScroll:!0}),u.hidden=!1,M.hidden=!0,O(),Z=he(),q=d.animate([{transform:Z},{transform:"translate(0,0) rotate(0deg) scale(1)"}],{duration:s?0:1090,easing:V}),P=setTimeout(()=>{!b&&!R&&ie()},s?0:1100)}function Se(I){if(S||!E)return;ce.stop(),O(),clearTimeout(P),(ke!==null||te!==null)&&fe(),S=!0,b&&(oe(),b=0,u.hidden=!1,M.hidden=!0,d.inert=!1,r.classList.remove("guest"),o());let X=getComputedStyle(d).transform;q?.cancel(),G.classList.add("returning"),l(W,!0);let se=d.animate([{transform:X},{transform:he()}],{duration:s?0:930,easing:"cubic-bezier(.4,0,.24,1)",fill:"forwards"});se.onfinish=()=>{S&&(se.cancel(),r.close(),Pe(),I&&I())}}function Pe(){E&&(ce.stop(),clearTimeout(P),clearTimeout(z),O(),ge(!0),q?.cancel(),G.classList.remove("in-hand","returning"),i.inert=!1,document.body.append(r),oe(),x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転"),H.textContent="",S=E=!1,k=null,b=0,u.hidden=!1,M.hidden=!0,d.inert=!1,r.classList.remove("playing","guest"),r.setAttribute("aria-label",Y),l(W),location.hash==="#play"&&history.replaceState(null,"","#device"))}u.hidden=!1,M.hidden=!0,O();function Fe(I=b){return{visitor:I,createInteriors:Sc,finish:Or(I)}}return{shells:F,roomOptions:Fe,get active(){return E},get cap(){return Ce()},get visitor(){return b},open:Me,exit:Se,reset:Pe,object:ue}}var hh=`body.product main .room-probe{margin:0 auto -1.2cqw;display:flex;align-items:center;justify-content:center;gap:4px;width:max-content;isolation:isolate;font-family:var(--seed,sans-serif);position:relative}
body.product main .room-probe[hidden],.viewer.returning+.room-probe,.viewer:has(.guest,[data-communicating],.playing.exhibiting)+.room-probe{visibility:hidden;pointer-events:none}
body.product main .room-probe button{display:grid;place-items:center;position:relative;min-height:44px;min-width:48px;width:auto;font:bold clamp(11px,3.05cqw,13px)/1 var(--seed,sans-serif);letter-spacing:0;color:#36536d;border:none;box-shadow:none;cursor:pointer;padding:0 2.5cqw;border-radius:0;white-space:nowrap;background:none;touch-action:manipulation}
body.product main .room-probe button:before{content:"";position:absolute;inset:6px 0;z-index:-1;background:linear-gradient(#fff,#edf1f6);border:1px solid #dfe7ee;border-radius:24px;box-shadow:0 2px 3px #15284318}
body.product main .room-probe button[aria-pressed=true]{color:#fff}
body.product main .room-probe button[aria-pressed=true]:before{background:linear-gradient(#487da4,#255579);border-color:#34678a}
body.product main .room-probe button:disabled{opacity:.52;cursor:default}
body.product main .room-probe button:focus-visible{outline:2px solid #2581bf;outline-offset:-3px}
body.product main .room-probe button:nth-child(3){margin-left:2.2cqw}
body.product main .room-probe button:nth-child(n+3){min-width:16cqw}
`;function dh(r,e){if(new URLSearchParams(location.search).get("roomCompare")!=="1")return null;let t=document.createElement("style");t.textContent=hh,document.head.append(t);let n=document.createElement("div");n.className="room-probe",n.setAttribute("role","group"),n.setAttribute("aria-label","部屋の比較・この画面のみ");let i={expanded:!1,aligned:!1,equal:!1},o=["現行 8×8","星空 12×12","4体整列","等倍"].map((h,c)=>{let l=document.createElement("button");return l.type="button",l.textContent=h,l.dataset.probe=c,n.append(l),l.onclick=f=>{f.stopPropagation(),c<2?i.expanded=c===1:c===2?i.aligned=!i.aligned:i.equal=!i.equal,a(),e()},l});function a(h=!1){n.hidden=h;let c=[!i.expanded,i.expanded,i.aligned,i.expanded&&i.equal];o.forEach((l,f)=>l.setAttribute("aria-pressed",String(c[f]))),o[3].disabled=!i.expanded,o[3].textContent=i.expanded&&i.equal?"全景":"等倍",o[2].textContent=i.aligned?"整列解除":"4体整列"}return a(),r.after(n),{state:i,sync(h){n.hidden!==h&&(n.hidden=h)}}}function uh(r,e,t=!1){let n=[],i=Math.PI;function s(f,d){n.push([f-r/2,d-e/2])}function o(f,d,u,p){for(let g=0;g<=p;g++){let x=d+(u-d)*g/p;s(f+c*Math.cos(x),c+c*Math.sin(x))}}function a(f,d,u,p){let g=Math.max(1,Math.ceil(Math.hypot(f-u,d-p)/4));for(let x=1;x<g;x++)s(f+(u-f)*x/g,d+(p-d)*x/g)}let h=r/2,c=Math.min(e/2,r*.32);function l(f){let d=f?e:0,u=f?-1:1,p=(m,_)=>s(f?r-m:m,d-u*_);if(!t){if(f){a(r-c,e,c,e);return}let m=Math.min(27,(r-2*c)*.45);a(c,0,h-m,0);for(let _=0;_<=48;_++){let v=_/24-1;p(h+m*v,7.9*(1+Math.cos(i*v)))}a(h+m,0,r-c,0);return}let g=Math.max(3,2*Math.round(((r-2*c)/35-1)/2)+1),x=(r-2*c)/(2*g);for(let m=1;m<2*g;m++){let _=m%2===1,v=c+x*m,w=_?!f&&m===g?21:11:0,A=_?0:!f&&m===g+1?21:11,M=_?0:!f&&m===g-1?21:11,H=.33;for(let y=0;y<=9;y++){let E=y/9;p(v+H*x*(2*E-1),w+H*((A-w)*(1-E)**2+(M-w)*E*E))}}}return o(c,i/2,1.5*i,64),l(!1),o(r-c,-i/2,i/2,64),l(!0),n}var{sin:jt,cos:Cr,PI:gi,exp:a0,min:Hn,max:Cn,round:$i}=Math,fh=26,Rr={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};var Ft=r=>a0(-r*r);function eo(r,e,t,n,i){let s=r[0],o=r[1],a=e[0]-s,h=e[1]-o,c=t[0]-s,l=t[1]-o,f=a*l-c*h;if(f<1e-5)return;let d=Math.ceil(Hn(s,e[0],t[0])),u=Cn(s,e[0],t[0]),p=Math.ceil(Hn(o,e[1],t[1])),g=Cn(o,e[1],t[1]);for(let x=p;x<=g;x++)for(let m=d;m<=u;m++){let _=((m-s)*l-(x-o)*c)/f,v=(a*(x-o)-h*(m-s))/f;if(_<-1e-5||v<-1e-5||_+v>1.00001)continue;let w=4*(m+x*i);for(let A=0;A<3;A++)n[w+A]=r[A+2]*(1-_-v)+e[A+2]*_+t[A+2]*v;n[w+3]=255}}function c0(r,e,t,n,i){let s=uh(e,t,n),o=s.length,a=Hn(3,Cn(2,devicePixelRatio)),h=$i((e+fh*2)*a),c=$i((t+fh*2)*a);r.width!==h&&(r.width=h),r.height!==c&&(r.height=c);let l=r.getContext("2d"),f=l.createImageData(r.width,r.height),d=s.map(([M,H],y)=>{let[E,T]=s[(y+1)%o],b=Math.hypot(E-M,T-H);return[(T-H)/b,(M-E)/b]}),u=s.map(([M,H],y)=>{let[E,T]=d[(y+o-1)%o],[b,R]=d[y],S=Math.hypot(E+b,T+R);return{x:M,y:H,nx:(E+b)/S,ny:(T+R)/S}}),p=[];function g(M,H,y){p.push({z:H,ct:Cr(y),st:jt(y),vertices:u.map(({x:E,y:T,nx:b,ny:R})=>({x:E-b*M,y:T-R*M,nx:b,ny:R,p:[0,0,0,0,0]}))})}if(i)for(let M=-6;M<=6;M++)g(0,M*2,gi/2);else{for(let H=0;H<=6;H++){let y=H*gi/12;g(2.45*(1-jt(y)),-12+2.45*(1-Cr(y)),gi-y)}for(let H=1;H<12;H++)g(0,(12-2.45)*(H/6-1),gi/2);for(let H=6;H>=0;H--){let y=H*gi/12;g(2.45*(1-jt(y)),12-2.45*(1-Cr(y)),y)}}let x=new Path2D;s.forEach(([M,H])=>x.lineTo(M,H)),x.closePath();let m=r.width/2,_=r.height/2,v=u.map(({nx:M,ny:H})=>Math.atan2(H,M)*180/gi),w=new Float32Array(o);function A(M,H,y,E,T,b,R,S){let C=f.data;C.fill(0);let U=(Math.atan2(-b,-T)-Math.atan2(.2912,.2382))*180/gi;for(let k=0;k<o;k++)w[k]=(v[k]-U+720)%360;for(let k=0;k<p.length;k++){let{z:Z,vertices:P}=p[k],z=360*((i?0:25)+k*(i?2:1));for(let G=0;G<o;G++){let{x:F,y:J,p:L}=P[G];L[0]=m+(M*F+y*J+T*Z)*a,L[1]=_+(H*F+E*J+b*Z)*a;let Y=w[G],re=Y|0,O=Y-re,ie=4*(z+re),j=4*(z+(re+1)%360),oe=S[ie]*(1-O)+S[j]*O,ce=S[ie+2]*(1-O)+S[j+2]*O,$=Hn(.85,Cn(0,ce-oe)/115);for(let K=0;K<3;K++){let ne=S[ie+K]*(1-O)+S[j+K]*O;L[K+2]=ne+7+$*(R[K]-Rr.ice[K])}}}for(let k of[!0,!1])for(let Z=1;Z<p.length;Z++){let P=p[Z-1].vertices,z=p[Z].vertices;for(let G=0;G<o;G++){let F=(G+1)%o,J=P[G].p,L=P[F].p,Y=z[G].p,re=z[F].p;eo(J,k?Y:L,k?L:Y,C,r.width),eo(Y,k?re:L,k?L:re,C,r.width)}}l.putImageData(f,0,0),l.save(),l.setTransform(M*a,H*a,y*a,E*a,m+T*a*12,_+b*a*12),l.globalCompositeOperation="destination-over";let q=l.createLinearGradient(-e*.47,-t*.26,e*.46,t*.32),W=R.map((k,Z)=>$i([222,230,241][Z]+.075*(k-Rr.ice[Z])));q.addColorStop(0,"rgba(242,245,249,.78)"),q.addColorStop(.61,"rgba("+W+",.82)"),q.addColorStop(1,"rgba(223,230,240,.76)"),l.fillStyle=q,l.fill(x),l.restore()}return function(H,y,E,T,b,R,S,C,U){if(U)return A(H,y,E,T,b,R,S,U);let q=f.data;q.fill(0);let W;for(let{z:P,ct:z,st:G,vertices:F}of p){let J=i?0:Ft((P-6.4)/1.4)+Ft((P+8)/1.3);for(let{x:L,y:Y,nx:re,ny:O,p:ie}of F){ie[0]=m+(H*L+E*Y+b*P)*a,ie[1]=_+(y*L+T*Y+R*P)*a;let j=(H*re+E*O)*G+b*z,oe=(y*re+T*O)*G+R*z,ce=4*($i(255.5+253*j)+512*$i(255.5+253*oe)),$=C?C[ce+1]/255:.62,K=L/e+.5+b*.28+P*.0018,ne=Ft((K-.12)/.031)+Ft((K-.72)/.062)+Ft((K-.89)/.014),ue=Ft((.73*j-.68*oe-.27)/.05)+Ft((j+.55*oe+.92)/.046),ye=Hn(1,.77*J+.51*ne+.85*ue+Cn(0,$-.66)*2.8+.81*Ft((z-.96)/.033)),ke=i?.97-.24*jt(K*19+O*3)+.11*P/12:.87-.28*jt(K*19+O*3)+.39*Ft((P+4)/3),te=Cn(0,.56-$)*.94+(i?.26*Ft((P-12)/.6)+.18*Ft((P+12)/.6):.19*Ft((P+10.9)/.52)+.07*Ft((P-8)/1.5));for(let le=0;le<3;le++)ie[le+2]=255-(1-ye)*((255-S[le])*ke+205*te)}if(W)for(let L=0;L<o;L++){let Y=(L+1)%o;eo(W[L].p,W[Y].p,F[L].p,q,r.width),eo(F[L].p,W[Y].p,F[Y].p,q,r.width)}W=F}l.putImageData(f,0,0),l.save(),l.setTransform(H*a,y*a,E*a,T*a,m+b*a*12,_+R*a*12),l.globalCompositeOperation="destination-over";let k=e*(b+.18),Z=l.createLinearGradient(-e*.55+k,-t*.42,e*.53+k,t*.7);for(let[P,z]of[[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])Z.addColorStop(P,"rgba(255,255,255,"+z+")");if(l.fillStyle=Z,l.fill(x),i&&(l.strokeStyle="rgba("+S+",.88)",l.lineWidth=.85,l.stroke(x)),l.clip(x),l.translate(-b*16,-R*16),i){let P=l.createLinearGradient(-e*.5+k,-t*.28,e*.5+k,t*.18),z=S.map((G,F)=>$i(G*[.16,.34,.56][F]));P.addColorStop(0,"rgb("+z+")"),P.addColorStop(.45,"rgba("+z+",.76)"),P.addColorStop(.79,"rgba("+S+",.73)"),P.addColorStop(1,"rgba("+S+",.18)"),l.strokeStyle=P,l.lineWidth=1.55,l.stroke(x)}else l.strokeStyle="rgba("+S+",.47)",l.lineWidth=2.2,l.stroke(x),l.translate(b*4,R*4),l.strokeStyle="#ffffffee",l.lineWidth=1.2,l.stroke(x);l.restore()}}function ph(r,e){let t=document.createElement("canvas");t.ariaHidden="true";let n=0,i=!1,s=0,o=0,a,h,c=0,l=-1e3,f=!1,d=0,u=0,p=0,g=0,x=0,m,_,v={light:"studio",shape:"normal",ink:"print",edge:"auto",cut:"laser"},w=!1,A=!1,M="ice",H=[];function y(){let C=v.cut==="laser";A=v.shape==="burst"||v.shape==="auto"&&r.dataset.priority==="important";let U=r.querySelector(".label").textContent,q=document.body.dataset.signal;if(M=v.edge==="auto"?A?"peach":q==="letter"?"berry":q==="plan"?"ice":/タスク|イベント/.test(U)?"iris":"ice":v.edge,r.dataset.burst=A,r.dataset.ink=v.ink,r.style.setProperty("--dye-plate",Rr[M]),s&&o){a=c0(t,s,o,A,C),H=[...r.querySelectorAll(":scope>span")];for(let W of H)W.style.transformOrigin=s/2-W.offsetLeft+"px "+(o/2-W.offsetTop)+"px";l=-1e3,E()}}function E(){!c&&i&&!document.hidden&&a&&(c=requestAnimationFrame(T))}function T(C){if(c=0,!i||document.hidden||!a)return;if(C-l<(f||Math.abs(g)>.01?15:32)&&!e){E();return}let U=Hn(2.2,(C-l)/16.67);l=C;let q=e||w?0:C*.001;for(let oe=0;oe<3;oe++)g+=((Number(f)-p)*.094-g*.41)*U/3,p+=g*U/3;x*=Math.pow(.91,U),f||(n*=Math.pow(.8,U));let W=jt(q*1.06),k=.285+.027*W-p*u*.16,Z=-.218+.044*jt(q*.89)+x+p*d*.16+n,P=Cr(Z),z=0,G=jt(Z)*jt(k),F=Cr(k),J=jt(Z)*F,L=-jt(k),Y=v.ink==="inside",re=Y?2:12,O=v.light==="studio"?_:null;a(P,z,G,F,J,L,Rr[M],h,O);let ie="matrix("+[P,z,G,F,J*re,L*re].join(",")+")";for(let oe of H)oe.style.transform=ie;let j=1+.18*W-.52*p;r.style.transform="translate(-1px,"+(-2.6*W+p*3)+"px) rotate("+(-1.45+.35*jt(q*1.06+.5))+"deg)",t.style.filter=O?"drop-shadow(1px "+2*j+"px 2px #3b547818) drop-shadow("+4*j+"px "+11*j+"px "+9*j+"px #28375626)":"drop-shadow(1px "+3*j+"px 2.4px rgba("+Rr[M]+",.35)) drop-shadow("+4*j+"px "+10*j+"px "+7*j+"px #253c5a3a)",!e&&(!w||f||Math.abs(g)+Math.abs(p)+Math.abs(n)>1e-4)&&E()}let b=new Image;b.onload=()=>{let C=document.createElement("canvas");C.width=C.height=512;let U=C.getContext("2d");U.drawImage(b,0,0),h=U.getImageData(0,0,512,512).data,E()},b.src="plate-probe.webp";let R=new Image;R.onload=()=>{let C=document.createElement("canvas");C.width=360,C.height=50;let U=C.getContext("2d");U.drawImage(R,0,0),_=U.getImageData(0,0,360,50).data,E()},R.src="plate-optics.png",new ResizeObserver(([C])=>{let U=C.borderBoxSize?.[0]?.inlineSize??r.offsetWidth,q=C.borderBoxSize?.[0]?.blockSize??r.offsetHeight;!U||!q||(t.parentNode||(r.prepend(t),r.classList.add("etched")),s=U,o=q,y())}).observe(r),new MutationObserver(y).observe(document.body,{attributes:!0,attributeFilter:["data-signal"]}),new MutationObserver(y).observe(r.querySelector(".label"),{subtree:!0,childList:!0,characterData:!0}),new MutationObserver(y).observe(r,{attributes:!0,attributeFilter:["data-priority"]}),new IntersectionObserver(([C])=>{i=C.isIntersecting,i&&E()}).observe(r),document.addEventListener("visibilitychange",E);function S(C){let U=r.getBoundingClientRect();d=Hn(1,Cn(-1,2*(C.clientX-U.left)/U.width-1)),u=Hn(1,Cn(-1,2*(C.clientY-U.top)/U.height-1))}r.addEventListener("pointerdown",C=>{!C.isPrimary||e||(f=!0,E(),S(C))});for(let C of["pointerup","pointercancel","blur"])window.addEventListener(C,()=>{f=!1});return{spin(C){m!=null&&i&&!e&&!w&&(x=Cn(-.134,Hn(.134,x+((C-m+216)%144-72)*.006))),m=C}}}function mh(r,e,t,n){let i=document.body,s=document.querySelector(".bubble"),o=ph(s,n),a=document.createElement("span");a.className="transmitter",a.ariaHidden="true",a.innerHTML="<i></i>",r.append(a);let h=document.createElement("span");h.className="knock",h.hidden=!0,h.ariaHidden="true",e.append(h);let c=document.createElement("span");c.className="signal-status",c.role="status",s.after(c);let l="",f="",d=-1e6,u=-1e6;function p(m){l=m,i.dataset.signal=l,c.textContent=l==="letter"?"手紙の着信":l==="plan"?"予定の通知":""}function g(m){l!==m&&(p(m),d=-1e6,u=performance.now(),n||t())}function x(){p(""),d=-1e6}return p(""),s.addEventListener("click",x),document.querySelector("#family nav button").addEventListener("click",x),{sync(m){let v=["soon","today","tomorrow"].includes(m.kind)?m.key.split("/").slice(1).join("/"):"";v&&f!==v&&l!=="letter"&&p("plan"),!v&&f&&l==="plan"&&x(),f=v},receive(){l!=="letter"&&g("letter")},begin(m){d=m},cancel(){d=-1e6},time(m){return(m-d)/1e3},frame(m,_,v,w,A,M,H){o.spin(H);let y=(m-d)/1e3,E=Math.max(0,1-Math.abs(y-1.72)/.18,1-Math.abs(y-2.2)/.18),b=Math.max(0,1-(M-u)/900)*.65*Math.sin((M-u)*.048)+E*.5*Math.sin(42*y);r.style.setProperty("--jolt",n?"0px":b.toFixed(2)+"px"),a.style.transform="translate(-50%,"+v*100+"%) rotate("+_+"deg)",a.style.opacity=w;let R=A?.contact,S=!!R&&y>1.65&&y<2.58&&E>.01;h.hidden=!S,S&&(h.style.left=R.x*100+"%",h.style.top=R.y*100+"%",h.style.opacity=E,h.style.scale=1.6-E),e.style.setProperty("--lcd",Math.min(1,Math.max(.1,((A?.light??.8)-.49)*2.4)).toFixed(2)),e.style.setProperty("--pulse",String(E))}}}function gh(r,e){let n=document.createElement("canvas"),i=document.body.dataset;n.width=n.height=100,n.setAttribute("aria-hidden","true"),r.append(n);let s=document.createElement("canvas");s.width=s.height=100,s.className="backing",s.setAttribute("aria-hidden","true"),r.append(s);let o=s.getContext("2d"),a=n.getContext("2d",{willReadFrequently:!0}),h="",c=-1e5;return(l,f,d,u,p,g)=>{if(i.finish==="f")return;let x=i.cast==="still",m=f*Math.PI/72,_=l+"/"+Math.round(f*2),v=!e.hidden;if(v&&_!==h&&g-c>24){a.fillStyle="white",a.fillRect(0,0,100,100),a.drawImage(e,0,0,100,100);let H=a.getImageData(0,0,100,100),y=H.data;if(document.body.classList.contains("product")){let E=0,T=0,b=0;for(let S=0;S<400*30;S+=4)y[S]>175&&y[S]-y[S+1]>36&&y[S+2]>140&&(E+=S/4%100,T+=Math.floor(S/4/100),b++);let R=r.parentElement.querySelector(".transmitter");R&&(R.hidden=b<3,R.style.setProperty("--ax",E/(b||1)+.5+"%"),R.style.setProperty("--ay",T/(b||1)+.5+"%"),r.style.setProperty("--ax",E/(b||1)+.5+"%"),r.style.setProperty("--ay",T/(b||1)+.5+"%"))}for(let E=0;E<100;E++){let T=E*100*4,b=100,R=-1;for(let S=0;S<100;S++){let C=T+4*S;Math.min(y[C],y[C+1],y[C+2])<225&&(b=Math.min(b,S),R=S)}for(let S=0;S<100;S++){let C=T+4*S,U=Math.min(S-b,R-S);y[C]=48,y[C+1]=65,y[C+2]=90,y[C+3]=U<0?0:U<4?190:242}}a.putImageData(H,0,0);for(let E=0;E<y.length;E+=4)y[E]=y[E+1]=y[E+2]=255,y[E+3]&&(y[E+3]=y[E+3]===190?155:245);o.putImageData(H,0,0),h=_,c=g}let w=x||!v||!h;r.classList.toggle("posed",w);let A=x?0:u*100;i.resin&&(r.style.setProperty("--penumbra",(3.6-A*.42).toFixed(2)+"cqw"),r.style.setProperty("--cast-alpha",(.26+A*.032).toFixed(3))),r.style.opacity=p,s.hidden=!v,s.style.transform=x?"rotate("+(d-13)+"deg) translateY("+100*u+"%)":"none",r.style.transform="translate(-50%,"+A*1.32+"%) rotate("+(x?13:d)+"deg)";let M=x?1:.56+.44*Math.abs(Math.cos(m));r.style.getPropertyValue("--span")!==M.toFixed(3)&&r.style.setProperty("--span",M.toFixed(3)),r.style.setProperty("--glint",(x?0:Math.sin(m)*22).toFixed(2)+"deg")}}var{abs:H3,sin:Rn,cos:_h,atan2:za,PI:Ji}=Math,Va=r=>Math.max(0,Math.min(1,r)),vi=r=>(r=Va(r),r*r*(3-2*r)),to=(r,e,t)=>r+za(Rn(e-r),_h(e-r))*t;function wh(r,e){return r?.confirmed===!0&&r?.joined===!0&&r.vehicle==="model3"&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.start<=e&&e<r.end}var Sh=864e5,vh=["morning","noon","dusk","night","late"],l0=[7,13,17,21,1],h0=r=>r<5||r>=23?"late":r<10?"morning":r<16?"noon":r<19?"dusk":"night";function d0(r){if(!Number.isFinite(r))return NaN;let e=Math.floor(r/1e4),t=Math.floor(r/100)%100,n=r%100,i=Date.UTC(e,t-1,n),s=new Date(i);return s.getUTCMonth()===t-1&&s.getUTCDate()===n?i/Sh:NaN}function ro(r,e=[],t="auto",n=null){let i=new Date(r+324e5),s=Math.floor(i.getTime()/Sh),o=y=>d0(y.due),a=e.find(y=>!y.type&&y.joined&&o(y)>=s),h=t==="plan"&&a,c=h?o(a):s,l=h?9:vh.includes(t)?l0[vh.indexOf(t)]:i.getUTCHours(),f=h0(l),u=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-r)/6e4:1/0,p=e.find(y=>y.type===2&&o(y)>=c&&o(y)<=c+1),g=a?o(a)-c:1/0,x=e.find(y=>y.type===1&&y.active&&(o(y)>=c||!Number.isFinite(o(y)))),m=u>0&&u<=90,_=m?"soon":g===0?"today":p?"task":g===1?"tomorrow":g<=6?"later":x?"interest":"quiet",v=_==="task"?p:_==="interest"?x:_==="soon"||_==="quiet"?null:a,w=v?.place&&v.name.includes(v.place)?v.place:v?.name,A=w&&Array.from(w).length<=15?w:_==="task"?"タスク":_==="interest"?"あのイベント":"家族の予定",M=!!v?.pending,H={soon:"もうすぐ出発の時間にゃ！",today:M?"今日の"+A+"、どうなったかにゃ？":"今日は"+A+"にゃ！",tomorrow:M?"明日の"+A+"、決まるかにゃ？":"明日は"+A+"にゃ！",task:p?.pending?"仮の期限、確認するにゃ":(p&&o(p)===c?"今日":"明日")+"が期限のタスクがあるにゃ",later:A+"、楽しみにゃん",interest:A+"、気になるにゃ"}[_];return{phase:f,kind:_,pending:M,message:H,canSample:!!a,preview:t,days:g,near:m,key:[f,_,M,A,c,t].join("/")}}var no=[.92,1.27],xh=[.31,-1.04],u0=[1.64,1.78],Mh=[-.31,.76],f0=[-.28,-1.33],io=[.22,1.91],Ga=[1.44,.47],qa=[.34,.28],yh={hello:[no,2,1,null],stretch:[no,3.6,.7,null],snooze:[Mh,10,12,null],read:[Mh,5.4,3,.86],tea:[io,4.6,1.7,null],stars:[f0,3.4,2,2.68],receive:[xh,2.35,.4,2.75],deliver:[u0,2.44,.35,.78],check:[xh,3,1,2.75],chat:[io,3.3,.8,null],play:[qa,4.2,1,null],groom:[Ga,3.4,1,.37],friend:[io,2.35,1,-1.32],listen:[Ga,2,1.2,.38],eager:[no,3.4,.5,null],wander:[qa,1.5,1.8,null]},p0={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},bh={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},Oa={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function so(r=Math.random){let e,t=[],n=[],i,s,o=-99,a=-99,h=-99,c=0,l=0,f=-100,d=0,u=null,p=0,g=!1,x=M=>M[Math.floor(r()*M.length)];function m(M,H){if(t.length)return t.shift();let{phase:y,kind:E}=M,T=E==="today"||E==="soon",b=T?19:E==="tomorrow"||E==="task"?32:55;if(E!=="quiet"&&(y!=="late"||M.near)&&H-o>b)return o=H,T?(t.push(M.pending?"check":"chat"),"eager"):E==="task"||E==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let R={...p0[y]};y!=="late"&&H-a>38&&(R.receive=H-a>72?17:6),M.pending&&y!=="late"&&(R.check=3),!T&&y!=="late"&&(R.hello=2),T&&y!=="late"&&(R.eager=5);let S=Object.entries(R).filter(([q])=>!n.slice(-2).includes(q)),C=r()*S.reduce((q,[,W])=>q+W,0),U=S.find(([,q])=>(C-=q)<=0)?.[0]||"wander";return U==="receive"&&t.push("deliver"),U}function _(M,H,y,E=!1){let[T,b,R,S]=yh[M];M==="wander"&&(T=x([qa,no,Ga,io]));let C=E?T:e.to,U=T[0]-C[0],q=T[1]-C[1],W=Math.hypot(U,q),k=(y.phase==="late"?.67:y.near||y.kind==="today"?1.52:1.1)*(.89+.22*r()),Z=W>.04?.36+W/k:0,P=b+r()*R,z=H+Z,G=x(Oa[M]);["eager","chat","check"].includes(M)&&y.message&&(G=y.message),M==="stretch"&&y.phase!=="morning"&&(G=Oa.stretch[1]),M==="receive"&&(a=H),(M==="eager"||M==="chat")&&(o=H),M==="deliver"&&(h=z+1.38),M==="hello"&&(G=g?"おかえりにゃ！":x(["ここにいるにゃん","こっち見てにゃ！"]),g=!1),M==="check"&&y.pending&&(G="お返事、来てるかにゃ？"),M==="chat"&&y.kind==="today"&&!y.pending&&(G="そろそろ準備するにゃ！");let F=E?S:e.yaw;e={id:++p,name:M,from:C,to:T,yaw:S,fromYaw:F,heading:za(U,q),d:W,walk:Z,wait:P,start:H,arrive:z,end:z+P,pace:k,say:G,vocal:E||!n.length||["chat","eager","deliver","friend","check"].includes(M)||r()<.44,sign:r()<.5?-1:1},n=[...n.slice(-3),M]}function v(M,H,y,E,T,b){let R=b.key!==i;if(!e||R){let fe=!e||b.preview!==e.preview;if(t=[],u=null,o=-99,fe){h=a=-99,n=[];let V=b.kind==="soon"||b.kind==="today"&&b.preview==="auto"&&b.phase!=="late"||b.preview==="plan",he=V?"eager":bh[b.phase];V&&(o=M,t.push(b.pending?"check":"chat")),_(he,M,b,!0)}else e.name==="receive"&&t.push("deliver"),b.phase!=="late"&&b.kind!=="quiet"&&s===b.phase&&e.name!=="receive"&&e.name!=="deliver"&&(b.kind==="soon"||b.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(M<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,M-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),s!==b.phase&&!b.near&&t.push(bh[b.phase]);s=b.phase,i=b.key}if(M>=e.end){let fe;e.name==="receive"?(fe="deliver",t[0]===fe&&t.shift()):u?(fe=u,u=null,t=[],fe==="receive"&&t.push("deliver")):fe=m(b,M),_(fe,M,b)}e.preview=b.preview;let S=e,C=M-S.arrive,U=M-S.start,q=C<0,W=S.walk?Va(U/S.walk):1,k=W<.15?W*W/.255:W>.85?1-(1-W)**2/.255:(W-.075)/.85,Z=Math.min(1,W/.15,(1-W)/.15),P=S.from[0]+(S.to[0]-S.from[0])*k,z=S.from[1]+(S.to[1]-S.from[1])*k,G=-y-.12,F=S.fromYaw??G,J=S.yaw??G,L=S.walk?to(S.heading,J,vi((C+.24)/.63)):J,Y=to(F,L,vi(U/.48)),re=(1-vi((E-1.45)/.63))*vi(E/.23),O=(fe,V)=>vi((C-fe)/V),ie=O(.06,.49)*(1-O(S.wait-.6,.6)),j=q?"walk":S.name,oe=fe=>j===fe?ie:0,ce=fe=>j===fe?O(.22,.42)*(1-O(S.wait-.64,.45)):0,$="neutral",K=S.name==="deliver"?"letter":"none",ne=+(K==="letter"),ue=0,ye=0,ke=ce("read"),te=ce("tea"),le=oe("snooze")*(1-re),N=oe("eager"),Q=oe("stretch")*Math.sin(Ji*Va((C-.22)/(S.wait-.46))),ve=te*(O(1.14,.82)-O(2.7,.6));j==="receive"?(K="letter",ne=O(.57,.57),ue=Rn(Ji*O(.22,1.04)),$=C<.88?"surprise":"happy"):j==="deliver"?(ue=O(.15,.55)-O(1.22,.48),ye=O(.68,.68),ne=1-O(1.32,.4),$=C<1.3?"neutral":"happy"):ke||te?(K=ke?"book":"cup",ne=ke||te,$=ke?C>3.5&&["night","late"].includes(b.phase)?"sleepy":"curious":ve>.65?"happy":"neutral"):j==="snooze"||j==="stretch"?$=j==="stretch"&&C>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(j)?$=j==="play"&&C>2.9?"happy":"curious":j==="eager"&&($=C<.66?"surprise":"happy"),j==="snooze"&&E>=1.35&&E<2.1&&($="neutral"),E<1.35?$=d>1&&E<.35?"surprise":"happy":T&&!q&&["hello","chat","friend","listen"].includes(j)&&($="talk"),j==="deliver"||j==="receive"||(Y=to(Y,G,re));let Ce=fe=>Math.max(-.94,Math.min(.94,za(Rn(fe-Y),_h(fe-Y)))),Re=q?Ce(S.heading)*(1-vi(U/.45))+Ce(J)*vi((C+.48)/.48):0;c||(c=H+1.5+r()*2),H>=c&&(l=H+.09+.07*r(),c=H+(r()<.15?.29:1.95+r()*3.3));let Le=oe("play"),be=Le*Rn(Ji*O(2.24,.75)),pe=Rn(C*2.15)*.62,Ie=to(Re+.24*oe("listen")*S.sign+Le*pe+.18*ke*Rn(C*2.76)+.34*N*Rn(5*C),Ce(G),re),we=Rn(Ji*O(1,.51))*.21*N+.37*be+N*Rn(Ji*O(1.87,.47))*.25,ge=j==="deliver"?1.35:j==="play"&&S.say===Oa.play[1]?2.87:.18,me=S.vocal&&C>=ge&&C<ge+(j==="snooze"?2.45:3.45)?S.say:"";return{roomFrom:S.from,roomTo:S.to,roomProgress:k,id:S.id,x:P,z,yaw:Y,action:j,face:$,prop:K,grip:ne,offer:ue,release:ye,read:ke,speed:Z,headTurn:Ie,nap:le,stretch:Q,tea:te,sip:ve,play:Le,swat:be,hop:we,eager:N,rest:C,track:pe,stars:oe("stars"),groom:oe("groom"),friend:oe("friend"),check:oe("check"),blink:H<l,extra:d>1?re:0,say:me,postTime:M-h,phase:b.phase,stride:k*Math.ceil(S.d/.39)*Ji,focus:re}}function w(M,H){return d=M-f<3?d+1:1,f=M,d>=3?"ふふっ、くすぐったいにゃ！":d===2?"もっとなでてほしいにゃん":e?.name==="snooze"?"んにゅ…？　おはようにゃ":H.message||x(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function A(M,H){!yh[M]||!e||M==="receive"&&(e.name==="receive"||e.name==="deliver")||(u=M,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,H+.76)),e.wait=e.end-e.arrive))}return{sample:v,touch:w,visit:A,returning(M){g=!0,A("hello",M)}}}ln();var Wa=[[1.55,4.58,"左奥"],[1.55,7.61,"左手前"],[5.97,1.54,"奥の壁"],[4.56,10.5,"手前"]];var Eh=()=>({v:1,owner:"fixture-owner",revision:0,owned:[0,1,3,6,7,8,9],placements:[{id:8,turn:1},{id:9,turn:1},null,null],wall:6,floor:7});var Xa=[[8.57,9.12,.55],[4.51,7.56,1.07],[9.59,4.88,.53],[5.96,4.68,.79]];var Yn=r=>(r-6)*.75;function Th({decor:r,left:e,right:t,lowLeft:n,lowRight:i,tile:s,jewels:o,couch:a,desk:h,shelf:c,post:l,flag:f,basket:d,globe:u,lamp:p,plant:g,arch:x,obj:m,group:_,box:v,cyl:w,ball:A,shadow:M,tube:H,shape:y}){e.position.x=n.position.x=t.position.z=i.position.z=-4.37,o.forEach(P=>{P.position.x*=1.5,P.position.z*=1.5}),s.children.at(-1).scale.set(1.5,1,1.5);let E=e.children[0],T=t.children[0];E.scale.set(1.57,1.24,1),E.position.x=.4,T.position.x=-1.48,T.scale.set(1.402,1.26,1),r.children.splice(r.children.indexOf(s),1),r.children.unshift(s);for(let P of e.children.slice(1,3))P.position.x=-3.76,P.scale.x=1.23;for(let P of t.children.slice(1,5))P.position.x<0?P.visible=!1:(P.position.x=4.23,P.scale.x=.35);c.position.set(-Yn(1.55),.02,.45),h.position.set(Yn(3.04),0,.54),d.position.set(-3.88,2.12,-3.78),u.position.set(1.81,0,.91),p.position.set(-3.46,2.18,-1.81);let b=Yn(11.25)-2.44;l.position.x+=b,l.position.z+=b,f.position.x+=b,f.position.z+=b;let R=_(t,Yn(9.5),0,.075);x(R,0,2.85,1.68,.97,15258111);let S=R.children[0];S.children.slice(4,-1).forEach(P=>P.visible=!1),S.children[1].form.col=11307738,S.children.at(-1).form.col=16772850,v(R,0,.045,.07,3.065,.09,.49,16772853,.035),A(R,-1,.94,.21,.125,.125,.12,16766589,.72),H(R,[[-.3,1.56,.175],[0,1.83,.175],[.3,1.56,.175]],.044,16774881),v(R,0,1.45,.17,.44,.32,.08,16774881,.035);let C=_(e);for(let P of[1.13,.08]){let z=_(e,P,3.15,.18);v(z,0,0,0,.98,.81,.072,16775397,.03),v(z,0,0,.04,.82,.65,.026,P>.5?10332664:16752573),A(z,-.13,.058,.062,.14,.14,.022,16771472),v(z,.105,-.19,.066,.36,.19,.032,16770541).rotation.z=.52}for(let P=-8;P<=8;P++){let z=.38*P,G=2.76+1.3*Math.sqrt(1-z*z/13);v(C,z+.4,G/2,.027,.139,G,.03,11525334)}let U=_(r,Yn(1.35),0,Yn(10.54));M(U,0,0,.95,.83),w(U,0,.085,0,.81,.17,16763375),w(U,0,.19,0,.744,.06,16774364);let q=_(U,0,.58,0);q.rotation.y=.48;let W=y("tent",()=>new xr(1,1,4));for(let[P,z,G,F]of[[.69,0,0,16755296],[.35,-.184,.311,12277351]]){let J=m(q,W,F,0,z,G);J.rotation.y=Math.PI/4,J.scale.set(P,P*1.1,P)}w(q,0,.54,0,.021,.55,10510995),v(q,.16,.72,0,.32,.193,.046,16211604);let k=new Map([[8,a],[9,g]]);a.scale.set(.78,1,.78),r.add(a,g);let Z=(P,z)=>P.traverse(G=>{let F=G.form;if(!F)return;let J=F.original??=F.col;F.base=z[J]??J});return({layout:P})=>{k.forEach(z=>z.visible=!1),P.placements.forEach((z,G)=>{if(!z)return;let F=k.get(z.id);F.visible=!0,F.position.set(Yn(Wa[G][0]),0,Yn(Wa[G][1])),F.rotation.y=z.turn*Math.PI/2}),C.visible=P.wall===4,Z(E,C.visible?{16767981:16775135,14385595:8633018,15434689:9821395}:{}),Z(s,P.floor===5?{16750278:9755099,16756441:13891820,16351941:8174030}:{})}}var Hh=[1,.743,.785,.81],Ch=432*.00206/.79,m0=[[1.39,1.88],[-1.06,1.45],[1.92,-1.04],[-.27,-.89]],Rh=(r,e)=>e?[(Xa[r][0]-6)*.75,(Xa[r][1]-6)*.75]:m0[r];function Ah([r,e]){return r===.31&&e===-1.04?[-1.81,-2.18]:r===1.64&&e===1.78?[3.14,3.28]:r===-.31&&e===.76?[-1.48,-.56]:r===-.28&&e===-1.33?[-.16,-2.33]:[r,e]}function Ih(r,e,t,n){if(t){let[c,l]=Rh(0,e);return{...r,x:c,z:l,yaw:-n-.09,headTurn:0,speed:0,nap:0,friend:0,peek:void 0}}if(!e||!r.roomFrom)return r;let[i,s]=Ah(r.roomFrom),[o,a]=Ah(r.roomTo),h=r.roomProgress;return{...r,x:i+(o-i)*h,z:s+(a-s)*h}}function Zh(r,e,t,n){for(let i=1;i<4;i++){let s=r[i].root,o=s.position.x,a=s.position.y,h=s.position.z;if(t){let[c,l]=Rh(i,e);s.position.set(c,0,l),s.rotation.y=-n+[0,.2,-.17,0][i]}else i===1?(s.position.x-=.26,s.position.z-=.42):i===2?s.position.set(-3.34,.655,-1.065):(s.position.x+=.48,s.position.z-=.42);for(let c of r[i].doze)c.position.x+=s.position.x-o,c.position.y+=s.position.y-a,c.position.z+=s.position.z-h}}var Ph=(r,e,t)=>[["receive",3.9375,.68,3.9375,!0],["check",-1.99,1.65,-3.62,r],["stars",-1.48,3.36,-4.37,t],["read",-3.92,1.5,-3.34,e]];ln();function Lh({shape:r,obj:e,group:t,box:n,ball:i,tube:s,shadow:o,cyl:a}){let h=new ft,c=t(h),l=[],f=[],d=2304326,u=4084096,p=13490937,g=15068671,x=16776442,m=t(c,-.22,.951,.39);m.name="seat.driver",m.rotation.y=-.96,m.scale.setScalar(.62);function _(v,w,A){let M=r(v,()=>{let H=[],y=[];w.forEach(([b,R,S,C,U],q)=>{for(let W=0;W<48;W++){let k=Math.PI*2*W/48,Z=q*48+W,P=q*48+(W+1)%48,z=G=>Math.sign(G)*Math.pow(Math.abs(G),U);H.push(b+S*z(Math.cos(k)),R,C*z(Math.sin(k))),q&&y.push(Z-48,Z,P,P,P-48,Z-48)}});let T=new st;return T.setAttribute("position",new Qe(H,3)),T.setIndex(y),T.computeVertexNormals(),T});e(c,M,A,0,0,0,.59)}o(h,0,0,3.55,1.71,.52),n(c,0,.345,0,4.92,.21,1.97,d,.1),_("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],g),_("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],d),n(c,.96,1.24,0,.72,.56,1.58,u,.17),n(c,-1.15,1.24,0,.26,.27,1.49,u,.106);for(let v of[-1,1]){s(c,[[-1.52,1.06,.78*v],[-1.14,1.46,.73*v],[-1.02,1.6,.72*v]],.043,d),s(c,[[.76,1.52,.72*v],[1.22,1.38,.76*v],[1.82,1.07,.78*v]],.047,d),s(c,[[-1.04,1.09,v*.89],[.02,1.09,v*.96],[1.27,1.1,v*.88]],.028,u),i(c,-1,1.13,v*1.05,.17,.077,.133,g);for(let w of[.12,1.15])n(c,w,.89,(w>1?1.026:1.081)*v,.24,.036,.034,u,.016);for(let w of[-1.62,1.61]){o(h,w,v,.63,.34,.68);let A=t(c,w,.486,v*1.02);l.push(A);let M=(H,y,E,T)=>{a(A,0,0,v*E,H,y,T).rotation.x=Math.PI/2};M(.482,.338,0,1382705),M(.372,.348,0,p),M(.332,.35,0,d);for(let H=0;H<10;H++){let y=t(A,0,0,v*.181);y.rotation.z=H*Math.PI/5,n(y,.177,0,0,.32,.074,.019,p).rotation.z=.22*v}M(.113,.39,0,u),M(.065,.4,0,x)}s(c,[[-2.56,.74,.4*v],[-2.47,.79,.69*v],[-2.21,.856,.9*v]],.081,d),s(c,[[-2.601,.781,.41*v],[-2.5,.837,.71*v],[-2.19,.917,.91*v]],.046,x),s(c,[[2.58,.77,.31*v],[2.48,.79,.69*v],[2.25,.84,.89*v]],.07,16075378)}s(c,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,d),s(c,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,u),s(c,Array.from({length:17},(v,w)=>[-.766+.07*Math.cos(w*Math.PI/8),1.42+.19*Math.cos(w*Math.PI/8),.485+.207*Math.sin(w*Math.PI/8)]),.04,d);for(let v of[-1,1])for(let w=0;w<4;w++)f.push(n(h,0,.014,v*1.63,.81,.018,.078,12172530,.009));return{seat:m,world:h,update(v){c.position.y=.016*Math.sin(v*8),c.rotation.z=.006*Math.sin(v*5);for(let w of l)w.rotation.z=6*v;f.forEach((w,A)=>{w.position.x=(A*1.72+v*2.89)%6.88-3.44,w.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(w.position.x))*2.3))})}}}Aa();ln();_a();var Et=Math.PI,qe=Math.sin,Kt=Math.cos,Ya=Math.abs,Bt=16775675,oo=16772538;var $a=2105425,kh={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function g0(r,e){let t=kh[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((l,f)=>s.addColorStop(f/3,l)),i.fillStyle=s,i.fillRect(0,0,512,512);let o=8578,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;function h(l,f,d,u){let p=i.createRadialGradient(l,f,0,l,f,d);p.addColorStop(0,u),p.addColorStop(1,"transparent"),i.fillStyle=p,i.fillRect(l-d,f-d,2*d,2*d)}i.globalCompositeOperation="lighter";for(let l=0;l<(e==="late"?90:e==="night"?165:63);l++){let f=a()*512;h(f,396-.51*f+100*(a()+a()-1),a()*73+12,"#fa62bc20")}for(let l=0;l<560;l++){let f=512*a(),d=512*a(),u=a()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+a()*.68)+")",i.beginPath(),i.arc(f,d,u,0,Et*2),i.fill(),l%29===0&&(h(f,d,17,"#e5a2ffad"),i.fillRect(f-6,d-1,12,2),i.fillRect(f-1,d-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let c=i.createLinearGradient(0,-48,0,46);c.addColorStop(0,"#fff7dc"),c.addColorStop(.55,"#ffb4e3"),c.addColorStop(1,"#9870ed"),h(0,0,96,"#ffbfed99"),i.fillStyle=c,i.beginPath(),i.arc(0,0,44,0,2*Et),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,Et+1),i.stroke(),new Uint8Array(r.memory.buffer,r.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function Dh(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new Oe,o=new yt,a,h="",c=so(),l=0,f=0,d=new Float32Array(n,t.contact(),24e4),u=new Map,p=new Float32Array(n,t.geometry(),24e4*6),g=new Uint32Array(n,t.tris(),6e5);function x(O,ie){if(u.has(O))return u.get(O);let j=ie(),oe=j.attributes.position,ce=j.attributes.normal,$={v:l,n:oe.count,t:f,count:j.index?.count||oe.count};if(l+$.n>24e4||f+$.count>6e5)throw Error("Room geometry capacity exceeded");for(let K=0;K<oe.count;K++,l++)p.set(oe.array.subarray(K*3,K*3+3),l*6),p.set(ce.array.subarray(K*3,K*3+3),l*6+3),j.ao&&(d[l]=j.ao[K]);if(j.index)g.set(j.index.array,f);else for(let K=0;K<$.count;K++)g[f+K]=K;return f+=$.count,u.set(O,$),$}function m(O,ie=0,j=0,oe=0){let ce=new ft;return O.add(ce),ce.position.set(ie,j,oe),ce}function _(O,ie,j,oe,ce,$,K=.16,ne=0){let ue=new Yt;return O.add(ue),ue.position.set(oe,ce,$),ue.form={...ie,col:j,gloss:K,mode:ne},ue}function v(O,ie,j,oe,ce,$,K,ne,ue=0,ye=.24){let ke=ue?x([ce,$,K,ue].join(","),()=>new Vi(ce,$,K,1,ue)):x("box",()=>new ai),te=_(O,ke,ne,ie,j,oe,ye);return ue||te.scale.set(ce,$,K),te}function w(O,ie,j,oe,ce,$,K,ne,ue=.22){let ye=_(O,x("egg",()=>new cn(1,20,14)),ne,ie,j,oe,ue);return ye.scale.set(ce,$,K),ye}function A(O,ie,j,oe,ce=.25){let $=x(JSON.stringify(ie)+"r"+j,()=>new fn(new Tn(ie.map(K=>new B(...K))),Math.max(8,ie.length*2),j,7,!1));return _(O,$,oe,0,0,0,ce)}function M(O,ie,j,oe,ce,$,K,ne=ce){let ue=_(O,x("c"+ne/ce,()=>new ci(1,ne/ce,1,24)),K,ie,j,oe);return ue.scale.set(ce,$,ce),ue}let H=(O,ie,j)=>{let oe=Math.min(1,Math.max(0,(O-ie)/(j-ie)));return oe*oe*(3-2*oe)},y=(O,ie,j,oe,ce)=>H(O,ie,j)-H(O,oe,ce),E=(O,ie,j)=>O+Math.atan2(qe(ie-O),Kt(ie-O))*j,T=(O,ie,j,oe,ce,$=.4,K=.018)=>{let ne=_(O,x("shadow",()=>new br(2,2).rotateX(-Et/2)),10037113,ie,K,j,$,3);return ne.scale.set(oe,1,ce),ne},b=new ft;function R(O){let ie=new ft,j=new ft,oe=m(ie,-2.87,0,0),ce=m(ie,0,0,-2.87),$=m(ie,-2.87,0,0),K=m(ie,0,0,-2.87);$.rotation.y=Et/2,oe.rotation.y=Et/2;let ne=m(ie),ue=O?12:8,ye=(ue-8)*.375;v(ne,0,-.16,0,6.07+2*ye,.3,6.07+2*ye,16351941,.075,.8);for(let V=0;V<ue;V++)for(let he=0;he<ue;he++)v(ne,(V-(ue-1)/2)*.75,-.036,(he-(ue-1)/2)*.75,.748,.073,.748,(V+he)%2?16750278:16756441,.022,.36);for(let V of[-1,1]){for(let he of[-.258,-.042])v(ne,0,he,(3.028+ye)*V,5.97+2*ye,.019,.014,16771326),v(ne,(3.028+ye)*V,he,0,.014,.019,5.97+2*ye,16771326);for(let he=1;he<ue;he++)v(ne,(he-ue/2)*.75,-.15,(3.032+ye)*V,.012,.22,.012,16767487),v(ne,(3.032+ye)*V,-.15,(he-ue/2)*.75,.012,.22,.012,16767487)}function ke(V,he,Me,Se,Pe,Fe){let I=m(V,he,Me,Se);v(I,0,0,0,Pe,Pe,Pe,Fe,.04,.77);for(let X of[-1,1])for(let se of[-1,1])v(I,0,X*Pe/2,se*Pe/2,Pe,.018,.018,16772863),v(I,X*Pe/2,0,se*Pe/2,.018,Pe,.018,16772863),v(I,X*Pe/2,se*Pe/2,0,.018,.018,Pe,16772863);return I}let te=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([V,he,Me],Se)=>ke(j,V,-.75,he,Me,Se%2?15112935:11841532));v(ne,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function le(V,he,Me,Se,Pe,Fe,I=!1){let X=m(V,he,0,0),se=Array.from({length:33},(Ue,Be)=>[Me*.5*Kt(Be*Et/32),Se+Pe*qe(Be*Et/32),0]),Ee=x("arch"+Me,()=>{let Ue=new st,Be=[],D=[];for(let ee=0;ee<se.length;ee++){let[de,_e]=se[ee];if(Be.push(de/Me,-.5,0,de/Me,_e/(Se+Pe)-.5,0),ee){let ae=2*ee;D.push(ae-2,ae-1,ae,ae,ae-1,ae+1)}}return Ue.setIndex(D),Ue.setAttribute("position",new Qe(Be,3)),Ue.computeVertexNormals(),Ue});_(X,Ee,Fe,0,(Se+Pe)/2,0,.08,I?2:1).scale.set(Me,Se+Pe,1);let De=[[Me/2,.01,0],[Me/2,Se*.88,0],...se,[-Me/2,Se*.88,0],[-Me/2,.01,0]];if(A(X,De,.105,I?9864174:15434689,.68),A(X,De,.043,I?15782655:16766185,.55).position.z=.088,A(X,De,.023,Bt,.15).position.z=.124,!I){for(let Ue of[-1,0,1]){let Be=Se+Pe*Math.sqrt(1-Ue*Ue*.31);v(X,Ue*Me*.277,Be/2,.03,.061,Be,.075,14385595,.016),v(X,Ue*Me*.277,Be/2,.075,.022,Be,.015,16774907)}v(X,0,Se*.94,.05,Me,.062,.075,14189765,.012),v(X,0,Se*.94,.09,Me,.02,.02,Bt)}v(X,0,.12,.1,Me+.14,.19,.25,16754644,.038)}le(oe,.36,4.63,2.31,1.09,16767981),le(ce,.12,3.65,2.05,1.47,5652906,!0);for(let[V,he,Me]of[[oe,-2.39,1],[ce,2.48,.95],[ce,-2.44,.84]])v(V,he,.49,0,Me,.97,.11,16760031,.035,.59),v(V,he,.97,0,Me,.055,.15,16772351,.018,.75);let N=m(oe,1.19,.02,.37);v(N,0,1.01,0,2.09,2,.51,13588376,.05);for(let V of[1.37,2.03,.71])v(N,0,V,.02,2.18,.072,.62,16755924,.022);for(let V=0;V<11;V++)for(let he of[0,1]){let Me=.35+.19*Ya(qe(V*4+he));v(N,-.89+V*.174,.75+he*.66+Me*.5,.29,.146,Me,.22,[14385339,16225731,11113179,16761565,16764060][(V+he*3)%5],.013),v(N,-.89+V*.174,.84+he*.66,.405,.116,.025,.016,16772341)}let Q=m($,.58,0,1.09);T(Q,0,0,1.75,.91,.55),v(Q,0,.43,-.51,2.63,.94,.37,16082590,.16),v(Q,0,.29,0,2.64,.36,1.04,15160727,.13);for(let V of[-1,1]){v(Q,V*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,v(Q,V*.52,.53,.05,1.03,.25,.92,16751300,.11),v(Q,V*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let he of[-1,1])M(Q,V*1.03,.095,he*.37,.071,.19,13587357)}v(Q,.68,.88,-.09,.57,.52,.24,oo,.116).rotation.z=.25;let ve=m(oe,-1.76,0,.49);T(ve,0,0,.64,.57),M(ve,0,.35,0,.36,.66,12100078,.26),M(ve,0,.65,0,.38,.074,16569850),M(ve,0,.69,0,.31,.024,7627949);for(let V=0;V<9;V++)M(ve,0,.76+V*.17,0,.09,.17,V%2?7625640:8877254,.128);for(let V=0;V<12;V++){let he=m(ve,0,2.12,0);he.rotation.y=V*2.4;let Me=[],Se=[];for(let Pe=0;Pe<=9;Pe++){let Fe=Pe/9,I=.158*qe(Fe*Et)**.74,X=.62*qe(2.9*Fe)+Fe*(V%2?.47:-.28),se=Fe*(V%2?.66:1.02);if(Me.push(se,X,-I,se,X+.55*I,0,se,X,I),Pe)for(let Ee=0;Ee<2;Ee++){let Te=Pe*3+Ee;Se.push(Te-3,Te-2,Te,Te,Te-2,Te+1)}}_(he,x("leaf"+V%2,()=>{let Pe=new st;return Pe.setAttribute("position",new Qe(Me,3)),Pe.setIndex(Se),Pe.computeVertexNormals(),Pe}),[11573990,9476325,9073100][V%3],0,0,0,.47)}let xe=m(K,.74,0,.68);T(xe,0,0,1.43,.68,.42);for(let V of[-.86,.86])for(let he of[-.31,.31])v(xe,V,.47,he,.11,.93,.11,14844866,.03);v(xe,0,.96,0,2.13,.15,1.04,16755418,.065);let Ce=m(xe,.23,1.08,-.12);Ce.rotation.y=-.22,v(Ce,0,.02,0,.64,.14,.52,14128601,.05),v(Ce,0,.54,0,1.08,.93,.65,16767983,.12,.6),v(Ce,0,.56,.33,.91,.72,.07,6769042,.034),v(Ce,0,.56,.37,.8,.6,.04,5723834,.02),v(Ce,0,.56,.396,.4,.26,.014,16770796);for(let V of[-1,1])v(Ce,V*.094,.626,.408,.235,.026,.018,16739751).rotation.z=V*.58;v(xe,.2,1.073,.34,.94,.081,.3,Bt,.03);for(let V=0;V<9;V++)for(let he=0;he<3;he++)v(xe,-.183+V*.095,1.12,.248+he*.091,.08,.024,.071,16230870);v(xe,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let V of[-1,1])v(xe,V*.44,.68,-.417,.83,.31,.06,16758486,.025),w(xe,V*.44,.68,-.459,.059,.059,.039,oo,.74);for(let V=-2;V<=2;V++)v(Ce,V*.096,.6,-.329,.036,.28,.02,11306680,.009);let Re=m(ie,-2.39,.01,-2.33);T(Re,0,0,.75,.74);for(let V=0;V<3;V++){let he=m(Re,0,V*.129+.076,0);he.rotation.y=.17*V,v(he,0,0,0,.67,.113,.74,[11766998,16745388,8360427][V],.023),v(he,-.02,0,0,.66,.066,.746,Bt)}let Le=m(ie,2.44,.016,2.44);Le.rotation.y=-2.36,T(Le,0,0,.52,.43),M(Le,0,.048,0,.22,.09,15492522),M(Le,0,.275,0,.056,.48,12160987),v(Le,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let V of[-1,1]){v(Le,0,.66,V*.196,.306,.193,.021,Bt,.01);for(let he of[-1,1])v(Le,he*.077,.705,V*.21,.189,.02,.014,16738721).rotation.z=he*.54}v(Le,0,.892,0,.415,.018,.07,8597870,.009);let be=m(j,2.661,.673,2.254);be.rotation.y=-2.36;let pe=m(be);M(pe,0,.227,0,.022,.45,9981842),v(pe,.099,.422,0,.24,.152,.025,16736409,.012),w(pe,0,0,0,.065,.065,.06,oo);let Ie=Array.from({length:9},(V,he)=>{let Me=m(j);for(let Se=0;Se<2;Se++)w(Me,0,0,0,.027,.117,.026,he%3?16774845:Bt).rotation.z=Se*Et/2;return Me}),we=m(oe,1.72,0,.88);M(we,0,2.8,0,.022,1.02,11299753),M(we,0,2.45,0,.11,.12,16755320);let ge=m(j,-1.99,2.18,-1.72);w(ge,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let me=m(j,.97,2.4,-2.13);v(me,0,0,0,.46,.29,.04,16774652,.018);for(let V of[-1,1])v(me,V*.11,.06,.027,.26,.03,.02,16206492).rotation.z=V*.59;let fe=Array.from({length:3},()=>{let V=m(j);for(let he of[-1,1])v(V,0,.092*he,0,.18,.044,.045,16773286,.018);return v(V,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,V});return O&&(Th({decor:ie,left:oe,right:ce,lowLeft:$,lowRight:K,tile:ne,jewels:te,couch:Q,desk:xe,shelf:N,post:Le,flag:be,basket:Re,globe:we,lamp:ge,plant:ve,arch:le,obj:_,group:m,box:v,cyl:M,ball:w,shadow:T,tube:A,shape:x})({layout:Eh()}),me.position.x=xe.position.x+.23,me.position.z=K.position.z+xe.position.z),{decor:ie,effects:j,left:oe,right:ce,pc:Ce,couch:Q,tile:ne,shelf:N,desk:xe,plant:ve,jewels:te,lamp:ge,ping:me,dreams:fe,rod:pe,stars:Ie,post:Le}}let S=R(!1),C=S.couch,U;function q(O,ie,j,oe,ce,$){let K=m(b,ie,0,j);K.scale.setScalar(oe);let ne=T(K,0,0,1.28,.91,.52,.035);T(K,0,0,.64,.41,.56,.042);let ue=m(K),ye=m(ue,0,1.23,.02),ke=[],te=[],le=[],N=[],Q=O===1,ve=O===2,xe=O===3;w(ye,0,0,0,.79,.6,.572,ce,.26);let Ce=m(ue,0,.39,-.19);xe?(w(Ce,.63,.19,0,.27,.56,.26,ce).rotation.z=-.79,w(Ce,.94,.51,0,.213,.267,.204,Bt).rotation.z=-.79):w(Ce,.04,.1,-.26,.245,.245,.245,Bt),w(ue,0,.49,0,.43,.49,.35,ce),w(ue,0,.48,.21,.308,.34,.18,Bt);let Re=m(ye,0,-.178,.552);w(ye,0,-.141,.507,xe?.31:.237,.178,.092,Bt),w(Re,0,.102,.048,.068,.043,.031,$a),Re.position.z+=.052,A(Re,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,$a,.04);let Le=w(Re,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let ge of[-1,1]){let me=m(ye,(ve?.561:Q?.304:.37)*ge,.345,0);if(N.push(me),ve)w(me,0,.065,0,.263,.251,.168,ce),w(me,0,.074,.083,.174,.157,.104,$);else if(Q)w(me,0,.414,0,.215,.592,.153,ce),w(me,0,.448,.07,.127,.438,.104,$);else{let he=x("pointed",()=>{let Pe=new cn(1,16,14),Fe=Pe.attributes.position;for(let I=0;I<Fe.count;I++){let X=1-.51*Fe.getY(I);Fe.setX(I,Fe.getX(I)*X),Fe.setZ(I,Fe.getZ(I)*X)}return Pe.computeVertexNormals(),Pe});_(me,he,ce,0,.229,0,.16).scale.set(.274,xe?.462:.602,.219),_(me,he,$,0,.208,.12,.1).scale.set(.163,xe?.316:.39,.125)}let fe=m(ye,.298*ge,.044,.51);fe.rotation.y=ge*.282,le.push(fe),w(fe,0,0,.036,.086,.126,.064,$a,.13),w(fe,-.032,.053,.095,.024,.026,.014,Bt,.03).form.mode=1,w(ye,.48*ge,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=ge*.57,ke.push(w(K,.235*ge,.106,.093,.175,.114,.206,ce));let V=m(ue,ge*.34,.59,.175);te.push(V),w(V,0,-.101,.085,.124,.188,.153,ce).rotation.x=-.28,xe&&w(V,0,-.19,.141,.111,.099,.125,Bt)}if(Q){for(let ge of[-1,1])w(ye,.407+ge*.106,.499,.211,.134,.105,.061,6414299).rotation.z=ge*.43;w(ye,.407,.499,.277,.075,.072,.046,oo)}ve&&(M(ue,0,.698,0,.433,.146,8940772),v(ue,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let be=new B,pe=ve?Array.from({length:3},(ge,me)=>{let fe=m(b);return w(fe,0,0,0,.079,.079,.075,12312575,.74),w(fe,-.029,.042,.053,.019,.019,.019,Bt),fe}):[],Ie=-1,we=0;return{root:K,point:be,doze:pe,tick(ge,me,fe){let V=ge*(1.95+O*.21)+O*1.7,he=qe(ge*.94+O*2.11),Me=qe(V*1.24),Se=Math.max(0,Kt(V*.91))**8*(me?.135:.057);we+=(Number(me)-we)*(1-Math.exp(-8*Math.max(0,Math.min(.25,ge-Ie)))),Ie=ge;let Pe=ge%42,Fe=ve?y(Pe,6,7.8,17,19)*(1-we):0,I=xe?y(Pe,3,5,14,16):0,X=xe?y(Pe,5,5.6,13.4,14):0,se=Q?y(Pe,22,24,31,33):0,Ee=Q?y(Pe,2,4.5,10.5,13)+y(Pe,25,27,30,32):0,Te=Q?qe(Et*Ee):xe?qe(Et*I):0,De=Te*Math.abs(qe(7*ge))*(Q?.31:.12),Ue=ve?C.scale.y*.65:0;K.position.set(ie+.048*he+(Q?.38*Ee:xe?-.64*I:0),Ue,j+.042*Kt(ge*1.05+O*2.11)-(Q?.52*Ee:xe?.39*I:0));let Be=-fe+.47*qe(fe+.69813)*(1-we)+qe(V*.65)*.17+(Q?.29:xe?-.21:0),D=xe?y(Pe,2.3,3.3,13.9,14.9):0,ee=xe?D:Q?se:.64*Fe;K.rotation.y=E(Be,xe?3.4:Q?2.86:1.1,ee*(1-we));let de=Fe*.18;ue.position.y=.02+.025*Me+Se+De-de,ye.rotation.x=-.365+.054*qe(V*1.38)+.062*we*qe(V*3)+Fe*.53+.18*X-.32*se,ye.rotation.y=.13*Kt(V*.96)+qe(ge*2.2)*.13*X,ye.rotation.z=.065*Me+.29*Fe;let _e=Ya(qe(ge*.864+O*1.472+.51));for(let ae=0;ae<2;ae++){let Ae=ae*2-1;le[ae].scale.y=Math.max(.069,Math.min(1,_e*13+.055)*(1-Fe)),N[ae].rotation.z=Ae*(Q?-.21:xe?-.31:-.082)+.075*qe(V*1.72+Ae)+Ae*(De*.87+Fe*.12),te[ae].rotation.z=Ae*(.25+.16*Me+we*(1+.65*qe(3*V))+De),te[ae].rotation.x=-X*(1.89+.48*qe(ge*10+ae*Et)),te[ae].position.y=.59+.51*X,ke[ae].position.y=.112+Se+De+.05*Math.max(0,Ae*qe(V*1.78))+.09*Te*Math.max(0,Ae*qe(ge*9)),ke[ae].position.z=.093+de+.144*Te*Ae*Kt(ge*9)}for(let ae=0;ae<pe.length;ae++){let Ae=pe[ae],ze=(ge*.57+ae/3)%1;Ae.visible=Fe>.05&&K.visible,Ae.position.copy(K.position),Ae.position.y+=1.19+.81*ze,Ae.position.x+=.44+.14*qe(4*ze),Ae.position.z+=.39,Ae.scale.setScalar((.58+ze)*Fe*qe(Et*ze))}Ce.rotation.z=.19*Me,Ce.rotation.y=.35*qe(V*.98),Le.scale.y=.006+we*(.042+.032*qe(ge*18)),ne.scale.x=1.02-Se-De*.64},anchor(){return be.set(0,.62,0).applyMatrix4(ye.matrixWorld).applyMatrix4(W),{front:k.elements[2]*K.position.x+k.elements[10]*K.position.z>.35,x:.5+be.x/F,y:.5-be.y/F*852/736,r:K.scale.x/F,h:K.scale.x*(Q?1.33:1.08)/F}}}}let W=new yt,k=new yt,Z=r.getContext("2d",{alpha:!1}),P=Ta({actors:b,group:m,obj:_,shape:x,shadow:T,view:W,rot:k,box:v}),z,G=[P,q(1,-1.34,2.25,.743,16774117,16754877),q(2,-1.54,-.21,.785,7459327,12363004),q(3,2.13,-.94,.81,16751173,16769968)],F=9.25,J="",L,Y=[];function re(O){O.updateMatrixWorld(!0),O.traverseVisible(ie=>{if(!ie.form)return;let{v:j,n:oe,t:ce,count:$,col:K,gloss:ne,mode:ue}=ie.form;o.multiplyMatrices(W,ie.matrixWorld),i.set(o.elements),i.set(s.getNormalMatrix(o).elements,16),t.object(j,oe,ce,$,K,ne,ue)})}return(O,ie,j,oe,ce=!1,$=99,K={})=>{let ne=ie-.69813,ue=.441,ye=Math.max(1,Math.min(1160,Math.round(oe))),ke=Math.round(ye*736/852);if((r.width!==ye||!L)&&(r.width=ye,r.height=ke,L=new ImageData(new Uint8ClampedArray(n,t.image(),ye*ke*4),ye,ke)),K.ride)return z??=Lh({shape:x,obj:_,group:m,box:v,ball:w,tube:A,shadow:T,cyl:M}),P.scene.parent!==z.seat&&z.seat.add(P.scene),F=7.35,W.makeRotationX(.245).multiply(k.makeRotationY(ie+.55)),W.elements[13]=-1.31,t.begin(ye,ke,F,0),J="",P.tick(O,!1,0,!0,ie,$,{...K,prop:"none"}),z.update(O),re(z.world),Z.putImageData(L,0,0),[];P.scene.parent!==b&&b.add(P.scene);let te=K.visitor||0;if(P.scene.visible=!te,G.slice(1).forEach((D,ee)=>{D.root.visible=!te||te===ee+1}),ce)return F=1830*P.unit,W.makeRotationX(.126).multiply(k.makeRotationY(ie-.204)),W.elements[13]=-690*P.unit,W.elements[12]=-185*Kt(ie-.204)*P.unit,t.begin(ye,ke,F,0),J="",P.tick(O,!1,0,!0,ie,$,K),re(P.scene),Z.putImageData(L,0,0),[];let le=!te&&K.compare,N=!!le?.expanded,Q=!!le?.aligned,{decor:ve,effects:xe,left:Ce,right:Re,pc:Le,couch:be,tile:pe,shelf:Ie,desk:we,plant:ge,jewels:me,lamp:fe,ping:V,dreams:he,rod:Me,stars:Se,post:Pe}=N?U??=R(!0):S;F=N&&!le.equal?13.875:9.25,W.makeRotationX(ue).multiply(k.makeRotationY(ne)),W.elements[13]=-.89,Ce.visible=qe(ne)<-.06,Re.visible=Kt(ne)>.06,Le.visible=Kt(ne)>-.16,be.scale.y=.72+.28*Math.min(1,Math.max(0,1-qe(ne)*2));let Fe=K.life||c.sample(K.roomClock??O,O,ne,$,j===0,ro(Date.now())),I=Ih(Fe,N,Q,ne),X=I.phase,se=K.finish,Ee=X+"/"+(se||"home")+"/"+Number(N);if(Ee!==h){!N&&K.createInteriors&&!a&&(a=K.createInteriors({tile:pe,left:Ce,right:Re,shelf:Ie,couch:be,desk:we,plant:ge,group:m,ball:w,tube:A,box:v})),N||a?.(se),h=Ee,g0(t,X);let[,,,,D,ee,de]=kh[X],_e=(ae,Ae)=>{if(!ae.form||ae.form.mode===2||ae.form.mode===3)return;let ze=ae.form,Ge=ze.base??=ze.col,We=Ke=>1-Ae*(1-Ke);ze.col=Math.round((Ge>>16)*We(D))*65536+Math.round((Ge>>8&255)*We(ee))*256+Math.round((Ge&255)*We(de))};ve.traverse(ae=>_e(ae,1));for(let ae of G.slice(1))ae.root.traverse(Ae=>_e(Ae,.56))}let Te=ye+"/"+ie+"/"+Ee+"/"+F;t.begin(ye,ke,F,Te===J?1:0),Te!==J&&(re(ve),t.save(),J=Te);for(let D=0;D<me.length;D++)me[D].position.y=-.765+.106*qe(O*1.36+D);let De=I.postTime,Ue=X==="night"||X==="late";fe.scale.setScalar((Ue?1.11:1)+.037*qe(O*2.8)),fe.visible=Ce.visible;let Be=I.action==="receive"||I.action==="check";V.visible=Le.visible&&Be,V.position.y=2.39+.08*qe(O*6.2),V.scale.setScalar(.75+.19*qe(O*5));for(let[D,ee]of he.entries()){if(ee.visible=!te&&I.nap>.15,!ee.visible)continue;let de=(D/3+O*.49)%1;ee.position.set(I.x+.89*Kt(ne)+.14*qe(de*5),1.48+1.31*de,I.z+.86*qe(ne)),ee.scale.setScalar(Math.sin(Math.PI*de)*I.nap*(.68+de*.52)),ee.rotation.y=-ne,ee.rotation.z=.23*qe(de*5)}Me.rotation.z=-1.54*(1-y(De,0,.54,17.6,18.2));for(let D=0;D<Se.length;D++){let ee=D*2.4,de=Math.min(1,Math.max(0,(De-D*.045)/1.32)),_e=Se[D];_e.visible=de>0&&de<1,_e.position.set(Pe.position.x+.68*qe(ee)*de,.82+1.34*de-de*de*.45,Pe.position.z+.68*Kt(ee)*de),_e.rotation.y=-ne,_e.rotation.z=ee+de,_e.scale.setScalar(qe(Et*de)**.78)}for(let D=1;D<4;D++)G[D].root.scale.setScalar(N||Q?Ch:Hh[D]);if(G.forEach((D,ee)=>D.tick(O,j===ee,ne,!1,ie,$,{...K,life:I})),!te&&I.friend>.05){let D=G[1].root;D.rotation.y=E(D.rotation.y,1.48,I.friend),D.position.y+=I.friend*.18*Ya(qe(O*4))}if(te){let D=G[te].root;D.position.set(.65+.1*qe(O),0,.95+.1*Kt(O)),D.rotation.y=-ne+.18*qe(O*1.4)}if((N||Q)&&Zh(G,N,Q,ne),re(xe),re(b),Z.putImageData(L,0,0),Y=G.map(D=>D.anchor(F)),I.measure){let D=0;for(let ee=0;ee<10;ee++)for(let de=0;de<10;de++){let _e=4*(Math.floor(ke*(.18+.07*ee))*ye+Math.floor(ye*(.18+.07*de)));D+=L.data[_e]*.21+L.data[_e+1]*.72+L.data[_e+2]*.07}Y.light=D/25500}if(I.peek!=null){let D=P.joints.pawR.getWorldPosition(new B).applyMatrix4(W);Y.contact={x:.5+D.x/F,y:.5-D.y/F*852/736}}Y.targets=[];for(let[D,ee,de,_e,ae]of N?Ph(Le.visible,Ce.visible,Re.visible):[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Le.visible],["stars",.14,2.59,-2.87,Re.visible],["read",-1.77,.62,-.58,!0]]){if(!ae)continue;let Ae=new B(ee,de,_e).applyMatrix4(W);Y.targets.push({name:D,x:.5+Ae.x/F,y:.5-Ae.y/F*852/736})}return Y}}var Nh=(r,e)=>r?.querySelector(e)?.textContent.trim()||"";function Uh(r,e){return[...r.querySelectorAll("dt")].find(n=>n.textContent.trim()===e)?.nextElementSibling?.textContent.trim()||""}function v0(r){return[...r.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,t,n,i])=>Number(t)*1e4+Number(n)*100+Number(i))}var Fh=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),Bh=r=>r.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),xi=(r,e=24)=>[...r].length>e?[...r].slice(0,e-1).join("")+"…":r;function Oh(r,e,t){let n=[...r.querySelectorAll("section:not(#post)")],i=[],s="",o,a=e.cloneNode(!0);function h(){o=Fh();let l=[];function f(g,x){let m=Nh(g,"h2"),_=Uh(g,x===2?"期限":"いつ"),v=Uh(g,"どこ"),w=v0(_),A=w.at(-1);if(!m||A<o||g.querySelector('[data-state="visited"]'))return;let M=!!g.querySelector('[data-act="join"][aria-pressed="true"]'),H=/相談中|未定|候補|仮決定/.test(Nh(g,".flag"))||_.includes("（仮）"),y=g.querySelector('[data-state="like"]'),E=w.length>1&&w[0]<=o?A:w[0],T=Bh(_.split("〜").at(-1))+(_.includes("（仮）")?"（仮）":""),b=[];if(x===0){let[R,S]=T.split(/\s+/),C=v&&m.includes(v)?v:m;b=[R?R+"は"+C+"にゃ！":m+"にゃ！",S?S+"の予定だよ！":m+"、楽しみだね！",(v||C)+"、楽しみだね♪",R?R+"の予定を見てね！":m+"を見てね！"]}else x===2?b=[m+"、確認してね！",T?xi(m,12)+"の期限は"+T+"だよ！":m+"、忘れずにね！"]:(b=[xi(m,18)+(y?"、気になるね！":"、どうかな？")],T&&b.push(xi(m,12)+"は"+T+(w.length>1?"までだよ！":"だよ！")),v&&b.push(xi(m,13)+"は"+xi(v.split("（")[0],12)+"だよ"));l.push({card:g,type:x,joined:M,pending:H,lines:b.map(R=>xi(R,28)),due:E??1/0,when:_,place:v,name:m,active:!!y})}n.forEach((g,x)=>g.querySelectorAll(":scope > article:not(.logs)").forEach(m=>f(m,x))),l.sort((g,x)=>g.due-x.due||g.type-x.type||Number(x.active)-Number(g.active));let d=l[0],u=l.find(g=>!g.type),p=JSON.stringify(l.map(g=>[g.name,g.when,g.place,g.type,g.active,g.joined,g.pending]));if(p!==s){if(s=p,t(l),i=d?[...d.lines,...l.slice(1).flatMap(g=>g.lines.slice(0,2))]:["お手紙、来るかな？","次はどこに行こう？"],u&&u.when==="2026年12月31日（木） お昼"&&u.place==="びっくりドンキー"&&u.name==="家族でびっくりドンキー")e.querySelector(".label").innerHTML=a.querySelector(".label").innerHTML,e.lastElementChild.innerHTML=a.lastElementChild.innerHTML;else{let g=u||d,x=e.querySelector(".label");x.lastChild.textContent=u?"次の集まり":g?.type===2?"タスク":"気になるイベント",e.lastElementChild.textContent=g?xi([Bh(g.when),g.name].filter(Boolean).join("　"),42):""}e.hidden=!d,e.onclick=()=>{let g=u||d;g&&(r.querySelectorAll("nav button")[g.type===1?2:0].click(),g.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}h();let c=new MutationObserver(h);for(let l of n)c.observe(l,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||h()}),setInterval(()=>{o!==Fh()&&h()},6e4),l=>i[l%i.length]}var x0={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},M0=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+x0[r]+'"/></svg>',lt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=qn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":M0(r)},Mi=(r="nebula",e="nebula")=>'<img class="pet" src="muse/'+r+(r==="moco"?".webp":".png")+'" alt="'+e+'">',qh="自分",Wh="nebula（"+qh+"）",vn=(r,e,t,n="")=>"<dt>"+lt(r)+e+'</dt><dd class="'+n+'">'+t+"</dd>",Xh=(r,e,t)=>'<a class="'+t+'" href="'+r+'" target="_blank" rel="noopener noreferrer">'+e+"</a>",Yh=r=>Xh(r,"<span>公式ページを見る</span>"+lt("external"),"official"),$h=r=>Xh("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(r),r,"venue"),Jh='<button data-act="edit">'+lt("edit")+'編集</button><button data-act="delete" aria-label="削除">'+lt("trash")+"</button>",Qa=(r=!1)=>'<div class="actions">'+(r?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+lt("heart")+"<span>1</span></button>":"")+Jh+"</div>",zh="家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。";function Vh(r,e,t,n){return'<div class="message '+(r?"mine":"")+'">'+(r?Mi("mail"):Mi("moco","モコ"))+"<div><b>"+e+"</b><p>"+t+"</p></div><time>"+n+"</time></div>"}function y0(r,e,t,n){return'<button class="log" data-jump="'+r+'">'+Mi("mail")+'<span><span class="loghead"><b>'+Wh+"</b><strong>"+e+"…</strong><time>"+t+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+lt("mail")+"nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>"}var b0=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${vn("people","だれ",'<div class="attend"><span>'+Mi()+Mi("fox","参加者")+'</span><button data-act="join" aria-pressed="true">'+lt("check")+"参加中</button></div>")}
 ${vn("date","いつ","2026年12月31日（木） お昼")}
 ${vn("pin","どこ",$h("びっくりドンキー"),"place")}
 ${vn("train","最寄","未確認","muted")}
 ${vn("wallet","料金","1人あたり1,000〜1,600円くらい（目安）")}
 </dl>
 ${Yh("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${lt("chat")}まとめ</h3>
 <p>${zh}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${Vh(!1,"モコ（家族）",zh,"12/29 10:00")}
 ${Vh(!0,Wh,"お昼の候補だにゃ。お店と時間はこれから決めようにゃ。","12/29 11:00")}
 </div>
 ${Qa(!0)}
 </div>
</article>
<article class="logs">
 <h3>${lt("chat")}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${y0("beyond","ヨ","12/28","あと13日で終了にゃ（1月11日まで）")}
</article>`,_0=[{id:"beyond",title:"ヨシロットン展 彼方との交信／BEYOND EARTH",image:"beyond.webp",tag:"もうすぐ終わる・あと13日　気になる",status:"visited",review:!0,description:"アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。",date:"2026年10月30日（金）〜2027年1月11日（月・祝）",place:"TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）",station:"未確認",price:"一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"雨穴の変な世界展。",image:"uketsu.webp",status:"like",description:"雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。",date:"2026年10月23日（金）〜2027年1月17日（日）",place:"寺田倉庫 G1ビル",station:"りんかい線天王洲アイル駅B出口から徒歩4分",price:"前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料",deadline:"前売券はご来場前日23:59まで",url:"https://uketsu.jp/museum/"},{id:"musical",title:"ミュージカル『バック・トゥ・ザ・フューチャー』",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function w0(r){return`<article id="${r.id}">
 <div class="hero art"><img src="muse/${r.image}" alt="${r.tag||"気になる"}"></div>
 <div class="pad">
 ${r.date?`<div class="author">${r.review?"<span>"+lt("eye")+"要確認</span>":""}${qh}が追加</div>`:""}
 <h2>${r.title}</h2>
 ${r.date?`<p class="description">${r.description}</p><dl>
 ${vn("date","いつ",r.date)}
 ${vn("pin","どこ",$h(r.place),"place")}
 ${vn("train","最寄",r.station,r.station==="未確認"?"muted":"regular")}
 ${vn("wallet","料金",r.price)}
 ${r.deadline?vn("ticket","締切",r.deadline,"deadline"):""}</dl>`:""}
 ${Yh(r.url)}
 ${r.status?`<div class="response" data-state="${r.status}"></div>`:""}
 ${Qa()}
 </div></article>`}function Ja(r){let e=r.dataset.state==="like",t=r.dataset.state==="visited";r.innerHTML=`<div class="interest">${e?"<b>興味がある人 1人</b>"+Mi():"まだ誰も「興味がある」と言っていません。"}</div>
 <p class="hint">あと${e?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${t?'<div class="visited">もう行った人 1人 <span>'+Mi()+lt("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${e}">${lt("heart")}<span>興味がある${e?"（取り消す）":""}</span></button>
 <button data-act="visited" aria-pressed="${t}">${lt("check")}<span>もう行った${t?"（取り消す）":""}</span></button>
 </div>`}var Gh=["home","letters","events"];function Qh(r,e,t){let n=new URL(location.href),i=d=>'<button class="create" data-act="add">'+lt("plus")+d+"を追加</button>";r.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${lt("home")}ホーム <small>1</small></button>
 <button>お手紙</button>
 <button>気になるイベント <small>3</small></button>
 </nav>
 <section>${b0}</section>
 <section id="post" hidden></section>
 <section hidden>${i("イベント")}${_0.map(w0).join("")}</section>
`;let s=[...r.querySelectorAll("nav button")],o=[...r.querySelectorAll("section")];function a(d){s.forEach((p,g)=>p.setAttribute("aria-pressed",d===g)),o.forEach((p,g)=>p.hidden=d!==g);let u=new URL(location.href);u.searchParams.set("tab",Gh[d]),history.replaceState(null,"",u)}function h(){o.forEach((d,u)=>{u!==1&&(s[u].querySelector("small").textContent=d.querySelectorAll(":scope > article:not(.logs)").length)});for(let d of r.querySelectorAll("[data-jump]"))d.hidden=!document.getElementById(d.dataset.jump)}let c=d=>d?.scrollIntoView({block:"start",behavior:t?"instant":"smooth"});s.forEach((d,u)=>d.onclick=()=>a(u)),e.onclick=()=>{a(0),c(r.querySelector("#dinner")||r)},r.querySelectorAll(".response").forEach(Ja),a(Math.max(0,Gh.indexOf(n.searchParams.get("tab")||"letters")));let l=document.createElement("dialog");l.className="sheet",document.body.append(l);function f(d,u,p){let g=d==="delete",x=d==="add",m=!1,_=g?"削除":x?"追加":"保存",v=x?m?"タスクを追加":"イベントを追加":u.querySelector("h2").textContent;l.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+_+"</button></div></form>",l.querySelector("h3").textContent=v,l.querySelector("[type=button]").onclick=()=>l.close();let w=[];function A(M,H,y=!1){let E=document.createElement(y?"textarea":"input"),T=document.createElement("label");T.textContent=M,E.value=H?.textContent||"",E.required=w.length===0,E.maxLength=y?1200:200,T.append(E),l.querySelector(".inputs").append(T),w.push({input:E,el:H})}if(!g&&(A(x&&!m?"イベント名・URL・説明":m?"タスク名":"タイトル",u?.querySelector("h2")),!x)){let M=u.querySelector(".description");M&&A("概要",M,!0),u.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(H=>A(H.previousElementSibling.textContent,H.querySelector("a")||H))}l.querySelector("form").onsubmit=M=>{if(M.preventDefault(),g)u.remove();else if(x){let H=document.createElement("article");H.className=m?"task":"",H.innerHTML='<div class="pad"><h2></h2>'+(m?'<div class="finish"><button data-act="complete">'+lt("check")+"完了にする</button>"+Jh+"</div>":'<div class="response"></div>'+Qa())+"</div>",H.querySelector("h2").textContent=w[0].input.value.trim(),p.querySelector(".create").after(H),m||Ja(H.querySelector(".response"))}else for(let{input:H,el:y}of w)y.textContent=H.value.trim(),y.matches(".venue")&&(y.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(y.textContent));l.close(),h()},l.showModal()}r.onclick=d=>{let u=d.target.closest("button");if(!u||u.closest("#post"))return;if(u.dataset.jump){let _=document.getElementById(u.dataset.jump);if(!_)return;a(o.indexOf(_.closest("section"))),_.closest("details")&&(_.closest("details").open=!0),c(_);return}let p=u.dataset.act;if(!p)return;let g=u.getAttribute("aria-pressed")==="true",x=u.closest("article"),m=u.closest("section");if(p==="join")u.setAttribute("aria-pressed",!g),u.innerHTML=g?"参加する":lt("check")+"参加中",x.querySelector(".attend img").hidden=g;else if(p==="like")u.setAttribute("aria-pressed",!g),u.querySelector("span").textContent=g?"0":"1";else if(p==="interested"||p==="visited"){let _=u.closest(".response");_.dataset.state=g?"none":p==="visited"?"visited":"like",Ja(_),_.querySelector('[data-act="'+p+'"]').focus({preventScroll:!0})}else if(p==="complete"){let _=m.querySelector("details"),v=!x.closest("details");v?(_.append(x),_.open=!0):_.before(x),u.innerHTML=lt("check")+(v?"未完了に戻す":"完了にする");let w=x.querySelector(".flags span:nth-child(2)");w&&(w.innerHTML=v?lt("check")+"完了":lt("circle")+"未完了",w.previousElementSibling.hidden=v),h()}else f(p,x,m)}}function jh(r){for(let i of r.querySelectorAll("dd")){if(i.children.length)continue;let s=i.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);s.length>1&&i.replaceChildren(...s.map((o,a)=>a%2?Object.assign(document.createElement("span"),{className:"unit",textContent:o}):o))}let e=r.querySelector("nav"),t=document.createElement("i");t.ariaHidden="true",t.className="lens",e.append(t);function n(){let i=e.querySelector("[aria-pressed=true]");i&&(t.style.width=i.offsetWidth+"px",t.style.transform="translateX("+i.offsetLeft+"px)")}new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),n()}var ao=["January","February","March","April","May","June","July","August","September","October","November","December"],S0={o:[170,"M85 86 C136 86 170 126 170 180 C170 235 135 275 85 275 C35 275 0 235 0 180 C0 126 34 86 85 86 Z M85 145 C52 145 52 216 85 216 C118 216 118 145 85 145 Z"],s:[141,"M133 111 C146 130 132 154 114 154 C99 154 91 144 76 144 C60 144 58 157 73 162 L100 171 C127 180 141 193 141 218 C141 253 112 275 69 275 C42 275 18 266 6 251 C-9 232 3 207 23 207 C40 207 48 219 68 219 C84 219 87 206 70 201 L45 193 C16 184 3 169 3 144 C3 109 34 86 74 86 C100 86 122 96 133 111 Z"],t:[121,"M24 92 V79 Q24 47 57 47 Q90 47 90 79 V92 H93 Q117 92 117 118 Q117 146 93 146 H90 V194 Q90 207 100 207 C119 207 125 231 116 249 C109 264 96 272 73 272 C40 272 24 252 24 215 V146 Q0 146 0 119 Q0 92 24 92Z"],c:[163,"M88 86 C118 86 145 97 157 117 C169 136 155 159 137 162 Q122 165 108 155 C89 141 65 151 65 180 C65 203 83 222 108 206 Q129 192 145 201 C161 210 166 229 156 245 C143 265 117 275 88 275 C37 275 0 237 0 180 C0 126 37 86 88 86Z"],h:[182,"M0 237 V69 Q0 34 33 34 Q67 34 67 69 V107 Q83 86 116 86 C156 86 182 116 182 163 V236 Q182 272 149 272 Q115 272 115 236 V175 C115 136 67 136 67 176 V237 Q67 272 33 272 Q0 272 0 237Z"],i:[96,"M0 139 C0 114 11 102 34 102 Q68 102 68 139 V194 Q68 208 78 211 C96 216 100 237 91 253 C83 267 68 272 51 272 C15 272 0 250 0 215 Z M37 12a34 34 0 1 0 0 68a34 34 0 1 0 0 -68Z"],J:[159,"M89 67Q89 32 124 32T159 67V182C159 239 132 275 76 275C43 275 20 262 6 241C-9 218 6 190 31 190C48 190 54 211 72 211Q89 211 89 182Z"],F:[167,"M0 235V74Q0 35 39 35H136Q167 35 167 65T136 95H70V131H120Q150 131 150 160T120 189H70V235Q70 272 35 272T0 235Z"],M:[262,"M0 237V77C0 22 69 18 90 62L131 151L172 62C193 18 262 22 262 77V237Q262 272 229 272T196 237V158L162 230C149 257 113 257 100 230L66 158V237Q66 272 33 272T0 237Z"],A:[226,"M3 227L62 70C81 19 145 19 164 70L223 227C239 273 175 293 160 247L156 234H70L66 247C51 293 -13 273 3 227ZM88 178H138L113 101Z"],S:[184,"M171 64C192 92 167 123 139 113C122 107 110 94 87 94C66 94 60 112 84 120L123 132C161 144 184 164 184 202C184 246 149 275 92 275C56 275 24 264 7 244C-12 222 9 183 40 195C58 202 70 214 96 214C118 214 122 196 99 189L61 177C23 165 3 144 3 108C3 65 37 32 91 32C127 32 154 44 171 64Z"],O:[227,"M113 32C182 32 227 83 227 154S182 275 113 275S0 225 0 154S44 32 113 32ZM113 96C54 96 54 211 113 211S172 96 113 96Z"],N:[214,"M0 237V77C0 28 53 16 78 55L146 158V68Q146 32 180 32T214 68V230C214 278 163 289 138 253L68 149V237Q68 272 34 272T0 237Z"],D:[212,"M0 232V75Q0 35 40 35H93C166 35 212 81 212 153C212 225 166 272 93 272H40Q0 272 0 232ZM70 98V209H91C157 209 157 98 91 98Z"],a:[180,"M117 105C134 75 180 86 180 119V239C180 275 136 284 117 256C80 298 0 272 0 181C0 92 78 61 117 105ZM91 145C56 145 56 215 91 215C125 215 125 145 91 145Z"],b:[180,"M0 69Q0 34 33 34Q67 34 67 69V103C109 64 180 99 180 181C180 266 109 298 63 256C45 284 0 275 0 239ZM89 145C55 145 55 215 89 215C124 215 124 145 89 145Z"],e:[172,"M64 199C68 225 96 228 121 216C155 199 177 241 145 261C90 294 0 270 0 182C0 124 35 86 88 86C142 86 172 129 172 174Q172 198 145 198ZM58 163H116C115 119 59 119 58 163Z"],g:[180,"M115 104C131 75 180 85 180 120V245C180 308 141 338 87 338C60 338 39 333 21 321C-4 304 12 266 42 275C66 282 111 300 113 246C66 286 0 254 0 176C0 97 74 62 115 104ZM91 144C56 144 56 208 91 208C125 208 125 144 91 144Z"],l:[85,"M0 68Q0 34 33 34Q67 34 67 68V193C67 209 85 211 85 235C85 257 71 272 50 272Q0 272 0 210Z"],m:[270,"M0 236V122C0 87 42 74 62 103C84 80 126 79 145 108C183 65 270 81 270 159V236Q270 272 238 272T206 236V172C206 138 167 138 167 172V236Q167 272 135 272T103 236V172C103 138 64 138 64 172V236Q64 272 32 272T0 236Z"],n:[182,"M0 236V122C0 88 42 73 64 104C102 67 182 83 182 163V236Q182 272 149 272Q115 272 115 236V175C115 136 67 136 67 176V237Q67 272 33 272Q0 272 0 236Z"],p:[180,"M0 302V121C0 87 46 74 63 104C108 62 180 97 180 181C180 264 109 297 67 257V302Q67 337 33 337Q0 337 0 302ZM89 145C55 145 55 215 89 215C124 215 124 145 89 145Z"],r:[134,"M0 237V122C0 88 43 74 62 105C91 72 134 85 134 121C134 143 121 155 101 156C78 157 67 168 67 192V237Q67 272 33 272Q0 272 0 237Z"],u:[182,"M0 125Q0 89 33 89Q67 89 67 125V187C67 227 115 227 115 187V125Q115 89 149 89Q182 89 182 125V241C182 274 140 288 119 257C81 294 0 279 0 198Z"],v:[181,"M3 135C-13 91 49 68 64 110L91 190L117 110C132 68 194 91 178 135L137 242C121 283 61 283 45 242Z"],y:[181,"M3 135C-13 91 49 68 64 110L92 183L118 110C133 68 196 90 178 136L109 315C93 356 32 336 47 294L59 261Z"]};function Kh(r){let e=ao[r-1],t=0,n="";for(let s of e){let[o,a]=S0[s];n+='<path transform="translate('+t+')" d="'+a+'"/>',t+=o+19}let i=t-19+44;return'<svg class="art month-sign" aria-hidden="true" focusable="false" width="'+i/10+'" height="36" viewBox="-21 0 '+i+' 360"><defs><g id="month-cut" fill-rule="evenodd">'+n+'</g><linearGradient id="month-face" x1="0" y1="0" x2=".14" y2="1"><stop stop-color="#454953"/><stop offset=".23" stop-color="#202329"/><stop offset=".48" stop-color="#090a0c"/><stop offset=".55" stop-color="#15171b"/><stop offset=".83" stop-color="#090a0c"/><stop offset="1" stop-color="#1b1d21"/></linearGradient><linearGradient id="month-rim" x2=".22" y2="1"><stop stop-color="#d7dbe0"/><stop offset=".18" stop-color="#808690"/><stop offset=".34" stop-color="#393e43"/><stop offset=".75" stop-color="#111216"/><stop offset="1" stop-color="#595b5e"/></linearGradient></defs><g stroke-linejoin="round"><use href="#month-cut" transform="translate(2 13)" fill="#030407" stroke="#070809" stroke-width="4"/><use href="#month-cut" transform="translate(1 7)" fill="#30343a" stroke="#17191b" stroke-width="5"/><use href="#month-cut" fill="url(#month-face)" stroke="url(#month-rim)" stroke-width="5"/></g></svg>'}var ed=`/* Full page with the settings bar's surface, cap and safe-area spacing. */
.month-feed[hidden]{display:none}
.month-feed{
 position:fixed;inset:0;z-index:30;height:100vh;height:100dvh;
 display:grid;grid-template-rows:auto minmax(0,1fr);overflow:hidden;
 background:var(--matte);overscroll-behavior:contain;
 --gutter:20px;
}
.months,.month-feed .entries{width:min(100%,460px);margin-inline:auto;padding-inline:var(--gutter)}
.months{
 display:grid;grid-template-columns:1fr auto 1fr;align-items:center;
 padding-top:calc(12px + env(safe-area-inset-top));
}
.months h2{display:grid;justify-items:center;margin:0;position:relative}
.months h2 small{font:700 12px/16px var(--seed);color:#555f6d;letter-spacing:.16em;padding-left:.16em;font-variant-numeric:tabular-nums}
.month-sign{display:block;width:auto;max-width:calc(100vw - 130px);filter:drop-shadow(.35px 1.25px .65px #10121b44) drop-shadow(1px 2.25px 2.6px #27304425)}
.months h2 span{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
.months .years{width:44px;height:44px;justify-content:center;border-radius:50%;background:var(--top);box-shadow:var(--lift);color:#314761}
.months .years:active{box-shadow:var(--recess)}
.months button svg:not(.art){width:21px;height:21px;stroke-width:1.7}
@media(max-width:370px){.month-feed{--gutter:15px}}
.months .ticks{display:grid;grid-template-columns:repeat(12,1fr);grid-column:1/-1;margin:0 -2px}
.months .ticks button{height:32px;min-height:32px;padding:0 2.5px;min-width:0}
.months .ticks i{width:100%;height:3px;background:#d6dbe3;border-radius:5px}
.months .ticks .filled{background:#8294a8}
.months .ticks .now{background:var(--pink);height:5px}
.month-view{min-width:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;scrollbar-width:none;min-height:0;outline:none}
.month-feed .months button:focus{outline:none}
.month-feed.using-keys .months button:focus,
.month-feed.using-keys:has(.month-view:focus) h2{outline:2px solid #57748c;outline-offset:2px;border-radius:9px}
.month-feed.using-keys .years:focus{border-radius:50%}
.month-feed.using-keys .ticks button:focus{outline-offset:-2px}
@media(forced-colors:active){
 .month-sign{display:none}
 .months h2 span{position:static;clip-path:none;width:auto;height:auto;font-size:18px}
 .month-feed .months button:focus{outline-color:Highlight}
}
.month-view::-webkit-scrollbar{display:none}
.month-feed .entries{padding-block:10px max(28px,env(safe-area-inset-bottom));container-type:inline-size}
@media(prefers-reduced-motion:no-preference){
 .month-view{animation:album-arrive .21s ease-out}
 @keyframes album-arrive{from{opacity:.35;transform:translateY(6px)}}
}
.month-feed .paper aside{font-size:14px;padding:12px 0 0;line-height:1.7}
.month-feed footer .respond,.month-feed footer .heart{display:flex;align-items:center;justify-content:center;gap:6px;min-width:44px}
.month-feed footer .heart.liked{color:var(--pink)}
.month-feed footer .heart.liked svg{fill:currentColor}
.month-view.vacant{display:grid;place-items:center}
.month-feed .quiet{display:grid;justify-items:center;gap:26px;padding-bottom:10dvh;color:#586880}
.month-feed .quiet p{margin:0;font-size:14px;letter-spacing:.03em}
.month-feed .quiet span{display:grid;place-items:center;border-radius:24px;width:118px;height:88px;box-shadow:var(--card);color:#a2afbf}
.month-feed .quiet svg:not(.art){width:57px;height:57px;stroke-width:1.2;filter:drop-shadow(0 1px 0 #fff)}
@media(prefers-reduced-motion:reduce){.months button{transition:none}}
@media(forced-colors:active){.month-feed .ticks .now{outline:2px solid Highlight}}

/* Each plinth receives its own static pool of light, behind the print. */
.month-feed .pedestal{
 position:relative;isolation:isolate;
 background:var(--grain),
 radial-gradient(ellipse 48% 64% at 42% 4%,#fff 0%,#fffefdf2 30%,#ffffff00 96%),
 radial-gradient(ellipse 82% 96% at 50% 36%,#f9fafc 32%,#edeff3 79%,#e5e8ee 100%);
 box-shadow:var(--card),0 9px 15px -9px #25304522;
}
.month-feed .pedestal>.paper{
 background:var(--grain),radial-gradient(ellipse 57% 80% at 43% 4%,#fff 1%,#fffefa 38%,#fffaf4 82%,#fcf5ed 100%);
}
.month-feed .month-view:not(.vacant){
 background:linear-gradient(180deg,transparent,#58677f0c 72px);
}
.month-feed .pedestal::before{
 content:"";position:absolute;pointer-events:none;z-index:-1;
 inset:-16px -4% 0;border-radius:28px;
 background:radial-gradient(ellipse 45% 46% at 43% 21%,#fffefafa 0%,#fffefcc9 36%,#fff0 100%);
}
`;var T0=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}),In=(r=Date.now())=>T0.format(r);function ja(r,e=In()){return Math.max(0,3-r.filter(t=>t.date.slice(0,7)===e.slice(0,7)).length)}function td(r,e,t=In()){return!ja(r.added,t)||r.added.some(n=>n.id===e.id)?!1:(r.added.unshift({...e,date:t}),!0)}function nd(r,e=In()){return Math.max(0,Math.round((Date.parse(e)-Date.parse(r.date))/864e5))}var Ka=[{id:"lake",name:"Nebula",date:"2026-12-25",stamp:"A",title:"またキャンプに行こうね",body:"湖のそばで、夕焼けが星空に変わるまで、みんなで火を囲んだにゃ。",note:"次は、あったかいココアも持っていこう。",photo:"湖のほとりで",statue:!0,likes:2,replies:[["モコ","伝言","次は私がマシュマロを持っていくね。"],["ソラ","ペットの感想","ぼくも焼いてみたいな。"]]},{id:"paper",name:"モコ",date:"2026-11-15",stamp:"C",title:"朝の湖から",body:`富士五湖のひとつ、西湖のほとりで朝いちばんに目が覚めたよ。

水が鏡みたいに静かで、向こうの山がもうひとつ、湖の中にあったの。今度はみんなにも見せたいな。`,likes:1},{id:"fire",name:"ソラ",date:"2026-09-19",stamp:"D",title:"マシュマロ、焼けたよ",body:"焦がさずに焼くコツは、ちょっと火から離すこと。外はカリッと、中はとろとろ！",likes:3},{id:"telescope",name:"ルナ",date:"2025-12-12",stamp:"A",title:"冬の星座をさがして",body:"帰り道に見つけた、きれいに並んだ三つの星。みんなの家からも見えてるかな。",likes:2},{id:"boat",name:"モコ",date:"2025-05-05",stamp:"C",title:"紙の舟と、こいのぼり",body:"色紙の裏にみんなで名前を書いて、一せいに浮かべたよ。いちばん遠くまで行ったのは黄色の舟。",likes:1}];function id(r){let e=r.trim().replace(/[。！!]+$/u,"");if(e==="湖でキャンプをしてきたよ。夜空がきれいだった")return{title:"湖のほとりの星空",body:"湖でキャンプをしてきたんだって。夜空がとってもきれいだったって聞いて、ぼくも窓から空を見上げたにゃ。"};let t=[[/キャンプ|テント/,"焚き火のそばから","ぼくも今度は、みんなと星を数えたいにゃ。"],[/本を|読書|小説/,"今日の一冊","次に会ったら、好きなところを教えてほしいにゃ。"],[/散歩|公園|歩い/,"お散歩だより","ぼくも一緒に歩いてみたいにゃ。"],[/食べ|料理|ごはん/,"おいしい便り","どんな香りがしたのか、気になるにゃ。"]],[,n,i]=t.find(([s])=>s.test(e))||[null,"みんなに届けたいこと","みんなにも聞いてほしくて、ぼくが届けに来たにゃ。"];return{title:n,body:"「"+e+"」って、聞いたよ。"+i}}function rd({overlay:r,entries:e,card:t,icon:n}){let i=document.createElement("style");i.textContent=ed;let s=document.createElement("section");s.hidden=!0,s.className="month-feed",s.setAttribute("aria-labelledby","month-title"),s.innerHTML='<div class="months"><button type="button" class="years" aria-label="年の選択に戻る">'+n("back")+'</button><h2 id="month-title" aria-live="polite" aria-atomic="true"></h2><div class="ticks" role="group" aria-label="月を選択"></div></div><div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>',r.append(i,s);let o=k=>s.querySelector(k),a=o(".month-view"),h=o(".entries"),c=o(".years"),l=ao.map((k,Z)=>{let P=document.createElement("button");return P.type="button",P.setAttribute("aria-label",Z+1+"月 "+k),P.innerHTML="<i></i>",P.onclick=()=>M(Z+1),o(".ticks").append(P),P}),f=!1;function d(k){f=k,s.hidden||s.classList.toggle("using-keys",k)}document.addEventListener("pointerdown",()=>d(!1),!0),document.addEventListener("keydown",()=>d(!0),!0);let u=new Map,p,g,x,m,_,v=k=>Number(k.date.slice(5,7));function w(){p.offsets.set(p.month,a.scrollTop)}function A(k=0){_?.cancel();let Z=e(g),P=p.month,z=new Set(Z.map(v)),G=Z.filter(J=>v(J)===P),F=o("#month-title");F.innerHTML="<small>"+g+'</small><span lang="en">'+ao[P-1]+"</span>"+Kh(P),l.forEach((J,L)=>{let Y=L+1===P;J.tabIndex=Y?0:-1,J.setAttribute("aria-current",Y?"date":"false"),J.firstChild.className=Y?"now":z.has(L+1)?"filled":""}),a.classList.toggle("vacant",!G.length),h.innerHTML=G.length?G.map(J=>t(J,!0)).join(""):'<div class="quiet"><span aria-hidden="true">'+n("post")+"</span><p>"+(Z.length?"この月の手紙はありません":"この年の手紙はまだありません")+"</p></div>",a.scrollTop=p.offsets.get(P)??0,k&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(_=h.animate([{opacity:.4,transform:"translateX("+k*12+"px)"},{opacity:1,transform:"none"}],{duration:185,easing:"ease-out"}))}function M(k){if(m=null,!p||s.hidden||k===p.month||k<1||k>12)return;let Z=Math.sign(k-p.month),P=r.activeElement;w(),p.month=k,A(Z),l.includes(P)&&l[k-1].focus({preventScroll:!0}),Ve.paper()}c.onclick=q;function H(k){if(k.altKey||k.ctrlKey||k.metaKey||k.shiftKey||!p)return;let Z={ArrowLeft:p.month-1,ArrowRight:p.month+1,Home:1,End:12}[k.key],P=["Escape","Backspace","GoBack","BrowserBack"].includes(k.key);!Number.isInteger(Z)&&!P||(k.preventDefault(),k.stopPropagation(),!k.repeat&&(P?q():M(Z)))}a.addEventListener("pointerdown",k=>{m=null;let Z=a.getBoundingClientRect();!k.isPrimary||k.button!==0||k.clientX-Z.left<14||Z.right-k.clientX<14||(m={id:k.pointerId,x:k.clientX,y:k.clientY,top:a.scrollTop},a.setPointerCapture(k.pointerId))});function y(k){if(!m||k.pointerId!==m.id)return;let Z=k.clientX-m.x,P=k.clientY-m.y;if(Math.abs(a.scrollTop-m.top)>3||Math.hypot(Z,P)>=10&&Math.abs(Z)<Math.abs(P)*1.45){m=null;return}return Z}a.addEventListener("pointermove",y),a.addEventListener("pointerup",k=>{let Z=y(k);m=null,Math.abs(Z)>=Math.max(42,a.clientWidth*.14)&&M(p.month-Math.sign(Z))});for(let k of["pointercancel","lostpointercapture"])a.addEventListener(k,()=>{m=null});let E=0,T,b,R=!1,S=[],C;function U(){if(!p)return;w(),_?.cancel();let k=x;p=m=x=null,document.removeEventListener("keydown",H,!0),s.hidden=!0,h.replaceChildren();for(let Z of S)Z.inert=!1;S=[],C||document.documentElement.classList.remove("pp-panel-open"),R=!1,k?.()}function q(){if(!(!p||R)){if(T&&history.state?.postchiAlbum===T){R=!0;try{history.back();return}catch{}}U()}}window.addEventListener("popstate",k=>{if(T){if(k.state?.postchiAlbum!==T){U();return}p||b?.()}});function W(){s.hidden||!p||(w(),A())}return{refresh:W,open({year:k,restore:Z,onBack:P,resume:z}){if(p)return;g=String(k);let G=In(),F=e(g).at(-1);if(p=u.get(g)??{month:g===G.slice(0,4)?Number(G.slice(5,7)):F?v(F):1,offsets:new Map},u.set(g,p),x=Z,b=z,P?.(q),!T||history.state?.postchiAlbum!==T){T=performance.timeOrigin+"-"+ ++E;try{history.pushState({...history.state,postchiAlbum:T},"")}catch{T=null}}C=document.documentElement.classList.contains("pp-panel-open"),document.documentElement.classList.add("pp-panel-open"),S=[...document.body.children].filter(J=>J!==r.host&&!J.inert&&!J.matches("style,script,link"));for(let J of S)J.inert=!0;document.addEventListener("keydown",H,!0),s.hidden=!1,d(f),A(),l[p.month-1].focus({preventScroll:!0})}}}var sd=`:host{font:14px/1.6 var(--seed);color:#263750;--blue:#205775;--pink:#cc4579;--ink:#172f50;--print:0 1px 0 #ac9c89,.4px 1.5px 1px #30282952,1px 3px 4px #23253624,3px 5px 9px #3730400c}
*{box-sizing:border-box}
svg:not(.art){width:18px;height:18px;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;fill:none;flex:none}button{border:none;padding:0;display:flex;gap:7px;align-items:center;justify-content:center;cursor:pointer;font:inherit;font-weight:700;color:var(--blue);background:transparent;min-height:44px;transition:filter .15s,translate .17s;-webkit-tap-highlight-color:transparent}
button:disabled{opacity:.35;cursor:default}
button:active:not(:disabled){translate:0 1px;filter:brightness(.96)}
button:focus-visible,textarea:focus-visible{outline:2px solid #1880b7;outline-offset:2px}
article{scroll-margin-top:15px}article+article{margin-top:26px}
#gallery{container-type:inline-size}
.toolbar,footer,.pagebar,.stock,.rail,.speak,.check{display:flex;align-items:center;gap:12px}
.toolbar{padding:2px 0 23px}
.write,.lift,.primary,.round{border-radius:32px;background:var(--top);box-shadow:var(--lift);padding:0 18px}
.write{box-shadow:var(--main-shadow);flex:1;height:46px;font-size:15px}






.pedestal{background:var(--matte);border-radius:24px;padding:clamp(14px,5cqw,21px);padding-bottom:6px;box-shadow:var(--card)}
.pedestal+.pedestal{margin-top:18px}
p,h2,h3,figure{margin:0}
.paper,.print,.souvenir{color:var(--ink);box-shadow:var(--print);border-radius:1.5px}
.paper{--edge:clamp(43px,14.2cqw,61px);position:relative;isolation:isolate;overflow:hidden;background:var(--grain),linear-gradient(138deg,#fffefa 0%,#fffaf4 58%,#fff9f1 100%);padding:17px 17px 21px;white-space:pre-wrap;overflow-wrap:anywhere;line-break:strict}

.paper:before{content:'';position:absolute;inset:0;z-index:-1;background:url(art/rag.svg) 0 0/153px 153px, #faf1e6;mix-blend-mode:multiply;opacity:.044}
.paper strong{display:block;font-size:clamp(16px,5cqw,19px);letter-spacing:.02em;line-height:1.48;margin:0 0 8px;min-height:calc(var(--edge) - 5px);padding-top:calc(var(--edge)*.5 - .74em - 6px);padding-right:calc(var(--edge)*1.56 + 1px);text-wrap:balance}
.paper strong span{white-space:nowrap}
.paper.low-title strong{padding:calc(var(--edge) + 1px) 0 0;margin-bottom:10px}
.paper p{font-size:15px;line-height:1.82;color:#29374a;letter-spacing:.012em}
.paper strong,.paper p,.paper aside,.print figcaption,.answer,.addition,footer :is(b,time){
  mix-blend-mode:multiply; -webkit-mask-image:url(art/press.svg);mask-image:url(art/press.svg);mask-size:163px 163px;
  text-shadow:0 .32px .48px #1120383d,0 -.22px .3px #11203820;
}
.paper .seal{top:11px;right:11px;width:var(--edge)}
.seal{position:absolute;pointer-events:none;line-height:0}
.art{display:block;width:100%}
.seal .cut{filter:drop-shadow(.35px .85px .53px #563e2088) drop-shadow(1px 2px 2.3px #432b171c)}
.seal .art{max-width:none}
.seal>.art{overflow:visible}
.seal .picture{overflow:hidden}
.seal>.art>g:last-child:not(.cut){mask-image:url(art/press.svg)}
.paper aside,.addition{border-top:1px solid #9d80642e;margin-top:14px;padding-top:11px;color:#445268;white-space:pre-wrap;overflow-wrap:anywhere}
small,.fine{font-size:12px;font-weight:400;color:#5a6577}
aside small,.addition small{display:block;margin:0 0 3px;color:#79624c;font-weight:700}
.addition{padding:6px 0 3px;border:0}
.print{padding:5px 5px 0;background:#fffefa}
.print figcaption{font-weight:700;line-height:1.45;padding:6px 8px 8px;font-size:13px}
.camp{mask-image:linear-gradient(to bottom,transparent,#000 6%,#000 92%,transparent),linear-gradient(to right,transparent,#000 7%,#000 93%,transparent);mask-composite:intersect;mix-blend-mode:multiply}
.souvenir{background:var(--grain),linear-gradient(155deg,#ffefe5,#fffdf5);position:relative;text-align:center;padding:104px 14px 20px}
.souvenir .seal{right:calc(50% - 30px);width:60px;top:24px}.souvenir small{display:block;letter-spacing:.06em}
.spread{display:block;width:100%;text-align:left;position:relative;font-weight:400;color:inherit}
.spread:not(.unfolded){padding-top:clamp(51px,17cqw,79px)}
.peek{position:absolute;top:2px;left:2.6%;width:95%;transform:rotate(-3.6deg);transition:transform .35s ease-out}
.peek .print{box-shadow:0 1px 2px #41445b55,2px 3px 6px #272d4324}
.peek .print figcaption{display:none}
.peek .print .art{height:clamp(78px,26cqw,120px);object-fit:cover}
.peek .souvenir{padding:80px 15px 0}
.peek .souvenir .seal{width:48px;top:8px}
@media(hover:hover){.spread:hover .peek{transform:translateY(-4px) rotate(-4.6deg)}}
.reveal{margin:5px auto 0;gap:6px;font-size:13px}.reveal svg:not(.art){width:16px}
.unfold{animation:appear .36s ease-out}
.unfold>*,.page>figure{margin-top:19px}
footer{gap:7px;font-size:13px;color:#273c57;min-height:46px}
footer>svg:not(.art){color:#db6294;stroke-linejoin:miter;width:16px;stroke-width:2.1}
footer time{font-size:12px;color:#596273}
footer button{min-width:44px;font-weight:400}
.respond{margin-left:auto}.respond,.heart{color:#606a7e}
.heart[aria-pressed=true]{color:var(--pink)}
.heart[aria-pressed=true] svg{fill:currentColor}
.heart svg:not(.art){stroke-width:1.55}
.answers{border-top:1px solid #ced4dd;padding:10px 0;display:grid;gap:11px}
.answer{display:grid;grid-template-columns:23% 1fr;gap:6px;align-items:baseline;color:#243955;font-size:13px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere}
.answer b{display:flex;align-items:baseline;flex-wrap:wrap;gap:3px}

.textlink{font-size:13px;gap:5px}
.textlink svg:not(.art){width:16px;height:16px}

#gallery>.fine{margin-top:28px}.fine{text-align:center;line-height:1.8;margin-top:14px}
dialog{width:min(93vw,420px);max-width:none;max-height:90dvh;padding:0 19px 24px;overflow:auto;overscroll-behavior:contain;border:1px solid #fff;border-radius:27px;background:var(--matte);color:var(--ink);box-shadow:0 16px 52px #222d4e40;font:14px/1.6 var(--seed)}
dialog[open]{animation:appear .22s ease-out;container-type:inline-size}
dialog::backdrop{background:#2c395936;backdrop-filter:blur(7px)}
.rail{position:sticky;top:0;z-index:4;justify-content:space-between;background:var(--matte);padding:15px 0 13px;margin-bottom:3px}
.rail h2{font-size:19px;letter-spacing:.02em}.round{width:40px;min-height:40px;padding:0}
.speak img{width:51px;filter:drop-shadow(0 3px 4px #34204416)}.speak{margin-bottom:18px}
label{display:block;font-weight:700;margin:12px 0 0;font-size:14px}
textarea{display:block;resize:vertical;background:var(--grain),#eef0f4;border:0;box-shadow:var(--recess);padding:12px;color:var(--ink);border-radius:14px;margin-top:6px;font:400 16px/1.6 var(--seed);width:100%}
.proof{margin:14px 0 6px;padding-top:calc(var(--edge) + 9px)}.proof textarea{background:#ffffff85;box-shadow:inset 0 0 0 1px #8f75502d;border-radius:6px}
.primary{background:linear-gradient(#167db0,#126998);box-shadow:inset 0 1px 2px #abe0f9,0 3px 7px #22466533;color:white;padding:10px 17px;width:100%;margin-top:14px;font-size:15px;min-height:48px}
.back,.row{width:100%;margin-top:6px}.row{overflow-wrap:anywhere}
.stock,.pagebar{justify-content:space-between;margin:16px 0 12px}.stock small{font-size:13px}
.stamps{display:flex;gap:10px;justify-content:center}
.stamps button{width:30%;position:relative;aspect-ratio:1.15;border:2px solid transparent;border-radius:14px;background:var(--top);box-shadow:var(--lift)}
.stamps .seal{position:relative;width:67%;display:block}
.stamps [aria-pressed=true]{border-color:#2387b8;background:#e4f4fc;box-shadow:var(--recess)}
.check input{width:21px;height:21px;accent-color:#126998}
.empty{text-align:center;margin:20px 0}
.empty svg:not(.art){width:42px;height:42px;color:var(--pink)}
.error{color:#a11c52;margin:6px 0}.toast:not(:empty){position:fixed;bottom:max(25px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);border-radius:28px;padding:10px 20px;background:#263750ed;color:white;z-index:20;font-size:13px;white-space:nowrap}



.books{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 18px;margin:20px 0 25px;position:relative;padding:0 5px 8px;background:linear-gradient(transparent calc(100% - 8px),#fff calc(100% - 8px),#e9ecf4 calc(100% - 3px),#cbd3e1);box-shadow:0 14px 14px -15px #243252}
.volume{display:block;position:relative;perspective:600px;padding:0 5px 6px}
.cover{position:relative;display:flex;justify-content:space-between;align-items:center;flex-direction:column;aspect-ratio:.77;padding:11% 4% 11% 9%;border:1px solid #7faed0;border-radius:5px 10px 10px 5px;transform:rotateY(-11deg);transition:transform .25s;background:linear-gradient(116deg,#ecf7ffb0 12%,#fff9 23%,#fff0 27%),linear-gradient(154deg,#bedff6,#f2f9ff 58%,#b3d3f2);box-shadow:inset 2px 0 2px white,inset -1px -1px 2px #4777b98c,inset -3px 0 3px #fff,1px 1px #719aca,2px 2px #fff,3px 3px #d0d7de,4px 4px #fff,5px 5px #8fa6c0,6px 6px #94acd2,6px 9px 8px #2132522b}
.cover:before{content:'';position:absolute;left:7%;width:2px;top:1px;bottom:1px;box-shadow:1px 0 1px white;background:#415f952b}
.volume:nth-child(even) .cover{filter:hue-rotate(81deg)}
.volume:hover .cover{transform:rotateY(0deg) translateY(-4px)}
.cover .seal{width:35%;top:35%;right:30%}
.cover b{font-size:clamp(23px,8cqw,31px);font-weight:400;letter-spacing:.03em}.cover span{font-size:12px}
.page{animation:appear .25s ease-out}.pagebar span{font-size:12px}
@keyframes appear{from{opacity:0;transform:translateY(5px)}}
@container(max-width:340px){.paper{padding:13px}.paper strong{font-size:16px;min-height:calc(var(--edge) - 1px);padding-top:calc(var(--edge)*.5 - .74em - 2px)}.paper.low-title strong{padding-top:calc(var(--edge) + 5px)}.paper p{font-size:14px}.proof{padding-top:calc(var(--edge) + 9px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

footer{padding-top:3px;min-height:49px;letter-spacing:.012em}
footer time{font-size:12.5px;font-variant-numeric:tabular-nums}
footer button{gap:6px}
.addition time{font-size:12px;color:#576177;margin-right:10px}
#gallery .paper aside{font-size:14px;padding:12px 0 0;line-height:1.7}
.paper,.print{border-radius:1px;box-shadow:inset 0 1px #ffffff9c,0 .75px #d8c7b3,0 1.25px #aa9782,.25px 1.75px 1.3px #30282938,1px 3px 5px #28273824,3px 6px 13px #302c3f0a}
@media(forced-colors:active){.paper strong,.paper p,.paper aside,.print figcaption,.answer,.addition,footer :is(b,time){mask-image:none;mix-blend-mode:normal;text-shadow:none}}

button[aria-pressed=true] svg[data-print=heart]{--pp-hollow:none;--pp-solid:inline}`;var H0=[[/マシュマロ|焚き火|焚火|たき火|キャンプファイヤー/,3],[/キャンプ|テント|野営|camping/i,1],[/誕生|ケーキ|お祝い|おめでとう|記念日|祝日|バースデー|birthday/i,4],[/本を|本屋|図書|書店|読書|文庫|小説|絵本|マンガ|漫画|勉強|book/i,5],[/珈琲|コーヒー|紅茶|お茶|カフェ|喫茶|ココア|coffee/i,6],[/列車|電車|鉄道|新幹線|駅で|乗り換え|train/i,13],[/ドライブ|車で|運転|高速道|クルマ|旅行|お出かけ|ツーリング|drive/i,7],[/舟|湖|ボート|富士|夕焼け|朝焼け|朝日|水面|lake/i,2],[/雪|冬|クリスマス|スキー|snow/i,11],[/紅葉|秋|もみじ|落ち葉|イチョウ/,10],[/海|浜辺|砂浜|泳|プール|貝|夏|ビーチ|beach/i,9],[/桜|花|春|散歩|公園|歩い|庭|植物|さんぽ/,8],[/昼寝|おやすみ|眠|ねこ|猫|ネコ|わんこ|寝て|のんびり|ひと休み/,12],[/ごはん|ご飯|食べ|料理|レストラン|おいし|美味|ランチ|ディナー|朝食|パン|オムライス|ハンバーグ|カレー|パスタ|ラーメン|寿司|お弁当|夕食/,14],[/星|宇宙|夜空|プラネタリウム|月を|天体|銀河|ロケット|土星/,15]],od=["手紙","キャンプ","湖の紙舟","焚き火","お祝い","本","喫茶店","ドライブ","桜","海辺","紅葉","雪だるま","お昼寝","列車","食卓","星空"];function co(r,e,t="",n="A"){let i=[r,e,t].map(a=>a.trim().normalize("NFKC")).join(" "),s=7;for(let a of i)s=Math.imul(s,31)+a.codePointAt(0)>>>0;return{motif:[e,r,t].map(a=>H0.find(([h])=>h.test(a.normalize("NFKC")))?.[1]).find(Boolean)??0,seed:s,slot:n}}function C0(){let r="M0 0";for(let[e,t]of[[1,0],[0,1],[-1,0],[0,-1]])for(let n=0;n<9;n++)r+="l"+e*2+" "+t*2+"a3 3 0 0 0 "+e*6+" "+t*6+"l"+e*2+" "+t*2;return r+"Z"}var R0=C0();function yi(r,e,t=!1){let n={A:0,C:1,D:2}[r]??0,i=t?0:od[e?.motif]?Number(e.motif):[1,2,3][n],s=Number(e?.seed)>>>0,o=(s%7-3)*.18,a=t?[0,32,-34][n]:s%13-6+[0,4,-4][n],h=["#fffcf2","#fff5ef","#f2f9fc"][n],c=i%4,l=Math.floor(i/4),f=[c*256+10+s%5,l*256+10+(s>>5&3),232,232],d=[37,44,51].map(p=>'<path d="M-49 '+p+'q11 -5 23 0t23 0t22 0"/>').join(""),u=t?"":'<g fill="none" stroke="#695588" opacity=".38" stroke-width="1.2"><circle cx="-1" cy="45" r="27"/>'+d+"</g>";return'<span class="seal" role="img" aria-label="'+od[i]+'の切手"><svg class="art" viewBox="0 0 90 90" overflow="visible" aria-hidden="true"><g transform="rotate('+o+' 45 45)" class="cut"><path d="'+R0+'" fill="'+h+'"/><svg x="6.5" y="6.5" width="77" height="77" class="art picture" viewBox="'+f.join(" ")+'" overflow="hidden" style="filter:hue-rotate('+a+'deg)"><image href="art/stamps.webp" width="1024" height="1024"/></svg></g>'+u+"</svg></span>"}var ho="postpet.letters.v1",I0={book:"M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15",pen:"M4 17 17 4q3-3 5 2L8 20l-5 1zM15 6l4 4",post:"M2 4H22V20H2ZM2 5L12 13 22 5",heart:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z",stack:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16",split:"M3 3H21V10H3ZM3 14H21V21H3Z",cross:"M5 5L19 19M5 19L19 5",plus:"M12 4V20M4 12H20",minus:"M4 12H20",reply:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z",clock:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14",photo:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},Z0=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+I0[r]+'"/></svg>',It=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=qn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Z0(r)},Ot=r=>String(r??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),hd=(r,e="")=>{let[t,n,i,s]={A:[1010,158,397,260],B:[134,164,1266,489],C:[809,95,366,285],D:[867,100,302,237],E:[91,89,1353,694]}[r],o="CD".includes(r)?'width="1254" height="1254"':'width="1536" height="1024"';return'<svg class="art '+r+'" '+(e?'role="img" aria-label="'+e+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid slice" viewBox="'+[t,n,i,s].join(" ")+'" overflow="hidden"><image href="art/'+r+'.webp" '+o+"/></svg>"},pt=(r,e,t="",n="")=>'<button type="button" class="'+t+'" data-do="'+r+'" '+n+">"+e+"</button>",tc=r=>r.slice(5).replace("-","."),P0=pt("close",It("cross"),"round",'aria-label="閉じる"'),ad=r=>'<figure class="print">'+hd("B","テントと星を映す夕暮れの湖、焚き火を眺めるNebula")+"<figcaption>"+Ot(r)+"</figcaption></figure>",L0=()=>'<figure class="camp">'+hd("E","焚き火を囲むNebulaの小さなキャンプ場")+"</figure>",ec=r=>r?'<aside aria-label="本人からのひとこと">'+Ot(r)+"</aside>":"",k0=new URL(location.href).searchParams.get("heading")==="low",D0=r=>Ot(r).replace(/[ァ-ヺー]+[、。]?/gu,e=>e.length<=8?"<span>"+e+"</span>":e),cd=(r,e="")=>'<div class="paper'+(k0?" low-title":"")+'">'+yi(r.stamp,r.imprint)+"<strong>"+D0(r.title)+"</strong><p>"+Ot(r.body)+"</p>"+ec(r.note)+e+"</div>",N0=r=>'<figure class="souvenir">'+yi(r.stamp,r.imprint)+"<strong>"+Ot(r.title)+"</strong><small>NEBULA　・　"+tc(r.date)+"</small></figure>",U0=r=>"<time>"+tc(r)+"</time>",F0=()=>({added:[],meta:{}}),lo=F0(),uo=!1;function bi(){if(uo)return lo;try{return JSON.parse(localStorage.getItem(ho))||lo}catch{return uo=!0,lo}}function ld(r){lo=r;try{localStorage.setItem(ho,JSON.stringify(r))}catch{uo=!0}}function dd(){let e=document.querySelector("#post").attachShadow({mode:"open"}),t=document.createElement("div");document.body.append(t);let n=t.attachShadow({mode:"open"}),i="<style>"+sd+"</style>";e.innerHTML=i+'<div id="gallery"></div>',n.innerHTML=i+'<dialog aria-labelledby="headline"></dialog><div class="toast" role="status"></div>';let s=e.querySelector("#gallery"),o=n.querySelector("dialog"),a=document.createElement("button");a.className="read-shelf",a.innerHTML=It("book")+"本棚",a.onclick=L=>{z(),Ve.ui(L)},document.querySelector(".viewer").append(a);let h=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",c=bi(),l=new URL(location.href).searchParams.get("view")!=="stack",f=new Set,d="",u={},p,g,x,m=()=>[...c.added,...Ka],_=L=>m().find(Y=>Y.id===L),v=L=>c.meta[L]||{},w=L=>m().filter(Y=>Y.date.startsWith(L)).sort((Y,re)=>Y.date.localeCompare(re.date));function A(L){let Y=n.querySelector(".toast");Y.textContent=L,clearTimeout(x),x=setTimeout(()=>Y.textContent="",3e3)}function M(L,Y){c=bi();let re=c.meta[L]??={};Y(re),ld(c),R()}function H(L){let Y=[];return(L.photo||v(L.id).photo)&&Y.push({label:"写真",html:ad(L.photo||"湖のほとりで")}),L.statue&&Y.push({label:"ジオラマ",html:L0()}),L.owner&&nd(L)>=2&&Y.push({label:"記念の絵葉書",html:N0(L)}),Y}function y(L){let Y=[...L.replies||[],...v(L.id).replies||[]];return Y.length?'<div class="answers">'+Y.map(([re,O,ie])=>'<div class="answer"><b>'+Ot(re)+"</b><span>"+Ot(ie)+"</span></div>").join("")+"</div>":""}function E(L){return It("post")+"<b>"+Ot(L.name)+"</b>"+U0(L.date)}function T(L,Y){let re=!!v(L.id).liked;if(Y){let O=(L.likes||0)+Number(re);return"<footer>"+E(L)+'<span class="respond" role="img" aria-label="返信">'+It("reply")+'</span><span class="heart'+(re?" liked":"")+'" role="img" aria-label="ハート '+O+'">'+It("heart")+O+"</span></footer>"+y(L)}return"<footer>"+E(L)+pt("reply",It("reply"),"respond",'aria-label="返事を書く"')+pt("heart",It("heart")+"<span>"+((L.likes||0)+Number(re))+"</span>","heart",'aria-label="'+(re?"ハートを取り消す":"ハートをつける")+'" aria-pressed="'+re+'"')+"</footer>"+y(L)}function b(L,Y=!1){let re=H(L),O=L.id,ie=f.has(O),j=!Y&&!l&&re.length,oe=(v(O).notes||[]).map(ue=>'<div class="addition"><time>'+tc(ue.date)+"</time>"+Ot(ue.body)+"</div>").join(""),ce=cd(L,Y?oe:""),$=re[0]?.html,ne='<div class="pedestal">'+(j?'<button class="spread '+(ie?"unfolded":"")+'" data-do="toggle" aria-expanded="'+ie+'" aria-label="'+(ie?"まとめる":"作品を広げる")+'">'+(ie?"":'<div class="peek">'+$+"</div>")+ce+"</button>":ce);if(j&&ie&&(ne+='<div class="unfold">'+re.map(ue=>ue.html).join("")+"</div>"),j&&(ne+=pt("toggle",It(ie?"minus":"stack")+(ie?"一つに重ねる":re.map(ue=>ue.label).join("と")+"を広げる"),"reveal",'aria-expanded="'+ie+'"')),Y||(ne+=oe),Y||l)for(let ue of re)ne+="<footer>"+E(L)+'</footer></div><div class="pedestal">'+ue.html;return'<article data-id="'+Ot(O)+'">'+ne+T(L,Y)+"</div></article>"}function R(){s.innerHTML='<div class="toolbar">'+pt("write",It("pen")+"手紙を書く","write")+"</div>"+m().filter(L=>L.date.startsWith(In().slice(0,4))||Ka.slice(0,3).includes(L)).map(L=>b(L)).join("")+'<p class="fine">試作版　・　'+(uo?"この画面のみ":"このブラウザ内に保存")+"<br>実際の送信やAI生成は行いません。</p>"}function S(L,Y){o.innerHTML='<div class="rail"><h2 id="headline">'+L+"</h2>"+P0+"</div>"+Y,o.open||o.showModal(),o.scrollTop=0}let C=(L,Y,re="",O=180,ie=3)=>"<label>"+L+'<textarea rows="'+ie+'" name="'+Y+'" maxlength="'+O+'">'+Ot(re)+"</textarea></label>",U=L=>o.querySelector('[name="'+L+'"]').value.trim();function q(){for(let L of o.querySelectorAll("textarea"))u[L.name]=L.value.trim()}function W(){c=bi();let L=ja(c.added);if(!L)return S("今月の切手",'<div class="empty">'+It("post")+"<h3>今月の3通を届けたよ。</h3><p>また来月、新しい切手が届くにゃ。<br>今ある手紙には、いつでも追記できるよ。</p></div>"+c.added.slice(0,3).map(O=>pt("edit:"+O.id,It("pen")+Ot(O.title),"row")).join(""));let Y=c.added.filter(O=>O.date.startsWith(In().slice(0,7))).map(O=>O.stamp),re=["A","C","D"].filter(O=>!Y.includes(O));re.includes(u.stamp)||(u.stamp=re[0]),S("Nebula に話す",'<div class="speak"><img src="muse/nebula.png" alt="">今日はどんなことがあったの？</div>'+C("ペットに聞かせる出来事","story",u.story,240)+pt("sample","例を入れる　「湖でキャンプをしてきたよ」","textlink")+C("そのまま添えるひとこと（任意）","personal",u.personal,140,2)+'<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+L+'枚</small></div><div class="stamps">'+re.map(O=>pt("seal:"+O,yi(O,null,!0),"",'aria-pressed="'+(u.stamp===O)+'" aria-label="'+{A:"白の切手",C:"桜色の切手",D:"水色の切手"}[O]+'"')).join("")+'</div><p class="fine">手紙に合わせて切手の絵柄が変わります。<br>試作用の文面をお使いください。このブラウザだけに残ります。</p><p class="error" role="alert"></p>'+pt("proof","下書きを見る","primary"))}function k(){let L=id(u.story);u.title=u.title||L.title,u.body=u.body||L.body,u.imprint=co(u.title,u.body,u.personal,u.stamp),S("届ける前に",'<small>Nebula が書いた手紙　・　文面を直せます</small><div class="proof paper">'+yi(u.stamp,u.imprint)+C("見出し","title",u.title,42,1)+C("本文","body",u.body,520,4)+ec(u.personal)+"</div>"+pt("withPhoto",It("photo")+(u.photo?"湖の見本写真を外す":"湖の見本写真を添える"),"row",'aria-pressed="'+!!u.photo+'"')+(u.photo?ad("湖のほとりで"):"")+'<p class="fine">試作では2日後に記念の絵葉書が加わります。<br>家族への送信はありません。</p><p role="alert" class="error"></p>'+pt("send","切手を1枚使って残す","primary")+pt("back","書き直す","back"))}function Z(L){let Y=_(d),re=L&&!Y.photo&&!v(d).photo;S(L?"思い出に追記":"返事を書く","<h3>"+Ot(Y.title)+"</h3>"+C(L?"書き添える言葉":"お返事","reply","",220)+(re?'<label class="check"><input type="checkbox" name="include">湖の見本写真を加える</label>':"")+'<p class="fine">切手は使いません。試作の中だけに残ります。</p><p class="error" role="alert"></p>'+pt(L?"append":"respond",L?"この思い出に追加":"返事を残す","primary")+(!L&&(Y.owner||Y.id==="lake")?pt("add","この手紙に書き添える","back"):""))}let P=rd({overlay:n,entries:w,card:b,icon:It});ei.book=L=>{c=bi(),P.open(L)};function z(){let L=[...new Set(m().map(Y=>Y.date.slice(0,4)))].sort().reverse();S("家族の本棚",'<div class="books">'+L.map((Y,re)=>pt("book:"+Y,'<span class="cover"><b>'+Y+"</b>"+yi(w(Y).at(-1).stamp,w(Y).at(-1).imprint)+"<span>家族のアルバム</span></span>","volume")).join("")+'</div><p class="fine">年ごとに一冊。表紙を開いて、届いた順にめくれます。</p>')}function G(){let L=w(p),Y=L[g];d=Y.id,S(p+"年のアルバム",'<div class="pagebar">'+pt("shelf",It("book")+"本棚","textlink")+"<b>"+Number(Y.date.slice(5,7))+"月"+Number(Y.date.slice(-2))+"日</b><span>"+(g+1)+" / "+L.length+'</span></div><div class="page">'+cd(Y)+H(Y).map(re=>re.html).join("")+(v(d).notes||[]).map(re=>ec(re.body)).join("")+T(Y)+'</div><div class="pagebar">'+pt("prev","前の一通","lift",g===0?"disabled":"")+pt("next","次の一通","lift",g===L.length-1?"disabled":"")+"</div>")}function F(L){Array.from(s.querySelectorAll("article")).find(re=>re.dataset.id===L)?.scrollIntoView({block:"start",behavior:h})}function J(L){let Y=L.target.closest("button[data-do]");if(!Y)return;let[re,O]=Y.dataset.do.split(":"),ie=Y.closest("article");ie&&(d=ie.dataset.id);let j=oe=>o.querySelector(".error").textContent=oe;if(re==="close"){o.close(),Ve.ui(L);return}if(re==="toggle"){let oe=ie.getBoundingClientRect().top;f.has(d)?f.delete(d):f.add(d);let ce=document.createElement("template");ce.innerHTML=b(_(d));let $=ce.content.firstElementChild;ie.replaceWith($),oe<0&&$.scrollIntoView({block:"start",behavior:h}),$.querySelector(".spread").focus({preventScroll:!0}),Ve.ui(L,"paper");return}if(re==="heart"){let oe=o.open;M(d,$=>$.liked=!$.liked),oe&&G();let ce=(oe?o:s.querySelector('[data-id="'+CSS.escape(d)+'"]')).querySelector(".heart");ce.focus({preventScroll:!0}),Ve.ui(L),h==="smooth"&&ce.animate([{scale:1},{scale:1.15},{scale:1}],{duration:250});return}if(re==="shelf"){z(),Ve.ui(L);return}if(re==="book"){p=O,g=0,G(),Ve.ui(L,"paper");return}if(re==="prev"||re==="next"){g+=re==="next"?1:-1,G(),Ve.paper();return}if(re==="write"){u={},W(),Ve.ui(L);return}if(re==="edit"){d=O,Z(!0),Ve.ui(L);return}if(re==="sample"){o.querySelector("[name=story]").value="湖でキャンプをしてきたよ。夜空がきれいだった！";return}if(re==="seal"){u.stamp!==O&&Ve.ui(L),u.stamp=O,Y.parentElement.querySelectorAll("button").forEach(oe=>oe.setAttribute("aria-pressed",oe===Y));return}if(re==="proof"){if(!U("story"))return j("出来事をひとつ聞かせてください。");U("story")!==u.story&&(u.title="",u.body=""),q(),k(),Ve.ui(L,"paper");return}if(re==="withPhoto"){q(),u.photo=!u.photo,k(),Ve.ui(L);return}if(re==="back"){q(),W(),Ve.ui(L);return}if(re==="send"){if(q(),!u.body||!u.title)return j("見出しと本文を入れてください。");let oe=crypto.randomUUID(),ce={id:oe,owner:!0,name:"Nebula",stamp:u.stamp,imprint:co(u.title,u.body,u.personal,u.stamp),title:u.title,body:u.body,note:u.personal,photo:u.photo?"湖のほとりで":"",likes:0},$=()=>{if(c=bi(),!td(c,ce))return W();ld(c),u={},R(),o.close(),F(oe),A("一通の思い出を残しました")};return Y.disabled=!0,navigator.locks?navigator.locks.request(ho,$):$()}if(re==="reply"||re==="add"){Z(re==="add"),Ve.ui(L);return}if(re==="append"||re==="respond"){let oe=U("reply"),ce=o.querySelector("[name=include]")?.checked;if(!oe&&!ce)return j("内容を入力してください。");M(d,$=>{re==="respond"?($.replies??=[]).push(["自分","伝言",oe]):(oe&&($.notes??=[]).push({date:In(),body:oe}),ce&&($.photo=!0))}),o.close(),F(d),A(re==="respond"?"返事を残しました":"同じ思い出に追加しました")}}n.addEventListener("input",L=>{L.target.matches(".proof textarea")&&(u.imprint=co(U("title"),U("body"),u.personal,u.stamp),o.querySelector(".proof .seal").outerHTML=yi(u.stamp,u.imprint))}),e.addEventListener("click",J),n.addEventListener("click",J),window.addEventListener("storage",L=>{(L.key===ho||L.key===null)&&(c=bi(),R(),P.refresh())}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!o.open&&(c=bi(),R(),P.refresh())}),R()}function fo(){let r="#17294c",e="#d82b67",t="#fffaf0",n="#f9dae3",i='"LINE Seed JP","LINE Seed JP Extra","Hiragino Sans",sans-serif',s=async b=>{let R=new Image;return R.src=new URL("../paper/"+b,import.meta.url),await R.decode(),R},o,a;async function h(){[a]=await Promise.all([s("logo.svg"),document.fonts.load('700 30px "LINE Seed JP"'),document.fonts.load('400 30px "LINE Seed JP"'),document.fonts.load('700 30px "LINE Seed JP Extra"'),document.fonts.load('400 30px "LINE Seed JP Extra"')])}function c(b,R,S,C=1.5){let U=document.createElement("canvas");return U.width=b*C,U.height=R*C,o=U.getContext("2d",{willReadFrequently:!0}),o.scale(C,C),o.lineCap=o.lineJoin="round",o.fillStyle=S,o.fillRect(0,0,b,R),U}function l(b,R,S,C){o.save(),o.translate(b,R),o.scale(S,S),C(),o.restore()}function f(b,R,S,C,U=r,q=700,W=i){o.font=q+" "+C+"px "+W,o.fillStyle=U,o.fillText(b,R,S)}function d(b,R=r,S=3,C=null){let U=new Path2D(b);C&&(o.fillStyle=C,o.fill(U)),S&&(o.lineWidth=S,o.strokeStyle=R,o.stroke(U))}function u(b,R,S,C=r){d("M"+b+" "+R+"h"+S,C,2)}function p(b,R,S,C=r,U=null,q=3){o.beginPath(),o.arc(b,R,S,0,Math.PI*2),U&&(o.fillStyle=U,o.fill()),q&&(o.lineWidth=q,o.strokeStyle=C,o.stroke())}function g(b,R,S){for(let C=0;C<S;C++)d("M"+(b+C*14)+" "+R+"l12 -17",e,5)}function x(b,R,S,C,U=1){o.save(),o.globalAlpha=U;for(let q=0;q<S;q+=6)for(let W=0;W<C;W+=6)p(b+q,R+W+q%12*.5,1.8,e,e,0);o.restore()}function m(b,R,S){o.drawImage(a,b,R,S,S/3.93)}function _(b,R,S,C=!0){l(b,R,S,()=>{d("M-48 -9Q-45 -39 -34 -63Q-24 -87 -13 -63L0 -33Q18 -98 31 -64Q41 -49 47 -11Q62 4 52 23C43 45 -31 48 -49 28Q-66 9 -48 -9Z",r,4,t),d("M-41 -21L-29 -51L-18 -27M15 -26L27 -51L39 -20",r,3),C?(p(-24,8,11,r,r),p(24,8,11,r,r),d("M-28 2q-7 6 0 12M20 2q-7 6 0 12",t,2)):d("M-37 12q11 -19 22 0M13 12q11 -19 22 0",r,5),d("M-12 20q5 9 12 1q7 8 12 -1",r,4)})}function v(b,R,S,C=0){l(b,R,S,()=>{o.save(),o.beginPath(),o.ellipse(-6,131,127,25,-.06,0,Math.PI*2),o.clip(),x(-147,97,300,68,.65),o.restore();let U="M0 -145C72 -145 137 -22 133 27C127 175 -127 175 -133 27C-137 -22 -72 -145 0 -145Z";d("M62 -107L99 -176L113 -170L76 -101Z",r,4,t),p(107,-178,21,r,t,4),d(U,r,4,t),o.save(),o.clip(new Path2D(U)),o.translate(8,4),x(-151,-156,300,310,.67),o.translate(-15,-9),d(U,r,2,t),o.restore(),m(-42,-107,84),d("M-72 -66h144q12 0 12 12V38q0 13 -13 13H-71q-13 0 -13 -13V-54q0 -12 12 -12Z",r,4),d("M-68 -57h136q7 0 7 7V34q0 8 -7 8H-68q-7 0 -7 -8v-84q0 -7 7 -7Z",r,2.3),x(-70,-52,140,91,.24),_(0,1,.77,C!==2);for(let q=-1;q<2;q++)p(49*q,89-Math.abs(q)*9,15,r,t,4),d("M"+(49*q-12)+" "+(88-Math.abs(q)*9)+"q7 18 23 6",r,1.6)})}function w(b,R){f("0"+b,48,99,66,e,900,"Arial,sans-serif"),f(R,155,95,43),g(653,91,7),u(48,122,704)}function A(b){u(48,639,704),f("POSTPET   /   USER GUIDE",48,677,19,r,700,"Arial,sans-serif"),f("0"+b,720,677,21,e)}function M(){m(51,60,375),f("取扱説明書",52,238,69),f("家族とつながる通信端末",55,302,27),g(57,355,10),f("はじめに",55,438,26,e),["端末をくるっと回したり、","部屋をのぞいたり。","まずは、ペットに","会いに行きましょう。"].forEach((b,R)=>f(b,55,486+R*37,23,r,400)),v(533,395,1.23),d("M664 154l-15 -75h-90M585 375l117 -17h62M535 507l57 89h120",e,2.5),f("アンテナ",513,66,22),f("画面",713,344,20),f("操作ボタン",589,624,20),u(52,646,694),f("PP  –  01     /     USER GUIDE",53,687,20,r,700,"Arial,sans-serif"),f("保存版",670,687,22,e)}function H(b){l((b-1)%2*800,Math.floor((b-1)/2)*720,1,()=>{w(b,["端末を回す","部屋に入る","ペットにふれる","次の集まりを見る"][b-1]),[["端末に指を置いて、左右にすべらせます。","裏側までぐるっと回してみましょう。"],["端末の画面をタップすると、部屋が開きます。","右上の切り替えボタンからも移動できます。"],["部屋にいるペットをタップしてみましょう。","どんな反応が返ってくるかな？"],["端末の下にある吹き出しをタップすると、","次の集まりのカードに移動できます。"]][b-1].forEach((S,C)=>f(S,50,189+C*48,31,r,400)),l(400,414,1,()=>{b===1&&(v(0,10,.88),d("M-160 -34q-180 70 12 101l-27 -23m27 23l-36 12M160 -34q180 70 -12 101l27 -23m-27 23l36 12",e,7)),b===2&&(v(-203,8,.77),d("M-76 -8H24l-25 -18M24 -8L-1 10",e,7),d("M70 -44l126 -67 131 58V73l-135 51L70 70ZM70 70l126 -60 131 63M196 -111V10",r,4),d("M228 -77l68 26v70l-68 -29ZM260 -64V3M228 -39l68 26",r,3),x(144,51,122,22,.55),_(173,6,.82)),b===3&&(_(-50,20,1.82,!1),d("M-172 -74l-31 -26m25 48l-41 -4M67 -72l36 -32M75 -50l40 -5",e,6),d("M96 -89C54 -130 108 -156 118 -123C132 -157 182 -129 118 -75Z",e,3,e),d("M159 131L74 65Q56 45 72 34Q85 26 126 56L103 -14Q101 -42 128 -27L156 22Q171 10 187 29Q200 19 217 36Q240 29 250 58L258 103",r,4,t)),b===4&&(d("M-274 -85H262q32 0 32 32V39q0 35 -32 35H14L-17 103L-30 74H-274q-29 0 -29 -35V-53q0 -32 29 -32Z",r,4),d("M-238 -31h89v64h-89ZM-238 -31l45 36 44 -36",e,5),f("次の集まり",-93,15,43),d("M191 25l20 61 14 -20 31 -9z",e,4,e),d("M173 9l-19 -8m40 1l-1 -20m15 26l17 -12",e,4))}),f(["左右にドラッグ","端末から部屋へ","タップしてごあいさつ","吹き出しから予定へ"][b-1],50,606,26,e),A(b)})}function y(b){b?l(1100,0,1,()=>{o.scale(-1,1),m(52,52,250),f("アバター行動規定",53,200,47),f("AVATAR PROTOCOL",55,245,23,e,700,"Arial"),x(45,458,460,170,.57),T(300,463,1.94),u(48,648,457),f("保存版　 /　 見本",55,689,22),o.fillStyle=e,o.fillRect(0,0,18,720);for(let R of[125,535])o.fillStyle=r,o.fillRect(23,R,3,65)}):(m(52,54,240),f("アバター行動規定",51,218,46),f("この冊子について",53,345,30,e),["ペットがどう振る舞うかを、","家族とMuseで共有するための","冊子です。","本文は準備中です。"].forEach((R,S)=>f(R,54,400+S*47,28,r,400)),f("目次",610,107,41),["人格","伝言","行動","共有","演出"].forEach((R,S)=>{let C=178+S*101;u(610,C-20,432),f("0"+(S+1),610,C+36,31,e),f(R,688,C+36,32),f(["性格と話し方","本人の言葉と感想","手紙と訪問","伝えてよいこと","しぐさと表情"][S],785,C+36,22,r,400)}))}async function E(b,R=!1){let S=b===0?1600:b===1?1100:1672,C=b===1?720:b===2?941:1440,U;if(!R){let G=b===2?await s("model.png"):null;if(U=c(S,C,t,b===2?1:1.5),!b)for(let F=1;F<=4;F++)H(F);b===1&&y(!1),b===2&&o.drawImage(G,0,0,S,C)}let q=c(S,C,b===1?n:b===2?"#e3f5ff":t,R?.5:b===2?1:1.5);if(b===1)y(!0);else{if(b===2){for(let G=0;G<S;G+=20)d("M"+G+" 0v"+C,"#aad3e3",1);for(let G=0;G<C;G+=20)u(0,G,S,"#c8e3ec")}l(S,0,1,()=>{o.scale(-1,1),b?(m(42,47,205),f("NEBULA",40,181,83,r,900,"Arial"),f("キャラクター設定資料",43,239,32),T(580,221,2.32),f("MODEL SHEET   /   01",45,405,22),g(46,315,13)):M()}),l(0,C,1,()=>{o.scale(1,-1);for(let G=0;G<2;G++){let F=S*(.25+.5*G),J=C/4;_(F,J,1.3,!!G),m(F-97,J+95,194),g(F-50,J-138,7)}})}if(R)return q;let W=G=>G.getContext("2d").getImageData(0,0,G.width,G.height),k=W(U),Z=W(q),P=399,z=()=>((P=Math.imul(1664525,P)+1013904223|0)>>>0)/4294967296;for(let G=0;G<k.data.length;G+=4){let F=12*(z()+z()-1);for(let J=G;J<G+3;J++){let L=k.data[J],Y=Z.data[J];k.data[J]=L+F-(255-Y)*.029,Z.data[J]=Y+F-(255-L)*.029}}return{front:k,back:Z,aspect:S/C}}function T(b,R,S){l(b,R,S,()=>{let C="#f092b6",U="#ffe799",q="#e64c88",W="#123766";d("M20 54C72 56 56 -1 71 -10C78 -15 96 -5 88 4C73 6 87 73 25 64",W,3,C),d("M68 -6C69 -28 106 -31 107 -3C107 10 97 12 89 8C79 4 79 9 74 7Q67 6 68 -6Z",W,3,U),d("M-15 24C-65 76 -32 80 -26 65L-15 27M-17 20C-24 43 -35 56 -17 74Q-21 90 -11 89Q-4 89 -3 80H6Q4 91 15 90Q22 89 21 73C37 57 19 28 19 24Z",W,4,C),d("M15 43C17 65 22 78 34 73Q50 62 21 29",W,4,C);let k="M-47 -5Q-46 -35 -29 -68Q-18 -88 -9 -55Q-5 -40 0 -38Q8 -79 19 -78Q34 -78 47 -9C76 17 47 42 0 42C-52 42 -72 15 -47 -5Z";d(k,W,0,C),o.save(),o.clip(new Path2D(k)),d("M-45 -31Q-21 -72 -5 -41L7 -42Q17 -74 47 -26V-92H-45Z",q,0,q),o.restore(),d(k,W,4),d("M-38 -10Q-22 -76 -14 -13ZM10 -13Q21 -78 36 -6Z",U,0,U);for(let Z of[-22,24])p(Z,10,14,W,W),l(Z,10,1,()=>d("M-3 -10Q-14 0 -3 10Q-7 0 -3 -10Z",U,1,U));d("M-10 22q0 8 9 3q8 7 12 -1",W,4)})}return{ready:h,printing:E}}async function ud(r,e,t,n){let{ready:i,printing:s}=fo(),o=te=>r.getElementById(te),a=o("stage"),h=a.getContext("2d"),c=o("fold"),l=[...r.querySelectorAll("nav button")],f=l.map(te=>te.textContent),d=document.createElement("canvas"),u=d.getContext("2d"),p=document.createElement("canvas"),g=p.getContext("2d"),{PI:x,sin:m,cos:_,exp:v,abs:w,min:A,max:M,hypot:H}=Math,y=(te,le=0,N=1)=>M(le,A(N,te)),E=te=>(te=y(te),te*te*(3-2*te)),T,b,R,S,C,U,q=1,W=0,k=0,Z=0,P=0,z=0,G=0,F=0,J=0,L=0,Y=[0,0],re=matchMedia("(prefers-reduced-motion:reduce)");function O(te=!1){let le=a.getBoundingClientRect();U=A(2.8,M(devicePixelRatio,1.5),Math.sqrt((te?36e4:27e5)/(le.width*le.height))),S=a.width=d.width=Math.round(le.width*U),C=a.height=d.height=Math.round(le.height*U),p.width=Math.ceil(S/3),p.height=Math.ceil(C/3),R=u.createImageData(S,C),b=new Float32Array(S*C),j()}function ie(te,le,N){let Q=te[0],ve=te[1],xe=le[0]-Q,Ce=le[1]-ve,Re=N[0]-Q,Le=N[1]-ve,be=xe*Le-Ce*Re;if(w(be)<1e-4)return;let pe=M(0,Math.ceil(A(Q,le[0],N[0]))),Ie=A(S-1,Math.floor(M(Q,le[0],N[0]))),we=M(0,Math.ceil(A(ve,le[1],N[1]))),ge=A(C-1,Math.floor(M(ve,le[1],N[1])));if(Ie<pe||ge<we)return;let me=be>0?T.front:T.back,fe=me.data,V=R.data,he=Le/be,Me=-Ce/be,Se=me.width,Pe=me.height,Fe=le[2]-te[2],I=N[2]-te[2],X=le[3]-te[3],se=N[3]-te[3],Ee=le[4]-te[4],Te=N[4]-te[4],De=le[5]-te[5],Ue=N[5]-te[5];for(let Be=we;Be<=ge;Be++){let D=((pe-Q)*Le-(Be-ve)*Re)/be,ee=((Be-ve)*xe-(pe-Q)*Ce)/be;for(let de=pe,_e=Be*S+de;de<=Ie;de++,_e++,D+=he,ee+=Me){if(D<-1e-4||ee<-1e-4||D+ee>1.0001)continue;let ae=te[2]+Fe*D+I*ee;if(b[_e]>ae)continue;b[_e]=ae;let Ae=(te[3]+X*D+se*ee)*(Se-1.001),ze=(te[4]+Ee*D+Te*ee)*(Pe-1.001),Ge=Ae|0,We=ze|0,Ke=Ae-Ge,je=ze-We,zt=4*(We*Se+Ge),gt=_e*4,Zt=te[5]+De*D+Ue*ee;for(let dt=0;dt<3;dt++){let Tt=zt+dt,Vt=Tt+Se*4;V[gt+dt]=((fe[Tt]*(1-Ke)+fe[Tt+4]*Ke)*(1-je)+(fe[Vt]*(1-Ke)+fe[Vt+4]*Ke)*je)*Zt}V[gt+3]=255}}}function j(){if(!T||!S)return;let te=Z===1,le=T.aspect,N=E(te?P:P/.53),Q=te?1:E((P-.5)/.5),ve=(1-N)*x,xe=(1-Q)*x,Ce=m(x*P),Re=(-.047*(1-N)+.018*m(x*Q))*(te?-.78:1),Le=-le*.5*(1-N),be=-.5*(1-Q),pe=A(S*.79/le,C*.8/(te?2:1),U*560),Ie=A(S*.9/(2*le),C*.9/2,U*595);L=q/((1-N)/pe+N/Ie),Y=[M(0,L*le*(1+N)*.5-S*.42),M(0,L*(1+Q)*.5-C*.42)],W=y(W,-Y[0],Y[0]),k=y(k,-Y[1],Y[1]);let we=S/2+W,ge=C/2+k,me=72,fe=te?34:64,V=[],he=m(Re),Me=_(Re),Se=(I,X)=>I*(me+1)+X;function Pe(I,X,se,Ee){if(I<=0)return[I,0,0];let Te=Ee*X,De=A(X,I/Ee),Ue=M(0,I-Te),Be=.035*m(X)*m(x*Ue/se);return[Ee*m(De)+Ue*_(De)-Be*m(De),Ee*(1-_(De))+Ue*m(De)+Be*_(De),De]}let Fe=[];for(let I=0;I<=me;I++){let X=2*I/me-1,se=le*X*(.26+.74*w(X)),Ee=ve+.095*m(ve)*(1-w(X));Fe.push([se,...Pe(se,Ee,le,te?.008:.009)])}for(let I=0;I<=fe;I++){let X=2*I/fe-1,se=te?X:X*(.3+.7*w(X)),[Ee,Te]=Pe(se,xe,1,.003);for(let De=0;De<=me;De++){let[Ue,Be,D,ee]=Fe[De],de=(Ue/le+1)/2,_e=(se+1)/2,ae=Be-m(ee)*Te,Ae=Ee,ze=D+_(ee)*Te,Ge=v(-w(Ue)*24),We=te?0:v(-w(se)*23),Ke=.014*(.32*m(6*ae+Ae)+.38*m(5*Ae-ae)+.25*m(4*Ae+ae*4))*(.3+.7*P);ze+=Ke+.011*(1-Ge)*N+.009*(1-We)*Q+.012*(ae*ae+Ae*Ae)*P+.007*m(3*ae-2*Ae)+.006*ae;let je=.09*Ce,zt=ae-Le-.085*ze,gt=Ae-be-.058*ze,Zt=we+L*(zt*Me-gt*he),dt=ge+L*(zt*he+gt*Me),Tt=1-(te?.135:.065)*Ge*N-.07*We*Q+.019*m(Ae*14+ae*3)*P;te&&(Tt-=.06*v(-w(Ue)*7)*N),V.push([Zt,dt,ze,de,_e,Tt,Zt+L*(je+ze*.24),dt+L*(je+ze*.34)])}}for(let I=0;I<=fe;I++)for(let X=0;X<=me;X++){let se=V[Se(I,X)],Ee=V[Se(I,M(0,X-1))],Te=V[Se(I,A(me,X+1))],De=V[Se(M(I-1,0),X)],Ue=V[Se(A(I+1,fe),X)],Be=Te[0]-Ee[0],D=Te[1]-Ee[1],ee=(Te[2]-Ee[2])*L,de=Ue[0]-De[0],_e=Ue[1]-De[1],ae=(Ue[2]-De[2])*L,Ae=D*ae-ee*_e,ze=ee*de-Be*ae,Ge=Be*_e-D*de,We=H(Ae,ze,Ge)||1,Ke=(-Ae*.42-ze*.55+Ge*.72)*(Ge<0?-1:1)/We;se[5]*=y(.53+.64*Ke,.58,1.08)}b.fill(-20),R.data.fill(0),g.clearRect(0,0,p.width,p.height),g.fillStyle="#342c36";for(let I=0;I<fe;I++)for(let X=0;X<me;X++){let se=Se(I,X),Ee=V[se],Te=V[se+1],De=V[se+me+1],Ue=V[se+me+2];ie(Ee,Te,De),ie(De,Te,Ue)}for(let I=0;I<4;I++){let X=I%2*me/2,se=(I>>1)*fe/2;g.beginPath();let Ee=(Te,De)=>{let Ue=V[Se(De,Te)];g.lineTo(Ue[6]/3,Ue[7]/3)};for(let Te=0;Te<=me/2;Te++)Ee(X+Te,se);for(let Te=1;Te<=fe/2;Te++)Ee(X+me/2,se+Te);for(let Te=me/2-1;Te>=0;Te--)Ee(X+Te,se+fe/2);for(let Te=fe/2-1;Te>0;Te--)Ee(X,se+Te);g.closePath(),g.fill()}h.clearRect(0,0,S,C);for(let[I,X,se,Ee]of[[.018,.037,.051,.22],[.005,.011,.012,.21]])h.save(),h.globalAlpha=Ee,h.filter="blur("+M(1,L*(se+Ce*.05))+"px)",h.drawImage(p,L*I,L*X,S,C),h.restore();u.putImageData(R,0,0),h.drawImage(d,0,M(1,L*(te?.008:.006)*(1-.75*P))),h.globalCompositeOperation="source-atop",h.fillStyle="rgba(52,36,30,0.43)",h.fillRect(0,0,S,C),h.globalCompositeOperation="source-over",h.drawImage(d,0,0)}function oe(){r.getElementById("chapters").hidden=Z!==1||!z;let te=z?"たたむ":"ひらく";Z===1&&z&&(te="閉じる"),c.querySelector("span").textContent=te,a.setAttribute("aria-label",f[Z]+"を"+te),c.disabled=!T,o("notice").textContent=T?Z===2?"三面図の見本です。寸法・色番号は仮の値です。":q>1?"ドラッグして移動":z?"タップして拡大できます":Z===1?"アバターの行動規定　・　本文は準備中です":"タップしてひらく":"印刷物を準備しています",o("small").disabled=q<=1,o("large").disabled=q>=4.5,a.style.cursor=q>1?"grab":z?"zoom-in":"pointer"}function ce(te){G||(G=te),P+=Math.sign(z-P)*A(w(z-P),A(150,te-G)/(Z===1?1150:2e3)),G=te,P!==z?(j(),F=requestAnimationFrame(ce)):(F=0,G=0,O(),oe())}function $(){if(T){if(z=1-z,q=1,W=k=0,oe(),re.matches){cancelAnimationFrame(F),F=G=0,P=z,O();return}F||(O(!0),F=requestAnimationFrame(ce))}}async function K(te){ue.clear(),ye=!0;let le=++J;Z=te,T=null,l.forEach((Q,ve)=>Q.setAttribute("aria-pressed",ve===te)),cancelAnimationFrame(F),F=G=0,P=z=W=k=0,q=1,O(),oe();let N=await s(te);t.aborted||le!==J||(T=N,j(),oe())}function ne(te,le=0,N=0){let Q=y(q*te,1,4.5);W=le-(le-W)*Q/q,k=N-(N-k)*Q/q,q=Q,Q===1&&(W=k=0),oe(),j()}let ue=new Map,ye=!1,ke=()=>{let[te,le]=[...ue.values()];return H(te.x-le.x,te.y-le.y)};a.onpointerdown=te=>{a.setPointerCapture(te.pointerId),ue.size||(ye=!1),ue.set(te.pointerId,{x:te.clientX,y:te.clientY}),ue.size>1&&(ye=!0)},a.onpointermove=te=>{let le=ue.get(te.pointerId);if(!le)return;let N=te.clientX-le.x,Q=te.clientY-le.y;if(!ye&&H(N,Q)<5)return;ye=!0;let ve=ue.size===2?ke():0;if(le.x=te.clientX,le.y=te.clientY,ve){ne(ke()/ve);return}q>1&&(W+=N*U,k+=Q*U,j())},a.onpointercancel=te=>{ye=!0,ue.delete(te.pointerId)},a.onpointerup=te=>{ue.has(te.pointerId)&&(ue.delete(te.pointerId),!(ye||ue.size)&&(!z||F?$():q>1?ne(1/q):ne(2.35,te.offsetX*U-S/2,te.offsetY*U-C/2)))},a.onwheel=te=>{te.preventDefault(),ne(Math.exp(-te.deltaY*.002),te.offsetX*U-S/2,te.offsetY*U-C/2)},a.onkeydown=te=>{["Enter"," "].includes(te.key)&&(te.preventDefault(),$())},c.onclick=$,o("large").onclick=()=>ne(1.55),o("small").onclick=()=>ne(1/1.55),l.forEach((te,le)=>te.onclick=()=>{le!==Z&&K(le).catch(n)}),window.addEventListener("resize",()=>{W=k=0,O()},{signal:t}),t.addEventListener("abort",()=>{J++,cancelAnimationFrame(F),T=R=b=null}),O(),await i(),!t.aborted&&(await K(e),!t.aborted&&Z===e&&!z&&requestAnimationFrame(()=>{!t.aborted&&Z===e&&!z&&$()}))}var nc=[];async function fd(r){let{ready:e,printing:t}=fo();await e();let n=[...r.querySelectorAll("canvas")];for(let i=0;i<n.length;i++){let s=n[i];if(!r.open||!s.isConnected)return;if(i===3){let o=new Image;o.src=new URL("../reference-r01/device.svg",import.meta.url),await o.decode();let a=s.getContext("2d");a.translate(240,240),a.rotate(.045),a.fillStyle="#d7eaf5",a.fillRect(-197,-170,394,340),a.strokeStyle="#1d436d",a.lineWidth=3,a.strokeRect(-185,-158,370,316),a.fillStyle="#1d436d",a.font="bold 32px sans-serif",a.fillText("PostPet   技術仕様書",-156,-102),a.drawImage(o,-153,-90,306,230);continue}if(!nc[i]){let o=await t(i,!0),a=o,h=document.createElement("canvas");h.width=480,h.height=480;let c=h.getContext("2d");c.imageSmoothingQuality="high",c.translate(240,240),c.rotate([-.08,.06,-.045][i]),c.scale(-1,1);let l=[409,273,411][i],f=[369,358,231][i];for(let d=3;d>=0;d--)c.fillStyle=d%2?"#b4a69e":"#f3eee1",c.fillRect(-l/2-d,-f/2+4*d,l,f);c.drawImage(o,a.width/2,0,a.width/2,i===1?a.height:a.height/2,-l/2,-f/2,l,f),nc[i]=h}s.getContext("2d").drawImage(nc[i],0,0)}}var Ir={id:"PP-TR-001",revision:"01",date:"2026.12.30",chapters:[["01","設計と運用","分担","ChatGPT が設計し、3Dモデルを作る。","Nebula が移植し、実機で確かめる。","結果を受けて ChatGPT が検収する。"],["02","ペットの役目","設計","本人の言葉とペットの感想を分ける。","管理者とペットの権限も分ける。","部屋のしぐさで既読を決めない。"],["03","手紙と作品","試作","一つの出来事を、一通にまとめる。","写真が遅れても手紙を先に届ける。","届いた写真は同じ一通に添える。"],["04","居場所と訪問","設計","一人一室。ペットの居場所は一つ。","留守中の部屋には置き手紙を残す。","訪問先は許可された人にだけ示す。"],["05","行動前の確認","設計","共有の許可、本人の設定、行動規定。","順番に確かめ、一つでも禁止なら止める。","確認できない間も自動では動かない。"],["06","改訂と検査","運用","変更した項目と戻し方を版ごとに残す。","適用と動作確認は別々に記録する。","未確認の項目は次の検査に引き継ぐ。"]]};function pd(r,e){let t=v=>r.getElementById(v),n=t("tray"),i=t("strip"),s=t("mode"),o=t("fold"),a=()=>{let v=document.createElement("section");return i.append(v),v},h=a();h.innerHTML='<div class="head">PostPet <small>TECHNICAL<br>REFERENCE</small></div><h1>技術仕様書</h1><img src="../reference-r01/device.svg" alt="架空の通信端末の分解イメージ"><div class="imprint"></div>',h.lastChild.textContent=Ir.id+"　 REV."+Ir.revision+"　 /　"+Ir.date;for(let v=0;v<3;v++){let w=a();for(let[M,H,y,...E]of Ir.chapters.slice(v*2,v*2+2)){let T=document.createElement("article");for(let[b,R]of[["small",y],["h2",M+"　"+H],...E.map(S=>["p",S])]){let S=document.createElement(b);S.textContent=R,T.append(S)}w.append(T)}let A=document.createElement("div");A.className="diagram";for(let M of[["設計","移植","検収"],["自室","訪問","帰宅"],["許可","設定","規定"]][v]){let H=document.createElement("span");H.textContent=M,A.append(H)}w.children[0].after(A)}let c=0,l=0,f=!1,d=0,u=0,p=[...i.children],g=matchMedia("(prefers-reduced-motion:reduce)");function x(){let v=n.clientWidth,w=n.clientHeight,A=c*c*(3-2*c),M=(1-A)*Math.PI*.499+A*.06,H=Math.cos(M),y=Math.sin(M),E=Math.min((v-30)/(420*(1+3*H)),(w-28)/510,1.22);i.style.transform="translate(-50%,-50%) scale("+E+")",i.style.width=(1+3*H)*420+"px",p.forEach((T,b)=>{let R=b?b%2?-M:M:0,S=b?(1+(b-1)*H)*420:0,C=b&&!(b%2)?420*y:0;T.style.transform="translate3d("+S+"px,0,"+(C-b*.05)+"px) rotateY("+R+"rad)",T.style.filter="brightness("+(1+(b%2?-.31:.08)*Math.sin(Math.abs(R)))+")",T.style.visibility=b&&c===0?"hidden":"visible"}),o.textContent=l?"たたむ":"ひらく",s.textContent=f?"全体":"拡大",t("hint").textContent=f?"上下にスクロールして読めます":l?"タップして拡大　・　全6章":"PP-TR-001　／　技術仕様書"}function m(v){u||(u=v),c+=Math.sign(l-c)*Math.min(Math.abs(l-c),(v-u)/1450),u=v,x(),l!==c?d=requestAnimationFrame(m):d=u=0}function _(v){f=!1,n.classList.remove("read"),l=v,g.matches?(c=v,x()):d||(d=requestAnimationFrame(m))}o.onclick=()=>_(1-l),s.onclick=()=>{cancelAnimationFrame(d),d=u=0,l=c=1,f=!f,n.classList.toggle("read",f),n.scrollTop=0,x()},i.onclick=()=>{l?f||s.click():_(1)},window.addEventListener("resize",x,{signal:e}),e.addEventListener("abort",()=>cancelAnimationFrame(d)),x(),requestAnimationFrame(()=>{e.aborted||_(1)})}var md=`<header><a href="settings.html" aria-label="設定に戻る"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><img src="../muse-v16/postpet-b.webp" alt="PostPet"><span>付属品</span><div class="tools">
<button id="small" aria-label="縮小" disabled><svg viewBox="0 0 24 24"><path d="M6 12H18"/></svg></button>
<button id="large" aria-label="拡大"><svg viewBox="0 0 24 24"><path d="M6 12H18M12 6v12"/></svg></button></div></header>
<main><canvas id="stage" role="button" tabindex="0" aria-label="取扱説明書をひらく"></canvas></main>
<footer>
<div id="notice" aria-live="polite">印刷物を準備しています</div>
<button id="fold" disabled><svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/></svg><span>ひらく</span></button>
<nav aria-label="付属品"><button aria-pressed="true">取扱説明書</button><button aria-pressed="false">行動規定</button><button aria-pressed="false">設定資料</button></nav>
</footer>
`;var gd=`<header><a href="../paper/settings.html">‹　設定</a><strong>技術仕様書</strong><button id="mode">拡大</button></header>
<main id="tray"><div id="strip"></div></main>
<footer><span id="hint" aria-live="polite"></span><button id="fold">ひらく</button><a class="sample" href="states.html">設定と下書きの動作見本　›</a></footer>
`;var vd=`:root{color:#172d4b;background:#f1f3f6;--raised:inset 1px 1px 1px #fff,inset -1px -1px 1.5px #bcc5d24d,0 2px 3px #8492ab24,4px 7px 13px #6c7c9929,-5px -6px 12px #fff;--inlet:inset 2px 3px 6px #52607c30,inset -2px -2px 5px #fff}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden;background:url(../muse-v16/frost-grain.svg),radial-gradient(ellipse at 40% 32%,#fafbfd,#f3f5f8 60%,#eceff3);user-select:none;-webkit-user-select:none}
header,footer{position:relative;z-index:3;display:flex;align-items:center;align-self:center;width:min(100%,1040px)}
header{padding:calc(22px + env(safe-area-inset-top)) clamp(16px,5vw,45px) 10px;gap:16px}
header img{width:clamp(112px,21vw,174px);filter:drop-shadow(1px 4px 4px #7b274026)}
header span{font-size:14px;font-weight:700;letter-spacing:.1em;border-left:1px solid #abb4c4;padding-left:16px}
.tools{display:flex;gap:12px;margin-left:auto}
button{border:none;font:700 15px var(--seed);cursor:pointer;color:inherit;background:linear-gradient(155deg,#fafbfd,#f0f3f7);box-shadow:var(--raised);border-radius:80px;display:flex;align-items:center;justify-content:center;touch-action:manipulation}
button:disabled{color:#9ba6b4;cursor:default}
button:focus-visible,canvas:focus-visible{outline:2px solid #347bac;outline-offset:-1px}
button:active:not(:disabled){box-shadow:var(--inlet)}
svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.9}
.tools button{height:43px;width:43px}
main{flex:1;min-height:0;position:relative}
canvas{display:block;width:100%;height:100%;touch-action:none;cursor:pointer}
footer{flex-direction:column;gap:16px;padding:0 15px calc(24px + env(safe-area-inset-bottom))}
#notice{font-size:13px;color:#58667b;text-align:center;line-height:1.6}
#fold{width:158px;height:47px;gap:9px;letter-spacing:.08em;color:#19597e}#fold svg{width:20px}
nav{width:min(100%,424px);display:flex;align-items:center;padding:4px;border-radius:80px;background:#e8ecf1;box-shadow:var(--inlet);margin-top:6px}
nav button{height:46px;font-size:clamp(13px,3.8vw,15px);flex:1;color:#576478;box-shadow:none;background:none;white-space:nowrap}
nav button[aria-pressed=true]{background:linear-gradient(#79d6fc,#53bde9 15%,#479fd7 85%,#65c9ff);color:#092e4b;box-shadow:inset 0 1px 2px white,inset 0 -2px 2px #1477aa69,1px 3px 6px #286d9b4a,0 1px 1px #4d8eb0}
@media(max-width:365px){.tools{gap:6px}header{gap:8px}header span{padding-left:8px;font-size:12px}}
@media(max-height:680px){footer{gap:9px;padding-bottom:calc(12px + env(safe-area-inset-bottom))}header{padding-top:12px}nav{margin-top:0}}
@media(orientation:landscape) and (max-height:520px){header{position:absolute;left:0;top:0;width:100%;padding:10px 16px;pointer-events:none}header span{display:none}header img{width:95px}.tools{pointer-events:auto}footer{position:absolute;bottom:0;flex-direction:row;justify-content:space-between;pointer-events:none}#notice{display:none}nav,#fold{pointer-events:auto}#fold{width:120px;height:40px}nav{max-width:315px}nav button{height:35px;font-size:12px}main{margin:24px 0 46px}}
header a{width:42px;height:42px;display:grid;place-items:center;color:#1b3a56;background:#f8f9fc;box-shadow:var(--raised);border-radius:50%;pointer-events:auto}
@media(max-width:430px){header{gap:10px}header img{width:101px}header span{padding-left:10px;font-size:12px}}
@media(max-width:355px){header span{display:none}}
`;var xd=`*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#183555;font:15px "LINE Seed JP",sans-serif;display:grid;grid-template-rows:auto 1fr auto;height:100dvh}header,footer{padding:18px 5vw;display:flex;justify-content:space-between;align-items:center}a,button{color:inherit;text-decoration:none;font:inherit;font-weight:700}button,header a{border:1px solid #fff;background:#f8f9fb;border-radius:30px;min-width:78px;padding:11px 16px;box-shadow:-4px -4px 9px white,3px 4px 8px #20375026;cursor:pointer}main{min-height:0;position:relative;overflow:clip;background:radial-gradient(ellipse,#fff,transparent 75%)}#strip{position:absolute;top:50%;left:50%;height:510px;transform-style:preserve-3d;cursor:zoom-in}section{position:absolute;transform-origin:left center;width:420px;height:510px;padding:38px 27px 27px;background-color:#dfedf4;color:#14385e;background-image:linear-gradient(90deg,#04234120,transparent 3%,transparent 97%,#fff7),linear-gradient(#7aacc124 1px,transparent 1px),linear-gradient(90deg,#7aacc124 1px,transparent 1px);background-size:100% 100%,14px 14px,14px 14px;box-shadow:0 3px 2px #36577944,3px 13px 23px -9px #213e5d54;display:flex;flex-direction:column;justify-content:space-between}section:before{content:"";position:absolute;inset:13px;border:1.3px solid #27486a;outline:1px solid #6587a3;outline-offset:3px;pointer-events:none}.head,.imprint,small{font:bold 14px monospace;letter-spacing:.04em}.head{font:bold 39px Arial;letter-spacing:-2px;line-height:.9}.head small,article small{float:right;letter-spacing:.07em;border:1px solid;padding:4px 9px}h1{font-size:36px;letter-spacing:.08em;margin:4px 0 0}section img{width:100%;height:283px}.imprint{padding-top:10px;border-top:1px solid}h2{font-size:23px;margin:0 0 14px;padding-bottom:9px;border-bottom:2px solid}p{font-size:16px;line-height:1.7;margin:0}.diagram{display:flex;align-items:center;justify-content:space-between;margin:12px 0}.diagram span{font-size:15px;border:1px solid;padding:7px 19px;position:relative}.diagram span+span:before{content:"⟶";position:absolute;left:-51px;top:0;font-size:24px}footer{flex-direction:column;gap:14px;padding-bottom:max(16px,env(safe-area-inset-bottom))}#hint,.sample{color:#536a81;font-size:13px}#fold{min-width:168px;background:#e1f2fe;color:#135882}main.read{overflow-y:auto}.read #strip{position:static;transform:none!important;display:grid;gap:20px;height:auto;width:min(100% - 32px,510px)!important;margin:15px auto 24px;cursor:auto}.read section{width:100%;height:auto;position:relative;transform:none!important;filter:none!important;gap:14px}.read section img{height:auto}.read .head{font-size:28px}.read .diagram span{padding:8px 12px}.read .diagram span+span:before{display:none}.read .diagram:before{content:"";position:absolute;left:40px;right:40px;height:1px;background:currentColor}.read .diagram span{background:#e1eff7}.read h2{font-size:19px}.read article small{font-size:12px}@media(max-height:490px){header,footer{padding:6px 16px;flex-direction:row}#hint{display:none}}
`;var Md=`.extras-title{margin:22px 2px 10px;font-size:15px;letter-spacing:.055em;color:var(--print)}
.extras{display:flex;align-items:stretch;justify-content:space-between;gap:7px;background:var(--matte);box-shadow:var(--card);border-radius:22px;padding:12px 9px 17px}
.sample{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;color:var(--print);font-size:13px;text-decoration:none}
.sample span{display:block;width:100%}
.sample canvas{width:100%;height:auto;display:block;filter:drop-shadow(1px 3px 3px #21284036);transition:transform .24s}
.sample:hover canvas,.sample:focus-visible canvas{transform:translateY(-4px)}
.sample b{margin-top:5px}
@media(max-width:360px){.sample{font-size:12px}.extras{padding:8px 5px 13px}}
.extras{display:grid;grid-template-columns:1fr 1fr;gap:15px 12px}.sample span{max-width:145px}.sample b{margin:0}.sample canvas{aspect-ratio:1}`;var yd=`dialog{position:fixed;inset:0;width:100%;max-width:none;height:100dvh;max-height:none;padding:0;margin:0;border:none;color:inherit;overflow:hidden;overscroll-behavior:contain}
dialog::backdrop{background:#f1f3f6}
.page{font-family:var(--seed);overscroll-behavior:contain}
#chapters{position:absolute;right:14px;bottom:calc(96px + env(safe-area-inset-bottom));min-height:44px;width:60px;font-size:13px}
#chapters[hidden]{display:none}
@media(max-height:680px){#chapters{bottom:calc(76px + env(safe-area-inset-bottom))}}
@media(orientation:landscape) and (max-height:520px){#chapters{position:static}}
@media(max-width:360px){.read section{padding:25px}.read .diagram span{padding:6px;font-size:13px}.read .head{font-size:23px}}
`;var bd=["取扱説明書","行動規定","設定資料","技術仕様書"],_d='<h3 class="extras-title">付属品　旧版の復元</h3><p style="margin:0 2px 12px;font-size:12px;color:var(--quiet)">分析用の旧資料です。色・寸法は仮です。</p><div class="extras">'+bd.map((r,e)=>'<button type="button" class="sample" data-insert="'+e+'" aria-haspopup="dialog"><span><canvas width="480" height="480" aria-hidden="true"></canvas></span><b>'+r+"</b></button>").join("")+"</div>",wd=Md+".sample{gap:0;font-weight:400}@media(prefers-reduced-motion:reduce){.sample canvas{transition:none;transform:none}}";function Sd(r){fd(r).catch(()=>{for(let e of r.querySelectorAll(".sample canvas"))e.hidden=!0})}function Ed(r,e){let t=Number(r.dataset.insert),n=t===3,i=document.createElement("div"),s=i.attachShadow({mode:"open"});document.body.append(i);let o=(n?xd:vd).replaceAll(":root",":host").replaceAll("body{",".page{").replaceAll("../muse-v16/frost-grain.svg","frost-grain.svg");s.innerHTML="<style>"+o+yd+'</style><dialog aria-label="'+bd[t]+'"><div class="page">'+(n?gd:md.replace("../muse-v16/postpet-b.webp","shop/postchi-c.webp").replace('alt="PostPet"','alt="Postchi"'))+"</div></dialog>";let a=s.querySelector("dialog"),h=s.querySelector("header a"),c=new AbortController,{signal:l}=c,f=r.closest("dialog").scrollTop;function d(p=!1){l.aborted||(c.abort(),a.close(),i.remove(),r.isConnected&&(r.closest("dialog").scrollTop=f,r.focus({preventScroll:!0}),p&&e()))}h.href="#",h.setAttribute("aria-label","設定に戻る"),h.onclick=p=>{p.preventDefault(),d()},a.oncancel=p=>{p.preventDefault(),d()},n?s.querySelector(".sample").remove():(s.querySelector("#notice").insertAdjacentHTML("afterend",'<button id="chapters" hidden>目次</button>'),s.querySelector("#chapters").onclick=()=>d(!0)),a.showModal();function u(){l.aborted||(s.getElementById("notice").textContent="紙面を読み込めませんでした。設定に戻ってもう一度お試しください。")}n?pd(s,l):ud(s,t,l,u).catch(u)}var Td={schemaVersion:1,scope:"local-preview",precedence:["museConsent","memberSettings","avatarRules"],groups:[{id:"sharing",name:"近況と共有",rows:[{key:"calendar",label:"カレンダー",help:"予定から手紙の話題を見つけます。",default:!1},{key:"photos",label:"写真",help:"写真から話題を見つけます。手紙にはイラストを添えます。",default:!1},{key:"conversation",label:"Museとの会話",help:"会話の中から家族に伝えたい話題を探します。",default:!1}]},{id:"delivery",name:"手紙の届け方",choice:{key:"deliveryMode",default:"review",options:[{value:"manual",label:"自分で届ける",help:"自分で書き始めた手紙だけを届けます。"},{value:"review",label:"届ける前に確認",help:"Nebulaが下書きを用意し、あなたの確認を待ちます。"},{value:"auto",label:"Nebulaにおまかせ",help:"許可した範囲で、確認を待たずに手紙を届けます。"}]},rows:[{key:"autoReply",label:"自動で返事を書く",help:"届いた手紙にNebulaが自分の言葉で返事を書きます。",default:!1},{key:"autoAlbum",label:"アルバムに自動で残す",help:"手紙を部屋の本棚にあるアルバムに加えます。",default:!1}]},{id:"family",name:"家族と訪問",rows:[{key:"visits",label:"家族の訪問を受け入れる",help:"家族のアバターがあなたの部屋に遊びに来られます。",default:!1}]},{id:"alerts",name:"通知",rows:[{key:"letterAlert",label:"お手紙が届いたとき",default:!0},{key:"eventAlert",label:"イベントの締切前",default:!1},{key:"dayAlert",label:"集まりの当日",default:!0},{key:"quiet",label:"おやすみ時間",help:"この時間帯は通知音を鳴らしません。",default:!1}],times:[{key:"from",label:"開始",default:"22:00"},{key:"to",label:"終了",default:"07:00"}]}],manual:{version:null,history:[],chapters:[{id:"personality",title:"人格",topic:"性格と話し方",body:null},{id:"messages",title:"伝言",topic:"本人の言葉とペットの感想",body:null},{id:"behavior",title:"行動",topic:"手紙を届けるとき、訪問するとき",body:null},{id:"sharing",title:"共有",topic:"家族に伝えてよいこと",body:null},{id:"motion",title:"演出",topic:"部屋でのしぐさと表情",body:null}]}};var X0={settings:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",back:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",exit:"M6 6l12 12M18 6 6 18",sharing:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2",delivery:"M2 5h20v14H2zM2 6l10 8 10-8",family:"M2 20v-1a6 5 0 0 1 12 0v1M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M15 5a3.5 3.5 0 0 1 0 7M17 14a5 5 0 0 1 5 5v1",alerts:"M4 17c3-3 2-6 2-8a6 6 0 1 1 12 0c0 2-1 5 2 8zM10 20q2 2 4 0M12 2v1",check:"M4 12l5 5L20 6",tick:"M3 11L10 18L21 5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},Y0=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+X0[r]+'"/></svg>',_i=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=qn[e];return t?'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Y0(r)},po=r=>String(r).padStart(2,"0"),mo=r=>String(r??"").replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),{groups:$n,manual:en}=Td,$0=[["Nebula","自分","nebula.png"],["モコ","家族","moco.webp"],["ソラ","家族","fox.png"],["ルナ","招待中",""]],Ad="postpet.preview.panel.v1",Hd=$n.find(r=>r.id==="delivery").choice.options,J0=$n.flatMap(r=>[...r.rows,...r.times||[],...r.choice?[r.choice]:[]]),Rd=r=>typeof r=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r);function Cd(r={}){return Object.fromEntries(J0.map(e=>{let t=r?.[e.key],n=e.options?e.options.some(i=>i.value===t):typeof e.default=="boolean"?typeof t=="boolean":Rd(t);return[e.key,n?t:e.default]}))}function Id(){xc();let r=document.createElement("button");r.className="pp-settings",r.setAttribute("aria-label","設定"),r.setAttribute("aria-haspopup","dialog"),r.innerHTML=_i("settings"),document.querySelector("main header").append(r);let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+Xs+wd+'</style><dialog aria-labelledby="panelTitle"></dialog>';let n=t.querySelector("dialog"),i=Cd(),s=!1,o="",a=0;function h(){if(!s)try{i=Cd(JSON.parse(localStorage.getItem(Ad)))}catch{s=!0}}function c(){try{localStorage.setItem(Ad,JSON.stringify(i))}catch{s=!0}}let l=(E,T)=>'<button class="cap" data-nav="'+E+'" aria-label="'+T+'">'+_i(E)+"</button>",f=()=>'<div class="idplate"><div class="screen"><img alt="" src="muse/mini.svg"></div><div><small>わたしの相棒</small><b>Nebula</b></div><span class="led" aria-hidden="true"></span></div>',d=E=>({sharing:$n[0].rows.filter(T=>i[T.key]).map(T=>T.label).join("・")||"すべてオフ",delivery:Hd.find(T=>T.value===i.deliveryMode).label,family:i.visits?"訪問を受け入れる":"訪問はオフ",alerts:i.quiet?"おやすみ時間を設定中":$n[3].rows.some(T=>i[T.key])?"オン":"オフ"})[E];function u(){return f()+'<div class="slab menu">'+$n.map(E=>'<button data-nav="'+E.id+'">'+_i(E.id)+"<b>"+E.name+"</b><small>"+d(E.id)+"</small>"+_i("next")+"</button>").join("")+"</div>"+_d}function p(E){return'<div class="slab">'+E.map(T=>'<button class="toggle" type="button" role="switch" aria-checked="'+i[T.key]+'" aria-labelledby="lab-'+T.key+'" '+(T.help?'aria-describedby="help-'+T.key+'"':"")+' data-switch="'+T.key+'"><span><b id="lab-'+T.key+'">'+T.label+"</b>"+(T.help?'<small id="help-'+T.key+'">'+T.help+"</small>":"")+'</span><i aria-hidden="true"></i></button>').join("")+"</div>"}function g(E){return E.id==="sharing"?"<h3>近況を見つける場所</h3>"+p(E.rows)+'<details class="info"><summary>どこまで家族に伝わる？</summary><p>オンにした場所で、各Museに共有を許した範囲の話題だけが候補になります。ここでオフにすると、その場所から新しい話題を拾いません。</p><p>写真そのものは届けません。イラストにしても共有できる範囲は変わりません。</p><p>Museの共有ルール、わたしの設定、アバターの行動ルールの順に確認します。</p></details>'+_("delivery","手紙の届け方"):E.id==="delivery"?'<h3>近況を手紙にするとき</h3><fieldset class="slab" aria-label="配達方法">'+Hd.map(T=>'<label class="option"><input type="radio" name="mode" value="'+T.value+'" '+(i.deliveryMode===T.value?"checked":"")+"><span><b>"+T.label+"</b><small>"+T.help+"</small></span></label>").join("")+'</fieldset><p class="message" role="status">'+m()+"</p>"+p(E.rows):E.id==="family"?"<h3>わたしの部屋</h3>"+p(E.rows)+'<h3>家族のメンバー</h3><div class="slab">'+$0.map(([T,b,R])=>'<div class="person">'+(R?'<img src="muse/'+R+'" alt="">':"<i>"+_i("delivery")+"</i>")+"<b>"+T+"</b><small>"+b+"</small></div>").join("")+"</div>":"<h3>お知らせを受け取るとき</h3>"+p(E.rows.slice(0,-1))+"<h3>サウンド</h3>"+p(E.rows.slice(-1))+'<div id="times" '+(i.quiet?"":"hidden")+">"+E.times.map(T=>"<label>"+T.label+'<input aria-label="'+T.label+'" type="time" value="'+i[T.key]+'" required data-time="'+T.key+'"></label>').join("")+'<small role="status">'+x()+'</small></div><div class="slab sound-controls"><button class="toggle" type="button" role="switch" aria-checked="'+Ve.enabled+'" data-effects><b>操作音</b><i aria-hidden="true"></i></button><label>音量<input type="range" min="0" max="100" value="'+Ve.volume+'" aria-label="操作音の音量" data-volume><output>'+Ve.volume+"%</output></label></div>"}function x(){return i.from===i.to?"開始と終了は別の時刻にしてください。":i.from>i.to?"翌朝まで通知音を止めます。":"設定した時間内は通知音を止めます。"}function m(){return i.deliveryMode!=="manual"&&!$n[0].rows.some(E=>i[E.key])?"「近況と共有」がすべてオフのため、近況から手紙は作られません。":i.deliveryMode==="auto"?"自動配達は共有を許可した話題に限ります。":""}let _=(E,T)=>'<button class="jump" data-nav="'+E+'">'+T+_i("next")+"</button>",v=E=>en.chapters.findIndex(T=>T.id===E.slice(3));function w(E){let T=v(E),b=en.chapters[T],R='<div class="imprint"><b>Postchi</b><small>'+(en.version?"Ver. "+mo(en.version):"見本")+"</small></div>";return b?'<div class="sheet leaf">'+R+"<h3>第 "+po(T+1)+" 章</h3><h2>"+b.title+"</h2><p>"+b.topic+'</p><div class="lines">'+(b.body?mo(b.body):"<small>本文は準備中です。</small>")+'</div><div class="folio">'+po(T+1)+" / "+po(en.chapters.length)+'</div></div><div class="pages">'+(T?_("ch-"+en.chapters[T-1].id,"前の章"):"")+_("manual","目次")+(T<en.chapters.length-1?_("ch-"+en.chapters[T+1].id,"次の章"):"")+"</div>":'<div class="sheet">'+R+"<h2>アバターの行動ルール</h2>"+en.chapters.map((S,C)=>'<button class="index" data-nav="ch-'+S.id+'"><em>'+po(C+1)+"</em><span><b>"+S.title+"</b><small>"+S.topic+"</small></span>"+_i("next")+"</button>").join("")+(en.history.length?"<details><summary>変更履歴</summary>"+en.history.map(S=>"<p>"+mo(S.date)+"　"+mo(S.summary)+"</p>").join("")+"</details>":"")+'</div><p class="message">家族とMuseが同じルールを参照します。'+(en.chapters.every(S=>!S.body)?"<br>この見本には、まだ本文が入っていません。":"")+"</p>"}function A(E){let T=o,b=$n.find(C=>C.id===E);o==="menu"&&(a=n.scrollTop),o=E;let R=b?.name||(E==="menu"?"設定":"取扱説明書");n.innerHTML='<div class="bar">'+(E==="menu"?"<span></span>":l("back","戻る"))+'<h2 id="panelTitle" tabindex="-1">'+R+"</h2>"+l("exit","閉じる")+'</div><div class="content">'+(b?g(b):E==="menu"?u():w(E))+(E==="manual"||E.startsWith("ch-")?"":'<p class="disclaimer">試作版 ・ '+(s?"この画面だけに保存":"このブラウザだけに保存")+"<br>実際の共有・配達・通知は行いません。</p>")+"</div>",n.open||n.showModal(),E==="menu"&&Sd(n),n.scrollTop=E==="menu"?a:0,(T&&n.querySelector(T==="manual"?'[data-insert="1"]':'[data-nav="'+T+'"]')||n.querySelector("h2")).focus({preventScroll:!0})}function M(E){document.documentElement.classList.add("pp-panel-open"),h(),a=0,A(E)}function H(){o==="menu"?n.close():A(o.startsWith("ch-")?"manual":"menu")}r.onclick=()=>M("menu"),n.addEventListener("cancel",E=>{E.preventDefault(),H()}),n.addEventListener("close",()=>{document.documentElement.classList.remove("pp-panel-open"),o="",r.focus({preventScroll:!0})}),n.oninput=E=>{E.target.hasAttribute("data-volume")&&(Ve.configure(Ve.enabled,E.target.valueAsNumber),n.querySelector(".sound-controls output").textContent=Ve.volume+"%")},n.onclick=E=>{let T=E.target.closest("[data-insert]");if(T)return Ed(T,()=>A("manual"));let b=E.target.closest("[data-effects]");if(b){Ve.configure(!Ve.enabled,Ve.volume),b.setAttribute("aria-checked",String(Ve.enabled)),Ve.enabled&&Ve.toggle(!0);return}let R=E.target.closest("[data-nav]")?.dataset.nav;if(R==="exit")return n.close();if(R==="back")return H();if(R)return A(R);let S=E.target.closest("[data-switch]");if(S){let C=S.dataset.switch;i[C]=!i[C],S.setAttribute("aria-checked",String(i[C])),c(),Ve.toggle(i[C]),C==="quiet"&&(n.querySelector("#times").hidden=!i.quiet)}},n.onchange=E=>{let T=E.target;if(T.name==="mode"&&(i.deliveryMode=T.value,n.querySelector(".message").textContent=m(),c()),T.dataset.time){let b=T.dataset.time,R=b==="from"?"to":"from";if(!Rd(T.value)||T.value===i[R]){T.value=i[b],n.querySelector("#times small").textContent="開始と終了には異なる時刻を選んでください。";return}i[b]=T.value,n.querySelector("#times small").textContent=x(),c()}};let y=new URL(location.href).searchParams.get("settings");["menu","manual",...$n.map(E=>E.id)].includes(y)&&M(y)}var _t=r=>document.querySelector(r),Q0=r=>Array.from(document.querySelectorAll(r)),mt=_t(".stage"),bt=_t(".room"),ic=_t(".shadow"),Qi=_t("canvas"),Zd=Q0("header a"),ht=matchMedia("(prefers-reduced-motion:reduce)").matches;Qh(_t("#family"),_t(".bubble"),ht);jh(_t("#family"));j0();function j0(){let r=document.body.dataset.finish?gh(ic,Qi):null,e=_t("dialog"),t=_t(".inspect"),n=_t(".turn canvas"),i=D=>Math.min(1,Math.max(0,D)),s=D=>(D=i(D),D*D*(3-2*D)),o=D=>(D%144+144)%144,a=[],h=new WeakMap,c=dh(mt.parentElement,()=>{Z=!0,le()}),l=0,f,d=!1,u=location.hash==="#cat",p=0,g=-1e4,x=u||location.hash==="#room",m=location.hash==="#back"?72:-10,_=null,v=null,w=null,A=0,M=0,H=0,y=0,E=!0,T,b=0,R=0,S=0,C=-500,U=[],q=0,W=0,k=0,Z=!0,P=bt.querySelector(".voice"),z=bt.querySelector(".scene"),G=so(),F=[],J=null,L,Y,re="",O=-1,ie=9200,j=-1,oe=0,ce="",$=!1,K=-1,ne=mh(mt,bt,()=>{!x&&!e.open&&($=!0,Z=!0,le())},ht);function ue(){let D=Date.now();Y=ro(D,F,"auto",J),ne.sync(Y),ce!==Y.key&&(ce=Y.key,re="",O=-1,j=-1,ie=R+9500),Z=!0,le()}let ye=Oh(_t("#family"),_t(".bubble"),D=>{F=D,q=0,O=-1,ue()});setInterval(ue,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){Ue(),oe=Date.now();return}ue(),oe&&Date.now()-oe>9e4&&Y.phase!=="late"&&G.returning(l)});let ke=()=>wh(J,Date.now()),te=["#ff75b0","#48b9bb","#8381ef","#f69a54"];r&&new MutationObserver(le).observe(document.body,{attributes:!0,attributeFilter:["data-finish","data-cast"]});function le(){!M&&!document.hidden&&(E||e.open||v)&&(M=requestAnimationFrame(Be))}new IntersectionObserver(([D])=>{E=D.isIntersecting,S=0,E&&le()},{rootMargin:"80px"}).observe(mt),document.addEventListener("visibilitychange",()=>{S=0,le()}),Dh(z).then(D=>{T=D,le()}).catch(D=>{console.error(D),bt.classList.add("static-room"),le()});let N="neutral",Q="none";function ve(){clearTimeout(L),ue();let D=Date.now(),ee=J?.start>D?J.start:J?.end;Number.isFinite(ee)&&ee>D&&(L=setTimeout(ve,Math.min(ee-D,2147483647)))}window.addEventListener("postpet:trip",D=>{J=D.detail,ve()});function xe(){g=R,ht&&setTimeout(()=>{g=-1e4,Z=!0,le()},1150),Z=!0,le()}function Ce(D,ee=!1,de=""){D===0&&ee&&xe(),W=D,q++,k=R,re=ee&&D===0?G.touch(R/1e3,Y):de,O=R+(ee?3350:2900),ie=R+8e3+Math.random()*5100,Z=!0,le()}function Re(D,ee=!1){let de=(ee?bt:mt).getBoundingClientRect(),_e=(D.clientX-de.left)/de.width,ae=(D.clientY-de.top)/de.height,Ae=-1,ze=1.14;U.forEach((We,Ke)=>{let je=Math.hypot((_e-We.x)/We.r,(ae-We.y-We.h*.62)/(We.h*1.43));je<ze&&(Ae=Ke,ze=je)});let Ge=U.targets?.find(We=>Math.hypot((We.x-_e)*1.16,We.y-ae)<(We.name==="receive"?.059:.082));return ee&&Ge&&(ze>.74||Ge.name==="receive")&&I?.object(Ge.name)?!0:Ge&&(ze>.74||Ge.name==="receive")&&!ht?(G.visit(Ge.name,l),Ce(0,!1,{receive:"ポストまで運んでくるにゃ！",read:"本を読もうかにゃ",stars:"お空を見てくるにゃ",check:"パソコンを見てくるにゃ"}[Ge.name]),!0):Ae>=0?(Ce(Ae,!0),!0):!1}function Le(D,ee,de=null,_e=0,ae=1,Ae=0,ze=0){let Ge=e.open;c?.sync(!!(u||I?.visitor||ke()||v||Ge&&!I?.active));let We=m*Math.PI/72,Ke=Math.cos(We),je=Math.sin(We),zt=ee?mt:Ge?_t(".turn"):mt;bt.parentNode!==zt&&zt.append(bt);let Zt=!(T||bt.classList.contains("static-room"))||!ee&&(Ke<.09||!de||de.hidden);if(bt.hidden=Zt,Zt)return;let dt=!ee&&ze<.44&&!I?.active;if(bt.classList.toggle("small",dt),ee)bt.style.transform="none",bt.style.borderRadius="0";else{let Gt=.37333333333333335,Ze=.36/3,Je=.206/3,At=Ge?1:.95*736/852,Jn=Ge?.5*852/736-.5:-.025*(1-ze)+.95*Ae;bt.style.transform="translateY("+Jn*100+"%) rotate("+_e+"deg) scale("+At*ae+") translate("+100*Ze*je+"%,"+100*Je*852/736*(1-ze)+"%) scale("+Gt*Ke+","+Gt+")",bt.style.borderRadius="5.8% / 6.7%"}if(!T)return;let Tt=ke()&&!I?.visitor;if(P.hidden=!!(u||Tt||I?.visitor),u||Tt){U=[];let Gt=_?.moved||A;(Gt||Z||D-C>32)&&(T(R/1e3,u?p:b,0,dt?368:Gt?764:1120,!0,(R-g)/1e3,u?{face:N,prop:Q,ride:Q==="ride"}:{ride:!0}),C=D,Z=!1);return}let Vt=ee&&(_?.moved||A),tn=Vt?480:dt&&!Ge?368:Ge?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),wi=dt?67:33;if(Z||Vt||z.width!==tn||D-C>=wi){let Gt=(R-g)/1e3,Ze=G.sample(l,R/1e3,b-.69813,Gt,W===0&&R<O,Y);if(Ze.pet=d?1:0,ne&&Ze.action==="receive"&&Ze.grip>.5&&K!==Ze.id&&(K=Ze.id,ne.receive()),ne&&dt&&!Ge&&!v){Ze.measure=!0,$&&!w&&document.body.dataset.signal&&($=!1,ne.begin(R),O=-1,ie=R+6200);let Je=ne.time(R);Je>=0&&Je<4.2&&(Ze.peek=Je,Ze.say="",Je>.65&&Je<3.5&&(Ze.face="curious"))}!d&&Ze.say&&j!==Ze.id&&R>=O&&Gt>2.2?(j=Ze.id,Ce(0,!1,Ze.say),(Ze.action==="chat"||Ze.action==="hello")&&(Ze.face="talk")):!d&&R>ie&&Y.phase!=="late"&&!ht&&Ze.action==="walk"&&Ce(1+q%3),ht&&O<0&&(re=Y.message||ye(0),W=0,O=1/0),U=T(R/1e3,b,R<O?W:-1,tn,!1,Gt,{roomClock:l,life:Ze,...I?.roomOptions(),compare:!I?.visitor&&c?.state}),C=D,Z=!1}if(ne&&dt&&ne.time(R)<4.2){P.style.opacity="0";return}let dn=U[W];if(!dn)return;if(R>=O){P.style.opacity="0",mt.removeAttribute("aria-description");return}let ji=re||ye(q);P.textContent!==ji&&(P.textContent=ji,mt.setAttribute("aria-description",ji));let Ki=dn.front,nn=dt?dn.x:Math.max(.38,Math.min(.62,dn.x)),er=Ki?Math.min(.721,dn.y+dn.h*1.96+.025):Math.max(.24,dn.y-dn.h*.72-.024);P.classList.toggle("under",Ki),P.style.left=nn*100+"%",P.style.top=er*100+"%",P.style.setProperty("--tip","clamp(16px,calc(50% + "+(dn.x-nn)*100+"cqw),100% - 16px)"),P.style.setProperty("--speaker",te[W]),P.style.opacity=Vt?"0":"1"}function be(D,ee){let de=new Image;de.decoding="async",de.onload=()=>{a[D]=de,le()},de.src=ee}async function pe(D){let ee=await fetch("spin/turn"+D+".bin");if(!ee.ok)throw Error("turn "+ee.status);let de=await ee.blob(),_e=new DataView(await de.arrayBuffer());for(let ae=0;ae<_e.byteLength;){let Ae=_e.getUint8(ae),ze=_e.getUint32(ae+1,!0);if(ae+=5,Ae>143||!ze||ae+ze>_e.byteLength)throw Error("turn data");be(Ae,URL.createObjectURL(de.slice(ae,ae+ze,"image/webp"))),ae+=ze}}async function Ie(){for(let D of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(D.map(pe))}function we(D,ee){let de=o(Math.round(ee)),_e=a[de];for(let Ae=1;!_e&&Ae<=72;Ae++)_e=a[o(de-Ae)]||a[o(de+Ae)];if(!_e)return!1;if(h.get(D)===_e)return!0;D.width<996&&(D.width=D.height=D===Qi?1100:1320);let ae=D.getContext("2d",{alpha:!1});return ae.imageSmoothingQuality="high",ae.drawImage(_e,0,0,D.width,D.height),h.set(D,_e),!0}let ge=new Image;ge.src="home.png";let me=ge.decode(),fe=new WeakMap,V,he,Me=!1,Se=!1;function Pe(D){if(V=D,A=0,_=w=null,D==="blue"&&!Me){Me=!0;for(let ee of[134,0,72])be(ee,"spin/f"+String(ee).padStart(3,"0")+".webp");Ie()}D==="ice"&&!Se&&(Se=!0,me.then(()=>Yl(ge)).then(ee=>{he=ee,X()}).catch(ee=>{console.error(ee),Se=!1,V==="ice"&&Pe("blue")})),le()}function Fe(D,ee){let de=D.parentElement,_e=!!(_||w||A||v&&ee!==0),ae=ee*Math.PI/72,Ae=!0;if(V==="blue")fe.delete(D),Ae=we(D,ee);else{h.delete(D);let ze=he;Ae=!!ze;let Ge=D===n?I?.cap??-1:-1,We=I?.shells.color(D===n?I.visitor:0)??"ice",Ke=D===Qi||!I?.visitor,je=V+"/"+ee+"/"+_e+"/"+Ge+"/"+We+"/"+Qt.revision+"/"+Ke;Ae&&fe.get(D)!==je&&(ze(D,ae,_e,Ge,We),fe.set(D,je)),Ae&&Qt.draw(D,ae,Ge,Ke,ht)}return D.hidden=!Ae,de.classList.toggle("busy",!Ae),D}let I=typeof Ba=="function"?Ba({detail:e,canvas:Qi,large:n,room:bt,stage:mt,reduced:ht,paint(){Z=!0,le()},tap:D=>Re(D,!0),hello:()=>Ce(0,!0),turn(D){b+=D,Z=!0,le()},snap(D,ee,de){if(he){let ae=document.createElement("canvas");he(ae,0,!0,-1,I.shells.color(D)),de.getContext("2d").drawImage(ae,0,0,420,420)}else de.getContext("2d").drawImage(n,0,0,420,420);if(!T)return;let _e=ee.getContext("2d");ee.width=212,ee.height=183,T(R/1e3,0,-1,212,!1,10,{roomClock:l,...I.roomOptions(D)}),_e.drawImage(z,0,0,212,183),Z=!0},face(D,ee=!1){if(ee&&!ht){w={t:performance.now(),from:m,diff:D-m,ms:890},le();return}m=D,A=0,w=_=null,Z=!0,le()}}):null;function X(){Zd.forEach((D,ee)=>D.setAttribute("aria-current",ee===+!x)),mt.setAttribute("aria-label",u?"ピンクの猫。左右にドラッグして回転、タップであいさつ":x?"左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ":I?"左右にドラッグして回転、タップで端末を手に取る":"左右にドラッグして回転、タップで部屋へ"),mt.classList.toggle("open",x&&!v),(x||v)&&I?.shells.close(),I?.shells.enable(!x&&!v&&V==="ice"&&!!he),t.hidden=!!v,t.title=u?"部屋に戻る":x?"ピンクの猫を拡大":"端末を拡大",t.setAttribute("aria-label",t.title),t.classList.toggle("exit-cat",u),mt.classList.toggle("studio",u),u&&mt.removeAttribute("aria-description"),le()}function se(D){v||e.open||!x||(u=D,p=0,A=0,w=_=null,Z=!0,g=-1e4,history.replaceState(null,"",D?"#cat":"#room"),X(),ht||bt.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}function Ee(D){u&&se(!1),!(v||x===D)&&(ne&&($=!1,ne.cancel()),x=D,A=0,w=_=null,history.replaceState(null,"",D?"#room":"#device"),v={t:performance.now(),angle:x?o(m+72)-72:-10},X())}Zd.forEach((D,ee)=>D.onclick=de=>{if(de.preventDefault(),I?.active){I.exit(()=>Ee(!ee));return}Ee(!ee)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){x=!0,se(!0);return}if(location.hash==="#back"){u=!1,m=72,x=!1,v=null,X(),De();return}e.open&&e.close(),Ee(location.hash==="#room")});function Te(){if(!I||x)return Ee(!x);if(e.open||v)return;Ue(),ne?.cancel(),$=!1;let D=o(m+72)-72;m=D,A=0,w=_=null,I.open(D),D&&!ht?w={t:performance.now(),from:D,diff:-D,ms:890}:m=0,le()}function De(){x||v||e.open||(A=0,w=_=null,e.showModal(),_t(".turn").focus({preventScroll:!0}),le())}t.onclick=()=>x?se(!u):I?Te():De(),_t(".close").onclick=()=>I?.active?I.exit():e.close(),e.onclose=()=>{I?.reset(),A=0,w=_=null,location.hash==="#back"&&history.replaceState(null,"","#device"),le()};function Ue(){clearTimeout(f),d&&(d=!1,Z=!0,le())}for(let D of[mt,_t(".turn")])D.onpointerdown=ee=>{if(!(I?.active||v||!ee.isPrimary||ee.button!==0)){if(D.setPointerCapture(ee.pointerId),A=0,w=null,x&&!u&&!ht&&U[0]&&D===mt){let de=mt.getBoundingClientRect(),_e=U[0];Math.hypot(((ee.clientX-de.left)/de.width-_e.x)/_e.r,((ee.clientY-de.top)/de.height-_e.y-_e.h*.62)/_e.h)<1.09&&(f=setTimeout(()=>{!_||_.moved||_.id!==ee.pointerId||(_.held=!0,d=!0,xe(),Ce(0,!1,"ごろごろ…気持ちいいにゃん"))},410))}_={id:ee.pointerId,x:ee.clientX,y:ee.clientY,last:ee.clientX,t:ee.timeStamp,angle:x?(u?p:b)*72/Math.PI:m,moved:!1},le()}},D.onpointermove=ee=>{if(!_||ee.pointerId!==_.id||_.held)return;let de=ee.clientX-_.x;if(Math.hypot(de,ee.clientY-_.y)>6&&(_.moved=!0),!_.moved)return;let _e=144/(Math.min(D.clientWidth,window.innerWidth)*.94);if(x){let ae=(_.angle+de*_e)*Math.PI/72;u?p=ae:b=ae,Z=!0}else m=_.angle+de*_e;A=Math.max(-.25,Math.min(.25,.45*A+.55*(ee.clientX-_.last)*_e/Math.max(8,ee.timeStamp-_.t))),_.last=ee.clientX,_.t=ee.timeStamp,le()},D.onpointerup=ee=>{if(!_||_.id!==ee.pointerId)return;let de=_;if(_=null,Ue(),!de.held){if(!de.moved&&D===mt){if(u){xe();return}if(x&&Re(ee))return;Te();return}(ht||ee.timeStamp-de.t>85)&&(A=0),le()}},D.onlostpointercapture=D.onpointercancel=()=>{Ue(),_=null,le()},D.onkeydown=ee=>{if(!I?.active){if(x&&!v){if(ee.key==="ArrowLeft"||ee.key==="ArrowRight"){ee.preventDefault();let de=ee.key==="ArrowLeft"?-.19:.19;w=null,u?p+=de:b+=de,Z=!0,A=0,le()}else u&&ee.key==="Escape"?se(!1):!u&&/^[1-4]$/.test(ee.key)&&Ce(+ee.key-1,!0);return}!x&&!v&&["ArrowLeft","ArrowRight"].includes(ee.key)&&(ee.preventDefault(),w=null,m+=ee.key==="ArrowLeft"?-3:3,A=0,le())}};mt.onclick=D=>{D.detail===0&&(u?xe():Te())};function Be(D){M=0;let ee=Math.min(42,Math.max(0,D-H));if(H=D,d&&(g=Math.max(g,R-590)),S&&!ht){let ae=Math.min(400,D-S);R+=ae;let Ae=R-g;T&&!u&&!ke()&&(l+=.001*ae*(1-s(Ae/170)+s((Ae-1420)/510)))}if(S=D,x&&!v){if(!_&&A){let ae=A*ee*Math.PI/72;u?p+=ae:b+=ae,A*=Math.exp(-ee*.0064),Math.abs(A)<.001&&(A=0)}Le(D,!0),(A||w||!ht)&&le();return}let de=0,_e=0;if(v){let ae=ht?1:i((D-v.t)/(x?1090:930)),Ae=x?ae:1-ae;if(_e=s(Ae/.48),m=v.angle*(1-_e),de=s((Ae-.38)/.62),ae===1&&(v=null,X(),x)){Le(D,!0);return}}else if(w){let ae=ht?1:i((D-w.t)/(w.ms??200+Math.abs(w.diff)*5.8));m=w.from+w.diff*s(ae),ae===1&&(w=null)}else!_&&!ht&&(m=o(m+A*ee),A*=Math.exp(-ee*.0054),Math.abs(A)<.001&&(A=0),e.open||(y+=ee*.001));if(e.open){let ae=Fe(n,m);Le(D,!1,ae)}else{let ae=Fe(Qi,m),Ae=(13+1.25*Math.sin(y*1.3))*(1-_e),ze=1.12/3,Ge=1+de*(1/(.95*736/852*ze)-1),We=.206/3,Ke=.008*Math.sin(y*1.62)*(1-_e),je=Ke-We*Ge*de+.025*de/.95,zt=s((de-.64)/.355);ae.style.transform="translate(-50%,"+100*je+"%) rotate("+Ae+"deg) scale("+Ge+")",ae.style.opacity=1-zt,Qt.sync(ae),r&&r(V,m,Ae,Ke,1-s(de*3),D),(!r||document.body.dataset.finish==="f")&&(ic.style.opacity=(1-s(de*3))*(.9+.1*Math.sin(y*1.62)),ic.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(m*Math.PI/72)))+")"),Le(D,!1,ae,Ae,Ge,Ke,de),ne?.frame(R,Ae,Ke,Qi.hidden?0:1-s(de*3),U,D,m)}(v||w||A||!ht)&&le()}Pe("ice"),X(),location.hash==="#back"&&De(),I&&location.hash==="#play"&&requestAnimationFrame(Te)}dd();Id();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
