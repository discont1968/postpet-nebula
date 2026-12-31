var gd=Object.defineProperty;var on=(r,e)=>()=>(r&&(e=r(r=0)),e);var vd=(r,e)=>{for(var t in e)gd(r,t,{get:e[t],enumerable:!0})};function _r(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function Ye(r,e,t){return Math.max(e,Math.min(t,r))}function Zd(r,e){return(r%e+e)%e}function Mo(r,e,t){return(1-t)*r+t*e}function rr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Lt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function Vc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ia(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ra(r){r in bc||(bc[r]=!0,console.warn(r))}function Pd(){let r={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ss&&(i.r=En(i.r),i.g=En(i.g),i.b=En(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ss&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pa?Ko:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Qo]:{primaries:e,whitePoint:n,transfer:Ko,toXYZ:_c,fromXYZ:wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:ss,toXYZ:_c,fromXYZ:wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),r}function En(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ni(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function _o(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function So(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ii.fromArray(r,s);let a=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),h=e.dot(ii),c=t.dot(ii),l=n.dot(ii);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}function No(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Wd(r,e,t,n,i,s,o,a){let h;if(e.side===Dc?h=n.intersectTriangle(o,s,i,!0,a):h=n.intersectTriangle(i,s,o,e.side===os,a),h===null)return null;es.copy(a),es.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(es);return c<t.near||c>t.far?null:{distance:c,point:es.clone(),object:r}}function ts(r,e,t,n,i,s,o,a,h,c){r.getVertexPosition(a,Jr),r.getVertexPosition(h,jr),r.getVertexPosition(c,Qr);let l=Wd(r,e,t,n,Jr,jr,Qr,Lc);if(l){let f=new U;Bn.getBarycoord(Lc,Jr,jr,Qr,f),i&&(l.uv=Bn.getInterpolatedAttribute(i,a,h,c,f,new $e)),s&&(l.uv1=Bn.getInterpolatedAttribute(s,a,h,c,f,new $e)),o&&(l.normal=Bn.getInterpolatedAttribute(o,a,h,c,f,new U),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:h,c,normal:new U,materialIndex:0};Bn.getNormal(Jr,jr,Qr,d.normal),l.face=d,l.barycoord=f}return l}function qc(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rt(r){let e={};for(let t=0;t<r.length;t++){let n=qc(r[t]);for(let i in n)e[i]=n[i]}return e}function ma(){let r=0,e=0,t=0,n=0;function i(s,o,a,h){r=s,e=a,t=-3*s+3*o-2*a-h,n=2*s-2*o+a+h}return{initCatmullRom:function(s,o,a,h,c){i(o,a,c*(a-s),c*(h-o))},initNonuniformCatmullRom:function(s,o,a,h,c,l,f){let d=(o-s)/c-(a-s)/(c+l)+(a-o)/l,u=(a-o)/l-(h-o)/(l+f)+(h-a)/f;d*=l,u*=l,i(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}function kc(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,h=r*a;return(2*t-2*n+s+o)*h+(-3*t+3*n-2*s-o)*a+s*r+t}function Xd(r,e){let t=1-r;return t*t*e}function Yd(r,e){return 2*(1-r)*r*e}function $d(r,e){return r*r*e}function dr(r,e,t,n){return Xd(r,e)+Yd(r,t)+$d(r,n)}function Jd(r,e){let t=1-r;return t*t*t*e}function jd(r,e){let t=1-r;return 3*t*t*r*e}function Qd(r,e){return 3*(1-r)*r*r*e}function Kd(r,e){return r*r*r*e}function ur(r,e,t,n,i){return Jd(r,e)+jd(r,t)+Qd(r,n)+Kd(r,i)}function is(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function tu(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var os,Dc,Vo,Go,qo,Wo,oa,aa,ca,fr,la,ha,da,ua,Nc,fa,Xo,lr,Yo,Uc,Fc,Bc,Oc,zc,pr,as,rs,$o,Jo,jo,pa,jt,Qo,Ko,ss,si,ea,ta,hr,na,oi,Et,i0,Id,$e,Tn,U,yo,yc,ze,bo,bc,_c,wc,Jt,Ai,cs,Ld,ls,kd,wo,Ui,Fi,un,yn,an,Br,Hi,Ci,Ri,kn,Dn,ni,sr,Or,zr,ii,Dd,or,Eo,mr,bn,To,Vr,Nn,Ao,Gr,Ho,hs,At,Ii,cn,Nd,Ud,Un,qr,Ut,Sc,Ec,Bi,ds,Fd,Tc,Zi,_n,Wr,ar,Bd,Od,Ac,Hc,Cc,Rc,zd,Pi,Co,Qt,ln,wn,Ro,Sn,Li,ki,Ic,Io,Zo,Po,Lo,ko,Do,Bn,Gc,Fn,Xr,ft,Tt,Vd,us,fs,ut,Yr,Gd,Bt,ps,ms,Ke,qd,$t,Uo,Di,Ft,cr,vt,lt,Zc,ri,$r,Pc,Jr,jr,Qr,Fo,Kr,Lc,es,Oi,ai,bt,gr,zi,kt,vr,gs,ns,Bo,Oo,zo,An,vs,xs,Ms,ys,bs,xr,_s,eu,Mr,hn,yr,fn,ci,ws,Ss,Es,Ot,On,Ts,As,Hs,br,zn,Cs,Rs,Wc,Is,ga,nu,va,iu,ru,su,ou,au,cu,lu,sa,rt,r0,xa=on(()=>{os=0,Dc=1,Vo=1,Go=100,qo=204,Wo=205,oa=0,aa=1,ca=2,fr=3,la=4,ha=5,da=6,ua=7,Nc=0,fa=300,Xo=1e3,lr=1001,Yo=1002,Uc=1006,Fc=1008,Bc=1009,Oc=1015,zc=1023,pr=2300,as=2301,rs=2302,$o=2400,Jo=2401,jo=2402,pa="",jt="srgb",Qo="srgb-linear",Ko="linear",ss="srgb",si=7680,ea=519,ta=35044,hr=2e3,na=2001,oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i0=Math.PI/180,Id=180/Math.PI;$e=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let h=n[i+0],c=n[i+1],l=n[i+2],f=n[i+3],d=s[o+0],u=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=m;return}if(f!==m||h!==d||c!==u||l!==p){let x=1-a,g=h*d+c*u+l*p+f*m,E=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let C=Math.sqrt(v),M=Math.atan2(C,g*E);x=Math.sin(x*M)/C,a=Math.sin(a*M)/C}let _=a*E;if(h=h*x+d*_,c=c*x+u*_,l=l*x+p*_,f=f*x+m*_,x===1-a){let C=1/Math.sqrt(h*h+c*c+l*l+f*f);h*=C,c*=C,l*=C,f*=C}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],h=n[i+1],c=n[i+2],l=n[i+3],f=s[o],d=s[o+1],u=s[o+2],p=s[o+3];return e[t]=a*p+l*f+h*u-c*d,e[t+1]=h*p+l*d+c*f-a*u,e[t+2]=c*p+l*u+a*d-h*f,e[t+3]=l*p-a*f-h*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(i/2),f=a(s/2),d=h(n/2),u=h(i/2),p=h(s/2);switch(o){case"XYZ":this._x=d*l*f+c*u*p,this._y=c*u*f-d*l*p,this._z=c*l*p+d*u*f,this._w=c*l*f-d*u*p;break;case"YXZ":this._x=d*l*f+c*u*p,this._y=c*u*f-d*l*p,this._z=c*l*p-d*u*f,this._w=c*l*f+d*u*p;break;case"ZXY":this._x=d*l*f-c*u*p,this._y=c*u*f+d*l*p,this._z=c*l*p+d*u*f,this._w=c*l*f-d*u*p;break;case"ZYX":this._x=d*l*f-c*u*p,this._y=c*u*f+d*l*p,this._z=c*l*p-d*u*f,this._w=c*l*f+d*u*p;break;case"YZX":this._x=d*l*f+c*u*p,this._y=c*u*f+d*l*p,this._z=c*l*p-d*u*f,this._w=c*l*f-d*u*p;break;case"XZY":this._x=d*l*f-c*u*p,this._y=c*u*f-d*l*p,this._z=c*l*p+d*u*f,this._w=c*l*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],h=t[9],c=t[2],l=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-h)*u,this._y=(s-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(l-h)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(s+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(h+l)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(s+c)/u,this._y=(h+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+i*c-s*h,this._y=i*l+o*h+s*a-n*c,this._z=s*l+o*c+n*h-i*a,this._w=o*l-n*a-i*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,a),f=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*i-a*n),l=2*(a*t-s*i),f=2*(s*n-o*t);return this.x=t+h*c+o*f-a*l,this.y=n+h*l+a*c-s*f,this.z=i+h*f+s*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=i*h-s*a,this.y=s*o-n*h,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new U,yc=new Tn,ze=class r{constructor(e,t,n,i,s,o,a,h,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c)}set(e,t,n,i,s,o,a,h,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],f=n[7],d=n[2],u=n[5],p=n[8],m=i[0],x=i[3],g=i[6],E=i[1],v=i[4],_=i[7],C=i[2],M=i[5],T=i[8];return s[0]=o*m+a*E+h*C,s[3]=o*x+a*v+h*M,s[6]=o*g+a*_+h*T,s[1]=c*m+l*E+f*C,s[4]=c*x+l*v+f*M,s[7]=c*g+l*_+f*T,s[2]=d*m+u*E+p*C,s[5]=d*x+u*v+p*M,s[8]=d*g+u*_+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*s*l+n*a*h+i*s*c-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],f=l*o-a*c,d=a*h-l*s,u=c*s-o*h,p=t*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=f*m,e[1]=(i*c-l*n)*m,e[2]=(a*n-i*o)*m,e[3]=d*m,e[4]=(l*t-i*h)*m,e[5]=(i*s-a*t)*m,e[6]=u*m,e[7]=(n*h-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-i*c,i*h,-i*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(bo.makeScale(e,t)),this}rotate(e){return this.premultiply(bo.makeRotation(-e)),this}translate(e,t){return this.premultiply(bo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bo=new ze;bc={};_c=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt=Pd();cs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ai===void 0&&(Ai=ia("canvas")),Ai.width=e.width,Ai.height=e.height;let i=Ai.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ai}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=En(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(En(t[n]/255)*255):t[n]=En(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ld=0,ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(_o(i[o].image)):s.push(_o(i[o]))}else s=_o(i);n.url=s}return t||(e.images[this.uuid]=n),n}};kd=0,wo=new U,Ui=class r extends oi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=lr,i=lr,s=Uc,o=Fc,a=zc,h=Bc,c=r.DEFAULT_ANISOTROPY,l=pa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=_r(),this.name="",this.source=new ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ui.DEFAULT_IMAGE=null;Ui.DEFAULT_MAPPING=fa;Ui.DEFAULT_ANISOTROPY=1;Fi=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,h=e.elements,c=h[0],l=h[4],f=h[8],d=h[1],u=h[5],p=h[9],m=h[2],x=h[6],g=h[10];if(Math.abs(l-d)<.01&&Math.abs(f-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+d)<.1&&Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(u+1)/2,C=(g+1)/2,M=(l+d)/4,T=(f+m)/4,y=(p+x)/4;return v>_&&v>C?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=M/n,s=T/n):_>C?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=M/i,s=y/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=T/s,i=y/s),this.set(n,i,s,t),this}let E=Math.sqrt((x-p)*(x-p)+(f-m)*(f-m)+(d-l)*(d-l));return Math.abs(E)<.001&&(E=1),this.x=(x-p)/E,this.y=(f-m)/E,this.z=(d-l)/E,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},un=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),Or.subVectors(this.max,sr),Hi.subVectors(e.a,sr),Ci.subVectors(e.b,sr),Ri.subVectors(e.c,sr),kn.subVectors(Ci,Hi),Dn.subVectors(Ri,Ci),ni.subVectors(Hi,Ri);let t=[0,-kn.z,kn.y,0,-Dn.z,Dn.y,0,-ni.z,ni.y,kn.z,0,-kn.x,Dn.z,0,-Dn.x,ni.z,0,-ni.x,-kn.y,kn.x,0,-Dn.y,Dn.x,0,-ni.y,ni.x,0];return!So(t,Hi,Ci,Ri,Or)||(t=[1,0,0,0,1,0,0,0,1],!So(t,Hi,Ci,Ri,Or))?!1:(zr.crossVectors(kn,Dn),t=[zr.x,zr.y,zr.z],So(t,Hi,Ci,Ri,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yn=[new U,new U,new U,new U,new U,new U,new U,new U],an=new U,Br=new un,Hi=new U,Ci=new U,Ri=new U,kn=new U,Dn=new U,ni=new U,sr=new U,Or=new U,zr=new U,ii=new U;Dd=new un,or=new U,Eo=new U,mr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Eo)),this.expandByPoint(or.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bn=new U,To=new U,Vr=new U,Nn=new U,Ao=new U,Gr=new U,Ho=new U,hs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){To.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(To);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Vr),a=Nn.dot(this.direction),h=-Nn.dot(Vr),c=Nn.lengthSq(),l=Math.abs(1-o*o),f,d,u,p;if(l>0)if(f=o*h-a,d=o*a-h,p=s*l,f>=0)if(d>=-p)if(d<=p){let m=1/l;f*=m,d*=m,u=f*(f+o*d+2*a)+d*(o*f+d+2*h)+c}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*h)+c;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*h)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-h),s),u=-f*f+d*(d+2*h)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-h),s),u=d*(d+2*h)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-h),s),u=-f*f+d*(d+2*h)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(To).addScaledVector(Vr,d),u}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),i=bn.dot(bn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,h,c=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),l>=0?(s=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(s=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-d.z)*f,h=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,h=(e.min.z-d.z)*f),n>h||a>i)||((a>n||n!==n)&&(n=a),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,i,s){Ao.subVectors(t,e),Gr.subVectors(n,e),Ho.crossVectors(Ao,Gr);let o=this.direction.dot(Ho),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,e);let h=a*this.direction.dot(Gr.crossVectors(Nn,Gr));if(h<0)return null;let c=a*this.direction.dot(Ao.cross(Nn));if(c<0||h+c>o)return null;let l=-a*Nn.dot(Ho);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class r{constructor(e,t,n,i,s,o,a,h,c,l,f,d,u,p,m,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c,l,f,d,u,p,m,x)}set(e,t,n,i,s,o,a,h,c,l,f,d,u,p,m,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=h,g[2]=c,g[6]=l,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),o=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(i),c=Math.sin(i),l=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*l,u=o*f,p=a*l,m=a*f;t[0]=h*l,t[4]=-h*f,t[8]=c,t[1]=u+p*c,t[5]=d-m*c,t[9]=-a*h,t[2]=m-d*c,t[6]=p+u*c,t[10]=o*h}else if(e.order==="YXZ"){let d=h*l,u=h*f,p=c*l,m=c*f;t[0]=d+m*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*l,t[9]=-a,t[2]=u*a-p,t[6]=m+d*a,t[10]=o*h}else if(e.order==="ZXY"){let d=h*l,u=h*f,p=c*l,m=c*f;t[0]=d-m*a,t[4]=-o*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*l,t[9]=m-d*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let d=o*l,u=o*f,p=a*l,m=a*f;t[0]=h*l,t[4]=p*c-u,t[8]=d*c+m,t[1]=h*f,t[5]=m*c+d,t[9]=u*c-p,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let d=o*h,u=o*c,p=a*h,m=a*c;t[0]=h*l,t[4]=m-d*f,t[8]=p*f+u,t[1]=f,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=u*f+p,t[10]=d-m*f}else if(e.order==="XZY"){let d=o*h,u=o*c,p=a*h,m=a*c;t[0]=h*l,t[4]=-f,t[8]=c*l,t[1]=d*f+m,t[5]=o*l,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*l,t[10]=m*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Ud)}lookAt(e,t,n){let i=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Un.crossVectors(n,Ut),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Un.crossVectors(n,Ut)),Un.normalize(),qr.crossVectors(Ut,Un),i[0]=Un.x,i[4]=qr.x,i[8]=Ut.x,i[1]=Un.y,i[5]=qr.y,i[9]=Ut.y,i[2]=Un.z,i[6]=qr.z,i[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],f=n[5],d=n[9],u=n[13],p=n[2],m=n[6],x=n[10],g=n[14],E=n[3],v=n[7],_=n[11],C=n[15],M=i[0],T=i[4],y=i[8],w=i[12],A=i[1],b=i[5],R=i[9],S=i[13],H=i[2],B=i[6],q=i[10],L=i[14],D=i[3],P=i[7],Y=i[11],X=i[15];return s[0]=o*M+a*A+h*H+c*D,s[4]=o*T+a*b+h*B+c*P,s[8]=o*y+a*R+h*q+c*Y,s[12]=o*w+a*S+h*L+c*X,s[1]=l*M+f*A+d*H+u*D,s[5]=l*T+f*b+d*B+u*P,s[9]=l*y+f*R+d*q+u*Y,s[13]=l*w+f*S+d*L+u*X,s[2]=p*M+m*A+x*H+g*D,s[6]=p*T+m*b+x*B+g*P,s[10]=p*y+m*R+x*q+g*Y,s[14]=p*w+m*S+x*L+g*X,s[3]=E*M+v*A+_*H+C*D,s[7]=E*T+v*b+_*B+C*P,s[11]=E*y+v*R+_*q+C*Y,s[15]=E*w+v*S+_*L+C*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],h=e[9],c=e[13],l=e[2],f=e[6],d=e[10],u=e[14],p=e[3],m=e[7],x=e[11],g=e[15];return p*(+s*h*f-i*c*f-s*a*d+n*c*d+i*a*u-n*h*u)+m*(+t*h*u-t*c*d+s*o*d-i*o*u+i*c*l-s*h*l)+x*(+t*c*f-t*a*u-s*o*f+n*o*u+s*a*l-n*c*l)+g*(-i*a*l-t*h*f+t*a*d+i*o*f-n*o*d+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],f=e[9],d=e[10],u=e[11],p=e[12],m=e[13],x=e[14],g=e[15],E=f*x*c-m*d*c+m*h*u-a*x*u-f*h*g+a*d*g,v=p*d*c-l*x*c-p*h*u+o*x*u+l*h*g-o*d*g,_=l*m*c-p*f*c+p*a*u-o*m*u-l*a*g+o*f*g,C=p*f*h-l*m*h-p*a*d+o*m*d+l*a*x-o*f*x,M=t*E+n*v+i*_+s*C;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=E*T,e[1]=(m*d*s-f*x*s-m*i*u+n*x*u+f*i*g-n*d*g)*T,e[2]=(a*x*s-m*h*s+m*i*c-n*x*c-a*i*g+n*h*g)*T,e[3]=(f*h*s-a*d*s-f*i*c+n*d*c+a*i*u-n*h*u)*T,e[4]=v*T,e[5]=(l*x*s-p*d*s+p*i*u-t*x*u-l*i*g+t*d*g)*T,e[6]=(p*h*s-o*x*s-p*i*c+t*x*c+o*i*g-t*h*g)*T,e[7]=(o*d*s-l*h*s+l*i*c-t*d*c-o*i*u+t*h*u)*T,e[8]=_*T,e[9]=(p*f*s-l*m*s-p*n*u+t*m*u+l*n*g-t*f*g)*T,e[10]=(o*m*s-p*a*s+p*n*c-t*m*c-o*n*g+t*a*g)*T,e[11]=(l*a*s-o*f*s-l*n*c+t*f*c+o*n*u-t*a*u)*T,e[12]=C*T,e[13]=(l*m*i-p*f*i+p*n*d-t*m*d-l*n*x+t*f*x)*T,e[14]=(p*a*i-o*m*i-p*n*h+t*m*h+o*n*x-t*a*x)*T,e[15]=(o*f*i-l*a*i+l*n*h-t*f*h-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,c=s*o,l=s*a;return this.set(c*o+n,c*a-i*h,c*h+i*a,0,c*a+i*h,l*a+n,l*h-i*o,0,c*h-i*a,l*h+i*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,c=s+s,l=o+o,f=a+a,d=s*c,u=s*l,p=s*f,m=o*l,x=o*f,g=a*f,E=h*c,v=h*l,_=h*f,C=n.x,M=n.y,T=n.z;return i[0]=(1-(m+g))*C,i[1]=(u+_)*C,i[2]=(p-v)*C,i[3]=0,i[4]=(u-_)*M,i[5]=(1-(d+g))*M,i[6]=(x+E)*M,i[7]=0,i[8]=(p+v)*T,i[9]=(x-E)*T,i[10]=(1-(d+m))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ii.set(i[0],i[1],i[2]).length(),o=Ii.set(i[4],i[5],i[6]).length(),a=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],cn.copy(this);let c=1/s,l=1/o,f=1/a;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=l,cn.elements[5]*=l,cn.elements[6]*=l,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,t.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=hr,h=!1){let c=this.elements,l=2*s/(t-e),f=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,m;if(h)p=s/(o-s),m=o*s/(o-s);else if(a===hr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===na)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=hr,h=!1){let c=this.elements,l=2/(t-e),f=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),p,m;if(h)p=1/(o-s),m=o/(o-s);else if(a===hr)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===na)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ii=new U,cn=new At,Nd=new U(0,0,0),Ud=new U(1,1,1),Un=new U,qr=new U,Ut=new U,Sc=new At,Ec=new Tn,Bi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],h=i[1],c=i[5],l=i[9],f=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fd=0,Tc=new U,Zi=new Tn,_n=new At,Wr=new U,ar=new U,Bd=new U,Od=new Tn,Ac=new U(1,0,0),Hc=new U(0,1,0),Cc=new U(0,0,1),Rc={type:"added"},zd={type:"removed"},Pi={type:"childadded",child:null},Co={type:"childremoved",child:null},Qt=class r extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new Bi,n=new Tn,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new ze}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Ac,e)}rotateY(e){return this.rotateOnAxis(Hc,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return Tc.copy(e).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ac,e)}translateY(e){return this.translateOnAxis(Hc,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(ar,Wr,this.up):_n.lookAt(Wr,ar,this.up),this.quaternion.setFromRotationMatrix(_n),i&&(_n.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(_n),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let f=h[c];s(e.shapes,f)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(e.materials,this.material[h]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];i.animations.push(s(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),l=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let h=[];for(let c in a){let l=a[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Qt.DEFAULT_UP=new U(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ln=new U,wn=new U,Ro=new U,Sn=new U,Li=new U,ki=new U,Ic=new U,Io=new U,Zo=new U,Po=new U,Lo=new Fi,ko=new Fi,Do=new Fi,Bn=class r{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ln.subVectors(e,t),i.cross(ln);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ln.subVectors(i,t),wn.subVectors(n,t),Ro.subVectors(e,t);let o=ln.dot(ln),a=ln.dot(wn),h=ln.dot(Ro),c=wn.dot(wn),l=wn.dot(Ro),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*h-a*l)*d,p=(o*l-a*h)*d;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,i,s,o,a,h){return this.getBarycoord(e,t,n,i,Sn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Sn.x),h.addScaledVector(o,Sn.y),h.addScaledVector(a,Sn.z),h)}static getInterpolatedAttribute(e,t,n,i,s,o){return Lo.setScalar(0),ko.setScalar(0),Do.setScalar(0),Lo.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Lo,s.x),o.addScaledVector(ko,s.y),o.addScaledVector(Do,s.z),o}static isFrontFacing(e,t,n,i){return ln.subVectors(n,t),wn.subVectors(e,t),ln.cross(wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),ln.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Li.subVectors(i,n),ki.subVectors(s,n),Io.subVectors(e,n);let h=Li.dot(Io),c=ki.dot(Io);if(h<=0&&c<=0)return t.copy(n);Zo.subVectors(e,i);let l=Li.dot(Zo),f=ki.dot(Zo);if(l>=0&&f<=l)return t.copy(i);let d=h*f-l*c;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Li,o);Po.subVectors(e,s);let u=Li.dot(Po),p=ki.dot(Po);if(p>=0&&u<=p)return t.copy(s);let m=u*c-h*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ki,a);let x=l*p-u*f;if(x<=0&&f-l>=0&&u-p>=0)return Ic.subVectors(s,i),a=(f-l)/(f-l+(u-p)),t.copy(i).addScaledVector(Ic,a);let g=1/(x+m+d);return o=m*g,a=d*g,t.copy(n).addScaledVector(Li,o).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Xr={h:0,s:0,l:0};ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Jt.workingColorSpace){if(e=Zd(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=No(o,s,e+1/3),this.g=No(o,s,e),this.b=No(o,s,e-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(e,t=jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Jt.workingToColorSpace(Tt.copy(this),e),Math.round(Ye(Tt.r*255,0,255))*65536+Math.round(Ye(Tt.g*255,0,255))*256+Math.round(Ye(Tt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.workingToColorSpace(Tt.copy(this),t);let n=Tt.r,i=Tt.g,s=Tt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),h,c,l=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=l<=.5?f/(o+a):f/(2-o-a),o){case n:h=(i-s)/f+(i<s?6:0);break;case i:h=(s-n)/f+2;break;case s:h=(n-i)/f+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Jt.workingColorSpace){return Jt.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=jt){Jt.workingToColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,i=Tt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Xr);let n=Mo(Fn.h,Xr.h,t),i=Mo(Fn.s,Xr.s,t),s=Mo(Fn.l,Xr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new ft;ft.NAMES=Gc;Vd=0,us=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Vo,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Wo,this.blendEquation=Go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ea,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vo&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==Go&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ea&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fs=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ut=new U,Yr=new $e,Gd=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=Oc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ta&&(e.usage=this.usage),e}},ps=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ms=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ke=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qd=0,$t=new At,Uo=new Qt,Di=new U,Ft=new un,cr=new un,vt=new U,lt=class r extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vc(e)?ms:ps)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(vt.addVectors(Ft.min,cr.min),Ft.expandByPoint(vt),vt.addVectors(Ft.max,cr.max),Ft.expandByPoint(vt)):(Ft.expandByPoint(cr.min),Ft.expandByPoint(cr.max))}Ft.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)vt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(vt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)vt.fromBufferAttribute(a,c),h&&(Di.fromBufferAttribute(e,c),vt.add(Di)),i=Math.max(i,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let y=0;y<n.count;y++)a[y]=new U,h[y]=new U;let c=new U,l=new U,f=new U,d=new $e,u=new $e,p=new $e,m=new U,x=new U;function g(y,w,A){c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,w),f.fromBufferAttribute(n,A),d.fromBufferAttribute(s,y),u.fromBufferAttribute(s,w),p.fromBufferAttribute(s,A),l.sub(c),f.sub(c),u.sub(d),p.sub(d);let b=1/(u.x*p.y-p.x*u.y);isFinite(b)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(b),x.copy(f).multiplyScalar(u.x).addScaledVector(l,-p.x).multiplyScalar(b),a[y].add(m),a[w].add(m),a[A].add(m),h[y].add(x),h[w].add(x),h[A].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let y=0,w=E.length;y<w;++y){let A=E[y],b=A.start,R=A.count;for(let S=b,H=b+R;S<H;S+=3)g(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let v=new U,_=new U,C=new U,M=new U;function T(y){C.fromBufferAttribute(i,y),M.copy(C);let w=a[y];v.copy(w),v.sub(C.multiplyScalar(C.dot(w))).normalize(),_.crossVectors(M,w);let b=_.dot(h[y])<0?-1:1;o.setXYZW(y,v.x,v.y,v.z,b)}for(let y=0,w=E.length;y<w;++y){let A=E[y],b=A.start,R=A.count;for(let S=b,H=b+R;S<H;S+=3)T(e.getX(S+0)),T(e.getX(S+1)),T(e.getX(S+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,o=new U,a=new U,h=new U,c=new U,l=new U,f=new U;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),m=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),l.subVectors(o,s),f.subVectors(i,s),l.cross(f),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),a.add(l),h.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,s),f.subVectors(i,s),l.cross(f),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(a,h){let c=a.array,l=a.itemSize,f=a.normalized,d=new c.constructor(h.length*l),u=0,p=0;for(let m=0,x=h.length;m<x;m++){a.isInterleavedBufferAttribute?u=h[m]*a.data.stride+a.offset:u=h[m]*l;for(let g=0;g<l;g++)d[p++]=c[u++]}return new Bt(d,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let h=i[a],c=e(h,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let h=[],c=s[a];for(let l=0,f=c.length;l<f;l++){let d=c[l],u=e(d,n);h.push(u)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];l.push(u.toJSON(e.data))}l.length>0&&(i[h]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],f=s[c];for(let d=0,u=f.length;d<u;d++)l.push(f[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zc=new At,ri=new hs,$r=new mr,Pc=new U,Jr=new U,jr=new U,Qr=new U,Fo=new U,Kr=new U,Lc=new U,es=new U,Oi=class extends Qt{constructor(e=new lt,t=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Kr.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=a[h],f=s[h];l!==0&&(Fo.fromBufferAttribute(f,e),o?Kr.addScaledVector(Fo,l):Kr.addScaledVector(Fo.sub(t),l))}t.add(Kr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(s),ri.copy(e.ray).recast(e.near),!($r.containsPoint(ri.origin)===!1&&(ri.intersectSphere($r,Pc)===null||ri.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Zc.copy(s).invert(),ri.copy(e.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],g=o[x.materialIndex],E=Math.max(x.start,u.start),v=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let _=E,C=v;_<C;_+=3){let M=a.getX(_),T=a.getX(_+1),y=a.getX(_+2);i=ts(this,g,e,n,c,l,f,M,T,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let x=p,g=m;x<g;x+=3){let E=a.getX(x),v=a.getX(x+1),_=a.getX(x+2);i=ts(this,o,e,n,c,l,f,E,v,_),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let x=d[p],g=o[x.materialIndex],E=Math.max(x.start,u.start),v=Math.min(h.count,Math.min(x.start+x.count,u.start+u.count));for(let _=E,C=v;_<C;_+=3){let M=_,T=_+1,y=_+2;i=ts(this,g,e,n,c,l,f,M,T,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),m=Math.min(h.count,u.start+u.count);for(let x=p,g=m;x<g;x+=3){let E=x,v=x+1,_=x+2;i=ts(this,o,e,n,c,l,f,E,v,_),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};ai=class r extends lt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let h=[],c=[],l=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(f,2));function p(m,x,g,E,v,_,C,M,T,y,w){let A=_/T,b=C/y,R=_/2,S=C/2,H=M/2,B=T+1,q=y+1,L=0,D=0,P=new U;for(let Y=0;Y<q;Y++){let X=Y*b-S;for(let G=0;G<B;G++){let O=G*A-R;P[m]=O*E,P[x]=X*v,P[g]=H,c.push(P.x,P.y,P.z),P[m]=0,P[x]=0,P[g]=M>0?1:-1,l.push(P.x,P.y,P.z),f.push(G/T),f.push(1-Y/y),L+=1}}for(let Y=0;Y<y;Y++)for(let X=0;X<T;X++){let G=d+X+B*Y,O=d+X+B*(Y+1),ne=d+(X+1)+B*(Y+1),Z=d+(X+1)+B*Y;h.push(G,O,Z),h.push(O,ne,Z),D+=6}a.addGroup(u,D,w),u+=D,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};bt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gr=class extends Qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zi=class r extends lt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],f=[],d=[],u=[],p=0,m=[],x=n/2,g=0;E(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(u,2));function E(){let _=new U,C=new U,M=0,T=(t-e)/n;for(let y=0;y<=s;y++){let w=[],A=y/s,b=A*(t-e)+e;for(let R=0;R<=i;R++){let S=R/i,H=S*h+a,B=Math.sin(H),q=Math.cos(H);C.x=b*B,C.y=-A*n+x,C.z=b*q,f.push(C.x,C.y,C.z),_.set(B,T,q).normalize(),d.push(_.x,_.y,_.z),u.push(S,1-A),w.push(p++)}m.push(w)}for(let y=0;y<i;y++)for(let w=0;w<s;w++){let A=m[w][y],b=m[w+1][y],R=m[w+1][y+1],S=m[w][y+1];(e>0||w!==0)&&(l.push(A,b,S),M+=3),(t>0||w!==s-1)&&(l.push(b,R,S),M+=3)}c.addGroup(g,M,0),g+=M}function v(_){let C=p,M=new $e,T=new U,y=0,w=_===!0?e:t,A=_===!0?1:-1;for(let R=1;R<=i;R++)f.push(0,x*A,0),d.push(0,A,0),u.push(.5,.5),p++;let b=p;for(let R=0;R<=i;R++){let H=R/i*h+a,B=Math.cos(H),q=Math.sin(H);T.x=w*q,T.y=x*A,T.z=w*B,f.push(T.x,T.y,T.z),d.push(0,A,0),M.x=B*.5+.5,M.y=q*.5*A+.5,u.push(M.x,M.y),p++}for(let R=0;R<i;R++){let S=C+R,H=b+R;_===!0?l.push(H,H+1,S):l.push(H+1,H,S),y+=3}c.addGroup(g,y,_===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,h=s-1,c;for(;a<=h;)if(i=Math.floor(a+(h-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)h=i-1;else{h=i;break}if(i=h,n[i]===o)return i/(s-1);let l=n[i],d=n[i+1]-l,u=(o-l)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),h=t||(o.isVector2?new $e:new U);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],o=[],a=new U,h=new At;for(let u=0;u<=e;u++){let p=u/e;i[u]=this.getTangentAt(p,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ye(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(h.makeRotationAxis(a,p))}o[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Ye(s[0].dot(s[e]),-1,1));u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(h.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vr=class extends kt{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new $e){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=h-this.aX,u=c-this.aY;h=d*l-u*f+this.aX,c=d*f+u*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gs=class extends vr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};ns=new U,Bo=new ma,Oo=new ma,zo=new ma,An=class extends kt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:h===0&&a===s-1&&(a=s-2,h=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:(ns.subVectors(i[0],i[1]).add(i[0]),c=ns);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:(ns.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ns),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(l),u);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),Bo.initNonuniformCatmullRom(c.x,f.x,d.x,l.x,p,m,x),Oo.initNonuniformCatmullRom(c.y,f.y,d.y,l.y,p,m,x),zo.initNonuniformCatmullRom(c.z,f.z,d.z,l.z,p,m,x)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(c.x,f.x,d.x,l.x,this.tension),Oo.initCatmullRom(c.y,f.y,d.y,l.y,this.tension),zo.initCatmullRom(c.z,f.z,d.z,l.z,this.tension));return n.set(Bo.calc(h),Oo.calc(h),zo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};vs=class extends kt{constructor(e=new $e,t=new $e,n=new $e,i=new $e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new $e){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,i.x,s.x,o.x,a.x),ur(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xs=class extends kt{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ur(e,i.x,s.x,o.x,a.x),ur(e,i.y,s.y,o.y,a.y),ur(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ms=class extends kt{constructor(e=new $e,t=new $e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new $e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ys=class extends kt{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends kt{constructor(e=new $e,t=new $e,n=new $e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $e){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(dr(e,i.x,s.x,o.x),dr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends kt{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(dr(e,i.x,s.x,o.x),dr(e,i.y,s.y,o.y),dr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new $e){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,h=i[o===0?o:o-1],c=i[o],l=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(kc(a,h.x,c.x,l.x,f.x),kc(a,h.y,c.y,l.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new $e().fromArray(i))}return this}},eu=Object.freeze({__proto__:null,ArcCurve:gs,CatmullRomCurve3:An,CubicBezierCurve:vs,CubicBezierCurve3:xs,EllipseCurve:vr,LineCurve:Ms,LineCurve3:ys,QuadraticBezierCurve:bs,QuadraticBezierCurve3:xr,SplineCurve:_s}),Mr=class r extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),h=Math.floor(i),c=a+1,l=h+1,f=e/a,d=t/h,u=[],p=[],m=[],x=[];for(let g=0;g<l;g++){let E=g*d-o;for(let v=0;v<c;v++){let _=v*f-s;p.push(_,-E,0),m.push(0,0,1),x.push(v/a),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let E=0;E<a;E++){let v=E+c*g,_=E+c*(g+1),C=E+1+c*(g+1),M=E+1+c*g;u.push(v,_,M),u.push(_,C,M)}this.setIndex(u),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},hn=class r extends lt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,l=[],f=new U,d=new U,u=[],p=[],m=[],x=[];for(let g=0;g<=n;g++){let E=[],v=g/n,_=0;g===0&&o===0?_=.5/t:g===n&&h===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let M=C/t;f.x=-e*Math.cos(i+M*s)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(i+M*s)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),x.push(M+_,1-v),E.push(c++)}l.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){let v=l[g][E+1],_=l[g][E],C=l[g+1][E],M=l[g+1][E+1];(g!==0||o>0)&&u.push(v,_,M),(g!==n-1||h<Math.PI)&&u.push(_,C,M)}this.setIndex(u),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},yr=class r extends lt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],h=[],c=[],l=new U,f=new U,d=new U;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){let m=p/i*s,x=u/n*Math.PI*2;f.x=(e+t*Math.cos(x))*Math.cos(m),f.y=(e+t*Math.cos(x))*Math.sin(m),f.z=t*Math.sin(x),a.push(f.x,f.y,f.z),l.x=e*Math.cos(m),l.y=e*Math.sin(m),d.subVectors(f,l).normalize(),h.push(d.x,d.y,d.z),c.push(p/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){let m=(i+1)*u+p-1,x=(i+1)*(u-1)+p-1,g=(i+1)*(u-1)+p,E=(i+1)*u+p;o.push(m,x,E),o.push(x,g,E)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},fn=class r extends lt{constructor(e=new xr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,h=new U,c=new $e,l=new U,f=[],d=[],u=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(u,2));function m(){for(let v=0;v<t;v++)x(v);x(s===!1?t:0),E(),g()}function x(v){l=e.getPointAt(v/t,l);let _=o.normals[v],C=o.binormals[v];for(let M=0;M<=i;M++){let T=M/i*Math.PI*2,y=Math.sin(T),w=-Math.cos(T);h.x=w*_.x+y*C.x,h.y=w*_.y+y*C.y,h.z=w*_.z+y*C.z,h.normalize(),d.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,f.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){let C=(i+1)*(v-1)+(_-1),M=(i+1)*v+(_-1),T=(i+1)*v+_,y=(i+1)*(v-1)+_;p.push(C,M,y),p.push(M,T,y)}}function E(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)c.x=v/t,c.y=_/i,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new eu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ws=class extends ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$o,endingEnd:$o}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],h=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jo:s=e,a=2*t-n;break;case jo:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Jo:o=e,h=2*n-t;break;case jo:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),m=p*p,x=m*p,g=-d*x+2*d*m-d*p,E=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-u)*x+(1.5+u)*m+.5*p,_=u*x-u*m;for(let C=0;C!==a;++C)s[C]=g*o[l+C]+E*o[c+C]+v*o[h+C]+_*o[f+C];return s}},Ss=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=(n-t)/(i-t),f=1-l;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[h+d]*l;return s}},Es=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ot=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ws(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case as:t=this.InterpolantFactoryMethodLinear;break;case rs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return as;case this.InterpolantFactoryMethodSmooth:return rs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(i!==void 0&&tu(i))for(let a=0,h=i.length;a!==h;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rs,s=e.length-1,o=1;for(let a=1;a<s;++a){let h=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(i)h=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let m=t[f+p];if(m!==t[d+p]||m!==t[u+p]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ot.prototype.ValueTypeName="";Ot.prototype.TimeBufferType=Float32Array;Ot.prototype.ValueBufferType=Float32Array;Ot.prototype.DefaultInterpolation=as;On=class extends Ot{constructor(e,t,n){super(e,t,n)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=pr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;Ts=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}};Ts.prototype.ValueTypeName="color";As=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}};As.prototype.ValueTypeName="number";Hs=class extends ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)Tn.slerpFlat(s,0,o,c-a,o,c,h);return s}},br=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Hs(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;zn=class extends Ot{constructor(e,t,n){super(e,t,n)}};zn.prototype.ValueTypeName="string";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=pr;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;Cs=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}};Cs.prototype.ValueTypeName="vector";Rs=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,f){return c.push(l,f),this},this.removeHandler=function(l){let f=c.indexOf(l);return f!==-1&&c.splice(f,2),this},this.getHandler=function(l){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wc=new Rs,Is=class{constructor(e){this.manager=e!==void 0?e:Wc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Is.DEFAULT_MATERIAL_NAME="__DEFAULT";ga="\\[\\]\\.:\\/",nu=new RegExp("["+ga+"]","g"),va="[^"+ga+"]",iu="[^"+ga.replace("\\.","")+"]",ru=/((?:WC+[\/:])*)/.source.replace("WC",va),su=/(WCOD+)?/.source.replace("WCOD",iu),ou=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",va),au=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",va),cu=new RegExp("^"+ru+su+ou+au+"$"),lu=["material","materials","bones","map"],sa=class{constructor(e,t,n){let i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nu,"")}static parseTrackName(e){let t=cu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);lu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=sa;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];r0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var gu,vu,xu,Mu,yu,bu,_u,wu,Su,Eu,Tu,Au,Hu,Cu,Ru,Iu,Zu,Pu,Lu,ku,Du,Nu,Uu,Fu,Bu,Ou,zu,Vu,Gu,qu,Wu,Xu,Yu,$u,Ju,ju,Qu,Ku,ef,tf,nf,rf,sf,of,af,cf,lf,hf,df,uf,ff,pf,mf,gf,vf,xf,Mf,yf,bf,_f,wf,Sf,Ef,Tf,Af,Hf,Cf,Rf,If,Zf,Pf,Lf,kf,Df,Nf,Uf,Ff,Bf,Of,zf,Vf,Gf,qf,Wf,Xf,Yf,$f,Jf,jf,Qf,Kf,ep,tp,np,ip,rp,sp,op,ap,cp,lp,hp,dp,up,fp,pp,mp,gp,vp,xp,Mp,yp,bp,_p,wp,Sp,Ep,Tp,Ap,Hp,Cp,Rp,Ip,Zp,Pp,Lp,kp,Dp,Np,Up,Fp,Bp,Op,zp,Vp,Gp,qp,Wp,Xp,Yp,$p,Je,we,Xc,li,Vi,YM,$M,JM,jM,QM,pn=on(()=>{xa();xa();gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_u=`#ifdef USE_AOMAP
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
#endif`,wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Su=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ru=`#ifdef USE_BUMPMAP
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fu=`#define PI 3.141592653589793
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
} // validated`,Bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ou=`vec3 transformedNormal = objectNormal;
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
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qu=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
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
}`,sf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cf=`uniform bool receiveShadow;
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
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`struct PhysicalMaterial {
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
}`,gf=`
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tp=`float getShadowMask() {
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
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,wp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Pp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,kp=`#define MATCAP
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Fp=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,Vp=`#define TOON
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
}`,Gp=`uniform float size;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:gu,alphahash_pars_fragment:vu,alphamap_fragment:xu,alphamap_pars_fragment:Mu,alphatest_fragment:yu,alphatest_pars_fragment:bu,aomap_fragment:_u,aomap_pars_fragment:wu,batching_pars_vertex:Su,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:Hu,iridescence_fragment:Cu,bumpmap_pars_fragment:Ru,clipping_planes_fragment:Iu,clipping_planes_pars_fragment:Zu,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Lu,color_fragment:ku,color_pars_fragment:Du,color_pars_vertex:Nu,color_vertex:Uu,common:Fu,cube_uv_reflection_fragment:Bu,defaultnormal_vertex:Ou,displacementmap_pars_vertex:zu,displacementmap_vertex:Vu,emissivemap_fragment:Gu,emissivemap_pars_fragment:qu,colorspace_fragment:Wu,colorspace_pars_fragment:Xu,envmap_fragment:Yu,envmap_common_pars_fragment:$u,envmap_pars_fragment:Ju,envmap_pars_vertex:ju,envmap_physical_pars_fragment:lf,envmap_vertex:Qu,fog_vertex:Ku,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:rf,lightmap_pars_fragment:sf,lights_lambert_fragment:of,lights_lambert_pars_fragment:af,lights_pars_begin:cf,lights_toon_fragment:hf,lights_toon_pars_fragment:df,lights_phong_fragment:uf,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:vf,lights_fragment_end:xf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:_f,map_fragment:wf,map_pars_fragment:Sf,map_particle_fragment:Ef,map_particle_pars_fragment:Tf,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Cf,morphcolor_vertex:Rf,morphnormal_vertex:If,morphtarget_pars_vertex:Zf,morphtarget_vertex:Pf,normal_fragment_begin:Lf,normal_fragment_maps:kf,normal_pars_fragment:Df,normal_pars_vertex:Nf,normal_vertex:Uf,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:zf,iridescence_pars_fragment:Vf,opaque_fragment:Gf,packing:qf,premultiplied_alpha_fragment:Wf,project_vertex:Xf,dithering_fragment:Yf,dithering_pars_fragment:$f,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:jf,shadowmap_pars_fragment:Qf,shadowmap_pars_vertex:Kf,shadowmap_vertex:ep,shadowmask_pars_fragment:tp,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:rp,skinnormal_vertex:sp,specularmap_fragment:op,specularmap_pars_fragment:ap,tonemapping_fragment:cp,tonemapping_pars_fragment:lp,transmission_fragment:hp,transmission_pars_fragment:dp,uv_pars_fragment:up,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:vp,backgroundCube_vert:xp,backgroundCube_frag:Mp,cube_vert:yp,cube_frag:bp,depth_vert:_p,depth_frag:wp,distanceRGBA_vert:Sp,distanceRGBA_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:Hp,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Ip,meshlambert_vert:Zp,meshlambert_frag:Pp,meshmatcap_vert:Lp,meshmatcap_frag:kp,meshnormal_vert:Dp,meshnormal_frag:Np,meshphong_vert:Up,meshphong_frag:Fp,meshphysical_vert:Bp,meshphysical_frag:Op,meshtoon_vert:zp,meshtoon_frag:Vp,points_vert:Gp,points_frag:qp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:Yp,sprite_frag:$p},we={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Xc={basic:{uniforms:Rt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Rt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ft(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Rt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Rt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Rt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ft(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Rt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Rt([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Rt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Rt([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Rt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Rt([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Rt([we.common,we.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Rt([we.lights,we.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Xc.physical={uniforms:Rt([Xc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};li=(1+Math.sqrt(5))/2,Vi=1/li,YM=[new U(-li,Vi,0),new U(li,Vi,0),new U(-Vi,0,li),new U(Vi,0,li),new U(0,li,-Vi),new U(0,li,Vi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],$M=new Float32Array(16),JM=new Float32Array(9),jM=new Float32Array(4),QM={[oa]:aa,[ca]:da,[la]:ua,[fr]:ha,[aa]:oa,[da]:ca,[ua]:la,[ha]:fr}});function Kt(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),h=Math.PI/4;wr.copy(e),wr[n]=0,wr.normalize();let c=.5*o/(o+a),l=1-wr.angleTo(r)/h;return Math.sign(wr[t])===1?l*c:a/(o+a)+c+c*(1-l)}var wr,Gi,Ma=on(()=>{pn();wr=new U;Gi=class r extends ai{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,m=new U,x=.5/o;for(let g=0,E=0;g<f.length;g+=3,E+=2)switch(h.fromArray(f,g),c.copy(h),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[g+0]=l.x*Math.sign(h.x)+c.x*s,f[g+1]=l.y*Math.sign(h.y)+c.y*s,f[g+2]=l.z*Math.sign(h.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),u[E+0]=Kt(m,c,"z","y",s,n),u[E+1]=1-Kt(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),u[E+0]=1-Kt(m,c,"z","y",s,n),u[E+1]=1-Kt(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),u[E+0]=1-Kt(m,c,"x","z",s,e),u[E+1]=Kt(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),u[E+0]=1-Kt(m,c,"x","z",s,e),u[E+1]=1-Kt(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),u[E+0]=1-Kt(m,c,"x","y",s,e),u[E+1]=1-Kt(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),u[E+0]=Kt(m,c,"x","y",s,e),u[E+1]=1-Kt(m,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}}});function $c(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,h=new lt,c=0;for(let l=0;l<r.length;++l){let f=r[l],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,u,l),c+=u}}if(t){let l=0,f=[];for(let d=0;d<r.length;++d){let u=r[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+l);l+=r[d].attributes.position.count}h.setIndex(f)}for(let l in s){let f=Yc(s[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,f)}for(let l in o){let f=o[l][0].length;if(f===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let d=0;d<f;++d){let u=[];for(let m=0;m<o[l].length;++m)u.push(o[l][m][d]);let p=Yc(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(p)}}return h}function Yc(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let l=r[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let o=new e(s),a=new Bt(o,t,n),h=0;for(let c=0;c<r.length;++c){let l=r[c];if(l.isInterleavedBufferAttribute){let f=h/t;for(let d=0,u=l.count;d<u;d++)for(let p=0;p<t;p++){let m=l.getComponent(d,p);a.setComponent(d+f,p,m)}}else o.set(l.array,h);h+=l.count*t}return i!==void 0&&(a.gpuType=i),a}var Jc=on(()=>{pn()});function Qc(r,e){if(r===1)return ba;let t=(r-1)/2,n=e===1?[[.095,-.57,0],[0,0,0],[0,0,0]]:[[.121,-.806,.586],[-.069,-.567,0],[.231,-.644,-.616]];return ba.map((i,s)=>i.map((o,a)=>o+(n[s][a]-o)*t))}function Kc(r){let n=(u,p)=>{let m=p<=1?p:2-p;return[u*m,(.064+(p<=1?.066:-.066))*Dt(ya*m),.009*Dt(p*ya)]},i=u=>{let p=[],m=0,x;for(let g=0;g<=160;g++){let E=n(u,g/80);x&&(m+=Math.hypot(...E.map((v,_)=>v-x[_]))),p.push({p:E,length:m}),x=E}return{list:p,length:m}},s=.4,o=.9;for(let u=0;u<22;u++){let p=(s+o)/2;i(p).length<jp*r?s=p:o=p}let a=(s+o)/2,{length:h,list:c}=i(a),l=Math.round(h/.055),f=1,d=Array.from({length:l},(u,p)=>{let m=(p+.5)*h/l;for(;c[f].length<m;)f++;let x=c[f-1],g=c[f],E=(m-x.length)/(g.length-x.length);return x.p.map((v,_)=>v+(g.p[_]-v)*E)});return{d:a,length:h,beads:d,base:r===1.25?.865:.762}}function Zs(r,e,t,n,i,s){r.v+=en*(n-e*Dt(r.q)-t*r.v),r.q+=en*r.v,(r.q<i||r.q>s)&&(r.q=di(r.q,i,s),r.v*=-.18)}var Dt,It,jc,Ps,hi,ya,di,en,mn,Jp,ba,tl,jp,Sr,Qp,el,Kp,Ls,_a=on(()=>{({sin:Dt,cos:It,atan2:jc,max:Ps,min:hi,PI:ya}=Math),di=(r,e,t)=>Ps(e,hi(t,r)),en=1/120,mn=13*ya/180,Jp=Array.from({length:3},()=>[.188,.28,.184]),ba=[[.044,-.389,.193],[-.132,-.223,0],[.056,-.244,-.223]];tl=[-.055,.052,-.093],jp=1.1107026633;Sr={1.25:Kc(1.25),1.5:Kc(1.5)},Qp=()=>({q:0,v:0}),el=[1.12,.94,.69];Kp=[[1,.004,.084,1],[.84,-.01,.073,1.08],[1.35,.017,.1,.94]],Ls=class{constructor(){this.mode="natural",this.loads=[],this.axes=Array.from({length:5},Qp),this.rest()}rest(){for(let e of this.axes)e.q=e.v=0;this.lag=this.t=this.speed=this.lift=this.dx=this.dy=0,this.moving=!1}configure(e,t,n){if(this.mounts===e&&this.finish===n&&this.preset===this.mode)return;this.mounts=e,this.finish=n,this.preset=this.mode;let i=this.mode==="light";this.loads=e.map(({body:s,hinge:o,slot:a},h)=>{let[c,l,f,d]=Kp[(n+h)%3],u=s.position.clone();u.x+=.019*t,u.y-=(.007+l)*t;let p=u.length(),m=p+(f*t)**2/p;u.applyQuaternion(o.quaternion).add(o.position);let x=u.z/m,g=o.position.y;return{gravity:(i?40:30)/m+16/(c*m),damping:(i?5.6:3.55)*d/Math.sqrt(c),tangent:.076+.405*x,lift:.14+a*.08,arm:(.33-g)*.58,depth:.18*x,gain:i?.6:1,limit:i?.195:.28}})}push(e,t=0){this.dx+=di(e,-.68,.68),this.dy+=di(t,-.28,.28),this.moving=!0,this.t=0}advance(e,t,n,i=1){if(!this.moving)return;this.lag+=di(e,0,.1);let s=Math.floor(this.lag/en+1e-8);if(!s)return;let o=di(this.dx/(s*en),-9,9),a=di(this.dy/(s*en),-4,4);this.dx=this.dy=0;let h=Qc(i,t),c=1+.18*(i-1),{d:l}=Sr[n],f=el.slice(0,t).reduce((m,x)=>m+x,0),[d,u,...p]=this.axes;for(let m=0;m<s;m++){let x=(o-this.speed)*21,g=(a-this.lift)*23;this.speed+=x*en,this.lift+=g*en;let E=52/l/c,v=-.2*x+.42*g+.105*this.speed**2,_=d.v,C=u.v;Zs(d,E,5.5-.35*f,v/c,-.1,.175),Zs(u,44/l/c,5.1,-.31*x/c,-.33,.33);for(let M=0;M<t;M++){let T=this.loads[M];if(T&&this.mode!=="classic"){let w=-T.tangent*x+T.lift*g-T.arm*(d.v-_)/en-T.depth*(u.v-C)/en;Zs(p[M],T.gravity,T.damping,T.gain*w/c,-T.limit,T.limit);continue}let y=el[M];Zs(p[M],39/-h[M][1],5.9/y,(-.205*x-.48*(d.v-_)/en+.065*g)/(y*c),-.34,.34)}this.t+=en}this.lag-=s*en,(this.t>3.25||this.t>.27&&this.axes.every(m=>Math.abs(m.q)<.002&&Math.abs(m.v)<.02))&&this.rest()}pose(e,t,n,i=1){let[s,o,...a]=this.axes,{base:h,d:c}=Sr[t],l=jc(Dt(mn)*It(e),It(mn)),f=-jc(Dt(mn)*Dt(e),It(mn)),d=a.map((g,E)=>l+g.q),u=h+.037+.115*(l-mn)+s.q,p=o.q;if(i>1&&n){let g=Qc(i,n);u=di(u+.022*(i-1),.72,1.01);let E=.58+c*Dt(u)*It(p),v=1.197-c*It(u)-.036,_=2;for(let C=0;C<n;C++){let[M,T]=g[C],y=.09*i+.022,w=b=>E+M*It(b)-T*Dt(b)-y-1.023,A=d[C];for(let b=0;b<6&&w(A)<0;b++)A+=hi(.2,-w(A)/(-T*.77));d[C]=A,_=hi(_,w(A))}return{a:u,b:p,angles:d,pitch:f,gap:_,x:E,y:v}}n&&t===1.5&&(u=hi(u,.799+.23*(1-It(e))));let m=g=>Math.sqrt(Ps(0,1-(g/1.177)**2))*(1-.148*g/1.177);function x(){let g=10,E=.58+c*Dt(u)*It(p),v=1.197-c*It(u)-.036;g=hi(g,E-.061-m(Ps(0,v-.064)));for(let _=0;_<n;_++){let[C,M]=ba[_],[T,y]=Jp[_],w=d[_]+tl[_],A=C*It(d[_])-M*Dt(d[_])-Math.abs(It(w))*T/2-Math.abs(Dt(w))*y/2,b=v+C*Dt(d[_])+M*It(d[_])-Math.abs(Dt(w))*T/2-Math.abs(It(w))*y/2-.018;g=hi(g,E+A-m(Ps(0,b))-.015)}return g}for(let g=0;g<5;g++){let E=x();if(E>=-.024)break;u+=hi(.125,(-E-.024)/(.75*c))}return{a:u,b:p,angles:d,pitch:f,gap:x()+.024,x:.58+c*Dt(u)*It(p),y:1.197-c*It(u)-.036}}}});function wa({actors:r,group:e,obj:t,shape:n,shadow:i,view:s,rot:o,box:a}){let h={};function c(F,ee,_e=0,Ie=0,De=0){let Ze=new gr;return Ze.name=ee,Ze.position.set(_e,Ie,De),F.add(Ze),h[ee]=Ze,Ze}let l=c(r,"root"),f=c(l,"body"),d=c(f,"hips"),u=.00206;d.scale.setScalar(u);let p=c(d,"head",0,684,0),m=e(p,0,-684,0),x=c(d,"grip",0,289,335),g=e(x),E=e(d),v=[],_=[],C=[],M=[],T=new U,y=0;function w(F,ee,_e,Ie=.26,De=4){return t(F,n("courier"+y++,()=>ee),_e,0,0,0,Ie,De)}function A(F,ee,_e,Ie,De=.7,Ze=()=>0,N=.26,V=4){let W=ee.map(()=>new U),oe=ee.map(J=>new U(...J)),te=_e.map(([J,ie,le])=>{let ge=oe[ie].clone().sub(oe[J]).cross(oe[le].clone().sub(oe[J])).normalize();if(ge.lengthSq())for(let Ce of[J,ie,le])W[Ce].add(ge);return ge});W.forEach(J=>J.normalize());let fe=new Map;_e.forEach(([J,ie,le,ge],Ce)=>{if(!te[Ce].lengthSq())return;let Re=ge??Ie;fe.has(Re)||fe.set(Re,{pos:[],n:[],shade:[]});let{pos:Ue,n:He,shade:I}=fe.get(Re);if((F===m||F===d)&&[J,ie,le].some(Q=>oe[Q].z>112)){let re=function(Te,Ae,Fe,Me){if(!Me){for(let[pe,xe]of[Te,Ae,Fe])Ue.push(pe.x,pe.y,pe.z),He.push(xe.x,xe.y,xe.z),I.push(st(Ze(pe.x,pe.y,pe.z)));return}let k=(pe,xe)=>[pe[0].clone().lerp(xe[0],.5),pe[1].clone().lerp(xe[1],.5)],$=k(Te,Ae),he=k(Ae,Fe),ue=k(Fe,Te);re(Te,$,ue,Me-1),re(Ae,he,$,Me-1),re(Fe,ue,he,Me-1),re($,he,ue,Me-1)},Q=[J,ie,le].map(Te=>[oe[Te],W[Te].clone().lerp(te[Ce],De).normalize()]);re(...Q,3);return}for(let Q of[J,ie,le]){let re=W[Q].clone().lerp(te[Ce],De).normalize();Ue.push(...ee[Q]),He.push(...re.toArray()),I.push(st(Ze(...ee[Q])))}});for(let[J,{pos:ie,n:le,shade:ge}]of fe){let Ce=new lt;Ce.setAttribute("position",new Ke(ie,3)),Ce.setAttribute("normal",new Ke(le,3)),Ce.ao=ge,w(F,Ce,J,J===Vn?.95:N,J===Vn?5:V)}}function b(F,ee,_e,Ie,De,Ze,N,V){let W=ee.flat(),oe=[],te=ee[0].length;for(let fe=0;fe<ee.length-1;fe++)for(let J=0;J<te;J++){let ie=fe*te+J,le=fe*te+(J+1)%te,ge=le+te,Ce=ie+te,Re=N?.(J,fe);(J+fe)%2?oe.push([ie,le,ge,Re],[ge,Ce,ie,Re]):oe.push([ie,le,Ce,Re],[le,ge,Ce,Re])}A(F,W,oe,_e,Ie,De,Ze,V)}function R(F,ee,_e,Ie=16,De=1,Ze=.72,N,V=.25){let W=ee.map(([oe,te,fe,J=0,ie=0,le=0])=>Array.from({length:Ie},(ge,Ce)=>{let Re=(Ce+le)*2*ht/Ie;return[J+te*il(ke(Re),De),oe,ie+fe*il(at(Re),De)]}));b(F,W,_e,Ze,N,V)}function S(F,ee,_e,Ie,De,Ze,N,V,W=12,oe=8,te=.68,fe,J=.22,ie=4){let le=Array.from({length:oe+1},(ge,Ce)=>{let Re=ht*(Ce/oe-.5);return Array.from({length:W},(Ue,He)=>{let I=(He+Ce%2*.24)*2*ht/W;return[ee+De*at(Re)*ke(I),_e+Ze*ke(Re),Ie+N*at(Re)*at(I)]})});b(F,le,V,te,fe,J,void 0,ie)}function H(F,ee,_e,Ie,De,Ze,N,V,W,oe){let te=new fn(new An(ee.map(J=>new U(...J))),De,_e,Ze,!1),fe=Array.from({length:De+1},(J,ie)=>Array.from({length:Ze},(le,ge)=>{let Ce=(ie*(Ze+1)+ge)*3;return Array.from(te.attributes.position.array.slice(Ce,Ce+3))}));b(F,fe,Ie,N,V,W,void 0,oe)}let B=i(l,.17,-.05,1.58,.72,.22,.002),q=i(l,0,0,1.01,.41,.36,.004);for(let F of[B,q])F.form.col=5457273;R(m,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],nl,16,.94,.77,(F,ee,_e)=>.68*st((495-ee)/108)+st(_e/120)*(.31*Er(Gn(F)-198,ee-664,99,98)+.09*Er(Gn(F)-196,ee-655,117,122)+.18*Er(F,ee-524,96,24))+.17*Er(Gn(F)-166,ee-925,120,54),.37);for(let F of[-1,1]){let ee=c(p,F<0?"earL":"earR",F*175,211,0),_e=e(ee,-F*175,-895,0);_.push(ee);let Ie=[],De=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let V=0;V<11;V++){let oe=function(te,fe){let J=Gn(te),ie=Math.max(0,1-(J/.46)**2),le=1-J**1.54,[ge,Ce,Re,Ue]=[[776,169,177,121],[936,172,166,130],[998+le*61,166,159,124],[1030+le*99,159,153,117],[1041+(J<.5?117+26*ie:72*le),154,146,112],[1054+le*154,151,144,106],[1176+le*97,142,117,84],[1276+le*39,135,86,62],[1347+le*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][V],He=[1,1,.92,.72,.405,1,1,1,1,1,1][V],I=te*(J<.51?He:1);return[F*(Ce+Re*I),ge,18+(fe?-1:1)*Ue*rl(Math.max(0,1-I*I),.41)+(fe?0:9*ie*(V<5))]},W=[];for(let te of De)W.push(oe(te,!1));for(let te of De.slice(1,-1).reverse())W.push(oe(te,!0));Ie.push(W)}b(_e,Ie,nl,.77,(V,W,oe)=>.35*st((92-Gn(V))/90)*st((1200-W)/180)+.09*st((960-W)/60),.21,(V,W)=>W>=5?e1:W<4&&V>=3&&V<7?ks:16755400);let Ze=e(m,F*193,674,339);Ze.rotation.y=F*.305,C.push(Ze);let N=[];for(let V=0;V<=22;V++){let W=ht*(V/22-.5),oe=(F<0?-.29:-.54)*at(W),te=[];for(let fe=0;fe<32;fe++){let J=fe<7?-ht/2+(oe+ht/2)*fe/7:fe<18?oe+(ht/2-oe)*(fe-7)/11:ht/2+ht*(fe-18)/14;te.push([94*at(W)*ke(J),96*ke(W),54*at(W)*at(J)])}N.push(te)}b(Ze,N,ks,.035,(V,W,oe)=>.28*st(1-oe/28),.31,V=>V<7||V>24?ks:Vn)}let L=e(m,0,535,352);H(L,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,Vn,32,10,.08,()=>0,.53,5);for(let F of[-1,1])S(L,F*83,18,-7,13.5,13.5,13.5,Vn,12,9,.04,()=>0,.53,5);R(d,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(F,ee,_e)=>.7*st((ee-237)/180)+.33*Er(F,ee-259,193,116)*st(_e/80)+.16*st((115-ee)/48));for(let F of[-1,1]){let ee=c(d,F<0?"footL":"footR",F*108,0,0);M.push(ee),R(ee,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(V,W,oe)=>st(W/117)*.65+.31*st(1-W/23)),i(l,F*108*u,.08,.239,.276,.69,.006).form.col=6698325;let _e=c(d,F<0?"shoulderL":"shoulderR",175*F,333,38);v.push(_e);let Ie=c(_e,F<0?"pawL":"pawR",57*F,-157,30);R(_e,[[-204,0,0,57*F,31],[-167,59,61,63*F,32],[-123,66,65,53*F,27],[-65,59,57,35*F,14],[-5,47,54,4*F,0],[26,0,0,0,-5]],16751552,11,.94,.71,(V,W,oe)=>.42*st((W+75)/93)),S(Ie,5*F,-15,7,60,56,61,16751552,11,7,.68);let De=e(E),Ze=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],N=Ze.map(([V,W,oe,te],fe)=>{let[J,,ie]=Ze[Math.max(0,fe-1)],[le,,ge]=Ze[Math.min(fe+1,Ze.length-1)],Ce=Math.atan2(le-J,ge-ie);return Array.from({length:10},(Re,Ue)=>{let He=Ue*ht/5;return[F*(V+te*at(He)*at(Ce)),W+te*ke(He),oe-te*at(He)*ke(Ce)]})});b(De,N,16751037,.74,(V,W,oe)=>.38*st((210-oe)/130)+.06*st((247-W)/57))}let P=16774388,Y=16775927,X=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],G=[...X,...X.map(([F,ee])=>[F,ee,-14])],O=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let F=0;F<4;F++){let ee=(F+1)%4;O.push([ee,F,F+4],[ee,F+4,ee+4])}A(g,G,O,P,1,(F,ee)=>.054+.09*st(-ee/120),.12);for(let F=0;F<6;F++){let ee=82+F*2.35;A(g,[[-141,ee,1+F],[0,ee-114,1+F],[141,ee,1+F],[141,ee+3,1+F],[-141,ee+3,1+F]],[[0,1,2],[0,2,3],[0,3,4]],P,1,()=>.078+F*.048,.05)}A(g,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],Y,1,()=>0,.29);let ne=c(d,"tail",0,122,-139),j=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([F,ee,_e,Ie,De,Ze])=>Array.from({length:12},(N,V)=>{let W=V*ht/6;return[F+Ie*at(W),ee+De*at(W),_e+Ze*ke(W)]}));b(ne,j,16354229,.69,(F,ee)=>.38*st((276-F)/160)+.08*st((ee-460)/70)*st((620-ee)/90),.26,K);function K(F,ee){return ee>=10?ks:16354229}let ae=c(x,"book");for(let F of[-1,1]){let ee=e(ae,F*71,0,0);if(ee.rotation.y=-F*.29,a(ee,0,0,0,145,183,28,16774631,7),a(ee,0,0,16,151,194,10,8485853,4),a(ee,0,0,22,125,165,3,12171007,4),F===1){a(ee,0,16,25,69,43,3,16775151);for(let _e of[-1,1])a(ee,_e*17,25,28,41,6,4,15169966).rotation.z=_e*.55}}a(ae,0,0,3,19,193,39,6773416,7);let ve=[[],[]];for(let F=0;F<2;F++)for(let ee of[-1,1]){let _e=e(m,ee*193,670,357);_e.rotation.y=ee*.38;let Ie=F?29:-14;H(_e,[[-78,0,0],[-48,Ie*.74,8],[0,Ie,12],[48,Ie*.74,8],[78,0,0]],13,Vn,12,8,.1,()=>0,.4,5);for(let De of[-78,78])S(_e,De,0,0,13,13,13,Vn,9,6,.2,()=>0,.4,5);ve[F].push(_e)}let ce=c(m,"jaw",0,524,364);S(ce,0,0,0,43,43,16,Vn,16,10,.15,()=>0,.36,5);let ye=e(ce);S(ye,0,-20,14,25,12,5,16744611,14,8,.21);let Se=c(x,"cup"),se=[];R(Se,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),S(Se,0,62,0,109,4,98,11359035),H(Se,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let F of[-1,1])S(Se,15*F,0,113,13,35,6,16776410);for(let F=0;F<3;F++){let ee=e(Se);S(ee,0,0,0,13,16,13,16774893,7,6),se.push(ee)}let de=new Map([["letter",g],["book",ae],["cup",Se]]),me=e(l);for(let F of[-1,1]){let ee=e(me);ee.rotation.z=F*ht/4,S(ee,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}S(me,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let be=Array.from({length:5},()=>{let F=e(me);return S(F,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),F}),Ne=e(l);for(let F of[-1,1]){let ee=e(Ne);ee.rotation.z=-F*.73,S(ee,F*.037,0,0,.083,.145,.066,16733845)}let Oe=e(ae);a(Oe,70,0,-17,139,177,4,16773055,1);function z(F,ee){if(de.has(F))throw Error("Duplicate prop");x.add(ee),de.set(F,ee)}function Ee(F,ee,_e,Ie,De,Ze,N={}){let V=N.ride,W=Ie||V?{face:N.face||"neutral",prop:N.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:V?"ride":"pose",grip:N.prop&&N.prop!=="none"?1:0,release:0,offer:0}:N.life,{nap:oe=0,stretch:te=0,eager:fe=0,play:J=0,swat:ie=0,hop:le=0,rest:ge=0,groom:Ce=0,sip:Re=0,tea:Ue=0,friend:He=0,extra:I=0,check:Q=0}=W,re=W.pet||0,Te=ke(2.17*F+.21*ke(F*.71)),Ae=Math.pow(Math.max(0,at(F*2.5+.47*ke(F*2.2))),19),Fe=Ce*(.56+.42*ke(7.31*ge)),Me=oe*(.72+.27*ke(ge*1.72)),k=le+.06*I*(1+ke(F*13)),$=J*(1-W.focus);me.visible=$>.01,me.position.set(1.42*W.track||0,1.06+.57*at(ge*2.34)+ie*.44,1.07),me.scale.setScalar(.03+$*(.96+.16*ke(F*9))),me.rotation.z=.36*ke(F*3),be.forEach((Pe,tt)=>{let Pt=(tt*.2+F*1.32)%1;Pe.position.set(.31*ke(7*tt)*Pt,-.42*Pt,.31*at(7*tt)*Pt),Pe.scale.setScalar(ke(Pt*ht))}),Ne.visible=!Ie&&Ze<1.54&&Ze>.01,Ne.position.set(-.93+.13*ke(Ze*4),1.85+Ze*.66+.15*re*ke(4*F),.69),Ne.scale.setScalar(Math.max(.001,ke(ht*st(Ze/1.54)))*(1+I*.45)),se.forEach((Pe,tt)=>{let Pt=(tt/3+F*.71)%1;Pe.position.set(53*ke(tt*4+Pt*1.4),84+Pt*143,84+Pt*31),Pe.scale.setScalar(.01+ke(Pt*ht))}),Oe.rotation.y=-ht*qi((ge-2.23)/.91),Oe.visible=W.read>.5&&ge>2.23&&ge<3.14;let{action:he,read:ue,offer:pe,release:xe,speed:Le,stride:Be,headTurn:We}=W,je=ke(ht*st(Ze/1.18))**2,Qe=ke(ht*st(Ze/.54)),Ge=Ie?F*.8:F*1.8,dt=ke(Ge*1.53),nt=Ie?.3:1,ct=re||Ze<1.1?"happy":W.face,Mt=ct==="curious",mt=ct==="sleepy",yt=ct==="talk",Xt=ct==="surprise",St=ct==="happy",wi=!(Ie&&N.fixed)&&(Ie?Gn(ke((F+1.3)*.933))<.067:W.blink),Pn=St||mt||wi,Yt=ke(Be)*Le*(1-W.focus);l.position.set(W.x,0,W.z),l.rotation.y=W.yaw,f.position.set(.041*Yt+.034*fe*ke(ge*7),.14*Qe+.045*Gn(Yt)+k,0),d.scale.y=u*(1+(Ie?0:.008*Te)+.072*te-.055*oe-.06*le),d.position.y=-.025*oe,f.rotation.z=-.049*Yt;for(let Pe=0;Pe<2;Pe++){let tt=2*Pe-1;M[Pe].position.z=V?142:Yt*tt*97+oe*108,M[Pe].position.y=V?43:oe*24+(1-W.focus)*Le*Math.max(0,tt*at(Be))*78,M[Pe].rotation.x=V?-.62:.31*tt*Yt-oe*.59,v[Pe].scale.y=1+.34*te+.22*ie,v[Pe].position.z=38+74*te+55*ie,v[Pe].rotation.x=V?-1.44:.54*tt*Yt+.07*ke(Ge+Pe)-.13-1.13*te-.89*ie-.75*Q*(.75+.25*ke(ge*9+Pe*ht))-(Pe?1.51*Ce:0)-.45*oe,v[Pe].rotation.z=tt*(.05+.046*ke(Ge+Pe)+1.05*te+.42*fe+(Pe?1.03*ie+1.17*He+.62*Ce+.66*Fe+1.75*je+.65*Number(yt):.25*je)),C[Pe].visible=!Pn,C[Pe].scale.set(Xt?1.04:1,Xt?1.14:Mt&&Pe===0?.9:1,1),ve[0][Pe].visible=Pn&&!St,ve[1][Pe].visible=St,_[Pe].rotation.z=tt*(.03*ke(Ge*1.13+Pe)*nt+.12*je-.06*Number(Xt)+.12*Number(mt)+.21*Ae*(Pe?.4:1)+.13*oe+.15*te+.16*re-.086*ie)}p.position.y=684+5*dt*nt-46*Me+15*te+3*Te*nt,p.rotation.set((Ie?0:V?-.12:-.303)+nt*.029*ke(Ge)+.19*ue-.2*(W.stars||0)+.26*Me-.19*te-.092*Re-.17*$*at(ge*2.34)+.18*$+.12*Fe+.047*He*ke(ge*9)+.1*Number(mt)+.031*Number(yt)*ke(7*Ge)-.1*je,We+nt*(.11-.08*oe)*ke(Ge*.71)+.065*ue*ke(Ge*1.75)+.18*Ce,nt*.042*ke(Ge*.9)+.17*je+.15*Number(Mt)-.105*Number(mt)-.19*Me-.1*ie-.14*Fe+.19*re*ke(4*F)),ne.visible=!V,ne.rotation.x=nt*(.117-.085*oe)*ke(Ge*1.3-.4)-.092*Yt+.16*oe,ne.rotation.z=nt*.047*ke(Ge)+.16*je+.086*Yt-.31*oe+.08*te+.14*fe*ke(ge*6.3)+.14*ie,ne.rotation.y=.13*nt*ke(Ge*.72)+.14*Ae+.19*$*ke(ge*4)-.32*oe,L.visible=!Xt&&te<.65,L.scale.set(St?1.1:1,yt?.79:1,1),ce.visible=Xt||yt||te>.65,ce.position.y=Xt||te>.65?534:504,ce.scale.set(Xt?.77:1,Xt?.94:te>.65?te:.37+.33*(1+ke(F*16+ke(F*5))),1),ye.visible=yt;let et=W.grip>.12&&!V;for(let Pe of v)Pe.visible=!et;E.visible=et,x.visible=et;for(let[Pe,tt]of de)tt.visible=Pe===W.prop;let Xe=4*dt*nt+22*je+28*pe+22*ue+96*Re;if(E.position.y=Xe,x.position.set(0,289+Xe+xe*112+156*ke(xe*ht),335+xe*176+20*ue+103*Re),x.rotation.x=-.24*ke(xe*ht)-.17*ue-.29*Re,x.scale.setScalar(Math.max(.001,W.grip*(1-.48*xe)*(1-qi((xe-.88)/.12)))),q.scale.x=1.02-Qe*.26-le*.6+.13*oe,l.children.forEach(Pe=>{Pe.form?.mode===3&&(Pe.visible=!V)}),W.peek!=null){let Pe=W.peek,tt=qi((Pe-.12)/1.12)*(1-qi((Pe-3.01)/1.14)),Pt=fo=>Math.exp(-Math.pow((Pe-fo)/.108,2)),Ki=Pt(1.72)+Pt(2.2),Ka=4.1,ec=-.82,tc=Ka*at(.441)-ec*ke(.441);if(l.position.lerp(new U(-tc*ke(_e),ec*at(.441)+Ka*ke(.441)-1.45,tc*at(_e)),tt),l.rotation.y+=Math.atan2(ke(-_e-l.rotation.y),at(-_e-l.rotation.y))*tt,l.scale.setScalar(1+tt*1.16),f.rotation.x=-.25*tt,f.position.y+=tt*(.04*Ki-.24+.028*ke(5*Pe)),p.rotation.y*=1-tt,p.rotation.z+=tt*(.1+.065*ke(4*Pe)),p.rotation.x+=.09*tt,q.visible=tt<.06,tt>.28){E.visible=x.visible=!1;for(let fo of v)fo.visible=!0}let Si=v[1],Rr=qi((Pe-.88)/.54)*(1-qi((Pe-2.42)/.52));Si.rotation.x+=(-2.52+.92*Ki-Si.rotation.x)*Rr,Si.rotation.z+=(.88+.12*Ki-Si.rotation.z)*Rr,Si.position.z+=Rr*(30+25*Ki),Si.scale.y+=.28*Rr+.16*Ki}else l.scale.setScalar(1),f.rotation.x=0;return W}return{scene:l,unit:u,tick:Ee,joints:h,attach:z,anchor(F){return T.set(0,312,0).applyMatrix4(p.matrixWorld).applyMatrix4(s),{front:o.elements[2]*l.position.x+o.elements[10]*l.position.z>.22,x:.5+T.x/F,y:.5-T.y/F*852/736,r:1.03/F,h:1.31/F}}}}var ht,ke,at,Gn,rl,nl,e1,ks,Vn,il,st,Er,qi,Sa=on(()=>{pn();ht=Math.PI,{sin:ke,cos:at,abs:Gn,pow:rl}=Math,nl=16755142,e1=16741538,ks=16770444,Vn=1060458,il=(r,e)=>Math.sign(r)*rl(Gn(r),e),st=r=>Math.max(0,Math.min(r,1)),Er=(r,e,t,n=t)=>Math.exp(-((r/t)**2+(e/n)**2)),qi=r=>(r=st(r),r*r*(3-2*r))});var ly,hy,dy,uy,fy,py,my,sl=on(()=>{Sa();({sin:ly,cos:hy,PI:dy,abs:uy,min:fy,max:py,exp:my}=Math)});function ol(r,e,t){let n=Sr[r].length,i=Sr[r].beads.length,s=t===2,o=[0,.946,.815,.883,.946][e]+(t===3?.075:t===2?-.014:-.045),a=t===3?-.36:s?-.53:-.27,h=Ta(Ds(o),-Ea(o),0),c=Ta(Ea(o)*Ds(a),Ds(o)*Ds(a),Ea(a)),l=(s?.373:t===3?.305:.381)*r/1.5;class f extends kt{constructor(v){super(),this.end=h.clone().multiplyScalar(v),this.arcLengthDivisions=768}getPoint(v,_=Ta()){let C=1-Math.abs(1-2*v),M=1-C,T=C*(C*(3-2*C)+1.17*M*M),y=3*C*M*(C+.56*M)*(v<.5?-1:1);return _.copy(this.end).multiplyScalar(T).addScaledVector(c,l*y)}}let d=.18,u=n/2;for(let E=0;E<23;E++){let v=(d+u)/2;new f(v).getLength()<n?d=v:u=v}let p=new f((d+u)/2),m=Array.from({length:i},(E,v)=>p.getPointAt((.5+v/i)%1));return{line:p,balls:m,at:E=>m[(i+3*E)%i],tangent:E=>p.getTangentAt(.5+3*E/i)}}var by,Ds,Ea,_y,wy,Sy,Ta,Wi,al=on(()=>{pn();sl();_a();({PI:by,sin:Ds,cos:Ea,max:_y,min:wy}=Math),Sy=new hn(.024,16,12),Ta=(...r)=>new U(...r);Wi=[[0,1.012,1.087,1.175],[.2,1.005,1.08,1.176],[.4,1.055,1.146,1.267],[.6,1.157,1.239,1.36],[.8,1.301,1.366,1.454],[1,1.473,1.534,1.607]]});function Xi(r,e,t,n=t1){let i=new Oi(e,null);return i.userData=n,i.position.copy(t),r.add(i),i}function Aa(r,e,t,n,i,s,o,a){let h=Xi(r,new yr(t,n,10,40).scale(1,o,1),e,a);return h.rotation.set(0,i,s),h}function n1(r){let e=[],t=new Set,n=[];for(let i of r){let s=i.geometry.attributes.position;for(let o=0;o<s.count;o++)n.push(_t().fromBufferAttribute(s,o))}for(let i=0;i<150;i++){let s=i*2.399963,o=1-2*(i+.5)/150,a=Math.sqrt(1-o*o),h=_t(a*Math.cos(s),o,a*Math.sin(s)),c=-1/0,l;for(let f of n){let d=h.dot(f);d>c&&(c=d,l=f)}t.has(l)||(t.add(l),e.push(l))}return e}function cl(r){let e=new bt,t=new bt,n=new bt,i=new Ls,s=r.length;Aa(e,_t(.457,1.065,.008),.069,.028,.25,0,1,{color:[.36,.83,.96,.73],metal:.25,rough:.15}),Aa(e,_t(.527,1.128,.009),.057,.012,.88,-.69,1.55),e.add(t),t.position.set(.58,1.197,0),t.add(n),Xi(t,new Gi(.075,.049,.05,3,.019),_t(.017,.005,0)).rotation.z=.25;let{line:o,balls:a}=ol(1.5,4,s),h=s===1?[0]:s===2?[1,-1]:[1,0,-1],c=s===1?[0]:s===2?[.65,-.55]:[.81,0,-.65],l=1/a.length;Xi(n,new fn(o,144,.0075,10),_t());let f=new hn(.024,14,10),d=h.map((g,E)=>.5+g*(s===2?4:3)*l+(r[E].mount.chainEndEyeCenter?0:.5*l));Xi(n,$c(a.map((g,E)=>{let v=.5+E*l;for(let _ of d)Math.abs(v-_-Math.round(v-_))<.51*l&&!r[d.indexOf(_)].mount.chainEndEyeCenter&&(v+=Math.sign(v-_-Math.round(v-_))*.003);return f.clone().translate(...o.getPointAt(v%1).toArray())})),_t());let u=r.map(({mount:g,parts:E,sku:v},_)=>{let C=h[_],M=d[_],T=new bt,y=new bt,w=new bt;T.position.copy(o.getPointAt(M)),n.add(T),T.add(y),y.add(w);let A=g.bodyToStudy,b=_t(...g.chainEndEyeAxis||g.eyeAxis),R=_t(...g.chainEndEyeCenter||g.eye);w.scale.setScalar(A),w.position.copy(R).multiplyScalar(-A);let S=E.filter(ne=>ne.name==="Body");for(let ne of E)(ne.name!=="JumpRing"||g.chainEndEyeCenter)&&Xi(w,ne.geometry,_t(),ne.material);let H=!g.chainEndEyeCenter;H?y.position.y=-(g.innerRadius*A-.008):(Aa(y,_t(),96e-5*A,23e-5*A,0,0,1).quaternion.setFromUnitVectors(_t(0,0,1),b),y.position.y=-.054,Xi(y,new hn(.014,12,8).scale(1,1.42,1),_t(0,.025,0)));let B=new un;for(let ne of S)ne.geometry.computeBoundingBox(),B.union(ne.geometry.boundingBox);let q=(g.bodyCOM?_t(...g.bodyCOM):B.getCenter(_t())).sub(R).multiplyScalar(A),L=H?-Math.atan2(q.x,-q.y):0,D=o.getTangentAt(M),P=H?Math.atan2(D.x,D.z)-Math.atan2(b.x,b.z):0,Y={10:[.6,0],11:[.6,0],12:[.6,0],13:[.74,0],14:[.26,.93],15:[.74,.62],16:[.43,.34],18:[-.72,-.34],20:[.74,0],21:[.6,0],23:[.89,.34],24:[.43,.62],25:[.43,0],26:[.6,0],28:[.6,0]}[v.slice(3)]||[.24,0],X=v==="AC-15"?.71*C:v==="AC-18"&&!C?1.1:v==="AC-24"&&!C?.4:0,G=(H?P:v==="AC-18"?.46:0)+(s===1?Y[1]:X),O=s===1?Y[0]:v==="AC-24"&&C<0?-.25:c[_];return T.rotation.set(-O,G,0,"XYZ"),{sku:v,slot:C,hinge:T,g:y,body:w,lean:O,yaw:G,center:L,com:q,axis:b,pivot:R,seat:M,weight:v==="AC-12"?2:v==="AC-11"?1:0,points:n1(S),anchor:T.position.clone(),direct:H}});i.configure(u.map(g=>({...g,body:{position:g.com.clone().add(_t(-.057,.021,0))}})),3,0);for(let[g,E]of u.entries()){let v=i.loads[g];v.damping*=E.weight===2?.95:E.weight===1?1.12:1,v.gravity*=1-.035*E.weight}let p=_t();function m(g,E){g.body.updateWorldMatrix(!0,!1);let v=g.body.matrixWorld,_=Math.cos(E),C=Math.sin(E),M=[1/0,1/0,1/0,1/0,1/0],T=v.elements[14]-v.elements[6]*.015<0?-1:1,y=0,w=0;for(let A of g.points){let{x:b,y:R,z:S}=p.copy(A).applyMatrix4(v),H=S*T;M[0]=Math.min(M[0],b-Wi[0][1]),M[1]=Math.min(M[1],b+.4*R-Wi[2][1]),M[2]=Math.min(M[2],b+.6*H-Wi[0][2]),M[3]=Math.min(M[3],b+.4*R+.6*H-Wi[2][2]),M[4]=Math.min(M[4],b+H-Wi[0][3]);let B=_*b+C*S;y=Math.max(y,Math.abs(.97437*B+.22495*(R-.23))),w=Math.max(w,.22495*B-.97437*(R-.23))}return{gap:Math.max(...M),extent:y,bottom:w}}function x(g){let E=Math.atan2(Math.sin(mn)*Math.cos(g),Math.cos(mn));t.rotation.y=Ns(i.axes[1].q,-.19,.19);let v=Ns(i.axes[0].q+.115*(E-mn),-.055,s===1?.045:.076);n.rotation.z=v;for(let[_,C]of u.entries()){let M=Ns(i.axes[_+2].q,-.14,.14);C.hinge.rotation.set(-C.lean,C.yaw,0,"XYZ"),C.g.rotation.z=C.center+.14+.48*E-v*.88+M,s===3&&C.slot===0&&(C.g.rotation.z+=.1);let T=m(C,g);for(let y=0;y<13&&T.gap<.009;y++)C.g.rotation.z+=Ns((.013-T.gap)*1.9,.012,.135),T=m(C,g);C.result=T}e.updateMatrixWorld(!0)}return{frame:e,rig:i,drops:u,pose:x}}var _t,Ns,t1,ll=on(()=>{pn();Ma();Jc();_a();al();_t=(...r)=>new U(...r),Ns=(r,e,t)=>Math.max(e,Math.min(r,t)),t1={color:[.88,.91,.96,1],metal:1,rough:.23}});async function hl(r,e){let t=new DataView(e),n=t.getUint32(12,!0);if(t.getUint32(0,!0)!==1179937895||t.getUint32(4,!0)!==2||t.getUint32(8,!0)!==e.byteLength)throw Error("Invalid GLB");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n))),s=28+n;if(i.extras?.sku!==r||!i.extras.mount||i.buffers.length!==1||i.buffers[0].uri)throw Error("Unexpected SKU");function o(l){let f=i.bufferViews[l];if(f.buffer||f.byteStride)throw Error("Unexpected view");return[s+(f.byteOffset||0),f.byteLength]}function a(l){let f=i.accessors[l],d={SCALAR:1,VEC2:2,VEC3:3}[f.type],u={5123:Uint16Array,5126:Float32Array}[f.componentType];if(!u||!d)throw Error("Unexpected attribute");return new Bt(new u(e,o(f.bufferView)[0]+(f.byteOffset||0),f.count*d),d)}let h=await Promise.all((i.images||[]).map(async l=>{if(l.uri||l.mimeType!=="image/png")throw Error("Embedded PNG only");let f=new Image,d=new Uint8Array(e,...o(l.bufferView)),u="";for(let p=0;p<d.length;p+=8192)u+=String.fromCharCode(...d.subarray(p,p+8192));return await new Promise((p,m)=>{f.onload=p,f.onerror=()=>m(Error("Invalid embedded print")),f.src="data:image/png;base64,"+btoa(u)}),f})),c=[];for(let l of i.nodes)if(l.mesh!==void 0){if(l.matrix||l.translation||l.rotation||l.scale)throw Error("Review anchor transform");for(let f of i.meshes[l.mesh].primitives){let d=new lt,u=f.attributes;d.setAttribute("position",a(u.POSITION)),d.setAttribute("normal",a(u.NORMAL)),u.TEXCOORD_0!==void 0&&d.setAttribute("uv",a(u.TEXCOORD_0)),d.setIndex(a(f.indices));let p=i.materials[f.material],m=p.pbrMetallicRoughness,x=m.baseColorTexture,E={color:(m.baseColorFactor||[1,1,1,1]).map((v,_)=>_===3?v:Math.pow(v,1/2.2)),metal:m.metallicFactor??1,rough:m.roughnessFactor??1,image:x&&h[i.textures[x.index].source],pearl:!!p.extensions?.KHR_materials_iridescence,soft:!!p.extensions?.KHR_materials_sheen};c.push({name:l.name,geometry:d,material:E})}}if(!c.some(l=>l.name==="Body"))throw Error("Missing body");return{sku:r,parts:c,mount:i.extras.mount}}var dl=on(()=>{pn()});var ul={};vd(ul,{studio:()=>i1});function i1({gl:r,W:e,program:t,a:n,b:i,output:s,transfer:o,pressPose:a}){let h=r.createProgram(),c={},l=new Map,f=new ze,d=new ze;function u(R,S){let H=r.createShader(R);if(r.shaderSource(H,`#version 300 es
precision highp float;
`+S),r.compileShader(H),!r.getShaderParameter(H,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(H));r.attachShader(h,H),r.deleteShader(H)}if(u(r.VERTEX_SHADER,`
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
 }`),r.linkProgram(h),!r.getProgramParameter(h,r.LINK_STATUS))throw Error(r.getProgramInfoLog(h));for(let R of["world","normal","lean","turn","shift","pigment","surface","printOn","printTex"])c[R]=r.getUniformLocation(h,R);let p=r.createFramebuffer(),m=r.createRenderbuffer();r.bindRenderbuffer(r.RENDERBUFFER,m),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,e,e),r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i.tex,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,m);let x=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;if(r.bindFramebuffer(r.FRAMEBUFFER,null),!x)throw Error("Incomplete overlay");let g={fb:p};function E(R){let S=R.geometry,H=r.createVertexArray(),B=[];r.bindVertexArray(H);function q(X,G){let O=r.createBuffer();B.push(O),r.bindBuffer(X,O),r.bufferData(X,G.array,r.STATIC_DRAW)}for(let[X,G]of[S.attributes.position,S.attributes.normal,S.attributes.uv].entries())G&&(q(r.ARRAY_BUFFER,G),r.vertexAttribPointer(X,G.itemSize,r.FLOAT,!1,0,0),r.enableVertexAttribArray(X));S.index||S.setIndex(Array.from({length:S.attributes.position.count},(X,G)=>G)),q(r.ELEMENT_ARRAY_BUFFER,S.index);let L,{image:D}=R.userData;D&&(L=r.createTexture(),r.bindTexture(r.TEXTURE_2D,L),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,D),r.generateMipmap(r.TEXTURE_2D));let P=S.index.array instanceof Uint32Array?r.UNSIGNED_INT:r.UNSIGNED_SHORT,Y={vao:H,buffers:B,tex:L,type:P,count:S.index.count};return l.set(S,Y),Y}let v=new Map,_,C,M,T;function y(){_?.rig.rest(),C=M=T=null}function w(){for(let R of l.values())r.deleteVertexArray(R.vao),R.buffers.forEach(S=>r.deleteBuffer(S)),R.tex&&r.deleteTexture(R.tex);l.clear()}async function A(R){let S=await Promise.all(R.filter(Boolean).map(async B=>{if(v.has(B))return v.get(B);let q=await fetch(new URL("./models/"+B+".glb",import.meta.url));if(!q.ok)throw Error(B);return hl(B,await q.arrayBuffer())})),H=cl(S);return v=new Map(S.map(B=>[B.sku,B])),H}function b(R,S,H,B,q){let L=performance.now(),D=R.rig;_!==R&&(w(),y(),_=R);let P=a(B),Y=P?.[3]||0,X=[H,...P||[]].join(",");if(C!=null&&!q&&L-M<450){let j=Math.atan2(Math.sin(H-C),Math.cos(H-C));if((j||Y!==T?.finger)&&D.push(j,(Y-(T?.finger||0))*5),!D.moving&&T?.signature===X){M=L;return}D.advance((L-M)/1e3,R.drops.length,1.5,3)}else{if(!D.moving&&T?.signature===X)return;D.rest()}C=H,M=L,T={signature:X,finger:Y},R.pose(H);let G=Math.cos(H),O=Math.sin(H),ne=Math.round(e*.216*G),Z=-Math.round(e*.105);try{let K=function(ve){let ce=l.get(ve.geometry)||E(ve),ye=ve.userData;r.bindVertexArray(ce.vao),r.uniform4fv(c.pigment,ye.color),r.uniform4f(c.surface,ye.metal,ye.rough,+!!ye.pearl,+!!ye.soft),r.uniform1i(c.printOn,+!!ce.tex),ce.tex&&r.bindTexture(r.TEXTURE_2D,ce.tex),r.uniformMatrix4fv(c.world,!1,ve.matrixWorld.elements),r.uniformMatrix3fv(c.normal,!1,f.getNormalMatrix(ve.matrixWorld).elements);let Se=()=>r.drawElements(r.TRIANGLES,ce.count,ce.type,0);ye.color[3]>=1?Se():(r.colorMask(!1,!1,!1,!1),Se(),r.colorMask(!0,!0,!0,!0),r.depthFunc(r.EQUAL),r.enable(r.BLEND),r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),Se(),r.disable(r.BLEND),r.depthFunc(r.LESS))};r.bindFramebuffer(r.FRAMEBUFFER,p),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.bindFramebuffer(r.READ_FRAMEBUFFER,n.fb),r.blitFramebuffer(0,0,e,e,-ne,-Z,e-ne,e-Z,r.DEPTH_BUFFER_BIT,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,p),r.useProgram(h),r.uniformMatrix3fv(c.lean,!1,(P?d.fromArray(P):d.identity()).elements),r.uniform2f(c.turn,G,O),r.uniform2f(c.shift,3*ne/e,3*Z/e),r.activeTexture(r.TEXTURE4),r.uniform1i(c.printTex,4);let j=[];R.frame.traverseVisible(ve=>{if(ve.isMesh)if(ve.userData.color[3]>=1)K(ve);else{let ce=ve.matrixWorld.elements;j.push({m:ve,z:ce[14]*G-ce[12]*O})}}),j.sort((ve,ce)=>ve.z-ce.z).forEach(ve=>K(ve.m)),o(g,null),S.width!==e&&(S.width=S.height=e);let ae=S.getContext("2d");ae.clearRect(0,0,e,e),ae.drawImage(s,0,0),S.dataset.shift=ne*100/e,S.style.transform="translate("+ne*100/e+"%,"+-100*Z/e+"%)",S.dataset.dy=-100*Z/e}finally{r.disable(r.BLEND),r.depthFunc(r.LESS),r.colorMask(!0,!0,!0,!0),r.bindVertexArray(null),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,i.tex),r.bindFramebuffer(r.FRAMEBUFFER,null),r.useProgram(t)}}return{load:A,project:b,pause:y,clear(){y(),w(),v.clear(),_=null}}}var fl=on(()=>{pn();ll();dl()});var er=r=>r.getAttribute("aria-pressed")==="true",po=()=>performance.now();function xd(r,e){let t=e.querySelector(".shop");if(t?.open)if(r.matches(".station button,.types button")){if(!er(r))return()=>er(r)&&"tab"}else if(r.matches(".accessory-tabs button")){if(r.tabIndex!==0)return()=>r.tabIndex===0&&"tab"}else if(r.matches(".pedestal")){let n=e.querySelector(r.dataset.kind?".more":"#detail");if(n.hidden)return()=>!n.hidden&&"tab"}else if(r.matches(".prev,.next,#left,#right")){let n=e.querySelector(r.matches(".prev,.next")?"#ref":"#model"),i=n.textContent;return()=>i!==n.textContent&&"tab"}else{if(r.matches("#turn"))return()=>"tab";if(r.matches("#close"))return()=>!t.open&&"off";if(r.matches("#back,.return")){let n=e.querySelector(".more:not([hidden]),#detail:not([hidden]):not(.returning)");if(n)return()=>(n.hidden||n.classList.contains("returning"))&&"tab"}}}function Md(r,e){if(e.host?.hasAttribute("data-pp-shop"))return xd(r,e);if(r.matches(".pp-settings"))return()=>document.documentElement.classList.contains("pp-panel-open")&&"tab";if(r.matches("[data-nav]")){let n=r.closest("dialog");return()=>n.open?!r.isConnected&&"tab":"off"}if(r.matches(".pp-shop-key"))return()=>r.getAttribute("aria-expanded")==="true"&&"on";if(r.matches("#family [data-act]")){let n=r.dataset.act;if(["join","like","interested","visited"].includes(n)){let i=er(r);return()=>(!r.isConnected||i!==er(r))&&"tab"}if(["add","edit","delete"].includes(n))return()=>document.querySelector("dialog.sheet[open]")&&"tab"}if(r.matches("dialog.sheet [type=button]")){let n=r.closest("dialog");return()=>!n.open&&"tab"}if(r.matches(".bubble,[data-jump]")){let n=document.querySelector("#family nav [aria-pressed=true]");if(n)return()=>!er(n)&&"tab"}if(r.matches(".device .close")&&!r.closest(".returning"))return()=>document.querySelector(".viewer.returning")&&"off";if(r.matches(".lcd-wallet button")){let n=r.closest(".lcd-wallet");return()=>n.hidden&&"menu"}}function nc(r){let e=new WeakMap,t=-1/0;function n(s){if(!s)return;let o=po();if(o-t<58)return;let a=o-t<220?.47:.72;t=o,r(s,a)}function i(s){if(!s.isTrusted||s.type==="pointerup"&&!s.isPrimary)return;let o=s.composedPath()[0],a=o.closest?.("button");if(s.type==="pointerup"&&o.closest?.(".touch-room")){let h=document.querySelector(".lcd-menu"),c=h.classList.contains("shown");e.set(s,()=>c!==h.classList.contains("shown")&&"menu");return}if(!(!a||a.disabled)&&s.type==="click"){let h=Md(a,a.getRootNode());h&&e.set(s,h)}}for(let s of["click","pointerup"])document.addEventListener(s,i,!0),document.addEventListener(s,o=>{let a=e.get(o);a&&n(a())});return document.addEventListener("keydown",s=>{if(!s.isTrusted||s.repeat||!["ArrowLeft","ArrowRight","Home","End"].includes(s.key))return;let o=s.composedPath()[0];if(o.matches?.(".accessory-tabs button")&&o.tabIndex===0){let a=po();setTimeout(()=>{o.isConnected&&o.tabIndex!==0&&po()-a<100&&n("tab")},0)}},!0),n}var ic="./l02-GDURGLU2.wav";var Ir={select_down:[0,3216],select_up:[3216,3936],select_edge_down:[7152,3216],select_edge_up:[10368,3936],enter_down:[14304,3216],enter_up:[17520,5136],enter_edge_down:[22656,3216],enter_edge_up:[25872,5136],back_down:[31008,3216],back_up:[34224,4272],back_edge_down:[38496,3216],back_edge_up:[41712,4272],boot:[45984,27360],menu:[73344,3840],paper:[77184,14640],voice:[91824,20448],on:[112272,5760],off:[118032,5328],tab:[123360,3744]};var lc="postchi.preview.effects.v1",_d=["select","enter","back"],Ln=!0,Qn=35;function wd(){try{let r=JSON.parse(localStorage.getItem(lc));typeof r?.enabled=="boolean"&&(Ln=r.enabled),Number.isInteger(r?.volume)&&r.volume>=0&&r.volume<=100&&(Qn=r.volume)}catch{}}wd();var ot,Kn,nr,go,hc,Zr=0,rc=!1,tr=null,jn=null,sc=-1,oc=-1/0,ac=-1/0,mo=new Map,kr=new Set,vo=()=>window.AudioContext||window.webkitAudioContext,Ei=()=>Ln&&Qn>0&&!document.hidden;function dc(){go||nr||!Ln||!vo()||(go=fetch(new URL(ic,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(r=>{if(!r||r.byteLength!==44+2*(Ir.tab[0]+Ir.tab[1]))return;let e=new DataView(r);e.getUint32(0)!==1380533830||e.getUint32(8)!==1463899717||e.getUint32(36)!==1684108385||e.getUint32(24,!0)!==48e3||e.getUint16(20,!0)!==1||e.getUint16(22,!0)!==1||e.getUint16(34,!0)!==16||(nr=new DataView(r,44))}).catch(()=>{}))}function Sd(r){if(!mo.has(r)){let[e,t]=Ir[r],n=ot.createBuffer(1,t,48e3),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=nr.getInt16((e+s)*2,!0)/32768;mo.set(r,n)}return mo.get(r)}function Pr(){if(!(!Ei()||!vo()))try{if(!ot||ot.state==="closed"){let r=vo();ot=new r,Kn=ot.createGain(),Kn.gain.value=Qn/100,Kn.connect(ot.destination),ot.onstatechange=()=>{(ot.state==="interrupted"||ot.state==="closed")&&Dr()}}ot.state!=="running"&&(hc=ot.resume()?.catch(()=>{}))}catch{}}function uc(r=!1){for(let e of kr)try{let t=ot.currentTime;r||e.g.gain.setTargetAtTime(0,t,.002),e.s.stop(r?0:t+.011)}catch{}kr.clear()}function Dr(){Zr++,jn=null,tr=null,uc(!0)}function Mn(r,e=1,t=0,n=!1){if(!Ei()||!ot||!Kn)return!1;if(n||Zr++,!nr||ot.state!=="running"){let i=Zr,s=performance.now();return Promise.all([go,hc]).then(()=>{i===Zr&&Ei()&&nr&&ot.state==="running"&&performance.now()-s<160&&cc(r,e,t,n)}).catch(()=>{}),!0}return cc(r,e,t,n)}function cc(r,e,t,n){try{let i=Sd(r);n||uc();let s=ot.createBufferSource(),o=ot.createGain(),a={s,g:o};return s.buffer=i,o.gain.value=e,s.connect(o),o.connect(Kn),s.onended=()=>{kr.delete(a),s.disconnect(),o.disconnect()},s.start(ot.currentTime+t),kr.add(a),!0}catch{return!1}}var Lr,Ve={ui(r,e="tab"){r.isTrusted&&Lr?.(e)},get enabled(){return Ln},get volume(){return Qn},configure(r,e){Ln=r,Qn=Math.max(0,Math.min(100,Math.round(e)||0));try{localStorage.setItem(lc,JSON.stringify({enabled:Ln,volume:Qn}))}catch{}Ei()||Dr();try{Kn&&Kn.gain.setTargetAtTime(Ln?Qn/100:0,ot.currentTime,.005),Ln&&(dc(),Pr())}catch{}},begin(r,e,t){if(!Ei())return;Pr();let n=performance.now(),i=r===sc&&n-oc<240?.63:1;oc=n,sc=r;let s=_d[r]+(Math.hypot(e,t)>.6?"_edge":""),o=Mn(s+"_down",i);tr={key:s,scale:i,started:o,time:ot?.currentTime||0}},end(r,e){let t=tr;if(tr=null,!r||!t)return;Pr();let n=(ot?.currentTime||0)-t.time,i=t.started?Math.max(0,(e?.027:.096)-n):0;Mn(t.key+"_up",t.scale,i,t.started&&n<.067)},cancel(){tr=null},menu(){Mn("menu")},toggle(r){Mn(r?"on":"off")},paper(){Mn("paper")},hello(){let r=performance.now();r-ac>=2200&&Mn("voice",.76,.205,!0)&&(ac=r)}};function fc(){try{dc()}catch{}let r=a=>{a.isTrusted&&!a.repeat&&(a.type!=="pointerup"||a.isPrimary)&&Pr()};for(let a of["pointerup","touchend","keydown","click"])document.addEventListener(a,r,{capture:!0,passive:!0});Lr=nc(Mn);let e=new WeakSet,t=new WeakMap,n=document.querySelectorAll("header .switch a"),i=()=>document.querySelector("dialog.device.playing[open]");for(let a of["click","pointerup"])document.addEventListener(a,h=>{if(!h.isTrusted||!Ei()||!h.target.closest)return;let c=h.target.closest("header .switch a");c&&a==="click"?jn=c.getAttribute("aria-current")==="true"?null:{a:c,at:performance.now()}:h.target.closest('#family nav button[aria-pressed="false"]')&&a==="click"?e.add(h):a==="click"&&h.target.closest(".inspect")&&document.querySelector(".stage.open")?t.set(h,location.hash):h.target.closest(".inspect,.stage")&&!i()&&e.add(h)},!0),document.addEventListener(a,h=>{if(t.has(h)&&t.get(h)!==location.hash&&Lr(location.hash==="#cat"?"on":"off"),!e.has(h))return;let c=h.target.closest("#family nav button");if(c){c.getAttribute("aria-pressed")==="true"&&Mn("tab");return}i()&&(rc?Lr("on"):rc=Mn("boot"))});let s=new MutationObserver(()=>{!jn||jn.a.getAttribute("aria-current")!=="true"||(performance.now()-jn.at<1800&&Ve.toggle(jn.a.hash==="#room"),jn=null)});n.forEach(a=>s.observe(a,{attributes:!0,attributeFilter:["aria-current"]}));function o(){Dr();try{ot?.suspend()?.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),window.addEventListener("pagehide",o),window.addEventListener("blur",Dr)}var pc=`/* Inherit the original wallet's grid, ink, header, rhythm and back control. */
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
`;var Td={mail:["M0 3h17v1H0ZM0 4h1v1H0ZM16 4h1v1H16ZM0 5h3v1H0ZM14 5h3v1H14ZM0 6h4v1H0ZM13 6h4v1H13ZM0 7h1v1H0ZM3 7h3v1H3ZM11 7h3v1H11ZM16 7h1v1H16ZM0 8h1v1H0ZM4 8h3v1H4ZM10 8h3v1H10ZM16 8h1v1H16ZM0 9h1v1H0ZM6 9h2v1H6ZM9 9h2v1H9ZM16 9h1v1H16ZM0 10h1v1H0ZM7 10h3v1H7ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM16 12h1v1H16ZM0 13h1v1H0ZM16 13h1v1H16ZM0 14h17v1H0Z","M0 3h17v1H0ZM0 4h17v1H0ZM0 5h1v1H0ZM3 5h11v1H3ZM16 5h1v1H16ZM0 6h1v1H0ZM4 6h9v1H4ZM16 6h1v1H16ZM0 7h3v1H0ZM6 7h5v1H6ZM14 7h3v1H14ZM0 8h4v1H0ZM7 8h3v1H7ZM13 8h4v1H13ZM0 9h6v1H0ZM8 9h1v1H8ZM11 9h6v1H11ZM0 10h7v1H0ZM10 10h7v1H10ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h17v1H0ZM0 13h17v1H0ZM0 14h17v1H0Z"],book:["M0 2h5v1H0ZM12 2h5v1H12ZM0 3h1v1H0ZM5 3h3v1H5ZM9 3h3v1H9ZM16 3h1v1H16ZM0 4h1v1H0ZM8 4h1v1H8ZM16 4h1v1H16ZM0 5h1v1H0ZM8 5h1v1H8ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h1v1H0ZM8 7h1v1H8ZM16 7h1v1H16ZM0 8h1v1H0ZM8 8h1v1H8ZM16 8h1v1H16ZM0 9h1v1H0ZM8 9h1v1H8ZM16 9h1v1H16ZM0 10h1v1H0ZM8 10h1v1H8ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM8 12h1v1H8ZM16 12h1v1H16ZM0 13h5v1H0ZM8 13h1v1H8ZM12 13h5v1H12ZM5 14h7v1H5ZM8 15h1v1H8Z","M0 2h5v1H0ZM12 2h5v1H12ZM0 3h8v1H0ZM9 3h8v1H9ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h8v1H0ZM9 5h8v1H9ZM0 6h8v1H0ZM9 6h8v1H9ZM0 7h8v1H0ZM9 7h8v1H9ZM0 8h8v1H0ZM9 8h8v1H9ZM0 9h8v1H0ZM9 9h8v1H9ZM0 10h8v1H0ZM9 10h8v1H9ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h8v1H0ZM9 12h8v1H9ZM0 13h8v1H0ZM9 13h8v1H9ZM5 14h7v1H5ZM8 15h1v1H8Z"],heart:["M2 2h4v1H2ZM11 2h4v1H11ZM1 3h1v1H1ZM5 3h2v1H5ZM10 3h2v1H10ZM15 3h1v1H15ZM0 4h1v1H0ZM6 4h2v1H6ZM9 4h2v1H9ZM16 4h1v1H16ZM0 5h1v1H0ZM7 5h3v1H7ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h2v1H0ZM15 7h2v1H15ZM1 8h2v1H1ZM14 8h2v1H14ZM2 9h2v1H2ZM13 9h2v1H13ZM3 10h2v1H3ZM12 10h2v1H12ZM4 11h2v1H4ZM11 11h2v1H11ZM5 12h2v1H5ZM10 12h2v1H10ZM6 13h2v1H6ZM9 13h2v1H9ZM7 14h3v1H7ZM8 15h1v1H8Z","M2 2h4v1H2ZM11 2h4v1H11ZM1 3h6v1H1ZM10 3h6v1H10ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h17v1H0ZM0 6h17v1H0ZM0 7h17v1H0ZM1 8h15v1H1ZM2 9h13v1H2ZM3 10h11v1H3ZM4 11h9v1H4ZM5 12h7v1H5ZM6 13h5v1H6ZM7 14h3v1H7ZM8 15h1v1H8Z"],people:["M2 0h1v1H2ZM14 0h1v1H14ZM1 1h1v1H1ZM15 1h1v1H15ZM0 2h1v1H0ZM4 2h1v1H4ZM12 2h1v1H12ZM16 2h1v1H16ZM0 3h1v1H0ZM3 3h1v1H3ZM7 3h3v1H7ZM13 3h1v1H13ZM16 3h1v1H16ZM0 4h1v1H0ZM3 4h1v1H3ZM6 4h2v1H6ZM9 4h2v1H9ZM13 4h1v1H13ZM16 4h1v1H16ZM0 5h1v1H0ZM3 5h1v1H3ZM6 5h2v1H6ZM9 5h2v1H9ZM13 5h1v1H13ZM16 5h1v1H16ZM0 6h1v1H0ZM3 6h1v1H3ZM7 6h3v1H7ZM13 6h1v1H13ZM16 6h1v1H16ZM0 7h1v1H0ZM4 7h1v1H4ZM8 7h1v1H8ZM12 7h1v1H12ZM16 7h1v1H16ZM1 8h1v1H1ZM8 8h1v1H8ZM15 8h1v1H15ZM2 9h1v1H2ZM7 9h3v1H7ZM14 9h1v1H14ZM7 10h3v1H7ZM6 11h1v1H6ZM10 11h1v1H10ZM6 12h1v1H6ZM10 12h1v1H10ZM5 13h7v1H5ZM5 14h1v1H5ZM11 14h1v1H11ZM5 15h1v1H5ZM11 15h1v1H11ZM4 16h2v1H4ZM11 16h2v1H11Z","M2 0h2v1H2ZM13 0h2v1H13ZM1 1h2v1H1ZM14 1h2v1H14ZM0 2h2v1H0ZM4 2h2v1H4ZM11 2h2v1H11ZM15 2h2v1H15ZM0 3h2v1H0ZM3 3h2v1H3ZM7 3h3v1H7ZM12 3h2v1H12ZM15 3h2v1H15ZM0 4h2v1H0ZM3 4h2v1H3ZM6 4h5v1H6ZM12 4h2v1H12ZM15 4h2v1H15ZM0 5h2v1H0ZM3 5h2v1H3ZM6 5h5v1H6ZM12 5h2v1H12ZM15 5h2v1H15ZM0 6h2v1H0ZM3 6h2v1H3ZM7 6h3v1H7ZM12 6h2v1H12ZM15 6h2v1H15ZM0 7h2v1H0ZM4 7h2v1H4ZM8 7h1v1H8ZM11 7h2v1H11ZM15 7h2v1H15ZM1 8h2v1H1ZM8 8h1v1H8ZM14 8h2v1H14ZM2 9h2v1H2ZM7 9h3v1H7ZM13 9h2v1H13ZM7 10h3v1H7ZM6 11h5v1H6ZM6 12h5v1H6ZM5 13h7v1H5ZM5 14h7v1H5ZM5 15h7v1H5ZM4 16h9v1H4Z"],wallet:["M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h1v1H0ZM15 6h1v1H15ZM0 7h1v1H0ZM15 7h1v1H15ZM0 8h1v1H0ZM10 8h7v1H10ZM0 9h1v1H0ZM10 9h1v1H10ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h1v1H0ZM10 10h1v1H10ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h1v1H0ZM10 11h7v1H10ZM0 12h1v1H0ZM15 12h1v1H15ZM0 13h1v1H0ZM15 13h1v1H15ZM0 14h16v1H0Z","M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h10v1H0ZM16 8h1v1H16ZM0 9h10v1H0ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h10v1H0ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h10v1H0ZM16 11h1v1H16ZM0 12h16v1H0ZM0 13h16v1H0ZM0 14h16v1H0Z"]};function Nr(r){let[e,t]=Td[r];return'<svg aria-hidden="true" viewBox="0 0 17 17" shape-rendering="crispEdges"><path d="'+e+'"/><path d="'+t+'"/></svg>'}var mc=`.playing .turn:has(.lcd-face:not([hidden])) .voice{visibility:hidden}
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
`;var Hd={0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],",":[0,0,0,0,0,0,8,16],p:[0,0,30,17,17,30,16,16],t:[0,8,30,8,8,9,6]};function Ur(r){let e=0,t="";for(let n of r)Hd[n].forEach((i,s)=>{for(let o=0;o<5;o++)i&16>>o&&(t+="M"+(e+o)+" "+s+"h.94v.94h-.94Z")}),e+=n===","?3:6;return'<svg aria-hidden="true" viewBox="0 0 '+(e-1)+' 8" style="width:'+(e-1)+'em"><path d="'+t+'"/></svg>'}function gc(r,e,t,n){let i=document.createElement("style");i.textContent=mc,document.head.append(i);let s=document.createElement("div");s.hidden=!0,s.className="lcd-wallet lcd-face",r.append(s);let o;function a(){s.hidden||(o(),o=null,s.hidden=!0,s.replaceChildren())}function h(){if(!s.hidden)return;s.innerHTML='<div class="purse">'+t("wallet")+'<strong>おさいふ</strong></div><div class="amount" role="status"></div><button type="button" aria-label="メニューに戻る">'+t("back")+"もどる</button>";let c=s.querySelector(".amount"),l=s.querySelector("button");l.onclick=n,s.hidden=!1,o=e(f=>{let d=f.toLocaleString("ja-JP");c.innerHTML=Ur(d)+Ur("pt")+"<span>"+d+" pt</span>"})}return{open:h,close:a,get visible(){return!s.hidden}}}var ei={};var Cd=[{id:1,name:"モコ",view:!0,finish:"cherry"},{id:2,name:"ルナ",invited:!0},{id:3,name:"ソラ",view:!0,finish:"stars"},{id:0,name:"Nebula",owner:!0}],ir=r=>r?.id===0?r.owner===!0:r?.view===!0,ti=Cd.filter(ir),Fr=r=>ti.find(e=>e.id===r)?.finish;var xo=()=>ti.filter(r=>r.id&&!r.owner&&!r.invited&&ir(r)),vc={mail:()=>[{name:"手紙を書く"}],heart:()=>[{name:"撫でる"}],book:()=>[2026,2027].map(r=>({year:r,name:r+"年"})),people:xo};function xc({panel:r,pixel:e,body:t,back:n,proceed:i}){let s=document.createElement("style");s.textContent=pc,document.head.append(s);let o=document.createElement("section");o.className="lcd-picker lcd-face",o.hidden=!0,r.append(o);let a,h,c,l,f,d;function u(){d=f=l=h=null,o.hidden=!0,o.replaceChildren()}function p(v){!h||f||h.length<2||(c=(c+h.length+v)%h.length,m())}function m(){let v=h[c];l.setAttribute("aria-label",v.name),v.year?l.innerHTML='<span class="lcd-year">'+Ur(String(v.year))+"</span><span>年</span>":l.textContent=v.name,o.querySelector(".lcd-position").textContent=v.name+"　"+(c+1)+" / "+h.length}function x(){if(o.hidden||f)return;if(a==="heart"||a==="mail"){i();return}let v=h[c],_=ei[a];if(typeof _!="function"||a==="people"&&!xo().some(T=>T.id===v.id)){n();return}let C=()=>{if(!(f!==C||o.hidden)){if(d=f=null,a==="people"&&!xo().some(T=>T.id===v.id)){n();return}l.focus({preventScroll:!0})}};f=C;let M=a==="people"?{demoId:v.id}:{year:v.year};a==="book"&&(M.onBack=T=>{f===C&&(d=T)},M.resume=()=>{!o.hidden&&!f&&h[c]===v&&x()});try{_({...M,panel:r,restore:C})}catch(T){throw C(),T}}function g([v,_],C){if(!vc[v]||(v==="book"||v==="people")&&typeof ei[v]!="function")return!1;if(a=v,h=vc[a](),!h.length||(c=C===void 0?0:h.findIndex(w=>(w.year??w.id)===C),c<0))return n(),!0;o.dataset.key=a,o.innerHTML='<div class="purse">'+(a==="people"?Nr(a):e(a))+"<strong>"+_+'</strong></div><div class="lcd-options" role="group"></div><button type="button" class="lcd-back" aria-label="メニューに戻る">'+e("back")+'もどる</button><span class="lcd-position" role="status"></span>';let M=o.querySelector(".lcd-options");M.setAttribute("aria-label",_);let T=w=>A=>{o.hidden||f||(A.isTrusted&&Ve.menu(),w())};function y(w,A,b,R){let S=document.createElement("button");return S.type="button",S.className=A,S.setAttribute("aria-label",w),S.onclick=T(b),R&&(S.innerHTML=e(R)),M.append(S),S}return h.length>1&&y("前の候補","lcd-step",()=>p(-1),"back"),l=y(_,"lcd-action",x),h.length>1&&y("次の候補","lcd-step",()=>p(1),"next"),o.querySelector(".lcd-back").onclick=T(n),m(),o.hidden=!1,(C===void 0?t:l).focus({preventScroll:!0}),!0}function E(v){if(f){v===2&&d?.();return}v===2?n():v===0?p(1):x()}return{open:g,close:u,action:E,get visible(){return!o.hidden}}}var Rd={cherry:{floor:[15758455,16767682,16773033],wall:[16772571,15230325,13783127],seat:[3771269,5356462,9498066,16730723],desk:[15306357,16762772,16773862],plant:[2918523,5817750,9098358],shelf:[13524312,16749941]},stars:{floor:[2703240,7445462,9418980],wall:[4675493,5203394,8693225],seat:[12741938,16095303,16762466,4615353],desk:[3692186,6863055,11924474],plant:[3166904,5735647,7260904],shelf:[3163011,6729161]}};function Mc({tile:r,left:e,right:t,shelf:n,couch:i,desk:s,plant:o,group:a,ball:h,tube:c,box:l}){let f=[];function d(g,E,v){g.traverse(({form:_})=>{if(!_)return;let C=v.indexOf(_.col);C>=0&&f.push({form:_,slot:E,index:C,original:_.col})})}d(r,"floor",[16351941,16750278,16756441]);for(let g of[e,t])d(g,"wall",[16767981,15434689,14385595,16760031,14189765,16754644]);d(n,"shelf",[13588376,16755924]),d(i,"seat",[15160727,16082590,16746676,16772538,16744624,16751300,13587357]),d(s,"desk",[14844866,16755418,16767983,15699649,16758486]),d(o,"plant",[11573990,9476325,9073100]);let u=a(n,-.27,2.07,0);for(let g of[-1,1])h(u,g*.17,.15,0,.17,.16,.17,15216200,.64),c(u,[[g*.17,.27,0],[g*.13,.46,0],[0,.62,0]],.024,2386262);h(u,.16,.58,0,.19,.075,.044,3250529).rotation.z=-.3;let p=a(n,-.25,2.07,0);for(let g of[-1,1])l(p,.13*g,.18,0,.056,.42,.06,16760667).rotation.z=.65*g;let m=a(p,0,.48,0);m.rotation.z=-.46,l(m,0,0,0,.83,.23,.24,16770477,.08),l(m,-.39,0,0,.16,.31,.31,2640531,.07),l(m,.48,0,0,.2,.13,.14,4215450,.04);let x=a(e,-.06,2.66,.16);for(let g=0;g<4;g++)l(x,0,0,0,.49,.065,.065,16764239,.025).rotation.z=g*Math.PI/4;return g=>{let E=Rd[g];u.visible=g==="cherry",p.visible=x.visible=g==="stars";for(let{form:v,slot:_,index:C,original:M}of f){let T=E?.[_];v.base=T?T[C%T.length]:M}}}var Ti={mail:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h6v1H0ZM10 5h6v1H10ZM0 6h2v1H0ZM3 6h4v1H3ZM9 6h4v1H9ZM14 6h2v1H14ZM0 7h2v1H0ZM5 7h6v1H5ZM14 7h2v1H14ZM0 8h2v1H0ZM6 8h4v1H6ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM14 10h2v1H14ZM0 11h2v1H0ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M2 4h20v1H2ZM1 5h22v1H1ZM1 6h5v1H1ZM18 6h5v1H18ZM1 7h2v1H1ZM4 7h3v1H4ZM17 7h3v1H17ZM21 7h2v1H21ZM1 8h2v1H1ZM5 8h4v1H5ZM15 8h4v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM6 9h4v1H6ZM14 9h4v1H14ZM21 9h2v1H21ZM1 10h2v1H1ZM8 10h3v1H8ZM13 10h3v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM9 11h6v1H9ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM21 13h2v1H21ZM1 14h2v1H1ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h2v1H1ZM21 17h2v1H21ZM1 18h22v1H1ZM2 19h20v1H2Z",name:"お手紙",line:"M2 4H22V20H2ZM2 5L12 13 22 5"},home:{16:"M6 1h4v1H6ZM5 2h6v1H5ZM4 3h3v1H4ZM9 3h3v1H9ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM12 6h3v1H12ZM0 7h4v1H0ZM12 7h4v1H12ZM0 8h4v1H0ZM12 8h4v1H12ZM2 9h2v1H2ZM6 9h4v1H6ZM12 9h2v1H12ZM2 10h2v1H2ZM6 10h4v1H6ZM12 10h2v1H12ZM2 11h2v1H2ZM6 11h4v1H6ZM12 11h2v1H12ZM2 12h2v1H2ZM6 12h4v1H6ZM12 12h2v1H12ZM2 13h12v1H2ZM2 14h12v1H2Z",24:"M10 2h4v1H10ZM9 3h6v1H9ZM8 4h3v1H8ZM13 4h3v1H13ZM7 5h3v1H7ZM14 5h3v1H14ZM5 6h4v1H5ZM15 6h4v1H15ZM4 7h4v1H4ZM16 7h4v1H16ZM3 8h3v1H3ZM18 8h3v1H18ZM2 9h4v1H2ZM18 9h4v1H18ZM1 10h5v1H1ZM18 10h5v1H18ZM1 11h2v1H1ZM4 11h2v1H4ZM18 11h2v1H18ZM21 11h2v1H21ZM4 12h2v1H4ZM18 12h2v1H18ZM4 13h2v1H4ZM9 13h6v1H9ZM18 13h2v1H18ZM4 14h2v1H4ZM9 14h6v1H9ZM18 14h2v1H18ZM4 15h2v1H4ZM9 15h2v1H9ZM13 15h2v1H13ZM18 15h2v1H18ZM4 16h2v1H4ZM9 16h2v1H9ZM13 16h2v1H13ZM18 16h2v1H18ZM4 17h2v1H4ZM9 17h2v1H9ZM13 17h2v1H13ZM18 17h2v1H18ZM4 18h2v1H4ZM9 18h2v1H9ZM13 18h2v1H13ZM18 18h2v1H18ZM4 19h2v1H4ZM9 19h2v1H9ZM13 19h2v1H13ZM18 19h2v1H18ZM4 20h7v1H4ZM13 20h7v1H13ZM4 21h7v1H4ZM13 21h7v1H13Z",name:"ホーム",line:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8"},date:{16:"M3 0h2v1H3ZM11 0h2v1H11ZM3 1h2v1H3ZM11 1h2v1H11ZM1 2h14v1H1ZM0 3h16v1H0ZM0 4h2v1H0ZM3 4h2v1H3ZM11 4h2v1H11ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h2v1H0ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h2v1H3ZM7 10h2v1H7ZM11 10h2v1H11ZM14 10h2v1H14ZM0 11h2v1H0ZM3 11h2v1H3ZM7 11h2v1H7ZM11 11h2v1H11ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h2v1H0ZM14 13h2v1H14ZM0 14h16v1H0ZM1 15h14v1H1Z",24:"M6 1h2v1H6ZM16 1h2v1H16ZM6 2h2v1H6ZM16 2h2v1H16ZM6 3h2v1H6ZM16 3h2v1H16ZM3 4h18v1H3ZM2 5h20v1H2ZM2 6h2v1H2ZM6 6h2v1H6ZM16 6h2v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM6 7h2v1H6ZM16 7h2v1H16ZM20 7h2v1H20ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h20v1H2ZM2 10h20v1H2ZM2 11h2v1H2ZM20 11h2v1H20ZM2 12h2v1H2ZM6 12h2v1H6ZM10 12h2v1H10ZM14 12h2v1H14ZM20 12h2v1H20ZM2 13h2v1H2ZM6 13h2v1H6ZM10 13h2v1H10ZM14 13h2v1H14ZM20 13h2v1H20ZM2 14h2v1H2ZM20 14h2v1H20ZM2 15h2v1H2ZM20 15h2v1H20ZM2 16h2v1H2ZM6 16h2v1H6ZM10 16h2v1H10ZM14 16h2v1H14ZM20 16h2v1H20ZM2 17h2v1H2ZM6 17h2v1H6ZM10 17h2v1H10ZM14 17h2v1H14ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h2v1H2ZM20 19h2v1H20ZM2 20h20v1H2ZM3 21h18v1H3Z",name:"イベント",line:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"},heart:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h3v1H0ZM6 4h4v1H6ZM13 4h3v1H13ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM14 7h2v1H14ZM0 8h3v1H0ZM13 8h3v1H13ZM1 9h3v1H1ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h3v1H4ZM9 12h3v1H9ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h3v1H2ZM9 5h6v1H9ZM19 5h3v1H19ZM1 6h3v1H1ZM10 6h4v1H10ZM20 6h3v1H20ZM1 7h2v1H1ZM11 7h2v1H11ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h2v1H1ZM21 9h2v1H21ZM1 10h2v1H1ZM21 10h2v1H21ZM1 11h3v1H1ZM20 11h3v1H20ZM2 12h3v1H2ZM19 12h3v1H19ZM3 13h3v1H3ZM18 13h3v1H18ZM4 14h3v1H4ZM17 14h3v1H17ZM5 15h3v1H5ZM16 15h3v1H16ZM6 16h3v1H6ZM15 16h3v1H15ZM7 17h3v1H7ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},like:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h16v1H0ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h16v1H0ZM1 9h14v1H1ZM2 10h12v1H2ZM3 11h10v1H3ZM4 12h8v1H4ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h20v1H2ZM1 6h22v1H1ZM1 7h22v1H1ZM1 8h22v1H1ZM1 9h22v1H1ZM1 10h22v1H1ZM1 11h22v1H1ZM2 12h20v1H2ZM3 13h18v1H3ZM4 14h16v1H4ZM5 15h14v1H5ZM6 16h12v1H6ZM7 17h10v1H7ZM8 18h8v1H8ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート済み",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},device:{16:"M11 0h2v1H11ZM10 1h3v1H10ZM9 2h3v1H9ZM5 3h6v1H5ZM4 4h8v1H4ZM3 5h3v1H3ZM10 5h3v1H10ZM2 6h3v1H2ZM11 6h3v1H11ZM2 7h2v1H2ZM5 7h6v1H5ZM12 7h2v1H12ZM2 8h2v1H2ZM5 8h6v1H5ZM12 8h3v1H12ZM1 9h3v1H1ZM5 9h6v1H5ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h2v1H1ZM13 11h2v1H13ZM1 12h2v1H1ZM5 12h1v1H5ZM7 12h1v1H7ZM9 12h1v1H9ZM13 12h2v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M15 0h3v1H15ZM15 1h3v1H15ZM14 2h4v1H14ZM13 3h3v1H13ZM8 4h8v1H8ZM7 5h10v1H7ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM4 9h2v1H4ZM7 9h10v1H7ZM18 9h2v1H18ZM3 10h3v1H3ZM7 10h10v1H7ZM18 10h3v1H18ZM3 11h2v1H3ZM7 11h2v1H7ZM15 11h2v1H15ZM19 11h2v1H19ZM3 12h2v1H3ZM7 12h2v1H7ZM15 12h2v1H15ZM19 12h2v1H19ZM2 13h3v1H2ZM7 13h2v1H7ZM15 13h2v1H15ZM19 13h3v1H19ZM2 14h2v1H2ZM7 14h10v1H7ZM20 14h2v1H20ZM2 15h2v1H2ZM7 15h10v1H7ZM20 15h2v1H20ZM2 16h2v1H2ZM20 16h2v1H20ZM2 17h2v1H2ZM7 17h2v1H7ZM11 17h2v1H11ZM15 17h2v1H15ZM20 17h2v1H20ZM2 18h3v1H2ZM7 18h2v1H7ZM11 18h2v1H11ZM15 18h2v1H15ZM19 18h3v1H19ZM3 19h3v1H3ZM18 19h3v1H18ZM4 20h3v1H4ZM17 20h3v1H17ZM5 21h14v1H5ZM6 22h12v1H6Z",name:"端末",line:"M12 4C7 4 3 12 4 17c1 7 15 7 16 0 1-5-3-13-8-13Zm1 0 2-2 M8 9h8v6H8Z M9 18h.1m3 0h.1m3 0h.1"},room:{16:"M7 0h2v1H7ZM5 1h6v1H5ZM3 2h10v1H3ZM1 3h5v1H1ZM10 3h5v1H10ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h4v1H0ZM12 5h4v1H12ZM0 6h6v1H0ZM10 6h6v1H10ZM0 7h2v1H0ZM3 7h10v1H3ZM14 7h2v1H14ZM0 8h2v1H0ZM5 8h6v1H5ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h4v1H0ZM7 11h2v1H7ZM12 11h4v1H12ZM1 12h5v1H1ZM7 12h2v1H7ZM10 12h5v1H10ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 1h2v1H11ZM9 2h6v1H9ZM7 3h10v1H7ZM5 4h5v1H5ZM11 4h2v1H11ZM14 4h5v1H14ZM3 5h5v1H3ZM11 5h2v1H11ZM16 5h5v1H16ZM1 6h5v1H1ZM11 6h2v1H11ZM18 6h5v1H18ZM1 7h4v1H1ZM19 7h4v1H19ZM1 8h6v1H1ZM17 8h6v1H17ZM1 9h2v1H1ZM4 9h5v1H4ZM15 9h5v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM6 10h5v1H6ZM13 10h5v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM8 11h8v1H8ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h4v1H1ZM11 17h2v1H11ZM19 17h4v1H19ZM2 18h5v1H2ZM11 18h2v1H11ZM17 18h5v1H17ZM4 19h5v1H4ZM11 19h2v1H11ZM15 19h5v1H15ZM6 20h12v1H6ZM8 21h8v1H8ZM10 22h4v1H10Z",name:"部屋",line:"M2 8 12 3l10 5v9l-10 5-10-5zM2 8l10 5 10-5M12 13v9m0-19v5"},settings:{16:"M3 2h4v1H3ZM2 3h6v1H2ZM0 4h4v1H0ZM6 4h10v1H6ZM0 5h4v1H0ZM6 5h10v1H6ZM2 6h6v1H2ZM3 7h4v1H3ZM9 8h4v1H9ZM8 9h6v1H8ZM0 10h10v1H0ZM12 10h4v1H12ZM0 11h10v1H0ZM12 11h4v1H12ZM8 12h6v1H8ZM9 13h4v1H9Z",24:"M6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM1 6h5v1H1ZM10 6h13v1H10ZM1 7h5v1H1ZM10 7h13v1H10ZM4 8h3v1H4ZM9 8h3v1H9ZM5 9h6v1H5ZM6 10h4v1H6ZM14 13h4v1H14ZM13 14h6v1H13ZM12 15h3v1H12ZM17 15h3v1H17ZM1 16h13v1H1ZM18 16h5v1H18ZM1 17h13v1H1ZM18 17h5v1H18ZM12 18h3v1H12ZM17 18h3v1H17ZM13 19h6v1H13ZM14 20h4v1H14Z",name:"設定",line:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0"},cat:{16:"M3 1h3v1H3ZM10 1h3v1H10ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h5v1H2ZM9 3h5v1H9ZM2 4h2v1H2ZM5 4h2v1H5ZM9 4h2v1H9ZM12 4h2v1H12ZM2 5h2v1H2ZM5 5h6v1H5ZM12 5h3v1H12ZM1 6h3v1H1ZM6 6h4v1H6ZM13 6h2v1H13ZM1 7h2v1H1ZM6 7h4v1H6ZM13 7h2v1H13ZM0 8h3v1H0ZM13 8h3v1H13ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM4 10h2v1H4ZM10 10h2v1H10ZM14 10h2v1H14ZM0 11h2v1H0ZM4 11h2v1H4ZM10 11h2v1H10ZM14 11h2v1H14ZM0 12h3v1H0ZM13 12h3v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M5 1h4v1H5ZM15 1h4v1H15ZM5 2h5v1H5ZM15 2h4v1H15ZM4 3h3v1H4ZM8 3h2v1H8ZM14 3h6v1H14ZM4 4h2v1H4ZM8 4h3v1H8ZM14 4h2v1H14ZM18 4h2v1H18ZM4 5h2v1H4ZM9 5h2v1H9ZM13 5h3v1H13ZM18 5h2v1H18ZM4 6h2v1H4ZM9 6h3v1H9ZM13 6h2v1H13ZM18 6h2v1H18ZM3 7h3v1H3ZM10 7h5v1H10ZM18 7h3v1H18ZM3 8h2v1H3ZM10 8h4v1H10ZM19 8h2v1H19ZM3 9h2v1H3ZM19 9h3v1H19ZM2 10h3v1H2ZM20 10h2v1H20ZM2 11h2v1H2ZM20 11h3v1H20ZM1 12h3v1H1ZM21 12h2v1H21ZM1 13h2v1H1ZM6 13h3v1H6ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h3v1H6ZM15 14h3v1H15ZM21 14h2v1H21ZM1 15h2v1H1ZM6 15h3v1H6ZM15 15h3v1H15ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h3v1H1ZM10 17h1v1H10ZM12 17h1v1H12ZM14 17h1v1H14ZM20 17h3v1H20ZM2 18h3v1H2ZM11 18h1v1H11ZM13 18h1v1H13ZM19 18h3v1H19ZM3 19h4v1H3ZM17 19h4v1H17ZM4 20h16v1H4ZM6 21h12v1H6Z",name:"Nebula",line:"M2 14 5 3Q6 1 8 4L11 9H13L16 4Q18 1 19 3L22 14Q24 22 12 22T2 14ZM7 15v1m10-1v1"},people:{16:"M3 1h5v1H3ZM2 2h7v1H2ZM10 2h3v1H10ZM2 3h2v1H2ZM7 3h2v1H7ZM10 3h4v1H10ZM2 4h2v1H2ZM7 4h2v1H7ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h7v1H2ZM10 6h4v1H10ZM3 7h5v1H3ZM10 7h3v1H10ZM3 8h5v1H3ZM11 8h2v1H11ZM2 9h7v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM7 10h3v1H7ZM12 10h3v1H12ZM0 11h3v1H0ZM8 11h3v1H8ZM13 11h3v1H13ZM0 12h2v1H0ZM9 12h2v1H9ZM14 12h2v1H14ZM0 13h11v1H0ZM12 13h4v1H12ZM0 14h11v1H0ZM12 14h4v1H12Z",24:"M6 2h5v1H6ZM5 3h7v1H5ZM15 3h4v1H15ZM4 4h3v1H4ZM10 4h3v1H10ZM15 4h5v1H15ZM4 5h2v1H4ZM11 5h2v1H11ZM18 5h3v1H18ZM4 6h2v1H4ZM11 6h2v1H11ZM19 6h2v1H19ZM4 7h2v1H4ZM11 7h2v1H11ZM19 7h2v1H19ZM4 8h2v1H4ZM11 8h2v1H11ZM19 8h2v1H19ZM4 9h3v1H4ZM10 9h3v1H10ZM18 9h3v1H18ZM5 10h7v1H5ZM15 10h5v1H15ZM6 11h5v1H6ZM15 11h4v1H15ZM5 13h7v1H5ZM16 13h4v1H16ZM4 14h9v1H4ZM16 14h5v1H16ZM3 15h3v1H3ZM11 15h3v1H11ZM19 15h3v1H19ZM2 16h3v1H2ZM12 16h3v1H12ZM20 16h3v1H20ZM1 17h3v1H1ZM13 17h3v1H13ZM21 17h2v1H21ZM1 18h2v1H1ZM14 18h2v1H14ZM21 18h2v1H21ZM1 19h2v1H1ZM14 19h2v1H14ZM21 19h2v1H21ZM1 20h15v1H1ZM18 20h5v1H18ZM1 21h15v1H1ZM18 21h5v1H18Z",name:"家族",line:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4"},user:{16:"M6 0h4v1H6ZM5 1h6v1H5ZM4 2h3v1H4ZM9 2h3v1H9ZM4 3h2v1H4ZM10 3h2v1H10ZM4 4h2v1H4ZM10 4h2v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM4 9h8v1H4ZM3 10h10v1H3ZM2 11h3v1H2ZM11 11h3v1H11ZM1 12h3v1H1ZM12 12h3v1H12ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM1 15h14v1H1Z",24:"M10 1h4v1H10ZM9 2h6v1H9ZM8 3h3v1H8ZM13 3h3v1H13ZM7 4h3v1H7ZM14 4h3v1H14ZM7 5h2v1H7ZM15 5h2v1H15ZM7 6h2v1H7ZM15 6h2v1H15ZM7 7h2v1H7ZM15 7h2v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM7 13h10v1H7ZM6 14h12v1H6ZM5 15h3v1H5ZM16 15h3v1H16ZM4 16h3v1H4ZM17 16h3v1H17ZM3 17h3v1H3ZM18 17h3v1H18ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM3 21h18v1H3Z",name:"プロフィール",line:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"},pin:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h3v1H2ZM11 3h3v1H11ZM2 4h2v1H2ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM12 7h2v1H12ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h2v1H3ZM11 9h2v1H11ZM3 10h3v1H3ZM10 10h3v1H10ZM4 11h3v1H4ZM9 11h3v1H9ZM5 12h6v1H5ZM6 13h4v1H6ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M8 1h8v1H8ZM7 2h10v1H7ZM6 3h3v1H6ZM15 3h3v1H15ZM5 4h3v1H5ZM16 4h3v1H16ZM4 5h3v1H4ZM17 5h3v1H17ZM4 6h2v1H4ZM10 6h4v1H10ZM18 6h2v1H18ZM4 7h2v1H4ZM9 7h6v1H9ZM18 7h2v1H18ZM4 8h2v1H4ZM9 8h2v1H9ZM13 8h2v1H13ZM18 8h2v1H18ZM4 9h2v1H4ZM9 9h2v1H9ZM13 9h2v1H13ZM18 9h2v1H18ZM4 10h2v1H4ZM9 10h6v1H9ZM18 10h2v1H18ZM4 11h2v1H4ZM10 11h4v1H10ZM18 11h2v1H18ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM5 14h3v1H5ZM16 14h3v1H16ZM6 15h3v1H6ZM15 15h3v1H15ZM7 16h3v1H7ZM15 16h2v1H15ZM8 17h2v1H8ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM10 21h4v1H10ZM11 22h2v1H11Z",name:"場所",line:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},train:{16:"M5 0h6v1H5ZM2 1h12v1H2ZM1 2h14v1H1ZM1 3h2v1H1ZM13 3h2v1H13ZM1 4h2v1H1ZM13 4h2v1H13ZM1 5h2v1H1ZM5 5h6v1H5ZM13 5h2v1H13ZM1 6h2v1H1ZM5 6h6v1H5ZM13 6h2v1H13ZM1 7h2v1H1ZM13 7h2v1H13ZM1 8h2v1H1ZM4 8h2v1H4ZM10 8h2v1H10ZM13 8h2v1H13ZM1 9h2v1H1ZM4 9h2v1H4ZM10 9h2v1H10ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h14v1H1ZM2 12h12v1H2ZM2 13h3v1H2ZM11 13h3v1H11ZM1 14h3v1H1ZM12 14h3v1H12ZM1 15h2v1H1ZM13 15h2v1H13Z",24:"M8 0h8v1H8ZM8 1h8v1H8ZM5 2h14v1H5ZM4 3h16v1H4ZM3 4h3v1H3ZM18 4h3v1H18ZM3 5h2v1H3ZM6 5h12v1H6ZM19 5h2v1H19ZM3 6h2v1H3ZM6 6h12v1H6ZM19 6h2v1H19ZM3 7h2v1H3ZM6 7h2v1H6ZM16 7h2v1H16ZM19 7h2v1H19ZM3 8h2v1H3ZM6 8h2v1H6ZM16 8h2v1H16ZM19 8h2v1H19ZM3 9h2v1H3ZM6 9h2v1H6ZM16 9h2v1H16ZM19 9h2v1H19ZM3 10h2v1H3ZM6 10h12v1H6ZM19 10h2v1H19ZM3 11h2v1H3ZM6 11h12v1H6ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM6 13h2v1H6ZM16 13h2v1H16ZM19 13h2v1H19ZM3 14h2v1H3ZM6 14h2v1H6ZM16 14h2v1H16ZM19 14h2v1H19ZM3 15h2v1H3ZM19 15h2v1H19ZM3 16h3v1H3ZM18 16h3v1H18ZM4 17h16v1H4ZM5 18h14v1H5ZM5 19h3v1H5ZM16 19h3v1H16ZM4 20h3v1H4ZM17 20h3v1H17ZM3 21h3v1H3ZM18 21h3v1H18ZM3 22h2v1H3ZM19 22h2v1H19Z",name:"最寄り駅",line:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3"},wallet:{16:"M2 1h11v1H2ZM1 2h12v1H1ZM0 3h3v1H0ZM11 3h2v1H11ZM0 4h15v1H0ZM0 5h16v1H0ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM9 7h7v1H9ZM0 8h2v1H0ZM9 8h7v1H9ZM0 9h2v1H0ZM9 9h2v1H9ZM14 9h2v1H14ZM0 10h2v1H0ZM9 10h7v1H9ZM0 11h2v1H0ZM9 11h7v1H9ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM1 14h14v1H1Z",24:"M4 3h14v1H4ZM3 4h15v1H3ZM2 5h3v1H2ZM16 5h2v1H16ZM2 6h19v1H2ZM2 7h20v1H2ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h2v1H2ZM20 9h2v1H20ZM2 10h2v1H2ZM14 10h8v1H14ZM2 11h2v1H2ZM13 11h9v1H13ZM2 12h2v1H2ZM13 12h2v1H13ZM16 12h2v1H16ZM20 12h2v1H20ZM2 13h2v1H2ZM13 13h2v1H13ZM16 13h2v1H16ZM20 13h2v1H20ZM2 14h2v1H2ZM13 14h2v1H13ZM20 14h2v1H20ZM2 15h2v1H2ZM13 15h9v1H13ZM2 16h2v1H2ZM14 16h8v1H14ZM2 17h2v1H2ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h20v1H2ZM3 20h18v1H3Z",name:"料金",line:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"},ticket:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h2v1H0ZM9 4h2v1H9ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h4v1H0ZM12 6h4v1H12ZM1 7h3v1H1ZM9 7h2v1H9ZM12 7h3v1H12ZM2 8h2v1H2ZM9 8h2v1H9ZM12 8h2v1H12ZM0 9h4v1H0ZM12 9h4v1H12ZM0 10h3v1H0ZM13 10h3v1H13ZM0 11h2v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M1 4h22v1H1ZM1 5h22v1H1ZM1 6h2v1H1ZM14 6h2v1H14ZM21 6h2v1H21ZM1 7h2v1H1ZM14 7h2v1H14ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h4v1H1ZM19 9h4v1H19ZM2 10h4v1H2ZM14 10h2v1H14ZM18 10h4v1H18ZM4 11h2v1H4ZM14 11h2v1H14ZM18 11h2v1H18ZM4 12h2v1H4ZM14 12h2v1H14ZM18 12h2v1H18ZM2 13h4v1H2ZM18 13h4v1H18ZM1 14h4v1H1ZM19 14h4v1H19ZM1 15h2v1H1ZM14 15h2v1H14ZM21 15h2v1H21ZM1 16h2v1H1ZM14 16h2v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM14 17h2v1H14ZM21 17h2v1H21ZM1 18h22v1H1ZM1 19h22v1H1Z",name:"チケット",line:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"},bell:{16:"M7 0h2v1H7ZM7 1h2v1H7ZM5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM3 5h2v1H3ZM11 5h2v1H11ZM3 6h2v1H3ZM11 6h2v1H11ZM3 7h2v1H3ZM11 7h2v1H11ZM3 8h2v1H3ZM11 8h2v1H11ZM2 9h3v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM12 10h3v1H12ZM1 11h14v1H1ZM1 12h14v1H1ZM6 14h4v1H6ZM6 15h4v1H6Z",24:"M11 1h2v1H11ZM11 2h2v1H11ZM9 3h6v1H9ZM8 4h8v1H8ZM7 5h3v1H7ZM14 5h3v1H14ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM17 9h2v1H17ZM5 10h2v1H5ZM17 10h2v1H17ZM5 11h2v1H5ZM17 11h2v1H17ZM5 12h2v1H5ZM17 12h2v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM4 14h3v1H4ZM17 14h3v1H17ZM3 15h3v1H3ZM18 15h3v1H18ZM3 16h2v1H3ZM19 16h2v1H19ZM3 17h18v1H3ZM3 18h18v1H3ZM9 20h2v1H9ZM13 20h2v1H13ZM9 21h6v1H9ZM10 22h4v1H10Z",name:"お知らせ",line:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5"},sharing:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM3 3h2v1H3ZM11 3h2v1H11ZM3 4h2v1H3ZM11 4h2v1H11ZM3 5h2v1H3ZM11 5h2v1H11ZM2 6h12v1H2ZM1 7h14v1H1ZM1 8h2v1H1ZM13 8h2v1H13ZM1 9h2v1H1ZM7 9h2v1H7ZM13 9h2v1H13ZM1 10h2v1H1ZM7 10h2v1H7ZM13 10h2v1H13ZM1 11h2v1H1ZM7 11h2v1H7ZM13 11h2v1H13ZM1 12h2v1H1ZM7 12h2v1H7ZM13 12h2v1H13ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM2 15h12v1H2Z",24:"M9 2h6v1H9ZM8 3h8v1H8ZM7 4h3v1H7ZM14 4h3v1H14ZM6 5h3v1H6ZM15 5h3v1H15ZM6 6h2v1H6ZM16 6h2v1H16ZM6 7h2v1H6ZM16 7h2v1H16ZM6 8h2v1H6ZM16 8h2v1H16ZM4 9h16v1H4ZM3 10h18v1H3ZM3 11h2v1H3ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM11 13h2v1H11ZM19 13h2v1H19ZM3 14h2v1H3ZM11 14h2v1H11ZM19 14h2v1H19ZM3 15h2v1H3ZM11 15h2v1H11ZM19 15h2v1H19ZM3 16h2v1H3ZM11 16h2v1H11ZM19 16h2v1H19ZM3 17h2v1H3ZM11 17h2v1H11ZM19 17h2v1H19ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM4 21h16v1H4Z",name:"共有とプライバシー",line:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2"},photo:{16:"M0 1h16v1H0ZM0 2h16v1H0ZM0 3h2v1H0ZM14 3h2v1H14ZM0 4h2v1H0ZM10 4h2v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM10 5h2v1H10ZM14 5h2v1H14ZM0 6h2v1H0ZM5 6h2v1H5ZM14 6h2v1H14ZM0 7h2v1H0ZM4 7h4v1H4ZM11 7h2v1H11ZM14 7h2v1H14ZM0 8h2v1H0ZM3 8h13v1H3ZM0 9h5v1H0ZM7 9h9v1H7ZM0 10h4v1H0ZM8 10h3v1H8ZM13 10h3v1H13ZM0 11h3v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM0 14h16v1H0Z",24:"M2 3h20v1H2ZM1 4h22v1H1ZM1 5h2v1H1ZM21 5h2v1H21ZM1 6h2v1H1ZM21 6h2v1H21ZM1 7h2v1H1ZM15 7h3v1H15ZM21 7h2v1H21ZM1 8h2v1H1ZM15 8h3v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM8 9h2v1H8ZM15 9h3v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM7 10h4v1H7ZM17 10h2v1H17ZM21 10h2v1H21ZM1 11h2v1H1ZM6 11h6v1H6ZM16 11h4v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM5 12h3v1H5ZM10 12h3v1H10ZM15 12h8v1H15ZM1 13h2v1H1ZM4 13h3v1H4ZM11 13h6v1H11ZM19 13h4v1H19ZM1 14h5v1H1ZM12 14h4v1H12ZM20 14h3v1H20ZM1 15h4v1H1ZM13 15h3v1H13ZM21 15h2v1H21ZM1 16h3v1H1ZM14 16h3v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM15 17h2v1H15ZM21 17h2v1H21ZM1 18h2v1H1ZM21 18h2v1H21ZM1 19h22v1H1ZM2 20h20v1H2Z",name:"写真",line:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},book:{16:"M0 2h6v1H0ZM10 2h6v1H10ZM0 3h16v1H0ZM0 4h2v1H0ZM5 4h6v1H5ZM14 4h2v1H14ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM7 6h2v1H7ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h2v1H7ZM14 7h2v1H14ZM0 8h2v1H0ZM7 8h2v1H7ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h2v1H0ZM7 11h2v1H7ZM14 11h2v1H14ZM0 12h6v1H0ZM7 12h2v1H7ZM10 12h6v1H10ZM0 13h16v1H0ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M1 4h8v1H1ZM15 4h8v1H15ZM1 5h10v1H1ZM13 5h10v1H13ZM1 6h2v1H1ZM8 6h8v1H8ZM21 6h2v1H21ZM1 7h2v1H1ZM10 7h4v1H10ZM21 7h2v1H21ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h2v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h2v1H1ZM11 17h2v1H11ZM21 17h2v1H21ZM1 18h8v1H1ZM11 18h2v1H11ZM15 18h8v1H15ZM1 19h22v1H1ZM8 20h8v1H8ZM10 21h4v1H10Z",name:"取扱説明書",line:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},chat:{16:"M1 1h11v1H1ZM0 2h12v1H0ZM0 3h2v1H0ZM10 3h2v1H10ZM0 4h2v1H0ZM10 4h2v1H10ZM0 5h2v1H0ZM10 5h2v1H10ZM13 5h2v1H13ZM0 6h2v1H0ZM10 6h2v1H10ZM13 6h3v1H13ZM0 7h2v1H0ZM10 7h2v1H10ZM14 7h2v1H14ZM0 8h2v1H0ZM10 8h2v1H10ZM14 8h2v1H14ZM0 9h2v1H0ZM4 9h8v1H4ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h9v1H3ZM14 10h2v1H14ZM0 11h5v1H0ZM14 11h2v1H14ZM0 12h4v1H0ZM7 12h6v1H7ZM14 12h2v1H14ZM0 13h2v1H0ZM7 13h9v1H7ZM12 14h4v1H12ZM14 15h2v1H14Z",24:"M3 2h13v1H3ZM2 3h15v1H2ZM1 4h3v1H1ZM15 4h3v1H15ZM1 5h2v1H1ZM16 5h2v1H16ZM1 6h2v1H1ZM16 6h2v1H16ZM1 7h2v1H1ZM16 7h2v1H16ZM19 7h2v1H19ZM1 8h2v1H1ZM5 8h2v1H5ZM8 8h2v1H8ZM11 8h2v1H11ZM16 8h2v1H16ZM19 8h3v1H19ZM1 9h2v1H1ZM5 9h2v1H5ZM8 9h2v1H8ZM11 9h2v1H11ZM16 9h2v1H16ZM20 9h3v1H20ZM1 10h2v1H1ZM16 10h2v1H16ZM21 10h2v1H21ZM1 11h2v1H1ZM16 11h2v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM16 12h2v1H16ZM21 12h2v1H21ZM1 13h2v1H1ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h11v1H6ZM21 14h2v1H21ZM1 15h2v1H1ZM5 15h11v1H5ZM21 15h2v1H21ZM1 16h6v1H1ZM21 16h2v1H21ZM1 17h5v1H1ZM21 17h2v1H21ZM1 18h3v1H1ZM10 18h9v1H10ZM21 18h2v1H21ZM1 19h2v1H1ZM10 19h10v1H10ZM21 19h2v1H21ZM18 20h5v1H18ZM19 21h4v1H19ZM21 22h2v1H21Z",name:"会話",line:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"},reply:{16:"M6 1h2v1H6ZM5 2h3v1H5ZM4 3h4v1H4ZM3 4h5v1H3ZM2 5h3v1H2ZM6 5h6v1H6ZM1 6h3v1H1ZM6 6h7v1H6ZM0 7h3v1H0ZM11 7h3v1H11ZM0 8h3v1H0ZM12 8h3v1H12ZM1 9h3v1H1ZM6 9h3v1H6ZM13 9h2v1H13ZM2 10h3v1H2ZM6 10h6v1H6ZM13 10h2v1H13ZM3 11h13v1H3ZM4 12h4v1H4ZM11 12h5v1H11ZM5 13h3v1H5ZM12 13h4v1H12ZM6 14h2v1H6ZM14 14h2v1H14Z",24:"M9 3h2v1H9ZM8 4h3v1H8ZM7 5h4v1H7ZM6 6h5v1H6ZM5 7h3v1H5ZM9 7h2v1H9ZM4 8h3v1H4ZM9 8h7v1H9ZM3 9h3v1H3ZM9 9h9v1H9ZM2 10h3v1H2ZM15 10h5v1H15ZM1 11h3v1H1ZM17 11h4v1H17ZM1 12h3v1H1ZM19 12h2v1H19ZM2 13h3v1H2ZM19 13h3v1H19ZM3 14h3v1H3ZM9 14h5v1H9ZM20 14h2v1H20ZM4 15h3v1H4ZM9 15h9v1H9ZM20 15h3v1H20ZM5 16h3v1H5ZM9 16h2v1H9ZM13 16h6v1H13ZM21 16h2v1H21ZM6 17h5v1H6ZM17 17h6v1H17ZM7 18h4v1H7ZM18 18h5v1H18ZM8 19h3v1H8ZM20 19h3v1H20ZM9 20h2v1H9ZM21 20h2v1H21Z",name:"返信",line:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z"},edit:{16:"M10 1h2v1H10ZM9 2h4v1H9ZM8 3h6v1H8ZM7 4h4v1H7ZM12 4h3v1H12ZM6 5h9v1H6ZM5 6h3v1H5ZM10 6h4v1H10ZM4 7h3v1H4ZM10 7h3v1H10ZM3 8h3v1H3ZM9 8h3v1H9ZM2 9h3v1H2ZM8 9h3v1H8ZM1 10h3v1H1ZM7 10h3v1H7ZM1 11h2v1H1ZM6 11h3v1H6ZM1 12h2v1H1ZM5 12h3v1H5ZM0 13h7v1H0ZM0 14h6v1H0ZM0 15h4v1H0Z",24:"M16 1h2v1H16ZM15 2h4v1H15ZM14 3h6v1H14ZM13 4h3v1H13ZM18 4h3v1H18ZM12 5h4v1H12ZM19 5h3v1H19ZM11 6h6v1H11ZM20 6h3v1H20ZM10 7h3v1H10ZM15 7h3v1H15ZM20 7h3v1H20ZM9 8h3v1H9ZM16 8h6v1H16ZM8 9h3v1H8ZM17 9h4v1H17ZM7 10h3v1H7ZM17 10h3v1H17ZM6 11h3v1H6ZM16 11h3v1H16ZM5 12h3v1H5ZM15 12h3v1H15ZM4 13h3v1H4ZM14 13h3v1H14ZM3 14h3v1H3ZM13 14h3v1H13ZM3 15h3v1H3ZM12 15h3v1H12ZM3 16h4v1H3ZM11 16h3v1H11ZM3 17h5v1H3ZM10 17h3v1H10ZM2 18h3v1H2ZM6 18h6v1H6ZM2 19h2v1H2ZM6 19h5v1H6ZM2 20h8v1H2ZM2 21h5v1H2Z",name:"書く",line:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4"},zoom:{16:"M3 0h6v1H3ZM2 1h8v1H2ZM1 2h3v1H1ZM8 2h3v1H8ZM0 3h3v1H0ZM5 3h1v1H5ZM9 3h3v1H9ZM0 4h2v1H0ZM5 4h1v1H5ZM10 4h2v1H10ZM0 5h2v1H0ZM3 5h5v1H3ZM10 5h2v1H10ZM0 6h2v1H0ZM5 6h1v1H5ZM10 6h2v1H10ZM0 7h2v1H0ZM5 7h1v1H5ZM10 7h2v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h10v1H2ZM3 11h6v1H3ZM10 11h3v1H10ZM11 12h3v1H11ZM12 13h3v1H12ZM13 14h3v1H13ZM14 15h2v1H14Z",24:"M5 1h8v1H5ZM4 2h10v1H4ZM3 3h3v1H3ZM12 3h3v1H12ZM2 4h3v1H2ZM13 4h3v1H13ZM1 5h3v1H1ZM8 5h2v1H8ZM14 5h3v1H14ZM1 6h2v1H1ZM8 6h2v1H8ZM15 6h2v1H15ZM1 7h2v1H1ZM8 7h2v1H8ZM15 7h2v1H15ZM1 8h2v1H1ZM5 8h8v1H5ZM15 8h2v1H15ZM1 9h2v1H1ZM5 9h8v1H5ZM15 9h2v1H15ZM1 10h2v1H1ZM8 10h2v1H8ZM15 10h2v1H15ZM1 11h2v1H1ZM8 11h2v1H8ZM15 11h2v1H15ZM1 12h3v1H1ZM8 12h2v1H8ZM14 12h3v1H14ZM2 13h3v1H2ZM13 13h3v1H13ZM3 14h3v1H3ZM12 14h4v1H12ZM4 15h13v1H4ZM5 16h8v1H5ZM15 16h3v1H15ZM16 17h3v1H16ZM17 18h3v1H17ZM18 19h3v1H18ZM19 20h3v1H19ZM20 21h3v1H20ZM21 22h2v1H21Z",name:"拡大",line:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"},trash:{16:"M5 0h6v1H5ZM5 1h6v1H5ZM5 2h2v1H5ZM9 2h2v1H9ZM0 3h16v1H0ZM0 4h16v1H0ZM2 5h2v1H2ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM7 7h2v1H7ZM12 7h2v1H12ZM2 8h2v1H2ZM7 8h2v1H7ZM12 8h2v1H12ZM2 9h2v1H2ZM7 9h2v1H7ZM12 9h2v1H12ZM2 10h2v1H2ZM7 10h2v1H7ZM12 10h2v1H12ZM2 11h2v1H2ZM7 11h2v1H7ZM12 11h2v1H12ZM2 12h2v1H2ZM7 12h2v1H7ZM12 12h2v1H12ZM2 13h2v1H2ZM12 13h2v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M8 2h8v1H8ZM8 3h8v1H8ZM8 4h2v1H8ZM14 4h2v1H14ZM2 5h20v1H2ZM2 6h20v1H2ZM5 7h2v1H5ZM17 7h2v1H17ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM9 9h2v1H9ZM13 9h2v1H13ZM17 9h2v1H17ZM5 10h2v1H5ZM9 10h2v1H9ZM13 10h2v1H13ZM17 10h2v1H17ZM5 11h2v1H5ZM9 11h2v1H9ZM13 11h2v1H13ZM17 11h2v1H17ZM5 12h2v1H5ZM9 12h2v1H9ZM13 12h2v1H13ZM17 12h2v1H17ZM5 13h2v1H5ZM9 13h2v1H9ZM13 13h2v1H13ZM17 13h2v1H17ZM5 14h2v1H5ZM9 14h2v1H9ZM13 14h2v1H13ZM17 14h2v1H17ZM5 15h2v1H5ZM9 15h2v1H9ZM13 15h2v1H13ZM17 15h2v1H17ZM5 16h2v1H5ZM9 16h2v1H9ZM13 16h2v1H13ZM17 16h2v1H17ZM5 17h2v1H5ZM9 17h2v1H9ZM13 17h2v1H13ZM17 17h2v1H17ZM5 18h2v1H5ZM17 18h2v1H17ZM5 19h2v1H5ZM17 19h2v1H17ZM5 20h14v1H5ZM6 21h12v1H6Z",name:"削除",line:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"},eye:{16:"M5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM6 6h4v1H6ZM12 6h3v1H12ZM0 7h3v1H0ZM6 7h4v1H6ZM13 7h3v1H13ZM0 8h3v1H0ZM6 8h4v1H6ZM13 8h3v1H13ZM1 9h3v1H1ZM6 9h4v1H6ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h8v1H4ZM5 13h6v1H5Z",24:"M7 5h10v1H7ZM6 6h12v1H6ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM3 9h3v1H3ZM10 9h4v1H10ZM18 9h3v1H18ZM2 10h3v1H2ZM9 10h6v1H9ZM19 10h3v1H19ZM1 11h3v1H1ZM9 11h2v1H9ZM13 11h2v1H13ZM20 11h3v1H20ZM1 12h3v1H1ZM9 12h2v1H9ZM13 12h2v1H13ZM20 12h3v1H20ZM2 13h3v1H2ZM9 13h6v1H9ZM19 13h3v1H19ZM3 14h3v1H3ZM10 14h4v1H10ZM18 14h3v1H18ZM4 15h3v1H4ZM17 15h3v1H17ZM5 16h3v1H5ZM16 16h3v1H16ZM6 17h12v1H6ZM7 18h10v1H7Z",name:"確認",line:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},external:{16:"M9 0h7v1H9ZM9 1h7v1H9ZM0 2h7v1H0ZM12 2h4v1H12ZM0 3h7v1H0ZM11 3h5v1H11ZM0 4h2v1H0ZM10 4h3v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM9 5h3v1H9ZM14 5h2v1H14ZM0 6h2v1H0ZM8 6h3v1H8ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h3v1H7ZM0 8h2v1H0ZM6 8h3v1H6ZM0 9h2v1H0ZM6 9h2v1H6ZM12 9h2v1H12ZM0 10h2v1H0ZM12 10h2v1H12ZM0 11h2v1H0ZM12 11h2v1H12ZM0 12h2v1H0ZM12 12h2v1H12ZM0 13h2v1H0ZM12 13h2v1H12ZM0 14h14v1H0ZM0 15h14v1H0Z",24:"M14 2h8v1H14ZM14 3h8v1H14ZM2 4h10v1H2ZM18 4h4v1H18ZM2 5h10v1H2ZM17 5h5v1H17ZM2 6h2v1H2ZM16 6h3v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM15 7h3v1H15ZM20 7h2v1H20ZM2 8h2v1H2ZM14 8h3v1H14ZM20 8h2v1H20ZM2 9h2v1H2ZM13 9h3v1H13ZM20 9h2v1H20ZM2 10h2v1H2ZM12 10h3v1H12ZM2 11h2v1H2ZM11 11h3v1H11ZM2 12h2v1H2ZM10 12h3v1H10ZM18 12h2v1H18ZM2 13h2v1H2ZM10 13h2v1H10ZM18 13h2v1H18ZM2 14h2v1H2ZM18 14h2v1H18ZM2 15h2v1H2ZM18 15h2v1H18ZM2 16h2v1H2ZM18 16h2v1H18ZM2 17h2v1H2ZM18 17h2v1H18ZM2 18h2v1H2ZM18 18h2v1H18ZM2 19h2v1H2ZM18 19h2v1H18ZM2 20h18v1H2ZM2 21h18v1H2Z",name:"外部ページ",line:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"},check:{16:"M14 3h2v1H14ZM13 4h3v1H13ZM12 5h3v1H12ZM11 6h3v1H11ZM0 7h2v1H0ZM10 7h3v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h3v1H2ZM7 10h3v1H7ZM3 11h6v1H3ZM4 12h4v1H4ZM5 13h2v1H5Z",24:"M20 5h2v1H20ZM19 6h3v1H19ZM18 7h3v1H18ZM17 8h3v1H17ZM16 9h3v1H16ZM15 10h3v1H15ZM2 11h2v1H2ZM14 11h3v1H14ZM2 12h3v1H2ZM13 12h3v1H13ZM3 13h3v1H3ZM12 13h3v1H12ZM4 14h3v1H4ZM11 14h3v1H11ZM5 15h3v1H5ZM10 15h3v1H10ZM6 16h6v1H6ZM7 17h4v1H7ZM8 18h2v1H8Z",name:"チェック",line:"M4 12l5 5L20 6"},plus:{16:"M7 2h2v1H7ZM7 3h2v1H7ZM7 4h2v1H7ZM7 5h2v1H7ZM7 6h2v1H7ZM2 7h12v1H2ZM2 8h12v1H2ZM7 9h2v1H7ZM7 10h2v1H7ZM7 11h2v1H7ZM7 12h2v1H7ZM7 13h2v1H7Z",24:"M11 4h2v1H11ZM11 5h2v1H11ZM11 6h2v1H11ZM11 7h2v1H11ZM11 8h2v1H11ZM11 9h2v1H11ZM11 10h2v1H11ZM4 11h16v1H4ZM4 12h16v1H4ZM11 13h2v1H11ZM11 14h2v1H11ZM11 15h2v1H11ZM11 16h2v1H11ZM11 17h2v1H11ZM11 18h2v1H11ZM11 19h2v1H11Z",name:"追加",line:"M12 4V20M4 12H20"},minus:{16:"M2 7h12v1H2ZM2 8h12v1H2Z",24:"M4 11h16v1H4ZM4 12h16v1H4Z",name:"減らす",line:"M4 12H20"},cross:{16:"M2 2h2v1H2ZM12 2h2v1H12ZM2 3h3v1H2ZM11 3h3v1H11ZM3 4h3v1H3ZM10 4h3v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM6 8h4v1H6ZM5 9h6v1H5ZM4 10h3v1H4ZM9 10h3v1H9ZM3 11h3v1H3ZM10 11h3v1H10ZM2 12h3v1H2ZM11 12h3v1H11ZM2 13h2v1H2ZM12 13h2v1H12Z",24:"M4 4h2v1H4ZM18 4h2v1H18ZM4 5h3v1H4ZM17 5h3v1H17ZM5 6h3v1H5ZM16 6h3v1H16ZM6 7h3v1H6ZM15 7h3v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM10 12h4v1H10ZM9 13h6v1H9ZM8 14h3v1H8ZM13 14h3v1H13ZM7 15h3v1H7ZM14 15h3v1H14ZM6 16h3v1H6ZM15 16h3v1H15ZM5 17h3v1H5ZM16 17h3v1H16ZM4 18h3v1H4ZM17 18h3v1H17ZM4 19h2v1H4ZM18 19h2v1H18Z",name:"閉じる",line:"M5 5L19 19M5 19L19 5"},back:{16:"M10 2h2v1H10ZM9 3h3v1H9ZM8 4h3v1H8ZM6 5h4v1H6ZM5 6h4v1H5ZM4 7h3v1H4ZM4 8h3v1H4ZM5 9h3v1H5ZM6 10h4v1H6ZM7 11h4v1H7ZM9 12h3v1H9ZM10 13h2v1H10Z",24:"M16 4h2v1H16ZM15 5h3v1H15ZM13 6h4v1H13ZM12 7h4v1H12ZM11 8h3v1H11ZM9 9h4v1H9ZM8 10h4v1H8ZM7 11h3v1H7ZM7 12h3v1H7ZM8 13h4v1H8ZM9 14h4v1H9ZM11 15h3v1H11ZM12 16h4v1H12ZM13 17h4v1H13ZM15 18h3v1H15ZM16 19h2v1H16Z",name:"戻る",line:"M15 5l-7 7 7 7"},next:{16:"M4 2h2v1H4ZM4 3h3v1H4ZM5 4h3v1H5ZM6 5h4v1H6ZM7 6h4v1H7ZM9 7h3v1H9ZM9 8h3v1H9ZM8 9h3v1H8ZM6 10h4v1H6ZM5 11h4v1H5ZM4 12h3v1H4ZM4 13h2v1H4Z",24:"M6 4h2v1H6ZM6 5h3v1H6ZM7 6h4v1H7ZM8 7h4v1H8ZM10 8h3v1H10ZM11 9h4v1H11ZM12 10h4v1H12ZM14 11h3v1H14ZM14 12h3v1H14ZM12 13h4v1H12ZM11 14h4v1H11ZM10 15h3v1H10ZM8 16h4v1H8ZM7 17h4v1H7ZM6 18h3v1H6ZM6 19h2v1H6Z",name:"進む",line:"M9 5l7 7-7 7"},stack:{16:"M7 2h2v1H7ZM6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM3 6h3v1H3ZM10 6h3v1H10ZM2 7h3v1H2ZM11 7h3v1H11ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h3v1H3ZM10 9h3v1H10ZM4 10h3v1H4ZM9 10h3v1H9ZM2 11h2v1H2ZM5 11h6v1H5ZM12 11h2v1H12ZM2 12h12v1H2ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 4h2v1H11ZM10 5h4v1H10ZM9 6h6v1H9ZM8 7h3v1H8ZM13 7h3v1H13ZM7 8h3v1H7ZM14 8h3v1H14ZM6 9h3v1H6ZM15 9h3v1H15ZM5 10h3v1H5ZM16 10h3v1H16ZM4 11h3v1H4ZM17 11h3v1H17ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h3v1H5ZM16 13h3v1H16ZM6 14h3v1H6ZM15 14h3v1H15ZM4 15h2v1H4ZM7 15h3v1H7ZM14 15h3v1H14ZM18 15h2v1H18ZM4 16h3v1H4ZM8 16h3v1H8ZM13 16h3v1H13ZM17 16h3v1H17ZM5 17h3v1H5ZM9 17h6v1H9ZM16 17h3v1H16ZM6 18h3v1H6ZM10 18h4v1H10ZM15 18h3v1H15ZM7 19h3v1H7ZM11 19h2v1H11ZM14 19h3v1H14ZM8 20h3v1H8ZM13 20h3v1H13ZM9 21h6v1H9ZM10 22h4v1H10ZM11 23h2v1H11Z",name:"重ねる",line:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"},clock:{16:"M5 1h6v1H5ZM4 2h8v1H4ZM3 3h3v1H3ZM10 3h3v1H10ZM2 4h3v1H2ZM7 4h2v1H7ZM11 4h3v1H11ZM1 5h3v1H1ZM7 5h2v1H7ZM12 5h3v1H12ZM1 6h2v1H1ZM7 6h2v1H7ZM13 6h2v1H13ZM1 7h2v1H1ZM7 7h2v1H7ZM13 7h2v1H13ZM1 8h2v1H1ZM7 8h4v1H7ZM13 8h2v1H13ZM1 9h2v1H1ZM8 9h3v1H8ZM13 9h2v1H13ZM1 10h3v1H1ZM12 10h3v1H12ZM2 11h3v1H2ZM11 11h3v1H11ZM3 12h3v1H3ZM10 12h3v1H10ZM4 13h8v1H4ZM5 14h6v1H5Z",24:"M7 1h10v1H7ZM6 2h12v1H6ZM5 3h3v1H5ZM16 3h3v1H16ZM4 4h3v1H4ZM17 4h3v1H17ZM3 5h3v1H3ZM11 5h2v1H11ZM18 5h3v1H18ZM2 6h3v1H2ZM11 6h2v1H11ZM19 6h3v1H19ZM1 7h3v1H1ZM11 7h2v1H11ZM20 7h3v1H20ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h4v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM12 13h4v1H12ZM21 13h2v1H21ZM1 14h2v1H1ZM14 14h2v1H14ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h3v1H1ZM20 16h3v1H20ZM2 17h3v1H2ZM19 17h3v1H19ZM3 18h3v1H3ZM18 18h3v1H18ZM4 19h3v1H4ZM17 19h3v1H17ZM5 20h3v1H5ZM16 20h3v1H16ZM6 21h12v1H6ZM7 22h10v1H7Z",name:"時間",line:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"}};var Ha="postchi.letters.self.tryon.v1",ml=r=>typeof r=="string"&&/^AC-(1[0-9]|2[0-8])$/.test(r);function gl(r){try{let e=JSON.parse(r),t=e.filter(Boolean);if(e.length===3&&e.every(n=>n===null||ml(n))&&new Set(t).size===t.length)return e}catch{}return[null,null,null]}function r1(r,e){if(!ml(e))return;let t=r.slice(),n=r.includes(e),i=r.indexOf(n?e:null);if(!(i<0))return t[i]=n?null:e,t}var gn=gl(null),Yi=!1,zs=!1,Vs=!0,vl=()=>{},Gs=()=>{},Us,qn,ui,xl=0,Fs,Bs=new Map;function s1(){for(let r of Bs.values())r.hidden=!0,r.parentElement?.classList.remove("wearing")}function Os(){ui?.pause(),s1(),Fs=null}async function pl(r,e){if(Yi||!r)return!1;Yi=!0,zs=!1,Gs();try{let t;if(r.some(Boolean)&&(qn||!e||!r.every(n=>!n||gn.includes(n)))){if(!qn)throw Error("WebGL2 unavailable");ui||(ui=(await Promise.resolve().then(()=>(fl(),ul))).studio(qn)),t=await ui.load(r)}if(Os(),t||ui?.clear(),Us=t,gn=r,xl++,e)try{r.some(Boolean)?localStorage.setItem(Ha,JSON.stringify(r)):localStorage.removeItem(Ha),Vs=!0}catch{Vs=!1}return vl(),!0}catch(t){return zs=!0,console.warn("試着データを読み込めません",t),!1}finally{Yi=!1,Gs()}}var tn={init(r){vl=r;try{gn=gl(localStorage.getItem(Ha))}catch{Vs=!1}document.addEventListener("visibilitychange",()=>{document.hidden&&ui?.pause()})},bind(r){qn=r,gn.some(Boolean)&&pl(gn,!1)},lost(){qn=Us=void 0,Os(),zs=!0,Gs()},get revision(){return xl},draw(r,e,t,n,i){if(!Us||!n||!qn){Fs&&Os();return}r!==Fs&&(Os(),Fs=r);let s=Bs.get(r);s||(s=document.createElement("canvas"),s.setAttribute("aria-hidden","true"),s.className="self-charms",s.style.pointerEvents="none",s.style.mixBlendMode="normal",s.style.position="absolute",s.style.filter="drop-shadow(2px 4px 3px #20396221)",r.closest(".turn")&&(s.style.inset="0"),r.after(s),Bs.set(r,s));try{ui.project(Us,s,e,t,i),(s.hidden||!r.parentElement.classList.contains("wearing"))&&(s.hidden=!1,r.parentElement.classList.add("wearing"),s.dataset.slots=gn.map(o=>o||"-").join(","))}catch(o){console.warn("試着の表示を停止しました",o),tn.lost()}},sync(r){let e=Bs.get(r);e&&!e.hidden&&(e.style.transform=r.style.transform+" translate("+e.dataset.shift+"%,"+e.dataset.dy+"%)",e.style.opacity=r.style.opacity)},panel(r,e){let t=c=>r.querySelector(c),n=t(".fit-toggle"),i=t(".more .disclaimer"),s=i.textContent,o=t(".more .fit-actions"),a=null;function h(){let c=gn.filter(Boolean).length;for(let u of r.querySelectorAll("[data-sku]")){let p=gn.includes(u.dataset.sku);u.querySelector(".offer-state").textContent=p?"試着中":"試着",u.setAttribute("aria-label",u.dataset.label+"、"+(p?"試着中":"試着用")+"、詳細"),u.toggleAttribute("data-fitted",p)}let l=!!a,f=l&&gn.includes(a);if(o.classList.toggle("trying",l),n.hidden=!l,!l){i.textContent=s;return}let d=!f&&c===3;n.disabled=Yi||d||!qn&&!f,n.textContent=Yi?"準備中…":f?"外す":d?"3つまで":"試着する",i.textContent=Yi?"試着を準備しています":qn?zs?"表示できませんでした。もう一度お試しください。":d?"試着中のチャームを1つ外してください。":Vs?"試着用　·　このブラウザに保存　·　"+c+" / 3":"試着用　·　保存できないため今回のみ":"試着にはWebGL 2が必要です",t(".more .spec .state").textContent=f?"試着中":"試着用"}return n.onclick=async c=>{let l=a;if(!l||n.disabled)return;await pl(r1(gn,l),!0)&&l===a&&t("dialog").open&&(c.isTrusted&&Ve.menu(),e())},Gs=h,c=>{a=c?.type==="charm"?"AC-"+c.no:null,a||(t(".more .spec .state").textContent="未所持"),h()}}};var Ml=`body.product .viewer .color-key{position:absolute;right:3%;bottom:4%;width:44px;height:44px;color:var(--mute,#516079);z-index:3;touch-action:manipulation;border-radius:50%}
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
`;var yl=`.fit-actions.trying{display:flex;gap:12px;padding:15px 6px}
.more .fit-actions.trying .return{margin:0;flex:.95;font-size:14px}
.more .fit-toggle{color:#12648a}
.more .fit-toggle:not(:disabled):before,.extras [data-fitted] .offer-state:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#fa568d;box-shadow:0 0 5px #fa568d77,inset 0 1px 2px #fff9;margin-right:6px}
.extras [data-fitted] .offer-state{color:#12648a}
.extras [data-fitted] .offer-state:before{margin-right:3px}
.more:has(.trying) .spec b:last-child,.extras [data-sku] .offer b{display:none}
.extras [data-sku] .offer{justify-content:center;gap:6px}
@media(max-width:360px){.more .fit-actions.trying .key{font-size:13px}}
`;var bl=`*{box-sizing:border-box} .pack{--eo:#e44081;--slate:#334660;position:relative;display:block;isolation:isolate;container-type:inline-size;aspect-ratio:168/242;width:100%;text-align:left;font-family:var(--seed);color:#203753}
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
`;var _l=`.bar{padding-bottom:11px}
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
`;var h1=[["10","Nebula Milk","Nebula 乳白",0,76,.414349,.091473],["11","Nebula Aqua","Nebula クリア",3,76,.414349,.091473],["12","Nebula Lilac","Nebula ライラック",5,76,.414349,.091473],["13","Floppy Disk","ミニフロッピーディスク",3,76,.278548,.092991],["14","UFO","UFO",1,84,.54954,.206639],["15","Letter","封筒",0,83,.255178,.205188],["16","Stamp","切手",5,76,.582588,.119892],["17","Crescent","三日月",3,76,.429843,.117772],["18","Mint Dice","サイコロ",1,76,.263637,.232179],["19","Gummy Bear","グミベア",2,76,.436892,.12701],["20","Headphones","ミニヘッドホン",5,76,.556666,.123805],["21","Planet","惑星",0,81,.5,.155233],["22","Pixel Bolt","ピクセル稲妻",2,78,.579231,.116711],["23","Voxel Toy","ボクセル端末",3,76,.459988,.159386],["24","Air Mail","ラバーストラップ",4,86,.191773,.414808],["25","Postchi","Postchi ロゴ",0,87,.187528,.339502],["26","inue","inue",3,76,.476348,.09911],["27","Nebula Tail","Nebulaのしっぽ",2,78,.477886,.10617],["28","Ice Blue Mini","ミニパッケージ",1,77,.543772,.079929]].map(([r,e,t,n,i,s,o])=>Object.freeze({id:Number(r)-1,no:r,en:e,ja:t,tone:n,size:i,x:s,y:o,type:"charm",chain:!1})),d1=[[3,"Ball Chain","ボールチェーン","chain"],[4,"Red Ring","レッドリング","connector"],[5,"Black Loop","ブラックループ","connector"]].map(([r,e,t,n="charm"])=>Object.freeze({id:r,en:e,ja:t,type:n,chain:n!=="charm",no:"0"+(r+1)})),wl=[...h1,...d1];function Sl(r){let e=r?.rare===!0&&r.priceBand==="high"?wl.find(t=>"AC-"+t.no===r.model):null;return["チャーム","チェーンと連結部品"].map((t,n)=>{let i=wl.filter(o=>o.chain===!!n),s=i.includes(e)?e:null;return s&&i.unshift(...i.splice(i.indexOf(s),1)),{name:t,items:i,feature:s}})}var u1=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'],Wn=r=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+u1[r]+"</svg>";function El(r,e,t,n=!1){let{id:i,no:s,en:o,chain:a,tone:h,size:c,x:l,y:f}=r,d=a?"ac-p"+i+".webp":"ac-"+s+(n?"-detail":"-card")+".webp",u="",p="",m='class="catch l'+i+'"';if(!a){let x=50-c/2,g=70.8-c/2;u=` style="width:${c}cqw;height:${c}cqw;left:${x}cqw;top:${g}cqw"`,m=`class="catch" style="left:${x+c*l-.68}cqw;top:30cqw;transform:none;height:${g+c*f-31}cqw"`,p=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(o.length+.7))}cqw"`}return`<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${h??i} ${e?"mini":""} ${a?"pe loops":"pg"}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${s}</b></span>
   <span class="window"></span><img class="item"${u} draggable="false" alt="" src="${t(d)}">
  </span><span class="inkP"><b${p}>${o}</b><span>AC-${s}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${m}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`}function Tl(r,{trigger:e,asset:t,close:n,spotlight:i,roomMount:s}){let o=O=>r.querySelector(O),a=o("dialog"),h=o("#list"),c=o("nav"),l=o(".grid"),f=o("#back"),d=document.createElement("style");d.textContent=bl+`
`+_l+yl,r.append(d),e.title="ストア",e.setAttribute("aria-label",e.title),o("#panelTitle").textContent="ストア",c.className="types",l.classList.add("device-grid"),c.insertAdjacentHTML("beforebegin",`<nav class="station" aria-label="売り場"><i class="shuttle"></i>
  ${["端末","アクセサリー","ルーム"].map((O,ne)=>"<button>"+Wn(ne)+O+"</button>").join("")}</nav>`),l.insertAdjacentHTML("afterend",`<div class="departments" hidden></div>
  <section class="room-slot slab" hidden aria-label="ルーム売り場">${Wn(2)}<h2>ルーム</h2><p>家具・壁・床を別画面で試せます。<br>本体の残高や持ち物は変わりません。</p><a class="key" href="/letters/room-study">ROOM試作を開く</a></section>`),o(".surfaces").insertAdjacentHTML("beforeend",`<section class="content more" aria-labelledby="item-title" hidden>
  <div class="stand"><div class="view-pack">
    <button class="cap prev" aria-label="前の商品">${Wn(4)}</button><div class="large-pack"></div>
    <button class="cap next" aria-label="次の商品">${Wn(3)}</button>
   </div>
   <div class="imprintArea ink" aria-live="polite"><div class="caption"><span class="kind"></span><h2 tabindex="-1" id="item-title"></h2></div>
    <div class="spec"><span id="ref"></span><b class="state">未所持</b><b>— pt</b></div></div>
  </div><small class="disclaimer" role="status">展示サンプルのため、購入できません。</small>
  <div class="fit-actions"><button class="key return">一覧に戻る</button><button class="key fit-toggle" hidden>試着する</button></div>
 </section>`);let u=document.createElement("div");u.className="switchboard",h.prepend(u),u.append(o(".station"),c);let p=tn.panel(r,n),m=[...r.querySelectorAll(".station button")],x=o(".departments"),g=o(".more"),E=o(".large-pack"),v=matchMedia("(prefers-reduced-motion: reduce)"),_=0,C=0,M=-1,T,y,w,A=document.createElement("div");A.className="accessory-tabs",A.setAttribute("role","tablist"),A.setAttribute("aria-label","アクセサリーの種類"),A.hidden=!0,u.append(A);let b=Sl(i),R=[0,0,0],S=b.map(()=>0),H=0;function B(O){if(O!==H){S[H]=h.scrollTop,H=O;for(let[ne,Z]of[...A.children].entries())Z.setAttribute("aria-selected",String(ne===H)),Z.tabIndex=ne===H?0:-1,x.children[ne].hidden=ne!==H;h.scrollTop=S[H]}}A.addEventListener("keydown",O=>{if(O.altKey||O.metaKey||O.ctrlKey)return;let ne=b.length-1,Z={ArrowLeft:H===0?ne:H-1,ArrowRight:H===ne?0:H+1,Home:0,End:ne}[O.key];Number.isInteger(Z)&&(O.preventDefault(),O.stopPropagation(),B(Z),A.children[H].focus({preventScroll:!0}))});function q(){for(let[O,{items:ne,feature:Z}]of b.entries()){let j=document.createElement("button");j.type="button",j.id="accessory-tab-"+O,j.setAttribute("role","tab"),j.setAttribute("aria-controls","accessory-panel-"+O),j.setAttribute("aria-selected",String(O===H)),j.tabIndex=O===H?0:-1,j.innerHTML=Wn(O?5:1)+(O?"チェーン":"チャーム"),O&&j.setAttribute("aria-description","連結部品を含む"),j.onclick=()=>B(O),A.append(j);let K=document.createElement("section");K.id="accessory-panel-"+O,K.setAttribute("role","tabpanel"),K.setAttribute("aria-labelledby",j.id),K.hidden=O!==H,K.innerHTML=(Z?'<small class="feature-note ink">No. '+Z.no+"　希少・高価格帯（仮）</small>":"")+'<div class="grid extras"></div>';let ae=K.querySelector(".extras");for(let[ve,ce]of ne.entries()){let ye=ce===Z,Se=document.createElement("button");Se.className="pedestal"+(ye?" hero":""),Se.dataset.state="未所持",Se.dataset.kind=ce.type;let se={charm:"チャーム",chain:"チェーン",connector:"連結部品"}[ce.type];Se.setAttribute("aria-label",ce.ja+"、"+se+"、AC-"+ce.no+(ye?"、希少・高価格帯（仮）":"")+"、未所持、価格未定、詳細"),Se.innerHTML=El(ce,!ye,t)+'<span class="offer ink">'+Wn(ce.chain?5:1)+'<span class="offer-state">未所持</span><b>— pt</b>'+Wn(3)+"</span>",ce.chain||(Se.dataset.sku="AC-"+ce.no,Se.dataset.label=ce.ja+"、チャーム、AC-"+ce.no),Se.onclick=()=>Y(ve,Se),ae.append(Se)}x.append(K)}p(null)}function L(){if(!w)return;let{api:O,host:ne}=w;w=null;try{O?.destroy()}finally{ne.remove(),delete a.dataset.embedded}}function D(){if(!s)return;let O=document.createElement("div");O.className="room-host",a.append(O),a.dataset.embedded="room";let ne=w={host:O};try{if(ne.api=s(O,{entry:"store",onClose:()=>{w===ne&&n()},onSection:Z=>{w!==ne||!["device","accessories"].includes(Z)||(P(Z==="device"?0:1),m[C].focus({preventScroll:!0}))}}),typeof ne.api?.destroy!="function")throw new TypeError("Expected ROOM destroy()");w!==ne&&ne.api.destroy()}catch(Z){w===ne&&(ne.api=null,L()),console.error(Z)}}function P(O){O===C&&w||(L(),R[C]=h.scrollTop,C=O,a.dataset.section=["device","accessory","room"][O],m.forEach((ne,Z)=>ne.setAttribute("aria-pressed",String(O===Z))),o(".shuttle").style.transform="translateX("+100*O+"%)",c.hidden=O!==0,l.inert=O!==0,x.hidden=O!==1,o(".room-slot").hidden=O!==2,O===1&&!A.childElementCount&&q(),A.hidden=O!==1,h.scrollTop=R[O],O===2&&D())}function Y(O,ne){M=O;let Z=b[H].items[O];if(ne&&(_=h.scrollTop,T=ne,h.inert=!0,g.hidden=!1,f.style.visibility="",g.scrollTop=0),E.classList.toggle("highlighted",Z===b[H].feature),E.innerHTML=El(Z,!1,t,!0),o("#item-title").textContent=Z.ja,o("#ref").textContent="AC-"+Z.no+"　"+{charm:"チャーム",chain:"チェーン",connector:"連結部品"}[Z.type],o(".kind").innerHTML=Wn(Z.chain?5:1),p(Z),ne&&o("#item-title").focus({preventScroll:!0}),y?.cancel(),!v.matches){let j=T.querySelector(".pack").getBoundingClientRect(),K=E.getBoundingClientRect(),ae=ne?{transform:"translate("+(j.left-K.left)+"px,"+(j.top-K.top)+"px) scale("+j.width/K.width+")"}:{opacity:.3,transform:"translateY(8px)"};y=E.animate([ae,{opacity:1,transform:"none"}],{duration:ne?460:210,easing:"cubic-bezier(.18,.74,.24,1)"})}}function X(O=!0){M<0||(y?.cancel(),g.hidden=!0,h.inert=!1,f.style.visibility="hidden",O&&(T.focus({preventScroll:!0}),h.scrollTop=_),M=-1,T=null,p(null))}m.forEach((O,ne)=>O.onclick=()=>P(ne));function G(O){let ne=b[H].items.length;Y((M+O+ne)%ne)}return o(".prev").onclick=()=>G(-1),o(".next").onclick=()=>G(1),o(".return").onclick=()=>X(),a.addEventListener("keydown",O=>{O.key==="Escape"&&M>=0&&!O.isComposing&&(O.preventDefault(),O.stopPropagation(),X())},!0),P(0),{back(){return M<0?!1:(X(),!0)},reset(){X(!1),P(0),R.fill(0),S.fill(0),h.scrollTop=0}}}var Xn={mail:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5.6 4.5h12.8q3.6 0 3.6 3.6v7.8q0 3.6 -3.6 3.6h-12.8q-3.6 0 -3.6 -3.6v-7.8q0 -3.6 3.6 -3.6ZM2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6"/>',home:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z"/>',date:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"/>',heart:'<g style="display:var(--pp-hollow,inline)"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g><g style="display:var(--pp-solid,none)"><path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g>',like:'<path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/>',device:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2M9.6 9h4.8q1.6 0 1.6 1.6v2.8q0 1.6 -1.6 1.6h-4.8q-1.6 0 -1.6 -1.6v-2.8q0 -1.6 1.6 -1.6ZM9 18h.1m2.9 0h.1m2.9 0h.1"/>',room:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21"/>',settings:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5M6 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM12 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"/>',cat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"/>',people:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 7.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20"/>',user:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"/>',pin:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22ZM9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z"/>',train:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 2.6h6q5 0 5 5v6.399999999999999q0 5 -5 5h-6q-5 0 -5 -5v-6.399999999999999q0 -5 5 -5ZM4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3"/>',wallet:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"/>',ticket:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"/>',bell:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21"/>',sharing:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M7 10V7a5 5 0 0 1 10 0V10M7 10h10q3 0 3 3v5q0 3 -3 3h-10q-3 0 -3 -3v-5q0 -3 3 -3ZM12 14v2.5"/>',photo:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q3 0 3 3v10q0 3 -3 3h-14q-3 0 -3 -3v-10q0 -3 3 -3ZM2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2"/>',book:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',chat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"/>',reply:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z"/>',edit:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10"/>',zoom:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"/>',trash:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"/>',eye:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/>',external:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"/>',check:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12l5 5L20 6"/>',plus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4V20M4 12H20"/>',minus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12H20"/>',cross:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 5L19 19M5 19L19 5"/>',back:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>',next:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',stack:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"/>',clock:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"/>'};var qs=`:host{font:15px/1.55 var(--seed);color:#26354c;--print:#203650;--quiet:#59677b}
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
`;var Al=`/* Settings and shop share panel.css. Use the family tab's resin insert here, too. */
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
`;var Hl=`/* Shelf dimensions at 390px: 182px plinth, 168px card, 150.3px device.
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
`;var Cl={cherry:`<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,stars:`<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,daisy:Array.from({length:6},(r,e)=>`<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${e*60})" fill="#fffefa"/>`).join("")+'<circle r="2.8" fill="#f7b01e"/>',cloud:`<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`},g1=[[11,8,.84,-12],[44,8,.52,11],[129,10,.63,-8],[156,7,.82,16],[7,44,.68,-14],[88,38,.54,11],[117,51,.74,20],[148,61,1.14,-12],[168,43,.52,16],[26,55,1.02,11],[56,46,.72,-6],[4,76,.82,5],[12,105,1.12,-15],[2,133,.66,10],[8,161,.9,15],[21,188,1.15,-20],[5,208,.65,-6],[47,208,.87,13],[84,207,.56,0],[125,208,.84,-10],[157,201,1.08,20],[140,183,.6,8],[163,164,1.25,-16],[156,142,.66,3],[164,116,.9,10],[154,94,1.1,-8],[166,73,.76,11]],v1=[[24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],[7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]];function x1(r){if(!Object.hasOwn(Cl,r))return"";let e="shop-print-"+r,t=r==="stars"?v1.map(([i,s])=>`<circle cx="${i}" cy="${s}" r="1" fill="#fff7c9"/>`).join(""):"",n=g1.map(([i,s,o,a],h)=>(r==="daisy"&&h>3&&(s+=h%2?1.35:-2,a+=h*7),r==="cloud"&&(a=0,h>5&&(s+=h%2?2.7:-2.5,o*=.92)),r==="cherry"&&h>5&&(a-=8,o*=.96),`<use href="#${e}" transform="translate(${i} ${s}) rotate(${a}) scale(${o})" opacity="${o>.7?.94:.71}"/>`)).join("");return`<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${e}">${Cl[r]}</g></defs>${t}${n}</svg>`}var M1={ice:"Ice Blue",mint:"Mint Green",violet:"Lavender",rose:"Sakura Pink",mandarin:"Mandarin",dusk:"Midnight",cherry:"Cherry Picnic",stars:"Starry Sky",daisy:"Daisy",cloud:"Cotton Cloud"};function Rl({id:r,key:e,pattern:t,name:n,model:i}){return`<span class="sleeve">
    <span class="package" data-print-key="${t?e:"pearl"}">
      <span class="backing" aria-hidden="true">
        ${t?x1(e):""}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${r}</strong></span>
        <span class="toy"><canvas></canvas><img alt="" draggable="false" hidden></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${n}</span>
        <b class="package-name" lang="en" aria-hidden="true">${M1[e]??n}</b>
        <span class="package-model">${i}${t?'<span class="edition">SPECIAL</span>':""}</span>
      </span>
    </span>
  </span>`}var fi=[["01","アイスブルー","ice",!1],["02","チェリーピクニック","cherry",!0],["03","ミントグリーン","mint",!1],["04","ほしぞら","stars",!0],["05","ラベンダー","violet",!1],["06","デイジー","daisy",!0],["07","サクラピンク","rose",!1],["08","チェッカー","checker",!0],["09","マンダリン","mandarin",!1],["10","わたぐも","cloud",!0],["11","ミッドナイト","dusk",!1],["12","ラブレター","love",!0]].map(([r,e,t,n])=>({id:r,name:e,key:t,pattern:n,model:"PP-"+r,price:n?600:300})),Il=new Set(["08","12"]),Zl=fi.filter(r=>!Il.has(r.id)),Ws=new Map(fi.map(r=>[r.id,r])),y1=["ice","rose","mint","violet"];function Pl(r,e=0){return e?y1[e]:Ws.get(r).key}var b1="postpet.letters.shell.v1",Ca="postpet.letters.shop.demo.v1",Ll=1200,_1=["ice","mint","violet","rose","dusk"];function w1(r){let e=_1.includes(r)?fi.find(t=>t.key===r).id:"01";return{owned:[...new Set(["01","03",e])],equipped:e,balance:Ll}}function S1(r,e){if(!r)return e;try{let{owned:t,equipped:n,balance:i}=JSON.parse(r);if(Array.isArray(t)&&t.every(s=>Ws.has(s))&&t.includes(n)&&t.includes("01")&&t.includes("03")&&Number.isSafeInteger(i)&&i>=0&&i<=Ll)return{owned:[...new Set(t)],equipped:n,balance:i}}catch{}return e}function kl(r){let e,t;try{e=r.localStorage,t=e.getItem(b1)}catch{e=null}let n=w1(t),i=new Set,s=n;function o(){if(e)try{s=S1(e.getItem(Ca),n)}catch{e=null}}function a(){return{...s,owned:[...s.owned],persistent:!!e}}function h(){i.forEach(l=>l(a()))}function c(l){s=l;try{e?.setItem(Ca,JSON.stringify(s))}catch{e=null}return h(),{ok:!0,reason:"ok"}}return o(),r.addEventListener("storage",l=>{e&&(l.key===Ca||l.key===null)&&(o(),h())}),{state:a,subscribe(l){return i.add(l),()=>i.delete(l)},buy(l){o();let f=Ws.get(l);return!f||Il.has(l)?{ok:!1,reason:"invalid"}:s.owned.includes(l)?{ok:!1,reason:"owned"}:f.price>s.balance?{ok:!1,reason:"insufficient"}:c({...s,owned:[...s.owned,l],balance:s.balance-f.price})},equip(l){return o(),Ws.has(l)?s.owned.includes(l)?c({...s,equipped:l}):{ok:!1,reason:"unowned"}:{ok:!1,reason:"invalid"}},reset(){return c(n)}}}function Ra(r){if(!r?.[4]||!r[1])return null;let[e,t,n,i]=r,s=((e-1)*.031+.013*n)*t,o=(.021+.012*i)*t,a=-((e-1)*.65+.22*n)*t*Math.PI/180,h=Math.cos(s),c=Math.sin(s),l=Math.cos(o),f=Math.sin(o),d=Math.cos(a),u=Math.sin(a);return[d*h-u*f*c,u*h+d*f*c,-l*c,-u*l,d*l,f,d*c+u*f*h,u*c-d*f*h,l*h]}function Dl(r,e){let t=r.parentElement;if(!t?.classList.contains("turn"))return;if(!e){if(t.hasAttribute("data-lean")){t.removeAttribute("data-lean");for(let f of["screen","keys","roll","offset","shade"])t.style.removeProperty("--lean-"+f)}return}let n=(f,d)=>t.style.setProperty("--lean-"+f,d),i=f=>f*100/3+"cqw",s=(f,d)=>i(f)+" "+i(d),o=.024*e[3]+.36*e[6],a=.024*(1-e[4])-.36*e[7],h=Math.atan2(-e[1],e[0]),c=.206+1.5*(1-736/852);n("offset",s(o+c*Math.sin(h),a+c*(1-Math.cos(h)))),n("roll",h+"rad");let l="matrix("+[e[0],-e[1],-e[3],e[4],0,0].join(",")+")";n("screen","translate("+i(o)+","+i(a)+") "+l),n("keys","translate("+i(.36*e[6])+","+i(-.36*e[7])+") "+l),n("shade",s(o*.45,a*.55)),t.setAttribute("data-lean","")}function Ia(r,e){for(let t=0;t<r.length;t+=3){let n=r[t],i=r[t+1],s=r[t+2];r[t]=e[0]*n+e[3]*i+e[6]*s,r[t+1]=e[1]*n+e[4]*i+e[7]*s,r[t+2]=e[2]*n+e[5]*i+e[8]*s}}var Hn="#fffdf4",E1="#ed194e",Tr={cherry(r){r.strokeStyle="#19654d",r.lineWidth=.117,r.lineCap="round",r.beginPath(),r.moveTo(-.5,-.31),r.quadraticCurveTo(.02,.1,.1,.83),r.quadraticCurveTo(.14,.14,.54,-.33),r.stroke(),r.fillStyle="#128654",r.beginPath(),r.moveTo(.09,.78),r.quadraticCurveTo(-.51,1.1,-.88,.57),r.quadraticCurveTo(-.2,.35,.09,.78),r.fill();for(let e of[-.47,.47]){let t=e<0?-.38:-.24;vn(r,e,t,.46,"#ba1739"),vn(r,e,t+.05,.435,"#ff1549"),vn(r,e-.18,t+.23,.103,Hn)}},daisy(r){r.fillStyle="#fff";for(let e=0;e<6;e++)r.beginPath(),r.ellipse(.65,0,.35,.152,0,0,Math.PI*2),r.fill(),r.rotate(Math.PI/3);vn(r,0,0,.36,"#ffbf16")},cloud(r){for(let e of[-.575,0,.575])vn(r,e,-.185,.425,"#fff");vn(r,0,.012,.63,"#fff")},love(r,e=Hn){r.fillStyle=e,r.beginPath(),r.moveTo(0,.47);for(let t of[1,-1])t===-1&&r.moveTo(0,.47),r.bezierCurveTo(t*.43,1.21,t*1.39,.62,t*.81,-.1),r.lineTo(0,-.91),r.lineTo(0,.47);r.fill()},stars(r){r.fillStyle="#ffda48",r.beginPath(),r.moveTo(.91,0);for(let e of[1,-1])r.quadraticCurveTo(e*.18,e*.12,0,e*1.1),r.quadraticCurveTo(-e*.18,e*.12,-e*.91,0);r.fill()}};function vn(r,e,t,n,i){r.beginPath(),r.fillStyle=i,r.arc(e,t,n,0,Math.PI*2),r.fill()}function T1(r){r.fillStyle=Hn,r.beginPath(),r.roundRect(-1,-.64,2,1.28,.1),r.fill(),r.strokeStyle="#ff91ad",r.lineWidth=.07,r.beginPath(),r.moveTo(-.96,.58),r.lineTo(0,-.13),r.lineTo(.96,.58),r.stroke(),r.scale(.4,.4),Tr.love(r,E1)}function A1(r){for(let e of[-1,1]){let t=n=>e*(.67-.11*n-.24*n*n);for(let n=0;n<6;n++)for(let i=0;i<2;i++){let s=.32-n*.1,o=i*.093;r.fillStyle=(n+i)%2?"#1e2744":Hn,r.beginPath(),r.moveTo(t(s)+e*o,s),r.lineTo(t(s)+e*(o+.094),s),r.lineTo(t(s-.101)+e*(o+.094),s-.101),r.lineTo(t(s-.101)+e*o,s-.101),r.fill()}}for(let e=-5;e<5;e++)for(let t=0;t<2;t++){let n=e*.103,i=.779+t*.1;r.fillStyle=(e+t)%2?"#202741":Hn,r.beginPath(),r.moveTo(n,i-.45*n*n),r.lineTo(n+.104,i-.45*(n+.104)**2),r.lineTo(n+.104,i+.101-.45*(n+.104)**2),r.lineTo(n,i+.101-.45*n*n),r.fill()}}function H1(r,e,t){r.beginPath(),r.rect(-1.02,-1.18,2.04,2.36),r.roundRect(-.596,-.496,1.192,1.04,.085),r.rect(-.105,1.049,.21,.131);for(let n of[-.299,0,.299]){let i=n?-.772:-.84;r.moveTo(n+.112,i),r.arc(n,i,.112,0,Math.PI*2)}r.clip("evenodd");for(let n=0;n<7;n++){let i=1.113-n*.345;for(let s=-3;s<=3;s++){let o=.051+(s-(n%2?0:.5))*.378;e(o,i,t==="stars"?.108:.116),t==="stars"&&vn(r,o-.057,i-.13,.014,"#ffda48")}}}function Za(r){if(!Object.hasOwn(Tr,r)&&r!=="checker")return null;let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d");t.setTransform(320,0,0,-320,384,384);function n(i,s,o,a=0,h=Tr[r],c){t.save(),t.translate(i,s),t.rotate(a),t.scale(o,o),h(t,c),t.restore()}if(r==="checker")A1(t);else if(r==="stars"||r==="daisy"||r==="cloud")H1(t,n,r);else{let i=r==="love"?T1:Tr[r];n(0,.837,.151,.09,i);for(let s of[-1,1])n(s*.489,.67,.078,-s*.29),n(s*.786,.073,.111,-s*.19),n(s*.662,-.553,.069,s*.2),vn(t,s*.228,.813,.024,Hn),vn(t,s*.75,-.135,.021,Hn),vn(t,s*.732,.269,.024,Hn),n(s*.237,-.967,.052,s*.29,Tr[r],Hn)}return e}function Nl(r,e,t,n,i,s){let o=Math.cos(n),a=Math.sin(n),h=3/t;for(let c=0;c<t;c++){let l=1.73-(c+.5)*h;if(Math.abs(l)>(s?1.12:1.07))continue;let f=Math.floor(384-320*l)*768;for(let d=0,u=c*t;d<t;d++,u++){if(e[u]===-3)continue;let p=(d+.5)*h-1.5,m=p*o-e[u]*a;if(Math.abs(m)>.93)continue;let x=p*a+e[u]*o,g=s?s[0]*m+s[1]*l+s[2]*x:m,E=s?s[3]*m+s[4]*l+s[5]*x:l,v=i[(s?Math.floor(384-320*E)*768:f)+Math.floor(384+320*g)];if(!v)continue;let _=r[u],C=_&255,M=_>>8&255,T=_>>16&255,y=(v>>>24)*(.89/255),w=(C+M+T)/765,A=Math.max(0,w-.69)*172,b=.7+.36*w,R=(S,H)=>Math.min(255,S*(1-y)+(b*H+A)*y);r[u]=4278190080|R(C,v&255)|R(M,v>>8&255)<<8|R(T,v>>16&255)<<16}}}var $i={ice:{name:"アイスブルー",swatch:"#60cdff",rgb:[6409215,5283054,11920639,9684479,16734876,16745147,11873392],trans:[.81,.957,1]},mint:{name:"ミントグリーン",swatch:"#59dfbb",rgb:[3730877,2137749,12255210,6942671,16758574,16764740,12808497],trans:[.73,1,.895]},violet:{name:"ラベンダー",swatch:"#b094fa",rgb:[11962623,7821018,15125503,12164607,3070918,7208921,1664404],trans:[.905,.8,1]},rose:{name:"サクラピンク",swatch:"#ff89b7",rgb:[16745133,15224457,16763100,16752070,15941488,16733569,11215701],trans:[1,.76,.88]},mandarin:{name:"マンダリン",swatch:"#ff973f",rgb:[16748597,14899986,16767645,16753976,16011272,16740387,11221002],trans:[1,.75,.42]},dusk:{name:"ミッドナイト",swatch:"#3655a2",rgb:[3424657,2173289,8886236,4675231,12178926,11329279,5003667],trans:[.54,.62,.86]},cherry:{name:"チェリーピクニック",swatch:"#ff91a1",rgb:[16749216,15349861,16763066,16750714,14163770,16065341,9574981],trans:[1,.79,.77]},stars:{name:"ほしぞら",swatch:"#5161cf",rgb:[5529036,2367859,11581183,6775276,16763448,16767848,10114584],trans:[.63,.64,.99]},daisy:{name:"デイジー",swatch:"#69dcc1",rgb:[5039807,1352844,11730923,5959886,16759841,16767282,13399580],trans:[.75,1,.87]},checker:{name:"チェッカー",swatch:"#8695ad",rgb:[8753576,4277597,13226974,10069181,15677198,16729364,9840677],trans:[.79,.8,.79]},cloud:{name:"わたぐも",swatch:"#5dc2ff",rgb:[6671103,2655456,12906495,8765439,14743039,13825791,3636942],trans:[.77,.94,1]},love:{name:"ラブレター",swatch:"#ff6495",rgb:[16734095,15210843,16760021,16740771,16764626,16760783,10887508],trans:[1,.62,.78]}},it=new Float32Array(65536*13),Fl=!1;function C1(){let r=n=>Math.max(0,Math.min(1,n)),e=(n,i,s)=>r((i+s-Math.abs(n))/(2*s)),t=(n,i,s,o)=>e(n,s,.054)*e(i,o,.047);for(let n=0;n<65536;n++){let i=(n%256-127.5)/127.5,s=((n>>8)-127.5)/127.5,o=Math.sqrt(i*i+s*s);o>1&&(i/=o,s/=o);let a=Math.sqrt(Math.max(1e-5,1-i*i-s*s)),h=1-a,c=2*i*a,l=2*s*a,f=2*a*a-1,d=r(-.51*i+.65*s+.58*a),u=r(.83*i-.53*s+.29*a),p=r(-.39*i+.55*s+.74*a)**24,m=(t(c+.39+l*.28,l-.6,.32,.09)*.87+t(c+.78-l*.2,l-.12,.035,.55)*.9+t(c-.84+l*.21,l-.24,.047,.41)*.93+t(c-.33,l+.79,.43,.03)*.52)*r(1+f*2),x=(t(c+.66,l-.05,.075,.7)+t(c-.53,l+.02,.19,.73))*r(-f*3),g=r(c*.74-l*.66)**5,E=h**2,v=t(c+.16+l*.38,l-.41,.5,.025)*r(2*f)+t(c-.67,l+.07,.019,.62)*r(2*f),_=m*79+x*92+p*29+v*38+E*12,C=1-.54*t(l+.68+c*.26,c,.17,.84)*r(-3*f)-.51*h**5-.24*t(c-.87,l+.24,.073,.48)*r(f*8),M=.5+.5*Math.sin(57*a+c*7+l*3),T=28*M*h+52*E*Math.pow(M,4),y=n*13;it[y]=h,it[y+1]=E,it[y+2]=d,it[y+3]=u,it[y+4]=m,it[y+5]=p,it[y+6]=g,it[y+7]=_,it[y+8]=C,it[y+9]=T,it[y+10]=l,it[y+11]=c,it[y+12]=x}Fl=!0}var Ul=[0,1,14,16,2,3,15];function Pa(r="ice",e=!1,t=!1){Fl||C1();let n=256,i=new Uint8Array(18*n*n*4),s=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],{rgb:o,trans:a}=$i[r];Ul.forEach((c,l)=>s[c]=o[l]);let h=c=>Math.max(0,Math.min(1,c));for(let c of t?Ul:s.keys()){let l=s[c],f=l>>16,d=l>>8&255,u=l&255;for(let p=0,m=0;p<65536;p++,m+=13){let x=it[m],g=it[m+1],E=it[m+2],v=it[m+3],_=it[m+4],C=it[m+5],M=it[m+6],T=it[m+7],y=it[m+8],w=it[m+9],A=it[m+10],b=it[m+11],R=it[m+12],S=(c<<18)+p*4,H=f,B=d,q=u,L=0;if(c===0||c===1||c===14||c===16){let D=(c===0?.13:c===16?.16:c===14?.13:.31)+(r==="ice"?0:r==="dusk"?.11:.075),P=h(D+.3*x+.65*g+.034*E);if(L=(1-P)*255,H=(H-44*x)*P*y+T+M*38+w,B=(B-85*x)*P*y+T+7*E+w,q=q*P*(.31+.69*y)+T+M*19+w,e&&r!=="ice"){let Y=Math.min(a[0]/.81,a[1]/.957,a[2]);H+=L*.73*(a[0]-Y*.81),B+=L*.73*(a[1]-Y*.957),q+=L*.73*(a[2]-Y),L*=Y}}else if(c===2||c===3||c===15){let D=.77+.24*E-.07*v,P=_*44+C*130+x*36+23*M;H=H*D+P+25,B=B*D+P+19*E,q=q*D+P+30}else if(c===4||c===5||c===13){let D=.42+.45*E+.18*A+.14*b+_*.55+R*.83+.33*g+.17*Math.sin(A*15+b*4);H=H*D+25,B=B*D+24,q=q*D+32}else{let D=.69+.4*E+.18*v,P=11*_+12*C+x*15;H=H*D+P,B=B*D+P,q=q*D+P}i[S]=Math.max(0,Math.min(255,H)),i[S+1]=Math.max(0,Math.min(255,B)),i[S+2]=Math.max(0,Math.min(255,q)),i[S+3]=L}}return i}var Xs;function Bl(r){let e=new Map;return(t,n)=>{if(!e.has(t)){let i=Pa(t,r,!0);e.set(t,[0,1,2,3,14,15,16].map(s=>[s,i.slice(s<<18,s+1<<18)]))}for(let[i,s]of e.get(t))n(i,s)}}async function R1(){let r=await fetch("mesh.gzdata");if(!r.ok)throw Error("mesh");let e=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,n]=new Uint32Array(e,0,2);if(t!==192532||n!==263840||e.byteLength!==8+t*25+n*12)throw Error("geometry");return{bytes:e,nv:t,nt:n}}var Ol=[1,0,0,0,1,0,0,0,1];function zl(r,e,t){let n=Math.hypot(e,t);if(!r||!n)return Ol;let i=e/n,s=-t/n,o=.34*n*r,a=Math.cos(o),h=Math.sin(o),c=a-1;return[1+c*i*i,c*i*s,-h*i,c*i*s,1+c*s*s,-h*s,h*i,h*s,a]}function I1(r,e,t,n){let i=r.memory.buffer;new Uint8Array(i,r.geo(),e.bytes.byteLength).set(new Uint8Array(e.bytes)),new Uint8Array(i,r.atlas(),t.length).set(t);let s=document.createElement("canvas");s.width=852,s.height=736;let o=s.getContext("2d");o.drawImage(n,0,-112),new Uint8Array(i,r.screen(),852*736*4).set(o.getImageData(0,0,852,736).data),r.init();let a=new Float32Array(i,r.geo()+8,3*e.nv),h=new Float32Array(e.bytes,8,3*e.nv),c=new Float32Array(i,r.geo()+8+12*e.nv,3*e.nv),l=new Float32Array(e.bytes,8+12*e.nv,3*e.nv),f=new Uint8Array(e.bytes,8+24*e.nv+12*e.nt,e.nv),d=[[],[],[]];f.forEach((E,v)=>{let _=3*v;(E===2||E===15)&&a[_+1]<0&&d[1+Math.round(a[_]/.299)].push(_)});let u=!1,p=-1,m="ice",x,g=Bl(!0);return(E,v,_=-1,C="ice",M)=>{if(m!==C){let L=Za(C);x=L&&new Uint32Array(L.getContext("2d").getImageData(0,0,L.width,L.height).data.buffer),g(C,(D,P)=>new Uint8Array(i,r.atlas()+(D<<18),P.length).set(P)),m=C}let[T,y,w,A]=Array.isArray(_)?_:[-1,0,0,0];u&&(a.set(h),c.set(l));for(let L of new Set([p,T]))if(L>=0){let D=L===T?y:0,P=(L-1)*.299,Y=L===1?-.84:-.772,X=zl(D,w,A);for(let G of d[L]){let O=h[G]-P,ne=h[G+1]-Y,Z=h[G+2]-.379;a[G]=P+X[0]*O+X[3]*ne+X[6]*Z,a[G+1]=Y+X[1]*O+X[4]*ne+X[7]*Z-.008*D,a[G+2]=.379+X[2]*O+X[5]*ne+X[8]*Z-.047*D;let j=l[G],K=l[G+1],ae=l[G+2];c[G]=X[0]*j+X[3]*K+X[6]*ae,c[G+1]=X[1]*j+X[4]*K+X[7]*ae,c[G+2]=X[2]*j+X[5]*K+X[8]*ae}}p=T,u=!!M,M&&(Ia(a,M),Ia(c,M));let b=Math.min(1080,Math.max(820,Math.round(devicePixelRatio*(E.parentElement?.clientWidth||360))));E.width!==b&&(E.width=E.height=b);let R=r.draw(b,Math.cos(v),Math.sin(v)),S=new Uint32Array(i,R,b*b),H=R+1080*1080*4,B=r.depthBuffer?.()??H,q=B+b*b*4<=i.byteLength&&new Float32Array(i,B,b*b);if(q&&q[0]===-3&&q[q.length-1]===-3){for(let L=0;L<S.length;L++)q[L]===-3&&(S[L]=0);x&&Nl(S,q,b,v,x,M)}E.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,R,b*b*4),b,b),0,0)}}var Z1=`#version 300 es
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
}`,P1=`#version 300 es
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
}`;function L1(r,e,{bytes:t,nv:n,nt:i},s,o){let a=e.createProgram();for(let[P,Y]of[[e.VERTEX_SHADER,Z1],[e.FRAGMENT_SHADER,P1]]){let X=e.createShader(P);if(e.shaderSource(X,Y),e.compileShader(X),!e.getShaderParameter(X,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(X));e.attachShader(a,X)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));e.useProgram(a);let h=P=>e.getUniformLocation(a,P),c=h("rot"),l=h("width"),f=new Uint8Array(t,8+24*n+12*i,n),d=new Uint32Array(t,8+24*n,i*3),u=[[],[],[]];for(let P=0;P<d.length;P+=3){let Y=f[d[P]];u[Y===0?2:Y===1||Y===14||Y===16?1:0].push(d[P],d[P+1],d[P+2])}let p=new Uint32Array(d.length),m=0,x=u.map(P=>{let Y=m*p.BYTES_PER_ELEMENT;return p.set(P,m),m+=P.length,[P.length,Y]});e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let P=0;P<3;P++)e.enableVertexAttribArray(P),e.vertexAttribPointer(P,P===2?1:3,P===2?e.UNSIGNED_BYTE:e.FLOAT,!1,0,P===2?f.byteOffset:8+P*12*n);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,p,e.STATIC_DRAW);function g(P,Y){e.activeTexture(e.TEXTURE0+Y);let X=e.createTexture();return e.bindTexture(P,X),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(P,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(P,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),X}e.uniform1i(h("lcd"),0),e.uniform1i(h("studio"),1),e.uniform1i(h("under"),2);let E=h("printed");e.uniform1i(h("printLayer"),3),g(e.TEXTURE_2D,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),g(e.TEXTURE_2D,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),g(e.TEXTURE_2D_ARRAY,1),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA8,256,256,18,0,e.RGBA,e.UNSIGNED_BYTE,s);let v=r.width,_=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,_),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,v,v);let C=()=>{let P=g(e.TEXTURE_2D,2);e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,v,v);let Y=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,Y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,_),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:P,fb:Y}},M=C(),T=C();e.enable(e.DEPTH_TEST),e.clearColor(1,1,1,0),e.uniform1f(l,v),e.viewport(0,0,v,v);let y=P=>e.drawElements(e.TRIANGLES,x[P][0],e.UNSIGNED_INT,x[P][1]);function w(P,Y){e.bindFramebuffer(e.READ_FRAMEBUFFER,P.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,Y),e.blitFramebuffer(0,0,v,v,0,0,v,v,e.COLOR_BUFFER_BIT,e.NEAREST)}let A=h("lean"),b=h("cap"),R=h("tilt"),S=h("transmission"),H=Bl(!1),B="ice";e.uniform3fv(S,$i.ice.trans);function q(P,Y=-1,X="ice",G){if(B!==X){let K=Za(X);e.uniform1i(E,K?1:0),K&&(e.activeTexture(e.TEXTURE3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,K)),e.activeTexture(e.TEXTURE1),H(X,(ae,ve)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ae,256,256,1,e.RGBA,e.UNSIGNED_BYTE,ve)),e.activeTexture(e.TEXTURE2),e.uniform3fv(S,$i[X].trans),B=X}let[O,ne,Z,j]=Array.isArray(Y)?Y:[-1,0,0,0];e.uniformMatrix3fv(A,!1,G||Ol),e.uniformMatrix3fv(R,!1,zl(ne,Z,j)),e.uniform4f(b,(O-1)*.299,ne,Z,j),e.uniform2f(c,Math.cos(P),Math.sin(P)),e.bindFramebuffer(e.FRAMEBUFFER,M.fb),e.bindTexture(e.TEXTURE_2D,T.tex),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),y(0),w(M,T.fb),e.bindTexture(e.TEXTURE_2D,M.tex),y(1),w(T,M.fb),e.bindTexture(e.TEXTURE_2D,T.tex),y(2),w(M,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}q(0);let L=new Uint8Array(128);e.readPixels(Math.floor(v*.79),Math.floor(v*.425),1,32,e.RGBA,e.UNSIGNED_BYTE,L);let D=0;for(let P=0;P<L.length;P+=4)L[P+1]>108&&L[P+2]>140&&D++;if(e.getError()!==e.NO_ERROR||D<16)throw Error("Missing transmission in material preview");return tn.bind({gl:e,W:v,program:a,a:M,b:T,output:r,transfer:w,pressPose:Ra}),(P,Y,X,G,O)=>{if(e.isContextLost())throw Error("context lost");q(Y,X,G,O),P.width!==v&&(P.width=P.height=v);let ne=P.getContext("2d");ne.clearRect(0,0,v,v),ne.drawImage(r,0,0)}}async function Vl(r){let e=document.createElement("canvas");e.width=e.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let t=R1(),n=fetch("raster.wasm").then(f=>f.arrayBuffer()).then(f=>WebAssembly.compile(f)).catch(()=>null),i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,depth:!1,antialias:!1}),s=Pa(),o=await t,a,h;if(i)try{a=L1(e,i,o,s,r)}catch(f){console.warn(f)}let c=await n,l=()=>{if(!c)throw Error("Software renderer unavailable");return h??=I1(new WebAssembly.Instance(c).exports,o,s,r)};return a||(a=l()),Xs=(f,d,u,p,m)=>{let x=Ra(p);try{a(f,d,p,m,x)}catch(g){console.warn(g),tn.lost(),a=l(),a(f,d,p,m,x)}Dl(f,x)}}var La,Gl,ql;function Ys(r,e,t=0){if(!Xs||!Object.hasOwn($i,e))return!1;La??=document.createElement("canvas"),(e!==Gl||t!==ql)&&(Xs(La,t,!1,-1,e),Gl=e,ql=t);let n=r.getContext("2d"),i=r.width;n.clearRect(0,0,i,i),n.drawImage(La,0,0,i,i);let s=Math.cos(t),o=document.querySelector(".room canvas.scene");return s>.09&&o?.width&&o.height&&!o.closest(".static-room")&&(n.save(),n.translate(i*(.5+.12*Math.sin(t)),i*(.5+.206/3)),n.scale(i*s/3,i/3),n.beginPath(),n.roundRect(-.56,-.484,1.12,.968,.064),n.clip(),n.drawImage(o,-.56,-.484,1.12,.968),n.restore()),!0}var $s=-.28,k1=2*Math.PI,D1=(r,e)=>Math.atan2(Math.sin(e-r),Math.cos(e-r));function Wl(r,e,t,n){let i=r.querySelector("canvas"),s=r.querySelector("img"),o=e.querySelector("span"),a=r.getRootNode().querySelector("#gesture"),h,c,l,f,d,u,p,m,x;function g(){clearTimeout(d),h&&!f&&(f=requestAnimationFrame(E))}function E(M){if(f=0,!h)return;let T=Math.max(0,Math.min(M-u,70));if(u=M,l){let{from:b,distance:R,time:S,ms:H}=l,B=Math.max(0,Math.min((M-S)/H,1));p=b+R*B*B*(3-2*B),B===1&&(l=null)}else if(!c&&m){let b=Math.exp(-T*.0054);p+=m*(1-b)/.0054,m*=b,Math.abs(m)<8e-5&&(m=0)}let y=!!(l||m||c),w=Math.cos(p)<0,A=Ys(i,h.key,p);w!==x&&(x=w,o.textContent=x?"表面を見る":"裏面を見る",A||n(s,h,x)),a.hidden=!A,s.hidden=A,y&&!c?g():(!A||!t&&!w)&&(d=setTimeout(g,A?75:400))}function v(M,T){m=0,t?(p+=M,l=null):l={time:performance.now(),from:p,distance:M,ms:T},g()}function _(){let M=(Math.floor(p/Math.PI+.5)+1)*Math.PI;v(M-p,830)}e.onclick=_,r.onclick=M=>{M.detail||_()},r.onkeydown=M=>{(M.key==="ArrowRight"||M.key==="ArrowLeft")&&(M.preventDefault(),v(M.key==="ArrowLeft"?-Math.PI/6:Math.PI/6,220))},r.onpointerdown=M=>{!M.isPrimary||M.button!==0||(r.setPointerCapture(M.pointerId),c={id:M.pointerId,x:M.clientX,last:M.clientX,time:M.timeStamp,from:p,moved:!1},m=0,l=null)},r.onpointermove=M=>{if(!c||c.id!==M.pointerId)return;let T=M.clientX-c.x;if(!c.moved&&Math.abs(T)<4)return;c.moved=!0;let y=k1/(r.clientWidth*.94);p=c.from+T*y;let w=(M.clientX-c.last)*y/Math.max(8,M.timeStamp-c.time);m=Math.max(-.022,Math.min(.022,.45*m+.55*w)),c.time=M.timeStamp,c.last=M.clientX,g()},r.onpointerup=M=>{if(!c||c.id!==M.pointerId)return;let T=c;if(c=null,!T.moved){_();return}(t||M.timeStamp-T.time>85)&&(m=0),g()},r.onpointercancel=r.onlostpointercapture=M=>{c?.id===M.pointerId&&(m=0,c=null,g())};function C(){cancelAnimationFrame(f),clearTimeout(d),f=0,c=l=h=null,m=0}return{start(M,T){C(),h=M,x=null,i.width=i.height=Math.min(1080,Math.ceil(r.clientWidth*Math.max(2,devicePixelRatio))),s.hidden=!0,u=performance.now(),p=T&&!t?$s:0,p&&(l={time:u,from:p,distance:-p,ms:720}),E(u)},returnToShelf(){c=null,v(D1(p,$s),520)},stop:C}}var Yn=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+r+'">'+Xn[r]+"</svg>",$n=r=>r.toLocaleString("ja-JP")+" pt",Js=new WeakMap;function Xl(r,e){let t=0,n=[350,1100];r.style.opacity="0",delete r.dataset.failed;function i(){r.onload=r.onerror=null}function s(){r.onload===s&&(r.style.opacity="",i())}function o(){if(r.onerror===o){if(t===n.length){r.dataset.failed="1",i();return}setTimeout(()=>{r.onerror===o&&r.isConnected&&(r.src=e)},n[t++])}}r.onload=s,r.onerror=o,r.src=e}function Yl({viewer:r,asset:e,store:t,reduced:n,roomMount:i,spotlight:s}){if(Js.has(r))return Js.get(r);let o=document.createElement("div");o.dataset.ppShop="1";let a=o.attachShadow({mode:"open"});a.innerHTML=`
 <style>${qs}
${Al}
${Hl}</style>
 <dialog class="shop" aria-labelledby="panelTitle">
  <div class="bar">
   <button class="cap" id="back" aria-label="戻る">${Yn("back")}</button>
   <h2 tabindex="-1" id="panelTitle">端末ショップ</h2>
   <button class="cap" id="close" aria-label="閉じる">${Yn("cross")}</button>
  </div>
  <div class="surfaces">
   <section class="content" id="list">
    <nav aria-label="種類">
     <i class="lens"></i><button>カラー</button><button>スペシャル</button><button>所持中</button>
    </nav>
    <div class="wallet ink">${Yn("wallet")}<span>所持ポイント</span><small>（試作）</small><b id="balance"></b></div>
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
      <button class="cap" id="left" aria-label="前の端末">${Yn("back")}</button>
      <button class="cap" id="right" aria-label="次の端末">${Yn("next")}</button>
     </div>
     <div class="rotate">
      <small id="gesture">左右にドラッグして回転</small>
      <button id="turn">
       <svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7C-4 9 2 17 12 17s16-8 3-10m3-3-3 3 3 3"/></svg>
       <span>裏面を見る</span>
      </button>
     </div>
     <div class="imprintArea ink">
      <div class="caption">${Yn("device")}<h2 tabindex="-1" id="name"></h2></div>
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
 </dialog>`;let h=document.createElement("button");h.type="button",h.className="pp-shop-key",h.title="端末ショップ",h.setAttribute("aria-label",h.title),h.setAttribute("aria-haspopup","dialog"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 1 0 0 18.4c1.9 0 2.7-1.6 1.6-3.1-1.6-2.3.1-3.9 2.5-3.9h1.8c2.3 0 3.4-1.4 3.4-3.5C21.3 6.2 16.8 2.8 12 2.8Z"/><g fill="currentColor" stroke="none"><circle cx="7.1" cy="12.6" r="1.35"/><circle cx="9.3" cy="8.1" r="1.35"/><circle cx="14.7" cy="7.7" r="1.35"/></g></svg>';let c=document.createElement("style");c.textContent=".pp-shop-key{display:grid;place-items:center;position:absolute;right:3%;bottom:4%;width:44px;height:44px;z-index:3;touch-action:manipulation;background:none;border:none;padding:0;color:var(--mute,#596273);cursor:pointer}.pp-shop-key svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}.viewer:has(.pp-shop-key):not(:has(.stage.open)):not(.in-hand) .inspect{bottom:calc(4% + 45px)}.viewer:has(.stage.open) .pp-shop-key,.viewer.in-hand .pp-shop-key{display:none}html.pp-shop-open{overflow:hidden}",document.head.append(c),document.body.append(o),r.append(h);let l=se=>a.querySelector(se),f=l("dialog"),d=l("#list"),u=l(".grid"),p=[...a.querySelectorAll("nav button")],m=l("#detail"),x=l(".big"),g=l("#action"),E=l("#buy"),v=se=>se.focus({preventScroll:!0}),_=(se,de)=>e("d"+fi.indexOf(se)+"-"+Number(de)+".webp"),C=Wl(x,l("#turn"),n,(se,de,me)=>Xl(se,_(de,me))),M=new Map,T=0,y=[],w=null,A=!1,b=!1,R,S,H,B=(se,de)=>de.owned.includes(se.id),q=(se,de)=>de.equipped===se.id?"使用中":B(se,de)?"所持中":"";function L(se){let de=document.createElement("button");return de.className="pedestal",de.innerHTML=Rl(se)+`
    <span class="offer ink">
     ${Yn("device")}<span class="offer-state"></span>
     <b>${$n(se.price)}</b>${Yn("next")}
    </span>`,de.onclick=()=>ne(se),de}function D(){if(!f.open||w)return;let se=y.filter(z=>!M.get(z).dataset.rendered);if(!se.length)return;let de=se.find(z=>M.get(z).querySelector("img").hidden)||se[0],me=M.get(de),be=me.querySelector("canvas"),Ne=me.querySelector("img"),Oe=Math.min(420,Math.ceil(be.offsetWidth*Math.max(2,devicePixelRatio)));if(be.width=be.height=Oe,Ys(be,de.key,$s))me.dataset.rendered="1",Ne.hidden=!0;else if((Ne.hidden||Ne.dataset.failed)&&(Ne.hidden=!1,Xl(Ne,_(de,!1))),!se.some(z=>M.get(z).querySelector("img").hidden)){H=setTimeout(D,500);return}R=requestAnimationFrame(D)}function P(){let se=t.state();l("#balance").textContent=$n(se.balance);for(let me of a.querySelectorAll(".warning"))me.hidden=se.persistent,me.textContent="保存できないため、変更はこのページを開いている間だけ有効です。";y=Zl.filter(me=>T===0?!me.pattern:T===1?me.pattern:B(me,se));for(let me of y){M.has(me)||M.set(me,L(me));let be=M.get(me),Ne=q(me,se);be.dataset.state=Ne,be.querySelector(".offer-state").textContent=Ne||"未所持"}let de=y.map(me=>M.get(me));(de.length!==u.children.length||de.some((me,be)=>me!==u.children[be]))&&u.replaceChildren(...de),cancelAnimationFrame(R),clearTimeout(H),w?b||G():R=requestAnimationFrame(D)}function Y(se){T=se,X(!1),p.forEach((de,me)=>de.setAttribute("aria-pressed",me===T)),l(".lens").style.transform="translateX("+T*100+"%)",P(),d.scrollTop=0}p.forEach((se,de)=>se.onclick=()=>Y(de));function X(se){l("#reset").hidden=se,l("#askReset").hidden=!se,se&&(l("#keep").focus(),d.scrollTop=d.scrollHeight)}l("#reset").onclick=()=>X(!0),l("#keep").onclick=()=>{X(!1),v(l("#reset"))},l("#restore").onclick=()=>{t.reset(),Y(0),v(p[0])};function G(se=!1){let de=t.state(),me=w,be=B(me,de),Ne=de.equipped===me.id,Oe=me.price-de.balance;(be||Oe>0)&&(A=!1),l("#name").textContent=me.name,l("#model").textContent=me.model,l("#status").textContent=q(me,de),l("#price").textContent=$n(me.price),l("#message").textContent=A?"この端末を購入しますか？":se?"購入しました":!be&&Oe>0?"あと "+$n(Oe)+" 必要です":"",l("#calculation").textContent=A?"購入後の残高　"+$n(de.balance)+" → "+$n(de.balance-me.price):"所持ポイント（試作）　"+$n(de.balance),g.hidden=A,g.disabled=Ne||!be&&Oe>0,g.textContent=Ne?"使用中":be?"着せ替える":$n(me.price)+" で購入する",l("#buy").hidden=l("#cancel").hidden=!A,l("#left").hidden=l("#right").hidden=y.length<2||A}g.onclick=()=>{b||!w||(B(w,t.state())?t.equip(w.id).ok?ce():G():(A=!0,G(),A&&l("#cancel").focus()))},l("#cancel").onclick=()=>{A=!1,G(),g.focus()},E.onclick=()=>{if(!A||!w||b)return;A=!1;let se=t.buy(w.id);G(se.ok),g.focus()};function O(se,de=!1){S?.cancel();let me=M.get(se).querySelector(".toy");me.style.visibility="hidden";let be=me.getBoundingClientRect(),Ne=x.getBoundingClientRect(),Oe=be.x+be.width/2-Ne.x-Ne.width/2,z=be.y+be.height/2-Ne.y-Ne.height/2,Ee=[{transform:"translate("+Oe+"px,"+z+"px) scale("+be.width/Ne.width+") rotate(10deg)"},{transform:"translate(0,-3px) scale(1.014) rotate(-2deg)",offset:.74},{transform:"none"}];n||(de&&(Ee.reverse(),Ee[1].offset=.16),S=x.animate(Ee,{duration:de?600:900,fill:"both",easing:de?"cubic-bezier(.45,0,.14,1)":"cubic-bezier(.18,.62,.24,1)"}))}function ne(se,de=0){b||(w&&(M.get(w).querySelector(".toy").style.visibility=""),w=se,A=!1,G(),d.inert=!0,m.hidden=!1,m.scrollTop=0,l("#back").style.visibility="",C.start(se,!de),de?n||(S?.cancel(),S=x.animate([{opacity:.3,transform:"translateX("+de*42+"px) scale(.96)"},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.74,.24,1)"})):(v(l("#name")),O(se)))}function Z(se){w&&!A&&ne(y[(y.indexOf(w)+se+y.length)%y.length],se)}l("#left").onclick=()=>Z(-1),l("#right").onclick=()=>Z(1);function j(){b=!1,A=!1;for(let se of u.querySelectorAll(".toy"))se.style.visibility="";d.classList.remove("returning"),S?.cancel(),S=null,C.stop(),m.hidden=!0,m.inert=!1,m.classList.remove("returning"),d.inert=!1,l("#back").style.visibility="hidden",w=null}let K=Tl(a,{trigger:h,asset:e,close:ce,roomMount:i,spotlight:s});function ae(){if(K.back()||b)return;if(A){l("#cancel").click();return}if(!w){ce();return}let se=M.get(w),de=()=>{j(),P(),v(se.isConnected?se:p[T])};if(n||!se.isConnected){de();return}b=!0;let me=se.getBoundingClientRect(),be=d.getBoundingClientRect();(me.bottom>be.bottom||me.top<be.top)&&(d.scrollTop+=me.top-be.top+(me.height-be.height)/2),d.classList.add("returning"),m.classList.add("returning"),m.inert=!0,C.returnToShelf(),O(w,!0),S.onfinish=de}l("#back").onclick=ae,f.oncancel=se=>{se.preventDefault(),ae()},f.onclick=se=>{if(se.target!==f)return;let de=f.getBoundingClientRect();(se.clientX<de.left||se.clientX>de.right||se.clientY<de.top||se.clientY>de.bottom)&&ce()};function ve(){f.open||document.querySelector(":modal")||(j(),f.showModal(),h.setAttribute("aria-expanded","true"),document.documentElement.classList.add("pp-shop-open"),Y(0),v(l("#panelTitle")))}function ce(){f.open&&(cancelAnimationFrame(R),clearTimeout(H),K.reset(),f.close(),j(),document.documentElement.classList.remove("pp-shop-open"),h.setAttribute("aria-expanded","false"),h.isConnected&&v(h))}h.onclick=ve,l("#close").onclick=ce;let ye=t.subscribe(()=>{f.open&&P()}),Se={open:ve,close:ce,trigger:h,destroy(){ce(),ye(),h.remove(),o.remove(),c.remove(),Js.delete(r)}};return Js.set(r,Se),Se}function $l({viewport:r,paint:e,reduced:t}){let n=document.createElement("style");n.textContent=Ml,document.head.append(n),tn.init(e);let i=kl(window),{trigger:s,close:o}=Yl({viewer:r,store:i,reduced:t,asset:c=>new URL("./shop/"+c,import.meta.url).href});s.classList.add("color-key");let a;function h({equipped:c}){if(a===c)return;a=c;let l=fi.find(f=>f.id===c);r.dataset.shell=l.key,s.setAttribute("aria-description","現在は"+l.name),e()}return h(i.state()),i.subscribe(h),{close:o,watchBalance(c){return c(i.state().balance),i.subscribe(({balance:l})=>c(l))},color:c=>Fr(c)??Pl(a,c),enable(c){s.hidden=!c}}}var Jl=`.hand-lcd,.hardware,.hand-badge,.hand-status{display:none}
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
`;var Vt=(r,e,t)=>"M"+(r-t)+" "+e+"a"+t+" "+t+" 0 1 0 "+2*t+" 0a"+t+" "+t+" 0 1 0 "+-2*t+" 0Z",dn=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"q"+i+" 0 "+i+" "+i+"v"+(n-2*i)+"q0 "+i+" "+-i+" "+i+"h"+(2*i-t)+"q"+-i+" 0 "+-i+" "+-i+"v"+(2*i-n)+"q0 "+-i+" "+i+" "+-i+"Z",jl=Object.fromEntries(Object.entries(Ti).map(([r,e])=>[r,e.line]));Object.assign(jl,{mail:dn(2,4.5,20,15,3.6)+"M2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6",home:"M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z",heart:"M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z",device:"M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2"+dn(8,9,8,6,1.6)+"M9 18h.1m2.9 0h.1m2.9 0h.1",settings:"M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5"+Vt(9,7,3)+Vt(15,17,3),people:Vt(8.5,7.5,4)+"M2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20",room:"M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21",bell:"M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21",sharing:"M7 10V7a5 5 0 0 1 10 0V10"+dn(4,10,16,11,3)+"M12 14v2.5",reply:"M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z",edit:"M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10",photo:dn(2,4,20,16,3)+"M2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2",pin:"M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22Z"+Vt(12,10,2.7),train:dn(4,2.6,16,16.4,5)+"M4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3",cat:"M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"});var U1={mail:dn(2,5,20,14,1)+"M2.65 5.8 11.3 12.55Q12 13.1 12.7 12.55L21.35 5.8",home:"M1.5 11.1 12 2.7 22.5 11.1M4.4 8.8V21H10V14H14V21H19.6V8.8",date:dn(3,4.5,18,16.5,1.4)+"M7.7 1.7V7M16.3 1.7V7M3 9.7H21M6.6 13.6H9M10.8 13.6H13.2M15 13.6H17.4M6.6 17.3H9M10.8 17.3H13.2",heart:"M12 20.6 3.9 12.5A5.15 5.15 0 0 1 11.2 5.2L12 6 12.8 5.2A5.15 5.15 0 0 1 20.1 12.5Z",device:"M12 4.4C7.8 4.4 3.7 11.1 3.7 15.1C3.7 24.3 20.3 24.3 20.3 15.1C20.3 11.1 16.2 4.4 12 4.4ZM13.5 4.6Q14.3 2.9 16.2 2.2"+dn(7.8,9.4,8.4,5.4,.7)+"M8 17.9h1.8m1.3 0h1.8m1.3 0H16",room:"M2.5 7.5 12 2.7 21.5 7.5V16.6L12 21.4 2.5 16.6ZM2.5 7.5 12 12.3 21.5 7.5M12 12.3V21.4M12 2.7V7.7",settings:"M2 7H6.4M11.6 7H22M2 17H12.4M17.6 17H22"+Vt(9,7,2.6)+Vt(15,17,2.6),cat:"M2.2 14 5.3 3H6.7L10 8H14L17.3 3H18.7L21.8 14Q22 17 19 19Q16.6 20.7 12 20.7T5 19Q2 17 2.2 14ZM7.6 12.4v3.1m8.8-3.1v3.1M10 16.5Q11 18 12 16.5Q13 18 14 16.5",people:Vt(8,7.5,3.6)+"M2 21V19A5 5 0 0 1 7 14H9A5 5 0 0 1 14 19V21ZM15 4A3.6 3.6 0 0 1 15 11.2M16 14H17Q22 14 22 19V21H17",user:Vt(12,7.4,4.2)+"M4.5 21V19Q4.5 14.2 12 14.2Q19.5 14.2 19.5 19V21Z",pin:"M12 22 6.2 14A7.2 7.2 0 1 1 17.8 14Z"+Vt(12,9.65,2.65),train:dn(4,2.5,16,16,3)+"M4 6.5H20M4 12H20M12 6.5V12M7 15.3H9.3M14.7 15.3H17M8 18.5 5 22M16 18.5 19 22",wallet:"M20 7V3.5H4.75A1.75 1.75 0 0 0 3 5.25V19Q3 20.5 4.5 20.5H21V7H4.75A1.75 1.75 0 0 1 3 5.25M21 11H17A2.75 2.75 0 0 0 17 16.5H21",ticket:"M2 5H22V9.5A2.5 2.5 0 0 0 22 14.5V19H2V14.5A2.5 2.5 0 0 0 2 9.5ZM14.5 5V8M14.5 10.5V13.5M14.5 16V19",bell:"M12 1.6V4M3 17.5 5.8 14.7V10.2a6.2 6.2 0 0 1 12.4 0V14.7L21 17.5ZM9.5 20A2.56 2.56 0 0 0 14.5 20",sharing:dn(4.3,10,15.4,11,1)+"M7.4 10V7A4.6 4.6 0 1 1 16.6 7V10M12 13.5V17.5",photo:dn(2,4.5,20,15,1.3)+"M2 17 8 11 13.4 16.4 16.7 13.1 22 18.4"+Vt(15.4,9,1.1),book:"M2 4H8.5Q11 4 12 6Q13 4 15.5 4H22V19H15.5Q13 19 12 21Q11 19 8.5 19H2ZM12 6V21",chat:"M2 3H16V13H9L5 16.5V13H2ZM10 16V18H16L20 21.5V18H22V8H19",reply:"M2 11.5 10 4.5V8.2H12.5Q21 8.2 21 17V19.6Q17.7 14.8 12.5 14.8H10V18.5Z",edit:"M3 21V16.6L16.7 2.9Q17.3 2.3 17.9 2.9L21.1 6.1Q21.7 6.7 21.1 7.3L7.4 21ZM14.2 5.4 18.6 9.8M3 16.6 7.4 21",zoom:Vt(10,10,7.35)+"M15.2 15.2 21.8 21.8M6.1 10H13.9M10 6.1V13.9",trash:"M2 6.5H22M8.5 6.5V3H15.5V6.5M5 6.5 6 21H18L19 6.5M10 10V17.5M14 10V17.5",eye:"M2 12Q6.2 4.8 12 4.8T22 12Q17.8 19.2 12 19.2T2 12Z"+Vt(12,12,3.4),external:"M12 4H3.5V20.5H20V12M14 3H21V10M21 3 10.5 13.5",check:"M3.5 12 9.4 17.9 20.5 6.8",plus:"M12 3.5V20.5M3.5 12H20.5",minus:"M3.5 12H20.5",cross:"M5 5 19 19M5 19 19 5",back:"M15.7 4.5 8.2 12 15.7 19.5",next:"M8.3 4.5 15.8 12 8.3 19.5",stack:"M2 7.6 12 2.6 22 7.6 12 12.6ZM2 12 12 17 22 12M2 16.4 12 21.4 22 16.4",clock:Vt(12,12,9.2)+"M12 5.8V12L16.8 14.8"},zt=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"l"+i+" "+i+"v"+(n-2*i)+"l-"+i+" "+i+"h"+(2*i-t)+"l-"+i+" -"+i+"v"+(2*i-n)+"Z",F1={mail:zt(2,5,20,14,1)+"M3 6 10 12H14L21 6",home:"M2 11 11 3H13L22 11M5 9V21H10V15H14V21H19V9",date:zt(3,5,18,16,2)+"M8 2V7M16 2V7M3 10H21M7 14H9M11 14H13M15 14H17M7 17.5H9M11 17.5H13M15 17.5H17",heart:"M12 21 2 11V7L5 4H9L12 7 15 4H19L22 7V11Z",device:"M10 5H14L17 8 20 14V18L17 21H7L4 18V14L7 8ZM13 5 16 2H18M8 10H16V15H8ZM8 18H10M11 18H13M14 18H16",room:"M2 8 11 3H13L22 8V16L13 21H11L2 16ZM2 8 11 13H13L22 8M12 13V21M12 3V8",settings:"M2 7H6M12 7H22M2 17H12M18 17H22"+zt(6,4,6,6,2)+zt(12,14,6,6,2),cat:"M2 13 5 3H7L10 8H14L17 3H19L22 13V17L18 21H6L2 17ZM7 12V15M17 12V15M10 16V17H14V16",people:zt(5,4,7,7,2)+"M2 21V18L6 14H11L15 18V21ZM15 4H18L20 6V9L18 11H15M16 14H18L22 18V21H18",user:zt(8,3,8,8,2.5)+"M4 21V18L8 14H16L20 18V21Z",pin:"M12 22 5 13V7L9 3H15L19 7V13Z"+zt(9.5,7.5,5,5,1),train:zt(4,3,16,16,3)+"M4 11H20M8 7H16M7 15H9M15 15H17M8 19 5 22M16 19 19 22",wallet:"M19 7V3H5L3 5V19L5 21H21V7H5L3 5M21 11H16L14 13V15L16 17H21",ticket:"M2 5H22V9L20 11V13L22 15V19H2V15L4 13V11L2 9ZM14 5V8M14 11V13M14 16V19",bell:"M12 2V5M3 18V17L6 14V9L10 5H14L18 9V14L21 17V18ZM10 21H14",sharing:zt(4,10,16,11,2)+"M7 10V6L10 3H14L17 6V10M12 14V18",photo:zt(2,4,20,16,2)+"M2 17 8 11 13 16 16 13 22 19M14 9H17",book:"M2 4H9L12 6 15 4H22V19H15L12 21 9 19H2ZM12 6V21",chat:"M2 5 4 3H14L16 5V11L14 13H8L4 17V13H2ZM10 16 12 18H16L20 22V18H22V10L20 8H19",reply:"M2 11 10 4V8H15L19 10 22 15V20L17 16 14 15H10V19Z",edit:"M3 21V16L16 3H18L21 6V8L8 21ZM14 5 19 10",zoom:zt(3,3,14,14,4)+"M15 15 22 22M6 10H14M10 6V14",trash:"M2 6H22M8 6V3H16V6M5 6V19L7 21H17L19 19V6M10 10V17M14 10V17",eye:"M2 12 9 5H15L22 12 15 19H9Z"+zt(9,9,6,6,2),external:"M12 5H5L3 7V19L5 21H18L20 19V12M14 3H21V10M21 3 10 14",check:"M3 12 9 18 21 6",plus:"M12 3V21M3 12H21",minus:"M3 12H21",cross:"M5 5 19 19M5 19 19 5",back:"M16 5H14L7 12 14 19H16",next:"M8 5H10L17 12 10 19H8",stack:"M2 8 10 3H14L22 8 14 13H10ZM2 12 10 17H14L22 12M2 16 10 21H14L22 16",clock:zt(3,3,18,18,5)+"M12 6V12L16 16"},Ql={a:jl,b:U1,c:F1};for(let r of Object.values(Ql))r.like=r.heart;var kb=Object.keys(Ti);function B1(r,e){if(e==="lcd")return'<path d="'+Ti[r][24]+'" fill="currentColor" stroke="none"/>';let t=Ql[e];if(!t?.[r])throw Error("Missing "+e+"/"+r);let n={a:1.7,b:1.85,c:2}[e];return'<path fill="'+(r==="like"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="'+(e==="a"?"round":"butt")+'" stroke-linejoin="round" d="'+t[r]+'"/>'}function Kl(r,e,t=24){return'<svg viewBox="0 0 24 24" width="'+t+'" height="'+t+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+B1(r,e)+"</svg>"}var eh=`/* Project about the same LCD centre as the handheld (40.7333% + 32.2667% / 2). */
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
`;var th="cubic-bezier(.42,0,.18,1)",Da=870,js=Da+1090,ka=r=>ti.find(e=>e.id===r&&e.id!==0&&!e.owner&&!e.invited&&ir(e)),nh=r=>r.focus({preventScroll:!0});function ih({detail:r,body:e,panel:t,pad:n,badge:i,reduced:s,change:o,ready:a}){let h=document.createElement("style");h.textContent=eh,document.head.append(h);let c=t.querySelector(".lcd-picker"),l,f=!1,d,u,p=[],m=(y,w,A)=>{let b=y.animate(w,{duration:A,fill:"both",id:"communication"});return p.push(b),b};function x(){f=!1,cancelAnimationFrame(d);for(let y of p)y.onfinish=null,y.cancel();p.length=0,u?.remove(),u=null,r.removeAttribute("data-communicating"),i.removeAttribute("aria-label"),e.inert=!1}function g(){x(),l=null}function E(){if(!l)return;let{restore:y}=l;g(),o(0),c.hidden=!1,n.inert=!0,y(),s||e.animate([{opacity:.45},{opacity:1}],{duration:180,easing:"ease-out"})}function v(){let y=document.createElement("div"),w=document.createElement("div");y.className="lcd-departure",w.className="lcd-source",y.inert=!0,y.setAttribute("aria-hidden","true");let A=e.cloneNode(!0),b=e.querySelectorAll("canvas");A.querySelectorAll("[id]").forEach(S=>S.removeAttribute("id")),A.querySelectorAll("canvas").forEach((S,H)=>{S.getContext("2d").drawImage(b[H],0,0)});let R=document.createElement("div");return R.className="lcd-grid",A.querySelector(".hand-lcd").append(R),w.append(A),y.append(w),r.append(y),u=y,{source:A,grid:R}}function _(y){if(y===l){if(!ka(y.demoId)){E();return}x(),o(y.demoId),nh(e)}}function C(y){if(l!==y)return;if(!ka(y.demoId)){E();return}if(s){c.hidden=!0,n.inert=!1,_(y);return}let{source:w,grid:A}=v();c.hidden=!0,n.inert=!1,o(y.demoId),r.setAttribute("data-communicating",""),i.lastChild.textContent=" 取り消す",i.setAttribute("aria-label","通信を取り消す"),nh(i);let b=r.clientHeight/e.offsetWidth,R=Math.min(.48,b*.658),S=Math.max(1.86,b/.239);m(u,[{maskPosition:"0px 0px"},{maskPosition:"0px -96px"}],200),m(w.querySelector(":scope > canvas"),[{opacity:1},{opacity:0}],465),m(w.querySelector(".hardware"),[{opacity:1},{opacity:0}],185),m(w,[{transform:"scale(1)",easing:th},{transform:"scale("+S+")"}],845),m(A,[{opacity:0},{opacity:1}],235),m(u,[{opacity:1},{opacity:1,offset:.54},{opacity:0}],Da);let H=m(e,[{transform:"scale(.19)",opacity:0},{transform:"scale(.19)",opacity:0,offset:175/js,easing:"cubic-bezier(.33,.04,.16,1)"},{transform:"scale(.305)",opacity:1,offset:432/js,easing:"cubic-bezier(.22,.68,.18,1)"},{transform:"scale("+R+")",opacity:1,offset:Da/js,easing:th},{transform:"scale(1)",opacity:1}],js);H.onfinish=()=>_(y)}function M(y){if(l||y.panel!==t||!ka(y.demoId)||!c||c.hidden||c.dataset.key!=="people"||!r.open){y.restore();return}l=y,f=!0,e.inert=!0;let w=()=>{if(y===l){if(!a()){d=requestAnimationFrame(w);return}C(y)}};s?w():d=requestAnimationFrame(w)}let T;return c.addEventListener("pointerdown",y=>{y.isPrimary&&c.dataset.key==="people"&&(T={id:y.pointerId,x:y.clientX,y:y.clientY,button:y.target.closest("button")})}),c.addEventListener("pointermove",y=>{T?.id===y.pointerId&&Math.hypot(T.x-y.clientX,T.y-y.clientY)>8&&(T=null)}),c.addEventListener("pointercancel",()=>T=null),c.addEventListener("click",y=>{if(c.dataset.key!=="people")return;let w=T;T=null,(y.pointerType||y.detail)&&w?.button!==y.target.closest("button")&&(y.preventDefault(),y.stopImmediatePropagation())},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&f&&E()}),{open:M,stop:g,back:E,get busy(){return f}}}var rh=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Ti[r][24]+'"/></svg>',pi=[["mail","お手紙"],["book","本棚"],["heart","ふれあい"],["people","通信"],["wallet","おさいふ"]],z1=["SELECT","ENTER","BACK"];function Na({detail:r,canvas:e,large:t,room:n,stage:i,reduced:s,paint:o,tap:a,hello:h,turn:c,face:l}){let f=document.createElement("style");f.textContent=Jl,document.head.append(f);let d=r.querySelector(".turn"),u=r.querySelector(".close"),p=(I,Q,re,Te="")=>{let Ae=document.createElement(Q);return Ae.className=re,Ae.innerHTML=Te,I.append(Ae),Ae},m=p(d,"div","hand-lcd"),x=p(m,"button","touch-room");x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転");let g=p(m,"div","lcd-menu"),E=p(g,"span","lcd-title");E.setAttribute("aria-live","polite");let v=pi.map(([I,Q],re)=>{let Te=p(g,"button","lcd-choice",Nr(I));return Te.dataset.item=I,Te.setAttribute("aria-label",Q),Te.onclick=()=>{w&&!b&&!S&&Ve.menu(),y=re,me()},Te}),_=p(d,"div","hardware"),C=z1.map((I,Q)=>{let re=p(_,"button","cap-key",'<i aria-hidden="true"></i><span>'+I+"</span>");return re.setAttribute("aria-label",I+"　"+["選択","決定","戻る"][Q]),re}),M=p(r,"button","hand-badge"),T=p(r,"span","hand-status");T.setAttribute("role","status");let y=0,w=!1,A=-1,b=0,R=!1,S=!1,H,B,q,L=0,D,P,Y,X,G=i.parentElement,O=$l({viewport:G,paint:o,reduced:s}),ne=gc(m,O.watchBalance,rh,()=>ve(y)),Z=xc({panel:m,pixel:rh,body:d,back:()=>ve(y),proceed:()=>me(!0)}),j=r.getAttribute("aria-label");function K(I){T.textContent=I,clearTimeout(X),X=setTimeout(()=>{T.textContent=""},1800)}function ae(){Z.close(),ne.close(),x.inert=!1,clearTimeout(H),R=!1,g.classList.remove("shown"),g.inert=!0,g.setAttribute("aria-hidden","true")}function ve(I=0){!w||b||S||((ne.visible||Z.visible)&&(Z.close(),ne.close(),x.inert=!1,d.focus({preventScroll:!0})),y=I,R=!0,g.inert=!1,g.setAttribute("aria-hidden","false"),g.classList.add("shown"),E.textContent=pi[I][1],v.forEach((Q,re)=>Q.setAttribute("aria-pressed",String(re===I))),clearTimeout(H),H=setTimeout(()=>{g.contains(document.activeElement)||ae()},4100))}g.addEventListener("focusout",()=>{R&&ve(y)});let ce=0;function ye(){ce&&c(-ce),ce=0}let Se=ih({detail:r,body:d,panel:m,pad:x,badge:M,reduced:s,change:se,ready:()=>A<0&&!d.hasAttribute("data-lean")});ei.people=Se.open;function se(I){let Q=ti.find(Te=>Te.id===I);if(I&&!Q)return;let re=Q?.name??"Nebula";ye(),b=I,D=null,r.classList.toggle("guest",I!==0),M.innerHTML=Kl("back","a",18)+re+"の端末　・　閲覧中",M.hidden=!I,r.setAttribute("aria-label",re+"の端末"),x.setAttribute("aria-label",I?"閲覧のみ、ドラッグで部屋を回転":"液晶をタップでメニュー、ドラッグで部屋を回転"),o()}M.onclick=I=>{I.isTrusted&&(b||Se.busy)&&Ve.menu(),Se.back()},document.querySelector("#family nav")?.addEventListener("click",I=>{(b||Se.busy||Z.visible)&&I.target.closest("button")&&Re()});function de(I,Q){return!w||b||S||(ae(),y=I,!Z.open(pi[I],Q))?!1:(Z.visible&&(clearTimeout(Y),D=null,x.inert=!0),!0)}function me(I=!1){if(!(!w||b||S)){if(!I&&y<4){if(de(y))return}else ae();if(y===0){let Q=document.querySelectorAll("#family nav button")[1];Q&&Re(()=>{Q.click(),document.querySelector("#family").scrollIntoView({behavior:s?"instant":"smooth",block:"start"})})}else if(y===1){let Q=document.querySelector(".read-shelf");Q&&Q.click()}else y===2?(h(),Ve.hello()):pi[y][0]==="people"?de(3):pi[y][0]==="wallet"&&(clearTimeout(Y),D=null,x.inert=!0,ne.open(),d.focus({preventScroll:!0}))}}function be(I){let Q={receive:0,read:1,check:3}[I];return Q===void 0||b||Z.visible||ne.visible?!1:(y=Q,me(!0),!0)}function Ne(I){if(!(!w||S)){if(clearTimeout(Y),Se.busy){I===2&&Se.back();return}if(b){I===2?Se.back():K("閲覧のみ　・　BACKで端末選択へ");return}if(Z.visible){Z.action(I);return}if(ne.visible){ve(I===0?(y+1)%pi.length:y);return}if(I===2){R?ae():Re();return}if(I===0){ve(R?(y+1)%pi.length:0);return}R?me():ve()}}let Oe=null,z=null,Ee=0,F=0,ee=0,_e=0,Ie=0,De=()=>A<0?-1:[A,Ee,F,ee,!s];function Ze(I){Ee=I,A>=0&&C[A].style.setProperty("--cap-stroke",Math.max(0,I)),o()}function N(I,Q,re){cancelAnimationFrame(Ie);let Te=performance.now(),Ae=Ee;if(s){Ze(I),re?.();return}function Fe(Me){let k=Math.max(0,Math.min(1,(Me-Te)/Q)),$=I?1-(1-k)**3*(1+1.4*k):1-Math.exp(-6.7*k)*(Math.cos(8.25*k)+6.7/8.25*Math.sin(8.25*k));Ze(k===1?I:Ae+(I-Ae)*$),k<1?Ie=requestAnimationFrame(Fe):re?.()}Ie=requestAnimationFrame(Fe)}let V;function W(I,Q){return Q.clientX>=I.left&&Q.clientX<=I.right&&Q.clientY>=I.top&&Q.clientY<=I.bottom}function oe(I,Q){let{r:re,radius:Te}=V,Ae=Q?(Q.clientX-re.left-re.width/2)/Te:0,Fe=Q?(Q.clientY-re.top-re.height/2)/Te:0,Me=Math.max(1,Math.hypot(Ae,Fe));F=Ae/Me,ee=Fe/Me,I.style.setProperty("--shade-x",F*.25+.1+"cqw"),I.style.setProperty("--shade-y",ee*.22+.35+"cqw")}function te(I,Q){!w||S||(clearTimeout(B),clearTimeout(Y),A!==I&&(A>=0&&C[A].style.removeProperty("--cap-stroke"),Ee=0),clearTimeout(H),A=I,_e=performance.now(),V={r:C[I].getBoundingClientRect(),radius:d.offsetWidth*.026},oe(C[I],Q),Ve.begin(I,F,ee),C.forEach((re,Te)=>re.classList.toggle("down",I===Te)),s||navigator.vibrate?.(8),Ze(Math.max(.14,Ee)),N(1,120))}function fe(I=!1){if(I&&Ve.cancel(),Oe=null,z=null,V=null,clearTimeout(B),A<0)return;let Q=()=>{C[A]?.style.removeProperty("--cap-stroke"),A=-1,Ee=0,o()};if(C.forEach(Te=>Te.classList.remove("down")),I){cancelAnimationFrame(Ie),Q();return}let re=s?0:Math.max(0,96-(performance.now()-_e));re?B=setTimeout(()=>N(0,320,Q),re):N(0,320,Q)}function J(I,Q){Ve.end(Q,s),fe(),Q?Ne(I):R&&ve(y)}function ie(){(Oe!==null||z!==null||A>=0)&&fe(!0),D=null,R&&ve(y)}C.forEach((I,Q)=>{I.onpointerdown=re=>{!re.isPrimary||re.button!==0||Oe!==null||z!==null||D||S||(re.preventDefault(),Oe=re.pointerId,I.setPointerCapture(Oe),te(Q,re))},I.onpointermove=re=>{A!==Q||Oe!==re.pointerId||!W(V.r,re)||(oe(I,re),o())},I.onpointerup=re=>{A!==Q||Oe!==re.pointerId||J(Q,W(V.r,re)||W(I.getBoundingClientRect(),re))},I.onlostpointercapture=I.onpointercancel=re=>{Oe===re.pointerId&&ie()},I.oncontextmenu=re=>re.preventDefault(),I.onclick=re=>{!re.pointerType&&re.detail===0&&Oe===null&&z===null&&!D&&(te(Q),J(Q,!0))}}),window.addEventListener("blur",ie),document.addEventListener("visibilitychange",()=>{document.hidden&&ie()}),r.addEventListener("focusout",I=>{z!==null&&!r.contains(I.relatedTarget)&&ie()}),x.onpointerdown=I=>{!I.isPrimary||I.button!==0||Oe!==null||z!==null||D||S||(clearTimeout(Y),x.setPointerCapture(I.pointerId),D={id:I.pointerId,x:I.clientX,y:I.clientY,last:I.clientX,moved:!1})},x.onpointermove=I=>{if(D?.id===I.pointerId&&(Math.hypot(D.x-I.clientX,D.y-I.clientY)>6&&(D.moved=!0),D.moved)){let Q=(I.clientX-D.last)*Math.PI*2/x.clientWidth;b&&(ce+=Q),b||ae(),c(Q),D.last=I.clientX}},x.onpointerup=I=>{if(D?.id!==I.pointerId)return;let Q=D;if(D=null,!Q.moved){if(b){K("左右にドラッグで部屋を回転");return}if(a(I)){Z.visible||ae();return}R?ae():ve()}},x.onlostpointercapture=x.onpointercancel=I=>{D?.id===I.pointerId&&(D=null)},x.onclick=I=>{!I.pointerType&&I.detail===0&&Oe===null&&z===null&&!D&&(b?K("左右にドラッグで部屋を回転"):ve())},r.addEventListener("keydown",I=>{if(!w||S||I.altKey||I.metaKey||I.ctrlKey)return;if(Se.busy){I.key==="Backspace"&&(I.preventDefault(),I.repeat||Se.back());return}if(b&&(I.key==="ArrowLeft"||I.key==="ArrowRight")){I.preventDefault();let re=I.key==="ArrowLeft"?-.19:.19;ce+=re,c(re);return}let Q={ArrowLeft:0,ArrowRight:0,Backspace:2}[I.key];if(I.key==="Enter"||I.key===" ")if(C.includes(I.target))Q=C.indexOf(I.target);else if(I.target===d||I.target===x)Q=1;else return;Q!==void 0&&(I.preventDefault(),!(I.repeat||Oe!==null||z!==null||D)&&(z=I.key,te(Q)))}),r.addEventListener("keyup",I=>{z!==I.key||A<0||(I.preventDefault(),J(A,!0))}),document.addEventListener("keydown",I=>{if(!(!w||I.key!=="Escape"||I.defaultPrevented||document.querySelector(":modal")||I.composedPath().some(Q=>Q.matches?.(":modal")))){if(I.repeat){I.preventDefault();return}I.preventDefault(),ie(),Ne(2)}});let le="cubic-bezier(.42,0,.18,1)";function ge(){let I=i.getBoundingClientRect(),Q=r.getBoundingClientRect(),re=.95*I.height/d.offsetWidth,Te=I.left+I.width/2-(Q.left+Q.width/2),Ae=I.top+.475*I.height-(Q.top+d.offsetTop+d.offsetHeight/2),Fe=e.style.transform.match(/rotate\(([-.0-9]+)deg/);return"translate("+Te+"px,"+Ae+"px) rotate("+(Fe?.[1]||13)+"deg) scale("+re+")"}function Ce(I){L=I,w=!0,S=!1,y=0,G.append(r),r.classList.add("playing"),r.setAttribute("aria-label","Nebulaの端末"),G.classList.add("in-hand"),i.inert=!0,r.show(),d.focus({preventScroll:!0}),u.hidden=!1,M.hidden=!0,ae(),P=ge(),q=d.animate([{transform:P},{transform:"translate(0,0) rotate(0deg) scale(1)"}],{duration:s?0:1090,easing:le}),Y=setTimeout(()=>{!b&&!R&&ve()},s?0:1100)}function Re(I){if(S||!w)return;Se.stop(),ae(),clearTimeout(Y),(Oe!==null||z!==null)&&ie(),S=!0,b&&(ye(),b=0,u.hidden=!1,M.hidden=!0,d.inert=!1,r.classList.remove("guest"),o());let Q=getComputedStyle(d).transform;q?.cancel(),G.classList.add("returning"),l(L,!0);let re=d.animate([{transform:Q},{transform:ge()}],{duration:s?0:930,easing:"cubic-bezier(.4,0,.24,1)",fill:"forwards"});re.onfinish=()=>{S&&(re.cancel(),r.close(),Ue(),I&&I())}}function Ue(){w&&(Se.stop(),clearTimeout(Y),clearTimeout(X),ae(),fe(!0),q?.cancel(),G.classList.remove("in-hand","returning"),i.inert=!1,document.body.append(r),ye(),x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転"),T.textContent="",S=w=!1,D=null,b=0,u.hidden=!1,M.hidden=!0,d.inert=!1,r.classList.remove("playing","guest"),r.setAttribute("aria-label",j),l(L),location.hash==="#play"&&history.replaceState(null,"","#device"))}u.hidden=!1,M.hidden=!0,ae();function He(I=b){return{visitor:I,createInteriors:Mc,finish:Fr(I)}}return{shells:O,roomOptions:He,get active(){return w},get cap(){return De()},get visitor(){return b},open:Ce,exit:Re,reset:Ue,object:be}}function sh(r,e,t=!1){let n=[],i=Math.PI;function s(f,d){n.push([f-r/2,d-e/2])}function o(f,d,u,p){for(let m=0;m<=p;m++){let x=d+(u-d)*m/p;s(f+c*Math.cos(x),c+c*Math.sin(x))}}function a(f,d,u,p){let m=Math.max(1,Math.ceil(Math.hypot(f-u,d-p)/4));for(let x=1;x<m;x++)s(f+(u-f)*x/m,d+(p-d)*x/m)}let h=r/2,c=Math.min(e/2,r*.32);function l(f){let d=f?e:0,u=f?-1:1,p=(g,E)=>s(f?r-g:g,d-u*E);if(!t){if(f){a(r-c,e,c,e);return}let g=Math.min(27,(r-2*c)*.45);a(c,0,h-g,0);for(let E=0;E<=48;E++){let v=E/24-1;p(h+g*v,7.9*(1+Math.cos(i*v)))}a(h+g,0,r-c,0);return}let m=Math.max(3,2*Math.round(((r-2*c)/35-1)/2)+1),x=(r-2*c)/(2*m);for(let g=1;g<2*m;g++){let E=g%2===1,v=c+x*g,_=E?!f&&g===m?21:11:0,C=E?0:!f&&g===m+1?21:11,M=E?0:!f&&g===m-1?21:11,T=.33;for(let y=0;y<=9;y++){let w=y/9;p(v+T*x*(2*w-1),_+T*((C-_)*(1-w)**2+(M-_)*w*w))}}}return o(c,i/2,1.5*i,64),l(!1),o(r-c,-i/2,i/2,64),l(!0),n}var{sin:nn,cos:Ar,PI:mi,exp:V1,min:Cn,max:Rn,round:Ji}=Math,oh=26,Hr={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};var Gt=r=>V1(-r*r);function Qs(r,e,t,n,i){let s=r[0],o=r[1],a=e[0]-s,h=e[1]-o,c=t[0]-s,l=t[1]-o,f=a*l-c*h;if(f<1e-5)return;let d=Math.ceil(Cn(s,e[0],t[0])),u=Rn(s,e[0],t[0]),p=Math.ceil(Cn(o,e[1],t[1])),m=Rn(o,e[1],t[1]);for(let x=p;x<=m;x++)for(let g=d;g<=u;g++){let E=((g-s)*l-(x-o)*c)/f,v=(a*(x-o)-h*(g-s))/f;if(E<-1e-5||v<-1e-5||E+v>1.00001)continue;let _=4*(g+x*i);for(let C=0;C<3;C++)n[_+C]=r[C+2]*(1-E-v)+e[C+2]*E+t[C+2]*v;n[_+3]=255}}function G1(r,e,t,n,i){let s=sh(e,t,n),o=s.length,a=Cn(3,Rn(2,devicePixelRatio)),h=Ji((e+oh*2)*a),c=Ji((t+oh*2)*a);r.width!==h&&(r.width=h),r.height!==c&&(r.height=c);let l=r.getContext("2d"),f=l.createImageData(r.width,r.height),d=s.map(([M,T],y)=>{let[w,A]=s[(y+1)%o],b=Math.hypot(w-M,A-T);return[(A-T)/b,(M-w)/b]}),u=s.map(([M,T],y)=>{let[w,A]=d[(y+o-1)%o],[b,R]=d[y],S=Math.hypot(w+b,A+R);return{x:M,y:T,nx:(w+b)/S,ny:(A+R)/S}}),p=[];function m(M,T,y){p.push({z:T,ct:Ar(y),st:nn(y),vertices:u.map(({x:w,y:A,nx:b,ny:R})=>({x:w-b*M,y:A-R*M,nx:b,ny:R,p:[0,0,0,0,0]}))})}if(i)for(let M=-6;M<=6;M++)m(0,M*2,mi/2);else{for(let T=0;T<=6;T++){let y=T*mi/12;m(2.45*(1-nn(y)),-12+2.45*(1-Ar(y)),mi-y)}for(let T=1;T<12;T++)m(0,(12-2.45)*(T/6-1),mi/2);for(let T=6;T>=0;T--){let y=T*mi/12;m(2.45*(1-nn(y)),12-2.45*(1-Ar(y)),y)}}let x=new Path2D;s.forEach(([M,T])=>x.lineTo(M,T)),x.closePath();let g=r.width/2,E=r.height/2,v=u.map(({nx:M,ny:T})=>Math.atan2(T,M)*180/mi),_=new Float32Array(o);function C(M,T,y,w,A,b,R,S){let H=f.data;H.fill(0);let B=(Math.atan2(-b,-A)-Math.atan2(.2912,.2382))*180/mi;for(let D=0;D<o;D++)_[D]=(v[D]-B+720)%360;for(let D=0;D<p.length;D++){let{z:P,vertices:Y}=p[D],X=360*((i?0:25)+D*(i?2:1));for(let G=0;G<o;G++){let{x:O,y:ne,p:Z}=Y[G];Z[0]=g+(M*O+y*ne+A*P)*a,Z[1]=E+(T*O+w*ne+b*P)*a;let j=_[G],K=j|0,ae=j-K,ve=4*(X+K),ce=4*(X+(K+1)%360),ye=S[ve]*(1-ae)+S[ce]*ae,Se=S[ve+2]*(1-ae)+S[ce+2]*ae,se=Cn(.85,Rn(0,Se-ye)/115);for(let de=0;de<3;de++){let me=S[ve+de]*(1-ae)+S[ce+de]*ae;Z[de+2]=me+7+se*(R[de]-Hr.ice[de])}}}for(let D of[!0,!1])for(let P=1;P<p.length;P++){let Y=p[P-1].vertices,X=p[P].vertices;for(let G=0;G<o;G++){let O=(G+1)%o,ne=Y[G].p,Z=Y[O].p,j=X[G].p,K=X[O].p;Qs(ne,D?j:Z,D?Z:j,H,r.width),Qs(j,D?K:Z,D?Z:K,H,r.width)}}l.putImageData(f,0,0),l.save(),l.setTransform(M*a,T*a,y*a,w*a,g+A*a*12,E+b*a*12),l.globalCompositeOperation="destination-over";let q=l.createLinearGradient(-e*.47,-t*.26,e*.46,t*.32),L=R.map((D,P)=>Ji([222,230,241][P]+.075*(D-Hr.ice[P])));q.addColorStop(0,"rgba(242,245,249,.78)"),q.addColorStop(.61,"rgba("+L+",.82)"),q.addColorStop(1,"rgba(223,230,240,.76)"),l.fillStyle=q,l.fill(x),l.restore()}return function(T,y,w,A,b,R,S,H,B){if(B)return C(T,y,w,A,b,R,S,B);let q=f.data;q.fill(0);let L;for(let{z:Y,ct:X,st:G,vertices:O}of p){let ne=i?0:Gt((Y-6.4)/1.4)+Gt((Y+8)/1.3);for(let{x:Z,y:j,nx:K,ny:ae,p:ve}of O){ve[0]=g+(T*Z+w*j+b*Y)*a,ve[1]=E+(y*Z+A*j+R*Y)*a;let ce=(T*K+w*ae)*G+b*X,ye=(y*K+A*ae)*G+R*X,Se=4*(Ji(255.5+253*ce)+512*Ji(255.5+253*ye)),se=H?H[Se+1]/255:.62,de=Z/e+.5+b*.28+Y*.0018,me=Gt((de-.12)/.031)+Gt((de-.72)/.062)+Gt((de-.89)/.014),be=Gt((.73*ce-.68*ye-.27)/.05)+Gt((ce+.55*ye+.92)/.046),Ne=Cn(1,.77*ne+.51*me+.85*be+Rn(0,se-.66)*2.8+.81*Gt((X-.96)/.033)),Oe=i?.97-.24*nn(de*19+ae*3)+.11*Y/12:.87-.28*nn(de*19+ae*3)+.39*Gt((Y+4)/3),z=Rn(0,.56-se)*.94+(i?.26*Gt((Y-12)/.6)+.18*Gt((Y+12)/.6):.19*Gt((Y+10.9)/.52)+.07*Gt((Y-8)/1.5));for(let Ee=0;Ee<3;Ee++)ve[Ee+2]=255-(1-Ne)*((255-S[Ee])*Oe+205*z)}if(L)for(let Z=0;Z<o;Z++){let j=(Z+1)%o;Qs(L[Z].p,L[j].p,O[Z].p,q,r.width),Qs(O[Z].p,L[j].p,O[j].p,q,r.width)}L=O}l.putImageData(f,0,0),l.save(),l.setTransform(T*a,y*a,w*a,A*a,g+b*a*12,E+R*a*12),l.globalCompositeOperation="destination-over";let D=e*(b+.18),P=l.createLinearGradient(-e*.55+D,-t*.42,e*.53+D,t*.7);for(let[Y,X]of[[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])P.addColorStop(Y,"rgba(255,255,255,"+X+")");if(l.fillStyle=P,l.fill(x),i&&(l.strokeStyle="rgba("+S+",.88)",l.lineWidth=.85,l.stroke(x)),l.clip(x),l.translate(-b*16,-R*16),i){let Y=l.createLinearGradient(-e*.5+D,-t*.28,e*.5+D,t*.18),X=S.map((G,O)=>Ji(G*[.16,.34,.56][O]));Y.addColorStop(0,"rgb("+X+")"),Y.addColorStop(.45,"rgba("+X+",.76)"),Y.addColorStop(.79,"rgba("+S+",.73)"),Y.addColorStop(1,"rgba("+S+",.18)"),l.strokeStyle=Y,l.lineWidth=1.55,l.stroke(x)}else l.strokeStyle="rgba("+S+",.47)",l.lineWidth=2.2,l.stroke(x),l.translate(b*4,R*4),l.strokeStyle="#ffffffee",l.lineWidth=1.2,l.stroke(x);l.restore()}}function ah(r,e){let t=document.createElement("canvas");t.ariaHidden="true";let n=0,i=!1,s=0,o=0,a,h,c=0,l=-1e3,f=!1,d=0,u=0,p=0,m=0,x=0,g,E,v={light:"studio",shape:"normal",ink:"print",edge:"auto",cut:"laser"},_=!1,C=!1,M="ice",T=[];function y(){let H=v.cut==="laser";C=v.shape==="burst"||v.shape==="auto"&&r.dataset.priority==="important";let B=r.querySelector(".label").textContent,q=document.body.dataset.signal;if(M=v.edge==="auto"?C?"peach":q==="letter"?"berry":q==="plan"?"ice":/タスク|イベント/.test(B)?"iris":"ice":v.edge,r.dataset.burst=C,r.dataset.ink=v.ink,r.style.setProperty("--dye-plate",Hr[M]),s&&o){a=G1(t,s,o,C,H),T=[...r.querySelectorAll(":scope>span")];for(let L of T)L.style.transformOrigin=s/2-L.offsetLeft+"px "+(o/2-L.offsetTop)+"px";l=-1e3,w()}}function w(){!c&&i&&!document.hidden&&a&&(c=requestAnimationFrame(A))}function A(H){if(c=0,!i||document.hidden||!a)return;if(H-l<(f||Math.abs(m)>.01?15:32)&&!e){w();return}let B=Cn(2.2,(H-l)/16.67);l=H;let q=e||_?0:H*.001;for(let ye=0;ye<3;ye++)m+=((Number(f)-p)*.094-m*.41)*B/3,p+=m*B/3;x*=Math.pow(.91,B),f||(n*=Math.pow(.8,B));let L=nn(q*1.06),D=.285+.027*L-p*u*.16,P=-.218+.044*nn(q*.89)+x+p*d*.16+n,Y=Ar(P),X=0,G=nn(P)*nn(D),O=Ar(D),ne=nn(P)*O,Z=-nn(D),j=v.ink==="inside",K=j?2:12,ae=v.light==="studio"?E:null;a(Y,X,G,O,ne,Z,Hr[M],h,ae);let ve="matrix("+[Y,X,G,O,ne*K,Z*K].join(",")+")";for(let ye of T)ye.style.transform=ve;let ce=1+.18*L-.52*p;r.style.transform="translate(-1px,"+(-2.6*L+p*3)+"px) rotate("+(-1.45+.35*nn(q*1.06+.5))+"deg)",t.style.filter=ae?"drop-shadow(1px "+2*ce+"px 2px #3b547818) drop-shadow("+4*ce+"px "+11*ce+"px "+9*ce+"px #28375626)":"drop-shadow(1px "+3*ce+"px 2.4px rgba("+Hr[M]+",.35)) drop-shadow("+4*ce+"px "+10*ce+"px "+7*ce+"px #253c5a3a)",!e&&(!_||f||Math.abs(m)+Math.abs(p)+Math.abs(n)>1e-4)&&w()}let b=new Image;b.onload=()=>{let H=document.createElement("canvas");H.width=H.height=512;let B=H.getContext("2d");B.drawImage(b,0,0),h=B.getImageData(0,0,512,512).data,w()},b.src="plate-probe.webp";let R=new Image;R.onload=()=>{let H=document.createElement("canvas");H.width=360,H.height=50;let B=H.getContext("2d");B.drawImage(R,0,0),E=B.getImageData(0,0,360,50).data,w()},R.src="plate-optics.png",new ResizeObserver(([H])=>{let B=H.borderBoxSize?.[0]?.inlineSize??r.offsetWidth,q=H.borderBoxSize?.[0]?.blockSize??r.offsetHeight;!B||!q||(t.parentNode||(r.prepend(t),r.classList.add("etched")),s=B,o=q,y())}).observe(r),new MutationObserver(y).observe(document.body,{attributes:!0,attributeFilter:["data-signal"]}),new MutationObserver(y).observe(r.querySelector(".label"),{subtree:!0,childList:!0,characterData:!0}),new MutationObserver(y).observe(r,{attributes:!0,attributeFilter:["data-priority"]}),new IntersectionObserver(([H])=>{i=H.isIntersecting,i&&w()}).observe(r),document.addEventListener("visibilitychange",w);function S(H){let B=r.getBoundingClientRect();d=Cn(1,Rn(-1,2*(H.clientX-B.left)/B.width-1)),u=Cn(1,Rn(-1,2*(H.clientY-B.top)/B.height-1))}r.addEventListener("pointerdown",H=>{!H.isPrimary||e||(f=!0,w(),S(H))});for(let H of["pointerup","pointercancel","blur"])window.addEventListener(H,()=>{f=!1});return{spin(H){g!=null&&i&&!e&&!_&&(x=Rn(-.134,Cn(.134,x+((H-g+216)%144-72)*.006))),g=H}}}function ch(r,e,t,n){let i=document.body,s=document.querySelector(".bubble"),o=ah(s,n),a=document.createElement("span");a.className="transmitter",a.ariaHidden="true",a.innerHTML="<i></i>",r.append(a);let h=document.createElement("span");h.className="knock",h.hidden=!0,h.ariaHidden="true",e.append(h);let c=document.createElement("span");c.className="signal-status",c.role="status",s.after(c);let l="",f="",d=-1e6,u=-1e6;function p(g){l=g,i.dataset.signal=l,c.textContent=l==="letter"?"手紙の着信":l==="plan"?"予定の通知":""}function m(g){l!==g&&(p(g),d=-1e6,u=performance.now(),n||t())}function x(){p(""),d=-1e6}return p(""),s.addEventListener("click",x),document.querySelector("#family nav button").addEventListener("click",x),{sync(g){let v=["soon","today","tomorrow"].includes(g.kind)?g.key.split("/").slice(1).join("/"):"";v&&f!==v&&l!=="letter"&&p("plan"),!v&&f&&l==="plan"&&x(),f=v},receive(){l!=="letter"&&m("letter")},begin(g){d=g},cancel(){d=-1e6},time(g){return(g-d)/1e3},frame(g,E,v,_,C,M,T){o.spin(T);let y=(g-d)/1e3,w=Math.max(0,1-Math.abs(y-1.72)/.18,1-Math.abs(y-2.2)/.18),b=Math.max(0,1-(M-u)/900)*.65*Math.sin((M-u)*.048)+w*.5*Math.sin(42*y);r.style.setProperty("--jolt",n?"0px":b.toFixed(2)+"px"),a.style.transform="translate(-50%,"+v*100+"%) rotate("+E+"deg)",a.style.opacity=_;let R=C?.contact,S=!!R&&y>1.65&&y<2.58&&w>.01;h.hidden=!S,S&&(h.style.left=R.x*100+"%",h.style.top=R.y*100+"%",h.style.opacity=w,h.style.scale=1.6-w),e.style.setProperty("--lcd",Math.min(1,Math.max(.1,((C?.light??.8)-.49)*2.4)).toFixed(2)),e.style.setProperty("--pulse",String(w))}}}function lh(r,e){let n=document.createElement("canvas"),i=document.body.dataset;n.width=n.height=100,n.setAttribute("aria-hidden","true"),r.append(n);let s=document.createElement("canvas");s.width=s.height=100,s.className="backing",s.setAttribute("aria-hidden","true"),r.append(s);let o=s.getContext("2d"),a=n.getContext("2d",{willReadFrequently:!0}),h="",c=-1e5;return(l,f,d,u,p,m)=>{if(i.finish==="f")return;let x=i.cast==="still",g=f*Math.PI/72,E=l+"/"+Math.round(f*2),v=!e.hidden;if(v&&E!==h&&m-c>24){a.fillStyle="white",a.fillRect(0,0,100,100),a.drawImage(e,0,0,100,100);let T=a.getImageData(0,0,100,100),y=T.data;if(document.body.classList.contains("product")){let w=0,A=0,b=0;for(let S=0;S<400*30;S+=4)y[S]>175&&y[S]-y[S+1]>36&&y[S+2]>140&&(w+=S/4%100,A+=Math.floor(S/4/100),b++);let R=r.parentElement.querySelector(".transmitter");R&&(R.hidden=b<3,R.style.setProperty("--ax",w/(b||1)+.5+"%"),R.style.setProperty("--ay",A/(b||1)+.5+"%"),r.style.setProperty("--ax",w/(b||1)+.5+"%"),r.style.setProperty("--ay",A/(b||1)+.5+"%"))}for(let w=0;w<100;w++){let A=w*100*4,b=100,R=-1;for(let S=0;S<100;S++){let H=A+4*S;Math.min(y[H],y[H+1],y[H+2])<225&&(b=Math.min(b,S),R=S)}for(let S=0;S<100;S++){let H=A+4*S,B=Math.min(S-b,R-S);y[H]=48,y[H+1]=65,y[H+2]=90,y[H+3]=B<0?0:B<4?190:242}}a.putImageData(T,0,0);for(let w=0;w<y.length;w+=4)y[w]=y[w+1]=y[w+2]=255,y[w+3]&&(y[w+3]=y[w+3]===190?155:245);o.putImageData(T,0,0),h=E,c=m}let _=x||!v||!h;r.classList.toggle("posed",_);let C=x?0:u*100;i.resin&&(r.style.setProperty("--penumbra",(3.6-C*.42).toFixed(2)+"cqw"),r.style.setProperty("--cast-alpha",(.26+C*.032).toFixed(3))),r.style.opacity=p,s.hidden=!v,s.style.transform=x?"rotate("+(d-13)+"deg) translateY("+100*u+"%)":"none",r.style.transform="translate(-50%,"+C*1.32+"%) rotate("+(x?13:d)+"deg)";let M=x?1:.56+.44*Math.abs(Math.cos(g));r.style.getPropertyValue("--span")!==M.toFixed(3)&&r.style.setProperty("--span",M.toFixed(3)),r.style.setProperty("--glint",(x?0:Math.sin(g)*22).toFixed(2)+"deg")}}var{abs:o3,sin:In,cos:mh,atan2:Fa,PI:ji}=Math,Ba=r=>Math.max(0,Math.min(1,r)),gi=r=>(r=Ba(r),r*r*(3-2*r)),Ks=(r,e,t)=>r+Fa(In(e-r),mh(e-r))*t;function gh(r,e){return r?.confirmed===!0&&r?.joined===!0&&r.vehicle==="model3"&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.start<=e&&e<r.end}var vh=864e5,hh=["morning","noon","dusk","night","late"],q1=[7,13,17,21,1],W1=r=>r<5||r>=23?"late":r<10?"morning":r<16?"noon":r<19?"dusk":"night";function X1(r){if(!Number.isFinite(r))return NaN;let e=Math.floor(r/1e4),t=Math.floor(r/100)%100,n=r%100,i=Date.UTC(e,t-1,n),s=new Date(i);return s.getUTCMonth()===t-1&&s.getUTCDate()===n?i/vh:NaN}function no(r,e=[],t="auto",n=null){let i=new Date(r+324e5),s=Math.floor(i.getTime()/vh),o=y=>X1(y.due),a=e.find(y=>!y.type&&y.joined&&o(y)>=s),h=t==="plan"&&a,c=h?o(a):s,l=h?9:hh.includes(t)?q1[hh.indexOf(t)]:i.getUTCHours(),f=W1(l),u=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-r)/6e4:1/0,p=e.find(y=>y.type===2&&o(y)>=c&&o(y)<=c+1),m=a?o(a)-c:1/0,x=e.find(y=>y.type===1&&y.active&&(o(y)>=c||!Number.isFinite(o(y)))),g=u>0&&u<=90,E=g?"soon":m===0?"today":p?"task":m===1?"tomorrow":m<=6?"later":x?"interest":"quiet",v=E==="task"?p:E==="interest"?x:E==="soon"||E==="quiet"?null:a,_=v?.place&&v.name.includes(v.place)?v.place:v?.name,C=_&&Array.from(_).length<=15?_:E==="task"?"タスク":E==="interest"?"あのイベント":"家族の予定",M=!!v?.pending,T={soon:"もうすぐ出発の時間にゃ！",today:M?"今日の"+C+"、どうなったかにゃ？":"今日は"+C+"にゃ！",tomorrow:M?"明日の"+C+"、決まるかにゃ？":"明日は"+C+"にゃ！",task:p?.pending?"仮の期限、確認するにゃ":(p&&o(p)===c?"今日":"明日")+"が期限のタスクがあるにゃ",later:C+"、楽しみにゃん",interest:C+"、気になるにゃ"}[E];return{phase:f,kind:E,pending:M,message:T,canSample:!!a,preview:t,days:m,near:g,key:[f,E,M,C,c,t].join("/")}}var eo=[.92,1.27],dh=[.31,-1.04],Y1=[1.64,1.78],uh=[-.31,.76],$1=[-.28,-1.33],to=[.22,1.91],Oa=[1.44,.47],za=[.34,.28],fh={hello:[eo,2,1,null],stretch:[eo,3.6,.7,null],snooze:[uh,10,12,null],read:[uh,5.4,3,.86],tea:[to,4.6,1.7,null],stars:[$1,3.4,2,2.68],receive:[dh,2.35,.4,2.75],deliver:[Y1,2.44,.35,.78],check:[dh,3,1,2.75],chat:[to,3.3,.8,null],play:[za,4.2,1,null],groom:[Oa,3.4,1,.37],friend:[to,2.35,1,-1.32],listen:[Oa,2,1.2,.38],eager:[eo,3.4,.5,null],wander:[za,1.5,1.8,null]},J1={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},ph={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},Ua={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function io(r=Math.random){let e,t=[],n=[],i,s,o=-99,a=-99,h=-99,c=0,l=0,f=-100,d=0,u=null,p=0,m=!1,x=M=>M[Math.floor(r()*M.length)];function g(M,T){if(t.length)return t.shift();let{phase:y,kind:w}=M,A=w==="today"||w==="soon",b=A?19:w==="tomorrow"||w==="task"?32:55;if(w!=="quiet"&&(y!=="late"||M.near)&&T-o>b)return o=T,A?(t.push(M.pending?"check":"chat"),"eager"):w==="task"||w==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let R={...J1[y]};y!=="late"&&T-a>38&&(R.receive=T-a>72?17:6),M.pending&&y!=="late"&&(R.check=3),!A&&y!=="late"&&(R.hello=2),A&&y!=="late"&&(R.eager=5);let S=Object.entries(R).filter(([q])=>!n.slice(-2).includes(q)),H=r()*S.reduce((q,[,L])=>q+L,0),B=S.find(([,q])=>(H-=q)<=0)?.[0]||"wander";return B==="receive"&&t.push("deliver"),B}function E(M,T,y,w=!1){let[A,b,R,S]=fh[M];M==="wander"&&(A=x([za,eo,Oa,to]));let H=w?A:e.to,B=A[0]-H[0],q=A[1]-H[1],L=Math.hypot(B,q),D=(y.phase==="late"?.67:y.near||y.kind==="today"?1.52:1.1)*(.89+.22*r()),P=L>.04?.36+L/D:0,Y=b+r()*R,X=T+P,G=x(Ua[M]);["eager","chat","check"].includes(M)&&y.message&&(G=y.message),M==="stretch"&&y.phase!=="morning"&&(G=Ua.stretch[1]),M==="receive"&&(a=T),(M==="eager"||M==="chat")&&(o=T),M==="deliver"&&(h=X+1.38),M==="hello"&&(G=m?"おかえりにゃ！":x(["ここにいるにゃん","こっち見てにゃ！"]),m=!1),M==="check"&&y.pending&&(G="お返事、来てるかにゃ？"),M==="chat"&&y.kind==="today"&&!y.pending&&(G="そろそろ準備するにゃ！");let O=w?S:e.yaw;e={id:++p,name:M,from:H,to:A,yaw:S,fromYaw:O,heading:Fa(B,q),d:L,walk:P,wait:Y,start:T,arrive:X,end:X+Y,pace:D,say:G,vocal:w||!n.length||["chat","eager","deliver","friend","check"].includes(M)||r()<.44,sign:r()<.5?-1:1},n=[...n.slice(-3),M]}function v(M,T,y,w,A,b){let R=b.key!==i;if(!e||R){let ie=!e||b.preview!==e.preview;if(t=[],u=null,o=-99,ie){h=a=-99,n=[];let le=b.kind==="soon"||b.kind==="today"&&b.preview==="auto"&&b.phase!=="late"||b.preview==="plan",ge=le?"eager":ph[b.phase];le&&(o=M,t.push(b.pending?"check":"chat")),E(ge,M,b,!0)}else e.name==="receive"&&t.push("deliver"),b.phase!=="late"&&b.kind!=="quiet"&&s===b.phase&&e.name!=="receive"&&e.name!=="deliver"&&(b.kind==="soon"||b.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(M<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,M-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),s!==b.phase&&!b.near&&t.push(ph[b.phase]);s=b.phase,i=b.key}if(M>=e.end){let ie;e.name==="receive"?(ie="deliver",t[0]===ie&&t.shift()):u?(ie=u,u=null,t=[],ie==="receive"&&t.push("deliver")):ie=g(b,M),E(ie,M,b)}e.preview=b.preview;let S=e,H=M-S.arrive,B=M-S.start,q=H<0,L=S.walk?Ba(B/S.walk):1,D=L<.15?L*L/.255:L>.85?1-(1-L)**2/.255:(L-.075)/.85,P=Math.min(1,L/.15,(1-L)/.15),Y=S.from[0]+(S.to[0]-S.from[0])*D,X=S.from[1]+(S.to[1]-S.from[1])*D,G=-y-.12,O=S.fromYaw??G,ne=S.yaw??G,Z=S.walk?Ks(S.heading,ne,gi((H+.24)/.63)):ne,j=Ks(O,Z,gi(B/.48)),K=(1-gi((w-1.45)/.63))*gi(w/.23),ae=(ie,le)=>gi((H-ie)/le),ve=ae(.06,.49)*(1-ae(S.wait-.6,.6)),ce=q?"walk":S.name,ye=ie=>ce===ie?ve:0,Se=ie=>ce===ie?ae(.22,.42)*(1-ae(S.wait-.64,.45)):0,se="neutral",de=S.name==="deliver"?"letter":"none",me=+(de==="letter"),be=0,Ne=0,Oe=Se("read"),z=Se("tea"),Ee=ye("snooze")*(1-K),F=ye("eager"),ee=ye("stretch")*Math.sin(ji*Ba((H-.22)/(S.wait-.46))),_e=z*(ae(1.14,.82)-ae(2.7,.6));ce==="receive"?(de="letter",me=ae(.57,.57),be=In(ji*ae(.22,1.04)),se=H<.88?"surprise":"happy"):ce==="deliver"?(be=ae(.15,.55)-ae(1.22,.48),Ne=ae(.68,.68),me=1-ae(1.32,.4),se=H<1.3?"neutral":"happy"):Oe||z?(de=Oe?"book":"cup",me=Oe||z,se=Oe?H>3.5&&["night","late"].includes(b.phase)?"sleepy":"curious":_e>.65?"happy":"neutral"):ce==="snooze"||ce==="stretch"?se=ce==="stretch"&&H>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(ce)?se=ce==="play"&&H>2.9?"happy":"curious":ce==="eager"&&(se=H<.66?"surprise":"happy"),ce==="snooze"&&w>=1.35&&w<2.1&&(se="neutral"),w<1.35?se=d>1&&w<.35?"surprise":"happy":A&&!q&&["hello","chat","friend","listen"].includes(ce)&&(se="talk"),ce==="deliver"||ce==="receive"||(j=Ks(j,G,K));let De=ie=>Math.max(-.94,Math.min(.94,Fa(In(ie-j),mh(ie-j)))),Ze=q?De(S.heading)*(1-gi(B/.45))+De(ne)*gi((H+.48)/.48):0;c||(c=T+1.5+r()*2),T>=c&&(l=T+.09+.07*r(),c=T+(r()<.15?.29:1.95+r()*3.3));let N=ye("play"),V=N*In(ji*ae(2.24,.75)),W=In(H*2.15)*.62,oe=Ks(Ze+.24*ye("listen")*S.sign+N*W+.18*Oe*In(H*2.76)+.34*F*In(5*H),De(G),K),te=In(ji*ae(1,.51))*.21*F+.37*V+F*In(ji*ae(1.87,.47))*.25,fe=ce==="deliver"?1.35:ce==="play"&&S.say===Ua.play[1]?2.87:.18,J=S.vocal&&H>=fe&&H<fe+(ce==="snooze"?2.45:3.45)?S.say:"";return{id:S.id,x:Y,z:X,yaw:j,action:ce,face:se,prop:de,grip:me,offer:be,release:Ne,read:Oe,speed:P,headTurn:oe,nap:Ee,stretch:ee,tea:z,sip:_e,play:N,swat:V,hop:te,eager:F,rest:H,track:W,stars:ye("stars"),groom:ye("groom"),friend:ye("friend"),check:ye("check"),blink:T<l,extra:d>1?K:0,say:J,postTime:M-h,phase:b.phase,stride:D*Math.ceil(S.d/.39)*ji,focus:K}}function _(M,T){return d=M-f<3?d+1:1,f=M,d>=3?"ふふっ、くすぐったいにゃ！":d===2?"もっとなでてほしいにゃん":e?.name==="snooze"?"んにゅ…？　おはようにゃ":T.message||x(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function C(M,T){!fh[M]||!e||M==="receive"&&(e.name==="receive"||e.name==="deliver")||(u=M,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,T+.76)),e.wait=e.end-e.arrive))}return{sample:v,touch:_,visit:C,returning(M){m=!0,C("hello",M)}}}pn();function xh({shape:r,obj:e,group:t,box:n,ball:i,tube:s,shadow:o,cyl:a}){let h=new bt,c=t(h),l=[],f=[],d=2304326,u=4084096,p=13490937,m=15068671,x=16776442,g=t(c,-.22,.951,.39);g.name="seat.driver",g.rotation.y=-.96,g.scale.setScalar(.62);function E(v,_,C){let M=r(v,()=>{let T=[],y=[];_.forEach(([b,R,S,H,B],q)=>{for(let L=0;L<48;L++){let D=Math.PI*2*L/48,P=q*48+L,Y=q*48+(L+1)%48,X=G=>Math.sign(G)*Math.pow(Math.abs(G),B);T.push(b+S*X(Math.cos(D)),R,H*X(Math.sin(D))),q&&y.push(P-48,P,Y,Y,Y-48,P-48)}});let A=new lt;return A.setAttribute("position",new Ke(T,3)),A.setIndex(y),A.computeVertexNormals(),A});e(c,M,C,0,0,0,.59)}o(h,0,0,3.55,1.71,.52),n(c,0,.345,0,4.92,.21,1.97,d,.1),E("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],m),E("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],d),n(c,.96,1.24,0,.72,.56,1.58,u,.17),n(c,-1.15,1.24,0,.26,.27,1.49,u,.106);for(let v of[-1,1]){s(c,[[-1.52,1.06,.78*v],[-1.14,1.46,.73*v],[-1.02,1.6,.72*v]],.043,d),s(c,[[.76,1.52,.72*v],[1.22,1.38,.76*v],[1.82,1.07,.78*v]],.047,d),s(c,[[-1.04,1.09,v*.89],[.02,1.09,v*.96],[1.27,1.1,v*.88]],.028,u),i(c,-1,1.13,v*1.05,.17,.077,.133,m);for(let _ of[.12,1.15])n(c,_,.89,(_>1?1.026:1.081)*v,.24,.036,.034,u,.016);for(let _ of[-1.62,1.61]){o(h,_,v,.63,.34,.68);let C=t(c,_,.486,v*1.02);l.push(C);let M=(T,y,w,A)=>{a(C,0,0,v*w,T,y,A).rotation.x=Math.PI/2};M(.482,.338,0,1382705),M(.372,.348,0,p),M(.332,.35,0,d);for(let T=0;T<10;T++){let y=t(C,0,0,v*.181);y.rotation.z=T*Math.PI/5,n(y,.177,0,0,.32,.074,.019,p).rotation.z=.22*v}M(.113,.39,0,u),M(.065,.4,0,x)}s(c,[[-2.56,.74,.4*v],[-2.47,.79,.69*v],[-2.21,.856,.9*v]],.081,d),s(c,[[-2.601,.781,.41*v],[-2.5,.837,.71*v],[-2.19,.917,.91*v]],.046,x),s(c,[[2.58,.77,.31*v],[2.48,.79,.69*v],[2.25,.84,.89*v]],.07,16075378)}s(c,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,d),s(c,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,u),s(c,Array.from({length:17},(v,_)=>[-.766+.07*Math.cos(_*Math.PI/8),1.42+.19*Math.cos(_*Math.PI/8),.485+.207*Math.sin(_*Math.PI/8)]),.04,d);for(let v of[-1,1])for(let _=0;_<4;_++)f.push(n(h,0,.014,v*1.63,.81,.018,.078,12172530,.009));return{seat:g,world:h,update(v){c.position.y=.016*Math.sin(v*8),c.rotation.z=.006*Math.sin(v*5);for(let _ of l)_.rotation.z=6*v;f.forEach((_,C)=>{_.position.x=(C*1.72+v*2.89)%6.88-3.44,_.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(_.position.x))*2.3))})}}}Sa();pn();Ma();var Zt=Math.PI,qe=Math.sin,rn=Math.cos,Va=Math.abs,qt=16775675,ro=16772538;var Ga=2105425,Mh={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function j1(r,e){let t=Mh[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((l,f)=>s.addColorStop(f/3,l)),i.fillStyle=s,i.fillRect(0,0,512,512);let o=8578,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;function h(l,f,d,u){let p=i.createRadialGradient(l,f,0,l,f,d);p.addColorStop(0,u),p.addColorStop(1,"transparent"),i.fillStyle=p,i.fillRect(l-d,f-d,2*d,2*d)}i.globalCompositeOperation="lighter";for(let l=0;l<(e==="late"?90:e==="night"?165:63);l++){let f=a()*512;h(f,396-.51*f+100*(a()+a()-1),a()*73+12,"#fa62bc20")}for(let l=0;l<560;l++){let f=512*a(),d=512*a(),u=a()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+a()*.68)+")",i.beginPath(),i.arc(f,d,u,0,Zt*2),i.fill(),l%29===0&&(h(f,d,17,"#e5a2ffad"),i.fillRect(f-6,d-1,12,2),i.fillRect(f-1,d-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let c=i.createLinearGradient(0,-48,0,46);c.addColorStop(0,"#fff7dc"),c.addColorStop(.55,"#ffb4e3"),c.addColorStop(1,"#9870ed"),h(0,0,96,"#ffbfed99"),i.fillStyle=c,i.beginPath(),i.arc(0,0,44,0,2*Zt),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,Zt+1),i.stroke(),new Uint8Array(r.memory.buffer,r.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function yh(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new ze,o=new At,a,h="",c=io(),l=0,f=0,d=new Float32Array(n,t.contact(),24e4),u=new Map,p=new Float32Array(n,t.geometry(),24e4*6),m=new Uint32Array(n,t.tris(),6e5);function x(N,V){if(u.has(N))return u.get(N);let W=V(),oe=W.attributes.position,te=W.attributes.normal,fe={v:l,n:oe.count,t:f,count:W.index?.count||oe.count};if(l+fe.n>24e4||f+fe.count>6e5)throw Error("Room geometry capacity exceeded");for(let J=0;J<oe.count;J++,l++)p.set(oe.array.subarray(J*3,J*3+3),l*6),p.set(te.array.subarray(J*3,J*3+3),l*6+3),W.ao&&(d[l]=W.ao[J]);if(W.index)m.set(W.index.array,f);else for(let J=0;J<fe.count;J++)m[f+J]=J;return f+=fe.count,u.set(N,fe),fe}function g(N,V=0,W=0,oe=0){let te=new bt;return N.add(te),te.position.set(V,W,oe),te}function E(N,V,W,oe,te,fe,J=.16,ie=0){let le=new Qt;return N.add(le),le.position.set(oe,te,fe),le.form={...V,col:W,gloss:J,mode:ie},le}function v(N,V,W,oe,te,fe,J,ie,le=0,ge=.24){let Ce=le?x([te,fe,J,le].join(","),()=>new Gi(te,fe,J,1,le)):x("box",()=>new ai),Re=E(N,Ce,ie,V,W,oe,ge);return le||Re.scale.set(te,fe,J),Re}function _(N,V,W,oe,te,fe,J,ie,le=.22){let ge=E(N,x("egg",()=>new hn(1,20,14)),ie,V,W,oe,le);return ge.scale.set(te,fe,J),ge}function C(N,V,W,oe,te=.25){let fe=x(JSON.stringify(V)+"r"+W,()=>new fn(new An(V.map(J=>new U(...J))),Math.max(8,V.length*2),W,7,!1));return E(N,fe,oe,0,0,0,te)}function M(N,V,W,oe,te,fe,J,ie=te){let le=E(N,x("c"+ie/te,()=>new zi(1,ie/te,1,24)),J,V,W,oe);return le.scale.set(te,fe,te),le}let T=(N,V,W)=>{let oe=Math.min(1,Math.max(0,(N-V)/(W-V)));return oe*oe*(3-2*oe)},y=(N,V,W,oe,te)=>T(N,V,W)-T(N,oe,te),w=(N,V,W)=>N+Math.atan2(qe(V-N),rn(V-N))*W,A=(N,V,W,oe,te,fe=.4,J=.018)=>{let ie=E(N,x("shadow",()=>new Mr(2,2).rotateX(-Zt/2)),10037113,V,J,W,fe,3);return ie.scale.set(oe,1,te),ie},b=new bt,R=new bt,S=g(b,-2.87,0,0),H=g(b,0,0,-2.87),B=g(b,-2.87,0,0),q=g(b,0,0,-2.87);B.rotation.y=Zt/2,S.rotation.y=Zt/2;let L=g(b);v(L,0,-.16,0,6.07,.3,6.07,16351941,.075,.8);for(let N=0;N<8;N++)for(let V=0;V<8;V++)v(L,(N-3.5)*.75,-.036,(V-3.5)*.75,.748,.073,.748,(N+V)%2?16750278:16756441,.022,.36);for(let N of[-1,1]){for(let V of[-.258,-.042])v(L,0,V,3.028*N,5.97,.019,.014,16771326),v(L,3.028*N,V,0,.014,.019,5.97,16771326);for(let V=1;V<8;V++)v(L,(V-4)*.75,-.15,3.032*N,.012,.22,.012,16767487),v(L,3.032*N,-.15,(V-4)*.75,.012,.22,.012,16767487)}function D(N,V,W,oe,te,fe){let J=g(N,V,W,oe);v(J,0,0,0,te,te,te,fe,.04,.77);for(let ie of[-1,1])for(let le of[-1,1])v(J,0,ie*te/2,le*te/2,te,.018,.018,16772863),v(J,ie*te/2,0,le*te/2,.018,te,.018,16772863),v(J,ie*te/2,le*te/2,0,.018,.018,te,16772863);return J}let P=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([N,V,W],oe)=>D(R,N,-.75,V,W,oe%2?15112935:11841532));v(L,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function Y(N,V,W,oe,te,fe,J=!1){let ie=g(N,V,0,0),le=Array.from({length:33},(Ue,He)=>[W*.5*rn(He*Zt/32),oe+te*qe(He*Zt/32),0]),ge=x("arch"+W,()=>{let Ue=new lt,He=[],I=[];for(let Q=0;Q<le.length;Q++){let[re,Te]=le[Q];if(He.push(re/W,-.5,0,re/W,Te/(oe+te)-.5,0),Q){let Ae=2*Q;I.push(Ae-2,Ae-1,Ae,Ae,Ae-1,Ae+1)}}return Ue.setIndex(I),Ue.setAttribute("position",new Ke(He,3)),Ue.computeVertexNormals(),Ue});E(ie,ge,fe,0,(oe+te)/2,0,.08,J?2:1).scale.set(W,oe+te,1);let Re=[[W/2,.01,0],[W/2,oe*.88,0],...le,[-W/2,oe*.88,0],[-W/2,.01,0]];if(C(ie,Re,.105,J?9864174:15434689,.68),C(ie,Re,.043,J?15782655:16766185,.55).position.z=.088,C(ie,Re,.023,qt,.15).position.z=.124,!J){for(let Ue of[-1,0,1]){let He=oe+te*Math.sqrt(1-Ue*Ue*.31);v(ie,Ue*W*.277,He/2,.03,.061,He,.075,14385595,.016),v(ie,Ue*W*.277,He/2,.075,.022,He,.015,16774907)}v(ie,0,oe*.94,.05,W,.062,.075,14189765,.012),v(ie,0,oe*.94,.09,W,.02,.02,qt)}v(ie,0,.12,.1,W+.14,.19,.25,16754644,.038)}Y(S,.36,4.63,2.31,1.09,16767981),Y(H,.12,3.65,2.05,1.47,5652906,!0);for(let[N,V,W]of[[S,-2.39,1],[H,2.48,.95],[H,-2.44,.84]])v(N,V,.49,0,W,.97,.11,16760031,.035,.59),v(N,V,.97,0,W,.055,.15,16772351,.018,.75);let X=g(S,1.19,.02,.37);v(X,0,1.01,0,2.09,2,.51,13588376,.05);for(let N of[1.37,2.03,.71])v(X,0,N,.02,2.18,.072,.62,16755924,.022);for(let N=0;N<11;N++)for(let V of[0,1]){let W=.35+.19*Va(qe(N*4+V));v(X,-.89+N*.174,.75+V*.66+W*.5,.29,.146,W,.22,[14385339,16225731,11113179,16761565,16764060][(N+V*3)%5],.013),v(X,-.89+N*.174,.84+V*.66,.405,.116,.025,.016,16772341)}let G=g(B,.58,0,1.09);A(G,0,0,1.75,.91,.55),v(G,0,.43,-.51,2.63,.94,.37,16082590,.16),v(G,0,.29,0,2.64,.36,1.04,15160727,.13);for(let N of[-1,1]){v(G,N*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,v(G,N*.52,.53,.05,1.03,.25,.92,16751300,.11),v(G,N*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let V of[-1,1])M(G,N*1.03,.095,V*.37,.071,.19,13587357)}v(G,.68,.88,-.09,.57,.52,.24,ro,.116).rotation.z=.25;let O=g(S,-1.76,0,.49);A(O,0,0,.64,.57),M(O,0,.35,0,.36,.66,12100078,.26),M(O,0,.65,0,.38,.074,16569850),M(O,0,.69,0,.31,.024,7627949);for(let N=0;N<9;N++)M(O,0,.76+N*.17,0,.09,.17,N%2?7625640:8877254,.128);for(let N=0;N<12;N++){let V=g(O,0,2.12,0);V.rotation.y=N*2.4;let W=[],oe=[];for(let te=0;te<=9;te++){let fe=te/9,J=.158*qe(fe*Zt)**.74,ie=.62*qe(2.9*fe)+fe*(N%2?.47:-.28),le=fe*(N%2?.66:1.02);if(W.push(le,ie,-J,le,ie+.55*J,0,le,ie,J),te)for(let ge=0;ge<2;ge++){let Ce=te*3+ge;oe.push(Ce-3,Ce-2,Ce,Ce,Ce-2,Ce+1)}}E(V,x("leaf"+N%2,()=>{let te=new lt;return te.setAttribute("position",new Ke(W,3)),te.setIndex(oe),te.computeVertexNormals(),te}),[11573990,9476325,9073100][N%3],0,0,0,.47)}let ne=g(q,.74,0,.68);A(ne,0,0,1.43,.68,.42);for(let N of[-.86,.86])for(let V of[-.31,.31])v(ne,N,.47,V,.11,.93,.11,14844866,.03);v(ne,0,.96,0,2.13,.15,1.04,16755418,.065);let Z=g(ne,.23,1.08,-.12);Z.rotation.y=-.22,v(Z,0,.02,0,.64,.14,.52,14128601,.05),v(Z,0,.54,0,1.08,.93,.65,16767983,.12,.6),v(Z,0,.56,.33,.91,.72,.07,6769042,.034),v(Z,0,.56,.37,.8,.6,.04,5723834,.02),v(Z,0,.56,.396,.4,.26,.014,16770796);for(let N of[-1,1])v(Z,N*.094,.626,.408,.235,.026,.018,16739751).rotation.z=N*.58;v(ne,.2,1.073,.34,.94,.081,.3,qt,.03);for(let N=0;N<9;N++)for(let V=0;V<3;V++)v(ne,-.183+N*.095,1.12,.248+V*.091,.08,.024,.071,16230870);v(ne,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let N of[-1,1])v(ne,N*.44,.68,-.417,.83,.31,.06,16758486,.025),_(ne,N*.44,.68,-.459,.059,.059,.039,ro,.74);for(let N=-2;N<=2;N++)v(Z,N*.096,.6,-.329,.036,.28,.02,11306680,.009);let j=g(b,-2.39,.01,-2.33);A(j,0,0,.75,.74);for(let N=0;N<3;N++){let V=g(j,0,N*.129+.076,0);V.rotation.y=.17*N,v(V,0,0,0,.67,.113,.74,[11766998,16745388,8360427][N],.023),v(V,-.02,0,0,.66,.066,.746,qt)}let K=g(b,2.44,.016,2.44);K.rotation.y=-2.36,A(K,0,0,.52,.43),M(K,0,.048,0,.22,.09,15492522),M(K,0,.275,0,.056,.48,12160987),v(K,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let N of[-1,1]){v(K,0,.66,N*.196,.306,.193,.021,qt,.01);for(let V of[-1,1])v(K,V*.077,.705,N*.21,.189,.02,.014,16738721).rotation.z=V*.54}v(K,0,.892,0,.415,.018,.07,8597870,.009);let ae=g(R,2.661,.673,2.254);ae.rotation.y=-2.36;let ve=g(ae);M(ve,0,.227,0,.022,.45,9981842),v(ve,.099,.422,0,.24,.152,.025,16736409,.012),_(ve,0,0,0,.065,.065,.06,ro);let ce=Array.from({length:9},(N,V)=>{let W=g(R);for(let oe=0;oe<2;oe++)_(W,0,0,0,.027,.117,.026,V%3?16774845:qt).rotation.z=oe*Zt/2;return W}),ye=g(S,1.72,0,.88);M(ye,0,2.8,0,.022,1.02,11299753),M(ye,0,2.45,0,.11,.12,16755320);let Se=g(R,-1.99,2.18,-1.72);_(Se,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let se=g(R,.97,2.4,-2.13);v(se,0,0,0,.46,.29,.04,16774652,.018);for(let N of[-1,1])v(se,N*.11,.06,.027,.26,.03,.02,16206492).rotation.z=N*.59;let de=Array.from({length:3},()=>{let N=g(R);for(let V of[-1,1])v(N,0,.092*V,0,.18,.044,.045,16773286,.018);return v(N,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,N});function me(N,V,W,oe,te,fe){let J=g(R,V,0,W);J.scale.setScalar(oe);let ie=A(J,0,0,1.28,.91,.52,.035);A(J,0,0,.64,.41,.56,.042);let le=g(J),ge=g(le,0,1.23,.02),Ce=[],Re=[],Ue=[],He=[],I=N===1,Q=N===2,re=N===3;_(ge,0,0,0,.79,.6,.572,te,.26);let Te=g(le,0,.39,-.19);re?(_(Te,.63,.19,0,.27,.56,.26,te).rotation.z=-.79,_(Te,.94,.51,0,.213,.267,.204,qt).rotation.z=-.79):_(Te,.04,.1,-.26,.245,.245,.245,qt),_(le,0,.49,0,.43,.49,.35,te),_(le,0,.48,.21,.308,.34,.18,qt);let Ae=g(ge,0,-.178,.552);_(ge,0,-.141,.507,re?.31:.237,.178,.092,qt),_(Ae,0,.102,.048,.068,.043,.031,Ga),Ae.position.z+=.052,C(Ae,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,Ga,.04);let Fe=_(Ae,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let ue of[-1,1]){let pe=g(ge,(Q?.561:I?.304:.37)*ue,.345,0);if(He.push(pe),Q)_(pe,0,.065,0,.263,.251,.168,te),_(pe,0,.074,.083,.174,.157,.104,fe);else if(I)_(pe,0,.414,0,.215,.592,.153,te),_(pe,0,.448,.07,.127,.438,.104,fe);else{let Be=x("pointed",()=>{let Qe=new hn(1,16,14),Ge=Qe.attributes.position;for(let dt=0;dt<Ge.count;dt++){let nt=1-.51*Ge.getY(dt);Ge.setX(dt,Ge.getX(dt)*nt),Ge.setZ(dt,Ge.getZ(dt)*nt)}return Qe.computeVertexNormals(),Qe});E(pe,Be,te,0,.229,0,.16).scale.set(.274,re?.462:.602,.219),E(pe,Be,fe,0,.208,.12,.1).scale.set(.163,re?.316:.39,.125)}let xe=g(ge,.298*ue,.044,.51);xe.rotation.y=ue*.282,Ue.push(xe),_(xe,0,0,.036,.086,.126,.064,Ga,.13),_(xe,-.032,.053,.095,.024,.026,.014,qt,.03).form.mode=1,_(ge,.48*ue,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=ue*.57,Ce.push(_(J,.235*ue,.106,.093,.175,.114,.206,te));let Le=g(le,ue*.34,.59,.175);Re.push(Le),_(Le,0,-.101,.085,.124,.188,.153,te).rotation.x=-.28,re&&_(Le,0,-.19,.141,.111,.099,.125,qt)}if(I){for(let ue of[-1,1])_(ge,.407+ue*.106,.499,.211,.134,.105,.061,6414299).rotation.z=ue*.43;_(ge,.407,.499,.277,.075,.072,.046,ro)}Q&&(M(le,0,.698,0,.433,.146,8940772),v(le,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let Me=new U,k=Q?Array.from({length:3},(ue,pe)=>{let xe=g(R);return _(xe,0,0,0,.079,.079,.075,12312575,.74),_(xe,-.029,.042,.053,.019,.019,.019,qt),xe}):[],$=-1,he=0;return{root:J,point:Me,tick(ue,pe,xe){let Le=ue*(1.95+N*.21)+N*1.7,Be=qe(ue*.94+N*2.11),We=qe(Le*1.24),je=Math.max(0,rn(Le*.91))**8*(pe?.135:.057);he+=(Number(pe)-he)*(1-Math.exp(-8*Math.max(0,Math.min(.25,ue-$)))),$=ue;let Qe=ue%42,Ge=Q?y(Qe,6,7.8,17,19)*(1-he):0,dt=re?y(Qe,3,5,14,16):0,nt=re?y(Qe,5,5.6,13.4,14):0,ct=I?y(Qe,22,24,31,33):0,Mt=I?y(Qe,2,4.5,10.5,13)+y(Qe,25,27,30,32):0,mt=I?qe(Zt*Mt):re?qe(Zt*dt):0,yt=mt*Math.abs(qe(7*ue))*(I?.31:.12),Xt=Q?G.scale.y*.65:0;J.position.set(V+.048*Be+(I?.38*Mt:re?-.64*dt:0),Xt,W+.042*rn(ue*1.05+N*2.11)-(I?.52*Mt:re?.39*dt:0));let St=-xe+.47*qe(xe+.69813)*(1-he)+qe(Le*.65)*.17+(I?.29:re?-.21:0),_i=re?y(Qe,2.3,3.3,13.9,14.9):0,wi=re?_i:I?ct:.64*Ge;J.rotation.y=w(St,re?3.4:I?2.86:1.1,wi*(1-he));let Pn=Ge*.18;le.position.y=.02+.025*We+je+yt-Pn,ge.rotation.x=-.365+.054*qe(Le*1.38)+.062*he*qe(Le*3)+Ge*.53+.18*nt-.32*ct,ge.rotation.y=.13*rn(Le*.96)+qe(ue*2.2)*.13*nt,ge.rotation.z=.065*We+.29*Ge;let Yt=Va(qe(ue*.864+N*1.472+.51));for(let et=0;et<2;et++){let Xe=et*2-1;Ue[et].scale.y=Math.max(.069,Math.min(1,Yt*13+.055)*(1-Ge)),He[et].rotation.z=Xe*(I?-.21:re?-.31:-.082)+.075*qe(Le*1.72+Xe)+Xe*(yt*.87+Ge*.12),Re[et].rotation.z=Xe*(.25+.16*We+he*(1+.65*qe(3*Le))+yt),Re[et].rotation.x=-nt*(1.89+.48*qe(ue*10+et*Zt)),Re[et].position.y=.59+.51*nt,Ce[et].position.y=.112+je+yt+.05*Math.max(0,Xe*qe(Le*1.78))+.09*mt*Math.max(0,Xe*qe(ue*9)),Ce[et].position.z=.093+Pn+.144*mt*Xe*rn(ue*9)}for(let et=0;et<k.length;et++){let Xe=k[et],Pe=(ue*.57+et/3)%1;Xe.visible=Ge>.05&&J.visible,Xe.position.copy(J.position),Xe.position.y+=1.19+.81*Pe,Xe.position.x+=.44+.14*qe(4*Pe),Xe.position.z+=.39,Xe.scale.setScalar((.58+Pe)*Ge*qe(Zt*Pe))}Te.rotation.z=.19*We,Te.rotation.y=.35*qe(Le*.98),Fe.scale.y=.006+he*(.042+.032*qe(ue*18)),ie.scale.x=1.02-je-yt*.64},anchor(){return Me.set(0,.62,0).applyMatrix4(ge.matrixWorld).applyMatrix4(be),{front:Ne.elements[2]*J.position.x+Ne.elements[10]*J.position.z>.35,x:.5+Me.x/ee,y:.5-Me.y/ee*852/736,r:oe/ee,h:oe*(I?1.33:1.08)/ee}}}}let be=new At,Ne=new At,Oe=r.getContext("2d",{alpha:!1}),z=wa({actors:R,group:g,obj:E,shape:x,shadow:A,view:be,rot:Ne,box:v}),Ee,F=[z,me(1,-1.34,2.25,.743,16774117,16754877),me(2,-1.54,-.21,.785,7459327,12363004),me(3,2.13,-.94,.81,16751173,16769968)],ee=9.25,_e="",Ie,De=[];function Ze(N){N.updateMatrixWorld(!0),N.traverseVisible(V=>{if(!V.form)return;let{v:W,n:oe,t:te,count:fe,col:J,gloss:ie,mode:le}=V.form;o.multiplyMatrices(be,V.matrixWorld),i.set(o.elements),i.set(s.getNormalMatrix(o).elements,16),t.object(W,oe,te,fe,J,ie,le)})}return(N,V,W,oe,te=!1,fe=99,J={})=>{let ie=V-.69813,le=.441,ge=Math.max(1,Math.min(1160,Math.round(oe))),Ce=Math.round(ge*736/852);if((r.width!==ge||!Ie)&&(r.width=ge,r.height=Ce,Ie=new ImageData(new Uint8ClampedArray(n,t.image(),ge*Ce*4),ge,Ce)),J.ride)return Ee??=xh({shape:x,obj:E,group:g,box:v,ball:_,tube:C,shadow:A,cyl:M}),z.scene.parent!==Ee.seat&&Ee.seat.add(z.scene),ee=7.35,be.makeRotationX(.245).multiply(Ne.makeRotationY(V+.55)),be.elements[13]=-1.31,t.begin(ge,Ce,ee,0),_e="",z.tick(N,!1,0,!0,V,fe,{...J,prop:"none"}),Ee.update(N),Ze(Ee.world),Oe.putImageData(Ie,0,0),[];z.scene.parent!==R&&R.add(z.scene);let Re=J.visitor||0;if(z.scene.visible=!Re,F.slice(1).forEach((Me,k)=>{Me.root.visible=!Re||Re===k+1}),te)return ee=1830*z.unit,be.makeRotationX(.126).multiply(Ne.makeRotationY(V-.204)),be.elements[13]=-690*z.unit,be.elements[12]=-185*rn(V-.204)*z.unit,t.begin(ge,Ce,ee,0),_e="",z.tick(N,!1,0,!0,V,fe,J),Ze(z.scene),Oe.putImageData(Ie,0,0),[];ee=9.25,be.makeRotationX(le).multiply(Ne.makeRotationY(ie)),be.elements[13]=-.89,S.visible=qe(ie)<-.06,H.visible=rn(ie)>.06,Z.visible=rn(ie)>-.16,G.scale.y=.72+.28*Math.min(1,Math.max(0,1-qe(ie)*2));let Ue=J.life||c.sample(J.roomClock??N,N,ie,fe,W===0,no(Date.now())),He=Ue.phase,I=J.finish,Q=He+"/"+(I||"home");if(Q!==h){J.createInteriors&&!a&&(a=J.createInteriors({tile:L,left:S,right:H,shelf:X,couch:G,desk:ne,plant:O,group:g,ball:_,tube:C,box:v})),a?.(I),h=Q,j1(t,He);let[,,,,Me,k,$]=Mh[He],he=(ue,pe)=>{if(!ue.form||ue.form.mode===2||ue.form.mode===3)return;let xe=ue.form,Le=xe.base??=xe.col,Be=We=>1-pe*(1-We);xe.col=Math.round((Le>>16)*Be(Me))*65536+Math.round((Le>>8&255)*Be(k))*256+Math.round((Le&255)*Be($))};b.traverse(ue=>he(ue,1));for(let ue of F.slice(1))ue.root.traverse(pe=>he(pe,.56))}let re=ge+"/"+V+"/"+Q;t.begin(ge,Ce,ee,re===_e?1:0),re!==_e&&(Ze(b),t.save(),_e=re);for(let Me=0;Me<P.length;Me++)P[Me].position.y=-.765+.106*qe(N*1.36+Me);let Te=Ue.postTime,Ae=He==="night"||He==="late";Se.scale.setScalar((Ae?1.11:1)+.037*qe(N*2.8)),Se.visible=S.visible;let Fe=Ue.action==="receive"||Ue.action==="check";se.visible=Z.visible&&Fe,se.position.y=2.39+.08*qe(N*6.2),se.scale.setScalar(.75+.19*qe(N*5));for(let[Me,k]of de.entries()){if(k.visible=!Re&&Ue.nap>.15,!k.visible)continue;let $=(Me/3+N*.49)%1;k.position.set(Ue.x+.89*rn(ie)+.14*qe($*5),1.48+1.31*$,Ue.z+.86*qe(ie)),k.scale.setScalar(Math.sin(Math.PI*$)*Ue.nap*(.68+$*.52)),k.rotation.y=-ie,k.rotation.z=.23*qe($*5)}ve.rotation.z=-1.54*(1-y(Te,0,.54,17.6,18.2));for(let Me=0;Me<ce.length;Me++){let k=Me*2.4,$=Math.min(1,Math.max(0,(Te-Me*.045)/1.32)),he=ce[Me];he.visible=$>0&&$<1,he.position.set(2.44+.68*qe(k)*$,.82+1.34*$-$*$*.45,2.44+.68*rn(k)*$),he.rotation.y=-ie,he.rotation.z=k+$,he.scale.setScalar(qe(Zt*$)**.78)}if(F.forEach((Me,k)=>Me.tick(N,W===k,ie,!1,V,fe,{...J,life:Ue})),!Re&&Ue.friend>.05){let Me=F[1].root;Me.rotation.y=w(Me.rotation.y,1.48,Ue.friend),Me.position.y+=Ue.friend*.18*Va(qe(N*4))}if(Re){let Me=F[Re].root;Me.position.set(.65+.1*qe(N),0,.95+.1*rn(N)),Me.rotation.y=-ie+.18*qe(N*1.4)}if(Ze(R),Oe.putImageData(Ie,0,0),De=F.map(Me=>Me.anchor(ee)),Ue.measure){let Me=0;for(let k=0;k<10;k++)for(let $=0;$<10;$++){let he=4*(Math.floor(Ce*(.18+.07*k))*ge+Math.floor(ge*(.18+.07*$)));Me+=Ie.data[he]*.21+Ie.data[he+1]*.72+Ie.data[he+2]*.07}De.light=Me/25500}if(Ue.peek!=null){let Me=z.joints.pawR.getWorldPosition(new U).applyMatrix4(be);De.contact={x:.5+Me.x/ee,y:.5-Me.y/ee*852/736}}De.targets=[];for(let[Me,k,$,he,ue]of[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Z.visible],["stars",.14,2.59,-2.87,H.visible],["read",-1.77,.62,-.58,!0]]){if(!ue)continue;let pe=new U(k,$,he).applyMatrix4(be);De.targets.push({name:Me,x:.5+pe.x/ee,y:.5-pe.y/ee*852/736})}return De}}var bh=(r,e)=>r?.querySelector(e)?.textContent.trim()||"";function _h(r,e){return[...r.querySelectorAll("dt")].find(n=>n.textContent.trim()===e)?.nextElementSibling?.textContent.trim()||""}function Q1(r){return[...r.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,t,n,i])=>Number(t)*1e4+Number(n)*100+Number(i))}var wh=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),Sh=r=>r.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),vi=(r,e=24)=>[...r].length>e?[...r].slice(0,e-1).join("")+"…":r;function Eh(r,e,t){let n=[...r.querySelectorAll("section:not(#post)")],i=[],s="",o,a=e.cloneNode(!0);function h(){o=wh();let l=[];function f(m,x){let g=bh(m,"h2"),E=_h(m,x===2?"期限":"いつ"),v=_h(m,"どこ"),_=Q1(E),C=_.at(-1);if(!g||C<o||m.querySelector('[data-state="visited"]'))return;let M=!!m.querySelector('[data-act="join"][aria-pressed="true"]'),T=/相談中|未定|候補|仮決定/.test(bh(m,".flag"))||E.includes("（仮）"),y=m.querySelector('[data-state="like"]'),w=_.length>1&&_[0]<=o?C:_[0],A=Sh(E.split("〜").at(-1))+(E.includes("（仮）")?"（仮）":""),b=[];if(x===0){let[R,S]=A.split(/\s+/),H=v&&g.includes(v)?v:g;b=[R?R+"は"+H+"にゃ！":g+"にゃ！",S?S+"の予定だよ！":g+"、楽しみだね！",(v||H)+"、楽しみだね♪",R?R+"の予定を見てね！":g+"を見てね！"]}else x===2?b=[g+"、確認してね！",A?vi(g,12)+"の期限は"+A+"だよ！":g+"、忘れずにね！"]:(b=[vi(g,18)+(y?"、気になるね！":"、どうかな？")],A&&b.push(vi(g,12)+"は"+A+(_.length>1?"までだよ！":"だよ！")),v&&b.push(vi(g,13)+"は"+vi(v.split("（")[0],12)+"だよ"));l.push({card:m,type:x,joined:M,pending:T,lines:b.map(R=>vi(R,28)),due:w??1/0,when:E,place:v,name:g,active:!!y})}n.forEach((m,x)=>m.querySelectorAll(":scope > article:not(.logs)").forEach(g=>f(g,x))),l.sort((m,x)=>m.due-x.due||m.type-x.type||Number(x.active)-Number(m.active));let d=l[0],u=l.find(m=>!m.type),p=JSON.stringify(l.map(m=>[m.name,m.when,m.place,m.type,m.active,m.joined,m.pending]));if(p!==s){if(s=p,t(l),i=d?[...d.lines,...l.slice(1).flatMap(m=>m.lines.slice(0,2))]:["お手紙、来るかな？","次はどこに行こう？"],u&&u.when==="2026年12月31日（木） お昼"&&u.place==="びっくりドンキー"&&u.name==="家族でびっくりドンキー")e.querySelector(".label").innerHTML=a.querySelector(".label").innerHTML,e.lastElementChild.innerHTML=a.lastElementChild.innerHTML;else{let m=u||d,x=e.querySelector(".label");x.lastChild.textContent=u?"次の集まり":m?.type===2?"タスク":"気になるイベント",e.lastElementChild.textContent=m?vi([Sh(m.when),m.name].filter(Boolean).join("　"),42):""}e.hidden=!d,e.onclick=()=>{let m=u||d;m&&(r.querySelectorAll("nav button")[m.type===1?2:0].click(),m.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}h();let c=new MutationObserver(h);for(let l of n)c.observe(l,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||h()}),setInterval(()=>{o!==wh()&&h()},6e4),l=>i[l%i.length]}var K1={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},em=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+K1[r]+'"/></svg>',pt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Xn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":em(r)},xi=(r="nebula",e="nebula")=>'<img class="pet" src="muse/'+r+(r==="moco"?".webp":".png")+'" alt="'+e+'">',Ch="自分",Rh="nebula（"+Ch+"）",xn=(r,e,t,n="")=>"<dt>"+pt(r)+e+'</dt><dd class="'+n+'">'+t+"</dd>",Ih=(r,e,t)=>'<a class="'+t+'" href="'+r+'" target="_blank" rel="noopener noreferrer">'+e+"</a>",Zh=r=>Ih(r,"<span>公式ページを見る</span>"+pt("external"),"official"),Ph=r=>Ih("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(r),r,"venue"),Lh='<button data-act="edit">'+pt("edit")+'編集</button><button data-act="delete" aria-label="削除">'+pt("trash")+"</button>",Wa=(r=!1)=>'<div class="actions">'+(r?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+pt("heart")+"<span>1</span></button>":"")+Lh+"</div>",Th="家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。";function Ah(r,e,t,n){return'<div class="message '+(r?"mine":"")+'">'+(r?xi("mail"):xi("moco","モコ"))+"<div><b>"+e+"</b><p>"+t+"</p></div><time>"+n+"</time></div>"}function tm(r,e,t,n){return'<button class="log" data-jump="'+r+'">'+xi("mail")+'<span><span class="loghead"><b>'+Rh+"</b><strong>"+e+"…</strong><time>"+t+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+pt("mail")+"nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>"}var nm=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${xn("people","だれ",'<div class="attend"><span>'+xi()+xi("fox","参加者")+'</span><button data-act="join" aria-pressed="true">'+pt("check")+"参加中</button></div>")}
 ${xn("date","いつ","2026年12月31日（木） お昼")}
 ${xn("pin","どこ",Ph("びっくりドンキー"),"place")}
 ${xn("train","最寄","未確認","muted")}
 ${xn("wallet","料金","1人あたり1,000〜1,600円くらい（目安）")}
 </dl>
 ${Zh("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${pt("chat")}まとめ</h3>
 <p>${Th}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${Ah(!1,"モコ（家族）",Th,"12/29 10:00")}
 ${Ah(!0,Rh,"お昼の候補だにゃ。お店と時間はこれから決めようにゃ。","12/29 11:00")}
 </div>
 ${Wa(!0)}
 </div>
</article>
<article class="logs">
 <h3>${pt("chat")}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${tm("beyond","ヨ","12/28","あと13日で終了にゃ（1月11日まで）")}
</article>`,im=[{id:"beyond",title:"ヨシロットン展 彼方との交信／BEYOND EARTH",image:"beyond.webp",tag:"もうすぐ終わる・あと13日　気になる",status:"visited",review:!0,description:"アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。",date:"2026年10月30日（金）〜2027年1月11日（月・祝）",place:"TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）",station:"未確認",price:"一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"雨穴の変な世界展。",image:"uketsu.webp",status:"like",description:"雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。",date:"2026年10月23日（金）〜2027年1月17日（日）",place:"寺田倉庫 G1ビル",station:"りんかい線天王洲アイル駅B出口から徒歩4分",price:"前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料",deadline:"前売券はご来場前日23:59まで",url:"https://uketsu.jp/museum/"},{id:"musical",title:"ミュージカル『バック・トゥ・ザ・フューチャー』",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function rm(r){return`<article id="${r.id}">
 <div class="hero art"><img src="muse/${r.image}" alt="${r.tag||"気になる"}"></div>
 <div class="pad">
 ${r.date?`<div class="author">${r.review?"<span>"+pt("eye")+"要確認</span>":""}${Ch}が追加</div>`:""}
 <h2>${r.title}</h2>
 ${r.date?`<p class="description">${r.description}</p><dl>
 ${xn("date","いつ",r.date)}
 ${xn("pin","どこ",Ph(r.place),"place")}
 ${xn("train","最寄",r.station,r.station==="未確認"?"muted":"regular")}
 ${xn("wallet","料金",r.price)}
 ${r.deadline?xn("ticket","締切",r.deadline,"deadline"):""}</dl>`:""}
 ${Zh(r.url)}
 ${r.status?`<div class="response" data-state="${r.status}"></div>`:""}
 ${Wa()}
 </div></article>`}function qa(r){let e=r.dataset.state==="like",t=r.dataset.state==="visited";r.innerHTML=`<div class="interest">${e?"<b>興味がある人 1人</b>"+xi():"まだ誰も「興味がある」と言っていません。"}</div>
 <p class="hint">あと${e?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${t?'<div class="visited">もう行った人 1人 <span>'+xi()+pt("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${e}">${pt("heart")}<span>興味がある${e?"（取り消す）":""}</span></button>
 <button data-act="visited" aria-pressed="${t}">${pt("check")}<span>もう行った${t?"（取り消す）":""}</span></button>
 </div>`}var Hh=["home","letters","events"];function kh(r,e,t){let n=new URL(location.href),i=d=>'<button class="create" data-act="add">'+pt("plus")+d+"を追加</button>";r.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${pt("home")}ホーム <small>1</small></button>
 <button>お手紙</button>
 <button>気になるイベント <small>3</small></button>
 </nav>
 <section>${nm}</section>
 <section id="post" hidden></section>
 <section hidden>${i("イベント")}${im.map(rm).join("")}</section>
`;let s=[...r.querySelectorAll("nav button")],o=[...r.querySelectorAll("section")];function a(d){s.forEach((p,m)=>p.setAttribute("aria-pressed",d===m)),o.forEach((p,m)=>p.hidden=d!==m);let u=new URL(location.href);u.searchParams.set("tab",Hh[d]),history.replaceState(null,"",u)}function h(){o.forEach((d,u)=>{u!==1&&(s[u].querySelector("small").textContent=d.querySelectorAll(":scope > article:not(.logs)").length)});for(let d of r.querySelectorAll("[data-jump]"))d.hidden=!document.getElementById(d.dataset.jump)}let c=d=>d?.scrollIntoView({block:"start",behavior:t?"instant":"smooth"});s.forEach((d,u)=>d.onclick=()=>a(u)),e.onclick=()=>{a(0),c(r.querySelector("#dinner")||r)},r.querySelectorAll(".response").forEach(qa),a(Math.max(0,Hh.indexOf(n.searchParams.get("tab")||"letters")));let l=document.createElement("dialog");l.className="sheet",document.body.append(l);function f(d,u,p){let m=d==="delete",x=d==="add",g=!1,E=m?"削除":x?"追加":"保存",v=x?g?"タスクを追加":"イベントを追加":u.querySelector("h2").textContent;l.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+E+"</button></div></form>",l.querySelector("h3").textContent=v,l.querySelector("[type=button]").onclick=()=>l.close();let _=[];function C(M,T,y=!1){let w=document.createElement(y?"textarea":"input"),A=document.createElement("label");A.textContent=M,w.value=T?.textContent||"",w.required=_.length===0,w.maxLength=y?1200:200,A.append(w),l.querySelector(".inputs").append(A),_.push({input:w,el:T})}if(!m&&(C(x&&!g?"イベント名・URL・説明":g?"タスク名":"タイトル",u?.querySelector("h2")),!x)){let M=u.querySelector(".description");M&&C("概要",M,!0),u.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(T=>C(T.previousElementSibling.textContent,T.querySelector("a")||T))}l.querySelector("form").onsubmit=M=>{if(M.preventDefault(),m)u.remove();else if(x){let T=document.createElement("article");T.className=g?"task":"",T.innerHTML='<div class="pad"><h2></h2>'+(g?'<div class="finish"><button data-act="complete">'+pt("check")+"完了にする</button>"+Lh+"</div>":'<div class="response"></div>'+Wa())+"</div>",T.querySelector("h2").textContent=_[0].input.value.trim(),p.querySelector(".create").after(T),g||qa(T.querySelector(".response"))}else for(let{input:T,el:y}of _)y.textContent=T.value.trim(),y.matches(".venue")&&(y.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(y.textContent));l.close(),h()},l.showModal()}r.onclick=d=>{let u=d.target.closest("button");if(!u||u.closest("#post"))return;if(u.dataset.jump){let E=document.getElementById(u.dataset.jump);if(!E)return;a(o.indexOf(E.closest("section"))),E.closest("details")&&(E.closest("details").open=!0),c(E);return}let p=u.dataset.act;if(!p)return;let m=u.getAttribute("aria-pressed")==="true",x=u.closest("article"),g=u.closest("section");if(p==="join")u.setAttribute("aria-pressed",!m),u.innerHTML=m?"参加する":pt("check")+"参加中",x.querySelector(".attend img").hidden=m;else if(p==="like")u.setAttribute("aria-pressed",!m),u.querySelector("span").textContent=m?"0":"1";else if(p==="interested"||p==="visited"){let E=u.closest(".response");E.dataset.state=m?"none":p==="visited"?"visited":"like",qa(E),E.querySelector('[data-act="'+p+'"]').focus({preventScroll:!0})}else if(p==="complete"){let E=g.querySelector("details"),v=!x.closest("details");v?(E.append(x),E.open=!0):E.before(x),u.innerHTML=pt("check")+(v?"未完了に戻す":"完了にする");let _=x.querySelector(".flags span:nth-child(2)");_&&(_.innerHTML=v?pt("check")+"完了":pt("circle")+"未完了",_.previousElementSibling.hidden=v),h()}else f(p,x,g)}}function Dh(r){for(let i of r.querySelectorAll("dd")){if(i.children.length)continue;let s=i.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);s.length>1&&i.replaceChildren(...s.map((o,a)=>a%2?Object.assign(document.createElement("span"),{className:"unit",textContent:o}):o))}let e=r.querySelector("nav"),t=document.createElement("i");t.ariaHidden="true",t.className="lens",e.append(t);function n(){let i=e.querySelector("[aria-pressed=true]");i&&(t.style.width=i.offsetWidth+"px",t.style.transform="translateX("+i.offsetLeft+"px)")}new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),n()}var Nh=`/* Full page with the settings bar's surface, cap and safe-area spacing. */
.month-feed[hidden]{display:none}
.month-feed{
 position:fixed;inset:0;z-index:30;height:100vh;height:100dvh;
 display:grid;grid-template-rows:auto minmax(0,1fr);overflow:hidden;
 background:var(--matte);overscroll-behavior:contain;
 --gutter:20px;
}
.months,.month-feed .entries{width:min(100%,460px);margin-inline:auto;padding-inline:var(--gutter)}
.months{
 display:grid;grid-template-columns:1fr auto 1fr;align-items:center;row-gap:18px;
 padding-block:calc(14px + env(safe-area-inset-top)) 6px;
}
.months h2{margin:0;font-size:18px;letter-spacing:.04em;line-height:1.55;color:#26354c;text-align:center;font-variant-numeric:tabular-nums}
.months button{width:44px;height:44px;justify-content:center;border-radius:50%;background:var(--top);box-shadow:var(--lift);color:#314761}
.months button:active:not(:disabled),.months button:disabled{box-shadow:var(--recess)}
.months button svg:not(.art){width:21px;height:21px;stroke-width:1.7}
.months .steps{justify-self:end;display:flex;gap:7px}
@media(max-width:370px){.month-feed{--gutter:15px}.months h2{font-size:16px}.months .steps{gap:4px}}
.months .ticks{display:flex;gap:5px;grid-column:1/-1;align-items:center}
.months .ticks i{flex:1;height:3px;background:#d6dbe3;border-radius:5px}
.months .ticks .filled{background:#8294a8}
.months .ticks .now{background:var(--pink);height:5px}
.month-view{min-width:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;scrollbar-width:none;min-height:0;outline-offset:-5px}
.month-view:focus-visible{outline:2px solid #57748c}
.month-view::-webkit-scrollbar{display:none}
.month-feed .entries{padding-block:18px max(28px,env(safe-area-inset-bottom));container-type:inline-size}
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
`;var om=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}),Zn=(r=Date.now())=>om.format(r);function Xa(r,e=Zn()){return Math.max(0,3-r.filter(t=>t.date.slice(0,7)===e.slice(0,7)).length)}function Uh(r,e,t=Zn()){return!Xa(r.added,t)||r.added.some(n=>n.id===e.id)?!1:(r.added.unshift({...e,date:t}),!0)}function Fh(r,e=Zn()){return Math.max(0,Math.round((Date.parse(e)-Date.parse(r.date))/864e5))}var Ya=[{id:"lake",name:"Nebula",date:"2026-12-25",stamp:"A",title:"またキャンプに行こうね",body:"湖のそばで、夕焼けが星空に変わるまで、みんなで火を囲んだにゃ。",note:"次は、あったかいココアも持っていこう。",photo:"湖のほとりで",statue:!0,likes:2,replies:[["モコ","伝言","次は私がマシュマロを持っていくね。"],["ソラ","ペットの感想","ぼくも焼いてみたいな。"]]},{id:"paper",name:"モコ",date:"2026-11-15",stamp:"C",title:"朝の湖から",body:`富士五湖のひとつ、西湖のほとりで朝いちばんに目が覚めたよ。

水が鏡みたいに静かで、向こうの山がもうひとつ、湖の中にあったの。今度はみんなにも見せたいな。`,likes:1},{id:"fire",name:"ソラ",date:"2026-09-19",stamp:"D",title:"マシュマロ、焼けたよ",body:"焦がさずに焼くコツは、ちょっと火から離すこと。外はカリッと、中はとろとろ！",likes:3},{id:"telescope",name:"ルナ",date:"2025-12-12",stamp:"A",title:"冬の星座をさがして",body:"帰り道に見つけた、きれいに並んだ三つの星。みんなの家からも見えてるかな。",likes:2},{id:"boat",name:"モコ",date:"2025-05-05",stamp:"C",title:"紙の舟と、こいのぼり",body:"色紙の裏にみんなで名前を書いて、一せいに浮かべたよ。いちばん遠くまで行ったのは黄色の舟。",likes:1}];function Bh(r){let e=r.trim().replace(/[。！!]+$/u,"");if(e==="湖でキャンプをしてきたよ。夜空がきれいだった")return{title:"湖のほとりの星空",body:"湖でキャンプをしてきたんだって。夜空がとってもきれいだったって聞いて、ぼくも窓から空を見上げたにゃ。"};let t=[[/キャンプ|テント/,"焚き火のそばから","ぼくも今度は、みんなと星を数えたいにゃ。"],[/本を|読書|小説/,"今日の一冊","次に会ったら、好きなところを教えてほしいにゃ。"],[/散歩|公園|歩い/,"お散歩だより","ぼくも一緒に歩いてみたいにゃ。"],[/食べ|料理|ごはん/,"おいしい便り","どんな香りがしたのか、気になるにゃ。"]],[,n,i]=t.find(([s])=>s.test(e))||[null,"みんなに届けたいこと","みんなにも聞いてほしくて、ぼくが届けに来たにゃ。"];return{title:n,body:"「"+e+"」って、聞いたよ。"+i}}function Oh({overlay:r,entries:e,card:t,icon:n}){let i=document.createElement("style");i.textContent=Nh;let s=document.createElement("section");s.hidden=!0,s.className="month-feed",s.setAttribute("aria-labelledby","month-title"),s.innerHTML='<div class="months"><button type="button" class="years" aria-label="年の選択に戻る">'+n("back")+'</button><h2 id="month-title" aria-live="polite" aria-atomic="true"></h2><div class="steps"><button type="button" aria-label="前の月">'+n("back")+'</button><button type="button" aria-label="次の月">'+n("next")+'</button></div><div class="ticks" aria-hidden="true"></div></div><div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>',r.append(i,s);let o=L=>s.querySelector(L),a=o(".month-view"),h=o(".entries"),c=o(".years"),[l,f]=s.querySelectorAll(".steps button"),d=new Map,u,p,m,x,g,E=L=>Number(L.date.slice(5,7));function v(){u.offsets.set(u.month,a.scrollTop)}function _(L=0){g?.cancel();let D=e(p),P=u.month,Y=new Set(D.map(E)),X=D.filter(G=>E(G)===P);o("#month-title").textContent=p+"年"+P+"月",l.disabled=P===1,f.disabled=P===12,o(".ticks").innerHTML=Array.from({length:12},(G,O)=>'<i class="'+(O+1===P?"now":Y.has(O+1)?"filled":"")+'"></i>').join(""),a.classList.toggle("vacant",!X.length),h.innerHTML=X.length?X.map(G=>t(G,!0)).join(""):'<div class="quiet"><span aria-hidden="true">'+n("post")+"</span><p>"+(D.length?"この月の手紙はありません":"この年の手紙はまだありません")+"</p></div>",a.scrollTop=u.offsets.get(P)??0,L&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(g=h.animate([{opacity:.4,transform:"translateX("+L*12+"px)"},{opacity:1,transform:"none"}],{duration:185,easing:"ease-out"}))}function C(L){if(x=null,!u||s.hidden||L===u.month||L<1||L>12)return;let D=Math.sign(L-u.month),P=r.activeElement;v(),u.month=L,_(D),P?.disabled&&a.focus({preventScroll:!0}),Ve.paper()}l.onclick=()=>C(u.month-1),f.onclick=()=>C(u.month+1),c.onclick=B;function M(L){if(L.altKey||L.ctrlKey||L.metaKey||L.shiftKey||!u)return;let D={ArrowLeft:u.month-1,ArrowRight:u.month+1,Home:1,End:12}[L.key],P=["Escape","Backspace","GoBack","BrowserBack"].includes(L.key);!Number.isInteger(D)&&!P||(L.preventDefault(),L.stopPropagation(),!L.repeat&&(P?B():C(D)))}a.addEventListener("pointerdown",L=>{x=null;let D=a.getBoundingClientRect();!L.isPrimary||L.button!==0||L.clientX-D.left<14||D.right-L.clientX<14||(x={id:L.pointerId,x:L.clientX,y:L.clientY,top:a.scrollTop},a.setPointerCapture(L.pointerId))});function T(L){if(!x||L.pointerId!==x.id)return;let D=L.clientX-x.x,P=L.clientY-x.y;if(Math.abs(a.scrollTop-x.top)>3||Math.hypot(D,P)>=10&&Math.abs(D)<Math.abs(P)*1.45){x=null;return}return D}a.addEventListener("pointermove",T),a.addEventListener("pointerup",L=>{let D=T(L);x=null,Math.abs(D)>=Math.max(42,a.clientWidth*.14)&&C(u.month-Math.sign(D))});for(let L of["pointercancel","lostpointercapture"])a.addEventListener(L,()=>{x=null});let y=0,w,A,b=!1,R=[],S;function H(){if(!u)return;v(),g?.cancel();let L=m;u=x=m=null,document.removeEventListener("keydown",M,!0),s.hidden=!0,h.replaceChildren();for(let D of R)D.inert=!1;R=[],S||document.documentElement.classList.remove("pp-panel-open"),b=!1,L?.()}function B(){if(!(!u||b)){if(w&&history.state?.postchiAlbum===w){b=!0;try{history.back();return}catch{}}H()}}window.addEventListener("popstate",L=>{if(w){if(L.state?.postchiAlbum!==w){H();return}u||A?.()}});function q(){s.hidden||!u||(v(),_())}return{refresh:q,open({year:L,restore:D,onBack:P,resume:Y}){if(u)return;p=String(L);let X=Zn(),G=e(p).at(-1);if(u=d.get(p)??{month:p===X.slice(0,4)?Number(X.slice(5,7)):G?E(G):1,offsets:new Map},d.set(p,u),m=D,A=Y,P?.(B),!w||history.state?.postchiAlbum!==w){w=performance.timeOrigin+"-"+ ++y;try{history.pushState({...history.state,postchiAlbum:w},"")}catch{w=null}}S=document.documentElement.classList.contains("pp-panel-open"),document.documentElement.classList.add("pp-panel-open"),R=[...document.body.children].filter(O=>O!==r.host&&!O.inert&&!O.matches("style,script,link"));for(let O of R)O.inert=!0;document.addEventListener("keydown",M,!0),s.hidden=!1,_(),a.focus({preventScroll:!0})}}}var zh=`:host{font:14px/1.6 var(--seed);color:#263750;--blue:#205775;--pink:#cc4579;--ink:#172f50;--print:0 1px 0 #ac9c89,.4px 1.5px 1px #30282952,1px 3px 4px #23253624,3px 5px 9px #3730400c}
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

button[aria-pressed=true] svg[data-print=heart]{--pp-hollow:none;--pp-solid:inline}`;var cm=[[/マシュマロ|焚き火|焚火|たき火|キャンプファイヤー/,3],[/キャンプ|テント|野営|camping/i,1],[/誕生|ケーキ|お祝い|おめでとう|記念日|祝日|バースデー|birthday/i,4],[/本を|本屋|図書|書店|読書|文庫|小説|絵本|マンガ|漫画|勉強|book/i,5],[/珈琲|コーヒー|紅茶|お茶|カフェ|喫茶|ココア|coffee/i,6],[/列車|電車|鉄道|新幹線|駅で|乗り換え|train/i,13],[/ドライブ|車で|運転|高速道|クルマ|旅行|お出かけ|ツーリング|drive/i,7],[/舟|湖|ボート|富士|夕焼け|朝焼け|朝日|水面|lake/i,2],[/雪|冬|クリスマス|スキー|snow/i,11],[/紅葉|秋|もみじ|落ち葉|イチョウ/,10],[/海|浜辺|砂浜|泳|プール|貝|夏|ビーチ|beach/i,9],[/桜|花|春|散歩|公園|歩い|庭|植物|さんぽ/,8],[/昼寝|おやすみ|眠|ねこ|猫|ネコ|わんこ|寝て|のんびり|ひと休み/,12],[/ごはん|ご飯|食べ|料理|レストラン|おいし|美味|ランチ|ディナー|朝食|パン|オムライス|ハンバーグ|カレー|パスタ|ラーメン|寿司|お弁当|夕食/,14],[/星|宇宙|夜空|プラネタリウム|月を|天体|銀河|ロケット|土星/,15]],Vh=["手紙","キャンプ","湖の紙舟","焚き火","お祝い","本","喫茶店","ドライブ","桜","海辺","紅葉","雪だるま","お昼寝","列車","食卓","星空"];function so(r,e,t="",n="A"){let i=[r,e,t].map(a=>a.trim().normalize("NFKC")).join(" "),s=7;for(let a of i)s=Math.imul(s,31)+a.codePointAt(0)>>>0;return{motif:[e,r,t].map(a=>cm.find(([h])=>h.test(a.normalize("NFKC")))?.[1]).find(Boolean)??0,seed:s,slot:n}}function lm(){let r="M0 0";for(let[e,t]of[[1,0],[0,1],[-1,0],[0,-1]])for(let n=0;n<9;n++)r+="l"+e*2+" "+t*2+"a3 3 0 0 0 "+e*6+" "+t*6+"l"+e*2+" "+t*2;return r+"Z"}var hm=lm();function Mi(r,e,t=!1){let n={A:0,C:1,D:2}[r]??0,i=t?0:Vh[e?.motif]?Number(e.motif):[1,2,3][n],s=Number(e?.seed)>>>0,o=(s%7-3)*.18,a=t?[0,32,-34][n]:s%13-6+[0,4,-4][n],h=["#fffcf2","#fff5ef","#f2f9fc"][n],c=i%4,l=Math.floor(i/4),f=[c*256+10+s%5,l*256+10+(s>>5&3),232,232],d=[37,44,51].map(p=>'<path d="M-49 '+p+'q11 -5 23 0t23 0t22 0"/>').join(""),u=t?"":'<g fill="none" stroke="#695588" opacity=".38" stroke-width="1.2"><circle cx="-1" cy="45" r="27"/>'+d+"</g>";return'<span class="seal" role="img" aria-label="'+Vh[i]+'の切手"><svg class="art" viewBox="0 0 90 90" overflow="visible" aria-hidden="true"><g transform="rotate('+o+' 45 45)" class="cut"><path d="'+hm+'" fill="'+h+'"/><svg x="6.5" y="6.5" width="77" height="77" class="art picture" viewBox="'+f.join(" ")+'" overflow="hidden" style="filter:hue-rotate('+a+'deg)"><image href="art/stamps.webp" width="1024" height="1024"/></svg></g>'+u+"</svg></span>"}var ao="postpet.letters.v1",dm={book:"M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15",pen:"M4 17 17 4q3-3 5 2L8 20l-5 1zM15 6l4 4",post:"M2 4H22V20H2ZM2 5L12 13 22 5",heart:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z",stack:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16",split:"M3 3H21V10H3ZM3 14H21V21H3Z",cross:"M5 5L19 19M5 19L19 5",plus:"M12 4V20M4 12H20",minus:"M4 12H20",reply:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z",clock:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14",photo:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},um=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+dm[r]+'"/></svg>',Nt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Xn[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":um(r)},Wt=r=>String(r??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Xh=(r,e="")=>{let[t,n,i,s]={A:[1010,158,397,260],B:[134,164,1266,489],C:[809,95,366,285],D:[867,100,302,237],E:[91,89,1353,694]}[r],o="CD".includes(r)?'width="1254" height="1254"':'width="1536" height="1024"';return'<svg class="art '+r+'" '+(e?'role="img" aria-label="'+e+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid slice" viewBox="'+[t,n,i,s].join(" ")+'" overflow="hidden"><image href="art/'+r+'.webp" '+o+"/></svg>"},xt=(r,e,t="",n="")=>'<button type="button" class="'+t+'" data-do="'+r+'" '+n+">"+e+"</button>",Ja=r=>r.slice(5).replace("-","."),fm=xt("close",Nt("cross"),"round",'aria-label="閉じる"'),Gh=r=>'<figure class="print">'+Xh("B","テントと星を映す夕暮れの湖、焚き火を眺めるNebula")+"<figcaption>"+Wt(r)+"</figcaption></figure>",pm=()=>'<figure class="camp">'+Xh("E","焚き火を囲むNebulaの小さなキャンプ場")+"</figure>",$a=r=>r?'<aside aria-label="本人からのひとこと">'+Wt(r)+"</aside>":"",mm=new URL(location.href).searchParams.get("heading")==="low",gm=r=>Wt(r).replace(/[ァ-ヺー]+[、。]?/gu,e=>e.length<=8?"<span>"+e+"</span>":e),qh=(r,e="")=>'<div class="paper'+(mm?" low-title":"")+'">'+Mi(r.stamp,r.imprint)+"<strong>"+gm(r.title)+"</strong><p>"+Wt(r.body)+"</p>"+$a(r.note)+e+"</div>",vm=r=>'<figure class="souvenir">'+Mi(r.stamp,r.imprint)+"<strong>"+Wt(r.title)+"</strong><small>NEBULA　・　"+Ja(r.date)+"</small></figure>",xm=r=>"<time>"+Ja(r)+"</time>",Mm=()=>({added:[],meta:{}}),oo=Mm(),co=!1;function yi(){if(co)return oo;try{return JSON.parse(localStorage.getItem(ao))||oo}catch{return co=!0,oo}}function Wh(r){oo=r;try{localStorage.setItem(ao,JSON.stringify(r))}catch{co=!0}}function Yh(){let e=document.querySelector("#post").attachShadow({mode:"open"}),t=document.createElement("div");document.body.append(t);let n=t.attachShadow({mode:"open"}),i="<style>"+zh+"</style>";e.innerHTML=i+'<div id="gallery"></div>',n.innerHTML=i+'<dialog aria-labelledby="headline"></dialog><div class="toast" role="status"></div>';let s=e.querySelector("#gallery"),o=n.querySelector("dialog"),a=document.createElement("button");a.className="read-shelf",a.innerHTML=Nt("book")+"本棚",a.onclick=Z=>{X(),Ve.ui(Z)},document.querySelector(".viewer").append(a);let h=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",c=yi(),l=new URL(location.href).searchParams.get("view")!=="stack",f=new Set,d="",u={},p,m,x,g=()=>[...c.added,...Ya],E=Z=>g().find(j=>j.id===Z),v=Z=>c.meta[Z]||{},_=Z=>g().filter(j=>j.date.startsWith(Z)).sort((j,K)=>j.date.localeCompare(K.date));function C(Z){let j=n.querySelector(".toast");j.textContent=Z,clearTimeout(x),x=setTimeout(()=>j.textContent="",3e3)}function M(Z,j){c=yi();let K=c.meta[Z]??={};j(K),Wh(c),R()}function T(Z){let j=[];return(Z.photo||v(Z.id).photo)&&j.push({label:"写真",html:Gh(Z.photo||"湖のほとりで")}),Z.statue&&j.push({label:"ジオラマ",html:pm()}),Z.owner&&Fh(Z)>=2&&j.push({label:"記念の絵葉書",html:vm(Z)}),j}function y(Z){let j=[...Z.replies||[],...v(Z.id).replies||[]];return j.length?'<div class="answers">'+j.map(([K,ae,ve])=>'<div class="answer"><b>'+Wt(K)+"</b><span>"+Wt(ve)+"</span></div>").join("")+"</div>":""}function w(Z){return Nt("post")+"<b>"+Wt(Z.name)+"</b>"+xm(Z.date)}function A(Z,j){let K=!!v(Z.id).liked;if(j){let ae=(Z.likes||0)+Number(K);return"<footer>"+w(Z)+'<span class="respond" role="img" aria-label="返信">'+Nt("reply")+'</span><span class="heart'+(K?" liked":"")+'" role="img" aria-label="ハート '+ae+'">'+Nt("heart")+ae+"</span></footer>"+y(Z)}return"<footer>"+w(Z)+xt("reply",Nt("reply"),"respond",'aria-label="返事を書く"')+xt("heart",Nt("heart")+"<span>"+((Z.likes||0)+Number(K))+"</span>","heart",'aria-label="'+(K?"ハートを取り消す":"ハートをつける")+'" aria-pressed="'+K+'"')+"</footer>"+y(Z)}function b(Z,j=!1){let K=T(Z),ae=Z.id,ve=f.has(ae),ce=!j&&!l&&K.length,ye=(v(ae).notes||[]).map(be=>'<div class="addition"><time>'+Ja(be.date)+"</time>"+Wt(be.body)+"</div>").join(""),Se=qh(Z,j?ye:""),se=K[0]?.html,me='<div class="pedestal">'+(ce?'<button class="spread '+(ve?"unfolded":"")+'" data-do="toggle" aria-expanded="'+ve+'" aria-label="'+(ve?"まとめる":"作品を広げる")+'">'+(ve?"":'<div class="peek">'+se+"</div>")+Se+"</button>":Se);if(ce&&ve&&(me+='<div class="unfold">'+K.map(be=>be.html).join("")+"</div>"),ce&&(me+=xt("toggle",Nt(ve?"minus":"stack")+(ve?"一つに重ねる":K.map(be=>be.label).join("と")+"を広げる"),"reveal",'aria-expanded="'+ve+'"')),j||(me+=ye),j||l)for(let be of K)me+="<footer>"+w(Z)+'</footer></div><div class="pedestal">'+be.html;return'<article data-id="'+Wt(ae)+'">'+me+A(Z,j)+"</div></article>"}function R(){s.innerHTML='<div class="toolbar">'+xt("write",Nt("pen")+"手紙を書く","write")+"</div>"+g().filter(Z=>Z.date.startsWith(Zn().slice(0,4))||Ya.slice(0,3).includes(Z)).map(Z=>b(Z)).join("")+'<p class="fine">試作版　・　'+(co?"この画面のみ":"このブラウザ内に保存")+"<br>実際の送信やAI生成は行いません。</p>"}function S(Z,j){o.innerHTML='<div class="rail"><h2 id="headline">'+Z+"</h2>"+fm+"</div>"+j,o.open||o.showModal(),o.scrollTop=0}let H=(Z,j,K="",ae=180,ve=3)=>"<label>"+Z+'<textarea rows="'+ve+'" name="'+j+'" maxlength="'+ae+'">'+Wt(K)+"</textarea></label>",B=Z=>o.querySelector('[name="'+Z+'"]').value.trim();function q(){for(let Z of o.querySelectorAll("textarea"))u[Z.name]=Z.value.trim()}function L(){c=yi();let Z=Xa(c.added);if(!Z)return S("今月の切手",'<div class="empty">'+Nt("post")+"<h3>今月の3通を届けたよ。</h3><p>また来月、新しい切手が届くにゃ。<br>今ある手紙には、いつでも追記できるよ。</p></div>"+c.added.slice(0,3).map(ae=>xt("edit:"+ae.id,Nt("pen")+Wt(ae.title),"row")).join(""));let j=c.added.filter(ae=>ae.date.startsWith(Zn().slice(0,7))).map(ae=>ae.stamp),K=["A","C","D"].filter(ae=>!j.includes(ae));K.includes(u.stamp)||(u.stamp=K[0]),S("Nebula に話す",'<div class="speak"><img src="muse/nebula.png" alt="">今日はどんなことがあったの？</div>'+H("ペットに聞かせる出来事","story",u.story,240)+xt("sample","例を入れる　「湖でキャンプをしてきたよ」","textlink")+H("そのまま添えるひとこと（任意）","personal",u.personal,140,2)+'<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+Z+'枚</small></div><div class="stamps">'+K.map(ae=>xt("seal:"+ae,Mi(ae,null,!0),"",'aria-pressed="'+(u.stamp===ae)+'" aria-label="'+{A:"白の切手",C:"桜色の切手",D:"水色の切手"}[ae]+'"')).join("")+'</div><p class="fine">手紙に合わせて切手の絵柄が変わります。<br>試作用の文面をお使いください。このブラウザだけに残ります。</p><p class="error" role="alert"></p>'+xt("proof","下書きを見る","primary"))}function D(){let Z=Bh(u.story);u.title=u.title||Z.title,u.body=u.body||Z.body,u.imprint=so(u.title,u.body,u.personal,u.stamp),S("届ける前に",'<small>Nebula が書いた手紙　・　文面を直せます</small><div class="proof paper">'+Mi(u.stamp,u.imprint)+H("見出し","title",u.title,42,1)+H("本文","body",u.body,520,4)+$a(u.personal)+"</div>"+xt("withPhoto",Nt("photo")+(u.photo?"湖の見本写真を外す":"湖の見本写真を添える"),"row",'aria-pressed="'+!!u.photo+'"')+(u.photo?Gh("湖のほとりで"):"")+'<p class="fine">試作では2日後に記念の絵葉書が加わります。<br>家族への送信はありません。</p><p role="alert" class="error"></p>'+xt("send","切手を1枚使って残す","primary")+xt("back","書き直す","back"))}function P(Z){let j=E(d),K=Z&&!j.photo&&!v(d).photo;S(Z?"思い出に追記":"返事を書く","<h3>"+Wt(j.title)+"</h3>"+H(Z?"書き添える言葉":"お返事","reply","",220)+(K?'<label class="check"><input type="checkbox" name="include">湖の見本写真を加える</label>':"")+'<p class="fine">切手は使いません。試作の中だけに残ります。</p><p class="error" role="alert"></p>'+xt(Z?"append":"respond",Z?"この思い出に追加":"返事を残す","primary")+(!Z&&(j.owner||j.id==="lake")?xt("add","この手紙に書き添える","back"):""))}let Y=Oh({overlay:n,entries:_,card:b,icon:Nt});ei.book=Z=>{c=yi(),Y.open(Z)};function X(){let Z=[...new Set(g().map(j=>j.date.slice(0,4)))].sort().reverse();S("家族の本棚",'<div class="books">'+Z.map((j,K)=>xt("book:"+j,'<span class="cover"><b>'+j+"</b>"+Mi(_(j).at(-1).stamp,_(j).at(-1).imprint)+"<span>家族のアルバム</span></span>","volume")).join("")+'</div><p class="fine">年ごとに一冊。表紙を開いて、届いた順にめくれます。</p>')}function G(){let Z=_(p),j=Z[m];d=j.id,S(p+"年のアルバム",'<div class="pagebar">'+xt("shelf",Nt("book")+"本棚","textlink")+"<b>"+Number(j.date.slice(5,7))+"月"+Number(j.date.slice(-2))+"日</b><span>"+(m+1)+" / "+Z.length+'</span></div><div class="page">'+qh(j)+T(j).map(K=>K.html).join("")+(v(d).notes||[]).map(K=>$a(K.body)).join("")+A(j)+'</div><div class="pagebar">'+xt("prev","前の一通","lift",m===0?"disabled":"")+xt("next","次の一通","lift",m===Z.length-1?"disabled":"")+"</div>")}function O(Z){Array.from(s.querySelectorAll("article")).find(K=>K.dataset.id===Z)?.scrollIntoView({block:"start",behavior:h})}function ne(Z){let j=Z.target.closest("button[data-do]");if(!j)return;let[K,ae]=j.dataset.do.split(":"),ve=j.closest("article");ve&&(d=ve.dataset.id);let ce=ye=>o.querySelector(".error").textContent=ye;if(K==="close"){o.close(),Ve.ui(Z);return}if(K==="toggle"){let ye=ve.getBoundingClientRect().top;f.has(d)?f.delete(d):f.add(d);let Se=document.createElement("template");Se.innerHTML=b(E(d));let se=Se.content.firstElementChild;ve.replaceWith(se),ye<0&&se.scrollIntoView({block:"start",behavior:h}),se.querySelector(".spread").focus({preventScroll:!0}),Ve.ui(Z,"paper");return}if(K==="heart"){let ye=o.open;M(d,se=>se.liked=!se.liked),ye&&G();let Se=(ye?o:s.querySelector('[data-id="'+CSS.escape(d)+'"]')).querySelector(".heart");Se.focus({preventScroll:!0}),Ve.ui(Z),h==="smooth"&&Se.animate([{scale:1},{scale:1.15},{scale:1}],{duration:250});return}if(K==="shelf"){X(),Ve.ui(Z);return}if(K==="book"){p=ae,m=0,G(),Ve.ui(Z,"paper");return}if(K==="prev"||K==="next"){m+=K==="next"?1:-1,G(),Ve.paper();return}if(K==="write"){u={},L(),Ve.ui(Z);return}if(K==="edit"){d=ae,P(!0),Ve.ui(Z);return}if(K==="sample"){o.querySelector("[name=story]").value="湖でキャンプをしてきたよ。夜空がきれいだった！";return}if(K==="seal"){u.stamp!==ae&&Ve.ui(Z),u.stamp=ae,j.parentElement.querySelectorAll("button").forEach(ye=>ye.setAttribute("aria-pressed",ye===j));return}if(K==="proof"){if(!B("story"))return ce("出来事をひとつ聞かせてください。");B("story")!==u.story&&(u.title="",u.body=""),q(),D(),Ve.ui(Z,"paper");return}if(K==="withPhoto"){q(),u.photo=!u.photo,D(),Ve.ui(Z);return}if(K==="back"){q(),L(),Ve.ui(Z);return}if(K==="send"){if(q(),!u.body||!u.title)return ce("見出しと本文を入れてください。");let ye=crypto.randomUUID(),Se={id:ye,owner:!0,name:"Nebula",stamp:u.stamp,imprint:so(u.title,u.body,u.personal,u.stamp),title:u.title,body:u.body,note:u.personal,photo:u.photo?"湖のほとりで":"",likes:0},se=()=>{if(c=yi(),!Uh(c,Se))return L();Wh(c),u={},R(),o.close(),O(ye),C("一通の思い出を残しました")};return j.disabled=!0,navigator.locks?navigator.locks.request(ao,se):se()}if(K==="reply"||K==="add"){P(K==="add"),Ve.ui(Z);return}if(K==="append"||K==="respond"){let ye=B("reply"),Se=o.querySelector("[name=include]")?.checked;if(!ye&&!Se)return ce("内容を入力してください。");M(d,se=>{K==="respond"?(se.replies??=[]).push(["自分","伝言",ye]):(ye&&(se.notes??=[]).push({date:Zn(),body:ye}),Se&&(se.photo=!0))}),o.close(),O(d),C(K==="respond"?"返事を残しました":"同じ思い出に追加しました")}}n.addEventListener("input",Z=>{Z.target.matches(".proof textarea")&&(u.imprint=so(B("title"),B("body"),u.personal,u.stamp),o.querySelector(".proof .seal").outerHTML=Mi(u.stamp,u.imprint))}),e.addEventListener("click",ne),n.addEventListener("click",ne),window.addEventListener("storage",Z=>{(Z.key===ao||Z.key===null)&&(c=yi(),R(),Y.refresh())}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!o.open&&(c=yi(),R(),Y.refresh())}),R()}function lo(){let r="#17294c",e="#d82b67",t="#fffaf0",n="#f9dae3",i='"LINE Seed JP","LINE Seed JP Extra","Hiragino Sans",sans-serif',s=async b=>{let R=new Image;return R.src=new URL("../paper/"+b,import.meta.url),await R.decode(),R},o,a;async function h(){[a]=await Promise.all([s("logo.svg"),document.fonts.load('700 30px "LINE Seed JP"'),document.fonts.load('400 30px "LINE Seed JP"'),document.fonts.load('700 30px "LINE Seed JP Extra"'),document.fonts.load('400 30px "LINE Seed JP Extra"')])}function c(b,R,S,H=1.5){let B=document.createElement("canvas");return B.width=b*H,B.height=R*H,o=B.getContext("2d",{willReadFrequently:!0}),o.scale(H,H),o.lineCap=o.lineJoin="round",o.fillStyle=S,o.fillRect(0,0,b,R),B}function l(b,R,S,H){o.save(),o.translate(b,R),o.scale(S,S),H(),o.restore()}function f(b,R,S,H,B=r,q=700,L=i){o.font=q+" "+H+"px "+L,o.fillStyle=B,o.fillText(b,R,S)}function d(b,R=r,S=3,H=null){let B=new Path2D(b);H&&(o.fillStyle=H,o.fill(B)),S&&(o.lineWidth=S,o.strokeStyle=R,o.stroke(B))}function u(b,R,S,H=r){d("M"+b+" "+R+"h"+S,H,2)}function p(b,R,S,H=r,B=null,q=3){o.beginPath(),o.arc(b,R,S,0,Math.PI*2),B&&(o.fillStyle=B,o.fill()),q&&(o.lineWidth=q,o.strokeStyle=H,o.stroke())}function m(b,R,S){for(let H=0;H<S;H++)d("M"+(b+H*14)+" "+R+"l12 -17",e,5)}function x(b,R,S,H,B=1){o.save(),o.globalAlpha=B;for(let q=0;q<S;q+=6)for(let L=0;L<H;L+=6)p(b+q,R+L+q%12*.5,1.8,e,e,0);o.restore()}function g(b,R,S){o.drawImage(a,b,R,S,S/3.93)}function E(b,R,S,H=!0){l(b,R,S,()=>{d("M-48 -9Q-45 -39 -34 -63Q-24 -87 -13 -63L0 -33Q18 -98 31 -64Q41 -49 47 -11Q62 4 52 23C43 45 -31 48 -49 28Q-66 9 -48 -9Z",r,4,t),d("M-41 -21L-29 -51L-18 -27M15 -26L27 -51L39 -20",r,3),H?(p(-24,8,11,r,r),p(24,8,11,r,r),d("M-28 2q-7 6 0 12M20 2q-7 6 0 12",t,2)):d("M-37 12q11 -19 22 0M13 12q11 -19 22 0",r,5),d("M-12 20q5 9 12 1q7 8 12 -1",r,4)})}function v(b,R,S,H=0){l(b,R,S,()=>{o.save(),o.beginPath(),o.ellipse(-6,131,127,25,-.06,0,Math.PI*2),o.clip(),x(-147,97,300,68,.65),o.restore();let B="M0 -145C72 -145 137 -22 133 27C127 175 -127 175 -133 27C-137 -22 -72 -145 0 -145Z";d("M62 -107L99 -176L113 -170L76 -101Z",r,4,t),p(107,-178,21,r,t,4),d(B,r,4,t),o.save(),o.clip(new Path2D(B)),o.translate(8,4),x(-151,-156,300,310,.67),o.translate(-15,-9),d(B,r,2,t),o.restore(),g(-42,-107,84),d("M-72 -66h144q12 0 12 12V38q0 13 -13 13H-71q-13 0 -13 -13V-54q0 -12 12 -12Z",r,4),d("M-68 -57h136q7 0 7 7V34q0 8 -7 8H-68q-7 0 -7 -8v-84q0 -7 7 -7Z",r,2.3),x(-70,-52,140,91,.24),E(0,1,.77,H!==2);for(let q=-1;q<2;q++)p(49*q,89-Math.abs(q)*9,15,r,t,4),d("M"+(49*q-12)+" "+(88-Math.abs(q)*9)+"q7 18 23 6",r,1.6)})}function _(b,R){f("0"+b,48,99,66,e,900,"Arial,sans-serif"),f(R,155,95,43),m(653,91,7),u(48,122,704)}function C(b){u(48,639,704),f("POSTPET   /   USER GUIDE",48,677,19,r,700,"Arial,sans-serif"),f("0"+b,720,677,21,e)}function M(){g(51,60,375),f("取扱説明書",52,238,69),f("家族とつながる通信端末",55,302,27),m(57,355,10),f("はじめに",55,438,26,e),["端末をくるっと回したり、","部屋をのぞいたり。","まずは、ペットに","会いに行きましょう。"].forEach((b,R)=>f(b,55,486+R*37,23,r,400)),v(533,395,1.23),d("M664 154l-15 -75h-90M585 375l117 -17h62M535 507l57 89h120",e,2.5),f("アンテナ",513,66,22),f("画面",713,344,20),f("操作ボタン",589,624,20),u(52,646,694),f("PP  –  01     /     USER GUIDE",53,687,20,r,700,"Arial,sans-serif"),f("保存版",670,687,22,e)}function T(b){l((b-1)%2*800,Math.floor((b-1)/2)*720,1,()=>{_(b,["端末を回す","部屋に入る","ペットにふれる","次の集まりを見る"][b-1]),[["端末に指を置いて、左右にすべらせます。","裏側までぐるっと回してみましょう。"],["端末の画面をタップすると、部屋が開きます。","右上の切り替えボタンからも移動できます。"],["部屋にいるペットをタップしてみましょう。","どんな反応が返ってくるかな？"],["端末の下にある吹き出しをタップすると、","次の集まりのカードに移動できます。"]][b-1].forEach((S,H)=>f(S,50,189+H*48,31,r,400)),l(400,414,1,()=>{b===1&&(v(0,10,.88),d("M-160 -34q-180 70 12 101l-27 -23m27 23l-36 12M160 -34q180 70 -12 101l27 -23m-27 23l36 12",e,7)),b===2&&(v(-203,8,.77),d("M-76 -8H24l-25 -18M24 -8L-1 10",e,7),d("M70 -44l126 -67 131 58V73l-135 51L70 70ZM70 70l126 -60 131 63M196 -111V10",r,4),d("M228 -77l68 26v70l-68 -29ZM260 -64V3M228 -39l68 26",r,3),x(144,51,122,22,.55),E(173,6,.82)),b===3&&(E(-50,20,1.82,!1),d("M-172 -74l-31 -26m25 48l-41 -4M67 -72l36 -32M75 -50l40 -5",e,6),d("M96 -89C54 -130 108 -156 118 -123C132 -157 182 -129 118 -75Z",e,3,e),d("M159 131L74 65Q56 45 72 34Q85 26 126 56L103 -14Q101 -42 128 -27L156 22Q171 10 187 29Q200 19 217 36Q240 29 250 58L258 103",r,4,t)),b===4&&(d("M-274 -85H262q32 0 32 32V39q0 35 -32 35H14L-17 103L-30 74H-274q-29 0 -29 -35V-53q0 -32 29 -32Z",r,4),d("M-238 -31h89v64h-89ZM-238 -31l45 36 44 -36",e,5),f("次の集まり",-93,15,43),d("M191 25l20 61 14 -20 31 -9z",e,4,e),d("M173 9l-19 -8m40 1l-1 -20m15 26l17 -12",e,4))}),f(["左右にドラッグ","端末から部屋へ","タップしてごあいさつ","吹き出しから予定へ"][b-1],50,606,26,e),C(b)})}function y(b){b?l(1100,0,1,()=>{o.scale(-1,1),g(52,52,250),f("アバター行動規定",53,200,47),f("AVATAR PROTOCOL",55,245,23,e,700,"Arial"),x(45,458,460,170,.57),A(300,463,1.94),u(48,648,457),f("保存版　 /　 見本",55,689,22),o.fillStyle=e,o.fillRect(0,0,18,720);for(let R of[125,535])o.fillStyle=r,o.fillRect(23,R,3,65)}):(g(52,54,240),f("アバター行動規定",51,218,46),f("この冊子について",53,345,30,e),["ペットがどう振る舞うかを、","家族とMuseで共有するための","冊子です。","本文は準備中です。"].forEach((R,S)=>f(R,54,400+S*47,28,r,400)),f("目次",610,107,41),["人格","伝言","行動","共有","演出"].forEach((R,S)=>{let H=178+S*101;u(610,H-20,432),f("0"+(S+1),610,H+36,31,e),f(R,688,H+36,32),f(["性格と話し方","本人の言葉と感想","手紙と訪問","伝えてよいこと","しぐさと表情"][S],785,H+36,22,r,400)}))}async function w(b,R=!1){let S=b===0?1600:b===1?1100:1672,H=b===1?720:b===2?941:1440,B;if(!R){let G=b===2?await s("model.png"):null;if(B=c(S,H,t,b===2?1:1.5),!b)for(let O=1;O<=4;O++)T(O);b===1&&y(!1),b===2&&o.drawImage(G,0,0,S,H)}let q=c(S,H,b===1?n:b===2?"#e3f5ff":t,R?.5:b===2?1:1.5);if(b===1)y(!0);else{if(b===2){for(let G=0;G<S;G+=20)d("M"+G+" 0v"+H,"#aad3e3",1);for(let G=0;G<H;G+=20)u(0,G,S,"#c8e3ec")}l(S,0,1,()=>{o.scale(-1,1),b?(g(42,47,205),f("NEBULA",40,181,83,r,900,"Arial"),f("キャラクター設定資料",43,239,32),A(580,221,2.32),f("MODEL SHEET   /   01",45,405,22),m(46,315,13)):M()}),l(0,H,1,()=>{o.scale(1,-1);for(let G=0;G<2;G++){let O=S*(.25+.5*G),ne=H/4;E(O,ne,1.3,!!G),g(O-97,ne+95,194),m(O-50,ne-138,7)}})}if(R)return q;let L=G=>G.getContext("2d").getImageData(0,0,G.width,G.height),D=L(B),P=L(q),Y=399,X=()=>((Y=Math.imul(1664525,Y)+1013904223|0)>>>0)/4294967296;for(let G=0;G<D.data.length;G+=4){let O=12*(X()+X()-1);for(let ne=G;ne<G+3;ne++){let Z=D.data[ne],j=P.data[ne];D.data[ne]=Z+O-(255-j)*.029,P.data[ne]=j+O-(255-Z)*.029}}return{front:D,back:P,aspect:S/H}}function A(b,R,S){l(b,R,S,()=>{let H="#f092b6",B="#ffe799",q="#e64c88",L="#123766";d("M20 54C72 56 56 -1 71 -10C78 -15 96 -5 88 4C73 6 87 73 25 64",L,3,H),d("M68 -6C69 -28 106 -31 107 -3C107 10 97 12 89 8C79 4 79 9 74 7Q67 6 68 -6Z",L,3,B),d("M-15 24C-65 76 -32 80 -26 65L-15 27M-17 20C-24 43 -35 56 -17 74Q-21 90 -11 89Q-4 89 -3 80H6Q4 91 15 90Q22 89 21 73C37 57 19 28 19 24Z",L,4,H),d("M15 43C17 65 22 78 34 73Q50 62 21 29",L,4,H);let D="M-47 -5Q-46 -35 -29 -68Q-18 -88 -9 -55Q-5 -40 0 -38Q8 -79 19 -78Q34 -78 47 -9C76 17 47 42 0 42C-52 42 -72 15 -47 -5Z";d(D,L,0,H),o.save(),o.clip(new Path2D(D)),d("M-45 -31Q-21 -72 -5 -41L7 -42Q17 -74 47 -26V-92H-45Z",q,0,q),o.restore(),d(D,L,4),d("M-38 -10Q-22 -76 -14 -13ZM10 -13Q21 -78 36 -6Z",B,0,B);for(let P of[-22,24])p(P,10,14,L,L),l(P,10,1,()=>d("M-3 -10Q-14 0 -3 10Q-7 0 -3 -10Z",B,1,B));d("M-10 22q0 8 9 3q8 7 12 -1",L,4)})}return{ready:h,printing:w}}async function $h(r,e,t,n){let{ready:i,printing:s}=lo(),o=z=>r.getElementById(z),a=o("stage"),h=a.getContext("2d"),c=o("fold"),l=[...r.querySelectorAll("nav button")],f=l.map(z=>z.textContent),d=document.createElement("canvas"),u=d.getContext("2d"),p=document.createElement("canvas"),m=p.getContext("2d"),{PI:x,sin:g,cos:E,exp:v,abs:_,min:C,max:M,hypot:T}=Math,y=(z,Ee=0,F=1)=>M(Ee,C(F,z)),w=z=>(z=y(z),z*z*(3-2*z)),A,b,R,S,H,B,q=1,L=0,D=0,P=0,Y=0,X=0,G=0,O=0,ne=0,Z=0,j=[0,0],K=matchMedia("(prefers-reduced-motion:reduce)");function ae(z=!1){let Ee=a.getBoundingClientRect();B=C(2.8,M(devicePixelRatio,1.5),Math.sqrt((z?36e4:27e5)/(Ee.width*Ee.height))),S=a.width=d.width=Math.round(Ee.width*B),H=a.height=d.height=Math.round(Ee.height*B),p.width=Math.ceil(S/3),p.height=Math.ceil(H/3),R=u.createImageData(S,H),b=new Float32Array(S*H),ce()}function ve(z,Ee,F){let ee=z[0],_e=z[1],Ie=Ee[0]-ee,De=Ee[1]-_e,Ze=F[0]-ee,N=F[1]-_e,V=Ie*N-De*Ze;if(_(V)<1e-4)return;let W=M(0,Math.ceil(C(ee,Ee[0],F[0]))),oe=C(S-1,Math.floor(M(ee,Ee[0],F[0]))),te=M(0,Math.ceil(C(_e,Ee[1],F[1]))),fe=C(H-1,Math.floor(M(_e,Ee[1],F[1])));if(oe<W||fe<te)return;let J=V>0?A.front:A.back,ie=J.data,le=R.data,ge=N/V,Ce=-De/V,Re=J.width,Ue=J.height,He=Ee[2]-z[2],I=F[2]-z[2],Q=Ee[3]-z[3],re=F[3]-z[3],Te=Ee[4]-z[4],Ae=F[4]-z[4],Fe=Ee[5]-z[5],Me=F[5]-z[5];for(let k=te;k<=fe;k++){let $=((W-ee)*N-(k-_e)*Ze)/V,he=((k-_e)*Ie-(W-ee)*De)/V;for(let ue=W,pe=k*S+ue;ue<=oe;ue++,pe++,$+=ge,he+=Ce){if($<-1e-4||he<-1e-4||$+he>1.0001)continue;let xe=z[2]+He*$+I*he;if(b[pe]>xe)continue;b[pe]=xe;let Le=(z[3]+Q*$+re*he)*(Re-1.001),Be=(z[4]+Te*$+Ae*he)*(Ue-1.001),We=Le|0,je=Be|0,Qe=Le-We,Ge=Be-je,dt=4*(je*Re+We),nt=pe*4,ct=z[5]+Fe*$+Me*he;for(let Mt=0;Mt<3;Mt++){let mt=dt+Mt,yt=mt+Re*4;le[nt+Mt]=((ie[mt]*(1-Qe)+ie[mt+4]*Qe)*(1-Ge)+(ie[yt]*(1-Qe)+ie[yt+4]*Qe)*Ge)*ct}le[nt+3]=255}}}function ce(){if(!A||!S)return;let z=P===1,Ee=A.aspect,F=w(z?Y:Y/.53),ee=z?1:w((Y-.5)/.5),_e=(1-F)*x,Ie=(1-ee)*x,De=g(x*Y),Ze=(-.047*(1-F)+.018*g(x*ee))*(z?-.78:1),N=-Ee*.5*(1-F),V=-.5*(1-ee),W=C(S*.79/Ee,H*.8/(z?2:1),B*560),oe=C(S*.9/(2*Ee),H*.9/2,B*595);Z=q/((1-F)/W+F/oe),j=[M(0,Z*Ee*(1+F)*.5-S*.42),M(0,Z*(1+ee)*.5-H*.42)],L=y(L,-j[0],j[0]),D=y(D,-j[1],j[1]);let te=S/2+L,fe=H/2+D,J=72,ie=z?34:64,le=[],ge=g(Ze),Ce=E(Ze),Re=(I,Q)=>I*(J+1)+Q;function Ue(I,Q,re,Te){if(I<=0)return[I,0,0];let Ae=Te*Q,Fe=C(Q,I/Te),Me=M(0,I-Ae),k=.035*g(Q)*g(x*Me/re);return[Te*g(Fe)+Me*E(Fe)-k*g(Fe),Te*(1-E(Fe))+Me*g(Fe)+k*E(Fe),Fe]}let He=[];for(let I=0;I<=J;I++){let Q=2*I/J-1,re=Ee*Q*(.26+.74*_(Q)),Te=_e+.095*g(_e)*(1-_(Q));He.push([re,...Ue(re,Te,Ee,z?.008:.009)])}for(let I=0;I<=ie;I++){let Q=2*I/ie-1,re=z?Q:Q*(.3+.7*_(Q)),[Te,Ae]=Ue(re,Ie,1,.003);for(let Fe=0;Fe<=J;Fe++){let[Me,k,$,he]=He[Fe],ue=(Me/Ee+1)/2,pe=(re+1)/2,xe=k-g(he)*Ae,Le=Te,Be=$+E(he)*Ae,We=v(-_(Me)*24),je=z?0:v(-_(re)*23),Qe=.014*(.32*g(6*xe+Le)+.38*g(5*Le-xe)+.25*g(4*Le+xe*4))*(.3+.7*Y);Be+=Qe+.011*(1-We)*F+.009*(1-je)*ee+.012*(xe*xe+Le*Le)*Y+.007*g(3*xe-2*Le)+.006*xe;let Ge=.09*De,dt=xe-N-.085*Be,nt=Le-V-.058*Be,ct=te+Z*(dt*Ce-nt*ge),Mt=fe+Z*(dt*ge+nt*Ce),mt=1-(z?.135:.065)*We*F-.07*je*ee+.019*g(Le*14+xe*3)*Y;z&&(mt-=.06*v(-_(Me)*7)*F),le.push([ct,Mt,Be,ue,pe,mt,ct+Z*(Ge+Be*.24),Mt+Z*(Ge+Be*.34)])}}for(let I=0;I<=ie;I++)for(let Q=0;Q<=J;Q++){let re=le[Re(I,Q)],Te=le[Re(I,M(0,Q-1))],Ae=le[Re(I,C(J,Q+1))],Fe=le[Re(M(I-1,0),Q)],Me=le[Re(C(I+1,ie),Q)],k=Ae[0]-Te[0],$=Ae[1]-Te[1],he=(Ae[2]-Te[2])*Z,ue=Me[0]-Fe[0],pe=Me[1]-Fe[1],xe=(Me[2]-Fe[2])*Z,Le=$*xe-he*pe,Be=he*ue-k*xe,We=k*pe-$*ue,je=T(Le,Be,We)||1,Qe=(-Le*.42-Be*.55+We*.72)*(We<0?-1:1)/je;re[5]*=y(.53+.64*Qe,.58,1.08)}b.fill(-20),R.data.fill(0),m.clearRect(0,0,p.width,p.height),m.fillStyle="#342c36";for(let I=0;I<ie;I++)for(let Q=0;Q<J;Q++){let re=Re(I,Q),Te=le[re],Ae=le[re+1],Fe=le[re+J+1],Me=le[re+J+2];ve(Te,Ae,Fe),ve(Fe,Ae,Me)}for(let I=0;I<4;I++){let Q=I%2*J/2,re=(I>>1)*ie/2;m.beginPath();let Te=(Ae,Fe)=>{let Me=le[Re(Fe,Ae)];m.lineTo(Me[6]/3,Me[7]/3)};for(let Ae=0;Ae<=J/2;Ae++)Te(Q+Ae,re);for(let Ae=1;Ae<=ie/2;Ae++)Te(Q+J/2,re+Ae);for(let Ae=J/2-1;Ae>=0;Ae--)Te(Q+Ae,re+ie/2);for(let Ae=ie/2-1;Ae>0;Ae--)Te(Q,re+Ae);m.closePath(),m.fill()}h.clearRect(0,0,S,H);for(let[I,Q,re,Te]of[[.018,.037,.051,.22],[.005,.011,.012,.21]])h.save(),h.globalAlpha=Te,h.filter="blur("+M(1,Z*(re+De*.05))+"px)",h.drawImage(p,Z*I,Z*Q,S,H),h.restore();u.putImageData(R,0,0),h.drawImage(d,0,M(1,Z*(z?.008:.006)*(1-.75*Y))),h.globalCompositeOperation="source-atop",h.fillStyle="rgba(52,36,30,0.43)",h.fillRect(0,0,S,H),h.globalCompositeOperation="source-over",h.drawImage(d,0,0)}function ye(){r.getElementById("chapters").hidden=P!==1||!X;let z=X?"たたむ":"ひらく";P===1&&X&&(z="閉じる"),c.querySelector("span").textContent=z,a.setAttribute("aria-label",f[P]+"を"+z),c.disabled=!A,o("notice").textContent=A?P===2?"三面図の見本です。寸法・色番号は仮の値です。":q>1?"ドラッグして移動":X?"タップして拡大できます":P===1?"アバターの行動規定　・　本文は準備中です":"タップしてひらく":"印刷物を準備しています",o("small").disabled=q<=1,o("large").disabled=q>=4.5,a.style.cursor=q>1?"grab":X?"zoom-in":"pointer"}function Se(z){G||(G=z),Y+=Math.sign(X-Y)*C(_(X-Y),C(150,z-G)/(P===1?1150:2e3)),G=z,Y!==X?(ce(),O=requestAnimationFrame(Se)):(O=0,G=0,ae(),ye())}function se(){if(A){if(X=1-X,q=1,L=D=0,ye(),K.matches){cancelAnimationFrame(O),O=G=0,Y=X,ae();return}O||(ae(!0),O=requestAnimationFrame(Se))}}async function de(z){be.clear(),Ne=!0;let Ee=++ne;P=z,A=null,l.forEach((ee,_e)=>ee.setAttribute("aria-pressed",_e===z)),cancelAnimationFrame(O),O=G=0,Y=X=L=D=0,q=1,ae(),ye();let F=await s(z);t.aborted||Ee!==ne||(A=F,ce(),ye())}function me(z,Ee=0,F=0){let ee=y(q*z,1,4.5);L=Ee-(Ee-L)*ee/q,D=F-(F-D)*ee/q,q=ee,ee===1&&(L=D=0),ye(),ce()}let be=new Map,Ne=!1,Oe=()=>{let[z,Ee]=[...be.values()];return T(z.x-Ee.x,z.y-Ee.y)};a.onpointerdown=z=>{a.setPointerCapture(z.pointerId),be.size||(Ne=!1),be.set(z.pointerId,{x:z.clientX,y:z.clientY}),be.size>1&&(Ne=!0)},a.onpointermove=z=>{let Ee=be.get(z.pointerId);if(!Ee)return;let F=z.clientX-Ee.x,ee=z.clientY-Ee.y;if(!Ne&&T(F,ee)<5)return;Ne=!0;let _e=be.size===2?Oe():0;if(Ee.x=z.clientX,Ee.y=z.clientY,_e){me(Oe()/_e);return}q>1&&(L+=F*B,D+=ee*B,ce())},a.onpointercancel=z=>{Ne=!0,be.delete(z.pointerId)},a.onpointerup=z=>{be.has(z.pointerId)&&(be.delete(z.pointerId),!(Ne||be.size)&&(!X||O?se():q>1?me(1/q):me(2.35,z.offsetX*B-S/2,z.offsetY*B-H/2)))},a.onwheel=z=>{z.preventDefault(),me(Math.exp(-z.deltaY*.002),z.offsetX*B-S/2,z.offsetY*B-H/2)},a.onkeydown=z=>{["Enter"," "].includes(z.key)&&(z.preventDefault(),se())},c.onclick=se,o("large").onclick=()=>me(1.55),o("small").onclick=()=>me(1/1.55),l.forEach((z,Ee)=>z.onclick=()=>{Ee!==P&&de(Ee).catch(n)}),window.addEventListener("resize",()=>{L=D=0,ae()},{signal:t}),t.addEventListener("abort",()=>{ne++,cancelAnimationFrame(O),A=R=b=null}),ae(),await i(),!t.aborted&&(await de(e),!t.aborted&&P===e&&!X&&requestAnimationFrame(()=>{!t.aborted&&P===e&&!X&&se()}))}var ja=[];async function Jh(r){let{ready:e,printing:t}=lo();await e();let n=[...r.querySelectorAll("canvas")];for(let i=0;i<n.length;i++){let s=n[i];if(!r.open||!s.isConnected)return;if(i===3){let o=new Image;o.src=new URL("../reference-r01/device.svg",import.meta.url),await o.decode();let a=s.getContext("2d");a.translate(240,240),a.rotate(.045),a.fillStyle="#d7eaf5",a.fillRect(-197,-170,394,340),a.strokeStyle="#1d436d",a.lineWidth=3,a.strokeRect(-185,-158,370,316),a.fillStyle="#1d436d",a.font="bold 32px sans-serif",a.fillText("PostPet   技術仕様書",-156,-102),a.drawImage(o,-153,-90,306,230);continue}if(!ja[i]){let o=await t(i,!0),a=o,h=document.createElement("canvas");h.width=480,h.height=480;let c=h.getContext("2d");c.imageSmoothingQuality="high",c.translate(240,240),c.rotate([-.08,.06,-.045][i]),c.scale(-1,1);let l=[409,273,411][i],f=[369,358,231][i];for(let d=3;d>=0;d--)c.fillStyle=d%2?"#b4a69e":"#f3eee1",c.fillRect(-l/2-d,-f/2+4*d,l,f);c.drawImage(o,a.width/2,0,a.width/2,i===1?a.height:a.height/2,-l/2,-f/2,l,f),ja[i]=h}s.getContext("2d").drawImage(ja[i],0,0)}}var Cr={id:"PP-TR-001",revision:"01",date:"2026.12.30",chapters:[["01","設計と運用","分担","ChatGPT が設計し、3Dモデルを作る。","Nebula が移植し、実機で確かめる。","結果を受けて ChatGPT が検収する。"],["02","ペットの役目","設計","本人の言葉とペットの感想を分ける。","管理者とペットの権限も分ける。","部屋のしぐさで既読を決めない。"],["03","手紙と作品","試作","一つの出来事を、一通にまとめる。","写真が遅れても手紙を先に届ける。","届いた写真は同じ一通に添える。"],["04","居場所と訪問","設計","一人一室。ペットの居場所は一つ。","留守中の部屋には置き手紙を残す。","訪問先は許可された人にだけ示す。"],["05","行動前の確認","設計","共有の許可、本人の設定、行動規定。","順番に確かめ、一つでも禁止なら止める。","確認できない間も自動では動かない。"],["06","改訂と検査","運用","変更した項目と戻し方を版ごとに残す。","適用と動作確認は別々に記録する。","未確認の項目は次の検査に引き継ぐ。"]]};function jh(r,e){let t=v=>r.getElementById(v),n=t("tray"),i=t("strip"),s=t("mode"),o=t("fold"),a=()=>{let v=document.createElement("section");return i.append(v),v},h=a();h.innerHTML='<div class="head">PostPet <small>TECHNICAL<br>REFERENCE</small></div><h1>技術仕様書</h1><img src="../reference-r01/device.svg" alt="架空の通信端末の分解イメージ"><div class="imprint"></div>',h.lastChild.textContent=Cr.id+"　 REV."+Cr.revision+"　 /　"+Cr.date;for(let v=0;v<3;v++){let _=a();for(let[M,T,y,...w]of Cr.chapters.slice(v*2,v*2+2)){let A=document.createElement("article");for(let[b,R]of[["small",y],["h2",M+"　"+T],...w.map(S=>["p",S])]){let S=document.createElement(b);S.textContent=R,A.append(S)}_.append(A)}let C=document.createElement("div");C.className="diagram";for(let M of[["設計","移植","検収"],["自室","訪問","帰宅"],["許可","設定","規定"]][v]){let T=document.createElement("span");T.textContent=M,C.append(T)}_.children[0].after(C)}let c=0,l=0,f=!1,d=0,u=0,p=[...i.children],m=matchMedia("(prefers-reduced-motion:reduce)");function x(){let v=n.clientWidth,_=n.clientHeight,C=c*c*(3-2*c),M=(1-C)*Math.PI*.499+C*.06,T=Math.cos(M),y=Math.sin(M),w=Math.min((v-30)/(420*(1+3*T)),(_-28)/510,1.22);i.style.transform="translate(-50%,-50%) scale("+w+")",i.style.width=(1+3*T)*420+"px",p.forEach((A,b)=>{let R=b?b%2?-M:M:0,S=b?(1+(b-1)*T)*420:0,H=b&&!(b%2)?420*y:0;A.style.transform="translate3d("+S+"px,0,"+(H-b*.05)+"px) rotateY("+R+"rad)",A.style.filter="brightness("+(1+(b%2?-.31:.08)*Math.sin(Math.abs(R)))+")",A.style.visibility=b&&c===0?"hidden":"visible"}),o.textContent=l?"たたむ":"ひらく",s.textContent=f?"全体":"拡大",t("hint").textContent=f?"上下にスクロールして読めます":l?"タップして拡大　・　全6章":"PP-TR-001　／　技術仕様書"}function g(v){u||(u=v),c+=Math.sign(l-c)*Math.min(Math.abs(l-c),(v-u)/1450),u=v,x(),l!==c?d=requestAnimationFrame(g):d=u=0}function E(v){f=!1,n.classList.remove("read"),l=v,m.matches?(c=v,x()):d||(d=requestAnimationFrame(g))}o.onclick=()=>E(1-l),s.onclick=()=>{cancelAnimationFrame(d),d=u=0,l=c=1,f=!f,n.classList.toggle("read",f),n.scrollTop=0,x()},i.onclick=()=>{l?f||s.click():E(1)},window.addEventListener("resize",x,{signal:e}),e.addEventListener("abort",()=>cancelAnimationFrame(d)),x(),requestAnimationFrame(()=>{e.aborted||E(1)})}var Qh=`<header><a href="settings.html" aria-label="設定に戻る"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><img src="../muse-v16/postpet-b.webp" alt="PostPet"><span>付属品</span><div class="tools">
<button id="small" aria-label="縮小" disabled><svg viewBox="0 0 24 24"><path d="M6 12H18"/></svg></button>
<button id="large" aria-label="拡大"><svg viewBox="0 0 24 24"><path d="M6 12H18M12 6v12"/></svg></button></div></header>
<main><canvas id="stage" role="button" tabindex="0" aria-label="取扱説明書をひらく"></canvas></main>
<footer>
<div id="notice" aria-live="polite">印刷物を準備しています</div>
<button id="fold" disabled><svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/></svg><span>ひらく</span></button>
<nav aria-label="付属品"><button aria-pressed="true">取扱説明書</button><button aria-pressed="false">行動規定</button><button aria-pressed="false">設定資料</button></nav>
</footer>
`;var Kh=`<header><a href="../paper/settings.html">‹　設定</a><strong>技術仕様書</strong><button id="mode">拡大</button></header>
<main id="tray"><div id="strip"></div></main>
<footer><span id="hint" aria-live="polite"></span><button id="fold">ひらく</button><a class="sample" href="states.html">設定と下書きの動作見本　›</a></footer>
`;var ed=`:root{color:#172d4b;background:#f1f3f6;--raised:inset 1px 1px 1px #fff,inset -1px -1px 1.5px #bcc5d24d,0 2px 3px #8492ab24,4px 7px 13px #6c7c9929,-5px -6px 12px #fff;--inlet:inset 2px 3px 6px #52607c30,inset -2px -2px 5px #fff}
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
`;var td=`*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#183555;font:15px "LINE Seed JP",sans-serif;display:grid;grid-template-rows:auto 1fr auto;height:100dvh}header,footer{padding:18px 5vw;display:flex;justify-content:space-between;align-items:center}a,button{color:inherit;text-decoration:none;font:inherit;font-weight:700}button,header a{border:1px solid #fff;background:#f8f9fb;border-radius:30px;min-width:78px;padding:11px 16px;box-shadow:-4px -4px 9px white,3px 4px 8px #20375026;cursor:pointer}main{min-height:0;position:relative;overflow:clip;background:radial-gradient(ellipse,#fff,transparent 75%)}#strip{position:absolute;top:50%;left:50%;height:510px;transform-style:preserve-3d;cursor:zoom-in}section{position:absolute;transform-origin:left center;width:420px;height:510px;padding:38px 27px 27px;background-color:#dfedf4;color:#14385e;background-image:linear-gradient(90deg,#04234120,transparent 3%,transparent 97%,#fff7),linear-gradient(#7aacc124 1px,transparent 1px),linear-gradient(90deg,#7aacc124 1px,transparent 1px);background-size:100% 100%,14px 14px,14px 14px;box-shadow:0 3px 2px #36577944,3px 13px 23px -9px #213e5d54;display:flex;flex-direction:column;justify-content:space-between}section:before{content:"";position:absolute;inset:13px;border:1.3px solid #27486a;outline:1px solid #6587a3;outline-offset:3px;pointer-events:none}.head,.imprint,small{font:bold 14px monospace;letter-spacing:.04em}.head{font:bold 39px Arial;letter-spacing:-2px;line-height:.9}.head small,article small{float:right;letter-spacing:.07em;border:1px solid;padding:4px 9px}h1{font-size:36px;letter-spacing:.08em;margin:4px 0 0}section img{width:100%;height:283px}.imprint{padding-top:10px;border-top:1px solid}h2{font-size:23px;margin:0 0 14px;padding-bottom:9px;border-bottom:2px solid}p{font-size:16px;line-height:1.7;margin:0}.diagram{display:flex;align-items:center;justify-content:space-between;margin:12px 0}.diagram span{font-size:15px;border:1px solid;padding:7px 19px;position:relative}.diagram span+span:before{content:"⟶";position:absolute;left:-51px;top:0;font-size:24px}footer{flex-direction:column;gap:14px;padding-bottom:max(16px,env(safe-area-inset-bottom))}#hint,.sample{color:#536a81;font-size:13px}#fold{min-width:168px;background:#e1f2fe;color:#135882}main.read{overflow-y:auto}.read #strip{position:static;transform:none!important;display:grid;gap:20px;height:auto;width:min(100% - 32px,510px)!important;margin:15px auto 24px;cursor:auto}.read section{width:100%;height:auto;position:relative;transform:none!important;filter:none!important;gap:14px}.read section img{height:auto}.read .head{font-size:28px}.read .diagram span{padding:8px 12px}.read .diagram span+span:before{display:none}.read .diagram:before{content:"";position:absolute;left:40px;right:40px;height:1px;background:currentColor}.read .diagram span{background:#e1eff7}.read h2{font-size:19px}.read article small{font-size:12px}@media(max-height:490px){header,footer{padding:6px 16px;flex-direction:row}#hint{display:none}}
`;var nd=`.extras-title{margin:22px 2px 10px;font-size:15px;letter-spacing:.055em;color:var(--print)}
.extras{display:flex;align-items:stretch;justify-content:space-between;gap:7px;background:var(--matte);box-shadow:var(--card);border-radius:22px;padding:12px 9px 17px}
.sample{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;color:var(--print);font-size:13px;text-decoration:none}
.sample span{display:block;width:100%}
.sample canvas{width:100%;height:auto;display:block;filter:drop-shadow(1px 3px 3px #21284036);transition:transform .24s}
.sample:hover canvas,.sample:focus-visible canvas{transform:translateY(-4px)}
.sample b{margin-top:5px}
@media(max-width:360px){.sample{font-size:12px}.extras{padding:8px 5px 13px}}
.extras{display:grid;grid-template-columns:1fr 1fr;gap:15px 12px}.sample span{max-width:145px}.sample b{margin:0}.sample canvas{aspect-ratio:1}`;var id=`dialog{position:fixed;inset:0;width:100%;max-width:none;height:100dvh;max-height:none;padding:0;margin:0;border:none;color:inherit;overflow:hidden;overscroll-behavior:contain}
dialog::backdrop{background:#f1f3f6}
.page{font-family:var(--seed);overscroll-behavior:contain}
#chapters{position:absolute;right:14px;bottom:calc(96px + env(safe-area-inset-bottom));min-height:44px;width:60px;font-size:13px}
#chapters[hidden]{display:none}
@media(max-height:680px){#chapters{bottom:calc(76px + env(safe-area-inset-bottom))}}
@media(orientation:landscape) and (max-height:520px){#chapters{position:static}}
@media(max-width:360px){.read section{padding:25px}.read .diagram span{padding:6px;font-size:13px}.read .head{font-size:23px}}
`;var rd=["取扱説明書","行動規定","設定資料","技術仕様書"],sd='<h3 class="extras-title">付属品　旧版の復元</h3><p style="margin:0 2px 12px;font-size:12px;color:var(--quiet)">分析用の旧資料です。色・寸法は仮です。</p><div class="extras">'+rd.map((r,e)=>'<button type="button" class="sample" data-insert="'+e+'" aria-haspopup="dialog"><span><canvas width="480" height="480" aria-hidden="true"></canvas></span><b>'+r+"</b></button>").join("")+"</div>",od=nd+".sample{gap:0;font-weight:400}@media(prefers-reduced-motion:reduce){.sample canvas{transition:none;transform:none}}";function ad(r){Jh(r).catch(()=>{for(let e of r.querySelectorAll(".sample canvas"))e.hidden=!0})}function cd(r,e){let t=Number(r.dataset.insert),n=t===3,i=document.createElement("div"),s=i.attachShadow({mode:"open"});document.body.append(i);let o=(n?td:ed).replaceAll(":root",":host").replaceAll("body{",".page{").replaceAll("../muse-v16/frost-grain.svg","frost-grain.svg");s.innerHTML="<style>"+o+id+'</style><dialog aria-label="'+rd[t]+'"><div class="page">'+(n?Kh:Qh.replace("../muse-v16/postpet-b.webp","shop/postchi-c.webp").replace('alt="PostPet"','alt="Postchi"'))+"</div></dialog>";let a=s.querySelector("dialog"),h=s.querySelector("header a"),c=new AbortController,{signal:l}=c,f=r.closest("dialog").scrollTop;function d(p=!1){l.aborted||(c.abort(),a.close(),i.remove(),r.isConnected&&(r.closest("dialog").scrollTop=f,r.focus({preventScroll:!0}),p&&e()))}h.href="#",h.setAttribute("aria-label","設定に戻る"),h.onclick=p=>{p.preventDefault(),d()},a.oncancel=p=>{p.preventDefault(),d()},n?s.querySelector(".sample").remove():(s.querySelector("#notice").insertAdjacentHTML("afterend",'<button id="chapters" hidden>目次</button>'),s.querySelector("#chapters").onclick=()=>d(!0)),a.showModal();function u(){l.aborted||(s.getElementById("notice").textContent="紙面を読み込めませんでした。設定に戻ってもう一度お試しください。")}n?jh(s,l):$h(s,t,l,u).catch(u)}var ld={schemaVersion:1,scope:"local-preview",precedence:["museConsent","memberSettings","avatarRules"],groups:[{id:"sharing",name:"近況と共有",rows:[{key:"calendar",label:"カレンダー",help:"予定から手紙の話題を見つけます。",default:!1},{key:"photos",label:"写真",help:"写真から話題を見つけます。手紙にはイラストを添えます。",default:!1},{key:"conversation",label:"Museとの会話",help:"会話の中から家族に伝えたい話題を探します。",default:!1}]},{id:"delivery",name:"手紙の届け方",choice:{key:"deliveryMode",default:"review",options:[{value:"manual",label:"自分で届ける",help:"自分で書き始めた手紙だけを届けます。"},{value:"review",label:"届ける前に確認",help:"Nebulaが下書きを用意し、あなたの確認を待ちます。"},{value:"auto",label:"Nebulaにおまかせ",help:"許可した範囲で、確認を待たずに手紙を届けます。"}]},rows:[{key:"autoReply",label:"自動で返事を書く",help:"届いた手紙にNebulaが自分の言葉で返事を書きます。",default:!1},{key:"autoAlbum",label:"アルバムに自動で残す",help:"手紙を部屋の本棚にあるアルバムに加えます。",default:!1}]},{id:"family",name:"家族と訪問",rows:[{key:"visits",label:"家族の訪問を受け入れる",help:"家族のアバターがあなたの部屋に遊びに来られます。",default:!1}]},{id:"alerts",name:"通知",rows:[{key:"letterAlert",label:"お手紙が届いたとき",default:!0},{key:"eventAlert",label:"イベントの締切前",default:!1},{key:"dayAlert",label:"集まりの当日",default:!0},{key:"quiet",label:"おやすみ時間",help:"この時間帯は通知音を鳴らしません。",default:!1}],times:[{key:"from",label:"開始",default:"22:00"},{key:"to",label:"終了",default:"07:00"}]}],manual:{version:null,history:[],chapters:[{id:"personality",title:"人格",topic:"性格と話し方",body:null},{id:"messages",title:"伝言",topic:"本人の言葉とペットの感想",body:null},{id:"behavior",title:"行動",topic:"手紙を届けるとき、訪問するとき",body:null},{id:"sharing",title:"共有",topic:"家族に伝えてよいこと",body:null},{id:"motion",title:"演出",topic:"部屋でのしぐさと表情",body:null}]}};var Am={settings:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",back:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",exit:"M6 6l12 12M18 6 6 18",sharing:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2",delivery:"M2 5h20v14H2zM2 6l10 8 10-8",family:"M2 20v-1a6 5 0 0 1 12 0v1M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M15 5a3.5 3.5 0 0 1 0 7M17 14a5 5 0 0 1 5 5v1",alerts:"M4 17c3-3 2-6 2-8a6 6 0 1 1 12 0c0 2-1 5 2 8zM10 20q2 2 4 0M12 2v1",check:"M4 12l5 5L20 6",tick:"M3 11L10 18L21 5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},Hm=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+Am[r]+'"/></svg>',bi=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=Xn[e];return t?'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Hm(r)},ho=r=>String(r).padStart(2,"0"),uo=r=>String(r??"").replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),{groups:Jn,manual:sn}=ld,Cm=[["Nebula","自分","nebula.png"],["モコ","家族","moco.webp"],["ソラ","家族","fox.png"],["ルナ","招待中",""]],hd="postpet.preview.panel.v1",dd=Jn.find(r=>r.id==="delivery").choice.options,Rm=Jn.flatMap(r=>[...r.rows,...r.times||[],...r.choice?[r.choice]:[]]),fd=r=>typeof r=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r);function ud(r={}){return Object.fromEntries(Rm.map(e=>{let t=r?.[e.key],n=e.options?e.options.some(i=>i.value===t):typeof e.default=="boolean"?typeof t=="boolean":fd(t);return[e.key,n?t:e.default]}))}function pd(){fc();let r=document.createElement("button");r.className="pp-settings",r.setAttribute("aria-label","設定"),r.setAttribute("aria-haspopup","dialog"),r.innerHTML=bi("settings"),document.querySelector("main header").append(r);let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+qs+od+'</style><dialog aria-labelledby="panelTitle"></dialog>';let n=t.querySelector("dialog"),i=ud(),s=!1,o="",a=0;function h(){if(!s)try{i=ud(JSON.parse(localStorage.getItem(hd)))}catch{s=!0}}function c(){try{localStorage.setItem(hd,JSON.stringify(i))}catch{s=!0}}let l=(w,A)=>'<button class="cap" data-nav="'+w+'" aria-label="'+A+'">'+bi(w)+"</button>",f=()=>'<div class="idplate"><div class="screen"><img alt="" src="muse/mini.svg"></div><div><small>わたしの相棒</small><b>Nebula</b></div><span class="led" aria-hidden="true"></span></div>',d=w=>({sharing:Jn[0].rows.filter(A=>i[A.key]).map(A=>A.label).join("・")||"すべてオフ",delivery:dd.find(A=>A.value===i.deliveryMode).label,family:i.visits?"訪問を受け入れる":"訪問はオフ",alerts:i.quiet?"おやすみ時間を設定中":Jn[3].rows.some(A=>i[A.key])?"オン":"オフ"})[w];function u(){return f()+'<div class="slab menu">'+Jn.map(w=>'<button data-nav="'+w.id+'">'+bi(w.id)+"<b>"+w.name+"</b><small>"+d(w.id)+"</small>"+bi("next")+"</button>").join("")+"</div>"+sd}function p(w){return'<div class="slab">'+w.map(A=>'<button class="toggle" type="button" role="switch" aria-checked="'+i[A.key]+'" aria-labelledby="lab-'+A.key+'" '+(A.help?'aria-describedby="help-'+A.key+'"':"")+' data-switch="'+A.key+'"><span><b id="lab-'+A.key+'">'+A.label+"</b>"+(A.help?'<small id="help-'+A.key+'">'+A.help+"</small>":"")+'</span><i aria-hidden="true"></i></button>').join("")+"</div>"}function m(w){return w.id==="sharing"?"<h3>近況を見つける場所</h3>"+p(w.rows)+'<details class="info"><summary>どこまで家族に伝わる？</summary><p>オンにした場所で、各Museに共有を許した範囲の話題だけが候補になります。ここでオフにすると、その場所から新しい話題を拾いません。</p><p>写真そのものは届けません。イラストにしても共有できる範囲は変わりません。</p><p>Museの共有ルール、わたしの設定、アバターの行動ルールの順に確認します。</p></details>'+E("delivery","手紙の届け方"):w.id==="delivery"?'<h3>近況を手紙にするとき</h3><fieldset class="slab" aria-label="配達方法">'+dd.map(A=>'<label class="option"><input type="radio" name="mode" value="'+A.value+'" '+(i.deliveryMode===A.value?"checked":"")+"><span><b>"+A.label+"</b><small>"+A.help+"</small></span></label>").join("")+'</fieldset><p class="message" role="status">'+g()+"</p>"+p(w.rows):w.id==="family"?"<h3>わたしの部屋</h3>"+p(w.rows)+'<h3>家族のメンバー</h3><div class="slab">'+Cm.map(([A,b,R])=>'<div class="person">'+(R?'<img src="muse/'+R+'" alt="">':"<i>"+bi("delivery")+"</i>")+"<b>"+A+"</b><small>"+b+"</small></div>").join("")+"</div>":"<h3>お知らせを受け取るとき</h3>"+p(w.rows.slice(0,-1))+"<h3>サウンド</h3>"+p(w.rows.slice(-1))+'<div id="times" '+(i.quiet?"":"hidden")+">"+w.times.map(A=>"<label>"+A.label+'<input aria-label="'+A.label+'" type="time" value="'+i[A.key]+'" required data-time="'+A.key+'"></label>').join("")+'<small role="status">'+x()+'</small></div><div class="slab sound-controls"><button class="toggle" type="button" role="switch" aria-checked="'+Ve.enabled+'" data-effects><b>操作音</b><i aria-hidden="true"></i></button><label>音量<input type="range" min="0" max="100" value="'+Ve.volume+'" aria-label="操作音の音量" data-volume><output>'+Ve.volume+"%</output></label></div>"}function x(){return i.from===i.to?"開始と終了は別の時刻にしてください。":i.from>i.to?"翌朝まで通知音を止めます。":"設定した時間内は通知音を止めます。"}function g(){return i.deliveryMode!=="manual"&&!Jn[0].rows.some(w=>i[w.key])?"「近況と共有」がすべてオフのため、近況から手紙は作られません。":i.deliveryMode==="auto"?"自動配達は共有を許可した話題に限ります。":""}let E=(w,A)=>'<button class="jump" data-nav="'+w+'">'+A+bi("next")+"</button>",v=w=>sn.chapters.findIndex(A=>A.id===w.slice(3));function _(w){let A=v(w),b=sn.chapters[A],R='<div class="imprint"><b>Postchi</b><small>'+(sn.version?"Ver. "+uo(sn.version):"見本")+"</small></div>";return b?'<div class="sheet leaf">'+R+"<h3>第 "+ho(A+1)+" 章</h3><h2>"+b.title+"</h2><p>"+b.topic+'</p><div class="lines">'+(b.body?uo(b.body):"<small>本文は準備中です。</small>")+'</div><div class="folio">'+ho(A+1)+" / "+ho(sn.chapters.length)+'</div></div><div class="pages">'+(A?E("ch-"+sn.chapters[A-1].id,"前の章"):"")+E("manual","目次")+(A<sn.chapters.length-1?E("ch-"+sn.chapters[A+1].id,"次の章"):"")+"</div>":'<div class="sheet">'+R+"<h2>アバターの行動ルール</h2>"+sn.chapters.map((S,H)=>'<button class="index" data-nav="ch-'+S.id+'"><em>'+ho(H+1)+"</em><span><b>"+S.title+"</b><small>"+S.topic+"</small></span>"+bi("next")+"</button>").join("")+(sn.history.length?"<details><summary>変更履歴</summary>"+sn.history.map(S=>"<p>"+uo(S.date)+"　"+uo(S.summary)+"</p>").join("")+"</details>":"")+'</div><p class="message">家族とMuseが同じルールを参照します。'+(sn.chapters.every(S=>!S.body)?"<br>この見本には、まだ本文が入っていません。":"")+"</p>"}function C(w){let A=o,b=Jn.find(H=>H.id===w);o==="menu"&&(a=n.scrollTop),o=w;let R=b?.name||(w==="menu"?"設定":"取扱説明書");n.innerHTML='<div class="bar">'+(w==="menu"?"<span></span>":l("back","戻る"))+'<h2 id="panelTitle" tabindex="-1">'+R+"</h2>"+l("exit","閉じる")+'</div><div class="content">'+(b?m(b):w==="menu"?u():_(w))+(w==="manual"||w.startsWith("ch-")?"":'<p class="disclaimer">試作版 ・ '+(s?"この画面だけに保存":"このブラウザだけに保存")+"<br>実際の共有・配達・通知は行いません。</p>")+"</div>",n.open||n.showModal(),w==="menu"&&ad(n),n.scrollTop=w==="menu"?a:0,(A&&n.querySelector(A==="manual"?'[data-insert="1"]':'[data-nav="'+A+'"]')||n.querySelector("h2")).focus({preventScroll:!0})}function M(w){document.documentElement.classList.add("pp-panel-open"),h(),a=0,C(w)}function T(){o==="menu"?n.close():C(o.startsWith("ch-")?"manual":"menu")}r.onclick=()=>M("menu"),n.addEventListener("cancel",w=>{w.preventDefault(),T()}),n.addEventListener("close",()=>{document.documentElement.classList.remove("pp-panel-open"),o="",r.focus({preventScroll:!0})}),n.oninput=w=>{w.target.hasAttribute("data-volume")&&(Ve.configure(Ve.enabled,w.target.valueAsNumber),n.querySelector(".sound-controls output").textContent=Ve.volume+"%")},n.onclick=w=>{let A=w.target.closest("[data-insert]");if(A)return cd(A,()=>C("manual"));let b=w.target.closest("[data-effects]");if(b){Ve.configure(!Ve.enabled,Ve.volume),b.setAttribute("aria-checked",String(Ve.enabled)),Ve.enabled&&Ve.toggle(!0);return}let R=w.target.closest("[data-nav]")?.dataset.nav;if(R==="exit")return n.close();if(R==="back")return T();if(R)return C(R);let S=w.target.closest("[data-switch]");if(S){let H=S.dataset.switch;i[H]=!i[H],S.setAttribute("aria-checked",String(i[H])),c(),Ve.toggle(i[H]),H==="quiet"&&(n.querySelector("#times").hidden=!i.quiet)}},n.onchange=w=>{let A=w.target;if(A.name==="mode"&&(i.deliveryMode=A.value,n.querySelector(".message").textContent=g(),c()),A.dataset.time){let b=A.dataset.time,R=b==="from"?"to":"from";if(!fd(A.value)||A.value===i[R]){A.value=i[b],n.querySelector("#times small").textContent="開始と終了には異なる時刻を選んでください。";return}i[b]=A.value,n.querySelector("#times small").textContent=x(),c()}};let y=new URL(location.href).searchParams.get("settings");["menu","manual",...Jn.map(w=>w.id)].includes(y)&&M(y)}var Ct=r=>document.querySelector(r),Im=r=>Array.from(document.querySelectorAll(r)),wt=Ct(".stage"),Ht=Ct(".room"),Qa=Ct(".shadow"),Qi=Ct("canvas"),md=Im("header a"),gt=matchMedia("(prefers-reduced-motion:reduce)").matches;kh(Ct("#family"),Ct(".bubble"),gt);Dh(Ct("#family"));Zm();function Zm(){let r=document.body.dataset.finish?lh(Qa,Qi):null,e=Ct("dialog"),t=Ct(".inspect"),n=Ct(".turn canvas"),i=k=>Math.min(1,Math.max(0,k)),s=k=>(k=i(k),k*k*(3-2*k)),o=k=>(k%144+144)%144,a=[],h=new WeakMap,c=0,l,f=!1,d=location.hash==="#cat",u=0,p=-1e4,m=d||location.hash==="#room",x=location.hash==="#back"?72:-10,g=null,E=null,v=null,_=0,C=0,M=0,T=0,y=!0,w,A=0,b=0,R=0,S=-500,H=[],B=0,q=0,L=0,D=!0,P=Ht.querySelector(".voice"),Y=Ht.querySelector(".scene"),X=io(),G=[],O=null,ne,Z,j="",K=-1,ae=9200,ve=-1,ce=0,ye="",Se=!1,se=-1,de=ch(wt,Ht,()=>{!m&&!e.open&&(Se=!0,D=!0,z())},gt);function me(){let k=Date.now();Z=no(k,G,"auto",O),de.sync(Z),ye!==Z.key&&(ye=Z.key,j="",K=-1,ve=-1,ae=b+9500),D=!0,z()}let be=Eh(Ct("#family"),Ct(".bubble"),k=>{G=k,B=0,K=-1,me()});setInterval(me,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){Fe(),ce=Date.now();return}me(),ce&&Date.now()-ce>9e4&&Z.phase!=="late"&&X.returning(c)});let Ne=()=>gh(O,Date.now()),Oe=["#ff75b0","#48b9bb","#8381ef","#f69a54"];r&&new MutationObserver(z).observe(document.body,{attributes:!0,attributeFilter:["data-finish","data-cast"]});function z(){!C&&!document.hidden&&(y||e.open||E)&&(C=requestAnimationFrame(Me))}new IntersectionObserver(([k])=>{y=k.isIntersecting,R=0,y&&z()},{rootMargin:"80px"}).observe(wt),document.addEventListener("visibilitychange",()=>{R=0,z()}),yh(Y).then(k=>{w=k,z()}).catch(k=>{console.error(k),Ht.classList.add("static-room"),z()});let Ee="neutral",F="none";function ee(){clearTimeout(ne),me();let k=Date.now(),$=O?.start>k?O.start:O?.end;Number.isFinite($)&&$>k&&(ne=setTimeout(ee,Math.min($-k,2147483647)))}window.addEventListener("postpet:trip",k=>{O=k.detail,ee()});function _e(){p=b,gt&&setTimeout(()=>{p=-1e4,D=!0,z()},1150),D=!0,z()}function Ie(k,$=!1,he=""){k===0&&$&&_e(),q=k,B++,L=b,j=$&&k===0?X.touch(b/1e3,Z):he,K=b+($?3350:2900),ae=b+8e3+Math.random()*5100,D=!0,z()}function De(k,$=!1){let he=($?Ht:wt).getBoundingClientRect(),ue=(k.clientX-he.left)/he.width,pe=(k.clientY-he.top)/he.height,xe=-1,Le=1.14;H.forEach((We,je)=>{let Qe=Math.hypot((ue-We.x)/We.r,(pe-We.y-We.h*.62)/(We.h*1.43));Qe<Le&&(xe=je,Le=Qe)});let Be=H.targets?.find(We=>Math.hypot((We.x-ue)*1.16,We.y-pe)<(We.name==="receive"?.059:.082));return $&&Be&&(Le>.74||Be.name==="receive")&&He?.object(Be.name)?!0:Be&&(Le>.74||Be.name==="receive")&&!gt?(X.visit(Be.name,c),Ie(0,!1,{receive:"ポストまで運んでくるにゃ！",read:"本を読もうかにゃ",stars:"お空を見てくるにゃ",check:"パソコンを見てくるにゃ"}[Be.name]),!0):xe>=0?(Ie(xe,!0),!0):!1}function Ze(k,$,he=null,ue=0,pe=1,xe=0,Le=0){let Be=e.open,We=x*Math.PI/72,je=Math.cos(We),Qe=Math.sin(We),Ge=$?wt:Be?Ct(".turn"):wt;Ht.parentNode!==Ge&&Ge.append(Ht);let nt=!(w||Ht.classList.contains("static-room"))||!$&&(je<.09||!he||he.hidden);if(Ht.hidden=nt,nt)return;let ct=!$&&Le<.44&&!He?.active;if(Ht.classList.toggle("small",ct),$)Ht.style.transform="none",Ht.style.borderRadius="0";else{let et=.37333333333333335,Xe=.36/3,Pe=.206/3,tt=Be?1:.95*736/852,Pt=Be?.5*852/736-.5:-.025*(1-Le)+.95*xe;Ht.style.transform="translateY("+Pt*100+"%) rotate("+ue+"deg) scale("+tt*pe+") translate("+100*Xe*Qe+"%,"+100*Pe*852/736*(1-Le)+"%) scale("+et*je+","+et+")",Ht.style.borderRadius="5.8% / 6.7%"}if(!w)return;let Mt=Ne()&&!He?.visitor;if(P.hidden=!!(d||Mt||He?.visitor),d||Mt){H=[];let et=g?.moved||_;(et||D||k-S>32)&&(w(b/1e3,d?u:A,0,ct?368:et?764:1120,!0,(b-p)/1e3,d?{face:Ee,prop:F,ride:F==="ride"}:{ride:!0}),S=k,D=!1);return}let mt=$&&(g?.moved||_),yt=mt?480:ct&&!Be?368:Be?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),Xt=ct?67:33;if(D||mt||Y.width!==yt||k-S>=Xt){let et=(b-p)/1e3,Xe=X.sample(c,b/1e3,A-.69813,et,q===0&&b<K,Z);if(Xe.pet=f?1:0,de&&Xe.action==="receive"&&Xe.grip>.5&&se!==Xe.id&&(se=Xe.id,de.receive()),de&&ct&&!Be&&!E){Xe.measure=!0,Se&&!v&&document.body.dataset.signal&&(Se=!1,de.begin(b),K=-1,ae=b+6200);let Pe=de.time(b);Pe>=0&&Pe<4.2&&(Xe.peek=Pe,Xe.say="",Pe>.65&&Pe<3.5&&(Xe.face="curious"))}!f&&Xe.say&&ve!==Xe.id&&b>=K&&et>2.2?(ve=Xe.id,Ie(0,!1,Xe.say),(Xe.action==="chat"||Xe.action==="hello")&&(Xe.face="talk")):!f&&b>ae&&Z.phase!=="late"&&!gt&&Xe.action==="walk"&&Ie(1+B%3),gt&&K<0&&(j=Z.message||be(0),q=0,K=1/0),H=w(b/1e3,A,b<K?q:-1,yt,!1,et,{roomClock:c,life:Xe,...He?.roomOptions()}),S=k,D=!1}if(de&&ct&&de.time(b)<4.2){P.style.opacity="0";return}let St=H[q];if(!St)return;if(b>=K){P.style.opacity="0",wt.removeAttribute("aria-description");return}let _i=j||be(B);P.textContent!==_i&&(P.textContent=_i,wt.setAttribute("aria-description",_i));let wi=St.front,Pn=ct?St.x:Math.max(.38,Math.min(.62,St.x)),Yt=wi?Math.min(.721,St.y+St.h*1.96+.025):Math.max(.24,St.y-St.h*.72-.024);P.classList.toggle("under",wi),P.style.left=Pn*100+"%",P.style.top=Yt*100+"%",P.style.setProperty("--tip","clamp(16px,calc(50% + "+(St.x-Pn)*100+"cqw),100% - 16px)"),P.style.setProperty("--speaker",Oe[q]),P.style.opacity=mt?"0":"1"}function N(k,$){let he=new Image;he.decoding="async",he.onload=()=>{a[k]=he,z()},he.src=$}async function V(k){let $=await fetch("spin/turn"+k+".bin");if(!$.ok)throw Error("turn "+$.status);let he=await $.blob(),ue=new DataView(await he.arrayBuffer());for(let pe=0;pe<ue.byteLength;){let xe=ue.getUint8(pe),Le=ue.getUint32(pe+1,!0);if(pe+=5,xe>143||!Le||pe+Le>ue.byteLength)throw Error("turn data");N(xe,URL.createObjectURL(he.slice(pe,pe+Le,"image/webp"))),pe+=Le}}async function W(){for(let k of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(k.map(V))}function oe(k,$){let he=o(Math.round($)),ue=a[he];for(let xe=1;!ue&&xe<=72;xe++)ue=a[o(he-xe)]||a[o(he+xe)];if(!ue)return!1;if(h.get(k)===ue)return!0;k.width<996&&(k.width=k.height=k===Qi?1100:1320);let pe=k.getContext("2d",{alpha:!1});return pe.imageSmoothingQuality="high",pe.drawImage(ue,0,0,k.width,k.height),h.set(k,ue),!0}let te=new Image;te.src="home.png";let fe=te.decode(),J=new WeakMap,ie,le,ge=!1,Ce=!1;function Re(k){if(ie=k,_=0,g=v=null,k==="blue"&&!ge){ge=!0;for(let $ of[134,0,72])N($,"spin/f"+String($).padStart(3,"0")+".webp");W()}k==="ice"&&!Ce&&(Ce=!0,fe.then(()=>Vl(te)).then($=>{le=$,I()}).catch($=>{console.error($),Ce=!1,ie==="ice"&&Re("blue")})),z()}function Ue(k,$){let he=k.parentElement,ue=!!(g||v||_||E&&$!==0),pe=$*Math.PI/72,xe=!0;if(ie==="blue")J.delete(k),xe=oe(k,$);else{h.delete(k);let Le=le;xe=!!Le;let Be=k===n?He?.cap??-1:-1,We=He?.shells.color(k===n?He.visitor:0)??"ice",je=k===Qi||!He?.visitor,Qe=ie+"/"+$+"/"+ue+"/"+Be+"/"+We+"/"+tn.revision+"/"+je;xe&&J.get(k)!==Qe&&(Le(k,pe,ue,Be,We),J.set(k,Qe)),xe&&tn.draw(k,pe,Be,je,gt)}return k.hidden=!xe,he.classList.toggle("busy",!xe),k}let He=typeof Na=="function"?Na({detail:e,canvas:Qi,large:n,room:Ht,stage:wt,reduced:gt,paint(){D=!0,z()},tap:k=>De(k,!0),hello:()=>Ie(0,!0),turn(k){A+=k,D=!0,z()},snap(k,$,he){if(le){let pe=document.createElement("canvas");le(pe,0,!0,-1,He.shells.color(k)),he.getContext("2d").drawImage(pe,0,0,420,420)}else he.getContext("2d").drawImage(n,0,0,420,420);if(!w)return;let ue=$.getContext("2d");$.width=212,$.height=183,w(b/1e3,0,-1,212,!1,10,{roomClock:c,...He.roomOptions(k)}),ue.drawImage(Y,0,0,212,183),D=!0},face(k,$=!1){if($&&!gt){v={t:performance.now(),from:x,diff:k-x,ms:890},z();return}x=k,_=0,v=g=null,D=!0,z()}}):null;function I(){md.forEach((k,$)=>k.setAttribute("aria-current",$===+!m)),wt.setAttribute("aria-label",d?"ピンクの猫。左右にドラッグして回転、タップであいさつ":m?"左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ":He?"左右にドラッグして回転、タップで端末を手に取る":"左右にドラッグして回転、タップで部屋へ"),wt.classList.toggle("open",m&&!E),(m||E)&&He?.shells.close(),He?.shells.enable(!m&&!E&&ie==="ice"&&!!le),t.hidden=!!E,t.title=d?"部屋に戻る":m?"ピンクの猫を拡大":"端末を拡大",t.setAttribute("aria-label",t.title),t.classList.toggle("exit-cat",d),wt.classList.toggle("studio",d),d&&wt.removeAttribute("aria-description"),z()}function Q(k){E||e.open||!m||(d=k,u=0,_=0,v=g=null,D=!0,p=-1e4,history.replaceState(null,"",k?"#cat":"#room"),I(),gt||Ht.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}function re(k){d&&Q(!1),!(E||m===k)&&(de&&(Se=!1,de.cancel()),m=k,_=0,v=g=null,history.replaceState(null,"",k?"#room":"#device"),E={t:performance.now(),angle:m?o(x+72)-72:-10},I())}md.forEach((k,$)=>k.onclick=he=>{if(he.preventDefault(),He?.active){He.exit(()=>re(!$));return}re(!$)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){m=!0,Q(!0);return}if(location.hash==="#back"){d=!1,x=72,m=!1,E=null,I(),Ae();return}e.open&&e.close(),re(location.hash==="#room")});function Te(){if(!He||m)return re(!m);if(e.open||E)return;Fe(),de?.cancel(),Se=!1;let k=o(x+72)-72;x=k,_=0,v=g=null,He.open(k),k&&!gt?v={t:performance.now(),from:k,diff:-k,ms:890}:x=0,z()}function Ae(){m||E||e.open||(_=0,v=g=null,e.showModal(),Ct(".turn").focus({preventScroll:!0}),z())}t.onclick=()=>m?Q(!d):He?Te():Ae(),Ct(".close").onclick=()=>He?.active?He.exit():e.close(),e.onclose=()=>{He?.reset(),_=0,v=g=null,location.hash==="#back"&&history.replaceState(null,"","#device"),z()};function Fe(){clearTimeout(l),f&&(f=!1,D=!0,z())}for(let k of[wt,Ct(".turn")])k.onpointerdown=$=>{if(!(He?.active||E||!$.isPrimary||$.button!==0)){if(k.setPointerCapture($.pointerId),_=0,v=null,m&&!d&&!gt&&H[0]&&k===wt){let he=wt.getBoundingClientRect(),ue=H[0];Math.hypot((($.clientX-he.left)/he.width-ue.x)/ue.r,(($.clientY-he.top)/he.height-ue.y-ue.h*.62)/ue.h)<1.09&&(l=setTimeout(()=>{!g||g.moved||g.id!==$.pointerId||(g.held=!0,f=!0,_e(),Ie(0,!1,"ごろごろ…気持ちいいにゃん"))},410))}g={id:$.pointerId,x:$.clientX,y:$.clientY,last:$.clientX,t:$.timeStamp,angle:m?(d?u:A)*72/Math.PI:x,moved:!1},z()}},k.onpointermove=$=>{if(!g||$.pointerId!==g.id||g.held)return;let he=$.clientX-g.x;if(Math.hypot(he,$.clientY-g.y)>6&&(g.moved=!0),!g.moved)return;let ue=144/(Math.min(k.clientWidth,window.innerWidth)*.94);if(m){let pe=(g.angle+he*ue)*Math.PI/72;d?u=pe:A=pe,D=!0}else x=g.angle+he*ue;_=Math.max(-.25,Math.min(.25,.45*_+.55*($.clientX-g.last)*ue/Math.max(8,$.timeStamp-g.t))),g.last=$.clientX,g.t=$.timeStamp,z()},k.onpointerup=$=>{if(!g||g.id!==$.pointerId)return;let he=g;if(g=null,Fe(),!he.held){if(!he.moved&&k===wt){if(d){_e();return}if(m&&De($))return;Te();return}(gt||$.timeStamp-he.t>85)&&(_=0),z()}},k.onlostpointercapture=k.onpointercancel=()=>{Fe(),g=null,z()},k.onkeydown=$=>{if(!He?.active){if(m&&!E){if($.key==="ArrowLeft"||$.key==="ArrowRight"){$.preventDefault();let he=$.key==="ArrowLeft"?-.19:.19;v=null,d?u+=he:A+=he,D=!0,_=0,z()}else d&&$.key==="Escape"?Q(!1):!d&&/^[1-4]$/.test($.key)&&Ie(+$.key-1,!0);return}!m&&!E&&["ArrowLeft","ArrowRight"].includes($.key)&&($.preventDefault(),v=null,x+=$.key==="ArrowLeft"?-3:3,_=0,z())}};wt.onclick=k=>{k.detail===0&&(d?_e():Te())};function Me(k){C=0;let $=Math.min(42,Math.max(0,k-M));if(M=k,f&&(p=Math.max(p,b-590)),R&&!gt){let pe=Math.min(400,k-R);b+=pe;let xe=b-p;w&&!d&&!Ne()&&(c+=.001*pe*(1-s(xe/170)+s((xe-1420)/510)))}if(R=k,m&&!E){if(!g&&_){let pe=_*$*Math.PI/72;d?u+=pe:A+=pe,_*=Math.exp(-$*.0064),Math.abs(_)<.001&&(_=0)}Ze(k,!0),(_||v||!gt)&&z();return}let he=0,ue=0;if(E){let pe=gt?1:i((k-E.t)/(m?1090:930)),xe=m?pe:1-pe;if(ue=s(xe/.48),x=E.angle*(1-ue),he=s((xe-.38)/.62),pe===1&&(E=null,I(),m)){Ze(k,!0);return}}else if(v){let pe=gt?1:i((k-v.t)/(v.ms??200+Math.abs(v.diff)*5.8));x=v.from+v.diff*s(pe),pe===1&&(v=null)}else!g&&!gt&&(x=o(x+_*$),_*=Math.exp(-$*.0054),Math.abs(_)<.001&&(_=0),e.open||(T+=$*.001));if(e.open){let pe=Ue(n,x);Ze(k,!1,pe)}else{let pe=Ue(Qi,x),xe=(13+1.25*Math.sin(T*1.3))*(1-ue),Le=1.12/3,Be=1+he*(1/(.95*736/852*Le)-1),We=.206/3,je=.008*Math.sin(T*1.62)*(1-ue),Qe=je-We*Be*he+.025*he/.95,Ge=s((he-.64)/.355);pe.style.transform="translate(-50%,"+100*Qe+"%) rotate("+xe+"deg) scale("+Be+")",pe.style.opacity=1-Ge,tn.sync(pe),r&&r(ie,x,xe,je,1-s(he*3),k),(!r||document.body.dataset.finish==="f")&&(Qa.style.opacity=(1-s(he*3))*(.9+.1*Math.sin(T*1.62)),Qa.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(x*Math.PI/72)))+")"),Ze(k,!1,pe,xe,Be,je,he),de?.frame(b,xe,je,Qi.hidden?0:1-s(he*3),H,k,x)}(E||v||_||!gt)&&z()}Re("ice"),I(),location.hash==="#back"&&Ae(),He&&location.hash==="#play"&&requestAnimationFrame(Te)}Yh();pd();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
