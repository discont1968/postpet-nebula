var fu=Object.defineProperty;var dn=(r,e)=>()=>(r&&(e=r(r=0)),e);var pu=(r,e)=>{for(var t in e)fu(r,t,{get:e[t],enumerable:!0})};function Ar(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function $e(r,e,t){return Math.max(e,Math.min(t,r))}function xu(r,e){return(r%e+e)%e}function Io(r,e,t){return(1-t)*r+t*e}function lr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Zt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function qc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ma(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ga(r){r in wc||(wc[r]=!0,console.warn(r))}function Mu(){let r={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===cs&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===cs&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ea?da:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ga("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ga("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ha]:{primaries:e,whitePoint:n,transfer:da,toXYZ:Sc,fromXYZ:Tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:cs,toXYZ:Sc,fromXYZ:Tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),r}function Zn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Gi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Lo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ds.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Do(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){hi.fromArray(r,s);let a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),h=e.dot(hi),c=t.dot(hi),l=n.dot(hi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}function $o(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Zu(r,e,t,n,i,s,o,a){let h;if(e.side===Uc?h=n.intersectTriangle(o,s,i,!0,a):h=n.intersectTriangle(i,s,o,e.side===ls,a),h===null)return null;is.copy(a),is.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(is);return c<t.near||c>t.far?null:{distance:c,point:is.clone(),object:r}}function rs(r,e,t,n,i,s,o,a,h,c){r.getVertexPosition(a,Qr),r.getVertexPosition(h,es),r.getVertexPosition(c,ts);let l=Zu(r,e,t,n,Qr,es,ts,Dc);if(l){let d=new G;Xn.getBarycoord(Dc,Qr,es,ts,d),i&&(l.uv=Xn.getInterpolatedAttribute(i,a,h,c,d,new Ke)),s&&(l.uv1=Xn.getInterpolatedAttribute(s,a,h,c,d,new Ke)),o&&(l.normal=Xn.getInterpolatedAttribute(o,a,h,c,d,new G),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:h,c,normal:new G,materialIndex:0};Xn.getNormal(Qr,es,ts,u.normal),l.face=u,l.barycoord=d}return l}function Xc(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ht(r){let e={};for(let t=0;t<r.length;t++){let n=Xc(r[t]);for(let i in n)e[i]=n[i]}return e}function Aa(){let r=0,e=0,t=0,n=0;function i(s,o,a,h){r=s,e=a,t=-3*s+3*o-2*a-h,n=2*s-2*o+a+h}return{initCatmullRom:function(s,o,a,h,c){i(o,a,c*(a-s),c*(h-o))},initNonuniformCatmullRom:function(s,o,a,h,c,l,d){let u=(o-s)/c-(a-s)/(c+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+d)+(h-a)/d;u*=l,f*=l,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}function Nc(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,h=r*a;return(2*t-2*n+s+o)*h+(-3*t+3*n-2*s-o)*a+s*r+t}function Pu(r,e){let t=1-r;return t*t*e}function Lu(r,e){return 2*(1-r)*r*e}function ku(r,e){return r*r*e}function gr(r,e,t,n){return Pu(r,e)+Lu(r,t)+ku(r,n)}function Du(r,e){let t=1-r;return t*t*t*e}function Nu(r,e){let t=1-r;return 3*t*t*r*e}function Uu(r,e){return 3*(1-r)*r*r*e}function Fu(r,e){return r*r*r*e}function vr(r,e,t,n,i){return Du(r,e)+Nu(r,t)+Uu(r,n)+Fu(r,i)}function os(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Bu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ls,Uc,ta,na,ia,ra,xa,Ma,ya,xr,ba,_a,wa,Sa,Fc,Ta,sa,pr,oa,Oc,Bc,zc,Vc,Gc,Mr,hs,as,aa,ca,la,Ea,en,ha,da,cs,ui,ua,fa,mr,pa,fi,wt,c2,vu,Ke,tn,G,Zo,_c,Ve,Po,wc,Sc,Tc,Qt,Li,ds,yu,us,bu,ko,qi,Wi,Mn,An,un,Vr,ki,Di,Ni,zn,Vn,li,hr,Gr,qr,hi,_u,dr,No,yr,Hn,Uo,Wr,Gn,Fo,Xr,Oo,fs,rt,Ui,fn,wu,Su,qn,Yr,Ot,Ec,Ac,Xi,ps,Tu,Hc,Fi,Cn,$r,ur,Eu,Au,Cc,Rc,Ic,Zc,Hu,Oi,Bo,Pt,pn,Rn,zo,In,Bi,zi,Pc,Vo,Go,qo,Wo,Xo,Yo,Xn,Wc,Wn,Kr,gt,St,Cu,ms,gs,mt,Jr,Ru,zt,vs,xs,et,Iu,jt,Ko,Vi,Bt,fr,Mt,ut,Lc,di,jr,kc,Qr,es,ts,Jo,ns,Dc,is,Yi,Pn,lt,br,Ln,_r,Lt,wr,Ms,ss,jo,Qo,ea,mn,ys,bs,_s,ws,Ss,Sr,Ts,Ou,pi,Vt,Tr,nn,mi,Es,As,Hs,Gt,Yn,Cs,Rs,Is,Er,$n,Zs,Ps,Yc,Ls,Ha,zu,Ca,Vu,Gu,qu,Wu,Xu,Yu,$u,va,it,l2,Ra=dn(()=>{ls=0,Uc=1,ta=1,na=100,ia=204,ra=205,xa=0,Ma=1,ya=2,xr=3,ba=4,_a=5,wa=6,Sa=7,Fc=0,Ta=300,sa=1e3,pr=1001,oa=1002,Oc=1006,Bc=1008,zc=1009,Vc=1015,Gc=1023,Mr=2300,hs=2301,as=2302,aa=2400,ca=2401,la=2402,Ea="",en="srgb",ha="srgb-linear",da="linear",cs="srgb",ui=7680,ua=519,fa=35044,mr=2e3,pa=2001,fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c2=Math.PI/180,vu=180/Math.PI;Ke=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let h=n[i+0],c=n[i+1],l=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||h!==u||c!==f||l!==p){let v=1-a,g=h*u+c*f+l*p+d*m,A=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let H=Math.sqrt(M),y=Math.atan2(H,g*A);v=Math.sin(v*y)/H,a=Math.sin(a*y)/H}let b=a*A;if(h=h*v+u*b,c=c*v+f*b,l=l*v+p*b,d=d*v+m*b,v===1-a){let H=1/Math.sqrt(h*h+c*c+l*l+d*d);h*=H,c*=H,l*=H,d*=H}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],h=n[i+1],c=n[i+2],l=n[i+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+l*d+h*f-c*u,e[t+1]=h*p+l*u+c*d-a*f,e[t+2]=c*p+l*f+a*u-h*d,e[t+3]=l*p-a*d-h*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(i/2),d=a(s/2),u=h(n/2),f=h(i/2),p=h(s/2);switch(o){case"XYZ":this._x=u*l*d+c*f*p,this._y=c*f*d-u*l*p,this._z=c*l*p+u*f*d,this._w=c*l*d-u*f*p;break;case"YXZ":this._x=u*l*d+c*f*p,this._y=c*f*d-u*l*p,this._z=c*l*p-u*f*d,this._w=c*l*d+u*f*p;break;case"ZXY":this._x=u*l*d-c*f*p,this._y=c*f*d+u*l*p,this._z=c*l*p+u*f*d,this._w=c*l*d-u*f*p;break;case"ZYX":this._x=u*l*d-c*f*p,this._y=c*f*d+u*l*p,this._z=c*l*p-u*f*d,this._w=c*l*d+u*f*p;break;case"YZX":this._x=u*l*d+c*f*p,this._y=c*f*d+u*l*p,this._z=c*l*p-u*f*d,this._w=c*l*d-u*f*p;break;case"XZY":this._x=u*l*d-c*f*p,this._y=c*f*d-u*l*p,this._z=c*l*p+u*f*d,this._w=c*l*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],h=t[9],c=t[2],l=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-h)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(l-h)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(h+l)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+i*c-s*h,this._y=i*l+o*h+s*a-n*c,this._z=s*l+o*c+n*h-i*a,this._w=o*l-n*a-i*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,a),d=Math.sin((1-t)*l)/c,u=Math.sin(t*l)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*i-a*n),l=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+h*c+o*d-a*l,this.y=n+h*l+a*c-s*d,this.z=i+h*d+s*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=i*h-s*a,this.y=s*o-n*h,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zo.copy(this).projectOnVector(e),this.sub(Zo)}reflect(e){return this.sub(Zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zo=new G,_c=new tn,Ve=class r{constructor(e,t,n,i,s,o,a,h,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c)}set(e,t,n,i,s,o,a,h,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],d=n[7],u=n[2],f=n[5],p=n[8],m=i[0],v=i[3],g=i[6],A=i[1],M=i[4],b=i[7],H=i[2],y=i[5],_=i[8];return s[0]=o*m+a*A+h*H,s[3]=o*v+a*M+h*y,s[6]=o*g+a*b+h*_,s[1]=c*m+l*A+d*H,s[4]=c*v+l*M+d*y,s[7]=c*g+l*b+d*_,s[2]=u*m+f*A+p*H,s[5]=u*v+f*M+p*y,s[8]=u*g+f*b+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*s*l+n*a*h+i*s*c-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],d=l*o-a*c,u=a*h-l*s,f=c*s-o*h,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(i*c-l*n)*m,e[2]=(a*n-i*o)*m,e[3]=u*m,e[4]=(l*t-i*h)*m,e[5]=(i*s-a*t)*m,e[6]=f*m,e[7]=(n*h-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-i*c,i*h,-i*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Po.makeScale(e,t)),this}rotate(e){return this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Po=new Ve;wc={};Sc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt=Mu();ds=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=ma("canvas")),Li.width=e.width,Li.height=e.height;let i=Li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Zn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yu=0,us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Lo(i[o].image)):s.push(Lo(i[o]))}else s=Lo(i);n.url=s}return t||(e.images[this.uuid]=n),n}};bu=0,ko=new G,qi=class r extends fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=pr,i=pr,s=Oc,o=Bc,a=Gc,h=zc,c=r.DEFAULT_ANISOTROPY,l=Ea){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Ar(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ta)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sa:e.x=e.x-Math.floor(e.x);break;case pr:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sa:e.y=e.y-Math.floor(e.y);break;case pr:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qi.DEFAULT_IMAGE=null;qi.DEFAULT_MAPPING=Ta;qi.DEFAULT_ANISOTROPY=1;Wi=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,h=e.elements,c=h[0],l=h[4],d=h[8],u=h[1],f=h[5],p=h[9],m=h[2],v=h[6],g=h[10];if(Math.abs(l-u)<.01&&Math.abs(d-m)<.01&&Math.abs(p-v)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+m)<.1&&Math.abs(p+v)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(f+1)/2,H=(g+1)/2,y=(l+u)/4,_=(d+m)/4,x=(p+v)/4;return M>b&&M>H?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=y/n,s=_/n):b>H?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=y/i,s=x/i):H<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(H),n=_/s,i=x/s),this.set(n,i,s,t),this}let A=Math.sqrt((v-p)*(v-p)+(d-m)*(d-m)+(u-l)*(u-l));return Math.abs(A)<.001&&(A=1),this.x=(v-p)/A,this.y=(d-m)/A,this.z=(u-l)/A,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),Gr.subVectors(this.max,hr),ki.subVectors(e.a,hr),Di.subVectors(e.b,hr),Ni.subVectors(e.c,hr),zn.subVectors(Di,ki),Vn.subVectors(Ni,Di),li.subVectors(ki,Ni);let t=[0,-zn.z,zn.y,0,-Vn.z,Vn.y,0,-li.z,li.y,zn.z,0,-zn.x,Vn.z,0,-Vn.x,li.z,0,-li.x,-zn.y,zn.x,0,-Vn.y,Vn.x,0,-li.y,li.x,0];return!Do(t,ki,Di,Ni,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Do(t,ki,Di,Ni,Gr))?!1:(qr.crossVectors(zn,Vn),t=[qr.x,qr.y,qr.z],Do(t,ki,Di,Ni,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},An=[new G,new G,new G,new G,new G,new G,new G,new G],un=new G,Vr=new Mn,ki=new G,Di=new G,Ni=new G,zn=new G,Vn=new G,li=new G,hr=new G,Gr=new G,qr=new G,hi=new G;_u=new Mn,dr=new G,No=new G,yr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_u.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(No.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(No)),this.expandByPoint(dr.copy(e.center).sub(No))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hn=new G,Uo=new G,Wr=new G,Gn=new G,Fo=new G,Xr=new G,Oo=new G,fs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Uo.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Uo);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Wr),a=Gn.dot(this.direction),h=-Gn.dot(Wr),c=Gn.lengthSq(),l=Math.abs(1-o*o),d,u,f,p;if(l>0)if(d=o*h-a,u=o*a-h,p=s*l,d>=0)if(u>=-p)if(u<=p){let m=1/l;d*=m,u*=m,f=d*(d+o*u+2*a)+u*(o*d+u+2*h)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*h)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*h)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-h),s),f=-d*d+u*(u+2*h)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-h),s),f=u*(u+2*h)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-h),s),f=-d*d+u*(u+2*h)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Uo).addScaledVector(Wr,u),f}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,h,c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),l>=0?(s=(e.min.y-u.y)*l,o=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,o=(e.min.y-u.y)*l),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,h=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,h=(e.min.z-u.z)*d),n>h||a>i)||((a>n||n!==n)&&(n=a),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,i,s){Fo.subVectors(t,e),Xr.subVectors(n,e),Oo.crossVectors(Fo,Xr);let o=this.direction.dot(Oo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,e);let h=a*this.direction.dot(Xr.crossVectors(Gn,Xr));if(h<0)return null;let c=a*this.direction.dot(Fo.cross(Gn));if(c<0||h+c>o)return null;let l=-a*Gn.dot(Oo);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class r{constructor(e,t,n,i,s,o,a,h,c,l,d,u,f,p,m,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c,l,d,u,f,p,m,v)}set(e,t,n,i,s,o,a,h,c,l,d,u,f,p,m,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=h,g[2]=c,g[6]=l,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=m,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ui.setFromMatrixColumn(e,0).length(),s=1/Ui.setFromMatrixColumn(e,1).length(),o=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(i),c=Math.sin(i),l=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*l,f=o*d,p=a*l,m=a*d;t[0]=h*l,t[4]=-h*d,t[8]=c,t[1]=f+p*c,t[5]=u-m*c,t[9]=-a*h,t[2]=m-u*c,t[6]=p+f*c,t[10]=o*h}else if(e.order==="YXZ"){let u=h*l,f=h*d,p=c*l,m=c*d;t[0]=u+m*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*l,t[9]=-a,t[2]=f*a-p,t[6]=m+u*a,t[10]=o*h}else if(e.order==="ZXY"){let u=h*l,f=h*d,p=c*l,m=c*d;t[0]=u-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*l,t[9]=m-u*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let u=o*l,f=o*d,p=a*l,m=a*d;t[0]=h*l,t[4]=p*c-f,t[8]=u*c+m,t[1]=h*d,t[5]=m*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let u=o*h,f=o*c,p=a*h,m=a*c;t[0]=h*l,t[4]=m-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=f*d+p,t[10]=u-m*d}else if(e.order==="XZY"){let u=o*h,f=o*c,p=a*h,m=a*c;t[0]=h*l,t[4]=-d,t[8]=c*l,t[1]=u*d+m,t[5]=o*l,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*l,t[10]=m*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wu,e,Su)}lookAt(e,t,n){let i=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),qn.crossVectors(n,Ot),qn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),qn.crossVectors(n,Ot)),qn.normalize(),Yr.crossVectors(Ot,qn),i[0]=qn.x,i[4]=Yr.x,i[8]=Ot.x,i[1]=qn.y,i[5]=Yr.y,i[9]=Ot.y,i[2]=qn.z,i[6]=Yr.z,i[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],d=n[5],u=n[9],f=n[13],p=n[2],m=n[6],v=n[10],g=n[14],A=n[3],M=n[7],b=n[11],H=n[15],y=i[0],_=i[4],x=i[8],w=i[12],T=i[1],S=i[5],C=i[9],E=i[13],R=i[2],D=i[6],Z=i[10],N=i[14],z=i[3],P=i[7],I=i[11],k=i[15];return s[0]=o*y+a*T+h*R+c*z,s[4]=o*_+a*S+h*D+c*P,s[8]=o*x+a*C+h*Z+c*I,s[12]=o*w+a*E+h*N+c*k,s[1]=l*y+d*T+u*R+f*z,s[5]=l*_+d*S+u*D+f*P,s[9]=l*x+d*C+u*Z+f*I,s[13]=l*w+d*E+u*N+f*k,s[2]=p*y+m*T+v*R+g*z,s[6]=p*_+m*S+v*D+g*P,s[10]=p*x+m*C+v*Z+g*I,s[14]=p*w+m*E+v*N+g*k,s[3]=A*y+M*T+b*R+H*z,s[7]=A*_+M*S+b*D+H*P,s[11]=A*x+M*C+b*Z+H*I,s[15]=A*w+M*E+b*N+H*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],h=e[9],c=e[13],l=e[2],d=e[6],u=e[10],f=e[14],p=e[3],m=e[7],v=e[11],g=e[15];return p*(+s*h*d-i*c*d-s*a*u+n*c*u+i*a*f-n*h*f)+m*(+t*h*f-t*c*u+s*o*u-i*o*f+i*c*l-s*h*l)+v*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*l-n*c*l)+g*(-i*a*l-t*h*d+t*a*u+i*o*d-n*o*u+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],d=e[9],u=e[10],f=e[11],p=e[12],m=e[13],v=e[14],g=e[15],A=d*v*c-m*u*c+m*h*f-a*v*f-d*h*g+a*u*g,M=p*u*c-l*v*c-p*h*f+o*v*f+l*h*g-o*u*g,b=l*m*c-p*d*c+p*a*f-o*m*f-l*a*g+o*d*g,H=p*d*h-l*m*h-p*a*u+o*m*u+l*a*v-o*d*v,y=t*A+n*M+i*b+s*H;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=A*_,e[1]=(m*u*s-d*v*s-m*i*f+n*v*f+d*i*g-n*u*g)*_,e[2]=(a*v*s-m*h*s+m*i*c-n*v*c-a*i*g+n*h*g)*_,e[3]=(d*h*s-a*u*s-d*i*c+n*u*c+a*i*f-n*h*f)*_,e[4]=M*_,e[5]=(l*v*s-p*u*s+p*i*f-t*v*f-l*i*g+t*u*g)*_,e[6]=(p*h*s-o*v*s-p*i*c+t*v*c+o*i*g-t*h*g)*_,e[7]=(o*u*s-l*h*s+l*i*c-t*u*c-o*i*f+t*h*f)*_,e[8]=b*_,e[9]=(p*d*s-l*m*s-p*n*f+t*m*f+l*n*g-t*d*g)*_,e[10]=(o*m*s-p*a*s+p*n*c-t*m*c-o*n*g+t*a*g)*_,e[11]=(l*a*s-o*d*s-l*n*c+t*d*c+o*n*f-t*a*f)*_,e[12]=H*_,e[13]=(l*m*i-p*d*i+p*n*u-t*m*u-l*n*v+t*d*v)*_,e[14]=(p*a*i-o*m*i-p*n*h+t*m*h+o*n*v-t*a*v)*_,e[15]=(o*d*i-l*a*i+l*n*h-t*d*h-o*n*u+t*a*u)*_,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,c=s*o,l=s*a;return this.set(c*o+n,c*a-i*h,c*h+i*a,0,c*a+i*h,l*a+n,l*h-i*o,0,c*h-i*a,l*h+i*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,c=s+s,l=o+o,d=a+a,u=s*c,f=s*l,p=s*d,m=o*l,v=o*d,g=a*d,A=h*c,M=h*l,b=h*d,H=n.x,y=n.y,_=n.z;return i[0]=(1-(m+g))*H,i[1]=(f+b)*H,i[2]=(p-M)*H,i[3]=0,i[4]=(f-b)*y,i[5]=(1-(u+g))*y,i[6]=(v+A)*y,i[7]=0,i[8]=(p+M)*_,i[9]=(v-A)*_,i[10]=(1-(u+m))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ui.set(i[0],i[1],i[2]).length(),o=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);let c=1/s,l=1/o,d=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=l,fn.elements[5]*=l,fn.elements[6]*=l,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=mr,h=!1){let c=this.elements,l=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,m;if(h)p=s/(o-s),m=o*s/(o-s);else if(a===mr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===pa)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=mr,h=!1){let c=this.elements,l=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,m;if(h)p=1/(o-s),m=o/(o-s);else if(a===mr)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===pa)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new G,fn=new rt,wu=new G(0,0,0),Su=new G(1,1,1),qn=new G,Yr=new G,Ot=new G,Ec=new rt,Ac=new tn,Xi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],h=i[1],c=i[5],l=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tu=0,Hc=new G,Fi=new tn,Cn=new rt,$r=new G,ur=new G,Eu=new G,Au=new tn,Cc=new G(1,0,0),Rc=new G(0,1,0),Ic=new G(0,0,1),Zc={type:"added"},Hu={type:"removed"},Oi={type:"childadded",child:null},Bo={type:"childremoved",child:null},Pt=class r extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new G,t=new Xi,n=new tn,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ve}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Rc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Hc.copy(e).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Rc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ur,$r,this.up):Cn.lookAt($r,ur,this.up),this.quaternion.setFromRotationMatrix(Cn),i&&(Cn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hu),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,Eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let d=h[c];s(e.shapes,d)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(e.materials,this.material[h]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];i.animations.push(s(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),l=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let h=[];for(let c in a){let l=a[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Pt.DEFAULT_UP=new G(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;pn=new G,Rn=new G,zo=new G,In=new G,Bi=new G,zi=new G,Pc=new G,Vo=new G,Go=new G,qo=new G,Wo=new Wi,Xo=new Wi,Yo=new Wi,Xn=class r{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){pn.subVectors(i,t),Rn.subVectors(n,t),zo.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(Rn),h=pn.dot(zo),c=Rn.dot(Rn),l=Rn.dot(zo),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*h-a*l)*u,p=(o*l-a*h)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,i,s,o,a,h){return this.getBarycoord(e,t,n,i,In)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,In.x),h.addScaledVector(o,In.y),h.addScaledVector(a,In.z),h)}static getInterpolatedAttribute(e,t,n,i,s,o){return Wo.setScalar(0),Xo.setScalar(0),Yo.setScalar(0),Wo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,n),Yo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Wo,s.x),o.addScaledVector(Xo,s.y),o.addScaledVector(Yo,s.z),o}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),Rn.subVectors(e,t),pn.cross(Rn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),pn.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Bi.subVectors(i,n),zi.subVectors(s,n),Vo.subVectors(e,n);let h=Bi.dot(Vo),c=zi.dot(Vo);if(h<=0&&c<=0)return t.copy(n);Go.subVectors(e,i);let l=Bi.dot(Go),d=zi.dot(Go);if(l>=0&&d<=l)return t.copy(i);let u=h*d-l*c;if(u<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Bi,o);qo.subVectors(e,s);let f=Bi.dot(qo),p=zi.dot(qo);if(p>=0&&f<=p)return t.copy(s);let m=f*c-h*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(zi,a);let v=l*p-f*d;if(v<=0&&d-l>=0&&f-p>=0)return Pc.subVectors(s,i),a=(d-l)/(d-l+(f-p)),t.copy(i).addScaledVector(Pc,a);let g=1/(v+m+u);return o=m*g,a=u*g,t.copy(n).addScaledVector(Bi,o).addScaledVector(zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Kr={h:0,s:0,l:0};gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qt.workingColorSpace){if(e=xu(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=$o(o,s,e+1/3),this.g=$o(o,s,e),this.b=$o(o,s,e-1/3)}return Qt.colorSpaceToWorking(this,i),this}setStyle(e,t=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Qt.workingToColorSpace(St.copy(this),e),Math.round($e(St.r*255,0,255))*65536+Math.round($e(St.g*255,0,255))*256+Math.round($e(St.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qt.workingColorSpace){Qt.workingToColorSpace(St.copy(this),t);let n=St.r,i=St.g,s=St.b,o=Math.max(n,i,s),a=Math.min(n,i,s),h,c,l=(a+o)/2;if(a===o)h=0,c=0;else{let d=o-a;switch(c=l<=.5?d/(o+a):d/(2-o-a),o){case n:h=(i-s)/d+(i<s?6:0);break;case i:h=(s-n)/d+2;break;case s:h=(n-i)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Qt.workingColorSpace){return Qt.workingToColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=en){Qt.workingToColorSpace(St.copy(this),e);let t=St.r,n=St.g,i=St.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Kr);let n=Io(Wn.h,Kr.h,t),i=Io(Wn.s,Kr.s,t),s=Io(Wn.l,Kr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new gt;gt.NAMES=Wc;Cu=0,ms=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=ta,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=ra,this.blendEquation=na,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ua,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ta&&(n.blending=this.blending),this.side!==ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==na&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ua&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gs=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mt=new G,Jr=new Ke,Ru=0,zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=Vc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=lr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fa&&(e.usage=this.usage),e}},vs=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xs=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},et=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Iu=0,jt=new rt,Ko=new Pt,Vi=new G,Bt=new Mn,fr=new Mn,Mt=new G,ut=class r extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qc(e)?xs:vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Bt.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(Bt.min,fr.min),Bt.expandByPoint(Mt),Mt.addVectors(Bt.max,fr.max),Bt.expandByPoint(Mt)):(Bt.expandByPoint(fr.min),Bt.expandByPoint(fr.max))}Bt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Mt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)Mt.fromBufferAttribute(a,c),h&&(Vi.fromBufferAttribute(e,c),Mt.add(Vi)),i=Math.max(i,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let x=0;x<n.count;x++)a[x]=new G,h[x]=new G;let c=new G,l=new G,d=new G,u=new Ke,f=new Ke,p=new Ke,m=new G,v=new G;function g(x,w,T){c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,w),d.fromBufferAttribute(n,T),u.fromBufferAttribute(s,x),f.fromBufferAttribute(s,w),p.fromBufferAttribute(s,T),l.sub(c),d.sub(c),f.sub(u),p.sub(u);let S=1/(f.x*p.y-p.x*f.y);isFinite(S)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(S),v.copy(d).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(S),a[x].add(m),a[w].add(m),a[T].add(m),h[x].add(v),h[w].add(v),h[T].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let x=0,w=A.length;x<w;++x){let T=A[x],S=T.start,C=T.count;for(let E=S,R=S+C;E<R;E+=3)g(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let M=new G,b=new G,H=new G,y=new G;function _(x){H.fromBufferAttribute(i,x),y.copy(H);let w=a[x];M.copy(w),M.sub(H.multiplyScalar(H.dot(w))).normalize(),b.crossVectors(y,w);let S=b.dot(h[x])<0?-1:1;o.setXYZW(x,M.x,M.y,M.z,S)}for(let x=0,w=A.length;x<w;++x){let T=A[x],S=T.start,C=T.count;for(let E=S,R=S+C;E<R;E+=3)_(e.getX(E+0)),_(e.getX(E+1)),_(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new G,s=new G,o=new G,a=new G,h=new G,c=new G,l=new G,d=new G;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),m=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,v),l.subVectors(o,s),d.subVectors(i,s),l.cross(d),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),a.add(l),h.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),l.subVectors(o,s),d.subVectors(i,s),l.cross(d),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,h){let c=a.array,l=a.itemSize,d=a.normalized,u=new c.constructor(h.length*l),f=0,p=0;for(let m=0,v=h.length;m<v;m++){a.isInterleavedBufferAttribute?f=h[m]*a.data.stride+a.offset:f=h[m]*l;for(let g=0;g<l;g++)u[p++]=c[f++]}return new zt(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let h=i[a],c=e(h,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let h=[],c=s[a];for(let l=0,d=c.length;l<d;l++){let u=c[l],f=e(u,n);h.push(f)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];l.push(f.toJSON(e.data))}l.length>0&&(i[h]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],d=s[c];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new rt,di=new fs,jr=new yr,kc=new G,Qr=new G,es=new G,ts=new G,Jo=new G,ns=new G,Dc=new G,is=new G,Yi=class extends Pt{constructor(e=new ut,t=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ns.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=a[h],d=s[h];l!==0&&(Jo.fromBufferAttribute(d,e),o?ns.addScaledVector(Jo,l):ns.addScaledVector(Jo.sub(t),l))}t.add(ns)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),di.copy(e.ray).recast(e.near),!(jr.containsPoint(di.origin)===!1&&(di.intersectSphere(jr,kc)===null||di.origin.distanceToSquared(kc)>(e.far-e.near)**2))&&(Lc.copy(s).invert(),di.copy(e.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=o[v.materialIndex],A=Math.max(v.start,f.start),M=Math.min(a.count,Math.min(v.start+v.count,f.start+f.count));for(let b=A,H=M;b<H;b+=3){let y=a.getX(b),_=a.getX(b+1),x=a.getX(b+2);i=rs(this,g,e,n,c,l,d,y,_,x),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let v=p,g=m;v<g;v+=3){let A=a.getX(v),M=a.getX(v+1),b=a.getX(v+2);i=rs(this,o,e,n,c,l,d,A,M,b),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=o[v.materialIndex],A=Math.max(v.start,f.start),M=Math.min(h.count,Math.min(v.start+v.count,f.start+f.count));for(let b=A,H=M;b<H;b+=3){let y=b,_=b+1,x=b+2;i=rs(this,g,e,n,c,l,d,y,_,x),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(h.count,f.start+f.count);for(let v=p,g=m;v<g;v+=3){let A=v,M=v+1,b=v+2;i=rs(this,o,e,n,c,l,d,A,M,b),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}};Pn=class r extends ut{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let h=[],c=[],l=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(d,2));function p(m,v,g,A,M,b,H,y,_,x,w){let T=b/_,S=H/x,C=b/2,E=H/2,R=y/2,D=_+1,Z=x+1,N=0,z=0,P=new G;for(let I=0;I<Z;I++){let k=I*S-E;for(let F=0;F<D;F++){let q=F*T-C;P[m]=q*A,P[v]=k*M,P[g]=R,c.push(P.x,P.y,P.z),P[m]=0,P[v]=0,P[g]=y>0?1:-1,l.push(P.x,P.y,P.z),d.push(F/_),d.push(1-I/x),N+=1}}for(let I=0;I<x;I++)for(let k=0;k<_;k++){let F=u+k+D*I,q=u+k+D*(I+1),ne=u+(k+1)+D*(I+1),L=u+(k+1)+D*I;h.push(F,q,L),h.push(q,ne,L),z+=6}a.addGroup(f,z,w),f+=z,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};lt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},br=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ln=class r extends ut{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],d=[],u=[],f=[],p=0,m=[],v=n/2,g=0;A(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function A(){let b=new G,H=new G,y=0,_=(t-e)/n;for(let x=0;x<=s;x++){let w=[],T=x/s,S=T*(t-e)+e;for(let C=0;C<=i;C++){let E=C/i,R=E*h+a,D=Math.sin(R),Z=Math.cos(R);H.x=S*D,H.y=-T*n+v,H.z=S*Z,d.push(H.x,H.y,H.z),b.set(D,_,Z).normalize(),u.push(b.x,b.y,b.z),f.push(E,1-T),w.push(p++)}m.push(w)}for(let x=0;x<i;x++)for(let w=0;w<s;w++){let T=m[w][x],S=m[w+1][x],C=m[w+1][x+1],E=m[w][x+1];(e>0||w!==0)&&(l.push(T,S,E),y+=3),(t>0||w!==s-1)&&(l.push(S,C,E),y+=3)}c.addGroup(g,y,0),g+=y}function M(b){let H=p,y=new Ke,_=new G,x=0,w=b===!0?e:t,T=b===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,v*T,0),u.push(0,T,0),f.push(.5,.5),p++;let S=p;for(let C=0;C<=i;C++){let R=C/i*h+a,D=Math.cos(R),Z=Math.sin(R);_.x=w*Z,_.y=v*T,_.z=w*D,d.push(_.x,_.y,_.z),u.push(0,T,0),y.x=D*.5+.5,y.y=Z*.5*T+.5,f.push(y.x,y.y),p++}for(let C=0;C<i;C++){let E=H+C,R=S+C;b===!0?l.push(R,R+1,E):l.push(R+1,R,E),x+=3}c.addGroup(g,x,b===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_r=class r extends Ln{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,h=s-1,c;for(;a<=h;)if(i=Math.floor(a+(h-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)h=i-1;else{h=i;break}if(i=h,n[i]===o)return i/(s-1);let l=n[i],u=n[i+1]-l,f=(o-l)/u;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),h=t||(o.isVector2?new Ke:new G);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,i=[],s=[],o=[],a=new G,h=new rt;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos($e(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(h.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos($e(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(h.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Lt{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ke){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=h-this.aX,f=c-this.aY;h=u*l-f*d+this.aX,c=u*d+f*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ms=class extends wr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};ss=new G,jo=new Aa,Qo=new Aa,ea=new Aa,mn=class extends Lt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new G){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:h===0&&a===s-1&&(a=s-2,h=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:(ss.subVectors(i[0],i[1]).add(i[0]),c=ss);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:(ss.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ss),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(l),f);m<1e-4&&(m=1),p<1e-4&&(p=m),v<1e-4&&(v=m),jo.initNonuniformCatmullRom(c.x,d.x,u.x,l.x,p,m,v),Qo.initNonuniformCatmullRom(c.y,d.y,u.y,l.y,p,m,v),ea.initNonuniformCatmullRom(c.z,d.z,u.z,l.z,p,m,v)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(c.x,d.x,u.x,l.x,this.tension),Qo.initCatmullRom(c.y,d.y,u.y,l.y,this.tension),ea.initCatmullRom(c.z,d.z,u.z,l.z,this.tension));return n.set(jo.calc(h),Qo.calc(h),ea.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new G().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ys=class extends Lt{constructor(e=new Ke,t=new Ke,n=new Ke,i=new Ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ke){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,i.x,s.x,o.x,a.x),vr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bs=class extends Lt{constructor(e=new G,t=new G,n=new G,i=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new G){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,i.x,s.x,o.x,a.x),vr(e,i.y,s.y,o.y,a.y),vr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_s=class extends Lt{constructor(e=new Ke,t=new Ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ke){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Lt{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Lt{constructor(e=new Ke,t=new Ke,n=new Ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ke){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(gr(e,i.x,s.x,o.x),gr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends Lt{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(gr(e,i.x,s.x,o.x),gr(e,i.y,s.y,o.y),gr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Lt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ke){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,h=i[o===0?o:o-1],c=i[o],l=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Nc(a,h.x,c.x,l.x,d.x),Nc(a,h.y,c.y,l.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ke().fromArray(i))}return this}},Ou=Object.freeze({__proto__:null,ArcCurve:Ms,CatmullRomCurve3:mn,CubicBezierCurve:ys,CubicBezierCurve3:bs,EllipseCurve:wr,LineCurve:_s,LineCurve3:ws,QuadraticBezierCurve:Ss,QuadraticBezierCurve3:Sr,SplineCurve:Ts}),pi=class r extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),h=Math.floor(i),c=a+1,l=h+1,d=e/a,u=t/h,f=[],p=[],m=[],v=[];for(let g=0;g<l;g++){let A=g*u-o;for(let M=0;M<c;M++){let b=M*d-s;p.push(b,-A,0),m.push(0,0,1),v.push(M/a),v.push(1-g/h)}}for(let g=0;g<h;g++)for(let A=0;A<a;A++){let M=A+c*g,b=A+c*(g+1),H=A+1+c*(g+1),y=A+1+c*g;f.push(M,b,y),f.push(b,H,y)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Vt=class r extends ut{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,l=[],d=new G,u=new G,f=[],p=[],m=[],v=[];for(let g=0;g<=n;g++){let A=[],M=g/n,b=0;g===0&&o===0?b=.5/t:g===n&&h===Math.PI&&(b=-.5/t);for(let H=0;H<=t;H++){let y=H/t;d.x=-e*Math.cos(i+y*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(i+y*s)*Math.sin(o+M*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),m.push(u.x,u.y,u.z),v.push(y+b,1-M),A.push(c++)}l.push(A)}for(let g=0;g<n;g++)for(let A=0;A<t;A++){let M=l[g][A+1],b=l[g][A],H=l[g+1][A],y=l[g+1][A+1];(g!==0||o>0)&&f.push(M,b,y),(g!==n-1||h<Math.PI)&&f.push(b,H,y)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Tr=class r extends ut{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],h=[],c=[],l=new G,d=new G,u=new G;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*s,v=f/n*Math.PI*2;d.x=(e+t*Math.cos(v))*Math.cos(m),d.y=(e+t*Math.cos(v))*Math.sin(m),d.z=t*Math.sin(v),a.push(d.x,d.y,d.z),l.x=e*Math.cos(m),l.y=e*Math.sin(m),u.subVectors(d,l).normalize(),h.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,v=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,A=(i+1)*f+p;o.push(m,v,A),o.push(v,g,A)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},nn=class r extends ut{constructor(e=new Sr(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,h=new G,c=new Ke,l=new G,d=[],u=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function m(){for(let M=0;M<t;M++)v(M);v(s===!1?t:0),A(),g()}function v(M){l=e.getPointAt(M/t,l);let b=o.normals[M],H=o.binormals[M];for(let y=0;y<=i;y++){let _=y/i*Math.PI*2,x=Math.sin(_),w=-Math.cos(_);h.x=w*b.x+x*H.x,h.y=w*b.y+x*H.y,h.z=w*b.z+x*H.z,h.normalize(),u.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let b=1;b<=i;b++){let H=(i+1)*(M-1)+(b-1),y=(i+1)*M+(b-1),_=(i+1)*M+b,x=(i+1)*(M-1)+b;p.push(H,y,x),p.push(y,_,x)}}function A(){for(let M=0;M<=t;M++)for(let b=0;b<=i;b++)c.x=M/t,c.y=b/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ou[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};mi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Es=class extends mi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:aa,endingEnd:aa}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],h=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ca:s=e,a=2*t-n;break;case la:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case ca:o=e,h=2*n-t;break;case la:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),m=p*p,v=m*p,g=-u*v+2*u*m-u*p,A=(1+u)*v+(-1.5-2*u)*m+(-.5+u)*p+1,M=(-1-f)*v+(1.5+f)*m+.5*p,b=f*v-f*m;for(let H=0;H!==a;++H)s[H]=g*o[l+H]+A*o[c+H]+M*o[h+H]+b*o[d+H];return s}},As=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=(n-t)/(i-t),d=1-l;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[h+u]*l;return s}},Hs=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=os(t,this.TimeBufferType),this.values=os(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:os(e.times,Array),values:os(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new As(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Es(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case hs:t=this.InterpolantFactoryMethodLinear;break;case as:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return hs;case this.InterpolantFactoryMethodSmooth:return as}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(i!==void 0&&Bu(i))for(let a=0,h=i.length;a!==h;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===as,s=e.length-1,o=1;for(let a=1;a<s;++a){let h=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(i)h=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[u+p]||m!==t[f+p]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Gt.prototype.ValueTypeName="";Gt.prototype.TimeBufferType=Float32Array;Gt.prototype.ValueBufferType=Float32Array;Gt.prototype.DefaultInterpolation=hs;Yn=class extends Gt{constructor(e,t,n){super(e,t,n)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Mr;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;Cs=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}};Cs.prototype.ValueTypeName="color";Rs=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="number";Is=class extends mi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)tn.slerpFlat(s,0,o,c-a,o,c,h);return s}},Er=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Is(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;$n=class extends Gt{constructor(e,t,n){super(e,t,n)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Mr;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;Zs=class extends Gt{constructor(e,t,n,i){super(e,t,n,i)}};Zs.prototype.ValueTypeName="vector";Ps=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,d){return c.push(l,d),this},this.removeHandler=function(l){let d=c.indexOf(l);return d!==-1&&c.splice(d,2),this},this.getHandler=function(l){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yc=new Ps,Ls=class{constructor(e){this.manager=e!==void 0?e:Yc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";Ha="\\[\\]\\.:\\/",zu=new RegExp("["+Ha+"]","g"),Ca="[^"+Ha+"]",Vu="[^"+Ha.replace("\\.","")+"]",Gu=/((?:WC+[\/:])*)/.source.replace("WC",Ca),qu=/(WCOD+)?/.source.replace("WCOD",Vu),Wu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ca),Xu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ca),Yu=new RegExp("^"+Gu+qu+Wu+Xu+"$"),$u=["material","materials","bones","map"],va=class{constructor(e,t,n){let i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zu,"")}static parseTrackName(e){let t=Yu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);$u.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=va;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];l2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var nf,rf,sf,of,af,cf,lf,hf,df,uf,ff,pf,mf,gf,vf,xf,Mf,yf,bf,_f,wf,Sf,Tf,Ef,Af,Hf,Cf,Rf,If,Zf,Pf,Lf,kf,Df,Nf,Uf,Ff,Of,Bf,zf,Vf,Gf,qf,Wf,Xf,Yf,$f,Kf,Jf,jf,Qf,ep,tp,np,ip,rp,sp,op,ap,cp,lp,hp,dp,up,fp,pp,mp,gp,vp,xp,Mp,yp,bp,_p,wp,Sp,Tp,Ep,Ap,Hp,Cp,Rp,Ip,Zp,Pp,Lp,kp,Dp,Np,Up,Fp,Op,Bp,zp,Vp,Gp,qp,Wp,Xp,Yp,$p,Kp,Jp,jp,Qp,e1,t1,n1,i1,r1,s1,o1,a1,c1,l1,h1,d1,u1,f1,p1,m1,g1,v1,x1,M1,y1,b1,_1,w1,S1,T1,E1,A1,H1,C1,R1,I1,Z1,P1,L1,k1,Je,Ce,$c,gi,$i,jy,Qy,e3,t3,n3,qt=dn(()=>{Ra();Ra();nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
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
#endif`,sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ef=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,tp=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,Ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,d1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`uniform float scale;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,v1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,y1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,w1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,T1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,A1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,C1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,I1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:nf,alphahash_pars_fragment:rf,alphamap_fragment:sf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:cf,aomap_fragment:lf,aomap_pars_fragment:hf,batching_pars_vertex:df,batching_vertex:uf,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:vf,clipping_planes_fragment:xf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:bf,color_fragment:_f,color_pars_fragment:wf,color_pars_vertex:Sf,color_vertex:Tf,common:Ef,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Cf,displacementmap_vertex:Rf,emissivemap_fragment:If,emissivemap_pars_fragment:Zf,colorspace_fragment:Pf,colorspace_pars_fragment:Lf,envmap_fragment:kf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:$f,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:qf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:Yf,lights_toon_fragment:Kf,lights_toon_pars_fragment:Jf,lights_phong_fragment:jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:ep,lights_physical_pars_fragment:tp,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:rp,logdepthbuf_fragment:sp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:cp,map_fragment:lp,map_pars_fragment:hp,map_particle_fragment:dp,map_particle_pars_fragment:up,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:vp,morphtarget_pars_vertex:xp,morphtarget_vertex:Mp,normal_fragment_begin:yp,normal_fragment_maps:bp,normal_pars_fragment:_p,normal_pars_vertex:wp,normal_vertex:Sp,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ep,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Cp,opaque_fragment:Rp,packing:Ip,premultiplied_alpha_fragment:Zp,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:kp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:Vp,skinning_vertex:Gp,skinnormal_vertex:qp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:Yp,tonemapping_pars_fragment:$p,transmission_fragment:Kp,transmission_pars_fragment:Jp,uv_pars_fragment:jp,uv_pars_vertex:Qp,uv_vertex:e1,worldpos_vertex:t1,background_vert:n1,background_frag:i1,backgroundCube_vert:r1,backgroundCube_frag:s1,cube_vert:o1,cube_frag:a1,depth_vert:c1,depth_frag:l1,distanceRGBA_vert:h1,distanceRGBA_frag:d1,equirect_vert:u1,equirect_frag:f1,linedashed_vert:p1,linedashed_frag:m1,meshbasic_vert:g1,meshbasic_frag:v1,meshlambert_vert:x1,meshlambert_frag:M1,meshmatcap_vert:y1,meshmatcap_frag:b1,meshnormal_vert:_1,meshnormal_frag:w1,meshphong_vert:S1,meshphong_frag:T1,meshphysical_vert:E1,meshphysical_frag:A1,meshtoon_vert:H1,meshtoon_frag:C1,points_vert:R1,points_frag:I1,shadow_vert:Z1,shadow_frag:P1,sprite_vert:L1,sprite_frag:k1},Ce={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},$c={basic:{uniforms:Ht([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Ht([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Ht([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Ht([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Ht([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Ht([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Ht([Ce.points,Ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Ht([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Ht([Ce.common,Ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Ht([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Ht([Ce.sprite,Ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Ht([Ce.common,Ce.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Ht([Ce.lights,Ce.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};$c.physical={uniforms:Ht([$c.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};gi=(1+Math.sqrt(5))/2,$i=1/gi,jy=[new G(-gi,$i,0),new G(gi,$i,0),new G(-$i,0,gi),new G($i,0,gi),new G(0,gi,-$i),new G(0,gi,$i),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Qy=new Float32Array(16),e3=new Float32Array(9),t3=new Float32Array(4),n3={[xa]:Ma,[ya]:wa,[ba]:Sa,[xr]:_a,[Ma]:xa,[wa]:ya,[Sa]:ba,[_a]:xr}});function Ji({actors:r,group:e,obj:t,shape:n,shadow:i,view:s,rot:o,box:a}){let h={};function c(O,K,pe=0,xe=0,Ze=0){let Se=new br;return Se.name=K,Se.position.set(pe,xe,Ze),O.add(Se),h[K]=Se,Se}let l=c(r,"root"),d=c(l,"body"),u=c(d,"hips"),f=.00206;u.scale.setScalar(f);let p=c(u,"head",0,684,0),m=e(p,0,-684,0),v=c(u,"grip",0,289,335),g=e(v),A=e(u),M=[],b=[],H=[],y=[],_=new G,x=0;function w(O,K,pe,xe=.26,Ze=4){return t(O,n("courier"+x++,()=>K),pe,0,0,0,xe,Ze)}function T(O,K,pe,xe,Ze=.7,Se=()=>0,Le=.26,Me=4){let ue=K.map(()=>new G),Ee=K.map(ge=>new G(...ge)),be=pe.map(([ge,me,$])=>{let he=Ee[me].clone().sub(Ee[ge]).cross(Ee[$].clone().sub(Ee[ge])).normalize();if(he.lengthSq())for(let we of[ge,me,$])ue[we].add(he);return he});ue.forEach(ge=>ge.normalize());let ye=new Map;pe.forEach(([ge,me,$,he],we)=>{if(!be[we].lengthSq())return;let He=he??xe;ye.has(He)||ye.set(He,{pos:[],n:[],shade:[]});let{pos:Re,n:Ne,shade:fe}=ye.get(He);if((O===m||O===u)&&[ge,me,$].some(ve=>Ee[ve].z>112)){let U=function(ae,j,Ae,ke){if(!ke){for(let[We,B]of[ae,j,Ae])Re.push(We.x,We.y,We.z),Ne.push(B.x,B.y,B.z),fe.push(st(Se(We.x,We.y,We.z)));return}let Be=(We,B)=>[We[0].clone().lerp(B[0],.5),We[1].clone().lerp(B[1],.5)],Te=Be(ae,j),De=Be(j,Ae),Ue=Be(Ae,ae);U(ae,Te,Ue,ke-1),U(j,De,Te,ke-1),U(Ae,Ue,De,ke-1),U(Te,De,Ue,ke-1)},ve=[ge,me,$].map(ae=>[Ee[ae],ue[ae].clone().lerp(be[we],Ze).normalize()]);U(...ve,3);return}for(let ve of[ge,me,$]){let U=ue[ve].clone().lerp(be[we],Ze).normalize();Re.push(...K[ve]),Ne.push(...U.toArray()),fe.push(st(Se(...K[ve])))}});for(let[ge,{pos:me,n:$,shade:he}]of ye){let we=new ut;we.setAttribute("position",new et(me,3)),we.setAttribute("normal",new et($,3)),we.ao=he,w(O,we,ge,ge===Jn?.95:Le,ge===Jn?5:Me)}}function S(O,K,pe,xe,Ze,Se,Le,Me){let ue=K.flat(),Ee=[],be=K[0].length;for(let ye=0;ye<K.length-1;ye++)for(let ge=0;ge<be;ge++){let me=ye*be+ge,$=ye*be+(ge+1)%be,he=$+be,we=me+be,He=Le?.(ge,ye);(ge+ye)%2?Ee.push([me,$,he,He],[he,we,me,He]):Ee.push([me,$,we,He],[$,he,we,He])}T(O,ue,Ee,pe,xe,Ze,Se,Me)}function C(O,K,pe,xe=16,Ze=1,Se=.72,Le,Me=.25){let ue=K.map(([Ee,be,ye,ge=0,me=0,$=0])=>Array.from({length:xe},(he,we)=>{let He=(we+$)*2*ft/xe;return[ge+be*cl(Fe(He),Ze),Ee,me+ye*cl(ht(He),Ze)]}));S(O,ue,pe,Se,Le,Me)}function E(O,K,pe,xe,Ze,Se,Le,Me,ue=12,Ee=8,be=.68,ye,ge=.22,me=4){let $=Array.from({length:Ee+1},(he,we)=>{let He=ft*(we/Ee-.5);return Array.from({length:ue},(Re,Ne)=>{let fe=(Ne+we%2*.24)*2*ft/ue;return[K+Ze*ht(He)*Fe(fe),pe+Se*Fe(He),xe+Le*ht(He)*ht(fe)]})});S(O,$,Me,be,ye,ge,void 0,me)}function R(O,K,pe,xe,Ze,Se,Le,Me,ue,Ee){let be=new nn(new mn(K.map(ge=>new G(...ge))),Ze,pe,Se,!1),ye=Array.from({length:Ze+1},(ge,me)=>Array.from({length:Se},($,he)=>{let we=(me*(Se+1)+he)*3;return Array.from(be.attributes.position.array.slice(we,we+3))}));S(O,ye,xe,Le,Me,ue,void 0,Ee)}let D=i(l,.17,-.05,1.58,.72,.22,.002),Z=i(l,0,0,1.01,.41,.36,.004);for(let O of[D,Z])O.form.col=5457273;C(m,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],al,16,.94,.77,(O,K,pe)=>.68*st((495-K)/108)+st(pe/120)*(.31*Hr(jn(O)-198,K-664,99,98)+.09*Hr(jn(O)-196,K-655,117,122)+.18*Hr(O,K-524,96,24))+.17*Hr(jn(O)-166,K-925,120,54),.37);for(let O of[-1,1]){let K=c(p,O<0?"earL":"earR",O*175,211,0),pe=e(K,-O*175,-895,0);b.push(K);let xe=[],Ze=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let Me=0;Me<11;Me++){let Ee=function(be,ye){let ge=jn(be),me=Math.max(0,1-(ge/.46)**2),$=1-ge**1.54,[he,we,He,Re]=[[776,169,177,121],[936,172,166,130],[998+$*61,166,159,124],[1030+$*99,159,153,117],[1041+(ge<.5?117+26*me:72*$),154,146,112],[1054+$*154,151,144,106],[1176+$*97,142,117,84],[1276+$*39,135,86,62],[1347+$*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][Me],Ne=[1,1,.92,.72,.405,1,1,1,1,1,1][Me],fe=be*(ge<.51?Ne:1);return[O*(we+He*fe),he,18+(ye?-1:1)*Re*ll(Math.max(0,1-fe*fe),.41)+(ye?0:9*me*(Me<5))]},ue=[];for(let be of Ze)ue.push(Ee(be,!1));for(let be of Ze.slice(1,-1).reverse())ue.push(Ee(be,!0));xe.push(ue)}S(pe,xe,al,.77,(Me,ue,Ee)=>.35*st((92-jn(Me))/90)*st((1200-ue)/180)+.09*st((960-ue)/60),.21,(Me,ue)=>ue>=5?Y1:ue<4&&Me>=3&&Me<7?ks:16755400);let Se=e(m,O*193,674,339);Se.rotation.y=O*.305,H.push(Se);let Le=[];for(let Me=0;Me<=22;Me++){let ue=ft*(Me/22-.5),Ee=(O<0?-.29:-.54)*ht(ue),be=[];for(let ye=0;ye<32;ye++){let ge=ye<7?-ft/2+(Ee+ft/2)*ye/7:ye<18?Ee+(ft/2-Ee)*(ye-7)/11:ft/2+ft*(ye-18)/14;be.push([94*ht(ue)*Fe(ge),96*Fe(ue),54*ht(ue)*ht(ge)])}Le.push(be)}S(Se,Le,ks,.035,(Me,ue,Ee)=>.28*st(1-Ee/28),.31,Me=>Me<7||Me>24?ks:Jn)}let N=e(m,0,535,352);R(N,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,Jn,32,10,.08,()=>0,.53,5);for(let O of[-1,1])E(N,O*83,18,-7,13.5,13.5,13.5,Jn,12,9,.04,()=>0,.53,5);C(u,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(O,K,pe)=>.7*st((K-237)/180)+.33*Hr(O,K-259,193,116)*st(pe/80)+.16*st((115-K)/48));for(let O of[-1,1]){let K=c(u,O<0?"footL":"footR",O*108,0,0);y.push(K),C(K,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(Me,ue,Ee)=>st(ue/117)*.65+.31*st(1-ue/23)),i(l,O*108*f,.08,.239,.276,.69,.006).form.col=6698325;let pe=c(u,O<0?"shoulderL":"shoulderR",175*O,333,38);M.push(pe);let xe=c(pe,O<0?"pawL":"pawR",57*O,-157,30);C(pe,[[-204,0,0,57*O,31],[-167,59,61,63*O,32],[-123,66,65,53*O,27],[-65,59,57,35*O,14],[-5,47,54,4*O,0],[26,0,0,0,-5]],16751552,11,.94,.71,(Me,ue,Ee)=>.42*st((ue+75)/93)),E(xe,5*O,-15,7,60,56,61,16751552,11,7,.68);let Ze=e(A),Se=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],Le=Se.map(([Me,ue,Ee,be],ye)=>{let[ge,,me]=Se[Math.max(0,ye-1)],[$,,he]=Se[Math.min(ye+1,Se.length-1)],we=Math.atan2($-ge,he-me);return Array.from({length:10},(He,Re)=>{let Ne=Re*ft/5;return[O*(Me+be*ht(Ne)*ht(we)),ue+be*Fe(Ne),Ee-be*ht(Ne)*Fe(we)]})});S(Ze,Le,16751037,.74,(Me,ue,Ee)=>.38*st((210-Ee)/130)+.06*st((247-ue)/57))}let P=16774388,I=16775927,k=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],F=[...k,...k.map(([O,K])=>[O,K,-14])],q=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let O=0;O<4;O++){let K=(O+1)%4;q.push([K,O,O+4],[K,O+4,K+4])}T(g,F,q,P,1,(O,K)=>.054+.09*st(-K/120),.12);for(let O=0;O<6;O++){let K=82+O*2.35;T(g,[[-141,K,1+O],[0,K-114,1+O],[141,K,1+O],[141,K+3,1+O],[-141,K+3,1+O]],[[0,1,2],[0,2,3],[0,3,4]],P,1,()=>.078+O*.048,.05)}T(g,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],I,1,()=>0,.29);let ne=c(u,"tail",0,122,-139),X=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([O,K,pe,xe,Ze,Se])=>Array.from({length:12},(Le,Me)=>{let ue=Me*ft/6;return[O+xe*ht(ue),K+Ze*ht(ue),pe+Se*Fe(ue)]}));S(ne,X,16354229,.69,(O,K)=>.38*st((276-O)/160)+.08*st((K-460)/70)*st((620-K)/90),.26,Q);function Q(O,K){return K>=10?ks:16354229}let Y=c(v,"book");for(let O of[-1,1]){let K=e(Y,O*71,0,0);if(K.rotation.y=-O*.29,a(K,0,0,0,145,183,28,16774631,7),a(K,0,0,16,151,194,10,8485853,4),a(K,0,0,22,125,165,3,12171007,4),O===1){a(K,0,16,25,69,43,3,16775151);for(let pe of[-1,1])a(K,pe*17,25,28,41,6,4,15169966).rotation.z=pe*.55}}a(Y,0,0,3,19,193,39,6773416,7);let ee=[[],[]];for(let O=0;O<2;O++)for(let K of[-1,1]){let pe=e(m,K*193,670,357);pe.rotation.y=K*.38;let xe=O?29:-14;R(pe,[[-78,0,0],[-48,xe*.74,8],[0,xe,12],[48,xe*.74,8],[78,0,0]],13,Jn,12,8,.1,()=>0,.4,5);for(let Ze of[-78,78])E(pe,Ze,0,0,13,13,13,Jn,9,6,.2,()=>0,.4,5);ee[O].push(pe)}let J=c(m,"jaw",0,524,364);E(J,0,0,0,43,43,16,Jn,16,10,.15,()=>0,.36,5);let oe=e(J);E(oe,0,-20,14,25,12,5,16744611,14,8,.21);let le=c(v,"cup"),V=[];C(le,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),E(le,0,62,0,109,4,98,11359035),R(le,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let O of[-1,1])E(le,15*O,0,113,13,35,6,16776410);for(let O=0;O<3;O++){let K=e(le);E(K,0,0,0,13,16,13,16774893,7,6),V.push(K)}let W=new Map([["letter",g],["book",Y],["cup",le]]),ie=e(l);for(let O of[-1,1]){let K=e(ie);K.rotation.z=O*ft/4,E(K,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}E(ie,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let ce=Array.from({length:5},()=>{let O=e(ie);return E(O,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),O}),de=e(l);for(let O of[-1,1]){let K=e(de);K.rotation.z=-O*.73,E(K,O*.037,0,0,.083,.145,.066,16733845)}let Pe=e(Y);a(Pe,70,0,-17,139,177,4,16773055,1);function te(O,K){if(W.has(O))throw Error("Duplicate prop");v.add(K),W.set(O,K)}function se(O,K,pe,xe,Ze,Se,Le={}){let Me=Le.ride,ue=xe||Me?{face:Le.face||"neutral",prop:Le.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:Me?"ride":"pose",grip:Le.prop&&Le.prop!=="none"?1:0,release:0,offer:0}:Le.life,{nap:Ee=0,stretch:be=0,eager:ye=0,play:ge=0,swat:me=0,hop:$=0,rest:he=0,groom:we=0,sip:He=0,tea:Re=0,friend:Ne=0,extra:fe=0,check:ve=0}=ue,U=ue.pet||0,ae=Fe(2.17*O+.21*Fe(O*.71)),j=Math.pow(Math.max(0,ht(O*2.5+.47*Fe(O*2.2))),19),Ae=we*(.56+.42*Fe(7.31*he)),ke=Ee*(.72+.27*Fe(he*1.72)),Be=$+.06*fe*(1+Fe(O*13)),Te=ge*(1-ue.focus);ie.visible=Te>.01,ie.position.set(1.42*ue.track||0,1.06+.57*ht(he*2.34)+me*.44,1.07),ie.scale.setScalar(.03+Te*(.96+.16*Fe(O*9))),ie.rotation.z=.36*Fe(O*3),ce.forEach((ze,tt)=>{let It=(tt*.2+O*1.32)%1;ze.position.set(.31*Fe(7*tt)*It,-.42*It,.31*ht(7*tt)*It),ze.scale.setScalar(Fe(It*ft))}),de.visible=!xe&&Se<1.54&&Se>.01,de.position.set(-.93+.13*Fe(Se*4),1.85+Se*.66+.15*U*Fe(4*O),.69),de.scale.setScalar(Math.max(.001,Fe(ft*st(Se/1.54)))*(1+fe*.45)),V.forEach((ze,tt)=>{let It=(tt/3+O*.71)%1;ze.position.set(53*Fe(tt*4+It*1.4),84+It*143,84+It*31),ze.scale.setScalar(.01+Fe(It*ft))}),Pe.rotation.y=-ft*Ki((he-2.23)/.91),Pe.visible=ue.read>.5&&he>2.23&&he<3.14;let{action:De,read:Ue,offer:We,release:B,speed:re,stride:_e,headTurn:Oe}=ue,Ie=Fe(ft*st(Se/1.18))**2,Ge=Fe(ft*st(Se/.54)),Ye=xe?O*.8:O*1.8,Qe=Fe(Ye*1.53),je=xe?.3:1,ot=U||Se<1.1?"happy":ue.face,pt=ot==="curious",_t=ot==="sleepy",Tn=ot==="talk",hn=ot==="surprise",Jt=ot==="happy",ar=!(xe&&Le.fixed)&&(xe?jn(Fe((O+1.3)*.933))<.067:ue.blink),Zi=Jt||_t||ar,vn=Fe(_e)*re*(1-ue.focus);l.position.set(ue.x,0,ue.z),l.rotation.y=ue.yaw,d.position.set(.041*vn+.034*ye*Fe(he*7),.14*Ge+.045*jn(vn)+Be,0),u.scale.y=f*(1+(xe?0:.008*ae)+.072*be-.055*Ee-.06*$),u.position.y=-.025*Ee,d.rotation.z=-.049*vn;for(let ze=0;ze<2;ze++){let tt=2*ze-1;y[ze].position.z=Me?142:vn*tt*97+Ee*108,y[ze].position.y=Me?43:Ee*24+(1-ue.focus)*re*Math.max(0,tt*ht(_e))*78,y[ze].rotation.x=Me?-.62:.31*tt*vn-Ee*.59,M[ze].scale.y=1+.34*be+.22*me,M[ze].position.z=38+74*be+55*me,M[ze].rotation.x=Me?-1.44:.54*tt*vn+.07*Fe(Ye+ze)-.13-1.13*be-.89*me-.75*ve*(.75+.25*Fe(he*9+ze*ft))-(ze?1.51*we:0)-.45*Ee,M[ze].rotation.z=tt*(.05+.046*Fe(Ye+ze)+1.05*be+.42*ye+(ze?1.03*me+1.17*Ne+.62*we+.66*Ae+1.75*Ie+.65*Number(Tn):.25*Ie)),H[ze].visible=!Zi,H[ze].scale.set(hn?1.04:1,hn?1.14:pt&&ze===0?.9:1,1),ee[0][ze].visible=Zi&&!Jt,ee[1][ze].visible=Jt,b[ze].rotation.z=tt*(.03*Fe(Ye*1.13+ze)*je+.12*Ie-.06*Number(hn)+.12*Number(_t)+.21*j*(ze?.4:1)+.13*Ee+.15*be+.16*U-.086*me)}p.position.y=684+5*Qe*je-46*ke+15*be+3*ae*je,p.rotation.set((xe?0:Me?-.12:-.303)+je*.029*Fe(Ye)+.19*Ue-.2*(ue.stars||0)+.26*ke-.19*be-.092*He-.17*Te*ht(he*2.34)+.18*Te+.12*Ae+.047*Ne*Fe(he*9)+.1*Number(_t)+.031*Number(Tn)*Fe(7*Ye)-.1*Ie,Oe+je*(.11-.08*Ee)*Fe(Ye*.71)+.065*Ue*Fe(Ye*1.75)+.18*we,je*.042*Fe(Ye*.9)+.17*Ie+.15*Number(pt)-.105*Number(_t)-.19*ke-.1*me-.14*Ae+.19*U*Fe(4*O)),ne.visible=!Me,ne.rotation.x=je*(.117-.085*Ee)*Fe(Ye*1.3-.4)-.092*vn+.16*Ee,ne.rotation.z=je*.047*Fe(Ye)+.16*Ie+.086*vn-.31*Ee+.08*be+.14*ye*Fe(he*6.3)+.14*me,ne.rotation.y=.13*je*Fe(Ye*.72)+.14*j+.19*Te*Fe(he*4)-.32*Ee,N.visible=!hn&&be<.65,N.scale.set(Jt?1.1:1,Tn?.79:1,1),J.visible=hn||Tn||be>.65,J.position.y=hn||be>.65?534:504,J.scale.set(hn?.77:1,hn?.94:be>.65?be:.37+.33*(1+Fe(O*16+Fe(O*5))),1),oe.visible=Tn;let Ft=ue.grip>.12&&!Me;for(let ze of M)ze.visible=!Ft;A.visible=Ft,v.visible=Ft;for(let[ze,tt]of W)tt.visible=ze===ue.prop;let Pi=4*Qe*je+22*Ie+28*We+22*Ue+96*He;if(A.position.y=Pi,v.position.set(0,289+Pi+B*112+156*Fe(B*ft),335+B*176+20*Ue+103*He),v.rotation.x=-.24*Fe(B*ft)-.17*Ue-.29*He,v.scale.setScalar(Math.max(.001,ue.grip*(1-.48*B)*(1-Ki((B-.88)/.12)))),Z.scale.x=1.02-Ge*.26-$*.6+.13*Ee,l.children.forEach(ze=>{ze.form?.mode===3&&(ze.visible=!Me)}),ue.peek!=null){let ze=ue.peek,tt=Ki((ze-.12)/1.12)*(1-Ki((ze-3.01)/1.14)),It=Co=>Math.exp(-Math.pow((ze-Co)/.108,2)),At=It(1.72)+It(2.2),at=4.1,xn=-.82,Br=at*ht(.441)-xn*Fe(.441);if(l.position.lerp(new G(-Br*Fe(pe),xn*ht(.441)+at*Fe(.441)-1.45,Br*ht(pe)),tt),l.rotation.y+=Math.atan2(Fe(-pe-l.rotation.y),ht(-pe-l.rotation.y))*tt,l.scale.setScalar(1+tt*1.16),d.rotation.x=-.25*tt,d.position.y+=tt*(.04*At-.24+.028*Fe(5*ze)),p.rotation.y*=1-tt,p.rotation.z+=tt*(.1+.065*Fe(4*ze)),p.rotation.x+=.09*tt,Z.visible=tt<.06,tt>.28){A.visible=v.visible=!1;for(let Co of M)Co.visible=!0}let Bn=M[1],zr=Ki((ze-.88)/.54)*(1-Ki((ze-2.42)/.52));Bn.rotation.x+=(-2.52+.92*At-Bn.rotation.x)*zr,Bn.rotation.z+=(.88+.12*At-Bn.rotation.z)*zr,Bn.position.z+=zr*(30+25*At),Bn.scale.y+=.28*zr+.16*At}else l.scale.setScalar(1),d.rotation.x=0;return ue}return{scene:l,unit:f,tick:se,joints:h,attach:te,anchor(O){return _.set(0,312,0).applyMatrix4(p.matrixWorld).applyMatrix4(s),{front:o.elements[2]*l.position.x+o.elements[10]*l.position.z>.22,x:.5+_.x/O,y:.5-_.y/O*852/736,r:1.03/O,h:1.31/O}}}}var ft,Fe,ht,jn,ll,al,Y1,ks,Jn,cl,st,Hr,Ki,Ds=dn(()=>{qt();ft=Math.PI,{sin:Fe,cos:ht,abs:jn,pow:ll}=Math,al=16755142,Y1=16741538,ks=16770444,Jn=1060458,cl=(r,e)=>Math.sign(r)*ll(jn(r),e),st=r=>Math.max(0,Math.min(r,1)),Hr=(r,e,t,n=t)=>Math.exp(-((r/t)**2+(e/n)**2)),Ki=r=>(r=st(r),r*r*(3-2*r))});function rn(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),h=Math.PI/4;Cr.copy(e),Cr[n]=0,Cr.normalize();let c=.5*o/(o+a),l=1-Cr.angleTo(r)/h;return Math.sign(Cr[t])===1?l*c:a/(o+a)+c+c*(1-l)}var Cr,Qn,Ns=dn(()=>{qt();Cr=new G;Qn=class r extends Pn{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,m=new G,v=.5/o;for(let g=0,A=0;g<d.length;g+=3,A+=2)switch(h.fromArray(d,g),c.copy(h),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),d[g+0]=l.x*Math.sign(h.x)+c.x*s,d[g+1]=l.y*Math.sign(h.y)+c.y*s,d[g+2]=l.z*Math.sign(h.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[A+0]=rn(m,c,"z","y",s,n),f[A+1]=1-rn(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[A+0]=1-rn(m,c,"z","y",s,n),f[A+1]=1-rn(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[A+0]=1-rn(m,c,"x","z",s,e),f[A+1]=rn(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[A+0]=1-rn(m,c,"x","z",s,e),f[A+1]=1-rn(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[A+0]=1-rn(m,c,"x","y",s,e),f[A+1]=1-rn(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[A+0]=rn(m,c,"x","y",s,e),f[A+1]=1-rn(m,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}}});function Fl(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,h=new ut,c=0;for(let l=0;l<r.length;++l){let d=r[l],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,f,l),c+=f}}if(t){let l=0,d=[];for(let u=0;u<r.length;++u){let f=r[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+l);l+=r[u].attributes.position.count}h.setIndex(d)}for(let l in s){let d=Ul(s[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,d)}for(let l in o){let d=o[l][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let u=0;u<d;++u){let f=[];for(let m=0;m<o[l].length;++m)f.push(o[l][m][u]);let p=Ul(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(p)}}return h}function Ul(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let l=r[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let o=new e(s),a=new zt(o,t,n),h=0;for(let c=0;c<r.length;++c){let l=r[c];if(l.isInterleavedBufferAttribute){let d=h/t;for(let u=0,f=l.count;u<f;u++)for(let p=0;p<t;p++){let m=l.getComponent(u,p);a.setComponent(u+d,p,m)}}else o.set(l.array,h);h+=l.count*t}return i!==void 0&&(a.gpuType=i),a}var Ol=dn(()=>{qt()});function zl(r,e){if(r===1)return Fa;let t=(r-1)/2,n=e===1?[[.095,-.57,0],[0,0,0],[0,0,0]]:[[.121,-.806,.586],[-.069,-.567,0],[.231,-.644,-.616]];return Fa.map((i,s)=>i.map((o,a)=>o+(n[s][a]-o)*t))}function Vl(r){let n=(f,p)=>{let m=p<=1?p:2-p;return[f*m,(.064+(p<=1?.066:-.066))*Nt(Ua*m),.009*Nt(p*Ua)]},i=f=>{let p=[],m=0,v;for(let g=0;g<=160;g++){let A=n(f,g/80);v&&(m+=Math.hypot(...A.map((M,b)=>M-v[b]))),p.push({p:A,length:m}),v=A}return{list:p,length:m}},s=.4,o=.9;for(let f=0;f<22;f++){let p=(s+o)/2;i(p).length<_0*r?s=p:o=p}let a=(s+o)/2,{length:h,list:c}=i(a),l=Math.round(h/.055),d=1,u=Array.from({length:l},(f,p)=>{let m=(p+.5)*h/l;for(;c[d].length<m;)d++;let v=c[d-1],g=c[d],A=(m-v.length)/(g.length-v.length);return v.p.map((M,b)=>M+(g.p[b]-M)*A)});return{d:a,length:h,beads:u,base:r===1.25?.865:.762}}function Xs(r,e,t,n,i,s){r.v+=sn*(n-e*Nt(r.q)-t*r.v),r.q+=sn*r.v,(r.q<i||r.q>s)&&(r.q=bi(r.q,i,s),r.v*=-.18)}var Nt,Ct,Bl,Ys,yi,Ua,bi,sn,bn,b0,Fa,ql,_0,Dr,w0,Gl,S0,$s,Oa=dn(()=>{({sin:Nt,cos:Ct,atan2:Bl,max:Ys,min:yi,PI:Ua}=Math),bi=(r,e,t)=>Ys(e,yi(t,r)),sn=1/120,bn=13*Ua/180,b0=Array.from({length:3},()=>[.188,.28,.184]),Fa=[[.044,-.389,.193],[-.132,-.223,0],[.056,-.244,-.223]];ql=[-.055,.052,-.093],_0=1.1107026633;Dr={1.25:Vl(1.25),1.5:Vl(1.5)},w0=()=>({q:0,v:0}),Gl=[1.12,.94,.69];S0=[[1,.004,.084,1],[.84,-.01,.073,1.08],[1.35,.017,.1,.94]],$s=class{constructor(){this.mode="natural",this.loads=[],this.axes=Array.from({length:5},w0),this.rest()}rest(){for(let e of this.axes)e.q=e.v=0;this.lag=this.t=this.speed=this.lift=this.dx=this.dy=0,this.moving=!1}configure(e,t,n){if(this.mounts===e&&this.finish===n&&this.preset===this.mode)return;this.mounts=e,this.finish=n,this.preset=this.mode;let i=this.mode==="light";this.loads=e.map(({body:s,hinge:o,slot:a},h)=>{let[c,l,d,u]=S0[(n+h)%3],f=s.position.clone();f.x+=.019*t,f.y-=(.007+l)*t;let p=f.length(),m=p+(d*t)**2/p;f.applyQuaternion(o.quaternion).add(o.position);let v=f.z/m,g=o.position.y;return{gravity:(i?40:30)/m+16/(c*m),damping:(i?5.6:3.55)*u/Math.sqrt(c),tangent:.076+.405*v,lift:.14+a*.08,arm:(.33-g)*.58,depth:.18*v,gain:i?.6:1,limit:i?.195:.28}})}push(e,t=0){this.dx+=bi(e,-.68,.68),this.dy+=bi(t,-.28,.28),this.moving=!0,this.t=0}advance(e,t,n,i=1){if(!this.moving)return;this.lag+=bi(e,0,.1);let s=Math.floor(this.lag/sn+1e-8);if(!s)return;let o=bi(this.dx/(s*sn),-9,9),a=bi(this.dy/(s*sn),-4,4);this.dx=this.dy=0;let h=zl(i,t),c=1+.18*(i-1),{d:l}=Dr[n],d=Gl.slice(0,t).reduce((m,v)=>m+v,0),[u,f,...p]=this.axes;for(let m=0;m<s;m++){let v=(o-this.speed)*21,g=(a-this.lift)*23;this.speed+=v*sn,this.lift+=g*sn;let A=52/l/c,M=-.2*v+.42*g+.105*this.speed**2,b=u.v,H=f.v;Xs(u,A,5.5-.35*d,M/c,-.1,.175),Xs(f,44/l/c,5.1,-.31*v/c,-.33,.33);for(let y=0;y<t;y++){let _=this.loads[y];if(_&&this.mode!=="classic"){let w=-_.tangent*v+_.lift*g-_.arm*(u.v-b)/sn-_.depth*(f.v-H)/sn;Xs(p[y],_.gravity,_.damping,_.gain*w/c,-_.limit,_.limit);continue}let x=Gl[y];Xs(p[y],39/-h[y][1],5.9/x,(-.205*v-.48*(u.v-b)/sn+.065*g)/(x*c),-.34,.34)}this.t+=sn}this.lag-=s*sn,(this.t>3.25||this.t>.27&&this.axes.every(m=>Math.abs(m.q)<.002&&Math.abs(m.v)<.02))&&this.rest()}pose(e,t,n,i=1){let[s,o,...a]=this.axes,{base:h,d:c}=Dr[t],l=Bl(Nt(bn)*Ct(e),Ct(bn)),d=-Bl(Nt(bn)*Nt(e),Ct(bn)),u=a.map((g,A)=>l+g.q),f=h+.037+.115*(l-bn)+s.q,p=o.q;if(i>1&&n){let g=zl(i,n);f=bi(f+.022*(i-1),.72,1.01);let A=.58+c*Nt(f)*Ct(p),M=1.197-c*Ct(f)-.036,b=2;for(let H=0;H<n;H++){let[y,_]=g[H],x=.09*i+.022,w=S=>A+y*Ct(S)-_*Nt(S)-x-1.023,T=u[H];for(let S=0;S<6&&w(T)<0;S++)T+=yi(.2,-w(T)/(-_*.77));u[H]=T,b=yi(b,w(T))}return{a:f,b:p,angles:u,pitch:d,gap:b,x:A,y:M}}n&&t===1.5&&(f=yi(f,.799+.23*(1-Ct(e))));let m=g=>Math.sqrt(Ys(0,1-(g/1.177)**2))*(1-.148*g/1.177);function v(){let g=10,A=.58+c*Nt(f)*Ct(p),M=1.197-c*Ct(f)-.036;g=yi(g,A-.061-m(Ys(0,M-.064)));for(let b=0;b<n;b++){let[H,y]=Fa[b],[_,x]=b0[b],w=u[b]+ql[b],T=H*Ct(u[b])-y*Nt(u[b])-Math.abs(Ct(w))*_/2-Math.abs(Nt(w))*x/2,S=M+H*Nt(u[b])+y*Ct(u[b])-Math.abs(Nt(w))*_/2-Math.abs(Ct(w))*x/2-.018;g=yi(g,A+T-m(Ys(0,S))-.015)}return g}for(let g=0;g<5;g++){let A=v();if(A>=-.024)break;f+=yi(.125,(-A-.024)/(.75*c))}return{a:f,b:p,angles:u,pitch:d,gap:v()+.024,x:.58+c*Nt(f)*Ct(p),y:1.197-c*Ct(f)-.036}}}});var ub,fb,pb,mb,gb,vb,xb,Wl=dn(()=>{Ds();({sin:ub,cos:fb,PI:pb,abs:mb,min:gb,max:vb,exp:xb}=Math)});function Xl(r,e,t){let n=Dr[r].length,i=Dr[r].beads.length,s=t===2,o=[0,.946,.815,.883,.946][e]+(t===3?.075:t===2?-.014:-.045),a=t===3?-.36:s?-.53:-.27,h=za(Ks(o),-Ba(o),0),c=za(Ba(o)*Ks(a),Ks(o)*Ks(a),Ba(a)),l=(s?.373:t===3?.305:.381)*r/1.5;class d extends Lt{constructor(M){super(),this.end=h.clone().multiplyScalar(M),this.arcLengthDivisions=768}getPoint(M,b=za()){let H=1-Math.abs(1-2*M),y=1-H,_=H*(H*(3-2*H)+1.17*y*y),x=3*H*y*(H+.56*y)*(M<.5?-1:1);return b.copy(this.end).multiplyScalar(_).addScaledVector(c,l*x)}}let u=.18,f=n/2;for(let A=0;A<23;A++){let M=(u+f)/2;new d(M).getLength()<n?u=M:f=M}let p=new d((u+f)/2),m=Array.from({length:i},(A,M)=>p.getPointAt((.5+M/i)%1));return{line:p,balls:m,at:A=>m[(i+3*A)%i],tangent:A=>p.getTangentAt(.5+3*A/i)}}var Sb,Ks,Ba,Tb,Eb,Ab,za,er,Yl=dn(()=>{qt();Wl();Oa();({PI:Sb,sin:Ks,cos:Ba,max:Tb,min:Eb}=Math),Ab=new Vt(.024,16,12),za=(...r)=>new G(...r);er=[[0,1.012,1.087,1.175],[.2,1.005,1.08,1.176],[.4,1.055,1.146,1.267],[.6,1.157,1.239,1.36],[.8,1.301,1.366,1.454],[1,1.473,1.534,1.607]]});function tr(r,e,t,n=T0){let i=new Yi(e,null);return i.userData=n,i.position.copy(t),r.add(i),i}function Va(r,e,t,n,i,s,o,a){let h=tr(r,new Tr(t,n,10,40).scale(1,o,1),e,a);return h.rotation.set(0,i,s),h}function E0(r){let e=[],t=new Set,n=[];for(let i of r){let s=i.geometry.attributes.position;for(let o=0;o<s.count;o++)n.push(bt().fromBufferAttribute(s,o))}for(let i=0;i<150;i++){let s=i*2.399963,o=1-2*(i+.5)/150,a=Math.sqrt(1-o*o),h=bt(a*Math.cos(s),o,a*Math.sin(s)),c=-1/0,l;for(let d of n){let u=h.dot(d);u>c&&(c=u,l=d)}t.has(l)||(t.add(l),e.push(l))}return e}function Ga({sku:r,mount:e,parts:t}){if(!$l.includes(r)||!e.chainEndEyeCenter)return!1;let n=1/0,i=-1/0;for(let{name:s,geometry:o}of t)s==="Body"&&(o.boundingBox||o.computeBoundingBox(),n=Math.min(n,o.boundingBox.min.z),i=Math.max(i,o.boundingBox.max.z));return i>n&&(i-n)*e.bodyToStudy<.18}function Kl(r){let e=new lt,t=new lt,n=new lt,i=new $s,s=r.length;Va(e,bt(.457,1.065,.008),.069,.028,.25,0,1,{color:[.36,.83,.96,.73],metal:.25,rough:.15}),Va(e,bt(.527,1.128,.009),.057,.012,.88,-.69,1.55),e.add(t),t.position.set(.58,1.197,0),t.add(n),tr(t,new Qn(.075,.049,.05,3,.019),bt(.017,.005,0)).rotation.z=.25;let{line:o,balls:a}=Xl(1.5,4,s),h=s>1&&r.every(Ga),c=s===3&&r[0].sku==="AC-15"&&r[2].sku==="AC-25"&&Ga(r[0])&&Ga(r[2])&&r[1].sku,l=c==="AC-18",d=["AC-10","AC-11","AC-12"].includes(c),u=s===1?[0]:s===2?[1,-1]:[1,0,-1];if(h){let y=r.map(_=>$l.indexOf(_.sku));s===2&&y[0]>y[1]&&u.reverse(),s===3&&y.forEach((_,x)=>{u[x]=[1,-1,0][_]})}let f=s===1?[0]:s===2?[.65,-.55]:[.81,0,-.65],p=1/a.length;tr(n,new nn(o,144,.0075,10),bt());let m=new Vt(.024,14,10),v=s===2?h?2:4:3,g=u.map((y,_)=>.5+(l?[6,0,2][_]:y*v)*p+(r[_].mount.chainEndEyeCenter?0:.5*p));tr(n,Fl(a.map((y,_)=>{let x=.5+_*p;for(let w of g)Math.abs(x-w-Math.round(x-w))<.51*p&&!r[g.indexOf(w)].mount.chainEndEyeCenter&&(x+=Math.sign(x-w-Math.round(x-w))*.003);return m.clone().translate(...o.getPointAt(x%1).toArray())})),bt());let A=r.map(({mount:y,parts:_,sku:x},w)=>{let T=u[w],S=g[w],C=new lt,E=new lt,R=new lt;C.position.copy(o.getPointAt(S)),n.add(C),C.add(E),E.add(R);let D=y.bodyToStudy,Z=bt(...y.chainEndEyeAxis||y.eyeAxis),N=bt(...y.chainEndEyeCenter||y.eye);R.scale.setScalar(D),R.position.copy(N).multiplyScalar(-D);let z=_.filter(ee=>ee.name==="Body");for(let ee of _)(ee.name!=="JumpRing"||y.chainEndEyeCenter)&&tr(R,ee.geometry,bt(),ee.material);let P=!y.chainEndEyeCenter;P?E.position.y=-(y.innerRadius*D-.008):(Va(E,bt(),96e-5*D,23e-5*D,0,0,1).quaternion.setFromUnitVectors(bt(0,0,1),Z),E.position.y=-.054,tr(E,new Vt(.014,12,8).scale(1,1.42,1),bt(0,.025,0)));let I=new Mn;for(let ee of z)ee.geometry.computeBoundingBox(),I.union(ee.geometry.boundingBox);let k=(y.bodyCOM?bt(...y.bodyCOM):I.getCenter(bt())).sub(N).multiplyScalar(D),F=P?-Math.atan2(k.x,-k.y):0,q=o.getTangentAt(S),ne=P?Math.atan2(q.x,q.z)-Math.atan2(Z.x,Z.z):0,L={10:[.6,0],11:[.6,0],12:[.6,0],13:[.74,0],14:[.26,.93],15:[.74,.62],16:[.43,.34],18:[-.72,-.34],20:[.74,0],21:[.6,0],23:[.89,.34],24:[.43,.62],25:[.43,0],26:[.6,0],28:[.6,0]}[x.slice(3)]||[.24,0],X=x==="AC-15"?.71*T:x==="AC-18"&&!T?1.1:x==="AC-24"&&!T?.4:0,Q=(P?ne:x==="AC-18"?.46:0)+(s===1?L[1]:X),Y=s===1?L[0]:x==="AC-24"&&T<0?-.25:f[w];return h?(Y=T*(s===2?.48:.38),x==="AC-24"&&(Y=T*.17),x==="AC-25"&&T<0&&(Y=-.32),Q=x==="AC-15"?s===2?.51:.4:x==="AC-24"?.24:.04):T&&(l||d)&&(Y=l?T>0?.82:.07:T>0?.64:-.46,Q=T>0?l?.42:.48:0),C.rotation.set(-Y,Q,0,"XYZ"),{sku:x,slot:T,hinge:C,g:E,body:R,lean:Y,yaw:Q,center:F,com:k,axis:Z,pivot:N,seat:S,weight:x==="AC-12"?2:x==="AC-11"?1:0,points:E0(z),anchor:C.position.clone(),direct:P}});i.configure(A.map(y=>({...y,body:{position:y.com.clone().add(bt(-.057,.021,0))}})),3,0);for(let[y,_]of A.entries()){let x=i.loads[y];x.damping*=_.weight===2?.95:_.weight===1?1.12:1,x.gravity*=1-.035*_.weight}let M=bt();function b(y,_){y.body.updateWorldMatrix(!0,!1);let x=y.body.matrixWorld,w=Math.cos(_),T=Math.sin(_),S=[1/0,1/0,1/0,1/0,1/0],C=x.elements[14]-x.elements[6]*.015<0?-1:1,E=0,R=0;for(let D of y.points){let{x:Z,y:N,z}=M.copy(D).applyMatrix4(x),P=z*C;S[0]=Math.min(S[0],Z-er[0][1]),S[1]=Math.min(S[1],Z+.4*N-er[2][1]),S[2]=Math.min(S[2],Z+.6*P-er[0][2]),S[3]=Math.min(S[3],Z+.4*N+.6*P-er[2][2]),S[4]=Math.min(S[4],Z+P-er[0][3]);let I=w*Z+T*z;E=Math.max(E,Math.abs(.97437*I+.22495*(N-.23))),R=Math.max(R,.22495*I-.97437*(N-.23))}return{gap:Math.max(...S),extent:E,bottom:R}}function H(y){let _=Math.atan2(Math.sin(bn)*Math.cos(y),Math.cos(bn));t.rotation.y=Js(i.axes[1].q,-.19,.19);let x=Js(i.axes[0].q+.115*(_-bn),-.055,s===1?.045:.076);n.rotation.z=x;for(let[w,T]of A.entries()){let S=Js(i.axes[w+2].q,-.14,.14);T.hinge.rotation.set(-T.lean,T.yaw,0,"XYZ"),T.g.rotation.z=T.center+.14+.48*_-x*.88+S,s===3&&T.slot===0&&(T.g.rotation.z+=.1);let C=b(T,y);for(let E=0;E<13&&C.gap<.009;E++)T.g.rotation.z+=Js((.013-C.gap)*1.9,.012,.135),C=b(T,y);T.result=C}e.updateMatrixWorld(!0)}return{frame:e,rig:i,drops:A,pose:H}}var bt,Js,T0,$l,Jl=dn(()=>{qt();Ns();Ol();Oa();Yl();bt=(...r)=>new G(...r),Js=(r,e,t)=>Math.max(e,Math.min(r,t)),T0={color:[.88,.91,.96,1],metal:1,rough:.23};$l=["AC-15","AC-25","AC-24"]});async function jl(r,e){let t=new DataView(e),n=t.getUint32(12,!0);if(t.getUint32(0,!0)!==1179937895||t.getUint32(4,!0)!==2||t.getUint32(8,!0)!==e.byteLength)throw Error("Invalid GLB");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n))),s=28+n;if(i.extras?.sku!==r||!i.extras.mount||i.buffers.length!==1||i.buffers[0].uri)throw Error("Unexpected SKU");function o(l){let d=i.bufferViews[l];if(d.buffer||d.byteStride)throw Error("Unexpected view");return[s+(d.byteOffset||0),d.byteLength]}function a(l){let d=i.accessors[l],u={SCALAR:1,VEC2:2,VEC3:3}[d.type],f={5123:Uint16Array,5126:Float32Array}[d.componentType];if(!f||!u)throw Error("Unexpected attribute");return new zt(new f(e,o(d.bufferView)[0]+(d.byteOffset||0),d.count*u),u)}let h=await Promise.all((i.images||[]).map(async l=>{if(l.uri||l.mimeType!=="image/png")throw Error("Embedded PNG only");let d=new Image,u=new Uint8Array(e,...o(l.bufferView)),f="";for(let p=0;p<u.length;p+=8192)f+=String.fromCharCode(...u.subarray(p,p+8192));return await new Promise((p,m)=>{d.onload=p,d.onerror=()=>m(Error("Invalid embedded print")),d.src="data:image/png;base64,"+btoa(f)}),d})),c=[];for(let l of i.nodes)if(l.mesh!==void 0){if(l.matrix||l.translation||l.rotation||l.scale)throw Error("Review anchor transform");for(let d of i.meshes[l.mesh].primitives){let u=new ut,f=d.attributes;u.setAttribute("position",a(f.POSITION)),u.setAttribute("normal",a(f.NORMAL)),f.TEXCOORD_0!==void 0&&u.setAttribute("uv",a(f.TEXCOORD_0)),u.setIndex(a(d.indices));let p=i.materials[d.material],m=p.pbrMetallicRoughness,v=m.baseColorTexture,A={color:(m.baseColorFactor||[1,1,1,1]).map((M,b)=>b===3?M:Math.pow(M,1/2.2)),metal:m.metallicFactor??1,rough:m.roughnessFactor??1,image:v&&h[i.textures[v.index].source],pearl:!!p.extensions?.KHR_materials_iridescence,soft:!!p.extensions?.KHR_materials_sheen};c.push({name:l.name,geometry:u,material:A})}}if(!c.some(l=>l.name==="Body"))throw Error("Missing body");return{sku:r,parts:c,mount:i.extras.mount}}var Ql=dn(()=>{qt()});var eh={};pu(eh,{studio:()=>A0});function A0({gl:r,W:e,program:t,a:n,b:i,output:s,transfer:o,pressPose:a}){let h=r.createProgram(),c={},l=new Map,d=new Ve,u=new Ve;function f(C,E){let R=r.createShader(C);if(r.shaderSource(R,`#version 300 es
precision highp float;
`+E),r.compileShader(R),!r.getShaderParameter(R,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(R));r.attachShader(h,R),r.deleteShader(R)}if(f(r.VERTEX_SHADER,`
 layout(location=0)in vec3 pos;layout(location=1)in vec3 nor;layout(location=2)in vec2 uv;
 uniform mat4 world;uniform mat3 normal;uniform mat3 lean;uniform vec2 turn,shift;
 out vec3 n;out vec2 st;
 void main(){
  mat3 view=mat3(turn.x,0.,-turn.y,0.,1.,0.,turn.y,0.,turn.x)*lean;
  vec3 p=view*(world*vec4(pos,1.)).xyz;
  n=view*normal*nor;st=uv;
  gl_Position=vec4((p.xy-vec2(0.,.23)-shift)/1.5,-p.z/2.,1.);
 }`),f(r.FRAGMENT_SHADER,`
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
 }`),r.linkProgram(h),!r.getProgramParameter(h,r.LINK_STATUS))throw Error(r.getProgramInfoLog(h));for(let C of["world","normal","lean","turn","shift","pigment","surface","printOn","printTex"])c[C]=r.getUniformLocation(h,C);let p=r.createFramebuffer(),m=r.createRenderbuffer();r.bindRenderbuffer(r.RENDERBUFFER,m),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,e,e),r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i.tex,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,m);let v=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;if(r.bindFramebuffer(r.FRAMEBUFFER,null),!v)throw Error("Incomplete overlay");let g={fb:p};function A(C){let E=C.geometry,R=r.createVertexArray(),D=[];r.bindVertexArray(R);function Z(k,F){let q=r.createBuffer();D.push(q),r.bindBuffer(k,q),r.bufferData(k,F.array,r.STATIC_DRAW)}for(let[k,F]of[E.attributes.position,E.attributes.normal,E.attributes.uv].entries())F&&(Z(r.ARRAY_BUFFER,F),r.vertexAttribPointer(k,F.itemSize,r.FLOAT,!1,0,0),r.enableVertexAttribArray(k));E.index||E.setIndex(Array.from({length:E.attributes.position.count},(k,F)=>F)),Z(r.ELEMENT_ARRAY_BUFFER,E.index);let N,{image:z}=C.userData;z&&(N=r.createTexture(),r.bindTexture(r.TEXTURE_2D,N),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,z),r.generateMipmap(r.TEXTURE_2D));let P=E.index.array instanceof Uint32Array?r.UNSIGNED_INT:r.UNSIGNED_SHORT,I={vao:R,buffers:D,tex:N,type:P,count:E.index.count};return l.set(E,I),I}let M=new Map,b,H,y,_;function x(){b?.rig.rest(),H=y=_=null}function w(){for(let C of l.values())r.deleteVertexArray(C.vao),C.buffers.forEach(E=>r.deleteBuffer(E)),C.tex&&r.deleteTexture(C.tex);l.clear()}async function T(C){let E=await Promise.all(C.filter(Boolean).map(async D=>{if(M.has(D))return M.get(D);let Z=await fetch(new URL("./models/"+D+".glb",import.meta.url));if(!Z.ok)throw Error(D);return jl(D,await Z.arrayBuffer())})),R=Kl(E);return M=new Map(E.map(D=>[D.sku,D])),R}function S(C,E,R,D,Z){let N=performance.now(),z=C.rig;b!==C&&(w(),x(),b=C);let P=a(D),I=P?.[3]||0,k=[R,...P||[]].join(",");if(H!=null&&!Z&&N-y<450){let X=Math.atan2(Math.sin(R-H),Math.cos(R-H));if((X||I!==_?.finger)&&z.push(X,(I-(_?.finger||0))*5),!z.moving&&_?.signature===k){y=N;return}z.advance((N-y)/1e3,C.drops.length,1.5,3)}else{if(!z.moving&&_?.signature===k)return;z.rest()}H=R,y=N,_={signature:k,finger:I},C.pose(R);let F=Math.cos(R),q=Math.sin(R),ne=Math.round(e*.216*F),L=-Math.round(e*.105);try{let Q=function(ee){let J=l.get(ee.geometry)||A(ee),oe=ee.userData;r.bindVertexArray(J.vao),r.uniform4fv(c.pigment,oe.color),r.uniform4f(c.surface,oe.metal,oe.rough,+!!oe.pearl,+!!oe.soft),r.uniform1i(c.printOn,+!!J.tex),J.tex&&r.bindTexture(r.TEXTURE_2D,J.tex),r.uniformMatrix4fv(c.world,!1,ee.matrixWorld.elements),r.uniformMatrix3fv(c.normal,!1,d.getNormalMatrix(ee.matrixWorld).elements);let le=()=>r.drawElements(r.TRIANGLES,J.count,J.type,0);oe.color[3]>=1?le():(r.colorMask(!1,!1,!1,!1),le(),r.colorMask(!0,!0,!0,!0),r.depthFunc(r.EQUAL),r.enable(r.BLEND),r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),le(),r.disable(r.BLEND),r.depthFunc(r.LESS))};r.bindFramebuffer(r.FRAMEBUFFER,p),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.bindFramebuffer(r.READ_FRAMEBUFFER,n.fb),r.blitFramebuffer(0,0,e,e,-ne,-L,e-ne,e-L,r.DEPTH_BUFFER_BIT,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,p),r.useProgram(h),r.uniformMatrix3fv(c.lean,!1,(P?u.fromArray(P):u.identity()).elements),r.uniform2f(c.turn,F,q),r.uniform2f(c.shift,3*ne/e,3*L/e),r.activeTexture(r.TEXTURE4),r.uniform1i(c.printTex,4);let X=[];C.frame.traverseVisible(ee=>{if(ee.isMesh)if(ee.userData.color[3]>=1)Q(ee);else{let J=ee.matrixWorld.elements;X.push({m:ee,z:J[14]*F-J[12]*q})}}),X.sort((ee,J)=>ee.z-J.z).forEach(ee=>Q(ee.m)),o(g,null),E.width!==e&&(E.width=E.height=e);let Y=E.getContext("2d");Y.clearRect(0,0,e,e),Y.drawImage(s,0,0),E.dataset.shift=ne*100/e,E.style.transform="translate("+ne*100/e+"%,"+-100*L/e+"%)",E.dataset.dy=-100*L/e}finally{r.disable(r.BLEND),r.depthFunc(r.LESS),r.colorMask(!0,!0,!0,!0),r.bindVertexArray(null),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,i.tex),r.bindFramebuffer(r.FRAMEBUFFER,null),r.useProgram(t)}}return{load:T,project:S,pause:x,clear(){x(),w(),M.clear(),b=null}}}var th=dn(()=>{qt();Jl();Ql()});var mu=["1","star2","star4","talk2","talk4"];function vc({panel:r,pad:e,detail:t,paint:n,reveal:i,eligible:s}){let o=new URLSearchParams(location.search),a=o.get("lifeStudy");if(!mu.includes(a)||o.getAll("lifeStudy").length!==1||[...o.keys()].some(b=>b!=="lifeStudy"&&b!=="tab"))return null;let h=matchMedia("(prefers-reduced-motion: reduce)"),c=()=>!document.hidden&&!h.matches&&t.open&&s(),l=0,d=null,u=!1,f=r.closest(".turn"),p="";function m(b){f&&(b&&(p=f.style.animationPlayState),f.style.animationPlayState=b?"paused":p),r.dispatchEvent(new CustomEvent("postchi:life-visual",{bubbles:!0,detail:{on:b}}))}function v(){if(++l,u=!1,!d)return;let b=d;d=null,cancelAnimationFrame(b.raf),b.scene.drop(),b.canvas.remove(),b.canvas.width=b.canvas.height=0,r.dataset.life&&m(!1),delete r.dataset.life,e.setAttribute("aria-label",b.label),n()}function g(b){let H=d;if(!H||!c())return v();let y=Math.max(0,(b-H.start)/1e3);if(y>=H.scene.duration)return v();try{let _=H.scene.sample(y);if(!_)return v();H.canvas.dataset.beat!==_&&(H.canvas.dataset.beat=_),H.canvas.isConnected||(r.dataset.life=a,e.append(H.canvas),m(!0),e.setAttribute("aria-label",a==="1"?"読書中にタップして呼ぶ。SELECTでメニュー":"タップでメニューに戻る")),H.raf=requestAnimationFrame(g)}catch(_){v(),console.warn("F10 frame skipped",_)}}function A(){if(!c())return!1;let b=++l;u=!0;let H=document.createElement("canvas");return H.className="life-scene",H.setAttribute("aria-hidden","true"),H.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;contain:paint;display:block;transform:translateZ(0)",import(new URL("life-study.js",document.baseURI).href).then(async y=>{if(l!==b)return;if(!c())return v();let _=await y.create(a,H);if(l!==b||!c()){_?.drop(),l===b&&v();return}if(!_)return v();u=!1,d={scene:_,canvas:H,label:e.getAttribute("aria-label"),start:performance.now()},g(d.start)}).catch(y=>{l===b&&(v(),c()&&i()),console.warn("F10 unavailable",y)}),!0}function M(){return u?(v(),i(),!0):d?(d.scene.touch((performance.now()-d.start)/1e3)||(v(),i()),!0):!1}return document.addEventListener("visibilitychange",()=>{document.hidden&&v()}),window.addEventListener("pagehide",v),h.addEventListener("change",v),{begin:A,stop:v,tap:M,get covers(){return!!d?.canvas.isConnected}}}var gu=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}),En=(r=Date.now())=>gu.format(r);function Ro(r,e=En()){return Math.max(0,3-r.filter(t=>t.date.slice(0,7)===e.slice(0,7)).length)}function xc(r,e,t=En()){return!Ro(r.added,t)||r.added.some(n=>n.id===e.id)?!1:(r.added.unshift({...e,date:t}),!0)}function Mc(r,e=En()){return Math.max(0,Math.round((Date.parse(e)-Date.parse(r.date))/864e5))}var cr=[{id:"lake",name:"Nebula",date:"2026-12-25",stamp:"A",title:"またキャンプに行こうね",body:"湖のそばで、夕焼けが星空に変わるまで、みんなで火を囲んだにゃ。",note:"次は、あったかいココアも持っていこう。",photo:"湖のほとりで",statue:!0,likes:2,replies:[["モコ","伝言","次は私がマシュマロを持っていくね。"],["ソラ","ペットの感想","ぼくも焼いてみたいな。"]]},{id:"paper",name:"モコ",date:"2026-11-15",stamp:"C",title:"朝の湖から",body:`富士五湖のひとつ、西湖のほとりで朝いちばんに目が覚めたよ。

水が鏡みたいに静かで、向こうの山がもうひとつ、湖の中にあったの。今度はみんなにも見せたいな。`,likes:1},{id:"fire",name:"ソラ",date:"2026-09-19",stamp:"D",title:"マシュマロ、焼けたよ",body:"焦がさずに焼くコツは、ちょっと火から離すこと。外はカリッと、中はとろとろ！",likes:3},{id:"telescope",name:"ルナ",date:"2025-12-12",stamp:"A",title:"冬の星座をさがして",body:"帰り道に見つけた、きれいに並んだ三つの星。みんなの家からも見えてるかな。",likes:2},{id:"boat",name:"モコ",date:"2025-05-05",stamp:"C",title:"紙の舟と、こいのぼり",body:"色紙の裏にみんなで名前を書いて、一せいに浮かべたよ。いちばん遠くまで行ったのは黄色の舟。",likes:1}];function yc(r){let e=r.trim().replace(/[。！!]+$/u,"");if(e==="湖でキャンプをしてきたよ。夜空がきれいだった")return{title:"湖のほとりの星空",body:"湖でキャンプをしてきたんだって。夜空がとってもきれいだったって聞いて、ぼくも窓から空を見上げたにゃ。"};let t=[[/キャンプ|テント/,"焚き火のそばから","ぼくも今度は、みんなと星を数えたいにゃ。"],[/本を|読書|小説/,"今日の一冊","次に会ったら、好きなところを教えてほしいにゃ。"],[/散歩|公園|歩い/,"お散歩だより","ぼくも一緒に歩いてみたいにゃ。"],[/食べ|料理|ごはん/,"おいしい便り","どんな香りがしたのか、気になるにゃ。"]],[,n,i]=t.find(([s])=>s.test(e))||[null,"みんなに届けたいこと","みんなにも聞いてほしくて、ぼくが届けに来たにゃ。"];return{title:n,body:"「"+e+"」って、聞いたよ。"+i}}function bc(r,e,t=650){let n,i,s,o=!1;function a(){i=s=void 0}function h(){o=!0,cancelAnimationFrame(n);for(let d of c)window.removeEventListener(d,a,!0)}let c=["visibilitychange","pagehide","blur","resize","scroll","pointercancel"];for(let d of c)window.addEventListener(d,a,!0);function l(d){if(o)return;let u=r();if(u===null){h();return}if((!u||d-s>150)&&a(),u&&(i??=d,s=d,d-i>=t)){h(),e();return}n=requestAnimationFrame(l)}return n=requestAnimationFrame(l),h}qt();var tl=4.96,kt=(r,e,t)=>r+(e-r)*t;function Dt(r,e,t){let n=Math.min(1,Math.max(0,(r-e)/(t-e)));return n*n*(3-2*n)}var Kc=r=>({clock:r,face:"neutral",action:"idle",speed:0,stride:0,prop:"none",grip:0,focus:0,offer:0,release:0,read:0,blink:!1,headTurn:0,rest:r,sink:0,lean:0,reach:0,tail:0,pitch:0,tilt:0,ear:0});function D1(r,e){let t=e==="A",n=(v,g)=>Dt(r,v,g),i=(v,g,A,M)=>n(v,g)-n(A,M),s=Kc(r+.42),o=Kc(r+1.3),a=n(2.6,4.48),h=i(1.51,2.02,2.94,3.55),c=n(6.04,7.1),l=Math.max(0,Math.min(1,(r-1.97)/2.16)),d=.16,u=(l<d?l*l/(2*d):l>1-d?1-d-(1-l)**2/(2*d):l-d/2)/(1-d),f=Math.min(l/d,(1-l)/d,1),p=2.95*.75/2/Math.SQRT2;if(s.x=kt(2.63,p,u)+.26*n(5.55,6.09),s.z=kt(-3.88,-p,u)-1.94*(1-n(1.71,2.44))-.26*n(5.55,6.09),s.yaw=-.53-.21*n(3.72,4.28)+.45*n(5.48,6.23),o.x=-p,o.z=p,o.yaw=.57+1.74*n(1.64,2.68)-1.44*n(5.35,6.22),s.speed=f,s.stride=u*10*Math.PI,s.sink=.045*i(3.97,4.14,4.16,4.4)+.052*i(4.28,4.45,4.47,4.73),s.grip=1-n(5.15,5.53),s.reach=i(4.29,4.79,5.13,5.5),s.offer=s.reach,s.lean=.13*s.reach,s.pitch=.14*i(4.12,4.56,4.78,5.05)+.21*i(5.29,5.6,5.64,5.94),s.headTurn=.53*i(3.39,4.32,5.26,5.97)+.21*i(2.24,2.85,3.77,4.33)+.12*n(5.53,6.22),s.ear=.18*i(3.8,4.07,4.2,4.37),s.tail=.21*i(5.22,5.67,6.01,6.47),s.blink=r>3.49&&r<3.59,s.face=r>5.25?"happy":"neutral",o.ear=.24*i(1.24,1.45,1.66,2.09)+.13*i(5.13,5.42,5.59,5.79),o.headTurn=-.55*i(2.37,3.23,5.31,5.76)+.68*i(1.33,1.77,2.03,2.65)-.38*i(5.23,5.67,5.95,6.37),o.pitch=.26*i(4.04,4.61,5.23,5.55)+.28*i(5.62,6.04,6.19,6.46),o.tilt=.15*i(1.4,1.86,2.13,2.65)-.11*i(5.5,5.97,6.19,6.51),o.sink=.047*i(4.81,5.08,5.14,5.46),o.tail=.15*Math.sin(r*4)*i(1.5,2.3,5.85,6.53),o.grip=i(4.28,4.63,6.5,6.93),o.reach=i(4.45,4.84,5.08,5.6),o.offer=o.reach,o.lean=.13*o.reach,o.face=r<1.52?"neutral":r<2.01?"surprise":r<4.52?"curious":r>5.86?"happy":"neutral",o.blink=r>3.71&&r<3.82,!t){let v=i(5.38,5.98,6.68,7.19);s.headTurn+=.19*v,s.pitch+=.21*v,o.pitch+=.14*v,o.tilt-=.09*v,s.face=r>5.35&&r<6.7?"curious":s.face,r>6.12&&(o.face="curious")}let m=n(4.76,5.16);return{a:s,b:o,guest:r>=1.71,open:h,transfer:m,owner:r<tl?"courier":"receiver",roll:.11*Math.sin(r*10)*f+(t?.13:.055)*Math.sin((r-4.81)*8)*i(4.41,4.78,5.29,5.97),el:kt(.41,t?.166:.234,a),span:kt(12.84,t?6.96:7.3,a)+(t?0:1.8)*c,cy:kt(1.54,1.26,a),cx:.32*(1-a)}}var N1=Math.PI/4,Kn=2.95*.75/2/Math.SQRT2,nl={x:-Kn,z:Kn,yaw:.57},U1=[nl,{x:-1.58,z:1.22,yaw:1.24},{x:-.16,z:1.94,yaw:-.42}],Ia=r=>Math.max(0,Math.min(1,r));function F1({x:r,z:e,yaw:t}){return Number.isFinite(t)&&t>=-.5&&t<=1.55&&r>=-1.62&&r<=-.12&&e>=.74&&e<=2&&Math.hypot(Kn-r,-Kn-e)>=2.12}function Jc(r,e,t){let n=r(Ia(e/t)),i=Math.min(t-1,Math.floor(e)),s=e-i,o=[-1,1].map((a,h)=>{let c=i%2===h,l=p=>{let m=r(Ia(p/t)),v=.22248*a;return{x:m.x+v*Math.cos(m.yaw),z:m.z-v*Math.sin(m.yaw),yaw:m.yaw}},d=l(i-(c?1:0)),u=l(i+(c?1:0)),f=Dt(s,.045,.955);return{x:kt(d.x,u.x,f),z:kt(d.z,u.z,f),yaw:kt(d.yaw,u.yaw,f),y:c?.123*Math.sin(Math.PI*f)**2:0}});return{...n,feet:o,sway:Math.sin(Math.PI*e)*.037,lift:.032*Math.sin(Math.PI*s)**2}}function O1(r,e="after",t=nl){let n=D1(r,"A");if(e==="before")return n;if(!F1(t))throw Error("No reserved approach");let{a:i,b:s}=n,o=(u,f)=>Dt(r,u,f),a=(u,f,p,m)=>o(u,f)-o(p,m),h=u=>u<=.34?0:u<.52?(u-.34)**2/.36/.57:(u-.43)/.57,c=u=>{let f=Math.min(1,u*14/13);return{x:kt(2.63,Kn,h(f)),z:kt(-5.65,-Kn,f),yaw:-.55*Dt(f,.31,.55)-.2353981633974483*Dt(f,.77,1)}},l=u=>{let f=Math.min(1,u*6/5);return{x:kt(t.x,-Kn,f),z:kt(t.z,Kn,f),yaw:kt(t.yaw,3*N1,Dt(f,0,.91))}},d=14*Ia((r-1.76)/2.34);return Object.assign(i,Jc(c,d,14)),Object.assign(s,Jc(l,6*o(1.84,3.37),6)),i.speed=a(1.76,1.99,3.85,4.1),i.stride=d*Math.PI,n.open=a(1.49,2.03,3.42,3.99),n.guest=r>=1.76,s.ear=.27*a(1.52,1.68,1.79,2.07)+.125*a(1.95,2.09,2.19,2.49)+.16*a(5.36,5.54,5.66,5.97),s.tail=.22*a(1.86,2.26,2.59,3.16)-.068*a(2.8,3.32,3.42,3.86)+.18*a(5.51,5.95,6.1,6.55),s.sink=.054*a(1.71,1.92,1.95,2.19)+.042*a(3.25,3.39,3.41,3.63)+.055*a(4.83,5.08,5.12,5.42),s.lean=.06*a(1.77,2.02,2.1,2.52)+.071*a(4.52,4.86,5.05,5.44),s.headTurn=.83*a(1.59,1.9,2.17,2.89)-.56*a(2.45,3.17,5.27,5.65)-.39*a(5.19,5.66,6.01,6.41)-.88*o(5.97,6.52),s.pitch=.14*a(1.56,1.72,1.78,2)-.068*a(2.15,2.62,3.18,3.91)+.32*a(4.16,4.68,5.15,5.5)+.21*a(5.68,5.91,5.98,6.29)+.35*o(6.12,6.51),s.tilt=-.12*a(2.66,3.07,3.24,3.57)+.12*a(1.61,1.86,1.95,2.47)-.092*a(5.27,5.58,5.86,6.3),s.face=r<1.65?"neutral":r<1.97?"surprise":r<3.57?"curious":r>5.81&&r<6.18?"happy":"neutral",s.blink=r>3.58&&r<3.68,i.headTurn=.34*a(2.11,2.71,3.34,3.97)+.48*a(3.38,4.23,5.27,5.67)+.31*a(5.23,5.64,6.01,6.29)+.44*o(5.92,6.31),i.face=r>5.64&&r<6.16?"happy":"neutral",i.lean=.077*a(4.15,4.68,5.03,5.45),i.sink=.054*a(3.97,4.1,4.12,4.32)+.032*a(5.48,5.76,5.8,6.07),i.pitch=.245*a(4.07,4.44,4.83,5.23)+.24*a(5.53,5.72,5.8,6.06),i.tail=.17*a(4.17,4.56,4.86,5.59)+.13*a(5.6,5.95,6.24,6.52),i.ear=.135*a(4.06,4.18,4.22,4.43)-.1*a(5.46,5.68,5.7,5.91),i.grip=1-o(5.065,5.57),s.grip=a(4.27,4.855,6.48,6.93),n.transfer=o(4.855,5.065),n.owner=r<tl?"courier":"receiver",n.roll=.048*Math.sin(d*Math.PI)*i.speed-.065*a(4.03,4.29,4.32,4.81)+.035*a(5.11,5.29,5.37,5.79),n}function B1(r,e="after",t=U1[0]){let n=O1(r,"after",t);if(e==="before"||!t.entry)return n;let i=n.b,s=1-Dt(r,1.15,1.78),o=t.entry;if(s>0){i.headTurn+=s*o.look,i.tilt+=s*o.tilt,i.pitch+=s*o.pitch,i.sway+=s*o.weight;let a=i.feet[o.foot];a.y+=s*o.height,a.x+=s*o.step*Math.sin(i.yaw),a.z+=s*o.step*Math.cos(i.yaw)}return n}var jc=new WeakMap;function il(r){let e=jc.get(r);return e||(e=r.scene.children.filter(t=>t.form?.mode===3),jc.set(r,e)),e}function z1(r){let e=r.joints,t=e.grip.parent.children[e.grip.parent.children.indexOf(e.grip)+1];for(let[n,i]of t.children.entries()){i.matrixAutoUpdate=!0,i.matrix.identity();let s=2*n-1,o=n?e.footR:e.footL;o.position.x=s*108,o.rotation.set(0,0,0),o.scale.setScalar(1);let a=il(r)[n+2];a.position.set(s*108*r.unit,.006,.08),a.scale.set(.239,1,.276)}return t}function Qc(r,e,t){let n=r.joints;n.body.position.set(e.sway,e.lift-e.sink,0),n.body.rotation.z=-.59*e.sway,n.hips.rotation.x=e.lean,n.hips.updateWorldMatrix(!0,!1);let i=n.hips.matrixWorld.clone().invert();for(let[s,o]of[n.footL,n.footR].entries()){let a=e.feet[s],h=new G(a.x,a.y,a.z),c=new G(0,1,0);new rt().compose(h,new tn().setFromAxisAngle(c,a.yaw),new G().setScalar(r.unit)).premultiply(i).decompose(o.position,o.quaternion,o.scale),o.updateWorldMatrix(!0,!1),t.sole=Math.max(t.sole,o.getWorldPosition(new G).distanceTo(h));let d=il(r)[s+2],u=r.scene.worldToLocal(h.clone());d.position.set(u.x,.006,u.z+.08);let f=1-a.y*2;d.scale.set(.239*f,1,.276*f)}}function el(r,e,t,n,i){let s=r.joints,o=s.grip.parent.children[s.grip.parent.children.indexOf(s.grip)+1],a=e.grip;if(s.shoulderL.visible=s.shoulderR.visible=a<=0,o.visible=a>0,o.position.set(0,0,0),o.scale.setScalar(1),!!a){o.updateWorldMatrix(!0,!1);for(let[h,c]of o.children.entries()){let l=h*2-1,d=new G(153*l,351,57),u=new G(86*l,267,376),f=n.localToWorld(new G(t*.293,-.105,.025*l*t)),p=new G(228*l,154,87).lerp(o.worldToLocal(f.clone()),a),m=u.clone().sub(d),v=p.clone().sub(d),g=Math.max(0,v.length()-m.length())*.95,A=v.clone().setLength(Math.min(32,g));v.sub(A);let M=v.length()/m.length(),b=m.normalize(),H=new tn().setFromUnitVectors(b,v.normalize()),y=new rt,_=b.toArray();for(let x=0;x<3;x++)for(let w=0;w<3;w++)y.elements[x*4+w]+=(M-1)*_[x]*_[w];c.matrixAutoUpdate=!1,c.matrix.makeTranslation(...d.clone().add(A).toArray()).multiply(new rt().makeRotationFromQuaternion(H)).multiply(y).multiply(new rt().makeTranslation(...d.clone().negate().toArray())),c.matrixWorldNeedsUpdate=!0,c.updateWorldMatrix(!0,!1),a===1&&(i.contacts++,i.error=Math.max(i.error,c.localToWorld(u).distanceTo(f)),i.stretch=Math.max(i.stretch,M))}}}function V1(r,e,t,n,i){let s={error:0,sole:0,contacts:0,stretch:0},{a:o,b:a}=e,h=Dt(-a.x,.82,1.58);n.joints.tail.rotation.x+=.105+.36*h,n.joints.tail.rotation.y+=.13+.36*h,t.joints.tail.rotation.x+=.15,t.joints.tail.rotation.y=kt(1.85-o.yaw,t.joints.tail.rotation.y,Dt(r,3.23,3.94)),Qc(t,o,s),Qc(n,a,s);let c=(A,M)=>Dt(r,A,M),l=c(4.18,4.85),d=c(5.07,5.65),u=Math.PI/4-.13*(1-l)+.17*d,f=o.x+Math.sin(o.yaw)*.69-.293*Math.cos(u),p=o.z+Math.cos(o.yaw)*.69+.293*Math.sin(u),m=.725+.018*Math.sin(r*3.7)+o.lift*.82-o.sink*.7,v=new G(-.088,.735-a.sink+.016*Math.sin(r*4.8),.088),g=new G(0,.778-.041*c(4.91,5.12),0);return i.position.set(f,m,p).lerp(g,l).lerp(v,d),i.rotation.set(-.09-.1*c(5.27,5.75),Math.PI/4-.13*(1-l)+.17*d,e.roll,"YXZ"),i.updateMatrixWorld(!0),el(t,o,1,i,s),el(n,a,-1,i,s),s}function rl(r,e,t){let n=[r.a,r.b];for(let[o,a]of e.entries()){let h=n[o];a.scene.visible=h.visible,z1(a),a.tick(h.clock,!1,-Math.PI/4,!1,0,99,{life:h});let c=a.joints;c.head.rotation.x+=h.pitch,c.head.rotation.z+=h.tilt,c.earL.rotation.z-=h.ear,c.earR.rotation.z+=h.ear*.6,c.tail.rotation.z+=h.tail,c.tail.rotation.y+=o===1?1.23:1.42}let i=V1(r.local,r,e[0],e[1],t);t.visible=r.envelope;let s=1-Dt(r.t,9.12,10.66);return e[1].joints.tail.rotation.x+=.52*s,e[1].joints.tail.rotation.y+=.85*s,i}var sl=7.5,G1=sl+4.96;function q1(r){if(!Number.isFinite(r))throw Error("invalid time");r=Math.min(13.98,Math.max(9.18,r));let e=Math.min(7.04,Math.max(0,r-sl)),t=B1(e),n=t.a,i=s=>-.75*(1-Dt(s,-3.26,-1.24));n.x+=i(n.z);for(let s of n.feet)s.x+=i(s.z);return t.a.visible=t.guest&&r<17.44,t.b.visible=!0,{...t,t:r,local:e,offset:.75,envelope:t.guest&&e<6.48,focus:Dt(e,2.12,4.37)*(1-Dt(r,13.77,15.23))}}var W1=r=>JSON.stringify([r.viewerId,r.deliveryId]),X1=r=>typeof r=="string"&&!!r.trim()&&r.length<=128;function ol(r,e){let t=null,n=!1,i=new Set,s=(c,l,d)=>e(Object.freeze({type:l,reason:d,deliveryId:c.deliveryId,memoryId:c.memoryId,revision:c.revision,claimId:c.claimId}));function o(c,l){if(!t)return!1;let d=t;return t=null,s(d,c,l),!0}function a(c,l){let d=t;if(!d)return!1;if(!Number.isFinite(c)||c<d.last)return o("cancelled","clock");if(!l||l.allowed!==!0||l.claimId!==d.claimId||l.revision!==d.revision||l.grant!==d.grant)return o("cancelled","authority");if(c>=d.expiresAt)return o("timeout","expired");if(l.visible!==!0||l.reduced!==!1||l.laneFree!==!0)return o("skipped",l.visible?l.reduced?"reduced":"occupied":"hidden");let u=c-d.last;if(d.last=c,u>=700)return o("skipped","stalled");if(d.slow=u>85?d.slow+1:0,d.slow>=3&&(d.quality="lite"),d.slow>=10&&u>165)return o("skipped","overload");let f=Math.min(13.98,9.18+(c-d.start)/1e3);try{r(q1(f),d.quality)}catch{return o("cancelled","render")}return t!==d?!1:(f>=G1&&!d.handed&&(d.handed=!0,s(d,"handoff","visual")),f>=13.98&&t===d&&!d.settled&&(d.settled=!0,s(d,"pedestal","visual")),f>=13.98&&t===d&&o("completed","end"),!0)}function h(c,l,d){if(n||t||!c||c.type!=="confirmed_delivery"||c.received!==!0||c.alreadyPresented===!0||![c.claimId,c.viewerId,c.deliveryId,c.memoryId,c.grant].every(X1)||!Number.isSafeInteger(c.revision)||c.revision<1||!Number.isFinite(l)||!Number.isFinite(c.expiresAt)||c.expiresAt<=l||!d||d.allowed!==!0||c.claimId!==d.claimId||d.grant!==c.grant||d.revision!==c.revision)return!1;let u=[W1(c),JSON.stringify(["claim",c.viewerId,c.claimId]),JSON.stringify([c.viewerId,"memory",c.memoryId])];return u.some(f=>i.has(f))?!1:(u.forEach(f=>i.add(f)),t={deliveryId:c.deliveryId,memoryId:c.memoryId,claimId:c.claimId,revision:c.revision,grant:c.grant,start:l,last:l,expiresAt:c.expiresAt,handed:!1,quality:"full",slow:0},a(l,d),!0)}return{start:h,advance:a,cancel:()=>o("cancelled","operator"),dispose(){n=!0,o("cancelled","disposed")},active:()=>!!t}}Ds();qt();Ns();function $1(r){let{actors:e,decor:t,group:n,box:i,ball:s,tube:o,view:a,rot:h,r:c,buf:l,ctx:d,draw:u}=r;if(!d)throw Error("2D unavailable");let f=[Ji(r),Ji(r)],p=n(e);i(p,0,0,0,.67,.442,.045,16773839,.024),o(p,[[-.317,.2,.03],[0,-.018,.032],[.317,.2,.03]],.012,14132627),s(p,0,-.016,.044,.058,.058,.016,16075654),i(p,.237,.115,.035,.097,.116,.008,9665740),i(t,-.1,-.115,0,9.15,.21,9.11,15460849,.09),i(t,-4.45,1.98,0,.13,4,9,16773111,.05),i(t,-1.93,1.98,-4.46,5.08,4,.16,15068671,.05),i(t,1.99,3.63,-4.46,2.81,.69,.16,15068671,.05),i(t,3.91,1.98,-4.46,1.05,4,.16,15068671,.05),i(t,2,-.12,-5.48,2.89,.22,2.4,14541049),i(t,2,1.65,-6.58,3,3.3,.1,9213640);for(let b of[-1,1])i(t,2+b*1.39,1.63,-4.36,.13,3.32,.12,16776190,.04),i(t,2+b*1.4,1.63,-5.52,.08,3.3,2.2,9739212);i(t,2,3.28,-4.36,2.93,.14,.12,16776190,.045);let m=n(t,2,0,-4.24);i(m,0,1.59,0,2.68,3.2,.09,12436982,.04),s(m,-.95,1.35,.08,.12,.12,.12,16763767),o(m,[[-.34,1.84,.12],[0,2.11,.12],[.34,1.84,.12]],.036,16777215),i(m,0,1.73,.12,.53,.31,.06,16777215,.03);let v=[9031160,5610463];for(let b of f)b.scene.traverse(H=>{H.form&&(H.form.base=H.form.col)});let g,A,M=0;return(b,H,y)=>{A!==y&&(A=y,f.forEach((C,E)=>C.scene.traverse(R=>{let D=R.form;D&&(D.col=D.base,E!==y&&([16755142,16751805,16755400,16751037,16751552,16354229].includes(D.base)?D.col=v[0]:D.base===16741538&&(D.col=v[1])))}))),rl(b,f,p);let _=H==="lite"?400:640,x=Math.round(_*746/864);(!g||d.canvas.width!==_)&&(d.canvas.width=_,d.canvas.height=x,g=new ImageData(new Uint8ClampedArray(l,c.image(),_*x*4),_,x));let w=b.focus;m.position.x=2-2.84*Math.min(1,(b.t-9.18)/.33),a.makeRotationX(.349-.183*w).multiply(h.makeRotationY(-Math.PI/4)),a.elements[13]=-1.31+.05*w,a.elements[12]=-1.35*(1-w);let T=w===1&&b.t>=9.51,S=T&&M===_;c.begin(_,x,10.66-4.27*w,S?1:0),S||(u(t),T&&c.save(),M=T?_:0),u(e),d.putImageData(g,0,0)}}var K1=Math.PI,J1=Math.sin,j1=Math.cos;async function hl(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new Ve,o=new rt,a=0,h=0,c=new Float32Array(n,t.contact(),24e4),l=new Map,d=new Float32Array(n,t.geometry(),24e4*6),u=new Uint32Array(n,t.tris(),6e5);function f(R,D){if(l.has(R))return l.get(R);let Z=D(),N=Z.attributes.position,z=Z.attributes.normal,P={v:a,n:N.count,t:h,count:Z.index?.count||N.count};if(a+P.n>24e4||h+P.count>6e5)throw Error("Room geometry capacity exceeded");for(let I=0;I<N.count;I++,a++){let k=I*3,F=a*6;d[F]=N.array[k],d[F+1]=N.array[k+1],d[F+2]=N.array[k+2],d[F+3]=z.array[k],d[F+4]=z.array[k+1],d[F+5]=z.array[k+2],Z.ao&&(c[a]=Z.ao[I])}if(Z.index)u.set(Z.index.array,h);else for(let I=0;I<P.count;I++)u[h+I]=I;return h+=P.count,l.set(R,P),P}function p(R,D=0,Z=0,N=0){let z=new lt;return R.add(z),z.position.set(D,Z,N),z}function m(R,D,Z,N,z,P,I=.16,k=0){let F=new Pt;return R.add(F),F.position.set(N,z,P),F.form={...D,col:Z,gloss:I,mode:k},F}function v(R,D,Z,N,z,P,I,k,F=0,q=.24){let ne=F?f([z,P,I,F].join(","),()=>new Qn(z,P,I,1,F)):f("box",()=>new Pn),L=m(R,ne,k,D,Z,N,q);return F||L.scale.set(z,P,I),L}function g(R,D,Z,N,z,P,I,k,F=.22){let q=m(R,f("egg",()=>new Vt(1,20,14)),k,D,Z,N,F);return q.scale.set(z,P,I),q}function A(R,D,Z,N,z=.25){let P=f(JSON.stringify(D)+"r"+Z,()=>new nn(new mn(D.map(I=>new G(...I))),Math.max(8,D.length*2),Z,7,!1));return m(R,P,N,0,0,0,z)}function M(R,D,Z,N,z,P,I,k=z){let F=m(R,f("c"+k/z,()=>new Ln(1,k/z,1,24)),I,D,Z,N);return F.scale.set(z,P,z),F}let b=(R,D,Z)=>{let N=Math.min(1,Math.max(0,(R-D)/(Z-D)));return N*N*(3-2*N)},H=(R,D,Z,N,z)=>b(R,D,Z)-b(R,N,z),y=(R,D,Z)=>R+Math.atan2(J1(D-R),j1(D-R))*Z,_=(R,D,Z,N,z,P=.4,I=.018)=>{let k=m(R,f("shadow",()=>new pi(2,2).rotateX(-K1/2)),10037113,D,I,Z,P,3);return k.scale.set(N,1,z),k},x=new lt,w=new lt,T=new rt,S=new rt,C=r.getContext("2d",{alpha:!1});function E(R){R.updateMatrixWorld(!0),R.traverseVisible(D=>{if(!D.form)return;let{v:Z,n:N,t:z,count:P,col:I,gloss:k,mode:F}=D.form;o.multiplyMatrices(T,D.matrixWorld),i.set(o.elements),i.set(s.getNormalMatrix(o).elements,16),t.object(Z,N,z,P,I,k,F)})}return $1({actors:w,decor:x,view:T,rot:S,ctx:C,r:t,buf:n,group:p,obj:m,shape:f,shadow:_,box:v,ball:g,cyl:M,tube:A,draw:E})}var dl=`/* The receiver reuses the rotating lens and the LCD's existing clipping plane. */
body.product[data-sample-letter=pending] .stage .transmitter i{
 background:radial-gradient(circle,#fff9,rgb(255 57 146/.62) 33%,transparent 69%);
 animation:lamp-breathe 2.3s ease-in-out infinite;
}
@media(prefers-reduced-motion:reduce){
 body.product[data-sample-letter=pending] .stage .transmitter i{animation:none}
}
.hand-lcd[data-delivery] .touch-room{position:relative;cursor:pointer}
.room>.arrival-scene,.hand-lcd[data-delivery] .arrival-scene{
 position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:block;
}
.room:has(>.arrival-scene) .voice,.playing .turn:has(.hand-lcd[data-delivery]) .voice{visibility:hidden}

/* Isolate LCD dirt from the translucent case and its shadow. */
.hand-lcd[data-delivery] .arrival-scene{contain:paint}

/* Pause the idle 3px drift at its current position, as on a physical press. */
body.product .viewer .playing .turn:has(.hand-lcd[data-delivery]){
 animation-play-state:paused
}
`;function ul({detail:r,body:e,panel:t,pad:n,room:i,exit:s,hide:o,reveal:a,paint:h}){let c=new URL(location.href).searchParams.get("delivery");if(!["paper","lake","late"].includes(c))return null;let l=c==="paper"?"paper":"lake";if(!cr.find(V=>V.id===l))return null;let u=l==="paper"?1:0,f=String(1-u),p="demo/"+f+"/"+l,m=l+"/body",v="postchi.f08/"+p,g=v+"/B/1",A=matchMedia("(prefers-reduced-motion: reduce)"),M=ol(L,Y),b=document.createElement("canvas");b.className="arrival-scene",b.setAttribute("aria-hidden","true");let H=document.createElement("style");H.textContent=dl,document.head.append(H);let y=n.getAttribute("aria-label"),_=document.querySelector("#post"),x=document.querySelectorAll("#family nav button")[1],w=()=>_?.shadowRoot?.querySelector('article[data-id="'+l+'"]'),T=V=>{try{return sessionStorage.getItem(V)==="1"}catch{return!1}},S=V=>{try{return sessionStorage.setItem(V,"1"),T(V)}catch{return!1}},C,E=T(v),R=T(g),D,Z,N=0,z,P=!1,I=V=>t.dispatchEvent(new CustomEvent("postchi:delivery-visual",{detail:Object.freeze({phase:V,deliveryId:p,memoryId:l,mediaId:m,revision:1}),bubbles:!0}));E||(document.body.dataset.sampleLetter="pending");function k(){return E=!0,delete document.body.dataset.sampleLetter,S(v)}let F=()=>r.open&&r.classList.contains("playing")&&!r.classList.contains("guest")&&!document.hidden&&!!w()&&w().dataset.id===l,q=()=>({allowed:F(),visible:!document.hidden,reduced:A.matches,laneFree:!0,grant:"sample",claimId:p,revision:1});function ne(){E||A.matches||typeof WebAssembly!="object"||(D??=hl(b).catch(()=>null))}function L(V,W){!Z||V.t>=13.98||(Z.draw(V,W,u),b.isConnected||n.append(b),b.dataset.quality!==W&&(b.dataset.quality=W))}function X(){Z&&(clearTimeout(Z.timer),cancelAnimationFrame(Z.frame)),Z=null,D=null,b.remove(),n.setAttribute("aria-label",y),delete t.dataset.delivery,M.active()&&M.cancel(),h()}function Q(){Z&&(X(),I("cancel"))}function Y(V){if(!(!Z||V.deliveryId!==p||V.memoryId!==l||V.claimId!==p)){if(V.type==="handoff"||V.type==="pedestal"){t.dataset.delivery=V.type,I(V.type);return}if(!F()){Q();return}ee(V.type==="completed")}}function ee(V=!1){if(P)return;let W=n.getBoundingClientRect(),ie=++N;if(P=!0,D=null,Z){let ce=V&&b.isConnected;X(),ce&&i.append(b)}I(V?"completed":"skip"),s(()=>{if(P=!1,ie!==N||document.hidden)return;x.click();let ce=w();if(!ce)return;ce.scrollIntoView({block:"start",behavior:"instant"});let de=ce.previousElementSibling?.matches("article")&&ce.querySelector("button")||x;if(de.focus({preventScroll:!0}),de.matches(":focus-visible")&&(de===x?x.parentElement:de).scrollIntoView({block:"nearest",behavior:"instant"}),V&&!A.matches){let Pe=ce.querySelector(".pedestal"),te=Pe.getBoundingClientRect(),se=W.x+W.width*.49-(te.x+te.width*.5),O=W.y+W.height*.58-(te.y+te.height*.5);Pe.animate([{transform:"translate("+se+"px,"+O+"px) scale(.17) rotate(-3deg)",opacity:.2},{opacity:1,offset:.42},{transform:"translateY(-2px) scale(1.01)",offset:.82},{transform:"none"}],{duration:490,easing:"cubic-bezier(.24,.7,.22,1)"})}I("feed")})}function J(){if(Z||P||!F())return;C?.(),ne(),o(),e.focus({preventScroll:!0});let V=E||T(v);if(!k()||V||A.matches||!D)return ee();let W=Z={};t.dataset.delivery="enter",n.setAttribute("aria-label","手渡しを省略して手紙を見る"),I("enter"),W.timer=setTimeout(()=>{Z===W&&ee()},950),D.then(ie=>{if(Z!==W)return;if(!ie||A.matches)return ee();clearTimeout(W.timer),W.timer=setTimeout(()=>{Z===W&&ee()},5750),W.draw=ie;let ce=performance.now(),de={...q(),type:"confirmed_delivery",received:!0,memoryId:l,deliveryId:p,viewerId:f,expiresAt:ce+5500};if(!M.start(de,ce,q()))return ee();let Pe=0;function te(se){if(Z!==W)return;let O=Math.floor((se-ce+1.5)*.03);O>Pe&&(Pe=O,M.advance(se,q())),Z===W&&(W.frame=requestAnimationFrame(te))}Z===W&&(W.frame=requestAnimationFrame(te))}).catch(()=>{Z===W&&ee()})}function oe(V){if(V===1){ee();return}Q(),a(0)}x.addEventListener("click",V=>{V.isTrusted&&!E&&(k(),D=null)});let le=()=>{document.hidden?(N++,P=!1,Q()):A.matches&&Z&&ee()};return document.addEventListener("visibilitychange",le),window.addEventListener("pagehide",()=>{N++,P=!1,Q()}),A.addEventListener?.("change",le),r.addEventListener("close",()=>{Q(),D=null,b.remove(),b.width=b.height=0,P=!1}),c==="late"&&queueMicrotask(()=>{let V=_.shadowRoot;if(!V)return;let W=!1;C=()=>{W=!1,ce()};function ie(de){R||W||!de.isTrusted||Z||P||r.open||_.hidden||de.type==="keydown"&&![" ","PageDown","ArrowDown","End"].includes(de.key)||de.type==="pointerdown"&&!de.composedPath().includes(_)||(W=!0,ce())}for(let de of["pointerdown","wheel","keydown"])document.addEventListener(de,ie,{passive:!0});function ce(){z?.(),z=null;let de=w();if(!de)return;de.dataset.sampleUnseen=String(!R);let Pe=de.querySelector(".print svg");if(!W||R||!Pe||Pe.closest(".peek"))return;let te=Pe.querySelector("image");if(!te)return;let se=te.href.baseVal,O=new Image,K=!1;O.src=se,O.decode().then(()=>K=!0,()=>{});let pe,xe=new IntersectionObserver(([Ze])=>{pe?.(),!(Ze.intersectionRatio<.995||R||!Pe.isConnected)&&(pe=bc(()=>{if(!Pe.isConnected||w()!==de||te.href.baseVal!==se)return null;if(!K||Z||P||document.hidden||r.open||_.hidden||!document.hasFocus())return!1;let Se=Pe.getBoundingClientRect(),Le=window.visualViewport,Me=Le?.offsetLeft||0,ue=Le?.offsetTop||0;return!(Se.width>0&&Se.height>0)||Se.left<Me||Se.top<ue||Se.right>Me+(Le?.width||innerWidth)||Se.bottom>ue+(Le?.height||innerHeight)?!1:[[.5,.5],[.1,.1],[.9,.1],[.1,.9],[.9,.9]].every(([Ee,be])=>(Ee=Se.left+Ee*Se.width,be=Se.top+be*Se.height,document.elementFromPoint(Ee,be)===_&&Pe.contains(V.elementFromPoint(Ee,be))))},()=>{xe.disconnect(),R=!0,S(g),de.dataset.sampleUnseen="false"}))},{threshold:.995});z=()=>{xe.disconnect(),pe?.()},xe.observe(Pe)}new MutationObserver(ce).observe(V.querySelector("#gallery"),{childList:!0}),ce()}),{get coversRoom(){return!!Z&&b.isConnected},get busy(){return!!Z},preload:ne,start:J,key:oe,stop:Q,title(){return E?"手紙を見る":"手紙を受け取る"}}}var Rr=r=>r.getAttribute("aria-pressed")==="true",Za=()=>performance.now();function e0(r,e){let t=e.querySelector(".shop");if(t?.open)if(r.matches(".station button,.types button")){if(!Rr(r))return()=>Rr(r)&&"tab"}else if(r.matches(".accessory-tabs button")){if(r.tabIndex!==0)return()=>r.tabIndex===0&&"tab"}else if(r.matches(".pedestal")){let n=e.querySelector(r.dataset.kind?".more":"#detail");if(n.hidden)return()=>!n.hidden&&"tab"}else if(r.matches(".prev,.next,#left,#right")){let n=e.querySelector(r.matches(".prev,.next")?"#ref":"#model"),i=n.textContent;return()=>i!==n.textContent&&"tab"}else{if(r.matches("#turn"))return()=>"tab";if(r.matches("#close"))return()=>!t.open&&"off";if(r.matches("#back,.return")){let n=e.querySelector(".more:not([hidden]),#detail:not([hidden]):not(.returning)");if(n)return()=>(n.hidden||n.classList.contains("returning"))&&"tab"}}}function t0(r,e){if(e.host?.hasAttribute("data-pp-shop"))return e0(r,e);if(r.matches(".pp-settings"))return()=>document.documentElement.classList.contains("pp-panel-open")&&"tab";if(r.matches("[data-nav]")){let n=r.closest("dialog");return()=>n.open?!r.isConnected&&"tab":"off"}if(r.matches(".pp-shop-key"))return()=>r.getAttribute("aria-expanded")==="true"&&"on";if(r.matches("#family [data-act]")){let n=r.dataset.act;if(["join","like","interested","visited"].includes(n)){let i=Rr(r);return()=>(!r.isConnected||i!==Rr(r))&&"tab"}if(["add","edit","delete"].includes(n))return()=>document.querySelector("dialog.sheet[open]")&&"tab"}if(r.matches("dialog.sheet [type=button]")){let n=r.closest("dialog");return()=>!n.open&&"tab"}if(r.matches(".bubble,[data-jump]")){let n=document.querySelector("#family nav [aria-pressed=true]");if(n)return()=>!Rr(n)&&"tab"}if(r.matches(".device .close")&&!r.closest(".returning"))return()=>document.querySelector(".viewer.returning")&&"off";if(r.matches(".lcd-wallet button")){let n=r.closest(".lcd-wallet");return()=>n.hidden&&"menu"}}function fl(r){let e=new WeakMap,t=-1/0;function n(s){if(!s)return;let o=Za();if(o-t<58)return;let a=o-t<220?.47:.72;t=o,r(s,a)}function i(s){if(!s.isTrusted||s.type==="pointerup"&&!s.isPrimary)return;let o=s.composedPath()[0],a=o.closest?.("button");if(s.type==="pointerup"&&o.closest?.(".touch-room")){let h=document.querySelector(".lcd-menu"),c=h.classList.contains("shown");e.set(s,()=>c!==h.classList.contains("shown")&&"menu");return}if(!(!a||a.disabled)&&s.type==="click"){let h=t0(a,a.getRootNode());h&&e.set(s,h)}}for(let s of["click","pointerup"])document.addEventListener(s,i,!0),document.addEventListener(s,o=>{let a=e.get(o);a&&n(a())});return document.addEventListener("keydown",s=>{if(!s.isTrusted||s.repeat||!["ArrowLeft","ArrowRight","Home","End"].includes(s.key))return;let o=s.composedPath()[0];if(o.matches?.(".accessory-tabs button")&&o.tabIndex===0){let a=Za();setTimeout(()=>{o.isConnected&&o.tabIndex!==0&&Za()-a<100&&n("tab")},0)}},!0),n}var pl="./B_joy-DPFWOCGC.wav";var ml="./B_sleep-LA3F3PSU.wav";var gl="./dawn-7YLXLD5O.wav";var vl="./dusk-22C7G5RY.wav";var xl="./mail1-34XQS6GT.wav";var Ml="./take-JZ3BE2XW.wav";var c0={joy:pl,sleep:ml,dawn:gl,dusk:vl,mail:xl,take:Ml},ji=matchMedia("(prefers-reduced-motion: reduce)"),Us=()=>new Date(Date.now()+9*36e5),l0=()=>{let r=Us().getUTCHours();return r>=5&&r<19};function h0(){try{let r=JSON.parse(localStorage.getItem("postpet.preview.panel.v1"))||{};if(r.letterAlert===!1)return!1;if(!r.quiet)return!0;let e=r.from??"22:00",t=r.to??"07:00",n=Us().toISOString().slice(11,16);return![e,t].every(i=>/^([01]\d|2[0-3]):[0-5]\d$/.test(i))||e===t?!1:e<t?n<e||n>=t:n>=t&&n<e}catch{return!1}}function yl(r){let e=new Map,t=new Set,n=new Set,i,s=!1,o,a,h,c=0,l=-1/0;function d(_){if(e.has(_))return e.get(_).pending;let x={};return e.set(_,x),x.pending=fetch(new URL(c0[_],import.meta.url)).then(async w=>{if(!w.ok)throw Error();let T=await w.arrayBuffer(),S=new DataView(T);if(S.getUint32(0)!==1380533830||S.getUint32(8)!==1463899717||S.getUint32(36)!==1684108385||S.getUint32(24,!0)!==48e3||S.getUint16(20,!0)!==1||S.getUint16(22,!0)!==1||S.getUint16(34,!0)!==16||S.getUint32(40,!0)!==T.byteLength-44)throw Error();x.pcm=new DataView(T,44)}).catch(()=>e.delete(_)),x.pending}function u(_){let x=e.get(_),{ctx:w}=r();if(!x||!w)return;if(x.buffer)return x.buffer;if(!x.pcm)return;let T=w.createBuffer(1,x.pcm.byteLength/2,48e3),S=T.getChannelData(0);for(let C=0;C<S.length;C++)S[C]=x.pcm.getInt16(C*2,!0)/32768;return x.pcm=null,x.buffer=T}function f(){let{ctx:_,audible:x}=r();return x&&_?.state==="running"&&document.hasFocus()&&!document.querySelector(".device.guest")}function p(_,x=!1){try{let{ctx:w,master:T}=r(),S=u(_);if(!S||!f())return;let C=w.createBufferSource(),E=w.createGain(),R={s:C,g:E,loop:x};return C.buffer=S,C.loop=x,C.connect(E),E.connect(T),x&&(E.gain.setValueAtTime(0,w.currentTime),E.gain.linearRampToValueAtTime(1,w.currentTime+.82)),C.onended=()=>{t.delete(R),C.disconnect(),E.disconnect()},C.start(w.currentTime),t.add(R),R}catch{}}function m(_,x=0){if(_)try{let{g:w,s:T}=_,S=T.context.currentTime;if(x){let C=w.gain.value;w.gain.cancelScheduledValues(S),w.gain.setValueAtTime(C,S),w.gain.linearRampToValueAtTime(0,S+x)}T.stop(x?S+x:0),x||(T.disconnect(),w.disconnect(),t.delete(_))}catch{}}function v(_=!0){c++,a=h=null,clearTimeout(o);for(let x of t)(_||!x.ending)&&(x.ending=!0,m(x,_?0:x.loop?.08:.01));for(let x of["dawn","dusk"])e.get(x)?.buffer&&e.delete(x)}let g=()=>i?.matches(".stage.open:not(.studio)")&&location.hash==="#room";function A(){v(!1),!(ji.matches||navigator.connection?.saveData||!r().audible)&&(a={},M())}function M(){if(!a||a.armed||!g()||!s)return;let _=a;_.armed=!0;async function x(){if(_!==a||!f()||!g()||!s||ji.matches)return;let w=l0()?"dawn":"dusk";if(_.key!==w){if(await d(w),_!==a||!f()||!g()||!s||ji.matches)return;let C=p(w,!0);if(m(_.item,.82),_.key&&e.delete(_.key),!C)return;_.item=C,_.key=w}let T=Us(),S=T.getUTCHours();T.setUTCHours(S<5?5:S<19?19:29,0,0,0),o=setTimeout(x,Math.max(1e3,T-Us()+50))}o=setTimeout(x,2e3)}function b(_){let x=_.target,w=_.detail;if(!x.matches?.(".hand-lcd")||!w)return;let T=new URL(location.href).searchParams.get("delivery");if(!["paper","lake","late"].includes(T))return;let S=T==="paper"?"paper":"lake";if(w.deliveryId!=="demo/"+(S==="paper"?0:1)+"/"+S||w.memoryId!==S||w.mediaId!==S+"/body"||w.revision!==1)return;if(["skip","cancel","completed","pedestal","feed"].includes(w.phase)){v(!1);return}if(!f()||ji.matches||!x.closest(".device.playing[open]:not(.guest)")||x.dataset.delivery!==w.phase)return;let C="take:"+w.deliveryId;w.phase==="enter"&&!n.has(C)?(v(!1),n.add(C),h=x,d("take")):w.phase==="handoff"&&h===x&&(h=null,x.querySelector("canvas.arrival-scene")?.getClientRects().length&&p("take"))}async function H(_){if(_?.type!=="received"||_.verified!==!0||_.incoming!==!0||_.liveArrival!==!0||_.thisDevice!==!0||_.osAlreadyAlerted!==!1||_.allowBell!==!0||_.reading!==!1||typeof _.deliveryId!="string"||!_.deliveryId.trim()||!_.current)return!1;let x="bell:"+_.deliveryId;if(n.has(x))return!1;n.add(x);let w=()=>f()&&!h&&!document.querySelector("dialog[open]")&&h0()&&_.current()===!0;try{let T=performance.now(),S=c;return T-l<8e3||!w()?!1:(l=T,await d("mail"),S===c&&performance.now()-T<250&&w()&&!!p("mail"))}catch{return!1}}function y(){i=document.querySelector(".stage");let _=document.querySelector("dialog.device");_&&new MutationObserver(()=>{(_.matches(".guest")||!_.open)&&v()}).observe(_,{attributes:!0,attributeFilter:["class","open"]}),i&&(new MutationObserver(()=>{a?.armed&&!g()?v(!1):M()}).observe(i,{attributes:!0,attributeFilter:["class"]}),new IntersectionObserver(([w])=>{s=w.intersectionRatio>=.65,!s&&a?.armed?v(!1):M()},{threshold:[.65]}).observe(i));let x=w=>{!w.isTrusted||w.composedPath().includes(i)||w.target.closest?.('header .switch [href="#room"]')||(a||h||t.size)&&v(!1)};for(let w of["pointerdown","click","focusin"])document.addEventListener(w,x,!0);document.addEventListener("postchi:delivery-visual",b),ji.addEventListener?.("change",()=>{ji.matches&&v()}),window.addEventListener("hashchange",()=>v())}return{enter:A,install:y,stop:v,received:H,warm:()=>{d("joy"),d("sleep")},answer:_=>u(_==="sleep"?"sleep":"joy")||u("joy")}}var bl="./l02-GDURGLU2.wav";var Fs={select_down:[0,3216],select_up:[3216,3936],select_edge_down:[7152,3216],select_edge_up:[10368,3936],enter_down:[14304,3216],enter_up:[17520,5136],enter_edge_down:[22656,3216],enter_edge_up:[25872,5136],back_down:[31008,3216],back_up:[34224,4272],back_edge_down:[38496,3216],back_edge_up:[41712,4272],boot:[45984,27360],menu:[73344,3840],paper:[77184,14640],voice:[91824,20448],on:[112272,5760],off:[118032,5328],tab:[123360,3744]};var Da="postchi.preview.effects.v1",f0=["select","enter","back"],Dn=!0,ei=35;function Al(){try{let r=JSON.parse(localStorage.getItem(Da));typeof r?.enabled=="boolean"&&(Dn=r.enabled),Number.isInteger(r?.volume)&&r.volume>=0&&r.volume<=100&&(ei=r.volume)}catch{}}Al();var ct,yn,Pr,La,Hl,Os=0,_l=!1,Ir=null,vi=null,wl=-1,Sl=-1/0,Tl=-1/0,Pa=new Map,Vs=new Set,ka=()=>window.AudioContext||window.webkitAudioContext,ti=()=>Dn&&ei>0&&!document.hidden,Lr=yl(()=>({ctx:ct,master:yn,audible:ti()}));function Cl(){La||Pr||!Dn||!ka()||(Lr.warm(),La=fetch(new URL(bl,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(r=>{if(!r||r.byteLength!==44+2*(Fs.tab[0]+Fs.tab[1]))return;let e=new DataView(r);e.getUint32(0)!==1380533830||e.getUint32(8)!==1463899717||e.getUint32(36)!==1684108385||e.getUint32(24,!0)!==48e3||e.getUint16(20,!0)!==1||e.getUint16(22,!0)!==1||e.getUint16(34,!0)!==16||(Pr=new DataView(r,44))}).catch(()=>{}))}function p0(r){if(r==="voice"||r==="sleep"){let e=Lr.answer(r);if(e)return e;r="voice"}if(!Pa.has(r)){let[e,t]=Fs[r],n=ct.createBuffer(1,t,48e3),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Pr.getInt16((e+s)*2,!0)/32768;Pa.set(r,n)}return Pa.get(r)}function Bs(){if(!(!ti()||!ka()))try{if(!ct||ct.state==="closed"){let r=ka();ct=new r,yn=ct.createGain(),yn.gain.value=ei/100,yn.connect(ct.destination),ct.onstatechange=()=>{ct.state!=="running"&&Zr()}}ct.state!=="running"&&(Hl=ct.resume()?.catch(()=>{}))}catch{}}function Rl(r=!1){for(let e of Vs)try{let t=ct.currentTime;r||e.g.gain.setTargetAtTime(0,t,.002),e.s.stop(r?0:t+.011)}catch{}Vs.clear()}function Zr(){Lr.stop(),Os++,vi=null,Ir=null,Rl(!0)}function kn(r,e=1,t=0,n=!1){if(!ti()||!ct||!yn)return!1;if(n||Os++,!Pr||ct.state!=="running"){let i=Os,s=performance.now();return Promise.all([La,Hl]).then(()=>{i===Os&&ti()&&Pr&&ct.state==="running"&&performance.now()-s<160&&El(r,e,t,n)}).catch(()=>{}),!0}return El(r,e,t,n)}function El(r,e,t,n){try{let i=p0(r);n||Rl();let s=ct.createBufferSource(),o=ct.createGain(),a={s,g:o};return s.buffer=i,o.gain.value=e,s.connect(o),o.connect(yn),s.onended=()=>{Vs.delete(a),s.disconnect(),o.disconnect()},s.start(ct.currentTime+t),Vs.add(a),!0}catch{return!1}}var zs,qe={ui(r,e="tab"){r.isTrusted&&zs?.(e)},get enabled(){return Dn},get volume(){return ei},configure(r,e){Dn=r,ei=Math.max(0,Math.min(100,Math.round(e)||0));try{localStorage.setItem(Da,JSON.stringify({enabled:Dn,volume:ei}))}catch{}ti()||Zr();try{yn&&yn.gain.setTargetAtTime(Dn?ei/100:0,ct.currentTime,.005),Dn&&(Cl(),Bs())}catch{}},begin(r,e,t){if(!ti())return;Bs();let n=performance.now(),i=r===wl&&n-Sl<240?.63:1;Sl=n,wl=r;let s=f0[r]+(Math.hypot(e,t)>.6?"_edge":""),o=kn(s+"_down",i);Ir={key:s,scale:i,started:o,time:ct?.currentTime||0}},end(r,e){let t=Ir;if(Ir=null,!r||!t)return;Bs();let n=(ct?.currentTime||0)-t.time,i=t.started?Math.max(0,(e?.027:.096)-n):0;kn(t.key+"_up",t.scale,i,t.started&&n<.067)},cancel(){Ir=null},menu(){kn("menu")},toggle(r){kn(r?"on":"off")},paper(){kn("paper")},hello(r=!1){let e=performance.now();e-Tl>=2200&&kn(r?"sleep":"voice",.76,.205,!0)&&(Tl=e)}};function Il(){try{Cl()}catch{}let r=a=>{a.isTrusted&&!a.repeat&&(a.type!=="pointerup"||a.isPrimary)&&Bs()};for(let a of["pointerup","touchend","keydown","click"])document.addEventListener(a,r,{capture:!0,passive:!0});zs=fl(kn),Lr.install(),window.addEventListener("storage",a=>{a.key===Da&&(Al(),ti()||Zr(),yn&&yn.gain.setTargetAtTime(Dn?ei/100:0,ct.currentTime,.005))});let e=new WeakSet,t=new WeakMap,n=document.querySelectorAll("header .switch a"),i=()=>document.querySelector("dialog.device.playing[open]");for(let a of["click","pointerup"])document.addEventListener(a,h=>{if(!h.isTrusted||!ti()||!h.target.closest)return;let c=h.target.closest("header .switch a");c&&a==="click"?vi=c.getAttribute("aria-current")==="true"?null:{a:c,at:performance.now()}:h.target.closest('#family nav button[aria-pressed="false"]')&&a==="click"?e.add(h):a==="click"&&h.target.closest(".inspect")&&document.querySelector(".stage.open")?t.set(h,location.hash):h.target.closest(".inspect,.stage")&&!i()&&e.add(h)},!0),document.addEventListener(a,h=>{if(t.has(h)&&t.get(h)!==location.hash&&zs(location.hash==="#cat"?"on":"off"),!e.has(h))return;let c=h.target.closest("#family nav button");if(c){c.getAttribute("aria-pressed")==="true"&&kn("tab");return}i()&&(_l?zs("on"):_l=kn("boot"))});let s=new MutationObserver(()=>{if(!(!vi||vi.a.getAttribute("aria-current")!=="true")){if(performance.now()-vi.at<1800){let a=vi.a.hash==="#room";qe.toggle(a),a&&Lr.enter()}vi=null}});n.forEach(a=>s.observe(a,{attributes:!0,attributeFilter:["aria-current"]}));function o(){Zr();try{ct?.suspend()?.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),window.addEventListener("pagehide",o),window.addEventListener("blur",Zr)}var Zl=`/* Inherit the original wallet's grid, ink, header, rhythm and back control. */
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
`;var g0={mail:["M0 3h17v1H0ZM0 4h1v1H0ZM16 4h1v1H16ZM0 5h3v1H0ZM14 5h3v1H14ZM0 6h4v1H0ZM13 6h4v1H13ZM0 7h1v1H0ZM3 7h3v1H3ZM11 7h3v1H11ZM16 7h1v1H16ZM0 8h1v1H0ZM4 8h3v1H4ZM10 8h3v1H10ZM16 8h1v1H16ZM0 9h1v1H0ZM6 9h2v1H6ZM9 9h2v1H9ZM16 9h1v1H16ZM0 10h1v1H0ZM7 10h3v1H7ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM16 12h1v1H16ZM0 13h1v1H0ZM16 13h1v1H16ZM0 14h17v1H0Z","M0 3h17v1H0ZM0 4h17v1H0ZM0 5h1v1H0ZM3 5h11v1H3ZM16 5h1v1H16ZM0 6h1v1H0ZM4 6h9v1H4ZM16 6h1v1H16ZM0 7h3v1H0ZM6 7h5v1H6ZM14 7h3v1H14ZM0 8h4v1H0ZM7 8h3v1H7ZM13 8h4v1H13ZM0 9h6v1H0ZM8 9h1v1H8ZM11 9h6v1H11ZM0 10h7v1H0ZM10 10h7v1H10ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h17v1H0ZM0 13h17v1H0ZM0 14h17v1H0Z"],book:["M0 2h5v1H0ZM12 2h5v1H12ZM0 3h1v1H0ZM5 3h3v1H5ZM9 3h3v1H9ZM16 3h1v1H16ZM0 4h1v1H0ZM8 4h1v1H8ZM16 4h1v1H16ZM0 5h1v1H0ZM8 5h1v1H8ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h1v1H0ZM8 7h1v1H8ZM16 7h1v1H16ZM0 8h1v1H0ZM8 8h1v1H8ZM16 8h1v1H16ZM0 9h1v1H0ZM8 9h1v1H8ZM16 9h1v1H16ZM0 10h1v1H0ZM8 10h1v1H8ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM8 12h1v1H8ZM16 12h1v1H16ZM0 13h5v1H0ZM8 13h1v1H8ZM12 13h5v1H12ZM5 14h7v1H5ZM8 15h1v1H8Z","M0 2h5v1H0ZM12 2h5v1H12ZM0 3h8v1H0ZM9 3h8v1H9ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h8v1H0ZM9 5h8v1H9ZM0 6h8v1H0ZM9 6h8v1H9ZM0 7h8v1H0ZM9 7h8v1H9ZM0 8h8v1H0ZM9 8h8v1H9ZM0 9h8v1H0ZM9 9h8v1H9ZM0 10h8v1H0ZM9 10h8v1H9ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h8v1H0ZM9 12h8v1H9ZM0 13h8v1H0ZM9 13h8v1H9ZM5 14h7v1H5ZM8 15h1v1H8Z"],heart:["M2 2h4v1H2ZM11 2h4v1H11ZM1 3h1v1H1ZM5 3h2v1H5ZM10 3h2v1H10ZM15 3h1v1H15ZM0 4h1v1H0ZM6 4h2v1H6ZM9 4h2v1H9ZM16 4h1v1H16ZM0 5h1v1H0ZM7 5h3v1H7ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h2v1H0ZM15 7h2v1H15ZM1 8h2v1H1ZM14 8h2v1H14ZM2 9h2v1H2ZM13 9h2v1H13ZM3 10h2v1H3ZM12 10h2v1H12ZM4 11h2v1H4ZM11 11h2v1H11ZM5 12h2v1H5ZM10 12h2v1H10ZM6 13h2v1H6ZM9 13h2v1H9ZM7 14h3v1H7ZM8 15h1v1H8Z","M2 2h4v1H2ZM11 2h4v1H11ZM1 3h6v1H1ZM10 3h6v1H10ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h17v1H0ZM0 6h17v1H0ZM0 7h17v1H0ZM1 8h15v1H1ZM2 9h13v1H2ZM3 10h11v1H3ZM4 11h9v1H4ZM5 12h7v1H5ZM6 13h5v1H6ZM7 14h3v1H7ZM8 15h1v1H8Z"],people:["M2 0h1v1H2ZM14 0h1v1H14ZM1 1h1v1H1ZM15 1h1v1H15ZM0 2h1v1H0ZM4 2h1v1H4ZM12 2h1v1H12ZM16 2h1v1H16ZM0 3h1v1H0ZM3 3h1v1H3ZM7 3h3v1H7ZM13 3h1v1H13ZM16 3h1v1H16ZM0 4h1v1H0ZM3 4h1v1H3ZM6 4h2v1H6ZM9 4h2v1H9ZM13 4h1v1H13ZM16 4h1v1H16ZM0 5h1v1H0ZM3 5h1v1H3ZM6 5h2v1H6ZM9 5h2v1H9ZM13 5h1v1H13ZM16 5h1v1H16ZM0 6h1v1H0ZM3 6h1v1H3ZM7 6h3v1H7ZM13 6h1v1H13ZM16 6h1v1H16ZM0 7h1v1H0ZM4 7h1v1H4ZM8 7h1v1H8ZM12 7h1v1H12ZM16 7h1v1H16ZM1 8h1v1H1ZM8 8h1v1H8ZM15 8h1v1H15ZM2 9h1v1H2ZM7 9h3v1H7ZM14 9h1v1H14ZM7 10h3v1H7ZM6 11h1v1H6ZM10 11h1v1H10ZM6 12h1v1H6ZM10 12h1v1H10ZM5 13h7v1H5ZM5 14h1v1H5ZM11 14h1v1H11ZM5 15h1v1H5ZM11 15h1v1H11ZM4 16h2v1H4ZM11 16h2v1H11Z","M2 0h2v1H2ZM13 0h2v1H13ZM1 1h2v1H1ZM14 1h2v1H14ZM0 2h2v1H0ZM4 2h2v1H4ZM11 2h2v1H11ZM15 2h2v1H15ZM0 3h2v1H0ZM3 3h2v1H3ZM7 3h3v1H7ZM12 3h2v1H12ZM15 3h2v1H15ZM0 4h2v1H0ZM3 4h2v1H3ZM6 4h5v1H6ZM12 4h2v1H12ZM15 4h2v1H15ZM0 5h2v1H0ZM3 5h2v1H3ZM6 5h5v1H6ZM12 5h2v1H12ZM15 5h2v1H15ZM0 6h2v1H0ZM3 6h2v1H3ZM7 6h3v1H7ZM12 6h2v1H12ZM15 6h2v1H15ZM0 7h2v1H0ZM4 7h2v1H4ZM8 7h1v1H8ZM11 7h2v1H11ZM15 7h2v1H15ZM1 8h2v1H1ZM8 8h1v1H8ZM14 8h2v1H14ZM2 9h2v1H2ZM7 9h3v1H7ZM13 9h2v1H13ZM7 10h3v1H7ZM6 11h5v1H6ZM6 12h5v1H6ZM5 13h7v1H5ZM5 14h7v1H5ZM5 15h7v1H5ZM4 16h9v1H4Z"],wallet:["M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h1v1H0ZM15 6h1v1H15ZM0 7h1v1H0ZM15 7h1v1H15ZM0 8h1v1H0ZM10 8h7v1H10ZM0 9h1v1H0ZM10 9h1v1H10ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h1v1H0ZM10 10h1v1H10ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h1v1H0ZM10 11h7v1H10ZM0 12h1v1H0ZM15 12h1v1H15ZM0 13h1v1H0ZM15 13h1v1H15ZM0 14h16v1H0Z","M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h10v1H0ZM16 8h1v1H16ZM0 9h10v1H0ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h10v1H0ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h10v1H0ZM16 11h1v1H16ZM0 12h16v1H0ZM0 13h16v1H0ZM0 14h16v1H0Z"]};function Gs(r){let[e,t]=g0[r];return'<svg aria-hidden="true" viewBox="0 0 17 17" shape-rendering="crispEdges"><path d="'+e+'"/><path d="'+t+'"/></svg>'}var Pl=`.playing .turn:has(.lcd-face:not([hidden])) .voice{visibility:hidden}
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
`;var x0={0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],",":[0,0,0,0,0,0,8,16],p:[0,0,30,17,17,30,16,16],t:[0,8,30,8,8,9,6]};function qs(r){let e=0,t="";for(let n of r)x0[n].forEach((i,s)=>{for(let o=0;o<5;o++)i&16>>o&&(t+="M"+(e+o)+" "+s+"h.94v.94h-.94Z")}),e+=n===","?3:6;return'<svg aria-hidden="true" viewBox="0 0 '+(e-1)+' 8" style="width:'+(e-1)+'em"><path d="'+t+'"/></svg>'}function Ll(r,e,t,n){let i=document.createElement("style");i.textContent=Pl,document.head.append(i);let s=document.createElement("div");s.hidden=!0,s.className="lcd-wallet lcd-face",r.append(s);let o;function a(){s.hidden||(o(),o=null,s.hidden=!0,s.replaceChildren())}function h(){if(!s.hidden)return;s.innerHTML='<div class="purse">'+t("wallet")+'<strong>おさいふ</strong></div><div class="amount" role="status"></div><button type="button" aria-label="メニューに戻る">'+t("back")+"もどる</button>";let c=s.querySelector(".amount"),l=s.querySelector("button");l.onclick=n,s.hidden=!1,o=e(d=>{let u=d.toLocaleString("ja-JP");c.innerHTML=qs(u)+qs("pt")+"<span>"+u+" pt</span>"})}return{open:h,close:a,get visible(){return!s.hidden}}}var xi={};var M0=[{id:1,name:"モコ",view:!0,finish:"cherry"},{id:2,name:"ルナ",invited:!0},{id:3,name:"ソラ",view:!0,finish:"stars"},{id:0,name:"Nebula",owner:!0}],kr=r=>r?.id===0?r.owner===!0:r?.view===!0,Mi=M0.filter(kr),Ws=r=>Mi.find(e=>e.id===r)?.finish;var Na=()=>Mi.filter(r=>r.id&&!r.owner&&!r.invited&&kr(r)),kl={mail:()=>[{name:"手紙を書く"}],heart:()=>[{name:"撫でる"}],book:()=>[2026,2027].map(r=>({year:r,name:r+"年"})),people:Na};function Dl({panel:r,pixel:e,body:t,back:n,proceed:i,inbox:s}){let o=document.createElement("style");o.textContent=Zl,document.head.append(o);let a=document.createElement("section");a.className="lcd-picker lcd-face",a.hidden=!0,r.append(a);let h,c,l,d,u,f;function p(){f=u=d=c=null,a.hidden=!0,a.replaceChildren()}function m(b){!c||u||c.length<2||(l=(l+c.length+b)%c.length,v())}function v(){let b=c[l];d.setAttribute("aria-label",b.name),b.year?d.innerHTML='<span class="lcd-year">'+qs(String(b.year))+"</span><span>年</span>":d.textContent=b.name,a.querySelector(".lcd-position").textContent=b.name+"　"+(l+1)+" / "+c.length}function g(){if(a.hidden||u)return;if(h==="heart"||h==="mail"){i(c[l].receive);return}let b=c[l],H=xi[h];if(typeof H!="function"||h==="people"&&!Na().some(x=>x.id===b.id)){n();return}let y=()=>{if(!(u!==y||a.hidden)){if(f=u=null,h==="people"&&!Na().some(x=>x.id===b.id)){n();return}d.focus({preventScroll:!0})}};u=y;let _=h==="people"?{demoId:b.id}:{year:b.year};h==="book"&&(_.onBack=x=>{u===y&&(f=x)},_.resume=()=>{!a.hidden&&!u&&c[l]===b&&g()});try{H({..._,panel:r,restore:y})}catch(x){throw y(),x}}function A([b,H],y){if(!kl[b]||(b==="book"||b==="people")&&typeof xi[b]!="function")return!1;if(h=b,c=kl[h](),h==="mail"&&s&&s.preload(),h==="mail"&&s&&c.unshift({name:s.title(),receive:!0}),!c.length||(l=y===void 0?0:c.findIndex(T=>(T.year??T.id)===y),l<0))return n(),!0;a.dataset.key=h,a.innerHTML='<div class="purse">'+(h==="people"?Gs(h):e(h))+"<strong>"+H+'</strong></div><div class="lcd-options" role="group"></div><button type="button" class="lcd-back" aria-label="メニューに戻る">'+e("back")+'もどる</button><span class="lcd-position" role="status"></span>';let _=a.querySelector(".lcd-options");_.setAttribute("aria-label",H);let x=T=>S=>{a.hidden||u||(S.isTrusted&&qe.menu(),T())};function w(T,S,C,E){let R=document.createElement("button");return R.type="button",R.className=S,R.setAttribute("aria-label",T),R.onclick=x(C),E&&(R.innerHTML=e(E)),_.append(R),R}return c.length>1&&w("前の候補","lcd-step",()=>m(-1),"back"),d=w(H,"lcd-action",g),c.length>1&&w("次の候補","lcd-step",()=>m(1),"next"),a.querySelector(".lcd-back").onclick=x(n),v(),a.hidden=!1,(y===void 0?t:d).focus({preventScroll:!0}),!0}function M(b){if(u){b===2&&f?.();return}b===2?n():b===0?m(1):g()}return{open:A,close:p,action:M,get visible(){return!a.hidden}}}var y0={cherry:{floor:[15758455,16767682,16773033],wall:[16772571,15230325,13783127],seat:[3771269,5356462,9498066,16730723],desk:[15306357,16762772,16773862],plant:[2918523,5817750,9098358],shelf:[13524312,16749941]},stars:{floor:[2703240,7445462,9418980],wall:[4675493,5203394,8693225],seat:[12741938,16095303,16762466,4615353],desk:[3692186,6863055,11924474],plant:[3166904,5735647,7260904],shelf:[3163011,6729161]}};function Nl({tile:r,left:e,right:t,shelf:n,couch:i,desk:s,plant:o,group:a,ball:h,tube:c,box:l}){let d=[];function u(g,A,M){g.traverse(({form:b})=>{if(!b)return;let H=M.indexOf(b.col);H>=0&&d.push({form:b,slot:A,index:H,original:b.col})})}u(r,"floor",[16351941,16750278,16756441]);for(let g of[e,t])u(g,"wall",[16767981,15434689,14385595,16760031,14189765,16754644]);u(n,"shelf",[13588376,16755924]),u(i,"seat",[15160727,16082590,16746676,16772538,16744624,16751300,13587357]),u(s,"desk",[14844866,16755418,16767983,15699649,16758486]),u(o,"plant",[11573990,9476325,9073100]);let f=a(n,-.27,2.07,0);for(let g of[-1,1])h(f,g*.17,.15,0,.17,.16,.17,15216200,.64),c(f,[[g*.17,.27,0],[g*.13,.46,0],[0,.62,0]],.024,2386262);h(f,.16,.58,0,.19,.075,.044,3250529).rotation.z=-.3;let p=a(n,-.25,2.07,0);for(let g of[-1,1])l(p,.13*g,.18,0,.056,.42,.06,16760667).rotation.z=.65*g;let m=a(p,0,.48,0);m.rotation.z=-.46,l(m,0,0,0,.83,.23,.24,16770477,.08),l(m,-.39,0,0,.16,.31,.31,2640531,.07),l(m,.48,0,0,.2,.13,.14,4215450,.04);let v=a(e,-.06,2.66,.16);for(let g=0;g<4;g++)l(v,0,0,0,.49,.065,.065,16764239,.025).rotation.z=g*Math.PI/4;return g=>{let A=y0[g];f.visible=g==="cherry",p.visible=v.visible=g==="stars";for(let{form:M,slot:b,index:H,original:y}of d){let _=A?.[b];M.base=_?_[H%_.length]:y}}}var Qi={mail:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h6v1H0ZM10 5h6v1H10ZM0 6h2v1H0ZM3 6h4v1H3ZM9 6h4v1H9ZM14 6h2v1H14ZM0 7h2v1H0ZM5 7h6v1H5ZM14 7h2v1H14ZM0 8h2v1H0ZM6 8h4v1H6ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM14 10h2v1H14ZM0 11h2v1H0ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M2 4h20v1H2ZM1 5h22v1H1ZM1 6h5v1H1ZM18 6h5v1H18ZM1 7h2v1H1ZM4 7h3v1H4ZM17 7h3v1H17ZM21 7h2v1H21ZM1 8h2v1H1ZM5 8h4v1H5ZM15 8h4v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM6 9h4v1H6ZM14 9h4v1H14ZM21 9h2v1H21ZM1 10h2v1H1ZM8 10h3v1H8ZM13 10h3v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM9 11h6v1H9ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM21 13h2v1H21ZM1 14h2v1H1ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h2v1H1ZM21 17h2v1H21ZM1 18h22v1H1ZM2 19h20v1H2Z",name:"お手紙",line:"M2 4H22V20H2ZM2 5L12 13 22 5"},home:{16:"M6 1h4v1H6ZM5 2h6v1H5ZM4 3h3v1H4ZM9 3h3v1H9ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM12 6h3v1H12ZM0 7h4v1H0ZM12 7h4v1H12ZM0 8h4v1H0ZM12 8h4v1H12ZM2 9h2v1H2ZM6 9h4v1H6ZM12 9h2v1H12ZM2 10h2v1H2ZM6 10h4v1H6ZM12 10h2v1H12ZM2 11h2v1H2ZM6 11h4v1H6ZM12 11h2v1H12ZM2 12h2v1H2ZM6 12h4v1H6ZM12 12h2v1H12ZM2 13h12v1H2ZM2 14h12v1H2Z",24:"M10 2h4v1H10ZM9 3h6v1H9ZM8 4h3v1H8ZM13 4h3v1H13ZM7 5h3v1H7ZM14 5h3v1H14ZM5 6h4v1H5ZM15 6h4v1H15ZM4 7h4v1H4ZM16 7h4v1H16ZM3 8h3v1H3ZM18 8h3v1H18ZM2 9h4v1H2ZM18 9h4v1H18ZM1 10h5v1H1ZM18 10h5v1H18ZM1 11h2v1H1ZM4 11h2v1H4ZM18 11h2v1H18ZM21 11h2v1H21ZM4 12h2v1H4ZM18 12h2v1H18ZM4 13h2v1H4ZM9 13h6v1H9ZM18 13h2v1H18ZM4 14h2v1H4ZM9 14h6v1H9ZM18 14h2v1H18ZM4 15h2v1H4ZM9 15h2v1H9ZM13 15h2v1H13ZM18 15h2v1H18ZM4 16h2v1H4ZM9 16h2v1H9ZM13 16h2v1H13ZM18 16h2v1H18ZM4 17h2v1H4ZM9 17h2v1H9ZM13 17h2v1H13ZM18 17h2v1H18ZM4 18h2v1H4ZM9 18h2v1H9ZM13 18h2v1H13ZM18 18h2v1H18ZM4 19h2v1H4ZM9 19h2v1H9ZM13 19h2v1H13ZM18 19h2v1H18ZM4 20h7v1H4ZM13 20h7v1H13ZM4 21h7v1H4ZM13 21h7v1H13Z",name:"ホーム",line:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8"},date:{16:"M3 0h2v1H3ZM11 0h2v1H11ZM3 1h2v1H3ZM11 1h2v1H11ZM1 2h14v1H1ZM0 3h16v1H0ZM0 4h2v1H0ZM3 4h2v1H3ZM11 4h2v1H11ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h2v1H0ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h2v1H3ZM7 10h2v1H7ZM11 10h2v1H11ZM14 10h2v1H14ZM0 11h2v1H0ZM3 11h2v1H3ZM7 11h2v1H7ZM11 11h2v1H11ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h2v1H0ZM14 13h2v1H14ZM0 14h16v1H0ZM1 15h14v1H1Z",24:"M6 1h2v1H6ZM16 1h2v1H16ZM6 2h2v1H6ZM16 2h2v1H16ZM6 3h2v1H6ZM16 3h2v1H16ZM3 4h18v1H3ZM2 5h20v1H2ZM2 6h2v1H2ZM6 6h2v1H6ZM16 6h2v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM6 7h2v1H6ZM16 7h2v1H16ZM20 7h2v1H20ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h20v1H2ZM2 10h20v1H2ZM2 11h2v1H2ZM20 11h2v1H20ZM2 12h2v1H2ZM6 12h2v1H6ZM10 12h2v1H10ZM14 12h2v1H14ZM20 12h2v1H20ZM2 13h2v1H2ZM6 13h2v1H6ZM10 13h2v1H10ZM14 13h2v1H14ZM20 13h2v1H20ZM2 14h2v1H2ZM20 14h2v1H20ZM2 15h2v1H2ZM20 15h2v1H20ZM2 16h2v1H2ZM6 16h2v1H6ZM10 16h2v1H10ZM14 16h2v1H14ZM20 16h2v1H20ZM2 17h2v1H2ZM6 17h2v1H6ZM10 17h2v1H10ZM14 17h2v1H14ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h2v1H2ZM20 19h2v1H20ZM2 20h20v1H2ZM3 21h18v1H3Z",name:"イベント",line:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"},heart:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h3v1H0ZM6 4h4v1H6ZM13 4h3v1H13ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM14 7h2v1H14ZM0 8h3v1H0ZM13 8h3v1H13ZM1 9h3v1H1ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h3v1H4ZM9 12h3v1H9ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h3v1H2ZM9 5h6v1H9ZM19 5h3v1H19ZM1 6h3v1H1ZM10 6h4v1H10ZM20 6h3v1H20ZM1 7h2v1H1ZM11 7h2v1H11ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h2v1H1ZM21 9h2v1H21ZM1 10h2v1H1ZM21 10h2v1H21ZM1 11h3v1H1ZM20 11h3v1H20ZM2 12h3v1H2ZM19 12h3v1H19ZM3 13h3v1H3ZM18 13h3v1H18ZM4 14h3v1H4ZM17 14h3v1H17ZM5 15h3v1H5ZM16 15h3v1H16ZM6 16h3v1H6ZM15 16h3v1H15ZM7 17h3v1H7ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},like:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h16v1H0ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h16v1H0ZM1 9h14v1H1ZM2 10h12v1H2ZM3 11h10v1H3ZM4 12h8v1H4ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h20v1H2ZM1 6h22v1H1ZM1 7h22v1H1ZM1 8h22v1H1ZM1 9h22v1H1ZM1 10h22v1H1ZM1 11h22v1H1ZM2 12h20v1H2ZM3 13h18v1H3ZM4 14h16v1H4ZM5 15h14v1H5ZM6 16h12v1H6ZM7 17h10v1H7ZM8 18h8v1H8ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート済み",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},device:{16:"M11 0h2v1H11ZM10 1h3v1H10ZM9 2h3v1H9ZM5 3h6v1H5ZM4 4h8v1H4ZM3 5h3v1H3ZM10 5h3v1H10ZM2 6h3v1H2ZM11 6h3v1H11ZM2 7h2v1H2ZM5 7h6v1H5ZM12 7h2v1H12ZM2 8h2v1H2ZM5 8h6v1H5ZM12 8h3v1H12ZM1 9h3v1H1ZM5 9h6v1H5ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h2v1H1ZM13 11h2v1H13ZM1 12h2v1H1ZM5 12h1v1H5ZM7 12h1v1H7ZM9 12h1v1H9ZM13 12h2v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M15 0h3v1H15ZM15 1h3v1H15ZM14 2h4v1H14ZM13 3h3v1H13ZM8 4h8v1H8ZM7 5h10v1H7ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM4 9h2v1H4ZM7 9h10v1H7ZM18 9h2v1H18ZM3 10h3v1H3ZM7 10h10v1H7ZM18 10h3v1H18ZM3 11h2v1H3ZM7 11h2v1H7ZM15 11h2v1H15ZM19 11h2v1H19ZM3 12h2v1H3ZM7 12h2v1H7ZM15 12h2v1H15ZM19 12h2v1H19ZM2 13h3v1H2ZM7 13h2v1H7ZM15 13h2v1H15ZM19 13h3v1H19ZM2 14h2v1H2ZM7 14h10v1H7ZM20 14h2v1H20ZM2 15h2v1H2ZM7 15h10v1H7ZM20 15h2v1H20ZM2 16h2v1H2ZM20 16h2v1H20ZM2 17h2v1H2ZM7 17h2v1H7ZM11 17h2v1H11ZM15 17h2v1H15ZM20 17h2v1H20ZM2 18h3v1H2ZM7 18h2v1H7ZM11 18h2v1H11ZM15 18h2v1H15ZM19 18h3v1H19ZM3 19h3v1H3ZM18 19h3v1H18ZM4 20h3v1H4ZM17 20h3v1H17ZM5 21h14v1H5ZM6 22h12v1H6Z",name:"端末",line:"M12 4C7 4 3 12 4 17c1 7 15 7 16 0 1-5-3-13-8-13Zm1 0 2-2 M8 9h8v6H8Z M9 18h.1m3 0h.1m3 0h.1"},room:{16:"M7 0h2v1H7ZM5 1h6v1H5ZM3 2h10v1H3ZM1 3h5v1H1ZM10 3h5v1H10ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h4v1H0ZM12 5h4v1H12ZM0 6h6v1H0ZM10 6h6v1H10ZM0 7h2v1H0ZM3 7h10v1H3ZM14 7h2v1H14ZM0 8h2v1H0ZM5 8h6v1H5ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h4v1H0ZM7 11h2v1H7ZM12 11h4v1H12ZM1 12h5v1H1ZM7 12h2v1H7ZM10 12h5v1H10ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 1h2v1H11ZM9 2h6v1H9ZM7 3h10v1H7ZM5 4h5v1H5ZM11 4h2v1H11ZM14 4h5v1H14ZM3 5h5v1H3ZM11 5h2v1H11ZM16 5h5v1H16ZM1 6h5v1H1ZM11 6h2v1H11ZM18 6h5v1H18ZM1 7h4v1H1ZM19 7h4v1H19ZM1 8h6v1H1ZM17 8h6v1H17ZM1 9h2v1H1ZM4 9h5v1H4ZM15 9h5v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM6 10h5v1H6ZM13 10h5v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM8 11h8v1H8ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h4v1H1ZM11 17h2v1H11ZM19 17h4v1H19ZM2 18h5v1H2ZM11 18h2v1H11ZM17 18h5v1H17ZM4 19h5v1H4ZM11 19h2v1H11ZM15 19h5v1H15ZM6 20h12v1H6ZM8 21h8v1H8ZM10 22h4v1H10Z",name:"部屋",line:"M2 8 12 3l10 5v9l-10 5-10-5zM2 8l10 5 10-5M12 13v9m0-19v5"},settings:{16:"M3 2h4v1H3ZM2 3h6v1H2ZM0 4h4v1H0ZM6 4h10v1H6ZM0 5h4v1H0ZM6 5h10v1H6ZM2 6h6v1H2ZM3 7h4v1H3ZM9 8h4v1H9ZM8 9h6v1H8ZM0 10h10v1H0ZM12 10h4v1H12ZM0 11h10v1H0ZM12 11h4v1H12ZM8 12h6v1H8ZM9 13h4v1H9Z",24:"M6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM1 6h5v1H1ZM10 6h13v1H10ZM1 7h5v1H1ZM10 7h13v1H10ZM4 8h3v1H4ZM9 8h3v1H9ZM5 9h6v1H5ZM6 10h4v1H6ZM14 13h4v1H14ZM13 14h6v1H13ZM12 15h3v1H12ZM17 15h3v1H17ZM1 16h13v1H1ZM18 16h5v1H18ZM1 17h13v1H1ZM18 17h5v1H18ZM12 18h3v1H12ZM17 18h3v1H17ZM13 19h6v1H13ZM14 20h4v1H14Z",name:"設定",line:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0"},cat:{16:"M3 1h3v1H3ZM10 1h3v1H10ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h5v1H2ZM9 3h5v1H9ZM2 4h2v1H2ZM5 4h2v1H5ZM9 4h2v1H9ZM12 4h2v1H12ZM2 5h2v1H2ZM5 5h6v1H5ZM12 5h3v1H12ZM1 6h3v1H1ZM6 6h4v1H6ZM13 6h2v1H13ZM1 7h2v1H1ZM6 7h4v1H6ZM13 7h2v1H13ZM0 8h3v1H0ZM13 8h3v1H13ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM4 10h2v1H4ZM10 10h2v1H10ZM14 10h2v1H14ZM0 11h2v1H0ZM4 11h2v1H4ZM10 11h2v1H10ZM14 11h2v1H14ZM0 12h3v1H0ZM13 12h3v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M5 1h4v1H5ZM15 1h4v1H15ZM5 2h5v1H5ZM15 2h4v1H15ZM4 3h3v1H4ZM8 3h2v1H8ZM14 3h6v1H14ZM4 4h2v1H4ZM8 4h3v1H8ZM14 4h2v1H14ZM18 4h2v1H18ZM4 5h2v1H4ZM9 5h2v1H9ZM13 5h3v1H13ZM18 5h2v1H18ZM4 6h2v1H4ZM9 6h3v1H9ZM13 6h2v1H13ZM18 6h2v1H18ZM3 7h3v1H3ZM10 7h5v1H10ZM18 7h3v1H18ZM3 8h2v1H3ZM10 8h4v1H10ZM19 8h2v1H19ZM3 9h2v1H3ZM19 9h3v1H19ZM2 10h3v1H2ZM20 10h2v1H20ZM2 11h2v1H2ZM20 11h3v1H20ZM1 12h3v1H1ZM21 12h2v1H21ZM1 13h2v1H1ZM6 13h3v1H6ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h3v1H6ZM15 14h3v1H15ZM21 14h2v1H21ZM1 15h2v1H1ZM6 15h3v1H6ZM15 15h3v1H15ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h3v1H1ZM10 17h1v1H10ZM12 17h1v1H12ZM14 17h1v1H14ZM20 17h3v1H20ZM2 18h3v1H2ZM11 18h1v1H11ZM13 18h1v1H13ZM19 18h3v1H19ZM3 19h4v1H3ZM17 19h4v1H17ZM4 20h16v1H4ZM6 21h12v1H6Z",name:"Nebula",line:"M2 14 5 3Q6 1 8 4L11 9H13L16 4Q18 1 19 3L22 14Q24 22 12 22T2 14ZM7 15v1m10-1v1"},people:{16:"M3 1h5v1H3ZM2 2h7v1H2ZM10 2h3v1H10ZM2 3h2v1H2ZM7 3h2v1H7ZM10 3h4v1H10ZM2 4h2v1H2ZM7 4h2v1H7ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h7v1H2ZM10 6h4v1H10ZM3 7h5v1H3ZM10 7h3v1H10ZM3 8h5v1H3ZM11 8h2v1H11ZM2 9h7v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM7 10h3v1H7ZM12 10h3v1H12ZM0 11h3v1H0ZM8 11h3v1H8ZM13 11h3v1H13ZM0 12h2v1H0ZM9 12h2v1H9ZM14 12h2v1H14ZM0 13h11v1H0ZM12 13h4v1H12ZM0 14h11v1H0ZM12 14h4v1H12Z",24:"M6 2h5v1H6ZM5 3h7v1H5ZM15 3h4v1H15ZM4 4h3v1H4ZM10 4h3v1H10ZM15 4h5v1H15ZM4 5h2v1H4ZM11 5h2v1H11ZM18 5h3v1H18ZM4 6h2v1H4ZM11 6h2v1H11ZM19 6h2v1H19ZM4 7h2v1H4ZM11 7h2v1H11ZM19 7h2v1H19ZM4 8h2v1H4ZM11 8h2v1H11ZM19 8h2v1H19ZM4 9h3v1H4ZM10 9h3v1H10ZM18 9h3v1H18ZM5 10h7v1H5ZM15 10h5v1H15ZM6 11h5v1H6ZM15 11h4v1H15ZM5 13h7v1H5ZM16 13h4v1H16ZM4 14h9v1H4ZM16 14h5v1H16ZM3 15h3v1H3ZM11 15h3v1H11ZM19 15h3v1H19ZM2 16h3v1H2ZM12 16h3v1H12ZM20 16h3v1H20ZM1 17h3v1H1ZM13 17h3v1H13ZM21 17h2v1H21ZM1 18h2v1H1ZM14 18h2v1H14ZM21 18h2v1H21ZM1 19h2v1H1ZM14 19h2v1H14ZM21 19h2v1H21ZM1 20h15v1H1ZM18 20h5v1H18ZM1 21h15v1H1ZM18 21h5v1H18Z",name:"家族",line:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4"},user:{16:"M6 0h4v1H6ZM5 1h6v1H5ZM4 2h3v1H4ZM9 2h3v1H9ZM4 3h2v1H4ZM10 3h2v1H10ZM4 4h2v1H4ZM10 4h2v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM4 9h8v1H4ZM3 10h10v1H3ZM2 11h3v1H2ZM11 11h3v1H11ZM1 12h3v1H1ZM12 12h3v1H12ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM1 15h14v1H1Z",24:"M10 1h4v1H10ZM9 2h6v1H9ZM8 3h3v1H8ZM13 3h3v1H13ZM7 4h3v1H7ZM14 4h3v1H14ZM7 5h2v1H7ZM15 5h2v1H15ZM7 6h2v1H7ZM15 6h2v1H15ZM7 7h2v1H7ZM15 7h2v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM7 13h10v1H7ZM6 14h12v1H6ZM5 15h3v1H5ZM16 15h3v1H16ZM4 16h3v1H4ZM17 16h3v1H17ZM3 17h3v1H3ZM18 17h3v1H18ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM3 21h18v1H3Z",name:"プロフィール",line:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"},pin:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h3v1H2ZM11 3h3v1H11ZM2 4h2v1H2ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM12 7h2v1H12ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h2v1H3ZM11 9h2v1H11ZM3 10h3v1H3ZM10 10h3v1H10ZM4 11h3v1H4ZM9 11h3v1H9ZM5 12h6v1H5ZM6 13h4v1H6ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M8 1h8v1H8ZM7 2h10v1H7ZM6 3h3v1H6ZM15 3h3v1H15ZM5 4h3v1H5ZM16 4h3v1H16ZM4 5h3v1H4ZM17 5h3v1H17ZM4 6h2v1H4ZM10 6h4v1H10ZM18 6h2v1H18ZM4 7h2v1H4ZM9 7h6v1H9ZM18 7h2v1H18ZM4 8h2v1H4ZM9 8h2v1H9ZM13 8h2v1H13ZM18 8h2v1H18ZM4 9h2v1H4ZM9 9h2v1H9ZM13 9h2v1H13ZM18 9h2v1H18ZM4 10h2v1H4ZM9 10h6v1H9ZM18 10h2v1H18ZM4 11h2v1H4ZM10 11h4v1H10ZM18 11h2v1H18ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM5 14h3v1H5ZM16 14h3v1H16ZM6 15h3v1H6ZM15 15h3v1H15ZM7 16h3v1H7ZM15 16h2v1H15ZM8 17h2v1H8ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM10 21h4v1H10ZM11 22h2v1H11Z",name:"場所",line:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},train:{16:"M5 0h6v1H5ZM2 1h12v1H2ZM1 2h14v1H1ZM1 3h2v1H1ZM13 3h2v1H13ZM1 4h2v1H1ZM13 4h2v1H13ZM1 5h2v1H1ZM5 5h6v1H5ZM13 5h2v1H13ZM1 6h2v1H1ZM5 6h6v1H5ZM13 6h2v1H13ZM1 7h2v1H1ZM13 7h2v1H13ZM1 8h2v1H1ZM4 8h2v1H4ZM10 8h2v1H10ZM13 8h2v1H13ZM1 9h2v1H1ZM4 9h2v1H4ZM10 9h2v1H10ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h14v1H1ZM2 12h12v1H2ZM2 13h3v1H2ZM11 13h3v1H11ZM1 14h3v1H1ZM12 14h3v1H12ZM1 15h2v1H1ZM13 15h2v1H13Z",24:"M8 0h8v1H8ZM8 1h8v1H8ZM5 2h14v1H5ZM4 3h16v1H4ZM3 4h3v1H3ZM18 4h3v1H18ZM3 5h2v1H3ZM6 5h12v1H6ZM19 5h2v1H19ZM3 6h2v1H3ZM6 6h12v1H6ZM19 6h2v1H19ZM3 7h2v1H3ZM6 7h2v1H6ZM16 7h2v1H16ZM19 7h2v1H19ZM3 8h2v1H3ZM6 8h2v1H6ZM16 8h2v1H16ZM19 8h2v1H19ZM3 9h2v1H3ZM6 9h2v1H6ZM16 9h2v1H16ZM19 9h2v1H19ZM3 10h2v1H3ZM6 10h12v1H6ZM19 10h2v1H19ZM3 11h2v1H3ZM6 11h12v1H6ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM6 13h2v1H6ZM16 13h2v1H16ZM19 13h2v1H19ZM3 14h2v1H3ZM6 14h2v1H6ZM16 14h2v1H16ZM19 14h2v1H19ZM3 15h2v1H3ZM19 15h2v1H19ZM3 16h3v1H3ZM18 16h3v1H18ZM4 17h16v1H4ZM5 18h14v1H5ZM5 19h3v1H5ZM16 19h3v1H16ZM4 20h3v1H4ZM17 20h3v1H17ZM3 21h3v1H3ZM18 21h3v1H18ZM3 22h2v1H3ZM19 22h2v1H19Z",name:"最寄り駅",line:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3"},wallet:{16:"M2 1h11v1H2ZM1 2h12v1H1ZM0 3h3v1H0ZM11 3h2v1H11ZM0 4h15v1H0ZM0 5h16v1H0ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM9 7h7v1H9ZM0 8h2v1H0ZM9 8h7v1H9ZM0 9h2v1H0ZM9 9h2v1H9ZM14 9h2v1H14ZM0 10h2v1H0ZM9 10h7v1H9ZM0 11h2v1H0ZM9 11h7v1H9ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM1 14h14v1H1Z",24:"M4 3h14v1H4ZM3 4h15v1H3ZM2 5h3v1H2ZM16 5h2v1H16ZM2 6h19v1H2ZM2 7h20v1H2ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h2v1H2ZM20 9h2v1H20ZM2 10h2v1H2ZM14 10h8v1H14ZM2 11h2v1H2ZM13 11h9v1H13ZM2 12h2v1H2ZM13 12h2v1H13ZM16 12h2v1H16ZM20 12h2v1H20ZM2 13h2v1H2ZM13 13h2v1H13ZM16 13h2v1H16ZM20 13h2v1H20ZM2 14h2v1H2ZM13 14h2v1H13ZM20 14h2v1H20ZM2 15h2v1H2ZM13 15h9v1H13ZM2 16h2v1H2ZM14 16h8v1H14ZM2 17h2v1H2ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h20v1H2ZM3 20h18v1H3Z",name:"料金",line:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"},ticket:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h2v1H0ZM9 4h2v1H9ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h4v1H0ZM12 6h4v1H12ZM1 7h3v1H1ZM9 7h2v1H9ZM12 7h3v1H12ZM2 8h2v1H2ZM9 8h2v1H9ZM12 8h2v1H12ZM0 9h4v1H0ZM12 9h4v1H12ZM0 10h3v1H0ZM13 10h3v1H13ZM0 11h2v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M1 4h22v1H1ZM1 5h22v1H1ZM1 6h2v1H1ZM14 6h2v1H14ZM21 6h2v1H21ZM1 7h2v1H1ZM14 7h2v1H14ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h4v1H1ZM19 9h4v1H19ZM2 10h4v1H2ZM14 10h2v1H14ZM18 10h4v1H18ZM4 11h2v1H4ZM14 11h2v1H14ZM18 11h2v1H18ZM4 12h2v1H4ZM14 12h2v1H14ZM18 12h2v1H18ZM2 13h4v1H2ZM18 13h4v1H18ZM1 14h4v1H1ZM19 14h4v1H19ZM1 15h2v1H1ZM14 15h2v1H14ZM21 15h2v1H21ZM1 16h2v1H1ZM14 16h2v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM14 17h2v1H14ZM21 17h2v1H21ZM1 18h22v1H1ZM1 19h22v1H1Z",name:"チケット",line:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"},bell:{16:"M7 0h2v1H7ZM7 1h2v1H7ZM5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM3 5h2v1H3ZM11 5h2v1H11ZM3 6h2v1H3ZM11 6h2v1H11ZM3 7h2v1H3ZM11 7h2v1H11ZM3 8h2v1H3ZM11 8h2v1H11ZM2 9h3v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM12 10h3v1H12ZM1 11h14v1H1ZM1 12h14v1H1ZM6 14h4v1H6ZM6 15h4v1H6Z",24:"M11 1h2v1H11ZM11 2h2v1H11ZM9 3h6v1H9ZM8 4h8v1H8ZM7 5h3v1H7ZM14 5h3v1H14ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM17 9h2v1H17ZM5 10h2v1H5ZM17 10h2v1H17ZM5 11h2v1H5ZM17 11h2v1H17ZM5 12h2v1H5ZM17 12h2v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM4 14h3v1H4ZM17 14h3v1H17ZM3 15h3v1H3ZM18 15h3v1H18ZM3 16h2v1H3ZM19 16h2v1H19ZM3 17h18v1H3ZM3 18h18v1H3ZM9 20h2v1H9ZM13 20h2v1H13ZM9 21h6v1H9ZM10 22h4v1H10Z",name:"お知らせ",line:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5"},sharing:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM3 3h2v1H3ZM11 3h2v1H11ZM3 4h2v1H3ZM11 4h2v1H11ZM3 5h2v1H3ZM11 5h2v1H11ZM2 6h12v1H2ZM1 7h14v1H1ZM1 8h2v1H1ZM13 8h2v1H13ZM1 9h2v1H1ZM7 9h2v1H7ZM13 9h2v1H13ZM1 10h2v1H1ZM7 10h2v1H7ZM13 10h2v1H13ZM1 11h2v1H1ZM7 11h2v1H7ZM13 11h2v1H13ZM1 12h2v1H1ZM7 12h2v1H7ZM13 12h2v1H13ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM2 15h12v1H2Z",24:"M9 2h6v1H9ZM8 3h8v1H8ZM7 4h3v1H7ZM14 4h3v1H14ZM6 5h3v1H6ZM15 5h3v1H15ZM6 6h2v1H6ZM16 6h2v1H16ZM6 7h2v1H6ZM16 7h2v1H16ZM6 8h2v1H6ZM16 8h2v1H16ZM4 9h16v1H4ZM3 10h18v1H3ZM3 11h2v1H3ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM11 13h2v1H11ZM19 13h2v1H19ZM3 14h2v1H3ZM11 14h2v1H11ZM19 14h2v1H19ZM3 15h2v1H3ZM11 15h2v1H11ZM19 15h2v1H19ZM3 16h2v1H3ZM11 16h2v1H11ZM19 16h2v1H19ZM3 17h2v1H3ZM11 17h2v1H11ZM19 17h2v1H19ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM4 21h16v1H4Z",name:"共有とプライバシー",line:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2"},photo:{16:"M0 1h16v1H0ZM0 2h16v1H0ZM0 3h2v1H0ZM14 3h2v1H14ZM0 4h2v1H0ZM10 4h2v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM10 5h2v1H10ZM14 5h2v1H14ZM0 6h2v1H0ZM5 6h2v1H5ZM14 6h2v1H14ZM0 7h2v1H0ZM4 7h4v1H4ZM11 7h2v1H11ZM14 7h2v1H14ZM0 8h2v1H0ZM3 8h13v1H3ZM0 9h5v1H0ZM7 9h9v1H7ZM0 10h4v1H0ZM8 10h3v1H8ZM13 10h3v1H13ZM0 11h3v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM0 14h16v1H0Z",24:"M2 3h20v1H2ZM1 4h22v1H1ZM1 5h2v1H1ZM21 5h2v1H21ZM1 6h2v1H1ZM21 6h2v1H21ZM1 7h2v1H1ZM15 7h3v1H15ZM21 7h2v1H21ZM1 8h2v1H1ZM15 8h3v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM8 9h2v1H8ZM15 9h3v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM7 10h4v1H7ZM17 10h2v1H17ZM21 10h2v1H21ZM1 11h2v1H1ZM6 11h6v1H6ZM16 11h4v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM5 12h3v1H5ZM10 12h3v1H10ZM15 12h8v1H15ZM1 13h2v1H1ZM4 13h3v1H4ZM11 13h6v1H11ZM19 13h4v1H19ZM1 14h5v1H1ZM12 14h4v1H12ZM20 14h3v1H20ZM1 15h4v1H1ZM13 15h3v1H13ZM21 15h2v1H21ZM1 16h3v1H1ZM14 16h3v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM15 17h2v1H15ZM21 17h2v1H21ZM1 18h2v1H1ZM21 18h2v1H21ZM1 19h22v1H1ZM2 20h20v1H2Z",name:"写真",line:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},book:{16:"M0 2h6v1H0ZM10 2h6v1H10ZM0 3h16v1H0ZM0 4h2v1H0ZM5 4h6v1H5ZM14 4h2v1H14ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM7 6h2v1H7ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h2v1H7ZM14 7h2v1H14ZM0 8h2v1H0ZM7 8h2v1H7ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h2v1H0ZM7 11h2v1H7ZM14 11h2v1H14ZM0 12h6v1H0ZM7 12h2v1H7ZM10 12h6v1H10ZM0 13h16v1H0ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M1 4h8v1H1ZM15 4h8v1H15ZM1 5h10v1H1ZM13 5h10v1H13ZM1 6h2v1H1ZM8 6h8v1H8ZM21 6h2v1H21ZM1 7h2v1H1ZM10 7h4v1H10ZM21 7h2v1H21ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h2v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h2v1H1ZM11 17h2v1H11ZM21 17h2v1H21ZM1 18h8v1H1ZM11 18h2v1H11ZM15 18h8v1H15ZM1 19h22v1H1ZM8 20h8v1H8ZM10 21h4v1H10Z",name:"取扱説明書",line:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},chat:{16:"M1 1h11v1H1ZM0 2h12v1H0ZM0 3h2v1H0ZM10 3h2v1H10ZM0 4h2v1H0ZM10 4h2v1H10ZM0 5h2v1H0ZM10 5h2v1H10ZM13 5h2v1H13ZM0 6h2v1H0ZM10 6h2v1H10ZM13 6h3v1H13ZM0 7h2v1H0ZM10 7h2v1H10ZM14 7h2v1H14ZM0 8h2v1H0ZM10 8h2v1H10ZM14 8h2v1H14ZM0 9h2v1H0ZM4 9h8v1H4ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h9v1H3ZM14 10h2v1H14ZM0 11h5v1H0ZM14 11h2v1H14ZM0 12h4v1H0ZM7 12h6v1H7ZM14 12h2v1H14ZM0 13h2v1H0ZM7 13h9v1H7ZM12 14h4v1H12ZM14 15h2v1H14Z",24:"M3 2h13v1H3ZM2 3h15v1H2ZM1 4h3v1H1ZM15 4h3v1H15ZM1 5h2v1H1ZM16 5h2v1H16ZM1 6h2v1H1ZM16 6h2v1H16ZM1 7h2v1H1ZM16 7h2v1H16ZM19 7h2v1H19ZM1 8h2v1H1ZM5 8h2v1H5ZM8 8h2v1H8ZM11 8h2v1H11ZM16 8h2v1H16ZM19 8h3v1H19ZM1 9h2v1H1ZM5 9h2v1H5ZM8 9h2v1H8ZM11 9h2v1H11ZM16 9h2v1H16ZM20 9h3v1H20ZM1 10h2v1H1ZM16 10h2v1H16ZM21 10h2v1H21ZM1 11h2v1H1ZM16 11h2v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM16 12h2v1H16ZM21 12h2v1H21ZM1 13h2v1H1ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h11v1H6ZM21 14h2v1H21ZM1 15h2v1H1ZM5 15h11v1H5ZM21 15h2v1H21ZM1 16h6v1H1ZM21 16h2v1H21ZM1 17h5v1H1ZM21 17h2v1H21ZM1 18h3v1H1ZM10 18h9v1H10ZM21 18h2v1H21ZM1 19h2v1H1ZM10 19h10v1H10ZM21 19h2v1H21ZM18 20h5v1H18ZM19 21h4v1H19ZM21 22h2v1H21Z",name:"会話",line:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"},reply:{16:"M6 1h2v1H6ZM5 2h3v1H5ZM4 3h4v1H4ZM3 4h5v1H3ZM2 5h3v1H2ZM6 5h6v1H6ZM1 6h3v1H1ZM6 6h7v1H6ZM0 7h3v1H0ZM11 7h3v1H11ZM0 8h3v1H0ZM12 8h3v1H12ZM1 9h3v1H1ZM6 9h3v1H6ZM13 9h2v1H13ZM2 10h3v1H2ZM6 10h6v1H6ZM13 10h2v1H13ZM3 11h13v1H3ZM4 12h4v1H4ZM11 12h5v1H11ZM5 13h3v1H5ZM12 13h4v1H12ZM6 14h2v1H6ZM14 14h2v1H14Z",24:"M9 3h2v1H9ZM8 4h3v1H8ZM7 5h4v1H7ZM6 6h5v1H6ZM5 7h3v1H5ZM9 7h2v1H9ZM4 8h3v1H4ZM9 8h7v1H9ZM3 9h3v1H3ZM9 9h9v1H9ZM2 10h3v1H2ZM15 10h5v1H15ZM1 11h3v1H1ZM17 11h4v1H17ZM1 12h3v1H1ZM19 12h2v1H19ZM2 13h3v1H2ZM19 13h3v1H19ZM3 14h3v1H3ZM9 14h5v1H9ZM20 14h2v1H20ZM4 15h3v1H4ZM9 15h9v1H9ZM20 15h3v1H20ZM5 16h3v1H5ZM9 16h2v1H9ZM13 16h6v1H13ZM21 16h2v1H21ZM6 17h5v1H6ZM17 17h6v1H17ZM7 18h4v1H7ZM18 18h5v1H18ZM8 19h3v1H8ZM20 19h3v1H20ZM9 20h2v1H9ZM21 20h2v1H21Z",name:"返信",line:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z"},edit:{16:"M10 1h2v1H10ZM9 2h4v1H9ZM8 3h6v1H8ZM7 4h4v1H7ZM12 4h3v1H12ZM6 5h9v1H6ZM5 6h3v1H5ZM10 6h4v1H10ZM4 7h3v1H4ZM10 7h3v1H10ZM3 8h3v1H3ZM9 8h3v1H9ZM2 9h3v1H2ZM8 9h3v1H8ZM1 10h3v1H1ZM7 10h3v1H7ZM1 11h2v1H1ZM6 11h3v1H6ZM1 12h2v1H1ZM5 12h3v1H5ZM0 13h7v1H0ZM0 14h6v1H0ZM0 15h4v1H0Z",24:"M16 1h2v1H16ZM15 2h4v1H15ZM14 3h6v1H14ZM13 4h3v1H13ZM18 4h3v1H18ZM12 5h4v1H12ZM19 5h3v1H19ZM11 6h6v1H11ZM20 6h3v1H20ZM10 7h3v1H10ZM15 7h3v1H15ZM20 7h3v1H20ZM9 8h3v1H9ZM16 8h6v1H16ZM8 9h3v1H8ZM17 9h4v1H17ZM7 10h3v1H7ZM17 10h3v1H17ZM6 11h3v1H6ZM16 11h3v1H16ZM5 12h3v1H5ZM15 12h3v1H15ZM4 13h3v1H4ZM14 13h3v1H14ZM3 14h3v1H3ZM13 14h3v1H13ZM3 15h3v1H3ZM12 15h3v1H12ZM3 16h4v1H3ZM11 16h3v1H11ZM3 17h5v1H3ZM10 17h3v1H10ZM2 18h3v1H2ZM6 18h6v1H6ZM2 19h2v1H2ZM6 19h5v1H6ZM2 20h8v1H2ZM2 21h5v1H2Z",name:"書く",line:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4"},zoom:{16:"M3 0h6v1H3ZM2 1h8v1H2ZM1 2h3v1H1ZM8 2h3v1H8ZM0 3h3v1H0ZM5 3h1v1H5ZM9 3h3v1H9ZM0 4h2v1H0ZM5 4h1v1H5ZM10 4h2v1H10ZM0 5h2v1H0ZM3 5h5v1H3ZM10 5h2v1H10ZM0 6h2v1H0ZM5 6h1v1H5ZM10 6h2v1H10ZM0 7h2v1H0ZM5 7h1v1H5ZM10 7h2v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h10v1H2ZM3 11h6v1H3ZM10 11h3v1H10ZM11 12h3v1H11ZM12 13h3v1H12ZM13 14h3v1H13ZM14 15h2v1H14Z",24:"M5 1h8v1H5ZM4 2h10v1H4ZM3 3h3v1H3ZM12 3h3v1H12ZM2 4h3v1H2ZM13 4h3v1H13ZM1 5h3v1H1ZM8 5h2v1H8ZM14 5h3v1H14ZM1 6h2v1H1ZM8 6h2v1H8ZM15 6h2v1H15ZM1 7h2v1H1ZM8 7h2v1H8ZM15 7h2v1H15ZM1 8h2v1H1ZM5 8h8v1H5ZM15 8h2v1H15ZM1 9h2v1H1ZM5 9h8v1H5ZM15 9h2v1H15ZM1 10h2v1H1ZM8 10h2v1H8ZM15 10h2v1H15ZM1 11h2v1H1ZM8 11h2v1H8ZM15 11h2v1H15ZM1 12h3v1H1ZM8 12h2v1H8ZM14 12h3v1H14ZM2 13h3v1H2ZM13 13h3v1H13ZM3 14h3v1H3ZM12 14h4v1H12ZM4 15h13v1H4ZM5 16h8v1H5ZM15 16h3v1H15ZM16 17h3v1H16ZM17 18h3v1H17ZM18 19h3v1H18ZM19 20h3v1H19ZM20 21h3v1H20ZM21 22h2v1H21Z",name:"拡大",line:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"},trash:{16:"M5 0h6v1H5ZM5 1h6v1H5ZM5 2h2v1H5ZM9 2h2v1H9ZM0 3h16v1H0ZM0 4h16v1H0ZM2 5h2v1H2ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM7 7h2v1H7ZM12 7h2v1H12ZM2 8h2v1H2ZM7 8h2v1H7ZM12 8h2v1H12ZM2 9h2v1H2ZM7 9h2v1H7ZM12 9h2v1H12ZM2 10h2v1H2ZM7 10h2v1H7ZM12 10h2v1H12ZM2 11h2v1H2ZM7 11h2v1H7ZM12 11h2v1H12ZM2 12h2v1H2ZM7 12h2v1H7ZM12 12h2v1H12ZM2 13h2v1H2ZM12 13h2v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M8 2h8v1H8ZM8 3h8v1H8ZM8 4h2v1H8ZM14 4h2v1H14ZM2 5h20v1H2ZM2 6h20v1H2ZM5 7h2v1H5ZM17 7h2v1H17ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM9 9h2v1H9ZM13 9h2v1H13ZM17 9h2v1H17ZM5 10h2v1H5ZM9 10h2v1H9ZM13 10h2v1H13ZM17 10h2v1H17ZM5 11h2v1H5ZM9 11h2v1H9ZM13 11h2v1H13ZM17 11h2v1H17ZM5 12h2v1H5ZM9 12h2v1H9ZM13 12h2v1H13ZM17 12h2v1H17ZM5 13h2v1H5ZM9 13h2v1H9ZM13 13h2v1H13ZM17 13h2v1H17ZM5 14h2v1H5ZM9 14h2v1H9ZM13 14h2v1H13ZM17 14h2v1H17ZM5 15h2v1H5ZM9 15h2v1H9ZM13 15h2v1H13ZM17 15h2v1H17ZM5 16h2v1H5ZM9 16h2v1H9ZM13 16h2v1H13ZM17 16h2v1H17ZM5 17h2v1H5ZM9 17h2v1H9ZM13 17h2v1H13ZM17 17h2v1H17ZM5 18h2v1H5ZM17 18h2v1H17ZM5 19h2v1H5ZM17 19h2v1H17ZM5 20h14v1H5ZM6 21h12v1H6Z",name:"削除",line:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"},eye:{16:"M5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM6 6h4v1H6ZM12 6h3v1H12ZM0 7h3v1H0ZM6 7h4v1H6ZM13 7h3v1H13ZM0 8h3v1H0ZM6 8h4v1H6ZM13 8h3v1H13ZM1 9h3v1H1ZM6 9h4v1H6ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h8v1H4ZM5 13h6v1H5Z",24:"M7 5h10v1H7ZM6 6h12v1H6ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM3 9h3v1H3ZM10 9h4v1H10ZM18 9h3v1H18ZM2 10h3v1H2ZM9 10h6v1H9ZM19 10h3v1H19ZM1 11h3v1H1ZM9 11h2v1H9ZM13 11h2v1H13ZM20 11h3v1H20ZM1 12h3v1H1ZM9 12h2v1H9ZM13 12h2v1H13ZM20 12h3v1H20ZM2 13h3v1H2ZM9 13h6v1H9ZM19 13h3v1H19ZM3 14h3v1H3ZM10 14h4v1H10ZM18 14h3v1H18ZM4 15h3v1H4ZM17 15h3v1H17ZM5 16h3v1H5ZM16 16h3v1H16ZM6 17h12v1H6ZM7 18h10v1H7Z",name:"確認",line:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},external:{16:"M9 0h7v1H9ZM9 1h7v1H9ZM0 2h7v1H0ZM12 2h4v1H12ZM0 3h7v1H0ZM11 3h5v1H11ZM0 4h2v1H0ZM10 4h3v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM9 5h3v1H9ZM14 5h2v1H14ZM0 6h2v1H0ZM8 6h3v1H8ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h3v1H7ZM0 8h2v1H0ZM6 8h3v1H6ZM0 9h2v1H0ZM6 9h2v1H6ZM12 9h2v1H12ZM0 10h2v1H0ZM12 10h2v1H12ZM0 11h2v1H0ZM12 11h2v1H12ZM0 12h2v1H0ZM12 12h2v1H12ZM0 13h2v1H0ZM12 13h2v1H12ZM0 14h14v1H0ZM0 15h14v1H0Z",24:"M14 2h8v1H14ZM14 3h8v1H14ZM2 4h10v1H2ZM18 4h4v1H18ZM2 5h10v1H2ZM17 5h5v1H17ZM2 6h2v1H2ZM16 6h3v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM15 7h3v1H15ZM20 7h2v1H20ZM2 8h2v1H2ZM14 8h3v1H14ZM20 8h2v1H20ZM2 9h2v1H2ZM13 9h3v1H13ZM20 9h2v1H20ZM2 10h2v1H2ZM12 10h3v1H12ZM2 11h2v1H2ZM11 11h3v1H11ZM2 12h2v1H2ZM10 12h3v1H10ZM18 12h2v1H18ZM2 13h2v1H2ZM10 13h2v1H10ZM18 13h2v1H18ZM2 14h2v1H2ZM18 14h2v1H18ZM2 15h2v1H2ZM18 15h2v1H18ZM2 16h2v1H2ZM18 16h2v1H18ZM2 17h2v1H2ZM18 17h2v1H18ZM2 18h2v1H2ZM18 18h2v1H18ZM2 19h2v1H2ZM18 19h2v1H18ZM2 20h18v1H2ZM2 21h18v1H2Z",name:"外部ページ",line:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"},check:{16:"M14 3h2v1H14ZM13 4h3v1H13ZM12 5h3v1H12ZM11 6h3v1H11ZM0 7h2v1H0ZM10 7h3v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h3v1H2ZM7 10h3v1H7ZM3 11h6v1H3ZM4 12h4v1H4ZM5 13h2v1H5Z",24:"M20 5h2v1H20ZM19 6h3v1H19ZM18 7h3v1H18ZM17 8h3v1H17ZM16 9h3v1H16ZM15 10h3v1H15ZM2 11h2v1H2ZM14 11h3v1H14ZM2 12h3v1H2ZM13 12h3v1H13ZM3 13h3v1H3ZM12 13h3v1H12ZM4 14h3v1H4ZM11 14h3v1H11ZM5 15h3v1H5ZM10 15h3v1H10ZM6 16h6v1H6ZM7 17h4v1H7ZM8 18h2v1H8Z",name:"チェック",line:"M4 12l5 5L20 6"},plus:{16:"M7 2h2v1H7ZM7 3h2v1H7ZM7 4h2v1H7ZM7 5h2v1H7ZM7 6h2v1H7ZM2 7h12v1H2ZM2 8h12v1H2ZM7 9h2v1H7ZM7 10h2v1H7ZM7 11h2v1H7ZM7 12h2v1H7ZM7 13h2v1H7Z",24:"M11 4h2v1H11ZM11 5h2v1H11ZM11 6h2v1H11ZM11 7h2v1H11ZM11 8h2v1H11ZM11 9h2v1H11ZM11 10h2v1H11ZM4 11h16v1H4ZM4 12h16v1H4ZM11 13h2v1H11ZM11 14h2v1H11ZM11 15h2v1H11ZM11 16h2v1H11ZM11 17h2v1H11ZM11 18h2v1H11ZM11 19h2v1H11Z",name:"追加",line:"M12 4V20M4 12H20"},minus:{16:"M2 7h12v1H2ZM2 8h12v1H2Z",24:"M4 11h16v1H4ZM4 12h16v1H4Z",name:"減らす",line:"M4 12H20"},cross:{16:"M2 2h2v1H2ZM12 2h2v1H12ZM2 3h3v1H2ZM11 3h3v1H11ZM3 4h3v1H3ZM10 4h3v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM6 8h4v1H6ZM5 9h6v1H5ZM4 10h3v1H4ZM9 10h3v1H9ZM3 11h3v1H3ZM10 11h3v1H10ZM2 12h3v1H2ZM11 12h3v1H11ZM2 13h2v1H2ZM12 13h2v1H12Z",24:"M4 4h2v1H4ZM18 4h2v1H18ZM4 5h3v1H4ZM17 5h3v1H17ZM5 6h3v1H5ZM16 6h3v1H16ZM6 7h3v1H6ZM15 7h3v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM10 12h4v1H10ZM9 13h6v1H9ZM8 14h3v1H8ZM13 14h3v1H13ZM7 15h3v1H7ZM14 15h3v1H14ZM6 16h3v1H6ZM15 16h3v1H15ZM5 17h3v1H5ZM16 17h3v1H16ZM4 18h3v1H4ZM17 18h3v1H17ZM4 19h2v1H4ZM18 19h2v1H18Z",name:"閉じる",line:"M5 5L19 19M5 19L19 5"},back:{16:"M10 2h2v1H10ZM9 3h3v1H9ZM8 4h3v1H8ZM6 5h4v1H6ZM5 6h4v1H5ZM4 7h3v1H4ZM4 8h3v1H4ZM5 9h3v1H5ZM6 10h4v1H6ZM7 11h4v1H7ZM9 12h3v1H9ZM10 13h2v1H10Z",24:"M16 4h2v1H16ZM15 5h3v1H15ZM13 6h4v1H13ZM12 7h4v1H12ZM11 8h3v1H11ZM9 9h4v1H9ZM8 10h4v1H8ZM7 11h3v1H7ZM7 12h3v1H7ZM8 13h4v1H8ZM9 14h4v1H9ZM11 15h3v1H11ZM12 16h4v1H12ZM13 17h4v1H13ZM15 18h3v1H15ZM16 19h2v1H16Z",name:"戻る",line:"M15 5l-7 7 7 7"},next:{16:"M4 2h2v1H4ZM4 3h3v1H4ZM5 4h3v1H5ZM6 5h4v1H6ZM7 6h4v1H7ZM9 7h3v1H9ZM9 8h3v1H9ZM8 9h3v1H8ZM6 10h4v1H6ZM5 11h4v1H5ZM4 12h3v1H4ZM4 13h2v1H4Z",24:"M6 4h2v1H6ZM6 5h3v1H6ZM7 6h4v1H7ZM8 7h4v1H8ZM10 8h3v1H10ZM11 9h4v1H11ZM12 10h4v1H12ZM14 11h3v1H14ZM14 12h3v1H14ZM12 13h4v1H12ZM11 14h4v1H11ZM10 15h3v1H10ZM8 16h4v1H8ZM7 17h4v1H7ZM6 18h3v1H6ZM6 19h2v1H6Z",name:"進む",line:"M9 5l7 7-7 7"},stack:{16:"M7 2h2v1H7ZM6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM3 6h3v1H3ZM10 6h3v1H10ZM2 7h3v1H2ZM11 7h3v1H11ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h3v1H3ZM10 9h3v1H10ZM4 10h3v1H4ZM9 10h3v1H9ZM2 11h2v1H2ZM5 11h6v1H5ZM12 11h2v1H12ZM2 12h12v1H2ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 4h2v1H11ZM10 5h4v1H10ZM9 6h6v1H9ZM8 7h3v1H8ZM13 7h3v1H13ZM7 8h3v1H7ZM14 8h3v1H14ZM6 9h3v1H6ZM15 9h3v1H15ZM5 10h3v1H5ZM16 10h3v1H16ZM4 11h3v1H4ZM17 11h3v1H17ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h3v1H5ZM16 13h3v1H16ZM6 14h3v1H6ZM15 14h3v1H15ZM4 15h2v1H4ZM7 15h3v1H7ZM14 15h3v1H14ZM18 15h2v1H18ZM4 16h3v1H4ZM8 16h3v1H8ZM13 16h3v1H13ZM17 16h3v1H17ZM5 17h3v1H5ZM9 17h6v1H9ZM16 17h3v1H16ZM6 18h3v1H6ZM10 18h4v1H10ZM15 18h3v1H15ZM7 19h3v1H7ZM11 19h2v1H11ZM14 19h3v1H14ZM8 20h3v1H8ZM13 20h3v1H13ZM9 21h6v1H9ZM10 22h4v1H10ZM11 23h2v1H11Z",name:"重ねる",line:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"},clock:{16:"M5 1h6v1H5ZM4 2h8v1H4ZM3 3h3v1H3ZM10 3h3v1H10ZM2 4h3v1H2ZM7 4h2v1H7ZM11 4h3v1H11ZM1 5h3v1H1ZM7 5h2v1H7ZM12 5h3v1H12ZM1 6h2v1H1ZM7 6h2v1H7ZM13 6h2v1H13ZM1 7h2v1H1ZM7 7h2v1H7ZM13 7h2v1H13ZM1 8h2v1H1ZM7 8h4v1H7ZM13 8h2v1H13ZM1 9h2v1H1ZM8 9h3v1H8ZM13 9h2v1H13ZM1 10h3v1H1ZM12 10h3v1H12ZM2 11h3v1H2ZM11 11h3v1H11ZM3 12h3v1H3ZM10 12h3v1H10ZM4 13h8v1H4ZM5 14h6v1H5Z",24:"M7 1h10v1H7ZM6 2h12v1H6ZM5 3h3v1H5ZM16 3h3v1H16ZM4 4h3v1H4ZM17 4h3v1H17ZM3 5h3v1H3ZM11 5h2v1H11ZM18 5h3v1H18ZM2 6h3v1H2ZM11 6h2v1H11ZM19 6h3v1H19ZM1 7h3v1H1ZM11 7h2v1H11ZM20 7h3v1H20ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h4v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM12 13h4v1H12ZM21 13h2v1H21ZM1 14h2v1H1ZM14 14h2v1H14ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h3v1H1ZM20 16h3v1H20ZM2 17h3v1H2ZM19 17h3v1H19ZM3 18h3v1H3ZM18 18h3v1H18ZM4 19h3v1H4ZM17 19h3v1H17ZM5 20h3v1H5ZM16 20h3v1H16ZM6 21h12v1H6ZM7 22h10v1H7Z",name:"時間",line:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"}};var qa="postchi.letters.self.tryon.v1",ih=r=>typeof r=="string"&&/^AC-(1[0-9]|2[0-8])$/.test(r);function rh(r){try{let e=JSON.parse(r),t=e.filter(Boolean);if(e.length===3&&e.every(n=>n===null||ih(n))&&new Set(t).size===t.length)return e}catch{}return[null,null,null]}function H0(r,e){if(!ih(e))return;let t=r.slice(),n=r.includes(e),i=r.indexOf(n?e:null);if(!(i<0))return t[i]=n?null:e,t}var _n=rh(null),nr=!1,no=!1,io=!0,sh=()=>{},ro=()=>{},js,ni,_i,oh=0,Qs,eo=new Map;function C0(){for(let r of eo.values())r.hidden=!0,r.parentElement?.classList.remove("wearing")}function to(){_i?.pause(),C0(),Qs=null}async function nh(r,e){if(nr||!r)return!1;nr=!0,no=!1,ro();try{let t;if(r.some(Boolean)&&(ni||!e||!r.every(n=>!n||_n.includes(n)))){if(!ni)throw Error("WebGL2 unavailable");_i||(_i=(await Promise.resolve().then(()=>(th(),eh))).studio(ni)),t=await _i.load(r)}if(to(),t||_i?.clear(),js=t,_n=r,oh++,e)try{r.some(Boolean)?localStorage.setItem(qa,JSON.stringify(r)):localStorage.removeItem(qa),io=!0}catch{io=!1}return sh(),!0}catch(t){return no=!0,console.warn("試着データを読み込めません",t),!1}finally{nr=!1,ro()}}var on={init(r){sh=r;try{_n=rh(localStorage.getItem(qa))}catch{io=!1}document.addEventListener("visibilitychange",()=>{document.hidden&&_i?.pause()})},bind(r){ni=r,_n.some(Boolean)&&nh(_n,!1)},lost(){ni=js=void 0,to(),no=!0,ro()},get revision(){return oh},draw(r,e,t,n,i){if(!js||!n||!ni){Qs&&to();return}r!==Qs&&(to(),Qs=r);let s=eo.get(r);s||(s=document.createElement("canvas"),s.setAttribute("aria-hidden","true"),s.className="self-charms",s.style.pointerEvents="none",s.style.mixBlendMode="normal",s.style.position="absolute",s.style.filter="drop-shadow(2px 4px 3px #20396221)",r.closest(".turn")&&(s.style.inset="0"),r.after(s),eo.set(r,s));try{_i.project(js,s,e,t,i),(s.hidden||!r.parentElement.classList.contains("wearing"))&&(s.hidden=!1,r.parentElement.classList.add("wearing"),s.dataset.slots=_n.map(o=>o||"-").join(","))}catch(o){console.warn("試着の表示を停止しました",o),on.lost()}},sync(r){let e=eo.get(r);e&&!e.hidden&&(e.style.transform=r.style.transform+" translate("+e.dataset.shift+"%,"+e.dataset.dy+"%)",e.style.opacity=r.style.opacity)},panel(r,e){let t=c=>r.querySelector(c),n=t(".fit-toggle"),i=t(".more .disclaimer"),s=i.textContent,o=t(".more .fit-actions"),a=null;function h(){let c=_n.filter(Boolean).length;for(let f of r.querySelectorAll("[data-sku]")){let p=_n.includes(f.dataset.sku);f.querySelector(".offer-state").textContent=p?"試着中":"試着",f.setAttribute("aria-label",f.dataset.label+"、"+(p?"試着中":"試着用")+"、詳細"),f.toggleAttribute("data-fitted",p)}let l=!!a,d=l&&_n.includes(a);if(o.classList.toggle("trying",l),n.hidden=!l,!l){i.textContent=s;return}let u=!d&&c===3;n.disabled=nr||u||!ni&&!d,n.textContent=nr?"準備中…":d?"外す":u?"3つまで":"試着する",i.textContent=nr?"試着を準備しています":ni?no?"表示できませんでした。もう一度お試しください。":u?"試着中のチャームを1つ外してください。":io?"試着用　·　このブラウザに保存　·　"+c+" / 3":"試着用　·　保存できないため今回のみ":"試着にはWebGL 2が必要です",t(".more .spec .state").textContent=d?"試着中":"試着用"}return n.onclick=async c=>{let l=a;if(!l||n.disabled)return;await nh(H0(_n,l),!0)&&l===a&&t("dialog").open&&(c.isTrusted&&qe.menu(),e())},ro=h,c=>{a=c?.type==="charm"?"AC-"+c.no:null,a||(t(".more .spec .state").textContent="未所持"),h()}}};var ah=`body.product .viewer .color-key{position:absolute;right:3%;bottom:4%;width:44px;height:44px;color:var(--mute,#516079);z-index:3;touch-action:manipulation;border-radius:50%}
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
`;var ch=`.fit-actions.trying{display:flex;gap:12px;padding:15px 6px}
.more .fit-actions.trying .return{margin:0;flex:.95;font-size:14px}
.more .fit-toggle{color:#12648a}
.more .fit-toggle:not(:disabled):before,.extras [data-fitted] .offer-state:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#fa568d;box-shadow:0 0 5px #fa568d77,inset 0 1px 2px #fff9;margin-right:6px}
.extras [data-fitted] .offer-state{color:#12648a}
.extras [data-fitted] .offer-state:before{margin-right:3px}
.more:has(.trying) .spec b:last-child,.extras [data-sku] .offer b{display:none}
.extras [data-sku] .offer{justify-content:center;gap:6px}
@media(max-width:360px){.more .fit-actions.trying .key{font-size:13px}}
`;var lh=`*{box-sizing:border-box} .pack{--eo:#e44081;--slate:#334660;position:relative;display:block;isolation:isolate;container-type:inline-size;aspect-ratio:168/242;width:100%;text-align:left;font-family:var(--seed);color:#203753}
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
`;var hh=`.bar{padding-bottom:11px}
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
`;var L0=[["10","Nebula Milk","Nebula 乳白",0,76,.414349,.091473],["11","Nebula Aqua","Nebula クリア",3,76,.414349,.091473],["12","Nebula Lilac","Nebula ライラック",5,76,.414349,.091473],["13","Floppy Disk","ミニフロッピーディスク",3,76,.278548,.092991],["14","UFO","UFO",1,84,.54954,.206639],["15","Letter","封筒",0,83,.255178,.205188],["16","Stamp","切手",5,76,.582588,.119892],["17","Crescent","三日月",3,76,.429843,.117772],["18","Mint Dice","サイコロ",1,76,.263637,.232179],["19","Gummy Bear","グミベア",2,76,.436892,.12701],["20","Headphones","ミニヘッドホン",5,76,.556666,.123805],["21","Planet","惑星",0,81,.5,.155233],["22","Pixel Bolt","ピクセル稲妻",2,78,.579231,.116711],["23","Voxel Toy","ボクセル端末",3,76,.459988,.159386],["24","Air Mail","ラバーストラップ",4,86,.191773,.414808],["25","Postchi","Postchi ロゴ",0,87,.187528,.339502],["26","inue","inue",3,76,.476348,.09911],["27","Nebula Tail","Nebulaのしっぽ",2,78,.477886,.10617],["28","Ice Blue Mini","ミニパッケージ",1,77,.543772,.079929]].map(([r,e,t,n,i,s,o])=>Object.freeze({id:Number(r)-1,no:r,en:e,ja:t,tone:n,size:i,x:s,y:o,type:"charm",chain:!1})),k0=[[3,"Ball Chain","ボールチェーン","chain"],[4,"Red Ring","レッドリング","connector"],[5,"Black Loop","ブラックループ","connector"]].map(([r,e,t,n="charm"])=>Object.freeze({id:r,en:e,ja:t,type:n,chain:n!=="charm",no:"0"+(r+1)})),dh=[...L0,...k0];function uh(r){let e=r?.rare===!0&&r.priceBand==="high"?dh.find(t=>"AC-"+t.no===r.model):null;return["チャーム","チェーンと連結部品"].map((t,n)=>{let i=dh.filter(o=>o.chain===!!n),s=i.includes(e)?e:null;return s&&i.unshift(...i.splice(i.indexOf(s),1)),{name:t,items:i,feature:s}})}var D0=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'],ii=r=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+D0[r]+"</svg>";function fh(r,e,t,n=!1){let{id:i,no:s,en:o,chain:a,tone:h,size:c,x:l,y:d}=r,u=a?"ac-p"+i+".webp":"ac-"+s+(n?"-detail":"-card")+".webp",f="",p="",m='class="catch l'+i+'"';if(!a){let v=50-c/2,g=70.8-c/2;f=` style="width:${c}cqw;height:${c}cqw;left:${v}cqw;top:${g}cqw"`,m=`class="catch" style="left:${v+c*l-.68}cqw;top:30cqw;transform:none;height:${g+c*d-31}cqw"`,p=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(o.length+.7))}cqw"`}return`<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${h??i} ${e?"mini":""} ${a?"pe loops":"pg"}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${s}</b></span>
   <span class="window"></span><img class="item"${f} draggable="false" alt="" src="${t(u)}">
  </span><span class="inkP"><b${p}>${o}</b><span>AC-${s}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${m}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`}function ph(r,{trigger:e,asset:t,close:n,spotlight:i,roomMount:s}){let o=q=>r.querySelector(q),a=o("dialog"),h=o("#list"),c=o("nav"),l=o(".grid"),d=o("#back"),u=document.createElement("style");u.textContent=lh+`
`+hh+ch,r.append(u),e.title="ストア",e.setAttribute("aria-label",e.title),o("#panelTitle").textContent="ストア",c.className="types",l.classList.add("device-grid"),c.insertAdjacentHTML("beforebegin",`<nav class="station" aria-label="売り場"><i class="shuttle"></i>
  ${["端末","アクセサリー","ルーム"].map((q,ne)=>"<button>"+ii(ne)+q+"</button>").join("")}</nav>`),l.insertAdjacentHTML("afterend",`<div class="departments" hidden></div>
  <section class="room-slot slab" hidden aria-label="ルーム売り場">${ii(2)}<h2>ルーム</h2><p>家具・壁・床を別画面で試せます。<br>本体の残高や持ち物は変わりません。</p><a class="key" href="/letters/room-study">ROOM試作を開く</a></section>`),o(".surfaces").insertAdjacentHTML("beforeend",`<section class="content more" aria-labelledby="item-title" hidden>
  <div class="stand"><div class="view-pack">
    <button class="cap prev" aria-label="前の商品">${ii(4)}</button><div class="large-pack"></div>
    <button class="cap next" aria-label="次の商品">${ii(3)}</button>
   </div>
   <div class="imprintArea ink" aria-live="polite"><div class="caption"><span class="kind"></span><h2 tabindex="-1" id="item-title"></h2></div>
    <div class="spec"><span id="ref"></span><b class="state">未所持</b><b>— pt</b></div></div>
  </div><small class="disclaimer" role="status">展示サンプルのため、購入できません。</small>
  <div class="fit-actions"><button class="key return">一覧に戻る</button><button class="key fit-toggle" hidden>試着する</button></div>
 </section>`);let f=document.createElement("div");f.className="switchboard",h.prepend(f),f.append(o(".station"),c);let p=on.panel(r,n),m=[...r.querySelectorAll(".station button")],v=o(".departments"),g=o(".more"),A=o(".large-pack"),M=matchMedia("(prefers-reduced-motion: reduce)"),b=0,H=0,y=-1,_,x,w,T=document.createElement("div");T.className="accessory-tabs",T.setAttribute("role","tablist"),T.setAttribute("aria-label","アクセサリーの種類"),T.hidden=!0,f.append(T);let S=uh(i),C=[0,0,0],E=S.map(()=>0),R=0;function D(q){if(q!==R){E[R]=h.scrollTop,R=q;for(let[ne,L]of[...T.children].entries())L.setAttribute("aria-selected",String(ne===R)),L.tabIndex=ne===R?0:-1,v.children[ne].hidden=ne!==R;h.scrollTop=E[R]}}T.addEventListener("keydown",q=>{if(q.altKey||q.metaKey||q.ctrlKey)return;let ne=S.length-1,L={ArrowLeft:R===0?ne:R-1,ArrowRight:R===ne?0:R+1,Home:0,End:ne}[q.key];Number.isInteger(L)&&(q.preventDefault(),q.stopPropagation(),D(L),T.children[R].focus({preventScroll:!0}))});function Z(){for(let[q,{items:ne,feature:L}]of S.entries()){let X=document.createElement("button");X.type="button",X.id="accessory-tab-"+q,X.setAttribute("role","tab"),X.setAttribute("aria-controls","accessory-panel-"+q),X.setAttribute("aria-selected",String(q===R)),X.tabIndex=q===R?0:-1,X.innerHTML=ii(q?5:1)+(q?"チェーン":"チャーム"),q&&X.setAttribute("aria-description","連結部品を含む"),X.onclick=()=>D(q),T.append(X);let Q=document.createElement("section");Q.id="accessory-panel-"+q,Q.setAttribute("role","tabpanel"),Q.setAttribute("aria-labelledby",X.id),Q.hidden=q!==R,Q.innerHTML=(L?'<small class="feature-note ink">No. '+L.no+"　希少・高価格帯（仮）</small>":"")+'<div class="grid extras"></div>';let Y=Q.querySelector(".extras");for(let[ee,J]of ne.entries()){let oe=J===L,le=document.createElement("button");le.className="pedestal"+(oe?" hero":""),le.dataset.state="未所持",le.dataset.kind=J.type;let V={charm:"チャーム",chain:"チェーン",connector:"連結部品"}[J.type];le.setAttribute("aria-label",J.ja+"、"+V+"、AC-"+J.no+(oe?"、希少・高価格帯（仮）":"")+"、未所持、価格未定、詳細"),le.innerHTML=fh(J,!oe,t)+'<span class="offer ink">'+ii(J.chain?5:1)+'<span class="offer-state">未所持</span><b>— pt</b>'+ii(3)+"</span>",J.chain||(le.dataset.sku="AC-"+J.no,le.dataset.label=J.ja+"、チャーム、AC-"+J.no),le.onclick=()=>I(ee,le),Y.append(le)}v.append(Q)}p(null)}function N(){if(!w)return;let{api:q,host:ne}=w;w=null;try{q?.destroy()}finally{ne.remove(),delete a.dataset.embedded}}function z(){if(!s)return;let q=document.createElement("div");q.className="room-host",a.append(q),a.dataset.embedded="room";let ne=w={host:q};try{if(ne.api=s(q,{entry:"store",onClose:()=>{w===ne&&n()},onSection:L=>{w!==ne||!["device","accessories"].includes(L)||(P(L==="device"?0:1),m[H].focus({preventScroll:!0}))}}),typeof ne.api?.destroy!="function")throw new TypeError("Expected ROOM destroy()");w!==ne&&ne.api.destroy()}catch(L){w===ne&&(ne.api=null,N()),console.error(L)}}function P(q){q===H&&w||(N(),C[H]=h.scrollTop,H=q,a.dataset.section=["device","accessory","room"][q],m.forEach((ne,L)=>ne.setAttribute("aria-pressed",String(q===L))),o(".shuttle").style.transform="translateX("+100*q+"%)",c.hidden=q!==0,l.inert=q!==0,v.hidden=q!==1,o(".room-slot").hidden=q!==2,q===1&&!T.childElementCount&&Z(),T.hidden=q!==1,h.scrollTop=C[q],q===2&&z())}function I(q,ne){y=q;let L=S[R].items[q];if(ne&&(b=h.scrollTop,_=ne,h.inert=!0,g.hidden=!1,d.style.visibility="",g.scrollTop=0),A.classList.toggle("highlighted",L===S[R].feature),A.innerHTML=fh(L,!1,t,!0),o("#item-title").textContent=L.ja,o("#ref").textContent="AC-"+L.no+"　"+{charm:"チャーム",chain:"チェーン",connector:"連結部品"}[L.type],o(".kind").innerHTML=ii(L.chain?5:1),p(L),ne&&o("#item-title").focus({preventScroll:!0}),x?.cancel(),!M.matches){let X=_.querySelector(".pack").getBoundingClientRect(),Q=A.getBoundingClientRect(),Y=ne?{transform:"translate("+(X.left-Q.left)+"px,"+(X.top-Q.top)+"px) scale("+X.width/Q.width+")"}:{opacity:.3,transform:"translateY(8px)"};x=A.animate([Y,{opacity:1,transform:"none"}],{duration:ne?460:210,easing:"cubic-bezier(.18,.74,.24,1)"})}}function k(q=!0){y<0||(x?.cancel(),g.hidden=!0,h.inert=!1,d.style.visibility="hidden",q&&(_.focus({preventScroll:!0}),h.scrollTop=b),y=-1,_=null,p(null))}m.forEach((q,ne)=>q.onclick=()=>P(ne));function F(q){let ne=S[R].items.length;I((y+q+ne)%ne)}return o(".prev").onclick=()=>F(-1),o(".next").onclick=()=>F(1),o(".return").onclick=()=>k(),a.addEventListener("keydown",q=>{q.key==="Escape"&&y>=0&&!q.isComposing&&(q.preventDefault(),q.stopPropagation(),k())},!0),P(0),{back(){return y<0?!1:(k(),!0)},reset(){k(!1),P(0),C.fill(0),E.fill(0),h.scrollTop=0}}}var ri={mail:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5.6 4.5h12.8q3.6 0 3.6 3.6v7.8q0 3.6 -3.6 3.6h-12.8q-3.6 0 -3.6 -3.6v-7.8q0 -3.6 3.6 -3.6ZM2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6"/>',home:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z"/>',date:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"/>',heart:'<g style="display:var(--pp-hollow,inline)"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g><g style="display:var(--pp-solid,none)"><path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g>',like:'<path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/>',device:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2M9.6 9h4.8q1.6 0 1.6 1.6v2.8q0 1.6 -1.6 1.6h-4.8q-1.6 0 -1.6 -1.6v-2.8q0 -1.6 1.6 -1.6ZM9 18h.1m2.9 0h.1m2.9 0h.1"/>',room:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21"/>',settings:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5M6 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM12 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"/>',cat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"/>',people:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 7.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20"/>',user:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"/>',pin:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22ZM9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z"/>',train:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 2.6h6q5 0 5 5v6.399999999999999q0 5 -5 5h-6q-5 0 -5 -5v-6.399999999999999q0 -5 5 -5ZM4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3"/>',wallet:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"/>',ticket:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"/>',bell:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21"/>',sharing:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M7 10V7a5 5 0 0 1 10 0V10M7 10h10q3 0 3 3v5q0 3 -3 3h-10q-3 0 -3 -3v-5q0 -3 3 -3ZM12 14v2.5"/>',photo:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q3 0 3 3v10q0 3 -3 3h-14q-3 0 -3 -3v-10q0 -3 3 -3ZM2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2"/>',book:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',chat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"/>',reply:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z"/>',edit:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10"/>',zoom:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"/>',trash:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"/>',eye:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/>',external:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"/>',check:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12l5 5L20 6"/>',plus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4V20M4 12H20"/>',minus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12H20"/>',cross:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 5L19 19M5 19L19 5"/>',back:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>',next:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',stack:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"/>',clock:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"/>'};var so=`:host{font:15px/1.55 var(--seed);color:#26354c;--print:#203650;--quiet:#59677b}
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
`;var mh=`/* Settings and shop share panel.css. Use the family tab's resin insert here, too. */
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
`;var gh=`/* Shelf dimensions at 390px: 182px plinth, 168px card, 150.3px device.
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
`;var vh={cherry:`<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,stars:`<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,daisy:Array.from({length:6},(r,e)=>`<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${e*60})" fill="#fffefa"/>`).join("")+'<circle r="2.8" fill="#f7b01e"/>',cloud:`<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`},O0=[[11,8,.84,-12],[44,8,.52,11],[129,10,.63,-8],[156,7,.82,16],[7,44,.68,-14],[88,38,.54,11],[117,51,.74,20],[148,61,1.14,-12],[168,43,.52,16],[26,55,1.02,11],[56,46,.72,-6],[4,76,.82,5],[12,105,1.12,-15],[2,133,.66,10],[8,161,.9,15],[21,188,1.15,-20],[5,208,.65,-6],[47,208,.87,13],[84,207,.56,0],[125,208,.84,-10],[157,201,1.08,20],[140,183,.6,8],[163,164,1.25,-16],[156,142,.66,3],[164,116,.9,10],[154,94,1.1,-8],[166,73,.76,11]],B0=[[24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],[7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]];function z0(r){if(!Object.hasOwn(vh,r))return"";let e="shop-print-"+r,t=r==="stars"?B0.map(([i,s])=>`<circle cx="${i}" cy="${s}" r="1" fill="#fff7c9"/>`).join(""):"",n=O0.map(([i,s,o,a],h)=>(r==="daisy"&&h>3&&(s+=h%2?1.35:-2,a+=h*7),r==="cloud"&&(a=0,h>5&&(s+=h%2?2.7:-2.5,o*=.92)),r==="cherry"&&h>5&&(a-=8,o*=.96),`<use href="#${e}" transform="translate(${i} ${s}) rotate(${a}) scale(${o})" opacity="${o>.7?.94:.71}"/>`)).join("");return`<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${e}">${vh[r]}</g></defs>${t}${n}</svg>`}var V0={ice:"Ice Blue",mint:"Mint Green",violet:"Lavender",rose:"Sakura Pink",mandarin:"Mandarin",dusk:"Midnight",cherry:"Cherry Picnic",stars:"Starry Sky",daisy:"Daisy",cloud:"Cotton Cloud"};function xh({id:r,key:e,pattern:t,name:n,model:i}){return`<span class="sleeve">
    <span class="package" data-print-key="${t?e:"pearl"}">
      <span class="backing" aria-hidden="true">
        ${t?z0(e):""}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${r}</strong></span>
        <span class="toy"><canvas></canvas><img alt="" draggable="false" hidden></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${n}</span>
        <b class="package-name" lang="en" aria-hidden="true">${V0[e]??n}</b>
        <span class="package-model">${i}${t?'<span class="edition">SPECIAL</span>':""}</span>
      </span>
    </span>
  </span>`}var wi=[["01","アイスブルー","ice",!1],["02","チェリーピクニック","cherry",!0],["03","ミントグリーン","mint",!1],["04","ほしぞら","stars",!0],["05","ラベンダー","violet",!1],["06","デイジー","daisy",!0],["07","サクラピンク","rose",!1],["08","チェッカー","checker",!0],["09","マンダリン","mandarin",!1],["10","わたぐも","cloud",!0],["11","ミッドナイト","dusk",!1],["12","ラブレター","love",!0]].map(([r,e,t,n])=>({id:r,name:e,key:t,pattern:n,model:"PP-"+r,price:n?600:300})),Mh=new Set(["08","12"]),yh=wi.filter(r=>!Mh.has(r.id)),oo=new Map(wi.map(r=>[r.id,r])),G0=["ice","rose","mint","violet"];function bh(r,e=0){return e?G0[e]:oo.get(r).key}var q0="postpet.letters.shell.v1",Wa="postpet.letters.shop.demo.v1",_h=1200,W0=["ice","mint","violet","rose","dusk"];function X0(r){let e=W0.includes(r)?wi.find(t=>t.key===r).id:"01";return{owned:[...new Set(["01","03",e])],equipped:e,balance:_h}}function Y0(r,e){if(!r)return e;try{let{owned:t,equipped:n,balance:i}=JSON.parse(r);if(Array.isArray(t)&&t.every(s=>oo.has(s))&&t.includes(n)&&t.includes("01")&&t.includes("03")&&Number.isSafeInteger(i)&&i>=0&&i<=_h)return{owned:[...new Set(t)],equipped:n,balance:i}}catch{}return e}function wh(r){let e,t;try{e=r.localStorage,t=e.getItem(q0)}catch{e=null}let n=X0(t),i=new Set,s=n;function o(){if(e)try{s=Y0(e.getItem(Wa),n)}catch{e=null}}function a(){return{...s,owned:[...s.owned],persistent:!!e}}function h(){i.forEach(l=>l(a()))}function c(l){s=l;try{e?.setItem(Wa,JSON.stringify(s))}catch{e=null}return h(),{ok:!0,reason:"ok"}}return o(),r.addEventListener("storage",l=>{e&&(l.key===Wa||l.key===null)&&(o(),h())}),{state:a,subscribe(l){return i.add(l),()=>i.delete(l)},buy(l){o();let d=oo.get(l);return!d||Mh.has(l)?{ok:!1,reason:"invalid"}:s.owned.includes(l)?{ok:!1,reason:"owned"}:d.price>s.balance?{ok:!1,reason:"insufficient"}:c({...s,owned:[...s.owned,l],balance:s.balance-d.price})},equip(l){return o(),oo.has(l)?s.owned.includes(l)?c({...s,equipped:l}):{ok:!1,reason:"unowned"}:{ok:!1,reason:"invalid"}},reset(){return c(n)}}}function Xa(r){if(!r?.[4]||!r[1])return null;let[e,t,n,i]=r,s=((e-1)*.031+.013*n)*t,o=(.021+.012*i)*t,a=-((e-1)*.65+.22*n)*t*Math.PI/180,h=Math.cos(s),c=Math.sin(s),l=Math.cos(o),d=Math.sin(o),u=Math.cos(a),f=Math.sin(a);return[u*h-f*d*c,f*h+u*d*c,-l*c,-f*l,u*l,d,u*c+f*d*h,f*c-u*d*h,l*h]}function Sh(r,e){let t=r.parentElement;if(!t?.classList.contains("turn"))return;if(!e){if(t.hasAttribute("data-lean")){t.removeAttribute("data-lean");for(let d of["screen","keys","roll","offset","shade"])t.style.removeProperty("--lean-"+d)}return}let n=(d,u)=>t.style.setProperty("--lean-"+d,u),i=d=>d*100/3+"cqw",s=(d,u)=>i(d)+" "+i(u),o=.024*e[3]+.36*e[6],a=.024*(1-e[4])-.36*e[7],h=Math.atan2(-e[1],e[0]),c=.206+1.5*(1-736/852);n("offset",s(o+c*Math.sin(h),a+c*(1-Math.cos(h)))),n("roll",h+"rad");let l="matrix("+[e[0],-e[1],-e[3],e[4],0,0].join(",")+")";n("screen","translate("+i(o)+","+i(a)+") "+l),n("keys","translate("+i(.36*e[6])+","+i(-.36*e[7])+") "+l),n("shade",s(o*.45,a*.55)),t.setAttribute("data-lean","")}function Ya(r,e){for(let t=0;t<r.length;t+=3){let n=r[t],i=r[t+1],s=r[t+2];r[t]=e[0]*n+e[3]*i+e[6]*s,r[t+1]=e[1]*n+e[4]*i+e[7]*s,r[t+2]=e[2]*n+e[5]*i+e[8]*s}}var Nn="#fffdf4",$0="#ed194e",Nr={cherry(r){r.strokeStyle="#19654d",r.lineWidth=.117,r.lineCap="round",r.beginPath(),r.moveTo(-.5,-.31),r.quadraticCurveTo(.02,.1,.1,.83),r.quadraticCurveTo(.14,.14,.54,-.33),r.stroke(),r.fillStyle="#128654",r.beginPath(),r.moveTo(.09,.78),r.quadraticCurveTo(-.51,1.1,-.88,.57),r.quadraticCurveTo(-.2,.35,.09,.78),r.fill();for(let e of[-.47,.47]){let t=e<0?-.38:-.24;wn(r,e,t,.46,"#ba1739"),wn(r,e,t+.05,.435,"#ff1549"),wn(r,e-.18,t+.23,.103,Nn)}},daisy(r){r.fillStyle="#fff";for(let e=0;e<6;e++)r.beginPath(),r.ellipse(.65,0,.35,.152,0,0,Math.PI*2),r.fill(),r.rotate(Math.PI/3);wn(r,0,0,.36,"#ffbf16")},cloud(r){for(let e of[-.575,0,.575])wn(r,e,-.185,.425,"#fff");wn(r,0,.012,.63,"#fff")},love(r,e=Nn){r.fillStyle=e,r.beginPath(),r.moveTo(0,.47);for(let t of[1,-1])t===-1&&r.moveTo(0,.47),r.bezierCurveTo(t*.43,1.21,t*1.39,.62,t*.81,-.1),r.lineTo(0,-.91),r.lineTo(0,.47);r.fill()},stars(r){r.fillStyle="#ffda48",r.beginPath(),r.moveTo(.91,0);for(let e of[1,-1])r.quadraticCurveTo(e*.18,e*.12,0,e*1.1),r.quadraticCurveTo(-e*.18,e*.12,-e*.91,0);r.fill()}};function wn(r,e,t,n,i){r.beginPath(),r.fillStyle=i,r.arc(e,t,n,0,Math.PI*2),r.fill()}function K0(r){r.fillStyle=Nn,r.beginPath(),r.roundRect(-1,-.64,2,1.28,.1),r.fill(),r.strokeStyle="#ff91ad",r.lineWidth=.07,r.beginPath(),r.moveTo(-.96,.58),r.lineTo(0,-.13),r.lineTo(.96,.58),r.stroke(),r.scale(.4,.4),Nr.love(r,$0)}function J0(r){for(let e of[-1,1]){let t=n=>e*(.67-.11*n-.24*n*n);for(let n=0;n<6;n++)for(let i=0;i<2;i++){let s=.32-n*.1,o=i*.093;r.fillStyle=(n+i)%2?"#1e2744":Nn,r.beginPath(),r.moveTo(t(s)+e*o,s),r.lineTo(t(s)+e*(o+.094),s),r.lineTo(t(s-.101)+e*(o+.094),s-.101),r.lineTo(t(s-.101)+e*o,s-.101),r.fill()}}for(let e=-5;e<5;e++)for(let t=0;t<2;t++){let n=e*.103,i=.779+t*.1;r.fillStyle=(e+t)%2?"#202741":Nn,r.beginPath(),r.moveTo(n,i-.45*n*n),r.lineTo(n+.104,i-.45*(n+.104)**2),r.lineTo(n+.104,i+.101-.45*(n+.104)**2),r.lineTo(n,i+.101-.45*n*n),r.fill()}}function j0(r,e,t){r.beginPath(),r.rect(-1.02,-1.18,2.04,2.36),r.roundRect(-.596,-.496,1.192,1.04,.085),r.rect(-.105,1.049,.21,.131);for(let n of[-.299,0,.299]){let i=n?-.772:-.84;r.moveTo(n+.112,i),r.arc(n,i,.112,0,Math.PI*2)}r.clip("evenodd");for(let n=0;n<7;n++){let i=1.113-n*.345;for(let s=-3;s<=3;s++){let o=.051+(s-(n%2?0:.5))*.378;e(o,i,t==="stars"?.108:.116),t==="stars"&&wn(r,o-.057,i-.13,.014,"#ffda48")}}}function $a(r){if(!Object.hasOwn(Nr,r)&&r!=="checker")return null;let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d");t.setTransform(320,0,0,-320,384,384);function n(i,s,o,a=0,h=Nr[r],c){t.save(),t.translate(i,s),t.rotate(a),t.scale(o,o),h(t,c),t.restore()}if(r==="checker")J0(t);else if(r==="stars"||r==="daisy"||r==="cloud")j0(t,n,r);else{let i=r==="love"?K0:Nr[r];n(0,.837,.151,.09,i);for(let s of[-1,1])n(s*.489,.67,.078,-s*.29),n(s*.786,.073,.111,-s*.19),n(s*.662,-.553,.069,s*.2),wn(t,s*.228,.813,.024,Nn),wn(t,s*.75,-.135,.021,Nn),wn(t,s*.732,.269,.024,Nn),n(s*.237,-.967,.052,s*.29,Nr[r],Nn)}return e}function Th(r,e,t,n,i,s){let o=Math.cos(n),a=Math.sin(n),h=3/t;for(let c=0;c<t;c++){let l=1.73-(c+.5)*h;if(Math.abs(l)>(s?1.12:1.07))continue;let d=Math.floor(384-320*l)*768;for(let u=0,f=c*t;u<t;u++,f++){if(e[f]===-3)continue;let p=(u+.5)*h-1.5,m=p*o-e[f]*a;if(Math.abs(m)>.93)continue;let v=p*a+e[f]*o,g=s?s[0]*m+s[1]*l+s[2]*v:m,A=s?s[3]*m+s[4]*l+s[5]*v:l,M=i[(s?Math.floor(384-320*A)*768:d)+Math.floor(384+320*g)];if(!M)continue;let b=r[f],H=b&255,y=b>>8&255,_=b>>16&255,x=(M>>>24)*(.89/255),w=(H+y+_)/765,T=Math.max(0,w-.69)*172,S=.7+.36*w,C=(E,R)=>Math.min(255,E*(1-x)+(S*R+T)*x);r[f]=4278190080|C(H,M&255)|C(y,M>>8&255)<<8|C(_,M>>16&255)<<16}}}var ir={ice:{name:"アイスブルー",swatch:"#60cdff",rgb:[6409215,5283054,11920639,9684479,16734876,16745147,11873392],trans:[.81,.957,1]},mint:{name:"ミントグリーン",swatch:"#59dfbb",rgb:[3730877,2137749,12255210,6942671,16758574,16764740,12808497],trans:[.73,1,.895]},violet:{name:"ラベンダー",swatch:"#b094fa",rgb:[11962623,7821018,15125503,12164607,3070918,7208921,1664404],trans:[.905,.8,1]},rose:{name:"サクラピンク",swatch:"#ff89b7",rgb:[16745133,15224457,16763100,16752070,15941488,16733569,11215701],trans:[1,.76,.88]},mandarin:{name:"マンダリン",swatch:"#ff973f",rgb:[16748597,14899986,16767645,16753976,16011272,16740387,11221002],trans:[1,.75,.42]},dusk:{name:"ミッドナイト",swatch:"#3655a2",rgb:[3424657,2173289,8886236,4675231,12178926,11329279,5003667],trans:[.54,.62,.86]},cherry:{name:"チェリーピクニック",swatch:"#ff91a1",rgb:[16749216,15349861,16763066,16750714,14163770,16065341,9574981],trans:[1,.79,.77]},stars:{name:"ほしぞら",swatch:"#5161cf",rgb:[5529036,2367859,11581183,6775276,16763448,16767848,10114584],trans:[.63,.64,.99]},daisy:{name:"デイジー",swatch:"#69dcc1",rgb:[5039807,1352844,11730923,5959886,16759841,16767282,13399580],trans:[.75,1,.87]},checker:{name:"チェッカー",swatch:"#8695ad",rgb:[8753576,4277597,13226974,10069181,15677198,16729364,9840677],trans:[.79,.8,.79]},cloud:{name:"わたぐも",swatch:"#5dc2ff",rgb:[6671103,2655456,12906495,8765439,14743039,13825791,3636942],trans:[.77,.94,1]},love:{name:"ラブレター",swatch:"#ff6495",rgb:[16734095,15210843,16760021,16740771,16764626,16760783,10887508],trans:[1,.62,.78]}},nt=new Float32Array(65536*13),Ah=!1;function Q0(){let r=n=>Math.max(0,Math.min(1,n)),e=(n,i,s)=>r((i+s-Math.abs(n))/(2*s)),t=(n,i,s,o)=>e(n,s,.054)*e(i,o,.047);for(let n=0;n<65536;n++){let i=(n%256-127.5)/127.5,s=((n>>8)-127.5)/127.5,o=Math.sqrt(i*i+s*s);o>1&&(i/=o,s/=o);let a=Math.sqrt(Math.max(1e-5,1-i*i-s*s)),h=1-a,c=2*i*a,l=2*s*a,d=2*a*a-1,u=r(-.51*i+.65*s+.58*a),f=r(.83*i-.53*s+.29*a),p=r(-.39*i+.55*s+.74*a)**24,m=(t(c+.39+l*.28,l-.6,.32,.09)*.87+t(c+.78-l*.2,l-.12,.035,.55)*.9+t(c-.84+l*.21,l-.24,.047,.41)*.93+t(c-.33,l+.79,.43,.03)*.52)*r(1+d*2),v=(t(c+.66,l-.05,.075,.7)+t(c-.53,l+.02,.19,.73))*r(-d*3),g=r(c*.74-l*.66)**5,A=h**2,M=t(c+.16+l*.38,l-.41,.5,.025)*r(2*d)+t(c-.67,l+.07,.019,.62)*r(2*d),b=m*79+v*92+p*29+M*38+A*12,H=1-.54*t(l+.68+c*.26,c,.17,.84)*r(-3*d)-.51*h**5-.24*t(c-.87,l+.24,.073,.48)*r(d*8),y=.5+.5*Math.sin(57*a+c*7+l*3),_=28*y*h+52*A*Math.pow(y,4),x=n*13;nt[x]=h,nt[x+1]=A,nt[x+2]=u,nt[x+3]=f,nt[x+4]=m,nt[x+5]=p,nt[x+6]=g,nt[x+7]=b,nt[x+8]=H,nt[x+9]=_,nt[x+10]=l,nt[x+11]=c,nt[x+12]=v}Ah=!0}var Eh=[0,1,14,16,2,3,15];function Ka(r="ice",e=!1,t=!1){Ah||Q0();let n=256,i=new Uint8Array(18*n*n*4),s=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],{rgb:o,trans:a}=ir[r];Eh.forEach((c,l)=>s[c]=o[l]);let h=c=>Math.max(0,Math.min(1,c));for(let c of t?Eh:s.keys()){let l=s[c],d=l>>16,u=l>>8&255,f=l&255;for(let p=0,m=0;p<65536;p++,m+=13){let v=nt[m],g=nt[m+1],A=nt[m+2],M=nt[m+3],b=nt[m+4],H=nt[m+5],y=nt[m+6],_=nt[m+7],x=nt[m+8],w=nt[m+9],T=nt[m+10],S=nt[m+11],C=nt[m+12],E=(c<<18)+p*4,R=d,D=u,Z=f,N=0;if(c===0||c===1||c===14||c===16){let z=(c===0?.13:c===16?.16:c===14?.13:.31)+(r==="ice"?0:r==="dusk"?.11:.075),P=h(z+.3*v+.65*g+.034*A);if(N=(1-P)*255,R=(R-44*v)*P*x+_+y*38+w,D=(D-85*v)*P*x+_+7*A+w,Z=Z*P*(.31+.69*x)+_+y*19+w,e&&r!=="ice"){let I=Math.min(a[0]/.81,a[1]/.957,a[2]);R+=N*.73*(a[0]-I*.81),D+=N*.73*(a[1]-I*.957),Z+=N*.73*(a[2]-I),N*=I}}else if(c===2||c===3||c===15){let z=.77+.24*A-.07*M,P=b*44+H*130+v*36+23*y;R=R*z+P+25,D=D*z+P+19*A,Z=Z*z+P+30}else if(c===4||c===5||c===13){let z=.42+.45*A+.18*T+.14*S+b*.55+C*.83+.33*g+.17*Math.sin(T*15+S*4);R=R*z+25,D=D*z+24,Z=Z*z+32}else{let z=.69+.4*A+.18*M,P=11*b+12*H+v*15;R=R*z+P,D=D*z+P,Z=Z*z+P}i[E]=Math.max(0,Math.min(255,R)),i[E+1]=Math.max(0,Math.min(255,D)),i[E+2]=Math.max(0,Math.min(255,Z)),i[E+3]=N}}return i}var ao;function Hh(r){let e=new Map;return(t,n)=>{if(!e.has(t)){let i=Ka(t,r,!0);e.set(t,[0,1,2,3,14,15,16].map(s=>[s,i.slice(s<<18,s+1<<18)]))}for(let[i,s]of e.get(t))n(i,s)}}async function em(){let r=await fetch("mesh.gzdata");if(!r.ok)throw Error("mesh");let e=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,n]=new Uint32Array(e,0,2);if(t!==192532||n!==263840||e.byteLength!==8+t*25+n*12)throw Error("geometry");return{bytes:e,nv:t,nt:n}}var Ch=[1,0,0,0,1,0,0,0,1];function Rh(r,e,t){let n=Math.hypot(e,t);if(!r||!n)return Ch;let i=e/n,s=-t/n,o=.34*n*r,a=Math.cos(o),h=Math.sin(o),c=a-1;return[1+c*i*i,c*i*s,-h*i,c*i*s,1+c*s*s,-h*s,h*i,h*s,a]}function tm(r,e,t,n){let i=r.memory.buffer;new Uint8Array(i,r.geo(),e.bytes.byteLength).set(new Uint8Array(e.bytes)),new Uint8Array(i,r.atlas(),t.length).set(t);let s=document.createElement("canvas");s.width=852,s.height=736;let o=s.getContext("2d");o.drawImage(n,0,-112),new Uint8Array(i,r.screen(),852*736*4).set(o.getImageData(0,0,852,736).data),r.init();let a=new Float32Array(i,r.geo()+8,3*e.nv),h=new Float32Array(e.bytes,8,3*e.nv),c=new Float32Array(i,r.geo()+8+12*e.nv,3*e.nv),l=new Float32Array(e.bytes,8+12*e.nv,3*e.nv),d=new Uint8Array(e.bytes,8+24*e.nv+12*e.nt,e.nv),u=[[],[],[]];d.forEach((A,M)=>{let b=3*M;(A===2||A===15)&&a[b+1]<0&&u[1+Math.round(a[b]/.299)].push(b)});let f=!1,p=-1,m="ice",v,g=Hh(!0);return(A,M,b=-1,H="ice",y)=>{if(m!==H){let N=$a(H);v=N&&new Uint32Array(N.getContext("2d").getImageData(0,0,N.width,N.height).data.buffer),g(H,(z,P)=>new Uint8Array(i,r.atlas()+(z<<18),P.length).set(P)),m=H}let[_,x,w,T]=Array.isArray(b)?b:[-1,0,0,0];f&&(a.set(h),c.set(l));for(let N of new Set([p,_]))if(N>=0){let z=N===_?x:0,P=(N-1)*.299,I=N===1?-.84:-.772,k=Rh(z,w,T);for(let F of u[N]){let q=h[F]-P,ne=h[F+1]-I,L=h[F+2]-.379;a[F]=P+k[0]*q+k[3]*ne+k[6]*L,a[F+1]=I+k[1]*q+k[4]*ne+k[7]*L-.008*z,a[F+2]=.379+k[2]*q+k[5]*ne+k[8]*L-.047*z;let X=l[F],Q=l[F+1],Y=l[F+2];c[F]=k[0]*X+k[3]*Q+k[6]*Y,c[F+1]=k[1]*X+k[4]*Q+k[7]*Y,c[F+2]=k[2]*X+k[5]*Q+k[8]*Y}}p=_,f=!!y,y&&(Ya(a,y),Ya(c,y));let S=Math.min(1080,Math.max(820,Math.round(devicePixelRatio*(A.parentElement?.clientWidth||360))));A.width!==S&&(A.width=A.height=S);let C=r.draw(S,Math.cos(M),Math.sin(M)),E=new Uint32Array(i,C,S*S),R=C+1080*1080*4,D=r.depthBuffer?.()??R,Z=D+S*S*4<=i.byteLength&&new Float32Array(i,D,S*S);if(Z&&Z[0]===-3&&Z[Z.length-1]===-3){for(let N=0;N<E.length;N++)Z[N]===-3&&(E[N]=0);v&&Th(E,Z,S,M,v,y)}A.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,C,S*S*4),S,S),0,0)}}var nm=`#version 300 es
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
}`,im=`#version 300 es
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
}`;function rm(r,e,{bytes:t,nv:n,nt:i},s,o){let a=e.createProgram();for(let[P,I]of[[e.VERTEX_SHADER,nm],[e.FRAGMENT_SHADER,im]]){let k=e.createShader(P);if(e.shaderSource(k,I),e.compileShader(k),!e.getShaderParameter(k,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(k));e.attachShader(a,k)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));e.useProgram(a);let h=P=>e.getUniformLocation(a,P),c=h("rot"),l=h("width"),d=new Uint8Array(t,8+24*n+12*i,n),u=new Uint32Array(t,8+24*n,i*3),f=[[],[],[]];for(let P=0;P<u.length;P+=3){let I=d[u[P]];f[I===0?2:I===1||I===14||I===16?1:0].push(u[P],u[P+1],u[P+2])}let p=new Uint32Array(u.length),m=0,v=f.map(P=>{let I=m*p.BYTES_PER_ELEMENT;return p.set(P,m),m+=P.length,[P.length,I]});e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let P=0;P<3;P++)e.enableVertexAttribArray(P),e.vertexAttribPointer(P,P===2?1:3,P===2?e.UNSIGNED_BYTE:e.FLOAT,!1,0,P===2?d.byteOffset:8+P*12*n);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,p,e.STATIC_DRAW);function g(P,I){e.activeTexture(e.TEXTURE0+I);let k=e.createTexture();return e.bindTexture(P,k),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(P,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(P,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),k}e.uniform1i(h("lcd"),0),e.uniform1i(h("studio"),1),e.uniform1i(h("under"),2);let A=h("printed");e.uniform1i(h("printLayer"),3),g(e.TEXTURE_2D,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),g(e.TEXTURE_2D,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),g(e.TEXTURE_2D_ARRAY,1),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA8,256,256,18,0,e.RGBA,e.UNSIGNED_BYTE,s);let M=r.width,b=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,b),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,M,M);let H=()=>{let P=g(e.TEXTURE_2D,2);e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,M,M);let I=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,I),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:P,fb:I}},y=H(),_=H();e.enable(e.DEPTH_TEST),e.clearColor(1,1,1,0),e.uniform1f(l,M),e.viewport(0,0,M,M);let x=P=>e.drawElements(e.TRIANGLES,v[P][0],e.UNSIGNED_INT,v[P][1]);function w(P,I){e.bindFramebuffer(e.READ_FRAMEBUFFER,P.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,I),e.blitFramebuffer(0,0,M,M,0,0,M,M,e.COLOR_BUFFER_BIT,e.NEAREST)}let T=h("lean"),S=h("cap"),C=h("tilt"),E=h("transmission"),R=Hh(!1),D="ice";e.uniform3fv(E,ir.ice.trans);function Z(P,I=-1,k="ice",F){if(D!==k){let Q=$a(k);e.uniform1i(A,Q?1:0),Q&&(e.activeTexture(e.TEXTURE3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,Q)),e.activeTexture(e.TEXTURE1),R(k,(Y,ee)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,256,256,1,e.RGBA,e.UNSIGNED_BYTE,ee)),e.activeTexture(e.TEXTURE2),e.uniform3fv(E,ir[k].trans),D=k}let[q,ne,L,X]=Array.isArray(I)?I:[-1,0,0,0];e.uniformMatrix3fv(T,!1,F||Ch),e.uniformMatrix3fv(C,!1,Rh(ne,L,X)),e.uniform4f(S,(q-1)*.299,ne,L,X),e.uniform2f(c,Math.cos(P),Math.sin(P)),e.bindFramebuffer(e.FRAMEBUFFER,y.fb),e.bindTexture(e.TEXTURE_2D,_.tex),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),x(0),w(y,_.fb),e.bindTexture(e.TEXTURE_2D,y.tex),x(1),w(_,y.fb),e.bindTexture(e.TEXTURE_2D,_.tex),x(2),w(y,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}Z(0);let N=new Uint8Array(128);e.readPixels(Math.floor(M*.79),Math.floor(M*.425),1,32,e.RGBA,e.UNSIGNED_BYTE,N);let z=0;for(let P=0;P<N.length;P+=4)N[P+1]>108&&N[P+2]>140&&z++;if(e.getError()!==e.NO_ERROR||z<16)throw Error("Missing transmission in material preview");return on.bind({gl:e,W:M,program:a,a:y,b:_,output:r,transfer:w,pressPose:Xa}),(P,I,k,F,q)=>{if(e.isContextLost())throw Error("context lost");Z(I,k,F,q),P.width!==M&&(P.width=P.height=M);let ne=P.getContext("2d");ne.clearRect(0,0,M,M),ne.drawImage(r,0,0)}}async function Ih(r){let e=document.createElement("canvas");e.width=e.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let t=em(),n=fetch("raster.wasm").then(d=>d.arrayBuffer()).then(d=>WebAssembly.compile(d)).catch(()=>null),i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,depth:!1,antialias:!1}),s=Ka(),o=await t,a,h;if(i)try{a=rm(e,i,o,s,r)}catch(d){console.warn(d)}let c=await n,l=()=>{if(!c)throw Error("Software renderer unavailable");return h??=tm(new WebAssembly.Instance(c).exports,o,s,r)};return a||(a=l()),ao=(d,u,f,p,m)=>{let v=Xa(p);try{a(d,u,p,m,v)}catch(g){console.warn(g),on.lost(),a=l(),a(d,u,p,m,v)}Sh(d,v)}}var Ja,Zh,Ph;function co(r,e,t=0){if(!ao||!Object.hasOwn(ir,e))return!1;Ja??=document.createElement("canvas"),(e!==Zh||t!==Ph)&&(ao(Ja,t,!1,-1,e),Zh=e,Ph=t);let n=r.getContext("2d"),i=r.width;n.clearRect(0,0,i,i),n.drawImage(Ja,0,0,i,i);let s=Math.cos(t),o=document.querySelector(".room canvas.scene");return s>.09&&o?.width&&o.height&&!o.closest(".static-room")&&(n.save(),n.translate(i*(.5+.12*Math.sin(t)),i*(.5+.206/3)),n.scale(i*s/3,i/3),n.beginPath(),n.roundRect(-.56,-.484,1.12,.968,.064),n.clip(),n.drawImage(o,-.56,-.484,1.12,.968),n.restore()),!0}var lo=-.28,sm=2*Math.PI,om=(r,e)=>Math.atan2(Math.sin(e-r),Math.cos(e-r));function Lh(r,e,t,n){let i=r.querySelector("canvas"),s=r.querySelector("img"),o=e.querySelector("span"),a=r.getRootNode().querySelector("#gesture"),h,c,l,d,u,f,p,m,v;function g(){clearTimeout(u),h&&!d&&(d=requestAnimationFrame(A))}function A(y){if(d=0,!h)return;let _=Math.max(0,Math.min(y-f,70));if(f=y,l){let{from:S,distance:C,time:E,ms:R}=l,D=Math.max(0,Math.min((y-E)/R,1));p=S+C*D*D*(3-2*D),D===1&&(l=null)}else if(!c&&m){let S=Math.exp(-_*.0054);p+=m*(1-S)/.0054,m*=S,Math.abs(m)<8e-5&&(m=0)}let x=!!(l||m||c),w=Math.cos(p)<0,T=co(i,h.key,p);w!==v&&(v=w,o.textContent=v?"表面を見る":"裏面を見る",T||n(s,h,v)),a.hidden=!T,s.hidden=T,x&&!c?g():(!T||!t&&!w)&&(u=setTimeout(g,T?75:400))}function M(y,_){m=0,t?(p+=y,l=null):l={time:performance.now(),from:p,distance:y,ms:_},g()}function b(){let y=(Math.floor(p/Math.PI+.5)+1)*Math.PI;M(y-p,830)}e.onclick=b,r.onclick=y=>{y.detail||b()},r.onkeydown=y=>{(y.key==="ArrowRight"||y.key==="ArrowLeft")&&(y.preventDefault(),M(y.key==="ArrowLeft"?-Math.PI/6:Math.PI/6,220))},r.onpointerdown=y=>{!y.isPrimary||y.button!==0||(r.setPointerCapture(y.pointerId),c={id:y.pointerId,x:y.clientX,last:y.clientX,time:y.timeStamp,from:p,moved:!1},m=0,l=null)},r.onpointermove=y=>{if(!c||c.id!==y.pointerId)return;let _=y.clientX-c.x;if(!c.moved&&Math.abs(_)<4)return;c.moved=!0;let x=sm/(r.clientWidth*.94);p=c.from+_*x;let w=(y.clientX-c.last)*x/Math.max(8,y.timeStamp-c.time);m=Math.max(-.022,Math.min(.022,.45*m+.55*w)),c.time=y.timeStamp,c.last=y.clientX,g()},r.onpointerup=y=>{if(!c||c.id!==y.pointerId)return;let _=c;if(c=null,!_.moved){b();return}(t||y.timeStamp-_.time>85)&&(m=0),g()},r.onpointercancel=r.onlostpointercapture=y=>{c?.id===y.pointerId&&(m=0,c=null,g())};function H(){cancelAnimationFrame(d),clearTimeout(u),d=0,c=l=h=null,m=0}return{start(y,_){H(),h=y,v=null,i.width=i.height=Math.min(1080,Math.ceil(r.clientWidth*Math.max(2,devicePixelRatio))),s.hidden=!0,f=performance.now(),p=_&&!t?lo:0,p&&(l={time:f,from:p,distance:-p,ms:720}),A(f)},returnToShelf(){c=null,M(om(p,lo),520)},stop:H}}var si=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+r+'">'+ri[r]+"</svg>",oi=r=>r.toLocaleString("ja-JP")+" pt",ho=new WeakMap;function kh(r,e){let t=0,n=[350,1100];r.style.opacity="0",delete r.dataset.failed;function i(){r.onload=r.onerror=null}function s(){r.onload===s&&(r.style.opacity="",i())}function o(){if(r.onerror===o){if(t===n.length){r.dataset.failed="1",i();return}setTimeout(()=>{r.onerror===o&&r.isConnected&&(r.src=e)},n[t++])}}r.onload=s,r.onerror=o,r.src=e}function Dh({viewer:r,asset:e,store:t,reduced:n,roomMount:i,spotlight:s}){if(ho.has(r))return ho.get(r);let o=document.createElement("div");o.dataset.ppShop="1";let a=o.attachShadow({mode:"open"});a.innerHTML=`
 <style>${so}
${mh}
${gh}</style>
 <dialog class="shop" aria-labelledby="panelTitle">
  <div class="bar">
   <button class="cap" id="back" aria-label="戻る">${si("back")}</button>
   <h2 tabindex="-1" id="panelTitle">端末ショップ</h2>
   <button class="cap" id="close" aria-label="閉じる">${si("cross")}</button>
  </div>
  <div class="surfaces">
   <section class="content" id="list">
    <nav aria-label="種類">
     <i class="lens"></i><button>カラー</button><button>スペシャル</button><button>所持中</button>
    </nav>
    <div class="wallet ink">${si("wallet")}<span>所持ポイント</span><small>（試作）</small><b id="balance"></b></div>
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
      <button class="cap" id="left" aria-label="前の端末">${si("back")}</button>
      <button class="cap" id="right" aria-label="次の端末">${si("next")}</button>
     </div>
     <div class="rotate">
      <small id="gesture">左右にドラッグして回転</small>
      <button id="turn">
       <svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7C-4 9 2 17 12 17s16-8 3-10m3-3-3 3 3 3"/></svg>
       <span>裏面を見る</span>
      </button>
     </div>
     <div class="imprintArea ink">
      <div class="caption">${si("device")}<h2 tabindex="-1" id="name"></h2></div>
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
 </dialog>`;let h=document.createElement("button");h.type="button",h.className="pp-shop-key",h.title="端末ショップ",h.setAttribute("aria-label",h.title),h.setAttribute("aria-haspopup","dialog"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 1 0 0 18.4c1.9 0 2.7-1.6 1.6-3.1-1.6-2.3.1-3.9 2.5-3.9h1.8c2.3 0 3.4-1.4 3.4-3.5C21.3 6.2 16.8 2.8 12 2.8Z"/><g fill="currentColor" stroke="none"><circle cx="7.1" cy="12.6" r="1.35"/><circle cx="9.3" cy="8.1" r="1.35"/><circle cx="14.7" cy="7.7" r="1.35"/></g></svg>';let c=document.createElement("style");c.textContent=".pp-shop-key{display:grid;place-items:center;position:absolute;right:3%;bottom:4%;width:44px;height:44px;z-index:3;touch-action:manipulation;background:none;border:none;padding:0;color:var(--mute,#596273);cursor:pointer}.pp-shop-key svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}.viewer:has(.pp-shop-key):not(:has(.stage.open)):not(.in-hand) .inspect{bottom:calc(4% + 45px)}.viewer:has(.stage.open) .pp-shop-key,.viewer.in-hand .pp-shop-key{display:none}html.pp-shop-open{overflow:hidden}",document.head.append(c),document.body.append(o),r.append(h);let l=V=>a.querySelector(V),d=l("dialog"),u=l("#list"),f=l(".grid"),p=[...a.querySelectorAll("nav button")],m=l("#detail"),v=l(".big"),g=l("#action"),A=l("#buy"),M=V=>V.focus({preventScroll:!0}),b=(V,W)=>e("d"+wi.indexOf(V)+"-"+Number(W)+".webp"),H=Lh(v,l("#turn"),n,(V,W,ie)=>kh(V,b(W,ie))),y=new Map,_=0,x=[],w=null,T=!1,S=!1,C,E,R,D=(V,W)=>W.owned.includes(V.id),Z=(V,W)=>W.equipped===V.id?"使用中":D(V,W)?"所持中":"";function N(V){let W=document.createElement("button");return W.className="pedestal",W.innerHTML=xh(V)+`
    <span class="offer ink">
     ${si("device")}<span class="offer-state"></span>
     <b>${oi(V.price)}</b>${si("next")}
    </span>`,W.onclick=()=>ne(V),W}function z(){if(!d.open||w)return;let V=x.filter(te=>!y.get(te).dataset.rendered);if(!V.length)return;let W=V.find(te=>y.get(te).querySelector("img").hidden)||V[0],ie=y.get(W),ce=ie.querySelector("canvas"),de=ie.querySelector("img"),Pe=Math.min(420,Math.ceil(ce.offsetWidth*Math.max(2,devicePixelRatio)));if(ce.width=ce.height=Pe,co(ce,W.key,lo))ie.dataset.rendered="1",de.hidden=!0;else if((de.hidden||de.dataset.failed)&&(de.hidden=!1,kh(de,b(W,!1))),!V.some(te=>y.get(te).querySelector("img").hidden)){R=setTimeout(z,500);return}C=requestAnimationFrame(z)}function P(){let V=t.state();l("#balance").textContent=oi(V.balance);for(let ie of a.querySelectorAll(".warning"))ie.hidden=V.persistent,ie.textContent="保存できないため、変更はこのページを開いている間だけ有効です。";x=yh.filter(ie=>_===0?!ie.pattern:_===1?ie.pattern:D(ie,V));for(let ie of x){y.has(ie)||y.set(ie,N(ie));let ce=y.get(ie),de=Z(ie,V);ce.dataset.state=de,ce.querySelector(".offer-state").textContent=de||"未所持"}let W=x.map(ie=>y.get(ie));(W.length!==f.children.length||W.some((ie,ce)=>ie!==f.children[ce]))&&f.replaceChildren(...W),cancelAnimationFrame(C),clearTimeout(R),w?S||F():C=requestAnimationFrame(z)}function I(V){_=V,k(!1),p.forEach((W,ie)=>W.setAttribute("aria-pressed",ie===_)),l(".lens").style.transform="translateX("+_*100+"%)",P(),u.scrollTop=0}p.forEach((V,W)=>V.onclick=()=>I(W));function k(V){l("#reset").hidden=V,l("#askReset").hidden=!V,V&&(l("#keep").focus(),u.scrollTop=u.scrollHeight)}l("#reset").onclick=()=>k(!0),l("#keep").onclick=()=>{k(!1),M(l("#reset"))},l("#restore").onclick=()=>{t.reset(),I(0),M(p[0])};function F(V=!1){let W=t.state(),ie=w,ce=D(ie,W),de=W.equipped===ie.id,Pe=ie.price-W.balance;(ce||Pe>0)&&(T=!1),l("#name").textContent=ie.name,l("#model").textContent=ie.model,l("#status").textContent=Z(ie,W),l("#price").textContent=oi(ie.price),l("#message").textContent=T?"この端末を購入しますか？":V?"購入しました":!ce&&Pe>0?"あと "+oi(Pe)+" 必要です":"",l("#calculation").textContent=T?"購入後の残高　"+oi(W.balance)+" → "+oi(W.balance-ie.price):"所持ポイント（試作）　"+oi(W.balance),g.hidden=T,g.disabled=de||!ce&&Pe>0,g.textContent=de?"使用中":ce?"着せ替える":oi(ie.price)+" で購入する",l("#buy").hidden=l("#cancel").hidden=!T,l("#left").hidden=l("#right").hidden=x.length<2||T}g.onclick=()=>{S||!w||(D(w,t.state())?t.equip(w.id).ok?J():F():(T=!0,F(),T&&l("#cancel").focus()))},l("#cancel").onclick=()=>{T=!1,F(),g.focus()},A.onclick=()=>{if(!T||!w||S)return;T=!1;let V=t.buy(w.id);F(V.ok),g.focus()};function q(V,W=!1){E?.cancel();let ie=y.get(V).querySelector(".toy");ie.style.visibility="hidden";let ce=ie.getBoundingClientRect(),de=v.getBoundingClientRect(),Pe=ce.x+ce.width/2-de.x-de.width/2,te=ce.y+ce.height/2-de.y-de.height/2,se=[{transform:"translate("+Pe+"px,"+te+"px) scale("+ce.width/de.width+") rotate(10deg)"},{transform:"translate(0,-3px) scale(1.014) rotate(-2deg)",offset:.74},{transform:"none"}];n||(W&&(se.reverse(),se[1].offset=.16),E=v.animate(se,{duration:W?600:900,fill:"both",easing:W?"cubic-bezier(.45,0,.14,1)":"cubic-bezier(.18,.62,.24,1)"}))}function ne(V,W=0){S||(w&&(y.get(w).querySelector(".toy").style.visibility=""),w=V,T=!1,F(),u.inert=!0,m.hidden=!1,m.scrollTop=0,l("#back").style.visibility="",H.start(V,!W),W?n||(E?.cancel(),E=v.animate([{opacity:.3,transform:"translateX("+W*42+"px) scale(.96)"},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.74,.24,1)"})):(M(l("#name")),q(V)))}function L(V){w&&!T&&ne(x[(x.indexOf(w)+V+x.length)%x.length],V)}l("#left").onclick=()=>L(-1),l("#right").onclick=()=>L(1);function X(){S=!1,T=!1;for(let V of f.querySelectorAll(".toy"))V.style.visibility="";u.classList.remove("returning"),E?.cancel(),E=null,H.stop(),m.hidden=!0,m.inert=!1,m.classList.remove("returning"),u.inert=!1,l("#back").style.visibility="hidden",w=null}let Q=ph(a,{trigger:h,asset:e,close:J,roomMount:i,spotlight:s});function Y(){if(Q.back()||S)return;if(T){l("#cancel").click();return}if(!w){J();return}let V=y.get(w),W=()=>{X(),P(),M(V.isConnected?V:p[_])};if(n||!V.isConnected){W();return}S=!0;let ie=V.getBoundingClientRect(),ce=u.getBoundingClientRect();(ie.bottom>ce.bottom||ie.top<ce.top)&&(u.scrollTop+=ie.top-ce.top+(ie.height-ce.height)/2),u.classList.add("returning"),m.classList.add("returning"),m.inert=!0,H.returnToShelf(),q(w,!0),E.onfinish=W}l("#back").onclick=Y,d.oncancel=V=>{V.preventDefault(),Y()},d.onclick=V=>{if(V.target!==d)return;let W=d.getBoundingClientRect();(V.clientX<W.left||V.clientX>W.right||V.clientY<W.top||V.clientY>W.bottom)&&J()};function ee(){d.open||document.querySelector(":modal")||(X(),d.showModal(),h.setAttribute("aria-expanded","true"),document.documentElement.classList.add("pp-shop-open"),I(0),M(l("#panelTitle")))}function J(){d.open&&(cancelAnimationFrame(C),clearTimeout(R),Q.reset(),d.close(),X(),document.documentElement.classList.remove("pp-shop-open"),h.setAttribute("aria-expanded","false"),h.isConnected&&M(h))}h.onclick=ee,l("#close").onclick=J;let oe=t.subscribe(()=>{d.open&&P()}),le={open:ee,close:J,trigger:h,destroy(){J(),oe(),h.remove(),o.remove(),c.remove(),ho.delete(r)}};return ho.set(r,le),le}function Nh({viewport:r,paint:e,reduced:t}){let n=document.createElement("style");n.textContent=ah,document.head.append(n),on.init(e);let i=wh(window),{trigger:s,close:o}=Dh({viewer:r,store:i,reduced:t,asset:c=>new URL("./shop/"+c,import.meta.url).href});s.classList.add("color-key");let a;function h({equipped:c}){if(a===c)return;a=c;let l=wi.find(d=>d.id===c);r.dataset.shell=l.key,s.setAttribute("aria-description","現在は"+l.name),e()}return h(i.state()),i.subscribe(h),{close:o,watchBalance(c){return c(i.state().balance),i.subscribe(({balance:l})=>c(l))},color:c=>Ws(c)??bh(a,c),enable(c){s.hidden=!c}}}var Uh=`.hand-lcd,.hardware,.hand-badge,.hand-status{display:none}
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
`;var Xt=(r,e,t)=>"M"+(r-t)+" "+e+"a"+t+" "+t+" 0 1 0 "+2*t+" 0a"+t+" "+t+" 0 1 0 "+-2*t+" 0Z",gn=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"q"+i+" 0 "+i+" "+i+"v"+(n-2*i)+"q0 "+i+" "+-i+" "+i+"h"+(2*i-t)+"q"+-i+" 0 "+-i+" "+-i+"v"+(2*i-n)+"q0 "+-i+" "+i+" "+-i+"Z",Fh=Object.fromEntries(Object.entries(Qi).map(([r,e])=>[r,e.line]));Object.assign(Fh,{mail:gn(2,4.5,20,15,3.6)+"M2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6",home:"M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z",heart:"M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z",device:"M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2"+gn(8,9,8,6,1.6)+"M9 18h.1m2.9 0h.1m2.9 0h.1",settings:"M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5"+Xt(9,7,3)+Xt(15,17,3),people:Xt(8.5,7.5,4)+"M2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20",room:"M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21",bell:"M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21",sharing:"M7 10V7a5 5 0 0 1 10 0V10"+gn(4,10,16,11,3)+"M12 14v2.5",reply:"M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z",edit:"M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10",photo:gn(2,4,20,16,3)+"M2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2",pin:"M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22Z"+Xt(12,10,2.7),train:gn(4,2.6,16,16.4,5)+"M4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3",cat:"M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"});var cm={mail:gn(2,5,20,14,1)+"M2.65 5.8 11.3 12.55Q12 13.1 12.7 12.55L21.35 5.8",home:"M1.5 11.1 12 2.7 22.5 11.1M4.4 8.8V21H10V14H14V21H19.6V8.8",date:gn(3,4.5,18,16.5,1.4)+"M7.7 1.7V7M16.3 1.7V7M3 9.7H21M6.6 13.6H9M10.8 13.6H13.2M15 13.6H17.4M6.6 17.3H9M10.8 17.3H13.2",heart:"M12 20.6 3.9 12.5A5.15 5.15 0 0 1 11.2 5.2L12 6 12.8 5.2A5.15 5.15 0 0 1 20.1 12.5Z",device:"M12 4.4C7.8 4.4 3.7 11.1 3.7 15.1C3.7 24.3 20.3 24.3 20.3 15.1C20.3 11.1 16.2 4.4 12 4.4ZM13.5 4.6Q14.3 2.9 16.2 2.2"+gn(7.8,9.4,8.4,5.4,.7)+"M8 17.9h1.8m1.3 0h1.8m1.3 0H16",room:"M2.5 7.5 12 2.7 21.5 7.5V16.6L12 21.4 2.5 16.6ZM2.5 7.5 12 12.3 21.5 7.5M12 12.3V21.4M12 2.7V7.7",settings:"M2 7H6.4M11.6 7H22M2 17H12.4M17.6 17H22"+Xt(9,7,2.6)+Xt(15,17,2.6),cat:"M2.2 14 5.3 3H6.7L10 8H14L17.3 3H18.7L21.8 14Q22 17 19 19Q16.6 20.7 12 20.7T5 19Q2 17 2.2 14ZM7.6 12.4v3.1m8.8-3.1v3.1M10 16.5Q11 18 12 16.5Q13 18 14 16.5",people:Xt(8,7.5,3.6)+"M2 21V19A5 5 0 0 1 7 14H9A5 5 0 0 1 14 19V21ZM15 4A3.6 3.6 0 0 1 15 11.2M16 14H17Q22 14 22 19V21H17",user:Xt(12,7.4,4.2)+"M4.5 21V19Q4.5 14.2 12 14.2Q19.5 14.2 19.5 19V21Z",pin:"M12 22 6.2 14A7.2 7.2 0 1 1 17.8 14Z"+Xt(12,9.65,2.65),train:gn(4,2.5,16,16,3)+"M4 6.5H20M4 12H20M12 6.5V12M7 15.3H9.3M14.7 15.3H17M8 18.5 5 22M16 18.5 19 22",wallet:"M20 7V3.5H4.75A1.75 1.75 0 0 0 3 5.25V19Q3 20.5 4.5 20.5H21V7H4.75A1.75 1.75 0 0 1 3 5.25M21 11H17A2.75 2.75 0 0 0 17 16.5H21",ticket:"M2 5H22V9.5A2.5 2.5 0 0 0 22 14.5V19H2V14.5A2.5 2.5 0 0 0 2 9.5ZM14.5 5V8M14.5 10.5V13.5M14.5 16V19",bell:"M12 1.6V4M3 17.5 5.8 14.7V10.2a6.2 6.2 0 0 1 12.4 0V14.7L21 17.5ZM9.5 20A2.56 2.56 0 0 0 14.5 20",sharing:gn(4.3,10,15.4,11,1)+"M7.4 10V7A4.6 4.6 0 1 1 16.6 7V10M12 13.5V17.5",photo:gn(2,4.5,20,15,1.3)+"M2 17 8 11 13.4 16.4 16.7 13.1 22 18.4"+Xt(15.4,9,1.1),book:"M2 4H8.5Q11 4 12 6Q13 4 15.5 4H22V19H15.5Q13 19 12 21Q11 19 8.5 19H2ZM12 6V21",chat:"M2 3H16V13H9L5 16.5V13H2ZM10 16V18H16L20 21.5V18H22V8H19",reply:"M2 11.5 10 4.5V8.2H12.5Q21 8.2 21 17V19.6Q17.7 14.8 12.5 14.8H10V18.5Z",edit:"M3 21V16.6L16.7 2.9Q17.3 2.3 17.9 2.9L21.1 6.1Q21.7 6.7 21.1 7.3L7.4 21ZM14.2 5.4 18.6 9.8M3 16.6 7.4 21",zoom:Xt(10,10,7.35)+"M15.2 15.2 21.8 21.8M6.1 10H13.9M10 6.1V13.9",trash:"M2 6.5H22M8.5 6.5V3H15.5V6.5M5 6.5 6 21H18L19 6.5M10 10V17.5M14 10V17.5",eye:"M2 12Q6.2 4.8 12 4.8T22 12Q17.8 19.2 12 19.2T2 12Z"+Xt(12,12,3.4),external:"M12 4H3.5V20.5H20V12M14 3H21V10M21 3 10.5 13.5",check:"M3.5 12 9.4 17.9 20.5 6.8",plus:"M12 3.5V20.5M3.5 12H20.5",minus:"M3.5 12H20.5",cross:"M5 5 19 19M5 19 19 5",back:"M15.7 4.5 8.2 12 15.7 19.5",next:"M8.3 4.5 15.8 12 8.3 19.5",stack:"M2 7.6 12 2.6 22 7.6 12 12.6ZM2 12 12 17 22 12M2 16.4 12 21.4 22 16.4",clock:Xt(12,12,9.2)+"M12 5.8V12L16.8 14.8"},Wt=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"l"+i+" "+i+"v"+(n-2*i)+"l-"+i+" "+i+"h"+(2*i-t)+"l-"+i+" -"+i+"v"+(2*i-n)+"Z",lm={mail:Wt(2,5,20,14,1)+"M3 6 10 12H14L21 6",home:"M2 11 11 3H13L22 11M5 9V21H10V15H14V21H19V9",date:Wt(3,5,18,16,2)+"M8 2V7M16 2V7M3 10H21M7 14H9M11 14H13M15 14H17M7 17.5H9M11 17.5H13M15 17.5H17",heart:"M12 21 2 11V7L5 4H9L12 7 15 4H19L22 7V11Z",device:"M10 5H14L17 8 20 14V18L17 21H7L4 18V14L7 8ZM13 5 16 2H18M8 10H16V15H8ZM8 18H10M11 18H13M14 18H16",room:"M2 8 11 3H13L22 8V16L13 21H11L2 16ZM2 8 11 13H13L22 8M12 13V21M12 3V8",settings:"M2 7H6M12 7H22M2 17H12M18 17H22"+Wt(6,4,6,6,2)+Wt(12,14,6,6,2),cat:"M2 13 5 3H7L10 8H14L17 3H19L22 13V17L18 21H6L2 17ZM7 12V15M17 12V15M10 16V17H14V16",people:Wt(5,4,7,7,2)+"M2 21V18L6 14H11L15 18V21ZM15 4H18L20 6V9L18 11H15M16 14H18L22 18V21H18",user:Wt(8,3,8,8,2.5)+"M4 21V18L8 14H16L20 18V21Z",pin:"M12 22 5 13V7L9 3H15L19 7V13Z"+Wt(9.5,7.5,5,5,1),train:Wt(4,3,16,16,3)+"M4 11H20M8 7H16M7 15H9M15 15H17M8 19 5 22M16 19 19 22",wallet:"M19 7V3H5L3 5V19L5 21H21V7H5L3 5M21 11H16L14 13V15L16 17H21",ticket:"M2 5H22V9L20 11V13L22 15V19H2V15L4 13V11L2 9ZM14 5V8M14 11V13M14 16V19",bell:"M12 2V5M3 18V17L6 14V9L10 5H14L18 9V14L21 17V18ZM10 21H14",sharing:Wt(4,10,16,11,2)+"M7 10V6L10 3H14L17 6V10M12 14V18",photo:Wt(2,4,20,16,2)+"M2 17 8 11 13 16 16 13 22 19M14 9H17",book:"M2 4H9L12 6 15 4H22V19H15L12 21 9 19H2ZM12 6V21",chat:"M2 5 4 3H14L16 5V11L14 13H8L4 17V13H2ZM10 16 12 18H16L20 22V18H22V10L20 8H19",reply:"M2 11 10 4V8H15L19 10 22 15V20L17 16 14 15H10V19Z",edit:"M3 21V16L16 3H18L21 6V8L8 21ZM14 5 19 10",zoom:Wt(3,3,14,14,4)+"M15 15 22 22M6 10H14M10 6V14",trash:"M2 6H22M8 6V3H16V6M5 6V19L7 21H17L19 19V6M10 10V17M14 10V17",eye:"M2 12 9 5H15L22 12 15 19H9Z"+Wt(9,9,6,6,2),external:"M12 5H5L3 7V19L5 21H18L20 19V12M14 3H21V10M21 3 10 14",check:"M3 12 9 18 21 6",plus:"M12 3V21M3 12H21",minus:"M3 12H21",cross:"M5 5 19 19M5 19 19 5",back:"M16 5H14L7 12 14 19H16",next:"M8 5H10L17 12 10 19H8",stack:"M2 8 10 3H14L22 8 14 13H10ZM2 12 10 17H14L22 12M2 16 10 21H14L22 16",clock:Wt(3,3,18,18,5)+"M12 6V12L16 16"},Oh={a:Fh,b:cm,c:lm};for(let r of Object.values(Oh))r.like=r.heart;var U_=Object.keys(Qi);function hm(r,e){if(e==="lcd")return'<path d="'+Qi[r][24]+'" fill="currentColor" stroke="none"/>';let t=Oh[e];if(!t?.[r])throw Error("Missing "+e+"/"+r);let n={a:1.7,b:1.85,c:2}[e];return'<path fill="'+(r==="like"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="'+(e==="a"?"round":"butt")+'" stroke-linejoin="round" d="'+t[r]+'"/>'}function Bh(r,e,t=24){return'<svg viewBox="0 0 24 24" width="'+t+'" height="'+t+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+hm(r,e)+"</svg>"}var zh=`/* Project about the same LCD centre as the handheld (40.7333% + 32.2667% / 2). */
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
`;var Vh="cubic-bezier(.42,0,.18,1)",Qa=870,uo=Qa+1090,ja=r=>Mi.find(e=>e.id===r&&e.id!==0&&!e.owner&&!e.invited&&kr(e)),Gh=r=>r.focus({preventScroll:!0});function qh({detail:r,body:e,panel:t,pad:n,badge:i,reduced:s,change:o,ready:a}){let h=document.createElement("style");h.textContent=zh,document.head.append(h);let c=t.querySelector(".lcd-picker"),l,d=!1,u,f,p=[],m=(x,w,T)=>{let S=x.animate(w,{duration:T,fill:"both",id:"communication"});return p.push(S),S};function v(){d=!1,cancelAnimationFrame(u);for(let x of p)x.onfinish=null,x.cancel();p.length=0,f?.remove(),f=null,r.removeAttribute("data-communicating"),i.removeAttribute("aria-label"),e.inert=!1}function g(){v(),l=null}function A(){if(!l)return;let{restore:x}=l;g(),o(0),c.hidden=!1,n.inert=!0,x(),s||e.animate([{opacity:.45},{opacity:1}],{duration:180,easing:"ease-out"})}function M(){let x=document.createElement("div"),w=document.createElement("div");x.className="lcd-departure",w.className="lcd-source",x.inert=!0,x.setAttribute("aria-hidden","true");let T=e.cloneNode(!0),S=e.querySelectorAll("canvas");T.querySelectorAll("[id]").forEach(E=>E.removeAttribute("id")),T.querySelectorAll("canvas").forEach((E,R)=>{E.getContext("2d").drawImage(S[R],0,0)});let C=document.createElement("div");return C.className="lcd-grid",T.querySelector(".hand-lcd").append(C),w.append(T),x.append(w),r.append(x),f=x,{source:T,grid:C}}function b(x){if(x===l){if(!ja(x.demoId)){A();return}v(),o(x.demoId),Gh(e)}}function H(x){if(l!==x)return;if(!ja(x.demoId)){A();return}if(s){c.hidden=!0,n.inert=!1,b(x);return}let{source:w,grid:T}=M();c.hidden=!0,n.inert=!1,o(x.demoId),r.setAttribute("data-communicating",""),i.lastChild.textContent=" 取り消す",i.setAttribute("aria-label","通信を取り消す"),Gh(i);let S=r.clientHeight/e.offsetWidth,C=Math.min(.48,S*.658),E=Math.max(1.86,S/.239);m(f,[{maskPosition:"0px 0px"},{maskPosition:"0px -96px"}],200),m(w.querySelector(":scope > canvas"),[{opacity:1},{opacity:0}],465),m(w.querySelector(".hardware"),[{opacity:1},{opacity:0}],185),m(w,[{transform:"scale(1)",easing:Vh},{transform:"scale("+E+")"}],845),m(T,[{opacity:0},{opacity:1}],235),m(f,[{opacity:1},{opacity:1,offset:.54},{opacity:0}],Qa);let R=m(e,[{transform:"scale(.19)",opacity:0},{transform:"scale(.19)",opacity:0,offset:175/uo,easing:"cubic-bezier(.33,.04,.16,1)"},{transform:"scale(.305)",opacity:1,offset:432/uo,easing:"cubic-bezier(.22,.68,.18,1)"},{transform:"scale("+C+")",opacity:1,offset:Qa/uo,easing:Vh},{transform:"scale(1)",opacity:1}],uo);R.onfinish=()=>b(x)}function y(x){if(l||x.panel!==t||!ja(x.demoId)||!c||c.hidden||c.dataset.key!=="people"||!r.open){x.restore();return}l=x,d=!0,e.inert=!0;let w=()=>{if(x===l){if(!a()){u=requestAnimationFrame(w);return}H(x)}};s?w():u=requestAnimationFrame(w)}let _;return c.addEventListener("pointerdown",x=>{x.isPrimary&&c.dataset.key==="people"&&(_={id:x.pointerId,x:x.clientX,y:x.clientY,button:x.target.closest("button")})}),c.addEventListener("pointermove",x=>{_?.id===x.pointerId&&Math.hypot(_.x-x.clientX,_.y-x.clientY)>8&&(_=null)}),c.addEventListener("pointercancel",()=>_=null),c.addEventListener("click",x=>{if(c.dataset.key!=="people")return;let w=_;_=null,(x.pointerType||x.detail)&&w?.button!==x.target.closest("button")&&(x.preventDefault(),x.stopImmediatePropagation())},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&d&&A()}),{open:y,stop:g,back:A,get busy(){return d}}}var Wh=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Qi[r][24]+'"/></svg>',Si=[["mail","お手紙"],["book","本棚"],["heart","ふれあい"],["people","通信"],["wallet","おさいふ"]],um=["SELECT","ENTER","BACK"];function ec({detail:r,canvas:e,large:t,room:n,stage:i,reduced:s,paint:o,tap:a,hello:h,turn:c,face:l}){let d=document.createElement("style");d.textContent=Uh,document.head.append(d);let u=r.querySelector(".turn"),f=r.querySelector(".close"),p=(U,ae,j,Ae="")=>{let ke=document.createElement(ae);return ke.className=j,ke.innerHTML=Ae,U.append(ke),ke},m=p(u,"div","hand-lcd"),v=p(m,"button","touch-room");v.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転");let g=p(m,"div","lcd-menu"),A=p(g,"span","lcd-title");A.setAttribute("aria-live","polite");let M=Si.map(([U,ae],j)=>{let Ae=p(g,"button","lcd-choice",Gs(U));return Ae.dataset.item=U,Ae.setAttribute("aria-label",ae),Ae.onclick=()=>{w&&!S&&!E&&qe.menu(),x=j,de()},Ae}),b=p(u,"div","hardware"),H=um.map((U,ae)=>{let j=p(b,"button","cap-key",'<i aria-hidden="true"></i><span>'+U+"</span>");return j.setAttribute("aria-label",U+"　"+["選択","決定","戻る"][ae]),j}),y=p(r,"button","hand-badge"),_=p(r,"span","hand-status");_.setAttribute("role","status");let x=0,w=!1,T=-1,S=0,C=!1,E=!1,R,D,Z,N=0,z,P,I,k,F=i.parentElement,q=Nh({viewport:F,paint:o,reduced:s}),ne=Ll(m,q.watchBalance,Wh,()=>oe(x)),L=ul({detail:r,body:u,panel:m,pad:v,room:n,exit:Ne,hide:J,reveal:oe,paint:o}),X=vc({panel:m,pad:v,detail:r,paint:o,reveal:oe,eligible:()=>w&&!S&&!E&&!C&&!Q.visible&&!ne.visible&&!W.busy}),Q=Dl({panel:m,pixel:Wh,body:u,back:()=>oe(x),inbox:L,proceed:U=>U?L.start():de(!0)}),Y=r.getAttribute("aria-label");function ee(U){_.textContent=U,clearTimeout(k),k=setTimeout(()=>{_.textContent=""},1800)}function J(){Q.close(),ne.close(),v.inert=!1,clearTimeout(R),C=!1,g.classList.remove("shown"),g.inert=!0,g.setAttribute("aria-hidden","true")}function oe(U=0){!w||S||E||((ne.visible||Q.visible)&&(Q.close(),ne.close(),v.inert=!1,u.focus({preventScroll:!0})),x=U,C=!0,g.inert=!1,g.setAttribute("aria-hidden","false"),g.classList.add("shown"),A.textContent=Si[U][1],M.forEach((ae,j)=>ae.setAttribute("aria-pressed",String(j===U))),clearTimeout(R),R=setTimeout(()=>{g.contains(document.activeElement)||J()},4100))}g.addEventListener("focusout",()=>{C&&oe(x)});let le=0;function V(){le&&c(-le),le=0}let W=qh({detail:r,body:u,panel:m,pad:v,badge:y,reduced:s,change:ie,ready:()=>T<0&&!u.hasAttribute("data-lean")});xi.people=W.open;function ie(U){let ae=Mi.find(Ae=>Ae.id===U);if(U&&!ae)return;let j=ae?.name??"Nebula";V(),S=U,z=null,r.classList.toggle("guest",U!==0),y.innerHTML=Bh("back","a",18)+j+"の端末　・　閲覧中",y.hidden=!U,r.setAttribute("aria-label",j+"の端末"),v.setAttribute("aria-label",U?"閲覧のみ、ドラッグで部屋を回転":"液晶をタップでメニュー、ドラッグで部屋を回転"),o()}y.onclick=U=>{U.isTrusted&&(S||W.busy)&&qe.menu(),W.back()},document.querySelector("#family nav")?.addEventListener("click",U=>{(S||W.busy||Q.visible||L?.busy)&&U.target.closest("button")&&Ne()});function ce(U,ae){return!w||S||E||(J(),x=U,!Q.open(Si[U],ae))?!1:(Q.visible&&(clearTimeout(I),z=null,v.inert=!0),!0)}function de(U=!1){if(!(!w||S||E)){if(!U&&x<4){if(ce(x))return}else J();if(x===0){let ae=document.querySelectorAll("#family nav button")[1];ae&&Ne(()=>{ae.click(),document.querySelector("#family").scrollIntoView({behavior:s?"instant":"smooth",block:"start"})})}else if(x===1){let ae=document.querySelector(".read-shelf");ae&&ae.click()}else x===2?h():Si[x][0]==="people"?ce(3):Si[x][0]==="wallet"&&(clearTimeout(I),z=null,v.inert=!0,ne.open(),u.focus({preventScroll:!0}))}}function Pe(U){let ae={receive:0,read:1,check:3}[U];return ae===void 0||S||Q.visible||ne.visible?!1:(x=ae,de(!0),!0)}function te(U){if(!(!w||E)){if(X?.stop(),clearTimeout(I),W.busy){U===2&&W.back();return}if(S){U===2?W.back():ee("閲覧のみ　・　BACKで端末選択へ");return}if(L?.busy){L.key(U);return}if(Q.visible){Q.action(U);return}if(ne.visible){oe(U===0?(x+1)%Si.length:x);return}if(U===2){C?J():Ne();return}if(U===0){oe(C?(x+1)%Si.length:0);return}C?de():oe()}}let se=null,O=null,K=0,pe=0,xe=0,Ze=0,Se=0,Le=()=>T<0?-1:[T,K,pe,xe,!s];function Me(U){K=U,T>=0&&H[T].style.setProperty("--cap-stroke",Math.max(0,U)),o()}function ue(U,ae,j){cancelAnimationFrame(Se);let Ae=performance.now(),ke=K;if(s){Me(U),j?.();return}function Be(Te){let De=Math.max(0,Math.min(1,(Te-Ae)/ae)),Ue=U?1-(1-De)**3*(1+1.4*De):1-Math.exp(-6.7*De)*(Math.cos(8.25*De)+6.7/8.25*Math.sin(8.25*De));Me(De===1?U:ke+(U-ke)*Ue),De<1?Se=requestAnimationFrame(Be):j?.()}Se=requestAnimationFrame(Be)}let Ee;function be(U,ae){return ae.clientX>=U.left&&ae.clientX<=U.right&&ae.clientY>=U.top&&ae.clientY<=U.bottom}function ye(U,ae){let{r:j,radius:Ae}=Ee,ke=ae?(ae.clientX-j.left-j.width/2)/Ae:0,Be=ae?(ae.clientY-j.top-j.height/2)/Ae:0,Te=Math.max(1,Math.hypot(ke,Be));pe=ke/Te,xe=Be/Te,U.style.setProperty("--shade-x",pe*.25+.1+"cqw"),U.style.setProperty("--shade-y",xe*.22+.35+"cqw")}function ge(U,ae){!w||E||(clearTimeout(D),clearTimeout(I),T!==U&&(T>=0&&H[T].style.removeProperty("--cap-stroke"),K=0),clearTimeout(R),T=U,Ze=performance.now(),Ee={r:H[U].getBoundingClientRect(),radius:u.offsetWidth*.026},ye(H[U],ae),qe.begin(U,pe,xe),H.forEach((j,Ae)=>j.classList.toggle("down",U===Ae)),s||navigator.vibrate?.(8),Me(Math.max(.14,K)),ue(1,120))}function me(U=!1){if(U&&qe.cancel(),se=null,O=null,Ee=null,clearTimeout(D),T<0)return;let ae=()=>{H[T]?.style.removeProperty("--cap-stroke"),T=-1,K=0,o()};if(H.forEach(Ae=>Ae.classList.remove("down")),U){cancelAnimationFrame(Se),ae();return}let j=s?0:Math.max(0,96-(performance.now()-Ze));j?D=setTimeout(()=>ue(0,320,ae),j):ue(0,320,ae)}function $(U,ae){qe.end(ae,s),me(),ae?te(U):C&&oe(x)}function he(){(se!==null||O!==null||T>=0)&&me(!0),z=null,C&&oe(x)}H.forEach((U,ae)=>{U.onpointerdown=j=>{!j.isPrimary||j.button!==0||se!==null||O!==null||z||E||(j.preventDefault(),se=j.pointerId,U.setPointerCapture(se),ge(ae,j))},U.onpointermove=j=>{T!==ae||se!==j.pointerId||!be(Ee.r,j)||(ye(U,j),o())},U.onpointerup=j=>{T!==ae||se!==j.pointerId||$(ae,be(Ee.r,j)||be(U.getBoundingClientRect(),j))},U.onlostpointercapture=U.onpointercancel=j=>{se===j.pointerId&&he()},U.oncontextmenu=j=>j.preventDefault(),U.onclick=j=>{!j.pointerType&&j.detail===0&&se===null&&O===null&&!z&&(ge(ae),$(ae,!0))}}),window.addEventListener("blur",he),document.addEventListener("visibilitychange",()=>{document.hidden&&he()}),r.addEventListener("focusout",U=>{O!==null&&!r.contains(U.relatedTarget)&&he()}),v.onpointerdown=U=>{!U.isPrimary||U.button!==0||se!==null||O!==null||z||E||(clearTimeout(I),v.setPointerCapture(U.pointerId),z={id:U.pointerId,x:U.clientX,y:U.clientY,last:U.clientX,moved:!1})},v.onpointermove=U=>{if(z?.id===U.pointerId&&(Math.hypot(z.x-U.clientX,z.y-U.clientY)>6&&(z.moved=!0),z.moved)){X?.stop(),L?.stop();let ae=(U.clientX-z.last)*Math.PI*2/v.clientWidth;S&&(le+=ae),S||J(),c(ae),z.last=U.clientX}},v.onpointerup=U=>{if(z?.id!==U.pointerId)return;let ae=z;if(z=null,!ae.moved&&!X?.tap()){if(L?.busy){L.key(1);return}if(S){ee("左右にドラッグで部屋を回転");return}if(a(U)){Q.visible||J();return}C?J():oe()}},v.onlostpointercapture=v.onpointercancel=U=>{z?.id===U.pointerId&&(z=null)},v.onclick=U=>{if(!U.pointerType&&U.detail===0&&se===null&&O===null&&!z){if(X?.tap())return;if(L?.busy){L.key(1);return}S?ee("左右にドラッグで部屋を回転"):oe()}},r.addEventListener("keydown",U=>{if(!w||E||U.altKey||U.metaKey||U.ctrlKey)return;if(W.busy){U.key==="Backspace"&&(U.preventDefault(),U.repeat||W.back());return}if(S&&(U.key==="ArrowLeft"||U.key==="ArrowRight")){U.preventDefault();let j=U.key==="ArrowLeft"?-.19:.19;le+=j,c(j);return}let ae={ArrowLeft:0,ArrowRight:0,Backspace:2}[U.key];if(U.key==="Enter"||U.key===" ")if(H.includes(U.target))ae=H.indexOf(U.target);else if(U.target===u||U.target===v)ae=1;else return;ae!==void 0&&(U.preventDefault(),!(U.repeat||se!==null||O!==null||z)&&(O=U.key,ge(ae)))}),r.addEventListener("keyup",U=>{O!==U.key||T<0||(U.preventDefault(),$(T,!0))}),document.addEventListener("keydown",U=>{if(!(!w||U.key!=="Escape"||U.defaultPrevented||document.querySelector(":modal")||U.composedPath().some(ae=>ae.matches?.(":modal")))){if(U.repeat){U.preventDefault();return}U.preventDefault(),he(),te(2)}});let we="cubic-bezier(.42,0,.18,1)";function He(){let U=i.getBoundingClientRect(),ae=r.getBoundingClientRect(),j=.95*U.height/u.offsetWidth,Ae=U.left+U.width/2-(ae.left+ae.width/2),ke=U.top+.475*U.height-(ae.top+u.offsetTop+u.offsetHeight/2),Be=e.style.transform.match(/rotate\(([-.0-9]+)deg/);return"translate("+Ae+"px,"+ke+"px) rotate("+(Be?.[1]||13)+"deg) scale("+j+")"}function Re(U){N=U,w=!0,E=!1,x=0,F.append(r),r.classList.add("playing"),r.setAttribute("aria-label","Nebulaの端末"),F.classList.add("in-hand"),i.inert=!0,r.show(),u.focus({preventScroll:!0}),f.hidden=!1,y.hidden=!0,J(),P=He(),Z=u.animate([{transform:P},{transform:"translate(0,0) rotate(0deg) scale(1)"}],{duration:s?0:1090,easing:we}),I=setTimeout(()=>{!S&&!C&&!X?.begin()&&oe()},s?0:1100)}function Ne(U){if(E||!w)return;X?.stop(),L?.stop(),W.stop(),J(),clearTimeout(I),(se!==null||O!==null)&&he(),E=!0,S&&(V(),S=0,f.hidden=!1,y.hidden=!0,u.inert=!1,r.classList.remove("guest"),o());let ae=getComputedStyle(u).transform;Z?.cancel(),F.classList.add("returning"),l(N,!0);let j=u.animate([{transform:ae},{transform:He()}],{duration:s?0:930,easing:"cubic-bezier(.4,0,.24,1)",fill:"forwards"});j.onfinish=()=>{E&&(j.cancel(),r.close(),fe(),U&&U())}}function fe(){w&&(X?.stop(),L?.stop(),W.stop(),clearTimeout(I),clearTimeout(k),J(),me(!0),Z?.cancel(),F.classList.remove("in-hand","returning"),i.inert=!1,document.body.append(r),V(),v.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転"),_.textContent="",E=w=!1,z=null,S=0,f.hidden=!1,y.hidden=!0,u.inert=!1,r.classList.remove("playing","guest"),r.setAttribute("aria-label",Y),l(N),location.hash==="#play"&&history.replaceState(null,"","#device"))}f.hidden=!1,y.hidden=!0,J();function ve(U=S){return{visitor:U,createInteriors:Nl,finish:Ws(U)}}return{shells:q,roomOptions:ve,get coversRoom(){return X?.covers||L?.coversRoom},get active(){return w},get cap(){return Le()},get visitor(){return S},open:Re,exit:Ne,reset:fe,object:Pe}}var Xh=`body.product main .room-probe{margin:0 auto -1.2cqw;display:flex;align-items:center;justify-content:center;gap:4px;width:max-content;isolation:isolate;font-family:var(--seed,sans-serif);position:relative}
body.product main .room-probe[hidden],.viewer.returning+.room-probe,.viewer:has(.guest,[data-communicating],.playing.exhibiting)+.room-probe{visibility:hidden;pointer-events:none}
body.product main .room-probe button{display:grid;place-items:center;position:relative;min-height:44px;min-width:48px;width:auto;font:bold clamp(11px,3.05cqw,13px)/1 var(--seed,sans-serif);letter-spacing:0;color:#36536d;border:none;box-shadow:none;cursor:pointer;padding:0 2.5cqw;border-radius:0;white-space:nowrap;background:none;touch-action:manipulation}
body.product main .room-probe button:before{content:"";position:absolute;inset:6px 0;z-index:-1;background:linear-gradient(#fff,#edf1f6);border:1px solid #dfe7ee;border-radius:24px;box-shadow:0 2px 3px #15284318}
body.product main .room-probe button[aria-pressed=true]{color:#fff}
body.product main .room-probe button[aria-pressed=true]:before{background:linear-gradient(#487da4,#255579);border-color:#34678a}
body.product main .room-probe button:disabled{opacity:.52;cursor:default}
body.product main .room-probe button:focus-visible{outline:2px solid #2581bf;outline-offset:-3px}
body.product main .room-probe button:nth-child(3){margin-left:2.2cqw}
body.product main .room-probe button:nth-child(n+3){min-width:16cqw}
`;function Yh(r,e){if(new URLSearchParams(location.search).get("roomCompare")!=="1")return null;let t=document.createElement("style");t.textContent=Xh,document.head.append(t);let n=document.createElement("div");n.className="room-probe",n.setAttribute("role","group"),n.setAttribute("aria-label","部屋の比較・この画面のみ");let i={expanded:!1,aligned:!1,equal:!1},o=["現行 8×8","星空 12×12","4体整列","等倍"].map((h,c)=>{let l=document.createElement("button");return l.type="button",l.textContent=h,l.dataset.probe=c,n.append(l),l.onclick=d=>{d.stopPropagation(),c<2?i.expanded=c===1:c===2?i.aligned=!i.aligned:i.equal=!i.equal,a(),e()},l});function a(h=!1){n.hidden=h;let c=[!i.expanded,i.expanded,i.aligned,i.expanded&&i.equal];o.forEach((l,d)=>l.setAttribute("aria-pressed",String(c[d]))),o[3].disabled=!i.expanded,o[3].textContent=i.expanded&&i.equal?"全景":"等倍",o[2].textContent=i.aligned?"整列解除":"4体整列"}return a(),r.after(n),{state:i,sync(h){n.hidden!==h&&(n.hidden=h)}}}function $h(r,e,t=!1){let n=[],i=Math.PI;function s(d,u){n.push([d-r/2,u-e/2])}function o(d,u,f,p){for(let m=0;m<=p;m++){let v=u+(f-u)*m/p;s(d+c*Math.cos(v),c+c*Math.sin(v))}}function a(d,u,f,p){let m=Math.max(1,Math.ceil(Math.hypot(d-f,u-p)/4));for(let v=1;v<m;v++)s(d+(f-d)*v/m,u+(p-u)*v/m)}let h=r/2,c=Math.min(e/2,r*.32);function l(d){let u=d?e:0,f=d?-1:1,p=(g,A)=>s(d?r-g:g,u-f*A);if(!t){if(d){a(r-c,e,c,e);return}let g=Math.min(27,(r-2*c)*.45);a(c,0,h-g,0);for(let A=0;A<=48;A++){let M=A/24-1;p(h+g*M,7.9*(1+Math.cos(i*M)))}a(h+g,0,r-c,0);return}let m=Math.max(3,2*Math.round(((r-2*c)/35-1)/2)+1),v=(r-2*c)/(2*m);for(let g=1;g<2*m;g++){let A=g%2===1,M=c+v*g,b=A?!d&&g===m?21:11:0,H=A?0:!d&&g===m+1?21:11,y=A?0:!d&&g===m-1?21:11,_=.33;for(let x=0;x<=9;x++){let w=x/9;p(M+_*v*(2*w-1),b+_*((H-b)*(1-w)**2+(y-b)*w*w))}}}return o(c,i/2,1.5*i,64),l(!1),o(r-c,-i/2,i/2,64),l(!0),n}var{sin:an,cos:Ur,PI:Ti,exp:pm,min:Un,max:Fn,round:rr}=Math,Kh=26,Fr={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};var Yt=r=>pm(-r*r);function fo(r,e,t,n,i){let s=r[0],o=r[1],a=e[0]-s,h=e[1]-o,c=t[0]-s,l=t[1]-o,d=a*l-c*h;if(d<1e-5)return;let u=Math.ceil(Un(s,e[0],t[0])),f=Fn(s,e[0],t[0]),p=Math.ceil(Un(o,e[1],t[1])),m=Fn(o,e[1],t[1]);for(let v=p;v<=m;v++)for(let g=u;g<=f;g++){let A=((g-s)*l-(v-o)*c)/d,M=(a*(v-o)-h*(g-s))/d;if(A<-1e-5||M<-1e-5||A+M>1.00001)continue;let b=4*(g+v*i);for(let H=0;H<3;H++)n[b+H]=r[H+2]*(1-A-M)+e[H+2]*A+t[H+2]*M;n[b+3]=255}}function mm(r,e,t,n,i){let s=$h(e,t,n),o=s.length,a=Un(3,Fn(2,devicePixelRatio)),h=rr((e+Kh*2)*a),c=rr((t+Kh*2)*a);r.width!==h&&(r.width=h),r.height!==c&&(r.height=c);let l=r.getContext("2d"),d=l.createImageData(r.width,r.height),u=s.map(([y,_],x)=>{let[w,T]=s[(x+1)%o],S=Math.hypot(w-y,T-_);return[(T-_)/S,(y-w)/S]}),f=s.map(([y,_],x)=>{let[w,T]=u[(x+o-1)%o],[S,C]=u[x],E=Math.hypot(w+S,T+C);return{x:y,y:_,nx:(w+S)/E,ny:(T+C)/E}}),p=[];function m(y,_,x){p.push({z:_,ct:Ur(x),st:an(x),vertices:f.map(({x:w,y:T,nx:S,ny:C})=>({x:w-S*y,y:T-C*y,nx:S,ny:C,p:[0,0,0,0,0]}))})}if(i)for(let y=-6;y<=6;y++)m(0,y*2,Ti/2);else{for(let _=0;_<=6;_++){let x=_*Ti/12;m(2.45*(1-an(x)),-12+2.45*(1-Ur(x)),Ti-x)}for(let _=1;_<12;_++)m(0,(12-2.45)*(_/6-1),Ti/2);for(let _=6;_>=0;_--){let x=_*Ti/12;m(2.45*(1-an(x)),12-2.45*(1-Ur(x)),x)}}let v=new Path2D;s.forEach(([y,_])=>v.lineTo(y,_)),v.closePath();let g=r.width/2,A=r.height/2,M=f.map(({nx:y,ny:_})=>Math.atan2(_,y)*180/Ti),b=new Float32Array(o);function H(y,_,x,w,T,S,C,E){let R=d.data;R.fill(0);let D=(Math.atan2(-S,-T)-Math.atan2(.2912,.2382))*180/Ti;for(let z=0;z<o;z++)b[z]=(M[z]-D+720)%360;for(let z=0;z<p.length;z++){let{z:P,vertices:I}=p[z],k=360*((i?0:25)+z*(i?2:1));for(let F=0;F<o;F++){let{x:q,y:ne,p:L}=I[F];L[0]=g+(y*q+x*ne+T*P)*a,L[1]=A+(_*q+w*ne+S*P)*a;let X=b[F],Q=X|0,Y=X-Q,ee=4*(k+Q),J=4*(k+(Q+1)%360),oe=E[ee]*(1-Y)+E[J]*Y,le=E[ee+2]*(1-Y)+E[J+2]*Y,V=Un(.85,Fn(0,le-oe)/115);for(let W=0;W<3;W++){let ie=E[ee+W]*(1-Y)+E[J+W]*Y;L[W+2]=ie+7+V*(C[W]-Fr.ice[W])}}}for(let z of[!0,!1])for(let P=1;P<p.length;P++){let I=p[P-1].vertices,k=p[P].vertices;for(let F=0;F<o;F++){let q=(F+1)%o,ne=I[F].p,L=I[q].p,X=k[F].p,Q=k[q].p;fo(ne,z?X:L,z?L:X,R,r.width),fo(X,z?Q:L,z?L:Q,R,r.width)}}l.putImageData(d,0,0),l.save(),l.setTransform(y*a,_*a,x*a,w*a,g+T*a*12,A+S*a*12),l.globalCompositeOperation="destination-over";let Z=l.createLinearGradient(-e*.47,-t*.26,e*.46,t*.32),N=C.map((z,P)=>rr([222,230,241][P]+.075*(z-Fr.ice[P])));Z.addColorStop(0,"rgba(242,245,249,.78)"),Z.addColorStop(.61,"rgba("+N+",.82)"),Z.addColorStop(1,"rgba(223,230,240,.76)"),l.fillStyle=Z,l.fill(v),l.restore()}return function(_,x,w,T,S,C,E,R,D){if(D)return H(_,x,w,T,S,C,E,D);let Z=d.data;Z.fill(0);let N;for(let{z:I,ct:k,st:F,vertices:q}of p){let ne=i?0:Yt((I-6.4)/1.4)+Yt((I+8)/1.3);for(let{x:L,y:X,nx:Q,ny:Y,p:ee}of q){ee[0]=g+(_*L+w*X+S*I)*a,ee[1]=A+(x*L+T*X+C*I)*a;let J=(_*Q+w*Y)*F+S*k,oe=(x*Q+T*Y)*F+C*k,le=4*(rr(255.5+253*J)+512*rr(255.5+253*oe)),V=R?R[le+1]/255:.62,W=L/e+.5+S*.28+I*.0018,ie=Yt((W-.12)/.031)+Yt((W-.72)/.062)+Yt((W-.89)/.014),ce=Yt((.73*J-.68*oe-.27)/.05)+Yt((J+.55*oe+.92)/.046),de=Un(1,.77*ne+.51*ie+.85*ce+Fn(0,V-.66)*2.8+.81*Yt((k-.96)/.033)),Pe=i?.97-.24*an(W*19+Y*3)+.11*I/12:.87-.28*an(W*19+Y*3)+.39*Yt((I+4)/3),te=Fn(0,.56-V)*.94+(i?.26*Yt((I-12)/.6)+.18*Yt((I+12)/.6):.19*Yt((I+10.9)/.52)+.07*Yt((I-8)/1.5));for(let se=0;se<3;se++)ee[se+2]=255-(1-de)*((255-E[se])*Pe+205*te)}if(N)for(let L=0;L<o;L++){let X=(L+1)%o;fo(N[L].p,N[X].p,q[L].p,Z,r.width),fo(q[L].p,N[X].p,q[X].p,Z,r.width)}N=q}l.putImageData(d,0,0),l.save(),l.setTransform(_*a,x*a,w*a,T*a,g+S*a*12,A+C*a*12),l.globalCompositeOperation="destination-over";let z=e*(S+.18),P=l.createLinearGradient(-e*.55+z,-t*.42,e*.53+z,t*.7);for(let[I,k]of[[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])P.addColorStop(I,"rgba(255,255,255,"+k+")");if(l.fillStyle=P,l.fill(v),i&&(l.strokeStyle="rgba("+E+",.88)",l.lineWidth=.85,l.stroke(v)),l.clip(v),l.translate(-S*16,-C*16),i){let I=l.createLinearGradient(-e*.5+z,-t*.28,e*.5+z,t*.18),k=E.map((F,q)=>rr(F*[.16,.34,.56][q]));I.addColorStop(0,"rgb("+k+")"),I.addColorStop(.45,"rgba("+k+",.76)"),I.addColorStop(.79,"rgba("+E+",.73)"),I.addColorStop(1,"rgba("+E+",.18)"),l.strokeStyle=I,l.lineWidth=1.55,l.stroke(v)}else l.strokeStyle="rgba("+E+",.47)",l.lineWidth=2.2,l.stroke(v),l.translate(S*4,C*4),l.strokeStyle="#ffffffee",l.lineWidth=1.2,l.stroke(v);l.restore()}}function Jh(r,e){let t=document.createElement("canvas");t.ariaHidden="true";let n=0,i=!1,s=0,o=0,a,h,c=0,l=-1e3,d=!1,u=0,f=0,p=0,m=0,v=0,g,A,M={light:"studio",shape:"normal",ink:"print",edge:"auto",cut:"laser"},b=!1,H=!1,y="ice",_=[];function x(){let Z=M.cut==="laser";H=M.shape==="burst"||M.shape==="auto"&&r.dataset.priority==="important";let N=r.querySelector(".label").textContent,z=document.body.dataset.signal;if(y=M.edge==="auto"?H?"peach":z==="letter"?"berry":z==="plan"?"ice":/タスク|イベント/.test(N)?"iris":"ice":M.edge,r.dataset.burst=H,r.dataset.ink=M.ink,r.style.setProperty("--dye-plate",Fr[y]),s&&o){a=mm(t,s,o,H,Z),_=[...r.querySelectorAll(":scope>span")];for(let P of _)P.style.transformOrigin=s/2-P.offsetLeft+"px "+(o/2-P.offsetTop)+"px";l=-1e3,w()}}function w(){!c&&i&&!document.hidden&&a&&(c=requestAnimationFrame(C))}let T=0,S=0;new URL(location.href).searchParams.has("lifeStudy")&&window.addEventListener("postchi:life-visual",Z=>{Z.target.matches?.(".hand-lcd")&&(Z.detail?.on&&!T?T=performance.now():!Z.detail?.on&&T&&(S+=performance.now()-T,T=0,w()))}),new URL(location.href).searchParams.has("delivery")&&window.addEventListener("postchi:delivery-visual",Z=>{!Z.target.matches?.(".hand-lcd")||!Z.detail?.deliveryId?.startsWith("demo/")||(Z.detail.phase==="enter"&&!T?T=performance.now():T&&["completed","cancel","skip"].includes(Z.detail.phase)&&(S+=performance.now()-T,T=0,w()))});function C(Z){if(T&&!d&&Math.abs(m)+Math.abs(p)<1e-4&&l>=0){c=0;return}if(c=0,!i||document.hidden||!a)return;if(Z-l<(d||Math.abs(m)>.01?15:32)&&!e){w();return}let N=Un(2.2,(Z-l)/16.67);l=Z;let z=e||b?0:((T||Z)-S)*.001;for(let V=0;V<3;V++)m+=((Number(d)-p)*.094-m*.41)*N/3,p+=m*N/3;v*=Math.pow(.91,N),d||(n*=Math.pow(.8,N));let P=an(z*1.06),I=.285+.027*P-p*f*.16,k=-.218+.044*an(z*.89)+v+p*u*.16+n,F=Ur(k),q=0,ne=an(k)*an(I),L=Ur(I),X=an(k)*L,Q=-an(I),Y=M.ink==="inside",ee=Y?2:12,J=M.light==="studio"?A:null;a(F,q,ne,L,X,Q,Fr[y],h,J);let oe="matrix("+[F,q,ne,L,X*ee,Q*ee].join(",")+")";for(let V of _)V.style.transform=oe;let le=1+.18*P-.52*p;r.style.transform="translate(-1px,"+(-2.6*P+p*3)+"px) rotate("+(-1.45+.35*an(z*1.06+.5))+"deg)",t.style.filter=J?"drop-shadow(1px "+2*le+"px 2px #3b547818) drop-shadow("+4*le+"px "+11*le+"px "+9*le+"px #28375626)":"drop-shadow(1px "+3*le+"px 2.4px rgba("+Fr[y]+",.35)) drop-shadow("+4*le+"px "+10*le+"px "+7*le+"px #253c5a3a)",!e&&(!b||d||Math.abs(m)+Math.abs(p)+Math.abs(n)>1e-4)&&w()}let E=new Image;E.onload=()=>{let Z=document.createElement("canvas");Z.width=Z.height=512;let N=Z.getContext("2d");N.drawImage(E,0,0),h=N.getImageData(0,0,512,512).data,w()},E.src="plate-probe.webp";let R=new Image;R.onload=()=>{let Z=document.createElement("canvas");Z.width=360,Z.height=50;let N=Z.getContext("2d");N.drawImage(R,0,0),A=N.getImageData(0,0,360,50).data,w()},R.src="plate-optics.png",new ResizeObserver(([Z])=>{let N=Z.borderBoxSize?.[0]?.inlineSize??r.offsetWidth,z=Z.borderBoxSize?.[0]?.blockSize??r.offsetHeight;!N||!z||(t.parentNode||(r.prepend(t),r.classList.add("etched")),s=N,o=z,x())}).observe(r),new MutationObserver(x).observe(document.body,{attributes:!0,attributeFilter:["data-signal"]}),new MutationObserver(x).observe(r.querySelector(".label"),{subtree:!0,childList:!0,characterData:!0}),new MutationObserver(x).observe(r,{attributes:!0,attributeFilter:["data-priority"]}),new IntersectionObserver(([Z])=>{i=Z.isIntersecting,i&&w()}).observe(r),document.addEventListener("visibilitychange",w);function D(Z){let N=r.getBoundingClientRect();u=Un(1,Fn(-1,2*(Z.clientX-N.left)/N.width-1)),f=Un(1,Fn(-1,2*(Z.clientY-N.top)/N.height-1))}r.addEventListener("pointerdown",Z=>{!Z.isPrimary||e||(d=!0,w(),D(Z))});for(let Z of["pointerup","pointercancel","blur"])window.addEventListener(Z,()=>{d=!1});return{spin(Z){g!=null&&i&&!e&&!b&&(v=Fn(-.134,Un(.134,v+((Z-g+216)%144-72)*.006))),g=Z}}}function jh(r,e,t,n){let i=document.body,s=document.querySelector(".bubble"),o=Jh(s,n),a=document.createElement("span");a.className="transmitter",a.ariaHidden="true",a.innerHTML="<i></i>",r.append(a);let h=document.createElement("span");h.className="knock",h.hidden=!0,h.ariaHidden="true",e.append(h);let c=document.createElement("span");c.className="signal-status",c.role="status",s.after(c);let l="",d="",u=-1e6,f=-1e6;function p(g){l=g,i.dataset.signal=l,c.textContent=l==="letter"?"手紙の着信":l==="plan"?"予定の通知":""}function m(g){l!==g&&(p(g),u=-1e6,f=performance.now(),n||t())}function v(){p(""),u=-1e6}return p(""),s.addEventListener("click",v),document.querySelector("#family nav button").addEventListener("click",v),{sync(g){let M=["soon","today","tomorrow"].includes(g.kind)?g.key.split("/").slice(1).join("/"):"";M&&d!==M&&l!=="letter"&&p("plan"),!M&&d&&l==="plan"&&v(),d=M},receive(){l!=="letter"&&m("letter")},begin(g){u=g},cancel(){u=-1e6},time(g){return(g-u)/1e3},frame(g,A,M,b,H,y,_){o.spin(_);let x=(g-u)/1e3,w=Math.max(0,1-Math.abs(x-1.72)/.18,1-Math.abs(x-2.2)/.18),S=Math.max(0,1-(y-f)/900)*.65*Math.sin((y-f)*.048)+w*.5*Math.sin(42*x);r.style.setProperty("--jolt",n?"0px":S.toFixed(2)+"px"),a.style.transform="translate(-50%,"+M*100+"%) rotate("+A+"deg)",a.style.opacity=b;let C=H?.contact,E=!!C&&x>1.65&&x<2.58&&w>.01;h.hidden=!E,E&&(h.style.left=C.x*100+"%",h.style.top=C.y*100+"%",h.style.opacity=w,h.style.scale=1.6-w),e.style.setProperty("--lcd",Math.min(1,Math.max(.1,((H?.light??.8)-.49)*2.4)).toFixed(2)),e.style.setProperty("--pulse",String(w))}}}function Qh(r,e){let n=document.createElement("canvas"),i=document.body.dataset;n.width=n.height=100,n.setAttribute("aria-hidden","true"),r.append(n);let s=document.createElement("canvas");s.width=s.height=100,s.className="backing",s.setAttribute("aria-hidden","true"),r.append(s);let o=s.getContext("2d"),a=n.getContext("2d",{willReadFrequently:!0}),h="",c=-1e5;return(l,d,u,f,p,m)=>{if(i.finish==="f")return;let v=i.cast==="still",g=d*Math.PI/72,A=l+"/"+Math.round(d*2),M=!e.hidden;if(M&&A!==h&&m-c>24){a.fillStyle="white",a.fillRect(0,0,100,100),a.drawImage(e,0,0,100,100);let _=a.getImageData(0,0,100,100),x=_.data;if(document.body.classList.contains("product")){let w=0,T=0,S=0;for(let E=0;E<400*30;E+=4)x[E]>175&&x[E]-x[E+1]>36&&x[E+2]>140&&(w+=E/4%100,T+=Math.floor(E/4/100),S++);let C=r.parentElement.querySelector(".transmitter");C&&(C.hidden=S<3,C.style.setProperty("--ax",w/(S||1)+.5+"%"),C.style.setProperty("--ay",T/(S||1)+.5+"%"),r.style.setProperty("--ax",w/(S||1)+.5+"%"),r.style.setProperty("--ay",T/(S||1)+.5+"%"))}for(let w=0;w<100;w++){let T=w*100*4,S=100,C=-1;for(let E=0;E<100;E++){let R=T+4*E;Math.min(x[R],x[R+1],x[R+2])<225&&(S=Math.min(S,E),C=E)}for(let E=0;E<100;E++){let R=T+4*E,D=Math.min(E-S,C-E);x[R]=48,x[R+1]=65,x[R+2]=90,x[R+3]=D<0?0:D<4?190:242}}a.putImageData(_,0,0);for(let w=0;w<x.length;w+=4)x[w]=x[w+1]=x[w+2]=255,x[w+3]&&(x[w+3]=x[w+3]===190?155:245);o.putImageData(_,0,0),h=A,c=m}let b=v||!M||!h;r.classList.toggle("posed",b);let H=v?0:f*100;i.resin&&(r.style.setProperty("--penumbra",(3.6-H*.42).toFixed(2)+"cqw"),r.style.setProperty("--cast-alpha",(.26+H*.032).toFixed(3))),r.style.opacity=p,s.hidden=!M,s.style.transform=v?"rotate("+(u-13)+"deg) translateY("+100*f+"%)":"none",r.style.transform="translate(-50%,"+H*1.32+"%) rotate("+(v?13:u)+"deg)";let y=v?1:.56+.44*Math.abs(Math.cos(g));r.style.getPropertyValue("--span")!==y.toFixed(3)&&r.style.setProperty("--span",y.toFixed(3)),r.style.setProperty("--glint",(v?0:Math.sin(g)*22).toFixed(2)+"deg")}}var{abs:mw,sin:On,cos:sd,atan2:nc,PI:sr}=Math,ic=r=>Math.max(0,Math.min(1,r)),Ei=r=>(r=ic(r),r*r*(3-2*r)),po=(r,e,t)=>r+nc(On(e-r),sd(e-r))*t;function od(r,e){return r?.confirmed===!0&&r?.joined===!0&&r.vehicle==="model3"&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.start<=e&&e<r.end}var ad=864e5,ed=["morning","noon","dusk","night","late"],gm=[7,13,17,21,1],oc=r=>r<5||r>=23?"late":r<10?"morning":r<16?"noon":r<19?"dusk":"night";function vm(r){if(!Number.isFinite(r))return NaN;let e=Math.floor(r/1e4),t=Math.floor(r/100)%100,n=r%100,i=Date.UTC(e,t-1,n),s=new Date(i);return s.getUTCMonth()===t-1&&s.getUTCDate()===n?i/ad:NaN}function vo(r,e=[],t="auto",n=null){let i=new Date(r+324e5),s=Math.floor(i.getTime()/ad),o=x=>vm(x.due),a=e.find(x=>!x.type&&x.joined&&o(x)>=s),h=t==="plan"&&a,c=h?o(a):s,l=h?9:ed.includes(t)?gm[ed.indexOf(t)]:i.getUTCHours(),d=oc(l),f=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-r)/6e4:1/0,p=e.find(x=>x.type===2&&o(x)>=c&&o(x)<=c+1),m=a?o(a)-c:1/0,v=e.find(x=>x.type===1&&x.active&&(o(x)>=c||!Number.isFinite(o(x)))),g=f>0&&f<=90,A=g?"soon":m===0?"today":p?"task":m===1?"tomorrow":m<=6?"later":v?"interest":"quiet",M=A==="task"?p:A==="interest"?v:A==="soon"||A==="quiet"?null:a,b=M?.place&&M.name.includes(M.place)?M.place:M?.name,H=b&&Array.from(b).length<=15?b:A==="task"?"タスク":A==="interest"?"あのイベント":"家族の予定",y=!!M?.pending,_={soon:"もうすぐ出発の時間にゃ！",today:y?"今日の"+H+"、どうなったかにゃ？":"今日は"+H+"にゃ！",tomorrow:y?"明日の"+H+"、決まるかにゃ？":"明日は"+H+"にゃ！",task:p?.pending?"仮の期限、確認するにゃ":(p&&o(p)===c?"今日":"明日")+"が期限のタスクがあるにゃ",later:H+"、楽しみにゃん",interest:H+"、気になるにゃ"}[A];return{phase:d,kind:A,pending:y,message:_,canSample:!!a,preview:t,days:m,near:g,key:[d,A,y,H,c,t].join("/")}}var mo=[.92,1.27],td=[.31,-1.04],xm=[1.64,1.78],nd=[-.31,.76],Mm=[-.28,-1.33],go=[.22,1.91],rc=[1.44,.47],sc=[.34,.28],id={hello:[mo,2,1,null],stretch:[mo,3.6,.7,null],snooze:[nd,10,12,null],read:[nd,5.4,3,.86],tea:[go,4.6,1.7,null],stars:[Mm,3.4,2,2.68],receive:[td,2.35,.4,2.75],deliver:[xm,2.44,.35,.78],check:[td,3,1,2.75],chat:[go,3.3,.8,null],play:[sc,4.2,1,null],groom:[rc,3.4,1,.37],friend:[go,2.35,1,-1.32],listen:[rc,2,1.2,.38],eager:[mo,3.4,.5,null],wander:[sc,1.5,1.8,null]},ym={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},rd={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},tc={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function xo(r=Math.random){let e,t=[],n=[],i,s,o=-99,a=-99,h=-99,c=0,l=0,d=-100,u=0,f=null,p=0,m=!1,v=y=>y[Math.floor(r()*y.length)];function g(y,_){if(t.length)return t.shift();let{phase:x,kind:w}=y,T=w==="today"||w==="soon",S=T?19:w==="tomorrow"||w==="task"?32:55;if(w!=="quiet"&&(x!=="late"||y.near)&&_-o>S)return o=_,T?(t.push(y.pending?"check":"chat"),"eager"):w==="task"||w==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let C={...ym[x]};x!=="late"&&_-a>38&&(C.receive=_-a>72?17:6),y.pending&&x!=="late"&&(C.check=3),!T&&x!=="late"&&(C.hello=2),T&&x!=="late"&&(C.eager=5);let E=Object.entries(C).filter(([Z])=>!n.slice(-2).includes(Z)),R=r()*E.reduce((Z,[,N])=>Z+N,0),D=E.find(([,Z])=>(R-=Z)<=0)?.[0]||"wander";return D==="receive"&&t.push("deliver"),D}function A(y,_,x,w=!1){let[T,S,C,E]=id[y];y==="wander"&&(T=v([sc,mo,rc,go]));let R=w?T:e.to,D=T[0]-R[0],Z=T[1]-R[1],N=Math.hypot(D,Z),z=(x.phase==="late"?.67:x.near||x.kind==="today"?1.52:1.1)*(.89+.22*r()),P=N>.04?.36+N/z:0,I=S+r()*C,k=_+P,F=v(tc[y]);["eager","chat","check"].includes(y)&&x.message&&(F=x.message),y==="stretch"&&x.phase!=="morning"&&(F=tc.stretch[1]),y==="receive"&&(a=_),(y==="eager"||y==="chat")&&(o=_),y==="deliver"&&(h=k+1.38),y==="hello"&&(F=m?"おかえりにゃ！":v(["ここにいるにゃん","こっち見てにゃ！"]),m=!1),y==="check"&&x.pending&&(F="お返事、来てるかにゃ？"),y==="chat"&&x.kind==="today"&&!x.pending&&(F="そろそろ準備するにゃ！");let q=w?E:e.yaw;e={id:++p,name:y,from:R,to:T,yaw:E,fromYaw:q,heading:nc(D,Z),d:N,walk:P,wait:I,start:_,arrive:k,end:k+I,pace:z,say:F,vocal:w||!n.length||["chat","eager","deliver","friend","check"].includes(y)||r()<.44,sign:r()<.5?-1:1},n=[...n.slice(-3),y]}function M(y,_,x,w,T,S){let C=S.key!==i;if(!e||C){let me=!e||S.preview!==e.preview;if(t=[],f=null,o=-99,me){h=a=-99,n=[];let $=S.kind==="soon"||S.kind==="today"&&S.preview==="auto"&&S.phase!=="late"||S.preview==="plan",he=$?"eager":rd[S.phase];$&&(o=y,t.push(S.pending?"check":"chat")),A(he,y,S,!0)}else e.name==="receive"&&t.push("deliver"),S.phase!=="late"&&S.kind!=="quiet"&&s===S.phase&&e.name!=="receive"&&e.name!=="deliver"&&(S.kind==="soon"||S.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(y<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,y-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),s!==S.phase&&!S.near&&t.push(rd[S.phase]);s=S.phase,i=S.key}if(y>=e.end){let me;e.name==="receive"?(me="deliver",t[0]===me&&t.shift()):f?(me=f,f=null,t=[],me==="receive"&&t.push("deliver")):me=g(S,y),A(me,y,S)}e.preview=S.preview;let E=e,R=y-E.arrive,D=y-E.start,Z=R<0,N=E.walk?ic(D/E.walk):1,z=N<.15?N*N/.255:N>.85?1-(1-N)**2/.255:(N-.075)/.85,P=Math.min(1,N/.15,(1-N)/.15),I=E.from[0]+(E.to[0]-E.from[0])*z,k=E.from[1]+(E.to[1]-E.from[1])*z,F=-x-.12,q=E.fromYaw??F,ne=E.yaw??F,L=E.walk?po(E.heading,ne,Ei((R+.24)/.63)):ne,X=po(q,L,Ei(D/.48)),Q=(1-Ei((w-1.45)/.63))*Ei(w/.23),Y=(me,$)=>Ei((R-me)/$),ee=Y(.06,.49)*(1-Y(E.wait-.6,.6)),J=Z?"walk":E.name,oe=me=>J===me?ee:0,le=me=>J===me?Y(.22,.42)*(1-Y(E.wait-.64,.45)):0,V="neutral",W=E.name==="deliver"?"letter":"none",ie=+(W==="letter"),ce=0,de=0,Pe=le("read"),te=le("tea"),se=oe("snooze")*(1-Q),O=oe("eager"),K=oe("stretch")*Math.sin(sr*ic((R-.22)/(E.wait-.46))),pe=te*(Y(1.14,.82)-Y(2.7,.6));J==="receive"?(W="letter",ie=Y(.57,.57),ce=On(sr*Y(.22,1.04)),V=R<.88?"surprise":"happy"):J==="deliver"?(ce=Y(.15,.55)-Y(1.22,.48),de=Y(.68,.68),ie=1-Y(1.32,.4),V=R<1.3?"neutral":"happy"):Pe||te?(W=Pe?"book":"cup",ie=Pe||te,V=Pe?R>3.5&&["night","late"].includes(S.phase)?"sleepy":"curious":pe>.65?"happy":"neutral"):J==="snooze"||J==="stretch"?V=J==="stretch"&&R>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(J)?V=J==="play"&&R>2.9?"happy":"curious":J==="eager"&&(V=R<.66?"surprise":"happy"),J==="snooze"&&w>=1.35&&w<2.1&&(V="neutral"),w<1.35?V=u>1&&w<.35?"surprise":"happy":T&&!Z&&["hello","chat","friend","listen"].includes(J)&&(V="talk"),J==="deliver"||J==="receive"||(X=po(X,F,Q));let Ze=me=>Math.max(-.94,Math.min(.94,nc(On(me-X),sd(me-X)))),Se=Z?Ze(E.heading)*(1-Ei(D/.45))+Ze(ne)*Ei((R+.48)/.48):0;c||(c=_+1.5+r()*2),_>=c&&(l=_+.09+.07*r(),c=_+(r()<.15?.29:1.95+r()*3.3));let Le=oe("play"),Me=Le*On(sr*Y(2.24,.75)),ue=On(R*2.15)*.62,Ee=po(Se+.24*oe("listen")*E.sign+Le*ue+.18*Pe*On(R*2.76)+.34*O*On(5*R),Ze(F),Q),be=On(sr*Y(1,.51))*.21*O+.37*Me+O*On(sr*Y(1.87,.47))*.25,ye=J==="deliver"?1.35:J==="play"&&E.say===tc.play[1]?2.87:.18,ge=E.vocal&&R>=ye&&R<ye+(J==="snooze"?2.45:3.45)?E.say:"";return{roomFrom:E.from,roomTo:E.to,roomProgress:z,id:E.id,x:I,z:k,yaw:X,action:J,face:V,prop:W,grip:ie,offer:ce,release:de,read:Pe,speed:P,headTurn:Ee,nap:se,stretch:K,tea:te,sip:pe,play:Le,swat:Me,hop:be,eager:O,rest:R,track:ue,stars:oe("stars"),groom:oe("groom"),friend:oe("friend"),check:oe("check"),blink:_<l,extra:u>1?Q:0,say:ge,postTime:y-h,phase:S.phase,stride:z*Math.ceil(E.d/.39)*sr,focus:Q}}function b(y,_){return qe.hello(e?.name==="snooze"&&y-d>=3),u=y-d<3?u+1:1,d=y,u>=3?"ふふっ、くすぐったいにゃ！":u===2?"もっとなでてほしいにゃん":e?.name==="snooze"?"んにゅ…？　おはようにゃ":_.message||v(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function H(y,_){!id[y]||!e||y==="receive"&&(e.name==="receive"||e.name==="deliver")||(f=y,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,_+.76)),e.wait=e.end-e.arrive))}return{sample:M,touch:b,visit:H,returning(y){m=!0,H("hello",y)}}}qt();var ac=[[1.55,4.58,"左奥"],[1.55,7.61,"左手前"],[5.97,1.54,"奥の壁"],[4.56,10.5,"手前"]];var cd=()=>({v:1,owner:"fixture-owner",revision:0,owned:[0,1,3,6,7,8,9],placements:[{id:8,turn:1},{id:9,turn:1},null,null],wall:6,floor:7});var cc=[[8.57,9.12,.55],[4.51,7.56,1.07],[9.59,4.88,.53],[5.96,4.68,.79]];var ai=r=>(r-6)*.75;function ld({decor:r,left:e,right:t,lowLeft:n,lowRight:i,tile:s,jewels:o,couch:a,desk:h,shelf:c,post:l,flag:d,basket:u,globe:f,lamp:p,plant:m,arch:v,obj:g,group:A,box:M,cyl:b,ball:H,shadow:y,tube:_,shape:x}){e.position.x=n.position.x=t.position.z=i.position.z=-4.37,o.forEach(I=>{I.position.x*=1.5,I.position.z*=1.5}),s.children.at(-1).scale.set(1.5,1,1.5);let w=e.children[0],T=t.children[0];w.scale.set(1.57,1.24,1),w.position.x=.4,T.position.x=-1.48,T.scale.set(1.402,1.26,1),r.children.splice(r.children.indexOf(s),1),r.children.unshift(s);for(let I of e.children.slice(1,3))I.position.x=-3.76,I.scale.x=1.23;for(let I of t.children.slice(1,5))I.position.x<0?I.visible=!1:(I.position.x=4.23,I.scale.x=.35);c.position.set(-ai(1.55),.02,.45),h.position.set(ai(3.04),0,.54),u.position.set(-3.88,2.12,-3.78),f.position.set(1.81,0,.91),p.position.set(-3.46,2.18,-1.81);let S=ai(11.25)-2.44;l.position.x+=S,l.position.z+=S,d.position.x+=S,d.position.z+=S;let C=A(t,ai(9.5),0,.075);v(C,0,2.85,1.68,.97,15258111);let E=C.children[0];E.children.slice(4,-1).forEach(I=>I.visible=!1),E.children[1].form.col=11307738,E.children.at(-1).form.col=16772850,M(C,0,.045,.07,3.065,.09,.49,16772853,.035),H(C,-1,.94,.21,.125,.125,.12,16766589,.72),_(C,[[-.3,1.56,.175],[0,1.83,.175],[.3,1.56,.175]],.044,16774881),M(C,0,1.45,.17,.44,.32,.08,16774881,.035);let R=A(e);for(let I of[1.13,.08]){let k=A(e,I,3.15,.18);M(k,0,0,0,.98,.81,.072,16775397,.03),M(k,0,0,.04,.82,.65,.026,I>.5?10332664:16752573),H(k,-.13,.058,.062,.14,.14,.022,16771472),M(k,.105,-.19,.066,.36,.19,.032,16770541).rotation.z=.52}for(let I=-8;I<=8;I++){let k=.38*I,F=2.76+1.3*Math.sqrt(1-k*k/13);M(R,k+.4,F/2,.027,.139,F,.03,11525334)}let D=A(r,ai(1.35),0,ai(10.54));y(D,0,0,.95,.83),b(D,0,.085,0,.81,.17,16763375),b(D,0,.19,0,.744,.06,16774364);let Z=A(D,0,.58,0);Z.rotation.y=.48;let N=x("tent",()=>new _r(1,1,4));for(let[I,k,F,q]of[[.69,0,0,16755296],[.35,-.184,.311,12277351]]){let ne=g(Z,N,q,0,k,F);ne.rotation.y=Math.PI/4,ne.scale.set(I,I*1.1,I)}b(Z,0,.54,0,.021,.55,10510995),M(Z,.16,.72,0,.32,.193,.046,16211604);let z=new Map([[8,a],[9,m]]);a.scale.set(.78,1,.78),r.add(a,m);let P=(I,k)=>I.traverse(F=>{let q=F.form;if(!q)return;let ne=q.original??=q.col;q.base=k[ne]??ne});return({layout:I})=>{z.forEach(k=>k.visible=!1),I.placements.forEach((k,F)=>{if(!k)return;let q=z.get(k.id);q.visible=!0,q.position.set(ai(ac[F][0]),0,ai(ac[F][1])),q.rotation.y=k.turn*Math.PI/2}),R.visible=I.wall===4,P(w,R.visible?{16767981:16775135,14385595:8633018,15434689:9821395}:{}),P(s,I.floor===5?{16750278:9755099,16756441:13891820,16351941:8174030}:{})}}var dd=[1,.743,.785,.81],ud=432*.00206/.79,bm=[[1.39,1.88],[-1.06,1.45],[1.92,-1.04],[-.27,-.89]],fd=(r,e)=>e?[(cc[r][0]-6)*.75,(cc[r][1]-6)*.75]:bm[r];function hd([r,e]){return r===.31&&e===-1.04?[-1.81,-2.18]:r===1.64&&e===1.78?[3.14,3.28]:r===-.31&&e===.76?[-1.48,-.56]:r===-.28&&e===-1.33?[-.16,-2.33]:[r,e]}function pd(r,e,t,n){if(t){let[c,l]=fd(0,e);return{...r,x:c,z:l,yaw:-n-.09,headTurn:0,speed:0,nap:0,friend:0,peek:void 0}}if(!e||!r.roomFrom)return r;let[i,s]=hd(r.roomFrom),[o,a]=hd(r.roomTo),h=r.roomProgress;return{...r,x:i+(o-i)*h,z:s+(a-s)*h}}function md(r,e,t,n){for(let i=1;i<4;i++){let s=r[i].root,o=s.position.x,a=s.position.y,h=s.position.z;if(t){let[c,l]=fd(i,e);s.position.set(c,0,l),s.rotation.y=-n+[0,.2,-.17,0][i]}else i===1?(s.position.x-=.26,s.position.z-=.42):i===2?s.position.set(-3.34,.655,-1.065):(s.position.x+=.48,s.position.z-=.42);for(let c of r[i].doze)c.position.x+=s.position.x-o,c.position.y+=s.position.y-a,c.position.z+=s.position.z-h}}var gd=(r,e,t)=>[["receive",3.9375,.68,3.9375,!0],["check",-1.99,1.65,-3.62,r],["stars",-1.48,3.36,-4.37,t],["read",-3.92,1.5,-3.34,e]];qt();function vd({shape:r,obj:e,group:t,box:n,ball:i,tube:s,shadow:o,cyl:a}){let h=new lt,c=t(h),l=[],d=[],u=2304326,f=4084096,p=13490937,m=15068671,v=16776442,g=t(c,-.22,.951,.39);g.name="seat.driver",g.rotation.y=-.96,g.scale.setScalar(.62);function A(M,b,H){let y=r(M,()=>{let _=[],x=[];b.forEach(([S,C,E,R,D],Z)=>{for(let N=0;N<48;N++){let z=Math.PI*2*N/48,P=Z*48+N,I=Z*48+(N+1)%48,k=F=>Math.sign(F)*Math.pow(Math.abs(F),D);_.push(S+E*k(Math.cos(z)),C,R*k(Math.sin(z))),Z&&x.push(P-48,P,I,I,I-48,P-48)}});let T=new ut;return T.setAttribute("position",new et(_,3)),T.setIndex(x),T.computeVertexNormals(),T});e(c,y,H,0,0,0,.59)}o(h,0,0,3.55,1.71,.52),n(c,0,.345,0,4.92,.21,1.97,u,.1),A("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],m),A("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],u),n(c,.96,1.24,0,.72,.56,1.58,f,.17),n(c,-1.15,1.24,0,.26,.27,1.49,f,.106);for(let M of[-1,1]){s(c,[[-1.52,1.06,.78*M],[-1.14,1.46,.73*M],[-1.02,1.6,.72*M]],.043,u),s(c,[[.76,1.52,.72*M],[1.22,1.38,.76*M],[1.82,1.07,.78*M]],.047,u),s(c,[[-1.04,1.09,M*.89],[.02,1.09,M*.96],[1.27,1.1,M*.88]],.028,f),i(c,-1,1.13,M*1.05,.17,.077,.133,m);for(let b of[.12,1.15])n(c,b,.89,(b>1?1.026:1.081)*M,.24,.036,.034,f,.016);for(let b of[-1.62,1.61]){o(h,b,M,.63,.34,.68);let H=t(c,b,.486,M*1.02);l.push(H);let y=(_,x,w,T)=>{a(H,0,0,M*w,_,x,T).rotation.x=Math.PI/2};y(.482,.338,0,1382705),y(.372,.348,0,p),y(.332,.35,0,u);for(let _=0;_<10;_++){let x=t(H,0,0,M*.181);x.rotation.z=_*Math.PI/5,n(x,.177,0,0,.32,.074,.019,p).rotation.z=.22*M}y(.113,.39,0,f),y(.065,.4,0,v)}s(c,[[-2.56,.74,.4*M],[-2.47,.79,.69*M],[-2.21,.856,.9*M]],.081,u),s(c,[[-2.601,.781,.41*M],[-2.5,.837,.71*M],[-2.19,.917,.91*M]],.046,v),s(c,[[2.58,.77,.31*M],[2.48,.79,.69*M],[2.25,.84,.89*M]],.07,16075378)}s(c,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,u),s(c,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,f),s(c,Array.from({length:17},(M,b)=>[-.766+.07*Math.cos(b*Math.PI/8),1.42+.19*Math.cos(b*Math.PI/8),.485+.207*Math.sin(b*Math.PI/8)]),.04,u);for(let M of[-1,1])for(let b=0;b<4;b++)d.push(n(h,0,.014,M*1.63,.81,.018,.078,12172530,.009));return{seat:g,world:h,update(M){c.position.y=.016*Math.sin(M*8),c.rotation.z=.006*Math.sin(M*5);for(let b of l)b.rotation.z=6*M;d.forEach((b,H)=>{b.position.x=(H*1.72+M*2.89)%6.88-3.44,b.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(b.position.x))*2.3))})}}}Ds();qt();Ns();var Rt=Math.PI,Xe=Math.sin,cn=Math.cos,lc=Math.abs,$t=16775675,Mo=16772538;var hc=2105425,xd={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function _m(r,e){let t=xd[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((l,d)=>s.addColorStop(d/3,l)),i.fillStyle=s,i.fillRect(0,0,512,512);let o=8578,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;function h(l,d,u,f){let p=i.createRadialGradient(l,d,0,l,d,u);p.addColorStop(0,f),p.addColorStop(1,"transparent"),i.fillStyle=p,i.fillRect(l-u,d-u,2*u,2*u)}i.globalCompositeOperation="lighter";for(let l=0;l<(e==="late"?90:e==="night"?165:63);l++){let d=a()*512;h(d,396-.51*d+100*(a()+a()-1),a()*73+12,"#fa62bc20")}for(let l=0;l<560;l++){let d=512*a(),u=512*a(),f=a()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+a()*.68)+")",i.beginPath(),i.arc(d,u,f,0,Rt*2),i.fill(),l%29===0&&(h(d,u,17,"#e5a2ffad"),i.fillRect(d-6,u-1,12,2),i.fillRect(d-1,u-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let c=i.createLinearGradient(0,-48,0,46);c.addColorStop(0,"#fff7dc"),c.addColorStop(.55,"#ffb4e3"),c.addColorStop(1,"#9870ed"),h(0,0,96,"#ffbfed99"),i.fillStyle=c,i.beginPath(),i.arc(0,0,44,0,2*Rt),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,Rt+1),i.stroke(),new Uint8Array(r.memory.buffer,r.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function Md(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new Ve,o=new rt,a,h="",c=xo(),l=0,d=0,u=new Float32Array(n,t.contact(),24e4),f=new Map,p=new Float32Array(n,t.geometry(),24e4*6),m=new Uint32Array(n,t.tris(),6e5);function v(Y,ee){if(f.has(Y))return f.get(Y);let J=ee(),oe=J.attributes.position,le=J.attributes.normal,V={v:l,n:oe.count,t:d,count:J.index?.count||oe.count};if(l+V.n>24e4||d+V.count>6e5)throw Error("Room geometry capacity exceeded");for(let W=0;W<oe.count;W++,l++)p.set(oe.array.subarray(W*3,W*3+3),l*6),p.set(le.array.subarray(W*3,W*3+3),l*6+3),J.ao&&(u[l]=J.ao[W]);if(J.index)m.set(J.index.array,d);else for(let W=0;W<V.count;W++)m[d+W]=W;return d+=V.count,f.set(Y,V),V}function g(Y,ee=0,J=0,oe=0){let le=new lt;return Y.add(le),le.position.set(ee,J,oe),le}function A(Y,ee,J,oe,le,V,W=.16,ie=0){let ce=new Pt;return Y.add(ce),ce.position.set(oe,le,V),ce.form={...ee,col:J,gloss:W,mode:ie},ce}function M(Y,ee,J,oe,le,V,W,ie,ce=0,de=.24){let Pe=ce?v([le,V,W,ce].join(","),()=>new Qn(le,V,W,1,ce)):v("box",()=>new Pn),te=A(Y,Pe,ie,ee,J,oe,de);return ce||te.scale.set(le,V,W),te}function b(Y,ee,J,oe,le,V,W,ie,ce=.22){let de=A(Y,v("egg",()=>new Vt(1,20,14)),ie,ee,J,oe,ce);return de.scale.set(le,V,W),de}function H(Y,ee,J,oe,le=.25){let V=v(JSON.stringify(ee)+"r"+J,()=>new nn(new mn(ee.map(W=>new G(...W))),Math.max(8,ee.length*2),J,7,!1));return A(Y,V,oe,0,0,0,le)}function y(Y,ee,J,oe,le,V,W,ie=le){let ce=A(Y,v("c"+ie/le,()=>new Ln(1,ie/le,1,24)),W,ee,J,oe);return ce.scale.set(le,V,le),ce}let _=(Y,ee,J)=>{let oe=Math.min(1,Math.max(0,(Y-ee)/(J-ee)));return oe*oe*(3-2*oe)},x=(Y,ee,J,oe,le)=>_(Y,ee,J)-_(Y,oe,le),w=(Y,ee,J)=>Y+Math.atan2(Xe(ee-Y),cn(ee-Y))*J,T=(Y,ee,J,oe,le,V=.4,W=.018)=>{let ie=A(Y,v("shadow",()=>new pi(2,2).rotateX(-Rt/2)),10037113,ee,W,J,V,3);return ie.scale.set(oe,1,le),ie},S=new lt;function C(Y){let ee=new lt,J=new lt,oe=g(ee,-2.87,0,0),le=g(ee,0,0,-2.87),V=g(ee,-2.87,0,0),W=g(ee,0,0,-2.87);V.rotation.y=Rt/2,oe.rotation.y=Rt/2;let ie=g(ee),ce=Y?12:8,de=(ce-8)*.375;M(ie,0,-.16,0,6.07+2*de,.3,6.07+2*de,16351941,.075,.8);for(let $=0;$<ce;$++)for(let he=0;he<ce;he++)M(ie,($-(ce-1)/2)*.75,-.036,(he-(ce-1)/2)*.75,.748,.073,.748,($+he)%2?16750278:16756441,.022,.36);for(let $ of[-1,1]){for(let he of[-.258,-.042])M(ie,0,he,(3.028+de)*$,5.97+2*de,.019,.014,16771326),M(ie,(3.028+de)*$,he,0,.014,.019,5.97+2*de,16771326);for(let he=1;he<ce;he++)M(ie,(he-ce/2)*.75,-.15,(3.032+de)*$,.012,.22,.012,16767487),M(ie,(3.032+de)*$,-.15,(he-ce/2)*.75,.012,.22,.012,16767487)}function Pe($,he,we,He,Re,Ne){let fe=g($,he,we,He);M(fe,0,0,0,Re,Re,Re,Ne,.04,.77);for(let ve of[-1,1])for(let U of[-1,1])M(fe,0,ve*Re/2,U*Re/2,Re,.018,.018,16772863),M(fe,ve*Re/2,0,U*Re/2,.018,Re,.018,16772863),M(fe,ve*Re/2,U*Re/2,0,.018,.018,Re,16772863);return fe}let te=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([$,he,we],He)=>Pe(J,$,-.75,he,we,He%2?15112935:11841532));M(ie,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function se($,he,we,He,Re,Ne,fe=!1){let ve=g($,he,0,0),U=Array.from({length:33},(ke,Be)=>[we*.5*cn(Be*Rt/32),He+Re*Xe(Be*Rt/32),0]),ae=v("arch"+we,()=>{let ke=new ut,Be=[],Te=[];for(let De=0;De<U.length;De++){let[Ue,We]=U[De];if(Be.push(Ue/we,-.5,0,Ue/we,We/(He+Re)-.5,0),De){let B=2*De;Te.push(B-2,B-1,B,B,B-1,B+1)}}return ke.setIndex(Te),ke.setAttribute("position",new et(Be,3)),ke.computeVertexNormals(),ke});A(ve,ae,Ne,0,(He+Re)/2,0,.08,fe?2:1).scale.set(we,He+Re,1);let Ae=[[we/2,.01,0],[we/2,He*.88,0],...U,[-we/2,He*.88,0],[-we/2,.01,0]];if(H(ve,Ae,.105,fe?9864174:15434689,.68),H(ve,Ae,.043,fe?15782655:16766185,.55).position.z=.088,H(ve,Ae,.023,$t,.15).position.z=.124,!fe){for(let ke of[-1,0,1]){let Be=He+Re*Math.sqrt(1-ke*ke*.31);M(ve,ke*we*.277,Be/2,.03,.061,Be,.075,14385595,.016),M(ve,ke*we*.277,Be/2,.075,.022,Be,.015,16774907)}M(ve,0,He*.94,.05,we,.062,.075,14189765,.012),M(ve,0,He*.94,.09,we,.02,.02,$t)}M(ve,0,.12,.1,we+.14,.19,.25,16754644,.038)}se(oe,.36,4.63,2.31,1.09,16767981),se(le,.12,3.65,2.05,1.47,5652906,!0);for(let[$,he,we]of[[oe,-2.39,1],[le,2.48,.95],[le,-2.44,.84]])M($,he,.49,0,we,.97,.11,16760031,.035,.59),M($,he,.97,0,we,.055,.15,16772351,.018,.75);let O=g(oe,1.19,.02,.37);M(O,0,1.01,0,2.09,2,.51,13588376,.05);for(let $ of[1.37,2.03,.71])M(O,0,$,.02,2.18,.072,.62,16755924,.022);for(let $=0;$<11;$++)for(let he of[0,1]){let we=.35+.19*lc(Xe($*4+he));M(O,-.89+$*.174,.75+he*.66+we*.5,.29,.146,we,.22,[14385339,16225731,11113179,16761565,16764060][($+he*3)%5],.013),M(O,-.89+$*.174,.84+he*.66,.405,.116,.025,.016,16772341)}let K=g(V,.58,0,1.09);T(K,0,0,1.75,.91,.55),M(K,0,.43,-.51,2.63,.94,.37,16082590,.16),M(K,0,.29,0,2.64,.36,1.04,15160727,.13);for(let $ of[-1,1]){M(K,$*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,M(K,$*.52,.53,.05,1.03,.25,.92,16751300,.11),M(K,$*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let he of[-1,1])y(K,$*1.03,.095,he*.37,.071,.19,13587357)}M(K,.68,.88,-.09,.57,.52,.24,Mo,.116).rotation.z=.25;let pe=g(oe,-1.76,0,.49);T(pe,0,0,.64,.57),y(pe,0,.35,0,.36,.66,12100078,.26),y(pe,0,.65,0,.38,.074,16569850),y(pe,0,.69,0,.31,.024,7627949);for(let $=0;$<9;$++)y(pe,0,.76+$*.17,0,.09,.17,$%2?7625640:8877254,.128);for(let $=0;$<12;$++){let he=g(pe,0,2.12,0);he.rotation.y=$*2.4;let we=[],He=[];for(let Re=0;Re<=9;Re++){let Ne=Re/9,fe=.158*Xe(Ne*Rt)**.74,ve=.62*Xe(2.9*Ne)+Ne*($%2?.47:-.28),U=Ne*($%2?.66:1.02);if(we.push(U,ve,-fe,U,ve+.55*fe,0,U,ve,fe),Re)for(let ae=0;ae<2;ae++){let j=Re*3+ae;He.push(j-3,j-2,j,j,j-2,j+1)}}A(he,v("leaf"+$%2,()=>{let Re=new ut;return Re.setAttribute("position",new et(we,3)),Re.setIndex(He),Re.computeVertexNormals(),Re}),[11573990,9476325,9073100][$%3],0,0,0,.47)}let xe=g(W,.74,0,.68);T(xe,0,0,1.43,.68,.42);for(let $ of[-.86,.86])for(let he of[-.31,.31])M(xe,$,.47,he,.11,.93,.11,14844866,.03);M(xe,0,.96,0,2.13,.15,1.04,16755418,.065);let Ze=g(xe,.23,1.08,-.12);Ze.rotation.y=-.22,M(Ze,0,.02,0,.64,.14,.52,14128601,.05),M(Ze,0,.54,0,1.08,.93,.65,16767983,.12,.6),M(Ze,0,.56,.33,.91,.72,.07,6769042,.034),M(Ze,0,.56,.37,.8,.6,.04,5723834,.02),M(Ze,0,.56,.396,.4,.26,.014,16770796);for(let $ of[-1,1])M(Ze,$*.094,.626,.408,.235,.026,.018,16739751).rotation.z=$*.58;M(xe,.2,1.073,.34,.94,.081,.3,$t,.03);for(let $=0;$<9;$++)for(let he=0;he<3;he++)M(xe,-.183+$*.095,1.12,.248+he*.091,.08,.024,.071,16230870);M(xe,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let $ of[-1,1])M(xe,$*.44,.68,-.417,.83,.31,.06,16758486,.025),b(xe,$*.44,.68,-.459,.059,.059,.039,Mo,.74);for(let $=-2;$<=2;$++)M(Ze,$*.096,.6,-.329,.036,.28,.02,11306680,.009);let Se=g(ee,-2.39,.01,-2.33);T(Se,0,0,.75,.74);for(let $=0;$<3;$++){let he=g(Se,0,$*.129+.076,0);he.rotation.y=.17*$,M(he,0,0,0,.67,.113,.74,[11766998,16745388,8360427][$],.023),M(he,-.02,0,0,.66,.066,.746,$t)}let Le=g(ee,2.44,.016,2.44);Le.rotation.y=-2.36,T(Le,0,0,.52,.43),y(Le,0,.048,0,.22,.09,15492522),y(Le,0,.275,0,.056,.48,12160987),M(Le,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let $ of[-1,1]){M(Le,0,.66,$*.196,.306,.193,.021,$t,.01);for(let he of[-1,1])M(Le,he*.077,.705,$*.21,.189,.02,.014,16738721).rotation.z=he*.54}M(Le,0,.892,0,.415,.018,.07,8597870,.009);let Me=g(J,2.661,.673,2.254);Me.rotation.y=-2.36;let ue=g(Me);y(ue,0,.227,0,.022,.45,9981842),M(ue,.099,.422,0,.24,.152,.025,16736409,.012),b(ue,0,0,0,.065,.065,.06,Mo);let Ee=Array.from({length:9},($,he)=>{let we=g(J);for(let He=0;He<2;He++)b(we,0,0,0,.027,.117,.026,he%3?16774845:$t).rotation.z=He*Rt/2;return we}),be=g(oe,1.72,0,.88);y(be,0,2.8,0,.022,1.02,11299753),y(be,0,2.45,0,.11,.12,16755320);let ye=g(J,-1.99,2.18,-1.72);b(ye,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let ge=g(J,.97,2.4,-2.13);M(ge,0,0,0,.46,.29,.04,16774652,.018);for(let $ of[-1,1])M(ge,$*.11,.06,.027,.26,.03,.02,16206492).rotation.z=$*.59;let me=Array.from({length:3},()=>{let $=g(J);for(let he of[-1,1])M($,0,.092*he,0,.18,.044,.045,16773286,.018);return M($,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,$});return Y&&(ld({decor:ee,left:oe,right:le,lowLeft:V,lowRight:W,tile:ie,jewels:te,couch:K,desk:xe,shelf:O,post:Le,flag:Me,basket:Se,globe:be,lamp:ye,plant:pe,arch:se,obj:A,group:g,box:M,cyl:y,ball:b,shadow:T,tube:H,shape:v})({layout:cd()}),ge.position.x=xe.position.x+.23,ge.position.z=W.position.z+xe.position.z),{decor:ee,effects:J,left:oe,right:le,pc:Ze,couch:K,tile:ie,shelf:O,desk:xe,plant:pe,jewels:te,lamp:ye,ping:ge,dreams:me,rod:ue,stars:Ee,post:Le}}let E=C(!1),R=E.couch,D;function Z(Y,ee,J,oe,le,V){let W=g(S,ee,0,J);W.scale.setScalar(oe);let ie=T(W,0,0,1.28,.91,.52,.035);T(W,0,0,.64,.41,.56,.042);let ce=g(W),de=g(ce,0,1.23,.02),Pe=[],te=[],se=[],O=[],K=Y===1,pe=Y===2,xe=Y===3;b(de,0,0,0,.79,.6,.572,le,.26);let Ze=g(ce,0,.39,-.19);xe?(b(Ze,.63,.19,0,.27,.56,.26,le).rotation.z=-.79,b(Ze,.94,.51,0,.213,.267,.204,$t).rotation.z=-.79):b(Ze,.04,.1,-.26,.245,.245,.245,$t),b(ce,0,.49,0,.43,.49,.35,le),b(ce,0,.48,.21,.308,.34,.18,$t);let Se=g(de,0,-.178,.552);b(de,0,-.141,.507,xe?.31:.237,.178,.092,$t),b(Se,0,.102,.048,.068,.043,.031,hc),Se.position.z+=.052,H(Se,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,hc,.04);let Le=b(Se,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let ye of[-1,1]){let ge=g(de,(pe?.561:K?.304:.37)*ye,.345,0);if(O.push(ge),pe)b(ge,0,.065,0,.263,.251,.168,le),b(ge,0,.074,.083,.174,.157,.104,V);else if(K)b(ge,0,.414,0,.215,.592,.153,le),b(ge,0,.448,.07,.127,.438,.104,V);else{let he=v("pointed",()=>{let Re=new Vt(1,16,14),Ne=Re.attributes.position;for(let fe=0;fe<Ne.count;fe++){let ve=1-.51*Ne.getY(fe);Ne.setX(fe,Ne.getX(fe)*ve),Ne.setZ(fe,Ne.getZ(fe)*ve)}return Re.computeVertexNormals(),Re});A(ge,he,le,0,.229,0,.16).scale.set(.274,xe?.462:.602,.219),A(ge,he,V,0,.208,.12,.1).scale.set(.163,xe?.316:.39,.125)}let me=g(de,.298*ye,.044,.51);me.rotation.y=ye*.282,se.push(me),b(me,0,0,.036,.086,.126,.064,hc,.13),b(me,-.032,.053,.095,.024,.026,.014,$t,.03).form.mode=1,b(de,.48*ye,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=ye*.57,Pe.push(b(W,.235*ye,.106,.093,.175,.114,.206,le));let $=g(ce,ye*.34,.59,.175);te.push($),b($,0,-.101,.085,.124,.188,.153,le).rotation.x=-.28,xe&&b($,0,-.19,.141,.111,.099,.125,$t)}if(K){for(let ye of[-1,1])b(de,.407+ye*.106,.499,.211,.134,.105,.061,6414299).rotation.z=ye*.43;b(de,.407,.499,.277,.075,.072,.046,Mo)}pe&&(y(ce,0,.698,0,.433,.146,8940772),M(ce,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let Me=new G,ue=pe?Array.from({length:3},(ye,ge)=>{let me=g(S);return b(me,0,0,0,.079,.079,.075,12312575,.74),b(me,-.029,.042,.053,.019,.019,.019,$t),me}):[],Ee=-1,be=0;return{root:W,point:Me,doze:ue,tick(ye,ge,me){let $=ye*(1.95+Y*.21)+Y*1.7,he=Xe(ye*.94+Y*2.11),we=Xe($*1.24),He=Math.max(0,cn($*.91))**8*(ge?.135:.057);be+=(Number(ge)-be)*(1-Math.exp(-8*Math.max(0,Math.min(.25,ye-Ee)))),Ee=ye;let Re=ye%42,Ne=pe?x(Re,6,7.8,17,19)*(1-be):0,fe=xe?x(Re,3,5,14,16):0,ve=xe?x(Re,5,5.6,13.4,14):0,U=K?x(Re,22,24,31,33):0,ae=K?x(Re,2,4.5,10.5,13)+x(Re,25,27,30,32):0,j=K?Xe(Rt*ae):xe?Xe(Rt*fe):0,Ae=j*Math.abs(Xe(7*ye))*(K?.31:.12),ke=pe?R.scale.y*.65:0;W.position.set(ee+.048*he+(K?.38*ae:xe?-.64*fe:0),ke,J+.042*cn(ye*1.05+Y*2.11)-(K?.52*ae:xe?.39*fe:0));let Be=-me+.47*Xe(me+.69813)*(1-be)+Xe($*.65)*.17+(K?.29:xe?-.21:0),Te=xe?x(Re,2.3,3.3,13.9,14.9):0,De=xe?Te:K?U:.64*Ne;W.rotation.y=w(Be,xe?3.4:K?2.86:1.1,De*(1-be));let Ue=Ne*.18;ce.position.y=.02+.025*we+He+Ae-Ue,de.rotation.x=-.365+.054*Xe($*1.38)+.062*be*Xe($*3)+Ne*.53+.18*ve-.32*U,de.rotation.y=.13*cn($*.96)+Xe(ye*2.2)*.13*ve,de.rotation.z=.065*we+.29*Ne;let We=lc(Xe(ye*.864+Y*1.472+.51));for(let B=0;B<2;B++){let re=B*2-1;se[B].scale.y=Math.max(.069,Math.min(1,We*13+.055)*(1-Ne)),O[B].rotation.z=re*(K?-.21:xe?-.31:-.082)+.075*Xe($*1.72+re)+re*(Ae*.87+Ne*.12),te[B].rotation.z=re*(.25+.16*we+be*(1+.65*Xe(3*$))+Ae),te[B].rotation.x=-ve*(1.89+.48*Xe(ye*10+B*Rt)),te[B].position.y=.59+.51*ve,Pe[B].position.y=.112+He+Ae+.05*Math.max(0,re*Xe($*1.78))+.09*j*Math.max(0,re*Xe(ye*9)),Pe[B].position.z=.093+Ue+.144*j*re*cn(ye*9)}for(let B=0;B<ue.length;B++){let re=ue[B],_e=(ye*.57+B/3)%1;re.visible=Ne>.05&&W.visible,re.position.copy(W.position),re.position.y+=1.19+.81*_e,re.position.x+=.44+.14*Xe(4*_e),re.position.z+=.39,re.scale.setScalar((.58+_e)*Ne*Xe(Rt*_e))}Ze.rotation.z=.19*we,Ze.rotation.y=.35*Xe($*.98),Le.scale.y=.006+be*(.042+.032*Xe(ye*18)),ie.scale.x=1.02-He-Ae*.64},anchor(){return Me.set(0,.62,0).applyMatrix4(de.matrixWorld).applyMatrix4(N),{front:z.elements[2]*W.position.x+z.elements[10]*W.position.z>.35,x:.5+Me.x/q,y:.5-Me.y/q*852/736,r:W.scale.x/q,h:W.scale.x*(K?1.33:1.08)/q}}}}let N=new rt,z=new rt,P=r.getContext("2d",{alpha:!1}),I=Ji({actors:S,group:g,obj:A,shape:v,shadow:T,view:N,rot:z,box:M}),k,F=[I,Z(1,-1.34,2.25,.743,16774117,16754877),Z(2,-1.54,-.21,.785,7459327,12363004),Z(3,2.13,-.94,.81,16751173,16769968)],q=9.25,ne="",L,X=[];function Q(Y){Y.updateMatrixWorld(!0),Y.traverseVisible(ee=>{if(!ee.form)return;let{v:J,n:oe,t:le,count:V,col:W,gloss:ie,mode:ce}=ee.form;o.multiplyMatrices(N,ee.matrixWorld),i.set(o.elements),i.set(s.getNormalMatrix(o).elements,16),t.object(J,oe,le,V,W,ie,ce)})}return(Y,ee,J,oe,le=!1,V=99,W={})=>{let ie=ee-.69813,ce=.441,de=Math.max(1,Math.min(1160,Math.round(oe))),Pe=Math.round(de*736/852);if((r.width!==de||!L)&&(r.width=de,r.height=Pe,L=new ImageData(new Uint8ClampedArray(n,t.image(),de*Pe*4),de,Pe)),W.ride)return k??=vd({shape:v,obj:A,group:g,box:M,ball:b,tube:H,shadow:T,cyl:y}),I.scene.parent!==k.seat&&k.seat.add(I.scene),q=7.35,N.makeRotationX(.245).multiply(z.makeRotationY(ee+.55)),N.elements[13]=-1.31,t.begin(de,Pe,q,0),ne="",I.tick(Y,!1,0,!0,ee,V,{...W,prop:"none"}),k.update(Y),Q(k.world),P.putImageData(L,0,0),[];I.scene.parent!==S&&S.add(I.scene);let te=W.visitor||0;if(I.scene.visible=!te,F.slice(1).forEach((Te,De)=>{Te.root.visible=!te||te===De+1}),le)return q=1830*I.unit,N.makeRotationX(.126).multiply(z.makeRotationY(ee-.204)),N.elements[13]=-690*I.unit,N.elements[12]=-185*cn(ee-.204)*I.unit,t.begin(de,Pe,q,0),ne="",I.tick(Y,!1,0,!0,ee,V,W),Q(I.scene),P.putImageData(L,0,0),[];let se=!te&&W.compare,O=!!se?.expanded,K=!!se?.aligned,{decor:pe,effects:xe,left:Ze,right:Se,pc:Le,couch:Me,tile:ue,shelf:Ee,desk:be,plant:ye,jewels:ge,lamp:me,ping:$,dreams:he,rod:we,stars:He,post:Re}=O?D??=C(!0):E;q=O&&!se.equal?13.875:9.25,N.makeRotationX(ce).multiply(z.makeRotationY(ie)),N.elements[13]=-.89,Ze.visible=Xe(ie)<-.06,Se.visible=cn(ie)>.06,Le.visible=cn(ie)>-.16,Me.scale.y=.72+.28*Math.min(1,Math.max(0,1-Xe(ie)*2));let Ne=W.life||c.sample(W.roomClock??Y,Y,ie,V,J===0,vo(Date.now())),fe=pd(Ne,O,K,ie),ve=fe.phase,U=W.finish,ae=ve+"/"+(U||"home")+"/"+Number(O);if(ae!==h){!O&&W.createInteriors&&!a&&(a=W.createInteriors({tile:ue,left:Ze,right:Se,shelf:Ee,couch:Me,desk:be,plant:ye,group:g,ball:b,tube:H,box:M})),O||a?.(U),h=ae,_m(t,ve);let[,,,,Te,De,Ue]=xd[ve],We=(B,re)=>{if(!B.form||B.form.mode===2||B.form.mode===3)return;let _e=B.form,Oe=_e.base??=_e.col,Ie=Ge=>1-re*(1-Ge);_e.col=Math.round((Oe>>16)*Ie(Te))*65536+Math.round((Oe>>8&255)*Ie(De))*256+Math.round((Oe&255)*Ie(Ue))};pe.traverse(B=>We(B,1));for(let B of F.slice(1))B.root.traverse(re=>We(re,.56))}let j=de+"/"+ee+"/"+ae+"/"+q;t.begin(de,Pe,q,j===ne?1:0),j!==ne&&(Q(pe),t.save(),ne=j);for(let Te=0;Te<ge.length;Te++)ge[Te].position.y=-.765+.106*Xe(Y*1.36+Te);let Ae=fe.postTime,ke=ve==="night"||ve==="late";me.scale.setScalar((ke?1.11:1)+.037*Xe(Y*2.8)),me.visible=Ze.visible;let Be=fe.action==="receive"||fe.action==="check";$.visible=Le.visible&&Be,$.position.y=2.39+.08*Xe(Y*6.2),$.scale.setScalar(.75+.19*Xe(Y*5));for(let[Te,De]of he.entries()){if(De.visible=!te&&fe.nap>.15,!De.visible)continue;let Ue=(Te/3+Y*.49)%1;De.position.set(fe.x+.89*cn(ie)+.14*Xe(Ue*5),1.48+1.31*Ue,fe.z+.86*Xe(ie)),De.scale.setScalar(Math.sin(Math.PI*Ue)*fe.nap*(.68+Ue*.52)),De.rotation.y=-ie,De.rotation.z=.23*Xe(Ue*5)}we.rotation.z=-1.54*(1-x(Ae,0,.54,17.6,18.2));for(let Te=0;Te<He.length;Te++){let De=Te*2.4,Ue=Math.min(1,Math.max(0,(Ae-Te*.045)/1.32)),We=He[Te];We.visible=Ue>0&&Ue<1,We.position.set(Re.position.x+.68*Xe(De)*Ue,.82+1.34*Ue-Ue*Ue*.45,Re.position.z+.68*cn(De)*Ue),We.rotation.y=-ie,We.rotation.z=De+Ue,We.scale.setScalar(Xe(Rt*Ue)**.78)}for(let Te=1;Te<4;Te++)F[Te].root.scale.setScalar(O||K?ud:dd[Te]);if(F.forEach((Te,De)=>Te.tick(Y,J===De,ie,!1,ee,V,{...W,life:fe})),!te&&fe.friend>.05){let Te=F[1].root;Te.rotation.y=w(Te.rotation.y,1.48,fe.friend),Te.position.y+=fe.friend*.18*lc(Xe(Y*4))}if(te){let Te=F[te].root;Te.position.set(.65+.1*Xe(Y),0,.95+.1*cn(Y)),Te.rotation.y=-ie+.18*Xe(Y*1.4)}if((O||K)&&md(F,O,K,ie),Q(xe),Q(S),P.putImageData(L,0,0),X=F.map(Te=>Te.anchor(q)),fe.measure){let Te=0;for(let De=0;De<10;De++)for(let Ue=0;Ue<10;Ue++){let We=4*(Math.floor(Pe*(.18+.07*De))*de+Math.floor(de*(.18+.07*Ue)));Te+=L.data[We]*.21+L.data[We+1]*.72+L.data[We+2]*.07}X.light=Te/25500}if(fe.peek!=null){let Te=I.joints.pawR.getWorldPosition(new G).applyMatrix4(N);X.contact={x:.5+Te.x/q,y:.5-Te.y/q*852/736}}X.targets=[];for(let[Te,De,Ue,We,B]of O?gd(Le.visible,Ze.visible,Se.visible):[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Le.visible],["stars",.14,2.59,-2.87,Se.visible],["read",-1.77,.62,-.58,!0]]){if(!B)continue;let re=new G(De,Ue,We).applyMatrix4(N);X.targets.push({name:Te,x:.5+re.x/q,y:.5-re.y/q*852/736})}return X}}var yd=(r,e)=>r?.querySelector(e)?.textContent.trim()||"";function bd(r,e){return[...r.querySelectorAll("dt")].find(n=>n.textContent.trim()===e)?.nextElementSibling?.textContent.trim()||""}function wm(r){return[...r.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,t,n,i])=>Number(t)*1e4+Number(n)*100+Number(i))}var _d=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),wd=r=>r.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),Ai=(r,e=24)=>[...r].length>e?[...r].slice(0,e-1).join("")+"…":r;function Sd(r,e,t){let n=[...r.querySelectorAll("section:not(#post)")],i=[],s="",o,a=e.cloneNode(!0);function h(){o=_d();let l=[];function d(m,v){let g=yd(m,"h2"),A=bd(m,v===2?"期限":"いつ"),M=bd(m,"どこ"),b=wm(A),H=b.at(-1);if(!g||H<o||m.querySelector('[data-state="visited"]'))return;let y=!!m.querySelector('[data-act="join"][aria-pressed="true"]'),_=/相談中|未定|候補|仮決定/.test(yd(m,".flag"))||A.includes("（仮）"),x=m.querySelector('[data-state="like"]'),w=b.length>1&&b[0]<=o?H:b[0],T=wd(A.split("〜").at(-1))+(A.includes("（仮）")?"（仮）":""),S=[];if(v===0){let[C,E]=T.split(/\s+/),R=M&&g.includes(M)?M:g;S=[C?C+"は"+R+"にゃ！":g+"にゃ！",E?E+"の予定だよ！":g+"、楽しみだね！",(M||R)+"、楽しみだね♪",C?C+"の予定を見てね！":g+"を見てね！"]}else v===2?S=[g+"、確認してね！",T?Ai(g,12)+"の期限は"+T+"だよ！":g+"、忘れずにね！"]:(S=[Ai(g,18)+(x?"、気になるね！":"、どうかな？")],T&&S.push(Ai(g,12)+"は"+T+(b.length>1?"までだよ！":"だよ！")),M&&S.push(Ai(g,13)+"は"+Ai(M.split("（")[0],12)+"だよ"));l.push({card:m,type:v,joined:y,pending:_,lines:S.map(C=>Ai(C,28)),due:w??1/0,when:A,place:M,name:g,active:!!x})}n.forEach((m,v)=>m.querySelectorAll(":scope > article:not(.logs)").forEach(g=>d(g,v))),l.sort((m,v)=>m.due-v.due||m.type-v.type||Number(v.active)-Number(m.active));let u=l[0],f=l.find(m=>!m.type),p=JSON.stringify(l.map(m=>[m.name,m.when,m.place,m.type,m.active,m.joined,m.pending]));if(p!==s){if(s=p,t(l),i=u?[...u.lines,...l.slice(1).flatMap(m=>m.lines.slice(0,2))]:["お手紙、来るかな？","次はどこに行こう？"],f&&f.when==="2026年12月31日（木） お昼"&&f.place==="びっくりドンキー"&&f.name==="家族でびっくりドンキー")e.querySelector(".label").innerHTML=a.querySelector(".label").innerHTML,e.lastElementChild.innerHTML=a.lastElementChild.innerHTML;else{let m=f||u,v=e.querySelector(".label");v.lastChild.textContent=f?"次の集まり":m?.type===2?"タスク":"気になるイベント",e.lastElementChild.textContent=m?Ai([wd(m.when),m.name].filter(Boolean).join("　"),42):""}e.hidden=!u,e.onclick=()=>{let m=f||u;m&&(r.querySelectorAll("nav button")[m.type===1?2:0].click(),m.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}h();let c=new MutationObserver(h);for(let l of n)c.observe(l,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||h()}),setInterval(()=>{o!==_d()&&h()},6e4),l=>i[l%i.length]}var Sm={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},Tm=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Sm[r]+'"/></svg>',vt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=ri[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Tm(r)},Hi=(r="nebula",e="nebula")=>'<img class="pet" src="muse/'+r+(r==="moco"?".webp":".png")+'" alt="'+e+'">',Hd="自分",Cd="nebula（"+Hd+"）",Sn=(r,e,t,n="")=>"<dt>"+vt(r)+e+'</dt><dd class="'+n+'">'+t+"</dd>",Rd=(r,e,t)=>'<a class="'+t+'" href="'+r+'" target="_blank" rel="noopener noreferrer">'+e+"</a>",Id=r=>Rd(r,"<span>公式ページを見る</span>"+vt("external"),"official"),Zd=r=>Rd("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(r),r,"venue"),Pd='<button data-act="edit">'+vt("edit")+'編集</button><button data-act="delete" aria-label="削除">'+vt("trash")+"</button>",uc=(r=!1)=>'<div class="actions">'+(r?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+vt("heart")+"<span>1</span></button>":"")+Pd+"</div>",Td="家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。";function Ed(r,e,t,n){return'<div class="message '+(r?"mine":"")+'">'+(r?Hi("mail"):Hi("moco","モコ"))+"<div><b>"+e+"</b><p>"+t+"</p></div><time>"+n+"</time></div>"}function Em(r,e,t,n){return'<button class="log" data-jump="'+r+'">'+Hi("mail")+'<span><span class="loghead"><b>'+Cd+"</b><strong>"+e+"…</strong><time>"+t+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+vt("mail")+"nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>"}var Am=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${Sn("people","だれ",'<div class="attend"><span>'+Hi()+Hi("fox","参加者")+'</span><button data-act="join" aria-pressed="true">'+vt("check")+"参加中</button></div>")}
 ${Sn("date","いつ","2026年12月31日（木） お昼")}
 ${Sn("pin","どこ",Zd("びっくりドンキー"),"place")}
 ${Sn("train","最寄","未確認","muted")}
 ${Sn("wallet","料金","1人あたり1,000〜1,600円くらい（目安）")}
 </dl>
 ${Id("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${vt("chat")}まとめ</h3>
 <p>${Td}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${Ed(!1,"モコ（家族）",Td,"12/29 10:00")}
 ${Ed(!0,Cd,"お昼の候補だにゃ。お店と時間はこれから決めようにゃ。","12/29 11:00")}
 </div>
 ${uc(!0)}
 </div>
</article>
<article class="logs">
 <h3>${vt("chat")}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${Em("beyond","ヨ","12/28","あと13日で終了にゃ（1月11日まで）")}
</article>`,Hm=[{id:"beyond",title:"ヨシロットン展 彼方との交信／BEYOND EARTH",image:"beyond.webp",tag:"もうすぐ終わる・あと13日　気になる",status:"visited",review:!0,description:"アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。",date:"2026年10月30日（金）〜2027年1月11日（月・祝）",place:"TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）",station:"未確認",price:"一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"雨穴の変な世界展。",image:"uketsu.webp",status:"like",description:"雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。",date:"2026年10月23日（金）〜2027年1月17日（日）",place:"寺田倉庫 G1ビル",station:"りんかい線天王洲アイル駅B出口から徒歩4分",price:"前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料",deadline:"前売券はご来場前日23:59まで",url:"https://uketsu.jp/museum/"},{id:"musical",title:"ミュージカル『バック・トゥ・ザ・フューチャー』",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function Cm(r){return`<article id="${r.id}">
 <div class="hero art"><img src="muse/${r.image}" alt="${r.tag||"気になる"}"></div>
 <div class="pad">
 ${r.date?`<div class="author">${r.review?"<span>"+vt("eye")+"要確認</span>":""}${Hd}が追加</div>`:""}
 <h2>${r.title}</h2>
 ${r.date?`<p class="description">${r.description}</p><dl>
 ${Sn("date","いつ",r.date)}
 ${Sn("pin","どこ",Zd(r.place),"place")}
 ${Sn("train","最寄",r.station,r.station==="未確認"?"muted":"regular")}
 ${Sn("wallet","料金",r.price)}
 ${r.deadline?Sn("ticket","締切",r.deadline,"deadline"):""}</dl>`:""}
 ${Id(r.url)}
 ${r.status?`<div class="response" data-state="${r.status}"></div>`:""}
 ${uc()}
 </div></article>`}function dc(r){let e=r.dataset.state==="like",t=r.dataset.state==="visited";r.innerHTML=`<div class="interest">${e?"<b>興味がある人 1人</b>"+Hi():"まだ誰も「興味がある」と言っていません。"}</div>
 <p class="hint">あと${e?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${t?'<div class="visited">もう行った人 1人 <span>'+Hi()+vt("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${e}">${vt("heart")}<span>興味がある${e?"（取り消す）":""}</span></button>
 <button data-act="visited" aria-pressed="${t}">${vt("check")}<span>もう行った${t?"（取り消す）":""}</span></button>
 </div>`}var Ad=["home","letters","events"];function Ld(r,e,t){let n=new URL(location.href),i=u=>'<button class="create" data-act="add">'+vt("plus")+u+"を追加</button>";r.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${vt("home")}ホーム <small>1</small></button>
 <button>お手紙</button>
 <button>気になるイベント <small>3</small></button>
 </nav>
 <section>${Am}</section>
 <section id="post" hidden></section>
 <section hidden>${i("イベント")}${Hm.map(Cm).join("")}</section>
`;let s=[...r.querySelectorAll("nav button")],o=[...r.querySelectorAll("section")];function a(u){s.forEach((p,m)=>p.setAttribute("aria-pressed",u===m)),o.forEach((p,m)=>p.hidden=u!==m);let f=new URL(location.href);f.searchParams.set("tab",Ad[u]),history.replaceState(null,"",f)}function h(){o.forEach((u,f)=>{f!==1&&(s[f].querySelector("small").textContent=u.querySelectorAll(":scope > article:not(.logs)").length)});for(let u of r.querySelectorAll("[data-jump]"))u.hidden=!document.getElementById(u.dataset.jump)}let c=u=>u?.scrollIntoView({block:"start",behavior:t?"instant":"smooth"});s.forEach((u,f)=>u.onclick=()=>a(f)),e.onclick=()=>{a(0),c(r.querySelector("#dinner")||r)},r.querySelectorAll(".response").forEach(dc),a(Math.max(0,Ad.indexOf(n.searchParams.get("tab")||"letters")));let l=document.createElement("dialog");l.className="sheet",document.body.append(l);function d(u,f,p){let m=u==="delete",v=u==="add",g=!1,A=m?"削除":v?"追加":"保存",M=v?g?"タスクを追加":"イベントを追加":f.querySelector("h2").textContent;l.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+A+"</button></div></form>",l.querySelector("h3").textContent=M,l.querySelector("[type=button]").onclick=()=>l.close();let b=[];function H(y,_,x=!1){let w=document.createElement(x?"textarea":"input"),T=document.createElement("label");T.textContent=y,w.value=_?.textContent||"",w.required=b.length===0,w.maxLength=x?1200:200,T.append(w),l.querySelector(".inputs").append(T),b.push({input:w,el:_})}if(!m&&(H(v&&!g?"イベント名・URL・説明":g?"タスク名":"タイトル",f?.querySelector("h2")),!v)){let y=f.querySelector(".description");y&&H("概要",y,!0),f.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(_=>H(_.previousElementSibling.textContent,_.querySelector("a")||_))}l.querySelector("form").onsubmit=y=>{if(y.preventDefault(),m)f.remove();else if(v){let _=document.createElement("article");_.className=g?"task":"",_.innerHTML='<div class="pad"><h2></h2>'+(g?'<div class="finish"><button data-act="complete">'+vt("check")+"完了にする</button>"+Pd+"</div>":'<div class="response"></div>'+uc())+"</div>",_.querySelector("h2").textContent=b[0].input.value.trim(),p.querySelector(".create").after(_),g||dc(_.querySelector(".response"))}else for(let{input:_,el:x}of b)x.textContent=_.value.trim(),x.matches(".venue")&&(x.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(x.textContent));l.close(),h()},l.showModal()}r.onclick=u=>{let f=u.target.closest("button");if(!f||f.closest("#post"))return;if(f.dataset.jump){let A=document.getElementById(f.dataset.jump);if(!A)return;a(o.indexOf(A.closest("section"))),A.closest("details")&&(A.closest("details").open=!0),c(A);return}let p=f.dataset.act;if(!p)return;let m=f.getAttribute("aria-pressed")==="true",v=f.closest("article"),g=f.closest("section");if(p==="join")f.setAttribute("aria-pressed",!m),f.innerHTML=m?"参加する":vt("check")+"参加中",v.querySelector(".attend img").hidden=m;else if(p==="like")f.setAttribute("aria-pressed",!m),f.querySelector("span").textContent=m?"0":"1";else if(p==="interested"||p==="visited"){let A=f.closest(".response");A.dataset.state=m?"none":p==="visited"?"visited":"like",dc(A),A.querySelector('[data-act="'+p+'"]').focus({preventScroll:!0})}else if(p==="complete"){let A=g.querySelector("details"),M=!v.closest("details");M?(A.append(v),A.open=!0):A.before(v),f.innerHTML=vt("check")+(M?"未完了に戻す":"完了にする");let b=v.querySelector(".flags span:nth-child(2)");b&&(b.innerHTML=M?vt("check")+"完了":vt("circle")+"未完了",b.previousElementSibling.hidden=M),h()}else d(p,v,g)}}function kd(r){for(let i of r.querySelectorAll("dd")){if(i.children.length)continue;let s=i.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);s.length>1&&i.replaceChildren(...s.map((o,a)=>a%2?Object.assign(document.createElement("span"),{className:"unit",textContent:o}):o))}let e=r.querySelector("nav"),t=document.createElement("i");t.ariaHidden="true",t.className="lens",e.append(t);function n(){let i=e.querySelector("[aria-pressed=true]");i&&(t.style.width=i.offsetWidth+"px",t.style.transform="translateX("+i.offsetLeft+"px)")}new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),n()}var yo=["January","February","March","April","May","June","July","August","September","October","November","December"],Rm={o:[170,"M85 86 C136 86 170 126 170 180 C170 235 135 275 85 275 C35 275 0 235 0 180 C0 126 34 86 85 86 Z M85 145 C52 145 52 216 85 216 C118 216 118 145 85 145 Z"],s:[141,"M133 111 C146 130 132 154 114 154 C99 154 91 144 76 144 C60 144 58 157 73 162 L100 171 C127 180 141 193 141 218 C141 253 112 275 69 275 C42 275 18 266 6 251 C-9 232 3 207 23 207 C40 207 48 219 68 219 C84 219 87 206 70 201 L45 193 C16 184 3 169 3 144 C3 109 34 86 74 86 C100 86 122 96 133 111 Z"],t:[121,"M24 92 V79 Q24 47 57 47 Q90 47 90 79 V92 H93 Q117 92 117 118 Q117 146 93 146 H90 V194 Q90 207 100 207 C119 207 125 231 116 249 C109 264 96 272 73 272 C40 272 24 252 24 215 V146 Q0 146 0 119 Q0 92 24 92Z"],c:[163,"M88 86 C118 86 145 97 157 117 C169 136 155 159 137 162 Q122 165 108 155 C89 141 65 151 65 180 C65 203 83 222 108 206 Q129 192 145 201 C161 210 166 229 156 245 C143 265 117 275 88 275 C37 275 0 237 0 180 C0 126 37 86 88 86Z"],h:[182,"M0 237 V69 Q0 34 33 34 Q67 34 67 69 V107 Q83 86 116 86 C156 86 182 116 182 163 V236 Q182 272 149 272 Q115 272 115 236 V175 C115 136 67 136 67 176 V237 Q67 272 33 272 Q0 272 0 237Z"],i:[96,"M0 139 C0 114 11 102 34 102 Q68 102 68 139 V194 Q68 208 78 211 C96 216 100 237 91 253 C83 267 68 272 51 272 C15 272 0 250 0 215 Z M37 12a34 34 0 1 0 0 68a34 34 0 1 0 0 -68Z"],J:[159,"M89 67Q89 32 124 32T159 67V182C159 239 132 275 76 275C43 275 20 262 6 241C-9 218 6 190 31 190C48 190 54 211 72 211Q89 211 89 182Z"],F:[167,"M0 235V74Q0 35 39 35H136Q167 35 167 65T136 95H70V131H120Q150 131 150 160T120 189H70V235Q70 272 35 272T0 235Z"],M:[262,"M0 237V77C0 22 69 18 90 62L131 151L172 62C193 18 262 22 262 77V237Q262 272 229 272T196 237V158L162 230C149 257 113 257 100 230L66 158V237Q66 272 33 272T0 237Z"],A:[226,"M3 227L62 70C81 19 145 19 164 70L223 227C239 273 175 293 160 247L156 234H70L66 247C51 293 -13 273 3 227ZM88 178H138L113 101Z"],S:[184,"M171 64C192 92 167 123 139 113C122 107 110 94 87 94C66 94 60 112 84 120L123 132C161 144 184 164 184 202C184 246 149 275 92 275C56 275 24 264 7 244C-12 222 9 183 40 195C58 202 70 214 96 214C118 214 122 196 99 189L61 177C23 165 3 144 3 108C3 65 37 32 91 32C127 32 154 44 171 64Z"],O:[227,"M113 32C182 32 227 83 227 154S182 275 113 275S0 225 0 154S44 32 113 32ZM113 96C54 96 54 211 113 211S172 96 113 96Z"],N:[214,"M0 237V77C0 28 53 16 78 55L146 158V68Q146 32 180 32T214 68V230C214 278 163 289 138 253L68 149V237Q68 272 34 272T0 237Z"],D:[212,"M0 232V75Q0 35 40 35H93C166 35 212 81 212 153C212 225 166 272 93 272H40Q0 272 0 232ZM70 98V209H91C157 209 157 98 91 98Z"],a:[180,"M117 105C134 75 180 86 180 119V239C180 275 136 284 117 256C80 298 0 272 0 181C0 92 78 61 117 105ZM91 145C56 145 56 215 91 215C125 215 125 145 91 145Z"],b:[180,"M0 69Q0 34 33 34Q67 34 67 69V103C109 64 180 99 180 181C180 266 109 298 63 256C45 284 0 275 0 239ZM89 145C55 145 55 215 89 215C124 215 124 145 89 145Z"],e:[172,"M64 199C68 225 96 228 121 216C155 199 177 241 145 261C90 294 0 270 0 182C0 124 35 86 88 86C142 86 172 129 172 174Q172 198 145 198ZM58 163H116C115 119 59 119 58 163Z"],g:[180,"M115 104C131 75 180 85 180 120V245C180 308 141 338 87 338C60 338 39 333 21 321C-4 304 12 266 42 275C66 282 111 300 113 246C66 286 0 254 0 176C0 97 74 62 115 104ZM91 144C56 144 56 208 91 208C125 208 125 144 91 144Z"],l:[85,"M0 68Q0 34 33 34Q67 34 67 68V193C67 209 85 211 85 235C85 257 71 272 50 272Q0 272 0 210Z"],m:[270,"M0 236V122C0 87 42 74 62 103C84 80 126 79 145 108C183 65 270 81 270 159V236Q270 272 238 272T206 236V172C206 138 167 138 167 172V236Q167 272 135 272T103 236V172C103 138 64 138 64 172V236Q64 272 32 272T0 236Z"],n:[182,"M0 236V122C0 88 42 73 64 104C102 67 182 83 182 163V236Q182 272 149 272Q115 272 115 236V175C115 136 67 136 67 176V237Q67 272 33 272Q0 272 0 236Z"],p:[180,"M0 302V121C0 87 46 74 63 104C108 62 180 97 180 181C180 264 109 297 67 257V302Q67 337 33 337Q0 337 0 302ZM89 145C55 145 55 215 89 215C124 215 124 145 89 145Z"],r:[134,"M0 237V122C0 88 43 74 62 105C91 72 134 85 134 121C134 143 121 155 101 156C78 157 67 168 67 192V237Q67 272 33 272Q0 272 0 237Z"],u:[182,"M0 125Q0 89 33 89Q67 89 67 125V187C67 227 115 227 115 187V125Q115 89 149 89Q182 89 182 125V241C182 274 140 288 119 257C81 294 0 279 0 198Z"],v:[181,"M3 135C-13 91 49 68 64 110L91 190L117 110C132 68 194 91 178 135L137 242C121 283 61 283 45 242Z"],y:[181,"M3 135C-13 91 49 68 64 110L92 183L118 110C133 68 196 90 178 136L109 315C93 356 32 336 47 294L59 261Z"]};function Dd(r){let e=yo[r-1],t=0,n="";for(let s of e){let[o,a]=Rm[s];n+='<path transform="translate('+t+')" d="'+a+'"/>',t+=o+19}let i=t-19+44;return'<svg class="art month-sign" aria-hidden="true" focusable="false" width="'+i/10+'" height="36" viewBox="-21 0 '+i+' 360"><defs><g id="month-cut" fill-rule="evenodd">'+n+'</g><linearGradient id="month-face" x1="0" y1="0" x2=".14" y2="1"><stop stop-color="#454953"/><stop offset=".23" stop-color="#202329"/><stop offset=".48" stop-color="#090a0c"/><stop offset=".55" stop-color="#15171b"/><stop offset=".83" stop-color="#090a0c"/><stop offset="1" stop-color="#1b1d21"/></linearGradient><linearGradient id="month-rim" x2=".22" y2="1"><stop stop-color="#d7dbe0"/><stop offset=".18" stop-color="#808690"/><stop offset=".34" stop-color="#393e43"/><stop offset=".75" stop-color="#111216"/><stop offset="1" stop-color="#595b5e"/></linearGradient></defs><g stroke-linejoin="round"><use href="#month-cut" transform="translate(2 13)" fill="#030407" stroke="#070809" stroke-width="4"/><use href="#month-cut" transform="translate(1 7)" fill="#30343a" stroke="#17191b" stroke-width="5"/><use href="#month-cut" fill="url(#month-face)" stroke="url(#month-rim)" stroke-width="5"/></g></svg>'}var Nd=`/* Full page with the settings bar's surface, cap and safe-area spacing. */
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

/* The broadest pool crosses the header. The others follow each work. */
@media not (forced-colors: active){
 .month-feed.night{
  background:var(--grain),
   radial-gradient(ellipse 175px 83px at 50% calc(37px + env(safe-area-inset-top)),#eeece2a3,#dad9d154 46%,#c6c7c200),
   radial-gradient(ellipse min(83vw,365px) 264px at calc(50% - 44px) calc(147px + env(safe-area-inset-top)),#dddcd2 0%,#c7c7c3 24%,#a3a3a0 46%,#797e8699 72%,transparent),
   radial-gradient(ellipse 360px 84% at 42% 45%,#626972,#303a48 70%,#172231);
 }

 .night .months h2 small{color:#101a2b}
 .night .month-sign{filter:drop-shadow(0 -.45px .4px #fff) drop-shadow(.4px 1px .35px #050608d9) drop-shadow(0 0 4px #f2f6ff85)}
 .night #month-rim stop:first-child{stop-color:#fff}
 .night #month-rim stop:nth-child(2){stop-color:#c8d4e2}
 .night .years,.night .quiet span{
  background:var(--grain),linear-gradient(150deg,#525f73,#283243 73%);
  color:#eef2f6;box-shadow:inset .5px 1px 1px #ffffff54,inset -1px -1px 1px #070b1259,1px 4px 7px #080a1280;
 }
 .night .quiet{color:#f6f8fe}
 .night .ticks i{background:#525d6d;box-shadow:0 0 0 .65px #ffffff88}
 .night .ticks .filled{background:#fff}
 .night .ticks .now{background:#ab2058}
 .month-feed.night.using-keys .months button:focus,
 .month-feed.night.using-keys:has(.month-view:focus) h2{outline-color:#182b44}
 .night .entries{isolation:isolate}
 .night .pedestal{
  isolation:auto;
  background:var(--grain),
   radial-gradient(ellipse 83% 89% at 36% 21%,#f5f4ed 0%,#e8e7e1 31%,#c9c9c680 65%,transparent),
   linear-gradient(167deg,#94989b,#babcbf 57%,#aaafb5);
  box-shadow:inset .75px 1px 1px #ffffff80,inset -1px -2px 3px #28313b38,
    0 1px 1px #31384166,1px 4px 5px #181b203b,2px 10px 16px -5px #11182157;
 }
 .night footer time,.night footer .respond,.night footer .heart:not(.liked){color:#27364b}
 .night .answers{border-color:#35415240}
 .night .pedestal::before{
  inset:-64% calc(50% - 50vw) 0;border-radius:0;
  background:radial-gradient(ellipse min(77%,355px) 49% at calc(50% - 11cqw) 50%,#e0dfd6 3%,#d5d4cedb 29%,#bcbcbca6 51%,#a5a5a342 76%,transparent);
 }
 .night article:first-child .pedestal:first-child::before{content:none}
 .night .pedestal:has(>.camp){
  background:var(--grain),
   radial-gradient(ellipse 61% 44% at 48% 29%,#fff 17%,#fcfcfc 49%,#ebeae87d 76%,transparent),
   linear-gradient(164deg,#b1b2b1,#c1c4c6 55%,#abb0b7);
 }
}
`;function Ud({overlay:r,entries:e,card:t,icon:n}){let i=document.createElement("style");i.textContent=Nd;let s=document.createElement("section");s.hidden=!0,s.className="month-feed",s.setAttribute("aria-labelledby","month-title"),s.innerHTML='<div class="months"><button type="button" class="years" aria-label="年の選択に戻る">'+n("back")+'</button><h2 id="month-title" aria-live="polite" aria-atomic="true"></h2><div class="ticks" role="group" aria-label="月を選択"></div></div><div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>',r.append(i,s);let o=I=>s.querySelector(I),a=o(".month-view"),h=o(".entries"),c=o(".years"),l=yo.map((I,k)=>{let F=document.createElement("button");return F.type="button",F.setAttribute("aria-label",k+1+"月 "+I),F.innerHTML="<i></i>",F.onclick=()=>y(k+1),o(".ticks").append(F),F}),d=!1;function u(I){d=I,s.hidden||s.classList.toggle("using-keys",I)}document.addEventListener("pointerdown",()=>u(!1),!0),document.addEventListener("keydown",()=>u(!0),!0);let f=new Map,p,m,v,g,A,M=I=>Number(I.date.slice(5,7));function b(){p.offsets.set(p.month,a.scrollTop)}function H(I=0){A?.cancel();let k=e(m),F=p.month,q=new Set(k.map(M)),ne=k.filter(X=>M(X)===F),L=o("#month-title");L.innerHTML="<small>"+m+'</small><span lang="en">'+yo[F-1]+"</span>"+Dd(F),l.forEach((X,Q)=>{let Y=Q+1===F;X.tabIndex=Y?0:-1,X.setAttribute("aria-current",Y?"date":"false"),X.firstChild.className=Y?"now":q.has(Q+1)?"filled":""}),a.classList.toggle("vacant",!ne.length),h.innerHTML=ne.length?ne.map(X=>t(X,!0)).join(""):'<div class="quiet"><span aria-hidden="true">'+n("post")+"</span><p>"+(k.length?"この月の手紙はありません":"この年の手紙はまだありません")+"</p></div>",a.scrollTop=p.offsets.get(F)??0,I&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(A=h.animate([{opacity:.4,transform:"translateX("+I*12+"px)"},{opacity:1,transform:"none"}],{duration:185,easing:"ease-out"}))}function y(I){if(g=null,!p||s.hidden||I===p.month||I<1||I>12)return;let k=Math.sign(I-p.month),F=r.activeElement;b(),p.month=I,H(k),l.includes(F)&&l[I-1].focus({preventScroll:!0}),qe.paper()}c.onclick=z;function _(I){if(I.altKey||I.ctrlKey||I.metaKey||I.shiftKey||!p)return;let k={ArrowLeft:p.month-1,ArrowRight:p.month+1,Home:1,End:12}[I.key],F=["Escape","Backspace","GoBack","BrowserBack"].includes(I.key);!Number.isInteger(k)&&!F||(I.preventDefault(),I.stopPropagation(),!I.repeat&&(F?z():y(k)))}a.addEventListener("pointerdown",I=>{g=null;let k=a.getBoundingClientRect();!I.isPrimary||I.button!==0||I.clientX-k.left<14||k.right-I.clientX<14||(g={id:I.pointerId,x:I.clientX,y:I.clientY,top:a.scrollTop},a.setPointerCapture(I.pointerId))});function x(I){if(!g||I.pointerId!==g.id)return;let k=I.clientX-g.x,F=I.clientY-g.y;if(Math.abs(a.scrollTop-g.top)>3||Math.hypot(k,F)>=10&&Math.abs(k)<Math.abs(F)*1.45){g=null;return}return k}a.addEventListener("pointermove",x),a.addEventListener("pointerup",I=>{let k=x(I);g=null,Math.abs(k)>=Math.max(42,a.clientWidth*.14)&&y(p.month-Math.sign(k))});for(let I of["pointercancel","lostpointercapture"])a.addEventListener(I,()=>{g=null});let w=0,T,S,C=!1,E=[],R,D;function Z(){if(clearTimeout(D),s.hidden||document.hidden)return;let I=Date.now(),k=36e5,F=oc(new Date(I+9*k).getUTCHours());s.classList.toggle("night",F==="night"||F==="late"),D=setTimeout(Z,k-I%k)}function N(){if(!p)return;b(),A?.cancel();let I=v;p=g=v=null,document.removeEventListener("keydown",_,!0),clearTimeout(D),document.removeEventListener("visibilitychange",Z),window.removeEventListener("pageshow",Z),window.removeEventListener("focus",Z),s.hidden=!0,h.replaceChildren();for(let k of E)k.inert=!1;E=[],R||document.documentElement.classList.remove("pp-panel-open"),C=!1,I?.()}function z(){if(!(!p||C)){if(T&&history.state?.postchiAlbum===T){C=!0;try{history.back();return}catch{}}N()}}window.addEventListener("popstate",I=>{if(T){if(I.state?.postchiAlbum!==T){N();return}p||S?.()}});function P(){s.hidden||!p||(b(),H())}return{refresh:P,open({year:I,restore:k,onBack:F,resume:q}){if(p)return;m=String(I);let ne=En(),L=e(m).at(-1);if(p=f.get(m)??{month:m===ne.slice(0,4)?Number(ne.slice(5,7)):L?M(L):1,offsets:new Map},f.set(m,p),v=k,S=q,F?.(z),!T||history.state?.postchiAlbum!==T){T=performance.timeOrigin+"-"+ ++w;try{history.pushState({...history.state,postchiAlbum:T},"")}catch{T=null}}R=document.documentElement.classList.contains("pp-panel-open"),document.documentElement.classList.add("pp-panel-open"),E=[...document.body.children].filter(X=>X!==r.host&&!X.inert&&!X.matches("style,script,link"));for(let X of E)X.inert=!0;document.addEventListener("keydown",_,!0),document.addEventListener("visibilitychange",Z),window.addEventListener("pageshow",Z),window.addEventListener("focus",Z),s.hidden=!1,Z(),u(d),H(),l[p.month-1].focus({preventScroll:!0})}}}var Fd=`:host{font:14px/1.6 var(--seed);color:#263750;--blue:#205775;--pink:#cc4579;--ink:#172f50;--print:0 1px 0 #ac9c89,.4px 1.5px 1px #30282952,1px 3px 4px #23253624,3px 5px 9px #3730400c}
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

button[aria-pressed=true] svg[data-print=heart]{--pp-hollow:none;--pp-solid:inline}`;var Pm=[[/マシュマロ|焚き火|焚火|たき火|キャンプファイヤー/,3],[/キャンプ|テント|野営|camping/i,1],[/誕生|ケーキ|お祝い|おめでとう|記念日|祝日|バースデー|birthday/i,4],[/本を|本屋|図書|書店|読書|文庫|小説|絵本|マンガ|漫画|勉強|book/i,5],[/珈琲|コーヒー|紅茶|お茶|カフェ|喫茶|ココア|coffee/i,6],[/列車|電車|鉄道|新幹線|駅で|乗り換え|train/i,13],[/ドライブ|車で|運転|高速道|クルマ|旅行|お出かけ|ツーリング|drive/i,7],[/舟|湖|ボート|富士|夕焼け|朝焼け|朝日|水面|lake/i,2],[/雪|冬|クリスマス|スキー|snow/i,11],[/紅葉|秋|もみじ|落ち葉|イチョウ/,10],[/海|浜辺|砂浜|泳|プール|貝|夏|ビーチ|beach/i,9],[/桜|花|春|散歩|公園|歩い|庭|植物|さんぽ/,8],[/昼寝|おやすみ|眠|ねこ|猫|ネコ|わんこ|寝て|のんびり|ひと休み/,12],[/ごはん|ご飯|食べ|料理|レストラン|おいし|美味|ランチ|ディナー|朝食|パン|オムライス|ハンバーグ|カレー|パスタ|ラーメン|寿司|お弁当|夕食/,14],[/星|宇宙|夜空|プラネタリウム|月を|天体|銀河|ロケット|土星/,15]],Od=["手紙","キャンプ","湖の紙舟","焚き火","お祝い","本","喫茶店","ドライブ","桜","海辺","紅葉","雪だるま","お昼寝","列車","食卓","星空"];function bo(r,e,t="",n="A"){let i=[r,e,t].map(a=>a.trim().normalize("NFKC")).join(" "),s=7;for(let a of i)s=Math.imul(s,31)+a.codePointAt(0)>>>0;return{motif:[e,r,t].map(a=>Pm.find(([h])=>h.test(a.normalize("NFKC")))?.[1]).find(Boolean)??0,seed:s,slot:n}}function Lm(){let r="M0 0";for(let[e,t]of[[1,0],[0,1],[-1,0],[0,-1]])for(let n=0;n<9;n++)r+="l"+e*2+" "+t*2+"a3 3 0 0 0 "+e*6+" "+t*6+"l"+e*2+" "+t*2;return r+"Z"}var km=Lm();function Ci(r,e,t=!1){let n={A:0,C:1,D:2}[r]??0,i=t?0:Od[e?.motif]?Number(e.motif):[1,2,3][n],s=Number(e?.seed)>>>0,o=(s%7-3)*.18,a=t?[0,32,-34][n]:s%13-6+[0,4,-4][n],h=["#fffcf2","#fff5ef","#f2f9fc"][n],c=i%4,l=Math.floor(i/4),d=[c*256+10+s%5,l*256+10+(s>>5&3),232,232],u=[37,44,51].map(p=>'<path d="M-49 '+p+'q11 -5 23 0t23 0t22 0"/>').join(""),f=t?"":'<g fill="none" stroke="#695588" opacity=".38" stroke-width="1.2"><circle cx="-1" cy="45" r="27"/>'+u+"</g>";return'<span class="seal" role="img" aria-label="'+Od[i]+'の切手"><svg class="art" viewBox="0 0 90 90" overflow="visible" aria-hidden="true"><g transform="rotate('+o+' 45 45)" class="cut"><path d="'+km+'" fill="'+h+'"/><svg x="6.5" y="6.5" width="77" height="77" class="art picture" viewBox="'+d.join(" ")+'" overflow="hidden" style="filter:hue-rotate('+a+'deg)"><image href="art/stamps.webp" width="1024" height="1024"/></svg></g>'+f+"</svg></span>"}var wo="postpet.letters.v1",Dm={book:"M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15",pen:"M4 17 17 4q3-3 5 2L8 20l-5 1zM15 6l4 4",post:"M2 4H22V20H2ZM2 5L12 13 22 5",heart:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z",stack:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16",split:"M3 3H21V10H3ZM3 14H21V21H3Z",cross:"M5 5L19 19M5 19L19 5",plus:"M12 4V20M4 12H20",minus:"M4 12H20",reply:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z",clock:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14",photo:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},Nm=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Dm[r]+'"/></svg>',Ut=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=ri[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Nm(r)},Kt=r=>String(r??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Gd=(r,e="")=>{let[t,n,i,s]={A:[1010,158,397,260],B:[134,164,1266,489],C:[809,95,366,285],D:[867,100,302,237],E:[91,89,1353,694]}[r],o="CD".includes(r)?'width="1254" height="1254"':'width="1536" height="1024"';return'<svg class="art '+r+'" '+(e?'role="img" aria-label="'+e+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid slice" viewBox="'+[t,n,i,s].join(" ")+'" overflow="hidden"><image href="art/'+r+'.webp" '+o+"/></svg>"},yt=(r,e,t="",n="")=>'<button type="button" class="'+t+'" data-do="'+r+'" '+n+">"+e+"</button>",pc=r=>r.slice(5).replace("-","."),Um=yt("close",Ut("cross"),"round",'aria-label="閉じる"'),Bd=r=>'<figure class="print">'+Gd("B","テントと星を映す夕暮れの湖、焚き火を眺めるNebula")+"<figcaption>"+Kt(r)+"</figcaption></figure>",Fm=()=>'<figure class="camp">'+Gd("E","焚き火を囲むNebulaの小さなキャンプ場")+"</figure>",fc=r=>r?'<aside aria-label="本人からのひとこと">'+Kt(r)+"</aside>":"",Om=new URL(location.href).searchParams.get("heading")==="low",Bm=r=>Kt(r).replace(/[ァ-ヺー]+[、。]?/gu,e=>e.length<=8?"<span>"+e+"</span>":e),zd=(r,e="")=>'<div class="paper'+(Om?" low-title":"")+'">'+Ci(r.stamp,r.imprint)+"<strong>"+Bm(r.title)+"</strong><p>"+Kt(r.body)+"</p>"+fc(r.note)+e+"</div>",zm=r=>'<figure class="souvenir">'+Ci(r.stamp,r.imprint)+"<strong>"+Kt(r.title)+"</strong><small>NEBULA　・　"+pc(r.date)+"</small></figure>",Vm=r=>"<time>"+pc(r)+"</time>",Gm=()=>({added:[],meta:{}}),_o=Gm(),So=!1;function Ri(){if(So)return _o;try{return JSON.parse(localStorage.getItem(wo))||_o}catch{return So=!0,_o}}function Vd(r){_o=r;try{localStorage.setItem(wo,JSON.stringify(r))}catch{So=!0}}function qd(){let e=document.querySelector("#post").attachShadow({mode:"open"}),t=document.createElement("div");document.body.append(t);let n=t.attachShadow({mode:"open"}),i="<style>"+Fd+"</style>";e.innerHTML=i+'<div id="gallery"></div>',n.innerHTML=i+'<dialog aria-labelledby="headline"></dialog><div class="toast" role="status"></div>';let s=e.querySelector("#gallery"),o=n.querySelector("dialog"),a=document.createElement("button");a.className="read-shelf",a.innerHTML=Ut("book")+"本棚",a.onclick=L=>{k(),qe.ui(L)},document.querySelector(".viewer").append(a);let h=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",c=Ri(),l=new URL(location.href).searchParams.get("view")!=="stack",d=new Set,u="",f={},p,m,v,g=()=>[...c.added,...cr],A=L=>g().find(X=>X.id===L),M=L=>c.meta[L]||{},b=L=>g().filter(X=>X.date.startsWith(L)).sort((X,Q)=>X.date.localeCompare(Q.date));function H(L){let X=n.querySelector(".toast");X.textContent=L,clearTimeout(v),v=setTimeout(()=>X.textContent="",3e3)}function y(L,X){c=Ri();let Q=c.meta[L]??={};X(Q),Vd(c),C()}function _(L){let X=[];return(L.photo||M(L.id).photo)&&X.push({label:"写真",html:Bd(L.photo||"湖のほとりで")}),L.statue&&X.push({label:"ジオラマ",html:Fm()}),L.owner&&Mc(L)>=2&&X.push({label:"記念の絵葉書",html:zm(L)}),X}function x(L){let X=[...L.replies||[],...M(L.id).replies||[]];return X.length?'<div class="answers">'+X.map(([Q,Y,ee])=>'<div class="answer"><b>'+Kt(Q)+"</b><span>"+Kt(ee)+"</span></div>").join("")+"</div>":""}function w(L){return Ut("post")+"<b>"+Kt(L.name)+"</b>"+Vm(L.date)}function T(L,X){let Q=!!M(L.id).liked;if(X){let Y=(L.likes||0)+Number(Q);return"<footer>"+w(L)+'<span class="respond" role="img" aria-label="返信">'+Ut("reply")+'</span><span class="heart'+(Q?" liked":"")+'" role="img" aria-label="ハート '+Y+'">'+Ut("heart")+Y+"</span></footer>"+x(L)}return"<footer>"+w(L)+yt("reply",Ut("reply"),"respond",'aria-label="返事を書く"')+yt("heart",Ut("heart")+"<span>"+((L.likes||0)+Number(Q))+"</span>","heart",'aria-label="'+(Q?"ハートを取り消す":"ハートをつける")+'" aria-pressed="'+Q+'"')+"</footer>"+x(L)}function S(L,X=!1){let Q=_(L),Y=L.id,ee=d.has(Y),J=!X&&!l&&Q.length,oe=(M(Y).notes||[]).map(ce=>'<div class="addition"><time>'+pc(ce.date)+"</time>"+Kt(ce.body)+"</div>").join(""),le=zd(L,X?oe:""),V=Q[0]?.html,ie='<div class="pedestal">'+(J?'<button class="spread '+(ee?"unfolded":"")+'" data-do="toggle" aria-expanded="'+ee+'" aria-label="'+(ee?"まとめる":"作品を広げる")+'">'+(ee?"":'<div class="peek">'+V+"</div>")+le+"</button>":le);if(J&&ee&&(ie+='<div class="unfold">'+Q.map(ce=>ce.html).join("")+"</div>"),J&&(ie+=yt("toggle",Ut(ee?"minus":"stack")+(ee?"一つに重ねる":Q.map(ce=>ce.label).join("と")+"を広げる"),"reveal",'aria-expanded="'+ee+'"')),X||(ie+=oe),X||l)for(let ce of Q)ie+="<footer>"+w(L)+'</footer></div><div class="pedestal">'+ce.html;return'<article data-id="'+Kt(Y)+'">'+ie+T(L,X)+"</div></article>"}function C(){s.innerHTML='<div class="toolbar">'+yt("write",Ut("pen")+"手紙を書く","write")+"</div>"+g().filter(L=>L.date.startsWith(En().slice(0,4))||cr.slice(0,3).includes(L)).map(L=>S(L)).join("")+'<p class="fine">試作版　・　'+(So?"この画面のみ":"このブラウザ内に保存")+"<br>実際の送信やAI生成は行いません。</p>"}function E(L,X){o.innerHTML='<div class="rail"><h2 id="headline">'+L+"</h2>"+Um+"</div>"+X,o.open||o.showModal(),o.scrollTop=0}let R=(L,X,Q="",Y=180,ee=3)=>"<label>"+L+'<textarea rows="'+ee+'" name="'+X+'" maxlength="'+Y+'">'+Kt(Q)+"</textarea></label>",D=L=>o.querySelector('[name="'+L+'"]').value.trim();function Z(){for(let L of o.querySelectorAll("textarea"))f[L.name]=L.value.trim()}function N(){c=Ri();let L=Ro(c.added);if(!L)return E("今月の切手",'<div class="empty">'+Ut("post")+"<h3>今月の3通を届けたよ。</h3><p>また来月、新しい切手が届くにゃ。<br>今ある手紙には、いつでも追記できるよ。</p></div>"+c.added.slice(0,3).map(Y=>yt("edit:"+Y.id,Ut("pen")+Kt(Y.title),"row")).join(""));let X=c.added.filter(Y=>Y.date.startsWith(En().slice(0,7))).map(Y=>Y.stamp),Q=["A","C","D"].filter(Y=>!X.includes(Y));Q.includes(f.stamp)||(f.stamp=Q[0]),E("Nebula に話す",'<div class="speak"><img src="muse/nebula.png" alt="">今日はどんなことがあったの？</div>'+R("ペットに聞かせる出来事","story",f.story,240)+yt("sample","例を入れる　「湖でキャンプをしてきたよ」","textlink")+R("そのまま添えるひとこと（任意）","personal",f.personal,140,2)+'<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+L+'枚</small></div><div class="stamps">'+Q.map(Y=>yt("seal:"+Y,Ci(Y,null,!0),"",'aria-pressed="'+(f.stamp===Y)+'" aria-label="'+{A:"白の切手",C:"桜色の切手",D:"水色の切手"}[Y]+'"')).join("")+'</div><p class="fine">手紙に合わせて切手の絵柄が変わります。<br>試作用の文面をお使いください。このブラウザだけに残ります。</p><p class="error" role="alert"></p>'+yt("proof","下書きを見る","primary"))}function z(){let L=yc(f.story);f.title=f.title||L.title,f.body=f.body||L.body,f.imprint=bo(f.title,f.body,f.personal,f.stamp),E("届ける前に",'<small>Nebula が書いた手紙　・　文面を直せます</small><div class="proof paper">'+Ci(f.stamp,f.imprint)+R("見出し","title",f.title,42,1)+R("本文","body",f.body,520,4)+fc(f.personal)+"</div>"+yt("withPhoto",Ut("photo")+(f.photo?"湖の見本写真を外す":"湖の見本写真を添える"),"row",'aria-pressed="'+!!f.photo+'"')+(f.photo?Bd("湖のほとりで"):"")+'<p class="fine">試作では2日後に記念の絵葉書が加わります。<br>家族への送信はありません。</p><p role="alert" class="error"></p>'+yt("send","切手を1枚使って残す","primary")+yt("back","書き直す","back"))}function P(L){let X=A(u),Q=L&&!X.photo&&!M(u).photo;E(L?"思い出に追記":"返事を書く","<h3>"+Kt(X.title)+"</h3>"+R(L?"書き添える言葉":"お返事","reply","",220)+(Q?'<label class="check"><input type="checkbox" name="include">湖の見本写真を加える</label>':"")+'<p class="fine">切手は使いません。試作の中だけに残ります。</p><p class="error" role="alert"></p>'+yt(L?"append":"respond",L?"この思い出に追加":"返事を残す","primary")+(!L&&(X.owner||X.id==="lake")?yt("add","この手紙に書き添える","back"):""))}let I=Ud({overlay:n,entries:b,card:S,icon:Ut});xi.book=L=>{c=Ri(),I.open(L)};function k(){let L=[...new Set(g().map(X=>X.date.slice(0,4)))].sort().reverse();E("家族の本棚",'<div class="books">'+L.map((X,Q)=>yt("book:"+X,'<span class="cover"><b>'+X+"</b>"+Ci(b(X).at(-1).stamp,b(X).at(-1).imprint)+"<span>家族のアルバム</span></span>","volume")).join("")+'</div><p class="fine">年ごとに一冊。表紙を開いて、届いた順にめくれます。</p>')}function F(){let L=b(p),X=L[m];u=X.id,E(p+"年のアルバム",'<div class="pagebar">'+yt("shelf",Ut("book")+"本棚","textlink")+"<b>"+Number(X.date.slice(5,7))+"月"+Number(X.date.slice(-2))+"日</b><span>"+(m+1)+" / "+L.length+'</span></div><div class="page">'+zd(X)+_(X).map(Q=>Q.html).join("")+(M(u).notes||[]).map(Q=>fc(Q.body)).join("")+T(X)+'</div><div class="pagebar">'+yt("prev","前の一通","lift",m===0?"disabled":"")+yt("next","次の一通","lift",m===L.length-1?"disabled":"")+"</div>")}function q(L){Array.from(s.querySelectorAll("article")).find(Q=>Q.dataset.id===L)?.scrollIntoView({block:"start",behavior:h})}function ne(L){let X=L.target.closest("button[data-do]");if(!X)return;let[Q,Y]=X.dataset.do.split(":"),ee=X.closest("article");ee&&(u=ee.dataset.id);let J=oe=>o.querySelector(".error").textContent=oe;if(Q==="close"){o.close(),qe.ui(L);return}if(Q==="toggle"){let oe=ee.getBoundingClientRect().top;d.has(u)?d.delete(u):d.add(u);let le=document.createElement("template");le.innerHTML=S(A(u));let V=le.content.firstElementChild;ee.replaceWith(V),oe<0&&V.scrollIntoView({block:"start",behavior:h}),V.querySelector(".spread").focus({preventScroll:!0}),qe.ui(L,"paper");return}if(Q==="heart"){let oe=o.open;y(u,V=>V.liked=!V.liked),oe&&F();let le=(oe?o:s.querySelector('[data-id="'+CSS.escape(u)+'"]')).querySelector(".heart");le.focus({preventScroll:!0}),qe.ui(L),h==="smooth"&&le.animate([{scale:1},{scale:1.15},{scale:1}],{duration:250});return}if(Q==="shelf"){k(),qe.ui(L);return}if(Q==="book"){p=Y,m=0,F(),qe.ui(L,"paper");return}if(Q==="prev"||Q==="next"){m+=Q==="next"?1:-1,F(),qe.paper();return}if(Q==="write"){f={},N(),qe.ui(L);return}if(Q==="edit"){u=Y,P(!0),qe.ui(L);return}if(Q==="sample"){o.querySelector("[name=story]").value="湖でキャンプをしてきたよ。夜空がきれいだった！";return}if(Q==="seal"){f.stamp!==Y&&qe.ui(L),f.stamp=Y,X.parentElement.querySelectorAll("button").forEach(oe=>oe.setAttribute("aria-pressed",oe===X));return}if(Q==="proof"){if(!D("story"))return J("出来事をひとつ聞かせてください。");D("story")!==f.story&&(f.title="",f.body=""),Z(),z(),qe.ui(L,"paper");return}if(Q==="withPhoto"){Z(),f.photo=!f.photo,z(),qe.ui(L);return}if(Q==="back"){Z(),N(),qe.ui(L);return}if(Q==="send"){if(Z(),!f.body||!f.title)return J("見出しと本文を入れてください。");let oe=crypto.randomUUID(),le={id:oe,owner:!0,name:"Nebula",stamp:f.stamp,imprint:bo(f.title,f.body,f.personal,f.stamp),title:f.title,body:f.body,note:f.personal,photo:f.photo?"湖のほとりで":"",likes:0},V=()=>{if(c=Ri(),!xc(c,le))return N();Vd(c),f={},C(),o.close(),q(oe),H("一通の思い出を残しました")};return X.disabled=!0,navigator.locks?navigator.locks.request(wo,V):V()}if(Q==="reply"||Q==="add"){P(Q==="add"),qe.ui(L);return}if(Q==="append"||Q==="respond"){let oe=D("reply"),le=o.querySelector("[name=include]")?.checked;if(!oe&&!le)return J("内容を入力してください。");y(u,V=>{Q==="respond"?(V.replies??=[]).push(["自分","伝言",oe]):(oe&&(V.notes??=[]).push({date:En(),body:oe}),le&&(V.photo=!0))}),o.close(),q(u),H(Q==="respond"?"返事を残しました":"同じ思い出に追加しました")}}n.addEventListener("input",L=>{L.target.matches(".proof textarea")&&(f.imprint=bo(D("title"),D("body"),f.personal,f.stamp),o.querySelector(".proof .seal").outerHTML=Ci(f.stamp,f.imprint))}),e.addEventListener("click",ne),n.addEventListener("click",ne),window.addEventListener("storage",L=>{(L.key===wo||L.key===null)&&(c=Ri(),C(),I.refresh())}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!o.open&&(c=Ri(),C(),I.refresh())}),C()}function To(){let r="#17294c",e="#d82b67",t="#fffaf0",n="#f9dae3",i='"LINE Seed JP","LINE Seed JP Extra","Hiragino Sans",sans-serif',s=async S=>{let C=new Image;return C.src=new URL("../paper/"+S,import.meta.url),await C.decode(),C},o,a;async function h(){[a]=await Promise.all([s("logo.svg"),document.fonts.load('700 30px "LINE Seed JP"'),document.fonts.load('400 30px "LINE Seed JP"'),document.fonts.load('700 30px "LINE Seed JP Extra"'),document.fonts.load('400 30px "LINE Seed JP Extra"')])}function c(S,C,E,R=1.5){let D=document.createElement("canvas");return D.width=S*R,D.height=C*R,o=D.getContext("2d",{willReadFrequently:!0}),o.scale(R,R),o.lineCap=o.lineJoin="round",o.fillStyle=E,o.fillRect(0,0,S,C),D}function l(S,C,E,R){o.save(),o.translate(S,C),o.scale(E,E),R(),o.restore()}function d(S,C,E,R,D=r,Z=700,N=i){o.font=Z+" "+R+"px "+N,o.fillStyle=D,o.fillText(S,C,E)}function u(S,C=r,E=3,R=null){let D=new Path2D(S);R&&(o.fillStyle=R,o.fill(D)),E&&(o.lineWidth=E,o.strokeStyle=C,o.stroke(D))}function f(S,C,E,R=r){u("M"+S+" "+C+"h"+E,R,2)}function p(S,C,E,R=r,D=null,Z=3){o.beginPath(),o.arc(S,C,E,0,Math.PI*2),D&&(o.fillStyle=D,o.fill()),Z&&(o.lineWidth=Z,o.strokeStyle=R,o.stroke())}function m(S,C,E){for(let R=0;R<E;R++)u("M"+(S+R*14)+" "+C+"l12 -17",e,5)}function v(S,C,E,R,D=1){o.save(),o.globalAlpha=D;for(let Z=0;Z<E;Z+=6)for(let N=0;N<R;N+=6)p(S+Z,C+N+Z%12*.5,1.8,e,e,0);o.restore()}function g(S,C,E){o.drawImage(a,S,C,E,E/3.93)}function A(S,C,E,R=!0){l(S,C,E,()=>{u("M-48 -9Q-45 -39 -34 -63Q-24 -87 -13 -63L0 -33Q18 -98 31 -64Q41 -49 47 -11Q62 4 52 23C43 45 -31 48 -49 28Q-66 9 -48 -9Z",r,4,t),u("M-41 -21L-29 -51L-18 -27M15 -26L27 -51L39 -20",r,3),R?(p(-24,8,11,r,r),p(24,8,11,r,r),u("M-28 2q-7 6 0 12M20 2q-7 6 0 12",t,2)):u("M-37 12q11 -19 22 0M13 12q11 -19 22 0",r,5),u("M-12 20q5 9 12 1q7 8 12 -1",r,4)})}function M(S,C,E,R=0){l(S,C,E,()=>{o.save(),o.beginPath(),o.ellipse(-6,131,127,25,-.06,0,Math.PI*2),o.clip(),v(-147,97,300,68,.65),o.restore();let D="M0 -145C72 -145 137 -22 133 27C127 175 -127 175 -133 27C-137 -22 -72 -145 0 -145Z";u("M62 -107L99 -176L113 -170L76 -101Z",r,4,t),p(107,-178,21,r,t,4),u(D,r,4,t),o.save(),o.clip(new Path2D(D)),o.translate(8,4),v(-151,-156,300,310,.67),o.translate(-15,-9),u(D,r,2,t),o.restore(),g(-42,-107,84),u("M-72 -66h144q12 0 12 12V38q0 13 -13 13H-71q-13 0 -13 -13V-54q0 -12 12 -12Z",r,4),u("M-68 -57h136q7 0 7 7V34q0 8 -7 8H-68q-7 0 -7 -8v-84q0 -7 7 -7Z",r,2.3),v(-70,-52,140,91,.24),A(0,1,.77,R!==2);for(let Z=-1;Z<2;Z++)p(49*Z,89-Math.abs(Z)*9,15,r,t,4),u("M"+(49*Z-12)+" "+(88-Math.abs(Z)*9)+"q7 18 23 6",r,1.6)})}function b(S,C){d("0"+S,48,99,66,e,900,"Arial,sans-serif"),d(C,155,95,43),m(653,91,7),f(48,122,704)}function H(S){f(48,639,704),d("POSTPET   /   USER GUIDE",48,677,19,r,700,"Arial,sans-serif"),d("0"+S,720,677,21,e)}function y(){g(51,60,375),d("取扱説明書",52,238,69),d("家族とつながる通信端末",55,302,27),m(57,355,10),d("はじめに",55,438,26,e),["端末をくるっと回したり、","部屋をのぞいたり。","まずは、ペットに","会いに行きましょう。"].forEach((S,C)=>d(S,55,486+C*37,23,r,400)),M(533,395,1.23),u("M664 154l-15 -75h-90M585 375l117 -17h62M535 507l57 89h120",e,2.5),d("アンテナ",513,66,22),d("画面",713,344,20),d("操作ボタン",589,624,20),f(52,646,694),d("PP  –  01     /     USER GUIDE",53,687,20,r,700,"Arial,sans-serif"),d("保存版",670,687,22,e)}function _(S){l((S-1)%2*800,Math.floor((S-1)/2)*720,1,()=>{b(S,["端末を回す","部屋に入る","ペットにふれる","次の集まりを見る"][S-1]),[["端末に指を置いて、左右にすべらせます。","裏側までぐるっと回してみましょう。"],["端末の画面をタップすると、部屋が開きます。","右上の切り替えボタンからも移動できます。"],["部屋にいるペットをタップしてみましょう。","どんな反応が返ってくるかな？"],["端末の下にある吹き出しをタップすると、","次の集まりのカードに移動できます。"]][S-1].forEach((E,R)=>d(E,50,189+R*48,31,r,400)),l(400,414,1,()=>{S===1&&(M(0,10,.88),u("M-160 -34q-180 70 12 101l-27 -23m27 23l-36 12M160 -34q180 70 -12 101l27 -23m-27 23l36 12",e,7)),S===2&&(M(-203,8,.77),u("M-76 -8H24l-25 -18M24 -8L-1 10",e,7),u("M70 -44l126 -67 131 58V73l-135 51L70 70ZM70 70l126 -60 131 63M196 -111V10",r,4),u("M228 -77l68 26v70l-68 -29ZM260 -64V3M228 -39l68 26",r,3),v(144,51,122,22,.55),A(173,6,.82)),S===3&&(A(-50,20,1.82,!1),u("M-172 -74l-31 -26m25 48l-41 -4M67 -72l36 -32M75 -50l40 -5",e,6),u("M96 -89C54 -130 108 -156 118 -123C132 -157 182 -129 118 -75Z",e,3,e),u("M159 131L74 65Q56 45 72 34Q85 26 126 56L103 -14Q101 -42 128 -27L156 22Q171 10 187 29Q200 19 217 36Q240 29 250 58L258 103",r,4,t)),S===4&&(u("M-274 -85H262q32 0 32 32V39q0 35 -32 35H14L-17 103L-30 74H-274q-29 0 -29 -35V-53q0 -32 29 -32Z",r,4),u("M-238 -31h89v64h-89ZM-238 -31l45 36 44 -36",e,5),d("次の集まり",-93,15,43),u("M191 25l20 61 14 -20 31 -9z",e,4,e),u("M173 9l-19 -8m40 1l-1 -20m15 26l17 -12",e,4))}),d(["左右にドラッグ","端末から部屋へ","タップしてごあいさつ","吹き出しから予定へ"][S-1],50,606,26,e),H(S)})}function x(S){S?l(1100,0,1,()=>{o.scale(-1,1),g(52,52,250),d("アバター行動規定",53,200,47),d("AVATAR PROTOCOL",55,245,23,e,700,"Arial"),v(45,458,460,170,.57),T(300,463,1.94),f(48,648,457),d("保存版　 /　 見本",55,689,22),o.fillStyle=e,o.fillRect(0,0,18,720);for(let C of[125,535])o.fillStyle=r,o.fillRect(23,C,3,65)}):(g(52,54,240),d("アバター行動規定",51,218,46),d("この冊子について",53,345,30,e),["ペットがどう振る舞うかを、","家族とMuseで共有するための","冊子です。","本文は準備中です。"].forEach((C,E)=>d(C,54,400+E*47,28,r,400)),d("目次",610,107,41),["人格","伝言","行動","共有","演出"].forEach((C,E)=>{let R=178+E*101;f(610,R-20,432),d("0"+(E+1),610,R+36,31,e),d(C,688,R+36,32),d(["性格と話し方","本人の言葉と感想","手紙と訪問","伝えてよいこと","しぐさと表情"][E],785,R+36,22,r,400)}))}async function w(S,C=!1){let E=S===0?1600:S===1?1100:1672,R=S===1?720:S===2?941:1440,D;if(!C){let F=S===2?await s("model.png"):null;if(D=c(E,R,t,S===2?1:1.5),!S)for(let q=1;q<=4;q++)_(q);S===1&&x(!1),S===2&&o.drawImage(F,0,0,E,R)}let Z=c(E,R,S===1?n:S===2?"#e3f5ff":t,C?.5:S===2?1:1.5);if(S===1)x(!0);else{if(S===2){for(let F=0;F<E;F+=20)u("M"+F+" 0v"+R,"#aad3e3",1);for(let F=0;F<R;F+=20)f(0,F,E,"#c8e3ec")}l(E,0,1,()=>{o.scale(-1,1),S?(g(42,47,205),d("NEBULA",40,181,83,r,900,"Arial"),d("キャラクター設定資料",43,239,32),T(580,221,2.32),d("MODEL SHEET   /   01",45,405,22),m(46,315,13)):y()}),l(0,R,1,()=>{o.scale(1,-1);for(let F=0;F<2;F++){let q=E*(.25+.5*F),ne=R/4;A(q,ne,1.3,!!F),g(q-97,ne+95,194),m(q-50,ne-138,7)}})}if(C)return Z;let N=F=>F.getContext("2d").getImageData(0,0,F.width,F.height),z=N(D),P=N(Z),I=399,k=()=>((I=Math.imul(1664525,I)+1013904223|0)>>>0)/4294967296;for(let F=0;F<z.data.length;F+=4){let q=12*(k()+k()-1);for(let ne=F;ne<F+3;ne++){let L=z.data[ne],X=P.data[ne];z.data[ne]=L+q-(255-X)*.029,P.data[ne]=X+q-(255-L)*.029}}return{front:z,back:P,aspect:E/R}}function T(S,C,E){l(S,C,E,()=>{let R="#f092b6",D="#ffe799",Z="#e64c88",N="#123766";u("M20 54C72 56 56 -1 71 -10C78 -15 96 -5 88 4C73 6 87 73 25 64",N,3,R),u("M68 -6C69 -28 106 -31 107 -3C107 10 97 12 89 8C79 4 79 9 74 7Q67 6 68 -6Z",N,3,D),u("M-15 24C-65 76 -32 80 -26 65L-15 27M-17 20C-24 43 -35 56 -17 74Q-21 90 -11 89Q-4 89 -3 80H6Q4 91 15 90Q22 89 21 73C37 57 19 28 19 24Z",N,4,R),u("M15 43C17 65 22 78 34 73Q50 62 21 29",N,4,R);let z="M-47 -5Q-46 -35 -29 -68Q-18 -88 -9 -55Q-5 -40 0 -38Q8 -79 19 -78Q34 -78 47 -9C76 17 47 42 0 42C-52 42 -72 15 -47 -5Z";u(z,N,0,R),o.save(),o.clip(new Path2D(z)),u("M-45 -31Q-21 -72 -5 -41L7 -42Q17 -74 47 -26V-92H-45Z",Z,0,Z),o.restore(),u(z,N,4),u("M-38 -10Q-22 -76 -14 -13ZM10 -13Q21 -78 36 -6Z",D,0,D);for(let P of[-22,24])p(P,10,14,N,N),l(P,10,1,()=>u("M-3 -10Q-14 0 -3 10Q-7 0 -3 -10Z",D,1,D));u("M-10 22q0 8 9 3q8 7 12 -1",N,4)})}return{ready:h,printing:w}}async function Wd(r,e,t,n){let{ready:i,printing:s}=To(),o=te=>r.getElementById(te),a=o("stage"),h=a.getContext("2d"),c=o("fold"),l=[...r.querySelectorAll("nav button")],d=l.map(te=>te.textContent),u=document.createElement("canvas"),f=u.getContext("2d"),p=document.createElement("canvas"),m=p.getContext("2d"),{PI:v,sin:g,cos:A,exp:M,abs:b,min:H,max:y,hypot:_}=Math,x=(te,se=0,O=1)=>y(se,H(O,te)),w=te=>(te=x(te),te*te*(3-2*te)),T,S,C,E,R,D,Z=1,N=0,z=0,P=0,I=0,k=0,F=0,q=0,ne=0,L=0,X=[0,0],Q=matchMedia("(prefers-reduced-motion:reduce)");function Y(te=!1){let se=a.getBoundingClientRect();D=H(2.8,y(devicePixelRatio,1.5),Math.sqrt((te?36e4:27e5)/(se.width*se.height))),E=a.width=u.width=Math.round(se.width*D),R=a.height=u.height=Math.round(se.height*D),p.width=Math.ceil(E/3),p.height=Math.ceil(R/3),C=f.createImageData(E,R),S=new Float32Array(E*R),J()}function ee(te,se,O){let K=te[0],pe=te[1],xe=se[0]-K,Ze=se[1]-pe,Se=O[0]-K,Le=O[1]-pe,Me=xe*Le-Ze*Se;if(b(Me)<1e-4)return;let ue=y(0,Math.ceil(H(K,se[0],O[0]))),Ee=H(E-1,Math.floor(y(K,se[0],O[0]))),be=y(0,Math.ceil(H(pe,se[1],O[1]))),ye=H(R-1,Math.floor(y(pe,se[1],O[1])));if(Ee<ue||ye<be)return;let ge=Me>0?T.front:T.back,me=ge.data,$=C.data,he=Le/Me,we=-Ze/Me,He=ge.width,Re=ge.height,Ne=se[2]-te[2],fe=O[2]-te[2],ve=se[3]-te[3],U=O[3]-te[3],ae=se[4]-te[4],j=O[4]-te[4],Ae=se[5]-te[5],ke=O[5]-te[5];for(let Be=be;Be<=ye;Be++){let Te=((ue-K)*Le-(Be-pe)*Se)/Me,De=((Be-pe)*xe-(ue-K)*Ze)/Me;for(let Ue=ue,We=Be*E+Ue;Ue<=Ee;Ue++,We++,Te+=he,De+=we){if(Te<-1e-4||De<-1e-4||Te+De>1.0001)continue;let B=te[2]+Ne*Te+fe*De;if(S[We]>B)continue;S[We]=B;let re=(te[3]+ve*Te+U*De)*(He-1.001),_e=(te[4]+ae*Te+j*De)*(Re-1.001),Oe=re|0,Ie=_e|0,Ge=re-Oe,Ye=_e-Ie,Qe=4*(Ie*He+Oe),je=We*4,ot=te[5]+Ae*Te+ke*De;for(let pt=0;pt<3;pt++){let _t=Qe+pt,Tn=_t+He*4;$[je+pt]=((me[_t]*(1-Ge)+me[_t+4]*Ge)*(1-Ye)+(me[Tn]*(1-Ge)+me[Tn+4]*Ge)*Ye)*ot}$[je+3]=255}}}function J(){if(!T||!E)return;let te=P===1,se=T.aspect,O=w(te?I:I/.53),K=te?1:w((I-.5)/.5),pe=(1-O)*v,xe=(1-K)*v,Ze=g(v*I),Se=(-.047*(1-O)+.018*g(v*K))*(te?-.78:1),Le=-se*.5*(1-O),Me=-.5*(1-K),ue=H(E*.79/se,R*.8/(te?2:1),D*560),Ee=H(E*.9/(2*se),R*.9/2,D*595);L=Z/((1-O)/ue+O/Ee),X=[y(0,L*se*(1+O)*.5-E*.42),y(0,L*(1+K)*.5-R*.42)],N=x(N,-X[0],X[0]),z=x(z,-X[1],X[1]);let be=E/2+N,ye=R/2+z,ge=72,me=te?34:64,$=[],he=g(Se),we=A(Se),He=(fe,ve)=>fe*(ge+1)+ve;function Re(fe,ve,U,ae){if(fe<=0)return[fe,0,0];let j=ae*ve,Ae=H(ve,fe/ae),ke=y(0,fe-j),Be=.035*g(ve)*g(v*ke/U);return[ae*g(Ae)+ke*A(Ae)-Be*g(Ae),ae*(1-A(Ae))+ke*g(Ae)+Be*A(Ae),Ae]}let Ne=[];for(let fe=0;fe<=ge;fe++){let ve=2*fe/ge-1,U=se*ve*(.26+.74*b(ve)),ae=pe+.095*g(pe)*(1-b(ve));Ne.push([U,...Re(U,ae,se,te?.008:.009)])}for(let fe=0;fe<=me;fe++){let ve=2*fe/me-1,U=te?ve:ve*(.3+.7*b(ve)),[ae,j]=Re(U,xe,1,.003);for(let Ae=0;Ae<=ge;Ae++){let[ke,Be,Te,De]=Ne[Ae],Ue=(ke/se+1)/2,We=(U+1)/2,B=Be-g(De)*j,re=ae,_e=Te+A(De)*j,Oe=M(-b(ke)*24),Ie=te?0:M(-b(U)*23),Ge=.014*(.32*g(6*B+re)+.38*g(5*re-B)+.25*g(4*re+B*4))*(.3+.7*I);_e+=Ge+.011*(1-Oe)*O+.009*(1-Ie)*K+.012*(B*B+re*re)*I+.007*g(3*B-2*re)+.006*B;let Ye=.09*Ze,Qe=B-Le-.085*_e,je=re-Me-.058*_e,ot=be+L*(Qe*we-je*he),pt=ye+L*(Qe*he+je*we),_t=1-(te?.135:.065)*Oe*O-.07*Ie*K+.019*g(re*14+B*3)*I;te&&(_t-=.06*M(-b(ke)*7)*O),$.push([ot,pt,_e,Ue,We,_t,ot+L*(Ye+_e*.24),pt+L*(Ye+_e*.34)])}}for(let fe=0;fe<=me;fe++)for(let ve=0;ve<=ge;ve++){let U=$[He(fe,ve)],ae=$[He(fe,y(0,ve-1))],j=$[He(fe,H(ge,ve+1))],Ae=$[He(y(fe-1,0),ve)],ke=$[He(H(fe+1,me),ve)],Be=j[0]-ae[0],Te=j[1]-ae[1],De=(j[2]-ae[2])*L,Ue=ke[0]-Ae[0],We=ke[1]-Ae[1],B=(ke[2]-Ae[2])*L,re=Te*B-De*We,_e=De*Ue-Be*B,Oe=Be*We-Te*Ue,Ie=_(re,_e,Oe)||1,Ge=(-re*.42-_e*.55+Oe*.72)*(Oe<0?-1:1)/Ie;U[5]*=x(.53+.64*Ge,.58,1.08)}S.fill(-20),C.data.fill(0),m.clearRect(0,0,p.width,p.height),m.fillStyle="#342c36";for(let fe=0;fe<me;fe++)for(let ve=0;ve<ge;ve++){let U=He(fe,ve),ae=$[U],j=$[U+1],Ae=$[U+ge+1],ke=$[U+ge+2];ee(ae,j,Ae),ee(Ae,j,ke)}for(let fe=0;fe<4;fe++){let ve=fe%2*ge/2,U=(fe>>1)*me/2;m.beginPath();let ae=(j,Ae)=>{let ke=$[He(Ae,j)];m.lineTo(ke[6]/3,ke[7]/3)};for(let j=0;j<=ge/2;j++)ae(ve+j,U);for(let j=1;j<=me/2;j++)ae(ve+ge/2,U+j);for(let j=ge/2-1;j>=0;j--)ae(ve+j,U+me/2);for(let j=me/2-1;j>0;j--)ae(ve,U+j);m.closePath(),m.fill()}h.clearRect(0,0,E,R);for(let[fe,ve,U,ae]of[[.018,.037,.051,.22],[.005,.011,.012,.21]])h.save(),h.globalAlpha=ae,h.filter="blur("+y(1,L*(U+Ze*.05))+"px)",h.drawImage(p,L*fe,L*ve,E,R),h.restore();f.putImageData(C,0,0),h.drawImage(u,0,y(1,L*(te?.008:.006)*(1-.75*I))),h.globalCompositeOperation="source-atop",h.fillStyle="rgba(52,36,30,0.43)",h.fillRect(0,0,E,R),h.globalCompositeOperation="source-over",h.drawImage(u,0,0)}function oe(){r.getElementById("chapters").hidden=P!==1||!k;let te=k?"たたむ":"ひらく";P===1&&k&&(te="閉じる"),c.querySelector("span").textContent=te,a.setAttribute("aria-label",d[P]+"を"+te),c.disabled=!T,o("notice").textContent=T?P===2?"三面図の見本です。寸法・色番号は仮の値です。":Z>1?"ドラッグして移動":k?"タップして拡大できます":P===1?"アバターの行動規定　・　本文は準備中です":"タップしてひらく":"印刷物を準備しています",o("small").disabled=Z<=1,o("large").disabled=Z>=4.5,a.style.cursor=Z>1?"grab":k?"zoom-in":"pointer"}function le(te){F||(F=te),I+=Math.sign(k-I)*H(b(k-I),H(150,te-F)/(P===1?1150:2e3)),F=te,I!==k?(J(),q=requestAnimationFrame(le)):(q=0,F=0,Y(),oe())}function V(){if(T){if(k=1-k,Z=1,N=z=0,oe(),Q.matches){cancelAnimationFrame(q),q=F=0,I=k,Y();return}q||(Y(!0),q=requestAnimationFrame(le))}}async function W(te){ce.clear(),de=!0;let se=++ne;P=te,T=null,l.forEach((K,pe)=>K.setAttribute("aria-pressed",pe===te)),cancelAnimationFrame(q),q=F=0,I=k=N=z=0,Z=1,Y(),oe();let O=await s(te);t.aborted||se!==ne||(T=O,J(),oe())}function ie(te,se=0,O=0){let K=x(Z*te,1,4.5);N=se-(se-N)*K/Z,z=O-(O-z)*K/Z,Z=K,K===1&&(N=z=0),oe(),J()}let ce=new Map,de=!1,Pe=()=>{let[te,se]=[...ce.values()];return _(te.x-se.x,te.y-se.y)};a.onpointerdown=te=>{a.setPointerCapture(te.pointerId),ce.size||(de=!1),ce.set(te.pointerId,{x:te.clientX,y:te.clientY}),ce.size>1&&(de=!0)},a.onpointermove=te=>{let se=ce.get(te.pointerId);if(!se)return;let O=te.clientX-se.x,K=te.clientY-se.y;if(!de&&_(O,K)<5)return;de=!0;let pe=ce.size===2?Pe():0;if(se.x=te.clientX,se.y=te.clientY,pe){ie(Pe()/pe);return}Z>1&&(N+=O*D,z+=K*D,J())},a.onpointercancel=te=>{de=!0,ce.delete(te.pointerId)},a.onpointerup=te=>{ce.has(te.pointerId)&&(ce.delete(te.pointerId),!(de||ce.size)&&(!k||q?V():Z>1?ie(1/Z):ie(2.35,te.offsetX*D-E/2,te.offsetY*D-R/2)))},a.onwheel=te=>{te.preventDefault(),ie(Math.exp(-te.deltaY*.002),te.offsetX*D-E/2,te.offsetY*D-R/2)},a.onkeydown=te=>{["Enter"," "].includes(te.key)&&(te.preventDefault(),V())},c.onclick=V,o("large").onclick=()=>ie(1.55),o("small").onclick=()=>ie(1/1.55),l.forEach((te,se)=>te.onclick=()=>{se!==P&&W(se).catch(n)}),window.addEventListener("resize",()=>{N=z=0,Y()},{signal:t}),t.addEventListener("abort",()=>{ne++,cancelAnimationFrame(q),T=C=S=null}),Y(),await i(),!t.aborted&&(await W(e),!t.aborted&&P===e&&!k&&requestAnimationFrame(()=>{!t.aborted&&P===e&&!k&&V()}))}var mc=[];async function Xd(r){let{ready:e,printing:t}=To();await e();let n=[...r.querySelectorAll("canvas")];for(let i=0;i<n.length;i++){let s=n[i];if(!r.open||!s.isConnected)return;if(i===3){let o=new Image;o.src=new URL("../reference-r01/device.svg",import.meta.url),await o.decode();let a=s.getContext("2d");a.translate(240,240),a.rotate(.045),a.fillStyle="#d7eaf5",a.fillRect(-197,-170,394,340),a.strokeStyle="#1d436d",a.lineWidth=3,a.strokeRect(-185,-158,370,316),a.fillStyle="#1d436d",a.font="bold 32px sans-serif",a.fillText("PostPet   技術仕様書",-156,-102),a.drawImage(o,-153,-90,306,230);continue}if(!mc[i]){let o=await t(i,!0),a=o,h=document.createElement("canvas");h.width=480,h.height=480;let c=h.getContext("2d");c.imageSmoothingQuality="high",c.translate(240,240),c.rotate([-.08,.06,-.045][i]),c.scale(-1,1);let l=[409,273,411][i],d=[369,358,231][i];for(let u=3;u>=0;u--)c.fillStyle=u%2?"#b4a69e":"#f3eee1",c.fillRect(-l/2-u,-d/2+4*u,l,d);c.drawImage(o,a.width/2,0,a.width/2,i===1?a.height:a.height/2,-l/2,-d/2,l,d),mc[i]=h}s.getContext("2d").drawImage(mc[i],0,0)}}var Or={id:"PP-TR-001",revision:"01",date:"2026.12.30",chapters:[["01","設計と運用","分担","ChatGPT が設計し、3Dモデルを作る。","Nebula が移植し、実機で確かめる。","結果を受けて ChatGPT が検収する。"],["02","ペットの役目","設計","本人の言葉とペットの感想を分ける。","管理者とペットの権限も分ける。","部屋のしぐさで既読を決めない。"],["03","手紙と作品","試作","一つの出来事を、一通にまとめる。","写真が遅れても手紙を先に届ける。","届いた写真は同じ一通に添える。"],["04","居場所と訪問","設計","一人一室。ペットの居場所は一つ。","留守中の部屋には置き手紙を残す。","訪問先は許可された人にだけ示す。"],["05","行動前の確認","設計","共有の許可、本人の設定、行動規定。","順番に確かめ、一つでも禁止なら止める。","確認できない間も自動では動かない。"],["06","改訂と検査","運用","変更した項目と戻し方を版ごとに残す。","適用と動作確認は別々に記録する。","未確認の項目は次の検査に引き継ぐ。"]]};function Yd(r,e){let t=M=>r.getElementById(M),n=t("tray"),i=t("strip"),s=t("mode"),o=t("fold"),a=()=>{let M=document.createElement("section");return i.append(M),M},h=a();h.innerHTML='<div class="head">PostPet <small>TECHNICAL<br>REFERENCE</small></div><h1>技術仕様書</h1><img src="../reference-r01/device.svg" alt="架空の通信端末の分解イメージ"><div class="imprint"></div>',h.lastChild.textContent=Or.id+"　 REV."+Or.revision+"　 /　"+Or.date;for(let M=0;M<3;M++){let b=a();for(let[y,_,x,...w]of Or.chapters.slice(M*2,M*2+2)){let T=document.createElement("article");for(let[S,C]of[["small",x],["h2",y+"　"+_],...w.map(E=>["p",E])]){let E=document.createElement(S);E.textContent=C,T.append(E)}b.append(T)}let H=document.createElement("div");H.className="diagram";for(let y of[["設計","移植","検収"],["自室","訪問","帰宅"],["許可","設定","規定"]][M]){let _=document.createElement("span");_.textContent=y,H.append(_)}b.children[0].after(H)}let c=0,l=0,d=!1,u=0,f=0,p=[...i.children],m=matchMedia("(prefers-reduced-motion:reduce)");function v(){let M=n.clientWidth,b=n.clientHeight,H=c*c*(3-2*c),y=(1-H)*Math.PI*.499+H*.06,_=Math.cos(y),x=Math.sin(y),w=Math.min((M-30)/(420*(1+3*_)),(b-28)/510,1.22);i.style.transform="translate(-50%,-50%) scale("+w+")",i.style.width=(1+3*_)*420+"px",p.forEach((T,S)=>{let C=S?S%2?-y:y:0,E=S?(1+(S-1)*_)*420:0,R=S&&!(S%2)?420*x:0;T.style.transform="translate3d("+E+"px,0,"+(R-S*.05)+"px) rotateY("+C+"rad)",T.style.filter="brightness("+(1+(S%2?-.31:.08)*Math.sin(Math.abs(C)))+")",T.style.visibility=S&&c===0?"hidden":"visible"}),o.textContent=l?"たたむ":"ひらく",s.textContent=d?"全体":"拡大",t("hint").textContent=d?"上下にスクロールして読めます":l?"タップして拡大　・　全6章":"PP-TR-001　／　技術仕様書"}function g(M){f||(f=M),c+=Math.sign(l-c)*Math.min(Math.abs(l-c),(M-f)/1450),f=M,v(),l!==c?u=requestAnimationFrame(g):u=f=0}function A(M){d=!1,n.classList.remove("read"),l=M,m.matches?(c=M,v()):u||(u=requestAnimationFrame(g))}o.onclick=()=>A(1-l),s.onclick=()=>{cancelAnimationFrame(u),u=f=0,l=c=1,d=!d,n.classList.toggle("read",d),n.scrollTop=0,v()},i.onclick=()=>{l?d||s.click():A(1)},window.addEventListener("resize",v,{signal:e}),e.addEventListener("abort",()=>cancelAnimationFrame(u)),v(),requestAnimationFrame(()=>{e.aborted||A(1)})}var $d=`<header><a href="settings.html" aria-label="設定に戻る"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><img src="../muse-v16/postpet-b.webp" alt="PostPet"><span>付属品</span><div class="tools">
<button id="small" aria-label="縮小" disabled><svg viewBox="0 0 24 24"><path d="M6 12H18"/></svg></button>
<button id="large" aria-label="拡大"><svg viewBox="0 0 24 24"><path d="M6 12H18M12 6v12"/></svg></button></div></header>
<main><canvas id="stage" role="button" tabindex="0" aria-label="取扱説明書をひらく"></canvas></main>
<footer>
<div id="notice" aria-live="polite">印刷物を準備しています</div>
<button id="fold" disabled><svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/></svg><span>ひらく</span></button>
<nav aria-label="付属品"><button aria-pressed="true">取扱説明書</button><button aria-pressed="false">行動規定</button><button aria-pressed="false">設定資料</button></nav>
</footer>
`;var Kd=`<header><a href="../paper/settings.html">‹　設定</a><strong>技術仕様書</strong><button id="mode">拡大</button></header>
<main id="tray"><div id="strip"></div></main>
<footer><span id="hint" aria-live="polite"></span><button id="fold">ひらく</button><a class="sample" href="states.html">設定と下書きの動作見本　›</a></footer>
`;var Jd=`:root{color:#172d4b;background:#f1f3f6;--raised:inset 1px 1px 1px #fff,inset -1px -1px 1.5px #bcc5d24d,0 2px 3px #8492ab24,4px 7px 13px #6c7c9929,-5px -6px 12px #fff;--inlet:inset 2px 3px 6px #52607c30,inset -2px -2px 5px #fff}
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
`;var jd=`*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#183555;font:15px "LINE Seed JP",sans-serif;display:grid;grid-template-rows:auto 1fr auto;height:100dvh}header,footer{padding:18px 5vw;display:flex;justify-content:space-between;align-items:center}a,button{color:inherit;text-decoration:none;font:inherit;font-weight:700}button,header a{border:1px solid #fff;background:#f8f9fb;border-radius:30px;min-width:78px;padding:11px 16px;box-shadow:-4px -4px 9px white,3px 4px 8px #20375026;cursor:pointer}main{min-height:0;position:relative;overflow:clip;background:radial-gradient(ellipse,#fff,transparent 75%)}#strip{position:absolute;top:50%;left:50%;height:510px;transform-style:preserve-3d;cursor:zoom-in}section{position:absolute;transform-origin:left center;width:420px;height:510px;padding:38px 27px 27px;background-color:#dfedf4;color:#14385e;background-image:linear-gradient(90deg,#04234120,transparent 3%,transparent 97%,#fff7),linear-gradient(#7aacc124 1px,transparent 1px),linear-gradient(90deg,#7aacc124 1px,transparent 1px);background-size:100% 100%,14px 14px,14px 14px;box-shadow:0 3px 2px #36577944,3px 13px 23px -9px #213e5d54;display:flex;flex-direction:column;justify-content:space-between}section:before{content:"";position:absolute;inset:13px;border:1.3px solid #27486a;outline:1px solid #6587a3;outline-offset:3px;pointer-events:none}.head,.imprint,small{font:bold 14px monospace;letter-spacing:.04em}.head{font:bold 39px Arial;letter-spacing:-2px;line-height:.9}.head small,article small{float:right;letter-spacing:.07em;border:1px solid;padding:4px 9px}h1{font-size:36px;letter-spacing:.08em;margin:4px 0 0}section img{width:100%;height:283px}.imprint{padding-top:10px;border-top:1px solid}h2{font-size:23px;margin:0 0 14px;padding-bottom:9px;border-bottom:2px solid}p{font-size:16px;line-height:1.7;margin:0}.diagram{display:flex;align-items:center;justify-content:space-between;margin:12px 0}.diagram span{font-size:15px;border:1px solid;padding:7px 19px;position:relative}.diagram span+span:before{content:"⟶";position:absolute;left:-51px;top:0;font-size:24px}footer{flex-direction:column;gap:14px;padding-bottom:max(16px,env(safe-area-inset-bottom))}#hint,.sample{color:#536a81;font-size:13px}#fold{min-width:168px;background:#e1f2fe;color:#135882}main.read{overflow-y:auto}.read #strip{position:static;transform:none!important;display:grid;gap:20px;height:auto;width:min(100% - 32px,510px)!important;margin:15px auto 24px;cursor:auto}.read section{width:100%;height:auto;position:relative;transform:none!important;filter:none!important;gap:14px}.read section img{height:auto}.read .head{font-size:28px}.read .diagram span{padding:8px 12px}.read .diagram span+span:before{display:none}.read .diagram:before{content:"";position:absolute;left:40px;right:40px;height:1px;background:currentColor}.read .diagram span{background:#e1eff7}.read h2{font-size:19px}.read article small{font-size:12px}@media(max-height:490px){header,footer{padding:6px 16px;flex-direction:row}#hint{display:none}}
`;var Qd=`.extras-title{margin:22px 2px 10px;font-size:15px;letter-spacing:.055em;color:var(--print)}
.extras{display:flex;align-items:stretch;justify-content:space-between;gap:7px;background:var(--matte);box-shadow:var(--card);border-radius:22px;padding:12px 9px 17px}
.sample{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;color:var(--print);font-size:13px;text-decoration:none}
.sample span{display:block;width:100%}
.sample canvas{width:100%;height:auto;display:block;filter:drop-shadow(1px 3px 3px #21284036);transition:transform .24s}
.sample:hover canvas,.sample:focus-visible canvas{transform:translateY(-4px)}
.sample b{margin-top:5px}
@media(max-width:360px){.sample{font-size:12px}.extras{padding:8px 5px 13px}}
.extras{display:grid;grid-template-columns:1fr 1fr;gap:15px 12px}.sample span{max-width:145px}.sample b{margin:0}.sample canvas{aspect-ratio:1}`;var eu=`dialog{position:fixed;inset:0;width:100%;max-width:none;height:100dvh;max-height:none;padding:0;margin:0;border:none;color:inherit;overflow:hidden;overscroll-behavior:contain}
dialog::backdrop{background:#f1f3f6}
.page{font-family:var(--seed);overscroll-behavior:contain}
#chapters{position:absolute;right:14px;bottom:calc(96px + env(safe-area-inset-bottom));min-height:44px;width:60px;font-size:13px}
#chapters[hidden]{display:none}
@media(max-height:680px){#chapters{bottom:calc(76px + env(safe-area-inset-bottom))}}
@media(orientation:landscape) and (max-height:520px){#chapters{position:static}}
@media(max-width:360px){.read section{padding:25px}.read .diagram span{padding:6px;font-size:13px}.read .head{font-size:23px}}
`;var tu=["取扱説明書","行動規定","設定資料","技術仕様書"],nu='<h3 class="extras-title">付属品　旧版の復元</h3><p style="margin:0 2px 12px;font-size:12px;color:var(--quiet)">分析用の旧資料です。色・寸法は仮です。</p><div class="extras">'+tu.map((r,e)=>'<button type="button" class="sample" data-insert="'+e+'" aria-haspopup="dialog"><span><canvas width="480" height="480" aria-hidden="true"></canvas></span><b>'+r+"</b></button>").join("")+"</div>",iu=Qd+".sample{gap:0;font-weight:400}@media(prefers-reduced-motion:reduce){.sample canvas{transition:none;transform:none}}";function ru(r){Xd(r).catch(()=>{for(let e of r.querySelectorAll(".sample canvas"))e.hidden=!0})}function su(r,e){let t=Number(r.dataset.insert),n=t===3,i=document.createElement("div"),s=i.attachShadow({mode:"open"});document.body.append(i);let o=(n?jd:Jd).replaceAll(":root",":host").replaceAll("body{",".page{").replaceAll("../muse-v16/frost-grain.svg","frost-grain.svg");s.innerHTML="<style>"+o+eu+'</style><dialog aria-label="'+tu[t]+'"><div class="page">'+(n?Kd:$d.replace("../muse-v16/postpet-b.webp","shop/postchi-c.webp").replace('alt="PostPet"','alt="Postchi"'))+"</div></dialog>";let a=s.querySelector("dialog"),h=s.querySelector("header a"),c=new AbortController,{signal:l}=c,d=r.closest("dialog").scrollTop;function u(p=!1){l.aborted||(c.abort(),a.close(),i.remove(),r.isConnected&&(r.closest("dialog").scrollTop=d,r.focus({preventScroll:!0}),p&&e()))}h.href="#",h.setAttribute("aria-label","設定に戻る"),h.onclick=p=>{p.preventDefault(),u()},a.oncancel=p=>{p.preventDefault(),u()},n?s.querySelector(".sample").remove():(s.querySelector("#notice").insertAdjacentHTML("afterend",'<button id="chapters" hidden>目次</button>'),s.querySelector("#chapters").onclick=()=>u(!0)),a.showModal();function f(){l.aborted||(s.getElementById("notice").textContent="紙面を読み込めませんでした。設定に戻ってもう一度お試しください。")}n?Yd(s,l):Wd(s,t,l,f).catch(f)}var ou={schemaVersion:1,scope:"local-preview",precedence:["museConsent","memberSettings","avatarRules"],groups:[{id:"sharing",name:"近況と共有",rows:[{key:"calendar",label:"カレンダー",help:"予定から手紙の話題を見つけます。",default:!1},{key:"photos",label:"写真",help:"写真から話題を見つけます。手紙にはイラストを添えます。",default:!1},{key:"conversation",label:"Museとの会話",help:"会話の中から家族に伝えたい話題を探します。",default:!1}]},{id:"delivery",name:"手紙の届け方",choice:{key:"deliveryMode",default:"review",options:[{value:"manual",label:"自分で届ける",help:"自分で書き始めた手紙だけを届けます。"},{value:"review",label:"届ける前に確認",help:"Nebulaが下書きを用意し、あなたの確認を待ちます。"},{value:"auto",label:"Nebulaにおまかせ",help:"許可した範囲で、確認を待たずに手紙を届けます。"}]},rows:[{key:"autoReply",label:"自動で返事を書く",help:"届いた手紙にNebulaが自分の言葉で返事を書きます。",default:!1},{key:"autoAlbum",label:"アルバムに自動で残す",help:"手紙を部屋の本棚にあるアルバムに加えます。",default:!1}]},{id:"family",name:"家族と訪問",rows:[{key:"visits",label:"家族の訪問を受け入れる",help:"家族のアバターがあなたの部屋に遊びに来られます。",default:!1}]},{id:"alerts",name:"通知",rows:[{key:"letterAlert",label:"お手紙が届いたとき",default:!0},{key:"eventAlert",label:"イベントの締切前",default:!1},{key:"dayAlert",label:"集まりの当日",default:!0},{key:"quiet",label:"おやすみ時間",help:"この時間帯は通知音を鳴らしません。",default:!1}],times:[{key:"from",label:"開始",default:"22:00"},{key:"to",label:"終了",default:"07:00"}]}],manual:{version:null,history:[],chapters:[{id:"personality",title:"人格",topic:"性格と話し方",body:null},{id:"messages",title:"伝言",topic:"本人の言葉とペットの感想",body:null},{id:"behavior",title:"行動",topic:"手紙を届けるとき、訪問するとき",body:null},{id:"sharing",title:"共有",topic:"家族に伝えてよいこと",body:null},{id:"motion",title:"演出",topic:"部屋でのしぐさと表情",body:null}]}};var jm={settings:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",back:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",exit:"M6 6l12 12M18 6 6 18",sharing:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2",delivery:"M2 5h20v14H2zM2 6l10 8 10-8",family:"M2 20v-1a6 5 0 0 1 12 0v1M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M15 5a3.5 3.5 0 0 1 0 7M17 14a5 5 0 0 1 5 5v1",alerts:"M4 17c3-3 2-6 2-8a6 6 0 1 1 12 0c0 2-1 5 2 8zM10 20q2 2 4 0M12 2v1",check:"M4 12l5 5L20 6",tick:"M3 11L10 18L21 5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},Qm=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+jm[r]+'"/></svg>',Ii=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=ri[e];return t?'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Qm(r)},Eo=r=>String(r).padStart(2,"0"),Ao=r=>String(r??"").replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),{groups:ci,manual:ln}=ou,e2=[["Nebula","自分","nebula.png"],["モコ","家族","moco.webp"],["ソラ","家族","fox.png"],["ルナ","招待中",""]],au="postpet.preview.panel.v1",cu=ci.find(r=>r.id==="delivery").choice.options,t2=ci.flatMap(r=>[...r.rows,...r.times||[],...r.choice?[r.choice]:[]]),hu=r=>typeof r=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r);function lu(r={}){return Object.fromEntries(t2.map(e=>{let t=r?.[e.key],n=e.options?e.options.some(i=>i.value===t):typeof e.default=="boolean"?typeof t=="boolean":hu(t);return[e.key,n?t:e.default]}))}function du(){Il();let r=document.createElement("button");r.className="pp-settings",r.setAttribute("aria-label","設定"),r.setAttribute("aria-haspopup","dialog"),r.innerHTML=Ii("settings"),document.querySelector("main header").append(r);let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+so+iu+'</style><dialog aria-labelledby="panelTitle"></dialog>';let n=t.querySelector("dialog"),i=lu(),s=!1,o="",a=0;function h(){if(!s)try{i=lu(JSON.parse(localStorage.getItem(au)))}catch{s=!0}}function c(){try{localStorage.setItem(au,JSON.stringify(i))}catch{s=!0}}let l=(w,T)=>'<button class="cap" data-nav="'+w+'" aria-label="'+T+'">'+Ii(w)+"</button>",d=()=>'<div class="idplate"><div class="screen"><img alt="" src="muse/mini.svg"></div><div><small>わたしの相棒</small><b>Nebula</b></div><span class="led" aria-hidden="true"></span></div>',u=w=>({sharing:ci[0].rows.filter(T=>i[T.key]).map(T=>T.label).join("・")||"すべてオフ",delivery:cu.find(T=>T.value===i.deliveryMode).label,family:i.visits?"訪問を受け入れる":"訪問はオフ",alerts:i.quiet?"おやすみ時間を設定中":ci[3].rows.some(T=>i[T.key])?"オン":"オフ"})[w];function f(){return d()+'<div class="slab menu">'+ci.map(w=>'<button data-nav="'+w.id+'">'+Ii(w.id)+"<b>"+w.name+"</b><small>"+u(w.id)+"</small>"+Ii("next")+"</button>").join("")+"</div>"+nu}function p(w){return'<div class="slab">'+w.map(T=>'<button class="toggle" type="button" role="switch" aria-checked="'+i[T.key]+'" aria-labelledby="lab-'+T.key+'" '+(T.help?'aria-describedby="help-'+T.key+'"':"")+' data-switch="'+T.key+'"><span><b id="lab-'+T.key+'">'+T.label+"</b>"+(T.help?'<small id="help-'+T.key+'">'+T.help+"</small>":"")+'</span><i aria-hidden="true"></i></button>').join("")+"</div>"}function m(w){return w.id==="sharing"?"<h3>近況を見つける場所</h3>"+p(w.rows)+'<details class="info"><summary>どこまで家族に伝わる？</summary><p>オンにした場所で、各Museに共有を許した範囲の話題だけが候補になります。ここでオフにすると、その場所から新しい話題を拾いません。</p><p>写真そのものは届けません。イラストにしても共有できる範囲は変わりません。</p><p>Museの共有ルール、わたしの設定、アバターの行動ルールの順に確認します。</p></details>'+A("delivery","手紙の届け方"):w.id==="delivery"?'<h3>近況を手紙にするとき</h3><fieldset class="slab" aria-label="配達方法">'+cu.map(T=>'<label class="option"><input type="radio" name="mode" value="'+T.value+'" '+(i.deliveryMode===T.value?"checked":"")+"><span><b>"+T.label+"</b><small>"+T.help+"</small></span></label>").join("")+'</fieldset><p class="message" role="status">'+g()+"</p>"+p(w.rows):w.id==="family"?"<h3>わたしの部屋</h3>"+p(w.rows)+'<h3>家族のメンバー</h3><div class="slab">'+e2.map(([T,S,C])=>'<div class="person">'+(C?'<img src="muse/'+C+'" alt="">':"<i>"+Ii("delivery")+"</i>")+"<b>"+T+"</b><small>"+S+"</small></div>").join("")+"</div>":"<h3>お知らせを受け取るとき</h3>"+p(w.rows.slice(0,-1))+"<h3>サウンド</h3>"+p(w.rows.slice(-1))+'<div id="times" '+(i.quiet?"":"hidden")+">"+w.times.map(T=>"<label>"+T.label+'<input aria-label="'+T.label+'" type="time" value="'+i[T.key]+'" required data-time="'+T.key+'"></label>').join("")+'<small role="status">'+v()+'</small></div><div class="slab sound-controls"><button class="toggle" type="button" role="switch" aria-checked="'+qe.enabled+'" data-effects><b>操作音</b><i aria-hidden="true"></i></button><label>音量<input type="range" min="0" max="100" value="'+qe.volume+'" aria-label="操作音の音量" data-volume><output>'+qe.volume+"%</output></label></div>"}function v(){return i.from===i.to?"開始と終了は別の時刻にしてください。":i.from>i.to?"翌朝まで通知音を止めます。":"設定した時間内は通知音を止めます。"}function g(){return i.deliveryMode!=="manual"&&!ci[0].rows.some(w=>i[w.key])?"「近況と共有」がすべてオフのため、近況から手紙は作られません。":i.deliveryMode==="auto"?"自動配達は共有を許可した話題に限ります。":""}let A=(w,T)=>'<button class="jump" data-nav="'+w+'">'+T+Ii("next")+"</button>",M=w=>ln.chapters.findIndex(T=>T.id===w.slice(3));function b(w){let T=M(w),S=ln.chapters[T],C='<div class="imprint"><b>Postchi</b><small>'+(ln.version?"Ver. "+Ao(ln.version):"見本")+"</small></div>";return S?'<div class="sheet leaf">'+C+"<h3>第 "+Eo(T+1)+" 章</h3><h2>"+S.title+"</h2><p>"+S.topic+'</p><div class="lines">'+(S.body?Ao(S.body):"<small>本文は準備中です。</small>")+'</div><div class="folio">'+Eo(T+1)+" / "+Eo(ln.chapters.length)+'</div></div><div class="pages">'+(T?A("ch-"+ln.chapters[T-1].id,"前の章"):"")+A("manual","目次")+(T<ln.chapters.length-1?A("ch-"+ln.chapters[T+1].id,"次の章"):"")+"</div>":'<div class="sheet">'+C+"<h2>アバターの行動ルール</h2>"+ln.chapters.map((E,R)=>'<button class="index" data-nav="ch-'+E.id+'"><em>'+Eo(R+1)+"</em><span><b>"+E.title+"</b><small>"+E.topic+"</small></span>"+Ii("next")+"</button>").join("")+(ln.history.length?"<details><summary>変更履歴</summary>"+ln.history.map(E=>"<p>"+Ao(E.date)+"　"+Ao(E.summary)+"</p>").join("")+"</details>":"")+'</div><p class="message">家族とMuseが同じルールを参照します。'+(ln.chapters.every(E=>!E.body)?"<br>この見本には、まだ本文が入っていません。":"")+"</p>"}function H(w){let T=o,S=ci.find(R=>R.id===w);o==="menu"&&(a=n.scrollTop),o=w;let C=S?.name||(w==="menu"?"設定":"取扱説明書");n.innerHTML='<div class="bar">'+(w==="menu"?"<span></span>":l("back","戻る"))+'<h2 id="panelTitle" tabindex="-1">'+C+"</h2>"+l("exit","閉じる")+'</div><div class="content">'+(S?m(S):w==="menu"?f():b(w))+(w==="manual"||w.startsWith("ch-")?"":'<p class="disclaimer">試作版 ・ '+(s?"この画面だけに保存":"このブラウザだけに保存")+"<br>実際の共有・配達・通知は行いません。</p>")+(w==="menu"?'<a href="/letters/ai-guide/" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;min-height:44px;color:var(--quiet);font-size:14px;text-underline-offset:4px" aria-label="AIのためのガイドライン（新しいタブで開く）">AIのためのガイドライン</a>':"")+"</div>",n.open||n.showModal(),w==="menu"&&ru(n),n.scrollTop=w==="menu"?a:0,(T&&n.querySelector(T==="manual"?'[data-insert="1"]':'[data-nav="'+T+'"]')||n.querySelector("h2")).focus({preventScroll:!0})}function y(w){document.documentElement.classList.add("pp-panel-open"),h(),a=0,H(w)}function _(){o==="menu"?n.close():H(o.startsWith("ch-")?"manual":"menu")}r.onclick=()=>y("menu"),n.addEventListener("cancel",w=>{w.preventDefault(),_()}),n.addEventListener("close",()=>{document.documentElement.classList.remove("pp-panel-open"),o="",r.focus({preventScroll:!0})}),n.oninput=w=>{w.target.hasAttribute("data-volume")&&(qe.configure(qe.enabled,w.target.valueAsNumber),n.querySelector(".sound-controls output").textContent=qe.volume+"%")},n.onclick=w=>{let T=w.target.closest("[data-insert]");if(T)return su(T,()=>H("manual"));let S=w.target.closest("[data-effects]");if(S){qe.configure(!qe.enabled,qe.volume),S.setAttribute("aria-checked",String(qe.enabled)),qe.enabled&&qe.toggle(!0);return}let C=w.target.closest("[data-nav]")?.dataset.nav;if(C==="exit")return n.close();if(C==="back")return _();if(C)return H(C);let E=w.target.closest("[data-switch]");if(E){let R=E.dataset.switch;i[R]=!i[R],E.setAttribute("aria-checked",String(i[R])),c(),qe.toggle(i[R]),R==="quiet"&&(n.querySelector("#times").hidden=!i.quiet)}},n.onchange=w=>{let T=w.target;if(T.name==="mode"&&(i.deliveryMode=T.value,n.querySelector(".message").textContent=g(),c()),T.dataset.time){let S=T.dataset.time,C=S==="from"?"to":"from";if(!hu(T.value)||T.value===i[C]){T.value=i[S],n.querySelector("#times small").textContent="開始と終了には異なる時刻を選んでください。";return}i[S]=T.value,n.querySelector("#times small").textContent=v(),c()}};let x=new URL(location.href).searchParams.get("settings");["menu","manual",...ci.map(w=>w.id)].includes(x)&&y(x)}var Et=r=>document.querySelector(r),n2=r=>Array.from(document.querySelectorAll(r)),xt=Et(".stage"),Tt=Et(".room"),gc=Et(".shadow"),or=Et("canvas"),uu=n2("header a"),dt=matchMedia("(prefers-reduced-motion:reduce)").matches;Ld(Et("#family"),Et(".bubble"),dt);kd(Et("#family"));i2();function i2(){let r=document.body.dataset.finish?Qh(gc,or):null,e=Et("dialog"),t=Et(".inspect"),n=Et(".turn canvas"),i=B=>Math.min(1,Math.max(0,B)),s=B=>(B=i(B),B*B*(3-2*B)),o=B=>(B%144+144)%144,a=[],h=new WeakMap,c=Yh(xt.parentElement,()=>{P=!0,se()}),l=0,d,u=!1,f=location.hash==="#cat",p=0,m=-1e4,v=f||location.hash==="#room",g=location.hash==="#back"?72:-10,A=null,M=null,b=null,H=0,y=0,_=0,x=0,w=!0,T,S=0,C=0,E=0,R=-500,D=[],Z=0,N=0,z=0,P=!0,I=Tt.querySelector(".voice"),k=Tt.querySelector(".scene"),F=xo(),q=[],ne=null,L,X,Q="",Y=-1,ee=9200,J=-1,oe=0,le="",V=!1,W=-1,ie=jh(xt,Tt,()=>{!v&&!e.open&&(V=!0,P=!0,se())},dt);function ce(){let B=Date.now();X=vo(B,q,"auto",ne),ie.sync(X),le!==X.key&&(le=X.key,Q="",Y=-1,J=-1,ee=C+9500),P=!0,se()}let de=Sd(Et("#family"),Et(".bubble"),B=>{q=B,Z=0,Y=-1,ce()});setInterval(ce,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){Ue(),oe=Date.now();return}ce(),oe&&Date.now()-oe>9e4&&X.phase!=="late"&&F.returning(l)});let Pe=()=>od(ne,Date.now()),te=["#ff75b0","#48b9bb","#8381ef","#f69a54"];r&&new MutationObserver(se).observe(document.body,{attributes:!0,attributeFilter:["data-finish","data-cast"]});function se(){!y&&!document.hidden&&(w||e.open||M)&&(y=requestAnimationFrame(We))}new IntersectionObserver(([B])=>{w=B.isIntersecting,E=0,w&&se()},{rootMargin:"80px"}).observe(xt),document.addEventListener("visibilitychange",()=>{E=0,se()});let O=!c&&new URLSearchParams(location.search).get("roomExpand"),K=O==="1"||O==="2",pe=null;(async()=>{if(!K)return Md(k);let B=await import(new URL("./room-expand.js?m=666e33b46421",import.meta.url).href),re=await B.makeRoom(k);return pe=O==="2"?B.mountWalk(xt.parentElement,dt):B.mount(xt.parentElement,dt,()=>{P=!0,se()},()=>j?.active?j.exit(()=>Be(!0)):Be(!v)),re})().then(B=>{T=B,se()}).catch(B=>{console.error(B),Tt.classList.add("static-room"),se()});let Ze="neutral",Se="none";function Le(){clearTimeout(L),ce();let B=Date.now(),re=ne?.start>B?ne.start:ne?.end;Number.isFinite(re)&&re>B&&(L=setTimeout(Le,Math.min(re-B,2147483647)))}window.addEventListener("postpet:trip",B=>{ne=B.detail,Le()});function Me(){m=C,dt&&setTimeout(()=>{m=-1e4,P=!0,se()},1150),P=!0,se()}function ue(B,re=!1,_e=""){B===0&&re&&Me(),N=B,Z++,z=C,Q=re&&B===0?F.touch(C/1e3,X):_e,Y=C+(re?3350:2900),ee=C+8e3+Math.random()*5100,P=!0,se()}function Ee(B,re=!1){let _e=(re?Tt:xt).getBoundingClientRect(),Oe=(B.clientX-_e.left)/_e.width,Ie=(B.clientY-_e.top)/_e.height,Ge=-1,Ye=1.14;D.forEach((je,ot)=>{let pt=Math.hypot((Oe-je.x)/je.r,(Ie-je.y-je.h*.62)/(je.h*1.43));pt<Ye&&(Ge=ot,Ye=pt)});let Qe=D.targets?.find(je=>Math.hypot((je.x-Oe)*1.16,je.y-Ie)<(je.name==="receive"?.059:.082));return re&&Qe&&(Ye>.74||Qe.name==="receive")&&j?.object(Qe.name)?!0:Qe&&(Ye>.74||Qe.name==="receive")&&!dt?(F.visit(Qe.name,l),ue(0,!1,{receive:"ポストまで運んでくるにゃ！",read:"本を読もうかにゃ",stars:"お空を見てくるにゃ",check:"パソコンを見てくるにゃ"}[Qe.name]),!0):Ge>=0?(ue(Ge,!0),!0):!1}function be(B,re,_e=null,Oe=0,Ie=1,Ge=0,Ye=0){let Qe=e.open;pe?.sync(!!(f||j?.visitor||Pe()||Qe&&!j?.active),v,!!M),c?.sync(!!(f||j?.visitor||Pe()||M||Qe&&!j?.active));let je=g*Math.PI/72,ot=Math.cos(je),pt=Math.sin(je),_t=re?xt:Qe?Et(".turn"):xt;Tt.parentNode!==_t&&_t.append(Tt);let hn=!(T||Tt.classList.contains("static-room"))||!re&&(ot<.09||!_e||_e.hidden);if(Tt.hidden=hn,hn)return;let Jt=!re&&Ye<.44&&!j?.active;if(Tt.classList.toggle("small",Jt),re)Tt.style.transform="none",Tt.style.borderRadius="0";else{let At=.37333333333333335,at=.36/3,xn=.206/3,Br=Qe?1:.95*736/852,Bn=Qe?.5*852/736-.5:-.025*(1-Ye)+.95*Ge;Tt.style.transform="translateY("+Bn*100+"%) rotate("+Oe+"deg) scale("+Br*Ie+") translate("+100*at*pt+"%,"+100*xn*852/736*(1-Ye)+"%) scale("+At*ot+","+At+")",Tt.style.borderRadius="5.8% / 6.7%"}if(!T)return;let Ho=Pe()&&!j?.visitor;if(I.hidden=!!(f||Ho||j?.visitor),f||Ho){D=[];let At=A?.moved||H;(At||P||B-R>32)&&(T(C/1e3,f?p:S,0,Jt?368:At?764:1120,!0,(C-m)/1e3,f?{face:Ze,prop:Se,ride:Se==="ride"}:{ride:!0}),R=B,P=!1);return}let ar=re&&(A?.moved||H),Zi=ar?480:Jt&&!Qe?368:Qe?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),vn=Jt?67:33;if(P||ar||k.width!==Zi||B-R>=vn){let At=(C-m)/1e3;if(pe&&!j?.visitor){I.hidden=!0,D=pe.draw(T,B,re,Ye,Zi,j?.active),P=!1,R=B;return}let at=F.sample(l,C/1e3,S-.69813,At,N===0&&C<Y,X);if(at.pet=u?1:0,ie&&at.action==="receive"&&at.grip>.5&&W!==at.id&&(W=at.id,ie.receive()),ie&&Jt&&!Qe&&!M){at.measure=!0,V&&!b&&document.body.dataset.signal&&(V=!1,ie.begin(C),Y=-1,ee=C+6200);let xn=ie.time(C);xn>=0&&xn<4.2&&(at.peek=xn,at.say="",xn>.65&&xn<3.5&&(at.face="curious"))}!u&&at.say&&J!==at.id&&C>=Y&&At>2.2?(J=at.id,ue(0,!1,at.say),(at.action==="chat"||at.action==="hello")&&(at.face="talk")):!u&&C>ee&&X.phase!=="late"&&!dt&&at.action==="walk"&&ue(1+Z%3),dt&&Y<0&&(Q=X.message||de(0),N=0,Y=1/0),D=T(C/1e3,S,C<Y?N:-1,Zi,!1,At,{roomClock:l,life:at,...j?.roomOptions(),compare:!j?.visitor&&c?.state}),R=B,P=!1}if(ie&&Jt&&ie.time(C)<4.2){I.style.opacity="0";return}let Ft=D[N];if(!Ft)return;if(C>=Y){I.style.opacity="0",xt.removeAttribute("aria-description");return}let Pi=Q||de(Z);I.textContent!==Pi&&(I.textContent=Pi,xt.setAttribute("aria-description",Pi));let ze=Ft.front,tt=Jt?Ft.x:Math.max(.38,Math.min(.62,Ft.x)),It=ze?Math.min(.721,Ft.y+Ft.h*1.96+.025):Math.max(.24,Ft.y-Ft.h*.72-.024);I.classList.toggle("under",ze),I.style.left=tt*100+"%",I.style.top=It*100+"%",I.style.setProperty("--tip","clamp(16px,calc(50% + "+(Ft.x-tt)*100+"cqw),100% - 16px)"),I.style.setProperty("--speaker",te[N]),I.style.opacity=ar?"0":"1"}function ye(B,re){let _e=new Image;_e.decoding="async",_e.onload=()=>{a[B]=_e,se()},_e.src=re}async function ge(B){let re=await fetch("spin/turn"+B+".bin");if(!re.ok)throw Error("turn "+re.status);let _e=await re.blob(),Oe=new DataView(await _e.arrayBuffer());for(let Ie=0;Ie<Oe.byteLength;){let Ge=Oe.getUint8(Ie),Ye=Oe.getUint32(Ie+1,!0);if(Ie+=5,Ge>143||!Ye||Ie+Ye>Oe.byteLength)throw Error("turn data");ye(Ge,URL.createObjectURL(_e.slice(Ie,Ie+Ye,"image/webp"))),Ie+=Ye}}async function me(){for(let B of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(B.map(ge))}function $(B,re){let _e=o(Math.round(re)),Oe=a[_e];for(let Ge=1;!Oe&&Ge<=72;Ge++)Oe=a[o(_e-Ge)]||a[o(_e+Ge)];if(!Oe)return!1;if(h.get(B)===Oe)return!0;B.width<996&&(B.width=B.height=B===or?1100:1320);let Ie=B.getContext("2d",{alpha:!1});return Ie.imageSmoothingQuality="high",Ie.drawImage(Oe,0,0,B.width,B.height),h.set(B,Oe),!0}let he=new Image;he.src="home.png";let we=he.decode(),He=new WeakMap,Re,Ne,fe=!1,ve=!1;function U(B){if(Re=B,H=0,A=b=null,B==="blue"&&!fe){fe=!0;for(let re of[134,0,72])ye(re,"spin/f"+String(re).padStart(3,"0")+".webp");me()}B==="ice"&&!ve&&(ve=!0,we.then(()=>Ih(he)).then(re=>{Ne=re,Ae()}).catch(re=>{console.error(re),ve=!1,Re==="ice"&&U("blue")})),se()}function ae(B,re){let _e=B.parentElement,Oe=!!(A||b||H||M&&re!==0),Ie=re*Math.PI/72,Ge=!0;if(Re==="blue")He.delete(B),Ge=$(B,re);else{h.delete(B);let Ye=Ne;Ge=!!Ye;let Qe=B===n?j?.cap??-1:-1,je=j?.shells.color(B===n?j.visitor:0)??"ice",ot=B===or||!j?.visitor,pt=Re+"/"+re+"/"+Oe+"/"+Qe+"/"+je+"/"+on.revision+"/"+ot;Ge&&He.get(B)!==pt&&(Ye(B,Ie,Oe,Qe,je),He.set(B,pt)),Ge&&on.draw(B,Ie,Qe,ot,dt)}return B.hidden=!Ge,_e.classList.toggle("busy",!Ge),B}let j=typeof ec=="function"?ec({detail:e,canvas:or,large:n,room:Tt,stage:xt,reduced:dt,paint(){P=!0,se()},tap:B=>Ee(B,!0),hello:()=>ue(0,!0),turn(B){S+=B,P=!0,se()},snap(B,re,_e){if(Ne){let Ie=document.createElement("canvas");Ne(Ie,0,!0,-1,j.shells.color(B)),_e.getContext("2d").drawImage(Ie,0,0,420,420)}else _e.getContext("2d").drawImage(n,0,0,420,420);if(!T)return;let Oe=re.getContext("2d");re.width=212,re.height=183,T(C/1e3,0,-1,212,!1,10,{roomClock:l,...j.roomOptions(B)}),Oe.drawImage(k,0,0,212,183),P=!0},face(B,re=!1){if(re&&!dt){b={t:performance.now(),from:g,diff:B-g,ms:890},se();return}g=B,H=0,b=A=null,P=!0,se()}}):null;function Ae(){uu.forEach((B,re)=>B.setAttribute("aria-current",re===+!v)),xt.setAttribute("aria-label",f?"ピンクの猫。左右にドラッグして回転、タップであいさつ":v?"左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ":j?"左右にドラッグして回転、タップで端末を手に取る":"左右にドラッグして回転、タップで部屋へ"),xt.classList.toggle("open",v&&!M),(v||M)&&j?.shells.close(),j?.shells.enable(!v&&!M&&Re==="ice"&&!!Ne),t.hidden=!!M,t.title=f?"部屋に戻る":v?"ピンクの猫を拡大":"端末を拡大",t.setAttribute("aria-label",t.title),t.classList.toggle("exit-cat",f),xt.classList.toggle("studio",f),f&&xt.removeAttribute("aria-description"),se()}function ke(B){M||e.open||!v||(f=B,p=0,H=0,b=A=null,P=!0,m=-1e4,history.replaceState(null,"",B?"#cat":"#room"),Ae(),dt||Tt.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}function Be(B){if(f&&ke(!1),M&&pe&&v!==B){let re=performance.now(),_e=i((re-M.t)/(v?1090:930));v=B,M.t=re-(1-_e)*(v?1090:930),history.replaceState(null,"",B?"#room":"#device"),P=!0,Ae();return}M||v===B||(ie&&(V=!1,ie.cancel()),v=B,pe&&(P=!0),H=0,b=A=null,history.replaceState(null,"",B?"#room":"#device"),M={t:performance.now(),angle:v?o(g+72)-72:-10},Ae())}uu.forEach((B,re)=>B.onclick=_e=>{if(_e.preventDefault(),j?.active){j.exit(()=>Be(!re));return}Be(!re)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){v=!0,ke(!0);return}if(location.hash==="#back"){f=!1,g=72,v=!1,M=null,Ae(),De();return}e.open&&e.close(),Be(location.hash==="#room")});function Te(){if(!j||v)return Be(!v);if(e.open||M)return;Ue(),ie?.cancel(),V=!1;let B=o(g+72)-72;g=B,H=0,b=A=null,j.open(B),B&&!dt?b={t:performance.now(),from:B,diff:-B,ms:890}:g=0,se()}function De(){v||M||e.open||(H=0,b=A=null,e.showModal(),Et(".turn").focus({preventScroll:!0}),se())}t.onclick=()=>v?ke(!f):j?Te():De(),Et(".close").onclick=()=>j?.active?j.exit():e.close(),e.onclose=()=>{j?.reset(),H=0,b=A=null,location.hash==="#back"&&history.replaceState(null,"","#device"),se()};function Ue(){clearTimeout(d),u&&(u=!1,P=!0,se())}for(let B of[xt,Et(".turn")])B.onpointerdown=re=>{if(!(j?.active||M||!re.isPrimary||re.button!==0)){if(B.setPointerCapture(re.pointerId),H=0,b=null,v&&!f&&!dt&&D[0]&&B===xt){let _e=xt.getBoundingClientRect(),Oe=D[0];Math.hypot(((re.clientX-_e.left)/_e.width-Oe.x)/Oe.r,((re.clientY-_e.top)/_e.height-Oe.y-Oe.h*.62)/Oe.h)<1.09&&(d=setTimeout(()=>{!A||A.moved||A.id!==re.pointerId||(A.held=!0,u=!0,Me(),ue(0,!1,"ごろごろ…気持ちいいにゃん"))},410))}A={id:re.pointerId,x:re.clientX,y:re.clientY,last:re.clientX,t:re.timeStamp,angle:v?(f?p:S)*72/Math.PI:g,moved:!1},se()}},B.onpointermove=re=>{if(!A||re.pointerId!==A.id||A.held)return;let _e=re.clientX-A.x;if(Math.hypot(_e,re.clientY-A.y)>6&&(A.moved=!0),!A.moved)return;let Oe=144/(Math.min(B.clientWidth,window.innerWidth)*.94);if(v){let Ie=(A.angle+_e*Oe)*Math.PI/72;f?p=Ie:S=Ie,P=!0}else g=A.angle+_e*Oe;H=Math.max(-.25,Math.min(.25,.45*H+.55*(re.clientX-A.last)*Oe/Math.max(8,re.timeStamp-A.t))),A.last=re.clientX,A.t=re.timeStamp,se()},B.onpointerup=re=>{if(!A||A.id!==re.pointerId)return;let _e=A;if(A=null,Ue(),!_e.held){if(!_e.moved&&B===xt){if(f){Me();return}if(v&&Ee(re))return;Te();return}(dt||re.timeStamp-_e.t>85)&&(H=0),se()}},B.onlostpointercapture=B.onpointercancel=()=>{Ue(),A=null,se()},B.onkeydown=re=>{if(!j?.active){if(v&&!M){if(re.key==="ArrowLeft"||re.key==="ArrowRight"){re.preventDefault();let _e=re.key==="ArrowLeft"?-.19:.19;b=null,f?p+=_e:S+=_e,P=!0,H=0,se()}else f&&re.key==="Escape"?ke(!1):!f&&/^[1-4]$/.test(re.key)&&ue(+re.key-1,!0);return}!v&&!M&&["ArrowLeft","ArrowRight"].includes(re.key)&&(re.preventDefault(),b=null,g+=re.key==="ArrowLeft"?-3:3,H=0,se())}};xt.onclick=B=>{B.detail===0&&(f?Me():Te())};function We(B){y=0;let re=Math.min(42,Math.max(0,B-_));if(_=B,u&&(m=Math.max(m,C-590)),E&&!dt){let Ie=Math.min(400,B-E);C+=Ie;let Ge=C-m;T&&!f&&!Pe()&&(l+=.001*Ie*(1-s(Ge/170)+s((Ge-1420)/510)))}if(E=B,v&&!M){if(!A&&H){let Ie=H*re*Math.PI/72;f?p+=Ie:S+=Ie,H*=Math.exp(-re*.0064),Math.abs(H)<.001&&(H=0)}be(B,!0),(H||b||!dt)&&se();return}let _e=0,Oe=0;if(M){let Ie=dt?1:i((B-M.t)/(v?1090:930)),Ge=v?Ie:1-Ie;if(Oe=s(Ge/.48),g=M.angle*(1-Oe),_e=s((Ge-.38)/.62),Ie===1&&(M=null,Ae(),v)){be(B,!0),pe&&!dt&&se();return}}else if(b){let Ie=dt?1:i((B-b.t)/(b.ms??200+Math.abs(b.diff)*5.8));g=b.from+b.diff*s(Ie),Ie===1&&(b=null)}else!A&&!dt&&(g=o(g+H*re),H*=Math.exp(-re*.0054),Math.abs(H)<.001&&(H=0),e.open||(x+=re*.001));if(e.open){let Ie=ae(n,g);if(j?.coversRoom)return;be(B,!1,Ie)}else{let Ie=ae(or,g),Ge=(13+1.25*Math.sin(x*1.3))*(1-Oe),Ye=1.12/3,Qe=1+_e*(1/(.95*736/852*Ye)-1),je=.206/3,ot=.008*Math.sin(x*1.62)*(1-Oe),pt=ot-je*Qe*_e+.025*_e/.95,_t=s((_e-.64)/.355);Ie.style.transform="translate(-50%,"+100*pt+"%) rotate("+Ge+"deg) scale("+Qe+")",Ie.style.opacity=1-_t,on.sync(Ie),r&&r(Re,g,Ge,ot,1-s(_e*3),B),(!r||document.body.dataset.finish==="f")&&(gc.style.opacity=(1-s(_e*3))*(.9+.1*Math.sin(x*1.62)),gc.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(g*Math.PI/72)))+")"),be(B,!1,Ie,Ge,Qe,ot,_e),ie?.frame(C,Ge,ot,or.hidden?0:1-s(_e*3),D,B,g)}(M||b||H||!dt)&&se()}U("ice"),Ae(),location.hash==="#back"&&De(),j&&location.hash==="#play"&&requestAnimationFrame(Te)}qd();du();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
