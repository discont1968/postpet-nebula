var lu=Object.defineProperty;var hn=(r,e)=>()=>(r&&(e=r(r=0)),e);var hu=(r,e)=>{for(var t in e)lu(r,t,{get:e[t],enumerable:!0})};function Er(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mt[r&255]+Mt[r>>8&255]+Mt[r>>16&255]+Mt[r>>24&255]+"-"+Mt[e&255]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[t&63|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[n&255]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function Xe(r,e,t){return Math.max(e,Math.min(t,r))}function fu(r,e){return(r%e+e)%e}function Ho(r,e,t){return(1-t)*r+t*e}function cr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}function zc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ua(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function fa(r){r in yc||(yc[r]=!0,console.warn(r))}function pu(){let r={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===os&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===os&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wa?ca:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return fa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return fa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[aa]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:bc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:os,toXYZ:bc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),r}function Cn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Io(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ls.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Po(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ai.fromArray(r,s);let a=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),h=e.dot(ai),c=t.dot(ai),l=n.dot(ai);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>a)return!1}return!0}function Wo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function Au(r,e,t,n,i,s,o,a){let h;if(e.side===kc?h=n.intersectTriangle(o,s,i,!0,a):h=n.intersectTriangle(i,s,o,e.side===as,a),h===null)return null;ts.copy(a),ts.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(ts);return c<t.near||c>t.far?null:{distance:c,point:ts.clone(),object:r}}function ns(r,e,t,n,i,s,o,a,h,c){r.getVertexPosition(a,Jr),r.getVertexPosition(h,jr),r.getVertexPosition(c,Qr);let l=Au(r,e,t,n,Jr,jr,Qr,Pc);if(l){let d=new V;Vn.getBarycoord(Pc,Jr,jr,Qr,d),i&&(l.uv=Vn.getInterpolatedAttribute(i,a,h,c,d,new Ye)),s&&(l.uv1=Vn.getInterpolatedAttribute(s,a,h,c,d,new Ye)),o&&(l.normal=Vn.getInterpolatedAttribute(o,a,h,c,d,new V),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:h,c,normal:new V,materialIndex:0};Vn.getNormal(Jr,jr,Qr,u.normal),l.face=u,l.barycoord=d}return l}function Gc(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function wt(r){let e={};for(let t=0;t<r.length;t++){let n=Gc(r[t]);for(let i in n)e[i]=n[i]}return e}function Sa(){let r=0,e=0,t=0,n=0;function i(s,o,a,h){r=s,e=a,t=-3*s+3*o-2*a-h,n=2*s-2*o+a+h}return{initCatmullRom:function(s,o,a,h,c){i(o,a,c*(a-s),c*(h-o))},initNonuniformCatmullRom:function(s,o,a,h,c,l,d){let u=(o-s)/c-(a-s)/(c+l)+(a-o)/l,f=(a-o)/l-(h-o)/(l+d)+(h-a)/d;u*=l,f*=l,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}function Lc(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,h=r*a;return(2*t-2*n+s+o)*h+(-3*t+3*n-2*s-o)*a+s*r+t}function Hu(r,e){let t=1-r;return t*t*e}function Cu(r,e){return 2*(1-r)*r*e}function Ru(r,e){return r*r*e}function mr(r,e,t,n){return Hu(r,e)+Cu(r,t)+Ru(r,n)}function Iu(r,e){let t=1-r;return t*t*t*e}function Zu(r,e){let t=1-r;return 3*t*t*r*e}function Pu(r,e){return 3*(1-r)*r*r*e}function Lu(r,e){return r*r*r*e}function gr(r,e,t,n,i){return Iu(r,e)+Zu(r,t)+Pu(r,n)+Lu(r,i)}function rs(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Du(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var as,kc,jo,Qo,ea,ta,ma,ga,va,vr,xa,Ma,ya,ba,Dc,_a,na,fr,ia,Nc,Uc,Fc,Oc,Bc,xr,cs,ss,ra,sa,oa,wa,jt,aa,ca,os,li,la,ha,pr,da,hi,Mt,i2,uu,Ye,Qt,V,Co,Mc,Oe,Ro,yc,bc,_c,Jt,Ii,ls,mu,hs,gu,Zo,zi,Vi,vn,Sn,dn,Br,Zi,Pi,Li,Un,Fn,oi,lr,zr,Vr,ai,vu,hr,Lo,Mr,Tn,ko,Gr,On,Do,qr,No,ds,nt,ki,un,xu,Mu,Bn,Wr,Dt,wc,Sc,Gi,us,yu,Tc,Di,En,Xr,dr,bu,_u,Ec,Ac,Hc,Cc,wu,Ni,Uo,Ct,fn,An,Fo,Hn,Ui,Fi,Rc,Oo,Bo,zo,Vo,Go,qo,Vn,Vc,zn,Yr,ht,yt,Su,fs,ps,lt,$r,Tu,Ut,ms,gs,Je,Eu,Kt,Xo,Oi,Nt,ur,pt,at,Ic,ci,Kr,Zc,Jr,jr,Qr,Yo,es,Pc,ts,qi,Rn,st,yr,In,br,Rt,_r,vs,is,$o,Ko,Jo,pn,xs,Ms,ys,bs,_s,wr,ws,ku,di,Ft,Sr,en,ui,Ss,Ts,Es,Ot,Gn,As,Hs,Cs,Tr,qn,Rs,Is,qc,Zs,Ta,Nu,Ea,Uu,Fu,Ou,Bu,zu,Vu,Gu,pa,tt,r2,Aa=hn(()=>{as=0,kc=1,jo=1,Qo=100,ea=204,ta=205,ma=0,ga=1,va=2,vr=3,xa=4,Ma=5,ya=6,ba=7,Dc=0,_a=300,na=1e3,fr=1001,ia=1002,Nc=1006,Uc=1008,Fc=1009,Oc=1015,Bc=1023,xr=2300,cs=2301,ss=2302,ra=2400,sa=2401,oa=2402,wa="",jt="srgb",aa="srgb-linear",ca="linear",os="srgb",li=7680,la=519,ha=35044,pr=2e3,da=2001,hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i2=Math.PI/180,uu=180/Math.PI;Ye=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let h=n[i+0],c=n[i+1],l=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||h!==u||c!==f||l!==p){let x=1-a,g=h*u+c*f+l*p+d*m,T=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let H=Math.sqrt(v),_=Math.atan2(H,g*T);x=Math.sin(x*_)/H,a=Math.sin(a*_)/H}let y=a*T;if(h=h*x+u*y,c=c*x+f*y,l=l*x+p*y,d=d*x+m*y,x===1-a){let H=1/Math.sqrt(h*h+c*c+l*l+d*d);h*=H,c*=H,l*=H,d*=H}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],h=n[i+1],c=n[i+2],l=n[i+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+l*d+h*f-c*u,e[t+1]=h*p+l*u+c*d-a*f,e[t+2]=c*p+l*f+a*u-h*d,e[t+3]=l*p-a*d-h*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,h=Math.sin,c=a(n/2),l=a(i/2),d=a(s/2),u=h(n/2),f=h(i/2),p=h(s/2);switch(o){case"XYZ":this._x=u*l*d+c*f*p,this._y=c*f*d-u*l*p,this._z=c*l*p+u*f*d,this._w=c*l*d-u*f*p;break;case"YXZ":this._x=u*l*d+c*f*p,this._y=c*f*d-u*l*p,this._z=c*l*p-u*f*d,this._w=c*l*d+u*f*p;break;case"ZXY":this._x=u*l*d-c*f*p,this._y=c*f*d+u*l*p,this._z=c*l*p+u*f*d,this._w=c*l*d-u*f*p;break;case"ZYX":this._x=u*l*d-c*f*p,this._y=c*f*d+u*l*p,this._z=c*l*p-u*f*d,this._w=c*l*d+u*f*p;break;case"YZX":this._x=u*l*d+c*f*p,this._y=c*f*d+u*l*p,this._z=c*l*p-u*f*d,this._w=c*l*d-u*f*p;break;case"XZY":this._x=u*l*d-c*f*p,this._y=c*f*d-u*l*p,this._z=c*l*p+u*f*d,this._w=c*l*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],h=t[9],c=t[2],l=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-h)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(l-h)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(h+l)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,h=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+i*c-s*h,this._y=i*l+o*h+s*a-n*c,this._z=s*l+o*c+n*h-i*a,this._w=o*l-n*a-i*h-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let h=1-a*a;if(h<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(h),l=Math.atan2(c,a),d=Math.sin((1-t)*l)/c,u=Math.sin(t*l)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,h=e.w,c=2*(o*i-a*n),l=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+h*c+o*d-a*l,this.y=n+h*l+a*c-s*d,this.z=i+h*d+s*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,h=t.z;return this.x=i*h-s*a,this.y=s*o-n*h,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new V,Mc=new Qt,Oe=class r{constructor(e,t,n,i,s,o,a,h,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c)}set(e,t,n,i,s,o,a,h,c){let l=this.elements;return l[0]=e,l[1]=i,l[2]=a,l[3]=t,l[4]=s,l[5]=h,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],l=n[4],d=n[7],u=n[2],f=n[5],p=n[8],m=i[0],x=i[3],g=i[6],T=i[1],v=i[4],y=i[7],H=i[2],_=i[5],S=i[8];return s[0]=o*m+a*T+h*H,s[3]=o*x+a*v+h*_,s[6]=o*g+a*y+h*S,s[1]=c*m+l*T+d*H,s[4]=c*x+l*v+d*_,s[7]=c*g+l*y+d*S,s[2]=u*m+f*T+p*H,s[5]=u*x+f*v+p*_,s[8]=u*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*s*l+n*a*h+i*s*c-i*o*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],d=l*o-a*c,u=a*h-l*s,f=c*s-o*h,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(i*c-l*n)*m,e[2]=(a*n-i*o)*m,e[3]=u*m,e[4]=(l*t-i*h)*m,e[5]=(i*s-a*t)*m,e[6]=f*m,e[7]=(n*h-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let h=Math.cos(s),c=Math.sin(s);return this.set(n*h,n*c,-n*(h*o+c*a)+o+e,-i*c,i*h,-i*(-c*o+h*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new Oe;yc={};bc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt=pu();ls=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ii===void 0&&(Ii=ua("canvas")),Ii.width=e.width,Ii.height=e.height;let i=Ii.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ii}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Cn(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cn(t[n]/255)*255):t[n]=Cn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mu=0,hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Io(i[o].image)):s.push(Io(i[o]))}else s=Io(i);n.url=s}return t||(e.images[this.uuid]=n),n}};gu=0,Zo=new V,zi=class r extends hi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=fr,i=fr,s=Nc,o=Uc,a=Bc,h=Fc,c=r.DEFAULT_ANISOTROPY,l=wa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Er(),this.name="",this.source=new hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_a)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case na:e.x=e.x-Math.floor(e.x);break;case fr:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case na:e.y=e.y-Math.floor(e.y);break;case fr:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=_a;zi.DEFAULT_ANISOTROPY=1;Vi=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,h=e.elements,c=h[0],l=h[4],d=h[8],u=h[1],f=h[5],p=h[9],m=h[2],x=h[6],g=h[10];if(Math.abs(l-u)<.01&&Math.abs(d-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+m)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(f+1)/2,H=(g+1)/2,_=(l+u)/4,S=(d+m)/4,M=(p+x)/4;return v>y&&v>H?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=_/n,s=S/n):y>H?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=_/i,s=M/i):H<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(H),n=S/s,i=M/s),this.set(n,i,s,t),this}let T=Math.sqrt((x-p)*(x-p)+(d-m)*(d-m)+(u-l)*(u-l));return Math.abs(T)<.001&&(T=1),this.x=(x-p)/T,this.y=(d-m)/T,this.z=(u-l)/T,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(s,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),zr.subVectors(this.max,lr),Zi.subVectors(e.a,lr),Pi.subVectors(e.b,lr),Li.subVectors(e.c,lr),Un.subVectors(Pi,Zi),Fn.subVectors(Li,Pi),oi.subVectors(Zi,Li);let t=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-oi.z,oi.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,oi.z,0,-oi.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-oi.y,oi.x,0];return!Po(t,Zi,Pi,Li,zr)||(t=[1,0,0,0,1,0,0,0,1],!Po(t,Zi,Pi,Li,zr))?!1:(Vr.crossVectors(Un,Fn),t=[Vr.x,Vr.y,Vr.z],Po(t,Zi,Pi,Li,zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sn=[new V,new V,new V,new V,new V,new V,new V,new V],dn=new V,Br=new vn,Zi=new V,Pi=new V,Li=new V,Un=new V,Fn=new V,oi=new V,lr=new V,zr=new V,Vr=new V,ai=new V;vu=new vn,hr=new V,Lo=new V,Mr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(hr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Lo)),this.expandByPoint(hr.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tn=new V,ko=new V,Gr=new V,On=new V,Do=new V,qr=new V,No=new V,ds=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ko.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),On.copy(this.origin).sub(ko);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Gr),a=On.dot(this.direction),h=-On.dot(Gr),c=On.lengthSq(),l=Math.abs(1-o*o),d,u,f,p;if(l>0)if(d=o*h-a,u=o*a-h,p=s*l,d>=0)if(u>=-p)if(u<=p){let m=1/l;d*=m,u*=m,f=d*(d+o*u+2*a)+u*(o*d+u+2*h)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*h)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*h)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-h),s),f=-d*d+u*(u+2*h)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-h),s),f=u*(u+2*h)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-h),s),f=-d*d+u*(u+2*h)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ko).addScaledVector(Gr,u),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,h,c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),l>=0?(s=(e.min.y-u.y)*l,o=(e.max.y-u.y)*l):(s=(e.max.y-u.y)*l,o=(e.min.y-u.y)*l),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,h=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,h=(e.min.z-u.z)*d),n>h||a>i)||((a>n||n!==n)&&(n=a),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,i,s){Do.subVectors(t,e),qr.subVectors(n,e),No.crossVectors(Do,qr);let o=this.direction.dot(No),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);let h=a*this.direction.dot(qr.crossVectors(On,qr));if(h<0)return null;let c=a*this.direction.dot(Do.cross(On));if(c<0||h+c>o)return null;let l=-a*On.dot(No);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class r{constructor(e,t,n,i,s,o,a,h,c,l,d,u,f,p,m,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,h,c,l,d,u,f,p,m,x)}set(e,t,n,i,s,o,a,h,c,l,d,u,f,p,m,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=h,g[2]=c,g[6]=l,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),o=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(i),c=Math.sin(i),l=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*l,f=o*d,p=a*l,m=a*d;t[0]=h*l,t[4]=-h*d,t[8]=c,t[1]=f+p*c,t[5]=u-m*c,t[9]=-a*h,t[2]=m-u*c,t[6]=p+f*c,t[10]=o*h}else if(e.order==="YXZ"){let u=h*l,f=h*d,p=c*l,m=c*d;t[0]=u+m*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*l,t[9]=-a,t[2]=f*a-p,t[6]=m+u*a,t[10]=o*h}else if(e.order==="ZXY"){let u=h*l,f=h*d,p=c*l,m=c*d;t[0]=u-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*l,t[9]=m-u*a,t[2]=-o*c,t[6]=a,t[10]=o*h}else if(e.order==="ZYX"){let u=o*l,f=o*d,p=a*l,m=a*d;t[0]=h*l,t[4]=p*c-f,t[8]=u*c+m,t[1]=h*d,t[5]=m*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*h,t[10]=o*h}else if(e.order==="YZX"){let u=o*h,f=o*c,p=a*h,m=a*c;t[0]=h*l,t[4]=m-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=f*d+p,t[10]=u-m*d}else if(e.order==="XZY"){let u=o*h,f=o*c,p=a*h,m=a*c;t[0]=h*l,t[4]=-d,t[8]=c*l,t[1]=u*d+m,t[5]=o*l,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*l,t[10]=m*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xu,e,Mu)}lookAt(e,t,n){let i=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),Bn.crossVectors(n,Dt),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),Bn.crossVectors(n,Dt)),Bn.normalize(),Wr.crossVectors(Dt,Bn),i[0]=Bn.x,i[4]=Wr.x,i[8]=Dt.x,i[1]=Bn.y,i[5]=Wr.y,i[9]=Dt.y,i[2]=Bn.z,i[6]=Wr.z,i[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],l=n[1],d=n[5],u=n[9],f=n[13],p=n[2],m=n[6],x=n[10],g=n[14],T=n[3],v=n[7],y=n[11],H=n[15],_=i[0],S=i[4],M=i[8],b=i[12],E=i[1],w=i[5],C=i[9],A=i[13],R=i[2],N=i[6],L=i[10],U=i[14],P=i[3],I=i[7],Z=i[11],z=i[15];return s[0]=o*_+a*E+h*R+c*P,s[4]=o*S+a*w+h*N+c*I,s[8]=o*M+a*C+h*L+c*Z,s[12]=o*b+a*A+h*U+c*z,s[1]=l*_+d*E+u*R+f*P,s[5]=l*S+d*w+u*N+f*I,s[9]=l*M+d*C+u*L+f*Z,s[13]=l*b+d*A+u*U+f*z,s[2]=p*_+m*E+x*R+g*P,s[6]=p*S+m*w+x*N+g*I,s[10]=p*M+m*C+x*L+g*Z,s[14]=p*b+m*A+x*U+g*z,s[3]=T*_+v*E+y*R+H*P,s[7]=T*S+v*w+y*N+H*I,s[11]=T*M+v*C+y*L+H*Z,s[15]=T*b+v*A+y*U+H*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],h=e[9],c=e[13],l=e[2],d=e[6],u=e[10],f=e[14],p=e[3],m=e[7],x=e[11],g=e[15];return p*(+s*h*d-i*c*d-s*a*u+n*c*u+i*a*f-n*h*f)+m*(+t*h*f-t*c*u+s*o*u-i*o*f+i*c*l-s*h*l)+x*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*l-n*c*l)+g*(-i*a*l-t*h*d+t*a*u+i*o*d-n*o*u+n*h*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],h=e[6],c=e[7],l=e[8],d=e[9],u=e[10],f=e[11],p=e[12],m=e[13],x=e[14],g=e[15],T=d*x*c-m*u*c+m*h*f-a*x*f-d*h*g+a*u*g,v=p*u*c-l*x*c-p*h*f+o*x*f+l*h*g-o*u*g,y=l*m*c-p*d*c+p*a*f-o*m*f-l*a*g+o*d*g,H=p*d*h-l*m*h-p*a*u+o*m*u+l*a*x-o*d*x,_=t*T+n*v+i*y+s*H;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=T*S,e[1]=(m*u*s-d*x*s-m*i*f+n*x*f+d*i*g-n*u*g)*S,e[2]=(a*x*s-m*h*s+m*i*c-n*x*c-a*i*g+n*h*g)*S,e[3]=(d*h*s-a*u*s-d*i*c+n*u*c+a*i*f-n*h*f)*S,e[4]=v*S,e[5]=(l*x*s-p*u*s+p*i*f-t*x*f-l*i*g+t*u*g)*S,e[6]=(p*h*s-o*x*s-p*i*c+t*x*c+o*i*g-t*h*g)*S,e[7]=(o*u*s-l*h*s+l*i*c-t*u*c-o*i*f+t*h*f)*S,e[8]=y*S,e[9]=(p*d*s-l*m*s-p*n*f+t*m*f+l*n*g-t*d*g)*S,e[10]=(o*m*s-p*a*s+p*n*c-t*m*c-o*n*g+t*a*g)*S,e[11]=(l*a*s-o*d*s-l*n*c+t*d*c+o*n*f-t*a*f)*S,e[12]=H*S,e[13]=(l*m*i-p*d*i+p*n*u-t*m*u-l*n*x+t*d*x)*S,e[14]=(p*a*i-o*m*i-p*n*h+t*m*h+o*n*x-t*a*x)*S,e[15]=(o*d*i-l*a*i+l*n*h-t*d*h-o*n*u+t*a*u)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,h=e.z,c=s*o,l=s*a;return this.set(c*o+n,c*a-i*h,c*h+i*a,0,c*a+i*h,l*a+n,l*h-i*o,0,c*h-i*a,l*h+i*o,s*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,h=t._w,c=s+s,l=o+o,d=a+a,u=s*c,f=s*l,p=s*d,m=o*l,x=o*d,g=a*d,T=h*c,v=h*l,y=h*d,H=n.x,_=n.y,S=n.z;return i[0]=(1-(m+g))*H,i[1]=(f+y)*H,i[2]=(p-v)*H,i[3]=0,i[4]=(f-y)*_,i[5]=(1-(u+g))*_,i[6]=(x+T)*_,i[7]=0,i[8]=(p+v)*S,i[9]=(x-T)*S,i[10]=(1-(u+m))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ki.set(i[0],i[1],i[2]).length(),o=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);let c=1/s,l=1/o,d=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=l,un.elements[5]*=l,un.elements[6]*=l,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,t.setFromRotationMatrix(un),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=pr,h=!1){let c=this.elements,l=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,m;if(h)p=s/(o-s),m=o*s/(o-s);else if(a===pr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===da)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=pr,h=!1){let c=this.elements,l=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,m;if(h)p=1/(o-s),m=o/(o-s);else if(a===pr)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===da)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ki=new V,un=new nt,xu=new V(0,0,0),Mu=new V(1,1,1),Bn=new V,Wr=new V,Dt=new V,wc=new nt,Sc=new Qt,Gi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],h=i[1],c=i[5],l=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yu=0,Tc=new V,Di=new Qt,En=new nt,Xr=new V,dr=new V,bu=new V,_u=new Qt,Ec=new V(1,0,0),Ac=new V(0,1,0),Hc=new V(0,0,1),Cc={type:"added"},wu={type:"removed"},Ni={type:"childadded",child:null},Uo={type:"childremoved",child:null},Ct=class r extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new V,t=new Gi,n=new Qt,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new Oe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return Tc.copy(e).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(dr,Xr,this.up):En.lookAt(Xr,dr,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Di.setFromRotationMatrix(En),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wu),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,_u,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){let d=h[c];s(e.shapes,d)}else s(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(s(e.materials,this.material[h]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];i.animations.push(s(e.animations,h))}}if(t){let a=o(e.geometries),h=o(e.materials),c=o(e.textures),l=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let h=[];for(let c in a){let l=a[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ct.DEFAULT_UP=new V(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;fn=new V,An=new V,Fo=new V,Hn=new V,Ui=new V,Fi=new V,Rc=new V,Oo=new V,Bo=new V,zo=new V,Vo=new Vi,Go=new Vi,qo=new Vi,Vn=class r{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fn.subVectors(e,t),i.cross(fn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){fn.subVectors(i,t),An.subVectors(n,t),Fo.subVectors(e,t);let o=fn.dot(fn),a=fn.dot(An),h=fn.dot(Fo),c=An.dot(An),l=An.dot(Fo),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*h-a*l)*u,p=(o*l-a*h)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,i,s,o,a,h){return this.getBarycoord(e,t,n,i,Hn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,Hn.x),h.addScaledVector(o,Hn.y),h.addScaledVector(a,Hn.z),h)}static getInterpolatedAttribute(e,t,n,i,s,o){return Vo.setScalar(0),Go.setScalar(0),qo.setScalar(0),Vo.fromBufferAttribute(e,t),Go.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Vo,s.x),o.addScaledVector(Go,s.y),o.addScaledVector(qo,s.z),o}static isFrontFacing(e,t,n,i){return fn.subVectors(n,t),An.subVectors(e,t),fn.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),fn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Ui.subVectors(i,n),Fi.subVectors(s,n),Oo.subVectors(e,n);let h=Ui.dot(Oo),c=Fi.dot(Oo);if(h<=0&&c<=0)return t.copy(n);Bo.subVectors(e,i);let l=Ui.dot(Bo),d=Fi.dot(Bo);if(l>=0&&d<=l)return t.copy(i);let u=h*d-l*c;if(u<=0&&h>=0&&l<=0)return o=h/(h-l),t.copy(n).addScaledVector(Ui,o);zo.subVectors(e,s);let f=Ui.dot(zo),p=Fi.dot(zo);if(p>=0&&f<=p)return t.copy(s);let m=f*c-h*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Fi,a);let x=l*p-f*d;if(x<=0&&d-l>=0&&f-p>=0)return Rc.subVectors(s,i),a=(d-l)/(d-l+(f-p)),t.copy(i).addScaledVector(Rc,a);let g=1/(x+m+u);return o=m*g,a=u*g,t.copy(n).addScaledVector(Ui,o).addScaledVector(Fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Yr={h:0,s:0,l:0};ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Jt.workingColorSpace){if(e=fu(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Wo(o,s,e+1/3),this.g=Wo(o,s,e),this.b=Wo(o,s,e-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(e,t=jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Vc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Jt.workingToColorSpace(yt.copy(this),e),Math.round(Xe(yt.r*255,0,255))*65536+Math.round(Xe(yt.g*255,0,255))*256+Math.round(Xe(yt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.workingToColorSpace(yt.copy(this),t);let n=yt.r,i=yt.g,s=yt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),h,c,l=(a+o)/2;if(a===o)h=0,c=0;else{let d=o-a;switch(c=l<=.5?d/(o+a):d/(2-o-a),o){case n:h=(i-s)/d+(i<s?6:0);break;case i:h=(s-n)/d+2;break;case s:h=(n-i)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=Jt.workingColorSpace){return Jt.workingToColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=jt){Jt.workingToColorSpace(yt.copy(this),e);let t=yt.r,n=yt.g,i=yt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Yr);let n=Ho(zn.h,Yr.h,t),i=Ho(zn.s,Yr.s,t),s=Ho(zn.l,Yr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yt=new ht;ht.NAMES=Vc;Su=0,fs=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=jo,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=Qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=la,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jo&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Qo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==la&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let h=s[a];delete h.metadata,o.push(h)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ps=class extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lt=new V,$r=new Ye,Tu=0,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ha,this.updateRanges=[],this.gpuType=Oc,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),i=Ht(i,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ha&&(e.usage=this.usage),e}},ms=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}},gs=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Je=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eu=0,Kt=new nt,Xo=new Ct,Oi=new V,Nt=new vn,ur=new vn,pt=new V,at=class r extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zc(e)?gs:ms)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Oe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Nt.setFromBufferAttribute(s),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(pt.addVectors(Nt.min,ur.min),Nt.expandByPoint(pt),pt.addVectors(Nt.max,ur.max),Nt.expandByPoint(pt)):(Nt.expandByPoint(ur.min),Nt.expandByPoint(ur.max))}Nt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)pt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(pt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],h=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)pt.fromBufferAttribute(a,c),h&&(Oi.fromBufferAttribute(e,c),pt.add(Oi)),i=Math.max(i,n.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let M=0;M<n.count;M++)a[M]=new V,h[M]=new V;let c=new V,l=new V,d=new V,u=new Ye,f=new Ye,p=new Ye,m=new V,x=new V;function g(M,b,E){c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,b),d.fromBufferAttribute(n,E),u.fromBufferAttribute(s,M),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,E),l.sub(c),d.sub(c),f.sub(u),p.sub(u);let w=1/(f.x*p.y-p.x*f.y);isFinite(w)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(w),x.copy(d).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(w),a[M].add(m),a[b].add(m),a[E].add(m),h[M].add(x),h[b].add(x),h[E].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let M=0,b=T.length;M<b;++M){let E=T[M],w=E.start,C=E.count;for(let A=w,R=w+C;A<R;A+=3)g(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let v=new V,y=new V,H=new V,_=new V;function S(M){H.fromBufferAttribute(i,M),_.copy(H);let b=a[M];v.copy(b),v.sub(H.multiplyScalar(H.dot(b))).normalize(),y.crossVectors(_,b);let w=y.dot(h[M])<0?-1:1;o.setXYZW(M,v.x,v.y,v.z,w)}for(let M=0,b=T.length;M<b;++M){let E=T[M],w=E.start,C=E.count;for(let A=w,R=w+C;A<R;A+=3)S(e.getX(A+0)),S(e.getX(A+1)),S(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new V,s=new V,o=new V,a=new V,h=new V,c=new V,l=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),m=e.getX(u+1),x=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),l.subVectors(o,s),d.subVectors(i,s),l.cross(d),a.fromBufferAttribute(n,p),h.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),a.add(l),h.add(l),c.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),l.subVectors(o,s),d.subVectors(i,s),l.cross(d),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(a,h){let c=a.array,l=a.itemSize,d=a.normalized,u=new c.constructor(h.length*l),f=0,p=0;for(let m=0,x=h.length;m<x;m++){a.isInterleavedBufferAttribute?f=h[m]*a.data.stride+a.offset:f=h[m]*l;for(let g=0;g<l;g++)u[p++]=c[f++]}return new Ut(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let h=i[a],c=e(h,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let h=[],c=s[a];for(let l=0,d=c.length;l<d;l++){let u=c[l],f=e(u,n);h.push(f)}t.morphAttributes[a]=h}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let c=n[h];e.data.attributes[h]=c.toJSON(e.data)}let i={},s=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],l=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];l.push(f.toJSON(e.data))}l.length>0&&(i[h]=l,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=e.morphAttributes;for(let c in s){let l=[],d=s[c];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ic=new nt,ci=new ds,Kr=new Mr,Zc=new V,Jr=new V,jr=new V,Qr=new V,Yo=new V,es=new V,Pc=new V,ts=new V,qi=class extends Ct{constructor(e=new at,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){es.set(0,0,0);for(let h=0,c=s.length;h<c;h++){let l=a[h],d=s[h];l!==0&&(Yo.fromBufferAttribute(d,e),o?es.addScaledVector(Yo,l):es.addScaledVector(Yo.sub(t),l))}t.add(es)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(s),ci.copy(e.ray).recast(e.near),!(Kr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(Kr,Zc)===null||ci.origin.distanceToSquared(Zc)>(e.far-e.near)**2))&&(Ic.copy(s).invert(),ci.copy(e.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,h=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let x=u[p],g=o[x.materialIndex],T=Math.max(x.start,f.start),v=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=T,H=v;y<H;y+=3){let _=a.getX(y),S=a.getX(y+1),M=a.getX(y+2);i=ns(this,g,e,n,c,l,d,_,S,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let x=p,g=m;x<g;x+=3){let T=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);i=ns(this,o,e,n,c,l,d,T,v,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(h!==void 0)if(Array.isArray(o))for(let p=0,m=u.length;p<m;p++){let x=u[p],g=o[x.materialIndex],T=Math.max(x.start,f.start),v=Math.min(h.count,Math.min(x.start+x.count,f.start+f.count));for(let y=T,H=v;y<H;y+=3){let _=y,S=y+1,M=y+2;i=ns(this,g,e,n,c,l,d,_,S,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(h.count,f.start+f.count);for(let x=p,g=m;x<g;x+=3){let T=x,v=x+1,y=x+2;i=ns(this,o,e,n,c,l,d,T,v,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};Rn=class r extends at{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let h=[],c=[],l=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(h),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(d,2));function p(m,x,g,T,v,y,H,_,S,M,b){let E=y/S,w=H/M,C=y/2,A=H/2,R=_/2,N=S+1,L=M+1,U=0,P=0,I=new V;for(let Z=0;Z<L;Z++){let z=Z*w-A;for(let G=0;G<N;G++){let q=G*E-C;I[m]=q*T,I[x]=z*v,I[g]=R,c.push(I.x,I.y,I.z),I[m]=0,I[x]=0,I[g]=_>0?1:-1,l.push(I.x,I.y,I.z),d.push(G/S),d.push(1-Z/M),U+=1}}for(let Z=0;Z<M;Z++)for(let z=0;z<S;z++){let G=u+z+N*Z,q=u+z+N*(Z+1),K=u+(z+1)+N*(Z+1),D=u+(z+1)+N*Z;h.push(G,q,D),h.push(q,K,D),P+=6}a.addGroup(f,P,b),f+=P,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};st=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},yr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},In=class r extends at{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:h};let c=this;i=Math.floor(i),s=Math.floor(s);let l=[],d=[],u=[],f=[],p=0,m=[],x=n/2,g=0;T(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function T(){let y=new V,H=new V,_=0,S=(t-e)/n;for(let M=0;M<=s;M++){let b=[],E=M/s,w=E*(t-e)+e;for(let C=0;C<=i;C++){let A=C/i,R=A*h+a,N=Math.sin(R),L=Math.cos(R);H.x=w*N,H.y=-E*n+x,H.z=w*L,d.push(H.x,H.y,H.z),y.set(N,S,L).normalize(),u.push(y.x,y.y,y.z),f.push(A,1-E),b.push(p++)}m.push(b)}for(let M=0;M<i;M++)for(let b=0;b<s;b++){let E=m[b][M],w=m[b+1][M],C=m[b+1][M+1],A=m[b][M+1];(e>0||b!==0)&&(l.push(E,w,A),_+=3),(t>0||b!==s-1)&&(l.push(w,C,A),_+=3)}c.addGroup(g,_,0),g+=_}function v(y){let H=p,_=new Ye,S=new V,M=0,b=y===!0?e:t,E=y===!0?1:-1;for(let C=1;C<=i;C++)d.push(0,x*E,0),u.push(0,E,0),f.push(.5,.5),p++;let w=p;for(let C=0;C<=i;C++){let R=C/i*h+a,N=Math.cos(R),L=Math.sin(R);S.x=b*L,S.y=x*E,S.z=b*N,d.push(S.x,S.y,S.z),u.push(0,E,0),_.x=N*.5+.5,_.y=L*.5*E+.5,f.push(_.x,_.y),p++}for(let C=0;C<i;C++){let A=H+C,R=w+C;y===!0?l.push(R,R+1,A):l.push(R+1,R,A),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},br=class r extends In{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,h=s-1,c;for(;a<=h;)if(i=Math.floor(a+(h-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)h=i-1;else{h=i;break}if(i=h,n[i]===o)return i/(s-1);let l=n[i],u=n[i+1]-l,f=(o-l)/u;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),h=t||(o.isVector2?new Ye:new V);return h.copy(a).sub(o).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,i=[],s=[],o=[],a=new V,h=new nt;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Xe(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(h.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Xe(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(h.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends Rt{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(e,t=new Ye){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=h-this.aX,f=c-this.aY;h=u*l-f*d+this.aX,c=u*d+f*l+this.aY}return n.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vs=class extends _r{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};is=new V,$o=new Sa,Ko=new Sa,Jo=new Sa,pn=class extends Rt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new V){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:h===0&&a===s-1&&(a=s-2,h=1);let c,l;this.closed||a>0?c=i[(a-1)%s]:(is.subVectors(i[0],i[1]).add(i[0]),c=is);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?l=i[(a+2)%s]:(is.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=is),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(l),f);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),$o.initNonuniformCatmullRom(c.x,d.x,u.x,l.x,p,m,x),Ko.initNonuniformCatmullRom(c.y,d.y,u.y,l.y,p,m,x),Jo.initNonuniformCatmullRom(c.z,d.z,u.z,l.z,p,m,x)}else this.curveType==="catmullrom"&&($o.initCatmullRom(c.x,d.x,u.x,l.x,this.tension),Ko.initCatmullRom(c.y,d.y,u.y,l.y,this.tension),Jo.initCatmullRom(c.z,d.z,u.z,l.z,this.tension));return n.set($o.calc(h),Ko.calc(h),Jo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new V().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};xs=class extends Rt{constructor(e=new Ye,t=new Ye,n=new Ye,i=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ye){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(gr(e,i.x,s.x,o.x,a.x),gr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ms=class extends Rt{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(gr(e,i.x,s.x,o.x,a.x),gr(e,i.y,s.y,o.y,a.y),gr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ys=class extends Rt{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Rt{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends Rt{constructor(e=new Ye,t=new Ye,n=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ye){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(mr(e,i.x,s.x,o.x),mr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends Rt{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(mr(e,i.x,s.x,o.x),mr(e,i.y,s.y,o.y),mr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Rt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,h=i[o===0?o:o-1],c=i[o],l=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Lc(a,h.x,c.x,l.x,d.x),Lc(a,h.y,c.y,l.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ye().fromArray(i))}return this}},ku=Object.freeze({__proto__:null,ArcCurve:vs,CatmullRomCurve3:pn,CubicBezierCurve:xs,CubicBezierCurve3:Ms,EllipseCurve:_r,LineCurve:ys,LineCurve3:bs,QuadraticBezierCurve:_s,QuadraticBezierCurve3:wr,SplineCurve:ws}),di=class r extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),h=Math.floor(i),c=a+1,l=h+1,d=e/a,u=t/h,f=[],p=[],m=[],x=[];for(let g=0;g<l;g++){let T=g*u-o;for(let v=0;v<c;v++){let y=v*d-s;p.push(y,-T,0),m.push(0,0,1),x.push(v/a),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let T=0;T<a;T++){let v=T+c*g,y=T+c*(g+1),H=T+1+c*(g+1),_=T+1+c*g;f.push(v,y,_),f.push(y,H,_)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ft=class r extends at{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,l=[],d=new V,u=new V,f=[],p=[],m=[],x=[];for(let g=0;g<=n;g++){let T=[],v=g/n,y=0;g===0&&o===0?y=.5/t:g===n&&h===Math.PI&&(y=-.5/t);for(let H=0;H<=t;H++){let _=H/t;d.x=-e*Math.cos(i+_*s)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(i+_*s)*Math.sin(o+v*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),m.push(u.x,u.y,u.z),x.push(_+y,1-v),T.push(c++)}l.push(T)}for(let g=0;g<n;g++)for(let T=0;T<t;T++){let v=l[g][T+1],y=l[g][T],H=l[g+1][T],_=l[g+1][T+1];(g!==0||o>0)&&f.push(v,y,_),(g!==n-1||h<Math.PI)&&f.push(y,H,_)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Sr=class r extends at{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],h=[],c=[],l=new V,d=new V,u=new V;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*s,x=f/n*Math.PI*2;d.x=(e+t*Math.cos(x))*Math.cos(m),d.y=(e+t*Math.cos(x))*Math.sin(m),d.z=t*Math.sin(x),a.push(d.x,d.y,d.z),l.x=e*Math.cos(m),l.y=e*Math.sin(m),u.subVectors(d,l).normalize(),h.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,x=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,T=(i+1)*f+p;o.push(m,x,T),o.push(x,g,T)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},en=class r extends at{constructor(e=new wr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,h=new V,c=new Ye,l=new V,d=[],u=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function m(){for(let v=0;v<t;v++)x(v);x(s===!1?t:0),T(),g()}function x(v){l=e.getPointAt(v/t,l);let y=o.normals[v],H=o.binormals[v];for(let _=0;_<=i;_++){let S=_/i*Math.PI*2,M=Math.sin(S),b=-Math.cos(S);h.x=b*y.x+M*H.x,h.y=b*y.y+M*H.y,h.z=b*y.z+M*H.z,h.normalize(),u.push(h.x,h.y,h.z),a.x=l.x+n*h.x,a.y=l.y+n*h.y,a.z=l.z+n*h.z,d.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=t;v++)for(let y=1;y<=i;y++){let H=(i+1)*(v-1)+(y-1),_=(i+1)*v+(y-1),S=(i+1)*v+y,M=(i+1)*(v-1)+y;p.push(H,_,M),p.push(_,S,M)}}function T(){for(let v=0;v<=t;v++)for(let y=0;y<=i;y++)c.x=v/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ku[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};ui=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let h=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ss=class extends ui{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ra,endingEnd:ra}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],h=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case sa:s=e,a=2*t-n;break;case oa:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case sa:o=e,h=2*n-t;break;case oa:o=1,h=n+i[1]-i[0];break;default:o=e-1,h=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(h-n),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),m=p*p,x=m*p,g=-u*x+2*u*m-u*p,T=(1+u)*x+(-1.5-2*u)*m+(-.5+u)*p+1,v=(-1-f)*x+(1.5+f)*m+.5*p,y=f*x-f*m;for(let H=0;H!==a;++H)s[H]=g*o[l+H]+T*o[c+H]+v*o[h+H]+y*o[d+H];return s}},Ts=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=e*a,c=h-a,l=(n-t)/(i-t),d=1-l;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[h+u]*l;return s}},Es=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ot=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rs(t,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rs(e.times,Array),values:rs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ss(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case cs:t=this.InterpolantFactoryMethodLinear;break;case ss:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return cs;case this.InterpolantFactoryMethodSmooth:return ss}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),e=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),e=!1;break}o=h}if(i!==void 0&&Du(i))for(let a=0,h=i.length;a!==h;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ss,s=e.length-1,o=1;for(let a=1;a<s;++a){let h=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(i)h=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[u+p]||m!==t[f+p]){h=!0;break}}}if(h){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,h=o*n,c=0;c!==n;++c)t[h+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ot.prototype.ValueTypeName="";Ot.prototype.TimeBufferType=Float32Array;Ot.prototype.ValueBufferType=Float32Array;Ot.prototype.DefaultInterpolation=cs;Gn=class extends Ot{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=xr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;As=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}};As.prototype.ValueTypeName="color";Hs=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}};Hs.prototype.ValueTypeName="number";Cs=class extends ui{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-t)/(i-t),c=e*a;for(let l=c+a;c!==l;c+=4)Qt.slerpFlat(s,0,o,c-a,o,c,h);return s}},Tr=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Cs(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;qn=class extends Ot{constructor(e,t,n){super(e,t,n)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=xr;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;Rs=class extends Ot{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="vector";Is=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,d){return c.push(l,d),this},this.removeHandler=function(l){let d=c.indexOf(l);return d!==-1&&c.splice(d,2),this},this.getHandler=function(l){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qc=new Is,Zs=class{constructor(e){this.manager=e!==void 0?e:qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";Ta="\\[\\]\\.:\\/",Nu=new RegExp("["+Ta+"]","g"),Ea="[^"+Ta+"]",Uu="[^"+Ta.replace("\\.","")+"]",Fu=/((?:WC+[\/:])*)/.source.replace("WC",Ea),Ou=/(WCOD+)?/.source.replace("WCOD",Uu),Bu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ea),zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ea),Vu=new RegExp("^"+Fu+Ou+Bu+zu+"$"),Gu=["material","materials","bones","map"],pa=class{constructor(e,t,n){let i=n||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nu,"")}static parseTrackName(e){let t=Vu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Gu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let h=n(a.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=pa;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];r2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var Ju,ju,Qu,ef,tf,nf,rf,sf,of,af,cf,lf,hf,df,uf,ff,pf,mf,gf,vf,xf,Mf,yf,bf,_f,wf,Sf,Tf,Ef,Af,Hf,Cf,Rf,If,Zf,Pf,Lf,kf,Df,Nf,Uf,Ff,Of,Bf,zf,Vf,Gf,qf,Wf,Xf,Yf,$f,Kf,Jf,jf,Qf,ep,tp,np,ip,rp,sp,op,ap,cp,lp,hp,dp,up,fp,pp,mp,gp,vp,xp,Mp,yp,bp,_p,wp,Sp,Tp,Ep,Ap,Hp,Cp,Rp,Ip,Zp,Pp,Lp,kp,Dp,Np,Up,Fp,Op,Bp,zp,Vp,Gp,qp,Wp,Xp,Yp,$p,Kp,Jp,jp,Qp,e1,t1,n1,i1,r1,s1,o1,a1,c1,l1,h1,d1,u1,f1,p1,m1,g1,v1,x1,M1,y1,b1,_1,w1,S1,T1,E1,A1,H1,C1,R1,$e,Re,Wc,fi,Wi,Xy,Yy,$y,Ky,Jy,Bt=hn(()=>{Aa();Aa();Ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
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
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,of=`#ifdef USE_BATCHING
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
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vf=`uniform bool receiveShadow;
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
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,Jf=`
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,v1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,S1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Ju,alphahash_pars_fragment:ju,alphamap_fragment:Qu,alphamap_pars_fragment:ef,alphatest_fragment:tf,alphatest_pars_fragment:nf,aomap_fragment:rf,aomap_pars_fragment:sf,batching_pars_vertex:of,batching_vertex:af,begin_vertex:cf,beginnormal_vertex:lf,bsdfs:hf,iridescence_fragment:df,bumpmap_pars_fragment:uf,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:vf,color_pars_fragment:xf,color_pars_vertex:Mf,color_vertex:yf,common:bf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:wf,displacementmap_pars_vertex:Sf,displacementmap_vertex:Tf,emissivemap_fragment:Ef,emissivemap_pars_fragment:Af,colorspace_fragment:Hf,colorspace_pars_fragment:Cf,envmap_fragment:Rf,envmap_common_pars_fragment:If,envmap_pars_fragment:Zf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Gf,envmap_vertex:Lf,fog_vertex:kf,fog_pars_vertex:Df,fog_fragment:Nf,fog_pars_fragment:Uf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:Of,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:zf,lights_pars_begin:Vf,lights_toon_fragment:qf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:Yf,lights_physical_fragment:$f,lights_physical_pars_fragment:Kf,lights_fragment_begin:Jf,lights_fragment_maps:jf,lights_fragment_end:Qf,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:rp,map_pars_fragment:sp,map_particle_fragment:op,map_particle_pars_fragment:ap,metalnessmap_fragment:cp,metalnessmap_pars_fragment:lp,morphinstance_vertex:hp,morphcolor_vertex:dp,morphnormal_vertex:up,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:vp,normal_pars_vertex:xp,normal_vertex:Mp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Sp,opaque_fragment:Tp,packing:Ep,premultiplied_alpha_fragment:Ap,project_vertex:Hp,dithering_fragment:Cp,dithering_pars_fragment:Rp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:kp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Gp,transmission_fragment:qp,transmission_pars_fragment:Wp,uv_pars_fragment:Xp,uv_pars_vertex:Yp,uv_vertex:$p,worldpos_vertex:Kp,background_vert:Jp,background_frag:jp,backgroundCube_vert:Qp,backgroundCube_frag:e1,cube_vert:t1,cube_frag:n1,depth_vert:i1,depth_frag:r1,distanceRGBA_vert:s1,distanceRGBA_frag:o1,equirect_vert:a1,equirect_frag:c1,linedashed_vert:l1,linedashed_frag:h1,meshbasic_vert:d1,meshbasic_frag:u1,meshlambert_vert:f1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:v1,meshnormal_frag:x1,meshphong_vert:M1,meshphong_frag:y1,meshphysical_vert:b1,meshphysical_frag:_1,meshtoon_vert:w1,meshtoon_frag:S1,points_vert:T1,points_frag:E1,shadow_vert:A1,shadow_frag:H1,sprite_vert:C1,sprite_frag:R1},Re={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Wc={basic:{uniforms:wt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:wt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ht(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:wt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:wt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:wt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ht(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:wt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:wt([Re.points,Re.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:wt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:wt([Re.common,Re.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:wt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:wt([Re.sprite,Re.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:wt([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:wt([Re.lights,Re.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Wc.physical={uniforms:wt([Wc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};fi=(1+Math.sqrt(5))/2,Wi=1/fi,Xy=[new V(-fi,Wi,0),new V(fi,Wi,0),new V(-Wi,0,fi),new V(Wi,0,fi),new V(0,fi,-Wi),new V(0,fi,Wi),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Yy=new Float32Array(16),$y=new Float32Array(9),Ky=new Float32Array(4),Jy={[ma]:ga,[va]:ya,[xa]:ba,[vr]:Ma,[ga]:ma,[ya]:va,[ba]:xa,[Ma]:vr}});function Yi({actors:r,group:e,obj:t,shape:n,shadow:i,view:s,rot:o,box:a}){let h={};function c(B,j,ve=0,Me=0,Ae=0){let Ee=new yr;return Ee.name=j,Ee.position.set(ve,Me,Ae),B.add(Ee),h[j]=Ee,Ee}let l=c(r,"root"),d=c(l,"body"),u=c(d,"hips"),f=.00206;u.scale.setScalar(f);let p=c(u,"head",0,684,0),m=e(p,0,-684,0),x=c(u,"grip",0,289,335),g=e(x),T=e(u),v=[],y=[],H=[],_=[],S=new V,M=0;function b(B,j,ve,Me=.26,Ae=4){return t(B,n("courier"+M++,()=>j),ve,0,0,0,Me,Ae)}function E(B,j,ve,Me,Ae=.7,Ee=()=>0,Pe=.26,_e=4){let me=j.map(()=>new V),He=j.map(xe=>new V(...xe)),Se=ve.map(([xe,ge,X])=>{let ue=He[ge].clone().sub(He[xe]).cross(He[X].clone().sub(He[xe])).normalize();if(ue.lengthSq())for(let be of[xe,ge,X])me[be].add(ue);return ue});me.forEach(xe=>xe.normalize());let ye=new Map;ve.forEach(([xe,ge,X,ue],be)=>{if(!Se[be].lengthSq())return;let Ie=ue??Me;ye.has(Ie)||ye.set(Ie,{pos:[],n:[],shade:[]});let{pos:Ze,n:Fe,shade:se}=ye.get(Ie);if((B===m||B===u)&&[xe,ge,X].some(k=>He[k].z>112)){let ie=function(de,we,De,Ne){if(!Ne){for(let[Te,he]of[de,we,De])Ze.push(Te.x,Te.y,Te.z),Fe.push(he.x,he.y,he.z),se.push(it(Ee(Te.x,Te.y,Te.z)));return}let Ve=(Te,he)=>[Te[0].clone().lerp(he[0],.5),Te[1].clone().lerp(he[1],.5)],F=Ve(de,we),te=Ve(we,De),fe=Ve(De,de);ie(de,F,fe,Ne-1),ie(we,te,F,Ne-1),ie(De,fe,te,Ne-1),ie(F,te,fe,Ne-1)},k=[xe,ge,X].map(de=>[He[de],me[de].clone().lerp(Se[be],Ae).normalize()]);ie(...k,3);return}for(let k of[xe,ge,X]){let ie=me[k].clone().lerp(Se[be],Ae).normalize();Ze.push(...j[k]),Fe.push(...ie.toArray()),se.push(it(Ee(...j[k])))}});for(let[xe,{pos:ge,n:X,shade:ue}]of ye){let be=new at;be.setAttribute("position",new Je(ge,3)),be.setAttribute("normal",new Je(X,3)),be.ao=ue,b(B,be,xe,xe===Xn?.95:Pe,xe===Xn?5:_e)}}function w(B,j,ve,Me,Ae,Ee,Pe,_e){let me=j.flat(),He=[],Se=j[0].length;for(let ye=0;ye<j.length-1;ye++)for(let xe=0;xe<Se;xe++){let ge=ye*Se+xe,X=ye*Se+(xe+1)%Se,ue=X+Se,be=ge+Se,Ie=Pe?.(xe,ye);(xe+ye)%2?He.push([ge,X,ue,Ie],[ue,be,ge,Ie]):He.push([ge,X,be,Ie],[X,ue,be,Ie])}E(B,me,He,ve,Me,Ae,Ee,_e)}function C(B,j,ve,Me=16,Ae=1,Ee=.72,Pe,_e=.25){let me=j.map(([He,Se,ye,xe=0,ge=0,X=0])=>Array.from({length:Me},(ue,be)=>{let Ie=(be+X)*2*ct/Me;return[xe+Se*sl(Ue(Ie),Ae),He,ge+ye*sl(ot(Ie),Ae)]}));w(B,me,ve,Ee,Pe,_e)}function A(B,j,ve,Me,Ae,Ee,Pe,_e,me=12,He=8,Se=.68,ye,xe=.22,ge=4){let X=Array.from({length:He+1},(ue,be)=>{let Ie=ct*(be/He-.5);return Array.from({length:me},(Ze,Fe)=>{let se=(Fe+be%2*.24)*2*ct/me;return[j+Ae*ot(Ie)*Ue(se),ve+Ee*Ue(Ie),Me+Pe*ot(Ie)*ot(se)]})});w(B,X,_e,Se,ye,xe,void 0,ge)}function R(B,j,ve,Me,Ae,Ee,Pe,_e,me,He){let Se=new en(new pn(j.map(xe=>new V(...xe))),Ae,ve,Ee,!1),ye=Array.from({length:Ae+1},(xe,ge)=>Array.from({length:Ee},(X,ue)=>{let be=(ge*(Ee+1)+ue)*3;return Array.from(Se.attributes.position.array.slice(be,be+3))}));w(B,ye,Me,Pe,_e,me,void 0,He)}let N=i(l,.17,-.05,1.58,.72,.22,.002),L=i(l,0,0,1.01,.41,.36,.004);for(let B of[N,L])B.form.col=5457273;C(m,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],rl,16,.94,.77,(B,j,ve)=>.68*it((495-j)/108)+it(ve/120)*(.31*Ar(Yn(B)-198,j-664,99,98)+.09*Ar(Yn(B)-196,j-655,117,122)+.18*Ar(B,j-524,96,24))+.17*Ar(Yn(B)-166,j-925,120,54),.37);for(let B of[-1,1]){let j=c(p,B<0?"earL":"earR",B*175,211,0),ve=e(j,-B*175,-895,0);y.push(j);let Me=[],Ae=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let _e=0;_e<11;_e++){let He=function(Se,ye){let xe=Yn(Se),ge=Math.max(0,1-(xe/.46)**2),X=1-xe**1.54,[ue,be,Ie,Ze]=[[776,169,177,121],[936,172,166,130],[998+X*61,166,159,124],[1030+X*99,159,153,117],[1041+(xe<.5?117+26*ge:72*X),154,146,112],[1054+X*154,151,144,106],[1176+X*97,142,117,84],[1276+X*39,135,86,62],[1347+X*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][_e],Fe=[1,1,.92,.72,.405,1,1,1,1,1,1][_e],se=Se*(xe<.51?Fe:1);return[B*(be+Ie*se),ue,18+(ye?-1:1)*Ze*ol(Math.max(0,1-se*se),.41)+(ye?0:9*ge*(_e<5))]},me=[];for(let Se of Ae)me.push(He(Se,!1));for(let Se of Ae.slice(1,-1).reverse())me.push(He(Se,!0));Me.push(me)}w(ve,Me,rl,.77,(_e,me,He)=>.35*it((92-Yn(_e))/90)*it((1200-me)/180)+.09*it((960-me)/60),.21,(_e,me)=>me>=5?V1:me<4&&_e>=3&&_e<7?Ps:16755400);let Ee=e(m,B*193,674,339);Ee.rotation.y=B*.305,H.push(Ee);let Pe=[];for(let _e=0;_e<=22;_e++){let me=ct*(_e/22-.5),He=(B<0?-.29:-.54)*ot(me),Se=[];for(let ye=0;ye<32;ye++){let xe=ye<7?-ct/2+(He+ct/2)*ye/7:ye<18?He+(ct/2-He)*(ye-7)/11:ct/2+ct*(ye-18)/14;Se.push([94*ot(me)*Ue(xe),96*Ue(me),54*ot(me)*ot(xe)])}Pe.push(Se)}w(Ee,Pe,Ps,.035,(_e,me,He)=>.28*it(1-He/28),.31,_e=>_e<7||_e>24?Ps:Xn)}let U=e(m,0,535,352);R(U,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,Xn,32,10,.08,()=>0,.53,5);for(let B of[-1,1])A(U,B*83,18,-7,13.5,13.5,13.5,Xn,12,9,.04,()=>0,.53,5);C(u,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(B,j,ve)=>.7*it((j-237)/180)+.33*Ar(B,j-259,193,116)*it(ve/80)+.16*it((115-j)/48));for(let B of[-1,1]){let j=c(u,B<0?"footL":"footR",B*108,0,0);_.push(j),C(j,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(_e,me,He)=>it(me/117)*.65+.31*it(1-me/23)),i(l,B*108*f,.08,.239,.276,.69,.006).form.col=6698325;let ve=c(u,B<0?"shoulderL":"shoulderR",175*B,333,38);v.push(ve);let Me=c(ve,B<0?"pawL":"pawR",57*B,-157,30);C(ve,[[-204,0,0,57*B,31],[-167,59,61,63*B,32],[-123,66,65,53*B,27],[-65,59,57,35*B,14],[-5,47,54,4*B,0],[26,0,0,0,-5]],16751552,11,.94,.71,(_e,me,He)=>.42*it((me+75)/93)),A(Me,5*B,-15,7,60,56,61,16751552,11,7,.68);let Ae=e(T),Ee=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],Pe=Ee.map(([_e,me,He,Se],ye)=>{let[xe,,ge]=Ee[Math.max(0,ye-1)],[X,,ue]=Ee[Math.min(ye+1,Ee.length-1)],be=Math.atan2(X-xe,ue-ge);return Array.from({length:10},(Ie,Ze)=>{let Fe=Ze*ct/5;return[B*(_e+Se*ot(Fe)*ot(be)),me+Se*Ue(Fe),He-Se*ot(Fe)*Ue(be)]})});w(Ae,Pe,16751037,.74,(_e,me,He)=>.38*it((210-He)/130)+.06*it((247-me)/57))}let I=16774388,Z=16775927,z=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],G=[...z,...z.map(([B,j])=>[B,j,-14])],q=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let B=0;B<4;B++){let j=(B+1)%4;q.push([j,B,B+4],[j,B+4,j+4])}E(g,G,q,I,1,(B,j)=>.054+.09*it(-j/120),.12);for(let B=0;B<6;B++){let j=82+B*2.35;E(g,[[-141,j,1+B],[0,j-114,1+B],[141,j,1+B],[141,j+3,1+B],[-141,j+3,1+B]],[[0,1,2],[0,2,3],[0,3,4]],I,1,()=>.078+B*.048,.05)}E(g,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],Z,1,()=>0,.29);let K=c(u,"tail",0,122,-139),Y=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([B,j,ve,Me,Ae,Ee])=>Array.from({length:12},(Pe,_e)=>{let me=_e*ct/6;return[B+Me*ot(me),j+Ae*ot(me),ve+Ee*Ue(me)]}));w(K,Y,16354229,.69,(B,j)=>.38*it((276-B)/160)+.08*it((j-460)/70)*it((620-j)/90),.26,re);function re(B,j){return j>=10?Ps:16354229}let $=c(x,"book");for(let B of[-1,1]){let j=e($,B*71,0,0);if(j.rotation.y=-B*.29,a(j,0,0,0,145,183,28,16774631,7),a(j,0,0,16,151,194,10,8485853,4),a(j,0,0,22,125,165,3,12171007,4),B===1){a(j,0,16,25,69,43,3,16775151);for(let ve of[-1,1])a(j,ve*17,25,28,41,6,4,15169966).rotation.z=ve*.55}}a($,0,0,3,19,193,39,6773416,7);let ee=[[],[]];for(let B=0;B<2;B++)for(let j of[-1,1]){let ve=e(m,j*193,670,357);ve.rotation.y=j*.38;let Me=B?29:-14;R(ve,[[-78,0,0],[-48,Me*.74,8],[0,Me,12],[48,Me*.74,8],[78,0,0]],13,Xn,12,8,.1,()=>0,.4,5);for(let Ae of[-78,78])A(ve,Ae,0,0,13,13,13,Xn,9,6,.2,()=>0,.4,5);ee[B].push(ve)}let Q=c(m,"jaw",0,524,364);A(Q,0,0,0,43,43,16,Xn,16,10,.15,()=>0,.36,5);let ce=e(Q);A(ce,0,-20,14,25,12,5,16744611,14,8,.21);let le=c(x,"cup"),O=[];C(le,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),A(le,0,62,0,109,4,98,11359035),R(le,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let B of[-1,1])A(le,15*B,0,113,13,35,6,16776410);for(let B=0;B<3;B++){let j=e(le);A(j,0,0,0,13,16,13,16774893,7,6),O.push(j)}let W=new Map([["letter",g],["book",$],["cup",le]]),ne=e(l);for(let B of[-1,1]){let j=e(ne);j.rotation.z=B*ct/4,A(j,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}A(ne,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let oe=Array.from({length:5},()=>{let B=e(ne);return A(B,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),B}),pe=e(l);for(let B of[-1,1]){let j=e(pe);j.rotation.z=-B*.73,A(j,B*.037,0,0,.083,.145,.066,16733845)}let ke=e($);a(ke,70,0,-17,139,177,4,16773055,1);function J(B,j){if(W.has(B))throw Error("Duplicate prop");x.add(j),W.set(B,j)}function ae(B,j,ve,Me,Ae,Ee,Pe={}){let _e=Pe.ride,me=Me||_e?{face:Pe.face||"neutral",prop:Pe.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:_e?"ride":"pose",grip:Pe.prop&&Pe.prop!=="none"?1:0,release:0,offer:0}:Pe.life,{nap:He=0,stretch:Se=0,eager:ye=0,play:xe=0,swat:ge=0,hop:X=0,rest:ue=0,groom:be=0,sip:Ie=0,tea:Ze=0,friend:Fe=0,extra:se=0,check:k=0}=me,ie=me.pet||0,de=Ue(2.17*B+.21*Ue(B*.71)),we=Math.pow(Math.max(0,ot(B*2.5+.47*Ue(B*2.2))),19),De=be*(.56+.42*Ue(7.31*ue)),Ne=He*(.72+.27*Ue(ue*1.72)),Ve=X+.06*se*(1+Ue(B*13)),F=xe*(1-me.focus);ne.visible=F>.01,ne.position.set(1.42*me.track||0,1.06+.57*ot(ue*2.34)+ge*.44,1.07),ne.scale.setScalar(.03+F*(.96+.16*Ue(B*9))),ne.rotation.z=.36*Ue(B*3),oe.forEach((Le,Ke)=>{let At=(Ke*.2+B*1.32)%1;Le.position.set(.31*Ue(7*Ke)*At,-.42*At,.31*ot(7*Ke)*At),Le.scale.setScalar(Ue(At*ct))}),pe.visible=!Me&&Ee<1.54&&Ee>.01,pe.position.set(-.93+.13*Ue(Ee*4),1.85+Ee*.66+.15*ie*Ue(4*B),.69),pe.scale.setScalar(Math.max(.001,Ue(ct*it(Ee/1.54)))*(1+se*.45)),O.forEach((Le,Ke)=>{let At=(Ke/3+B*.71)%1;Le.position.set(53*Ue(Ke*4+At*1.4),84+At*143,84+At*31),Le.scale.setScalar(.01+Ue(At*ct))}),ke.rotation.y=-ct*Xi((ue-2.23)/.91),ke.visible=me.read>.5&&ue>2.23&&ue<3.14;let{action:te,read:fe,offer:Te,release:he,speed:Ce,stride:ze,headTurn:Ge}=me,We=Ue(ct*it(Ee/1.18))**2,Qe=Ue(ct*it(Ee/.54)),je=Me?B*.8:B*1.8,Xt=Ue(je*1.53),vt=Me?.3:1,kt=ie||Ee<1.1?"happy":me.face,ft=kt==="curious",Et=kt==="sleepy",Yt=kt==="talk",cn=kt==="surprise",Ci=kt==="happy",rr=!(Me&&Pe.fixed)&&(Me?Yn(Ue((B+1.3)*.933))<.067:me.blink),sr=Ci||Et||rr,ln=Ue(ze)*Ce*(1-me.focus);l.position.set(me.x,0,me.z),l.rotation.y=me.yaw,d.position.set(.041*ln+.034*ye*Ue(ue*7),.14*Qe+.045*Yn(ln)+Ve,0),u.scale.y=f*(1+(Me?0:.008*de)+.072*Se-.055*He-.06*X),u.position.y=-.025*He,d.rotation.z=-.049*ln;for(let Le=0;Le<2;Le++){let Ke=2*Le-1;_[Le].position.z=_e?142:ln*Ke*97+He*108,_[Le].position.y=_e?43:He*24+(1-me.focus)*Ce*Math.max(0,Ke*ot(ze))*78,_[Le].rotation.x=_e?-.62:.31*Ke*ln-He*.59,v[Le].scale.y=1+.34*Se+.22*ge,v[Le].position.z=38+74*Se+55*ge,v[Le].rotation.x=_e?-1.44:.54*Ke*ln+.07*Ue(je+Le)-.13-1.13*Se-.89*ge-.75*k*(.75+.25*Ue(ue*9+Le*ct))-(Le?1.51*be:0)-.45*He,v[Le].rotation.z=Ke*(.05+.046*Ue(je+Le)+1.05*Se+.42*ye+(Le?1.03*ge+1.17*Fe+.62*be+.66*De+1.75*We+.65*Number(Yt):.25*We)),H[Le].visible=!sr,H[Le].scale.set(cn?1.04:1,cn?1.14:ft&&Le===0?.9:1,1),ee[0][Le].visible=sr&&!Ci,ee[1][Le].visible=Ci,y[Le].rotation.z=Ke*(.03*Ue(je*1.13+Le)*vt+.12*We-.06*Number(cn)+.12*Number(Et)+.21*we*(Le?.4:1)+.13*He+.15*Se+.16*ie-.086*ge)}p.position.y=684+5*Xt*vt-46*Ne+15*Se+3*de*vt,p.rotation.set((Me?0:_e?-.12:-.303)+vt*.029*Ue(je)+.19*fe-.2*(me.stars||0)+.26*Ne-.19*Se-.092*Ie-.17*F*ot(ue*2.34)+.18*F+.12*De+.047*Fe*Ue(ue*9)+.1*Number(Et)+.031*Number(Yt)*Ue(7*je)-.1*We,Ge+vt*(.11-.08*He)*Ue(je*.71)+.065*fe*Ue(je*1.75)+.18*be,vt*.042*Ue(je*.9)+.17*We+.15*Number(ft)-.105*Number(Et)-.19*Ne-.1*ge-.14*De+.19*ie*Ue(4*B)),K.visible=!_e,K.rotation.x=vt*(.117-.085*He)*Ue(je*1.3-.4)-.092*ln+.16*He,K.rotation.z=vt*.047*Ue(je)+.16*We+.086*ln-.31*He+.08*Se+.14*ye*Ue(ue*6.3)+.14*ge,K.rotation.y=.13*vt*Ue(je*.72)+.14*we+.19*F*Ue(ue*4)-.32*He,U.visible=!cn&&Se<.65,U.scale.set(Ci?1.1:1,Yt?.79:1,1),Q.visible=cn||Yt||Se>.65,Q.position.y=cn||Se>.65?534:504,Q.scale.set(cn?.77:1,cn?.94:Se>.65?Se:.37+.33*(1+Ue(B*16+Ue(B*5))),1),ce.visible=Yt;let or=me.grip>.12&&!_e;for(let Le of v)Le.visible=!or;T.visible=or,x.visible=or;for(let[Le,Ke]of W)Ke.visible=Le===me.prop;let $t=4*Xt*vt+22*We+28*Te+22*fe+96*Ie;if(T.position.y=$t,x.position.set(0,289+$t+he*112+156*Ue(he*ct),335+he*176+20*fe+103*Ie),x.rotation.x=-.24*Ue(he*ct)-.17*fe-.29*Ie,x.scale.setScalar(Math.max(.001,me.grip*(1-.48*he)*(1-Xi((he-.88)/.12)))),L.scale.x=1.02-Qe*.26-X*.6+.13*He,l.children.forEach(Le=>{Le.form?.mode===3&&(Le.visible=!_e)}),me.peek!=null){let Le=me.peek,Ke=Xi((Le-.12)/1.12)*(1-Xi((Le-3.01)/1.14)),At=Eo=>Math.exp(-Math.pow((Le-Eo)/.108,2)),si=At(1.72)+At(2.2),uc=4.1,fc=-.82,pc=uc*ot(.441)-fc*Ue(.441);if(l.position.lerp(new V(-pc*Ue(ve),fc*ot(.441)+uc*Ue(.441)-1.45,pc*ot(ve)),Ke),l.rotation.y+=Math.atan2(Ue(-ve-l.rotation.y),ot(-ve-l.rotation.y))*Ke,l.scale.setScalar(1+Ke*1.16),d.rotation.x=-.25*Ke,d.position.y+=Ke*(.04*si-.24+.028*Ue(5*Le)),p.rotation.y*=1-Ke,p.rotation.z+=Ke*(.1+.065*Ue(4*Le)),p.rotation.x+=.09*Ke,L.visible=Ke<.06,Ke>.28){T.visible=x.visible=!1;for(let Eo of v)Eo.visible=!0}let Ri=v[1],Or=Xi((Le-.88)/.54)*(1-Xi((Le-2.42)/.52));Ri.rotation.x+=(-2.52+.92*si-Ri.rotation.x)*Or,Ri.rotation.z+=(.88+.12*si-Ri.rotation.z)*Or,Ri.position.z+=Or*(30+25*si),Ri.scale.y+=.28*Or+.16*si}else l.scale.setScalar(1),d.rotation.x=0;return me}return{scene:l,unit:f,tick:ae,joints:h,attach:J,anchor(B){return S.set(0,312,0).applyMatrix4(p.matrixWorld).applyMatrix4(s),{front:o.elements[2]*l.position.x+o.elements[10]*l.position.z>.22,x:.5+S.x/B,y:.5-S.y/B*852/736,r:1.03/B,h:1.31/B}}}}var ct,Ue,ot,Yn,ol,rl,V1,Ps,Xn,sl,it,Ar,Xi,Ls=hn(()=>{Bt();ct=Math.PI,{sin:Ue,cos:ot,abs:Yn,pow:ol}=Math,rl=16755142,V1=16741538,Ps=16770444,Xn=1060458,sl=(r,e)=>Math.sign(r)*ol(Yn(r),e),it=r=>Math.max(0,Math.min(r,1)),Ar=(r,e,t,n=t)=>Math.exp(-((r/t)**2+(e/n)**2)),Xi=r=>(r=it(r),r*r*(3-2*r))});function tn(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),h=Math.PI/4;Hr.copy(e),Hr[n]=0,Hr.normalize();let c=.5*o/(o+a),l=1-Hr.angleTo(r)/h;return Math.sign(Hr[t])===1?l*c:a/(o+a)+c+c*(1-l)}var Hr,$n,ks=hn(()=>{Bt();Hr=new V;$n=class r extends Rn{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,m=new V,x=.5/o;for(let g=0,T=0;g<d.length;g+=3,T+=2)switch(h.fromArray(d,g),c.copy(h),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[g+0]=l.x*Math.sign(h.x)+c.x*s,d[g+1]=l.y*Math.sign(h.y)+c.y*s,d[g+2]=l.z*Math.sign(h.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[T+0]=tn(m,c,"z","y",s,n),f[T+1]=1-tn(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[T+0]=1-tn(m,c,"z","y",s,n),f[T+1]=1-tn(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[T+0]=1-tn(m,c,"x","z",s,e),f[T+1]=tn(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[T+0]=1-tn(m,c,"x","z",s,e),f[T+1]=1-tn(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[T+0]=1-tn(m,c,"x","y",s,e),f[T+1]=1-tn(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[T+0]=tn(m,c,"x","y",s,e),f[T+1]=1-tn(m,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}}});function Dl(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,h=new at,c=0;for(let l=0;l<r.length;++l){let d=r[l],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,f,l),c+=f}}if(t){let l=0,d=[];for(let u=0;u<r.length;++u){let f=r[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+l);l+=r[u].attributes.position.count}h.setIndex(d)}for(let l in s){let d=kl(s[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;h.setAttribute(l,d)}for(let l in o){let d=o[l][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[l]=[];for(let u=0;u<d;++u){let f=[];for(let m=0;m<o[l].length;++m)f.push(o[l][m][u]);let p=kl(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;h.morphAttributes[l].push(p)}}return h}function kl(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let l=r[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let o=new e(s),a=new Ut(o,t,n),h=0;for(let c=0;c<r.length;++c){let l=r[c];if(l.isInterleavedBufferAttribute){let d=h/t;for(let u=0,f=l.count;u<f;u++)for(let p=0;p<t;p++){let m=l.getComponent(u,p);a.setComponent(u+d,p,m)}}else o.set(l.array,h);h+=l.count*t}return i!==void 0&&(a.gpuType=i),a}var Nl=hn(()=>{Bt()});function Fl(r,e){if(r===1)return Da;let t=(r-1)/2,n=e===1?[[.095,-.57,0],[0,0,0],[0,0,0]]:[[.121,-.806,.586],[-.069,-.567,0],[.231,-.644,-.616]];return Da.map((i,s)=>i.map((o,a)=>o+(n[s][a]-o)*t))}function Ol(r){let n=(f,p)=>{let m=p<=1?p:2-p;return[f*m,(.064+(p<=1?.066:-.066))*Pt(ka*m),.009*Pt(p*ka)]},i=f=>{let p=[],m=0,x;for(let g=0;g<=160;g++){let T=n(f,g/80);x&&(m+=Math.hypot(...T.map((v,y)=>v-x[y]))),p.push({p:T,length:m}),x=T}return{list:p,length:m}},s=.4,o=.9;for(let f=0;f<22;f++){let p=(s+o)/2;i(p).length<v0*r?s=p:o=p}let a=(s+o)/2,{length:h,list:c}=i(a),l=Math.round(h/.055),d=1,u=Array.from({length:l},(f,p)=>{let m=(p+.5)*h/l;for(;c[d].length<m;)d++;let x=c[d-1],g=c[d],T=(m-x.length)/(g.length-x.length);return x.p.map((v,y)=>v+(g.p[y]-v)*T)});return{d:a,length:h,beads:u,base:r===1.25?.865:.762}}function qs(r,e,t,n,i,s){r.v+=nn*(n-e*Pt(r.q)-t*r.v),r.q+=nn*r.v,(r.q<i||r.q>s)&&(r.q=xi(r.q,i,s),r.v*=-.18)}var Pt,St,Ul,Ws,vi,ka,xi,nn,Mn,g0,Da,zl,v0,kr,x0,Bl,M0,Xs,Na=hn(()=>{({sin:Pt,cos:St,atan2:Ul,max:Ws,min:vi,PI:ka}=Math),xi=(r,e,t)=>Ws(e,vi(t,r)),nn=1/120,Mn=13*ka/180,g0=Array.from({length:3},()=>[.188,.28,.184]),Da=[[.044,-.389,.193],[-.132,-.223,0],[.056,-.244,-.223]];zl=[-.055,.052,-.093],v0=1.1107026633;kr={1.25:Ol(1.25),1.5:Ol(1.5)},x0=()=>({q:0,v:0}),Bl=[1.12,.94,.69];M0=[[1,.004,.084,1],[.84,-.01,.073,1.08],[1.35,.017,.1,.94]],Xs=class{constructor(){this.mode="natural",this.loads=[],this.axes=Array.from({length:5},x0),this.rest()}rest(){for(let e of this.axes)e.q=e.v=0;this.lag=this.t=this.speed=this.lift=this.dx=this.dy=0,this.moving=!1}configure(e,t,n){if(this.mounts===e&&this.finish===n&&this.preset===this.mode)return;this.mounts=e,this.finish=n,this.preset=this.mode;let i=this.mode==="light";this.loads=e.map(({body:s,hinge:o,slot:a},h)=>{let[c,l,d,u]=M0[(n+h)%3],f=s.position.clone();f.x+=.019*t,f.y-=(.007+l)*t;let p=f.length(),m=p+(d*t)**2/p;f.applyQuaternion(o.quaternion).add(o.position);let x=f.z/m,g=o.position.y;return{gravity:(i?40:30)/m+16/(c*m),damping:(i?5.6:3.55)*u/Math.sqrt(c),tangent:.076+.405*x,lift:.14+a*.08,arm:(.33-g)*.58,depth:.18*x,gain:i?.6:1,limit:i?.195:.28}})}push(e,t=0){this.dx+=xi(e,-.68,.68),this.dy+=xi(t,-.28,.28),this.moving=!0,this.t=0}advance(e,t,n,i=1){if(!this.moving)return;this.lag+=xi(e,0,.1);let s=Math.floor(this.lag/nn+1e-8);if(!s)return;let o=xi(this.dx/(s*nn),-9,9),a=xi(this.dy/(s*nn),-4,4);this.dx=this.dy=0;let h=Fl(i,t),c=1+.18*(i-1),{d:l}=kr[n],d=Bl.slice(0,t).reduce((m,x)=>m+x,0),[u,f,...p]=this.axes;for(let m=0;m<s;m++){let x=(o-this.speed)*21,g=(a-this.lift)*23;this.speed+=x*nn,this.lift+=g*nn;let T=52/l/c,v=-.2*x+.42*g+.105*this.speed**2,y=u.v,H=f.v;qs(u,T,5.5-.35*d,v/c,-.1,.175),qs(f,44/l/c,5.1,-.31*x/c,-.33,.33);for(let _=0;_<t;_++){let S=this.loads[_];if(S&&this.mode!=="classic"){let b=-S.tangent*x+S.lift*g-S.arm*(u.v-y)/nn-S.depth*(f.v-H)/nn;qs(p[_],S.gravity,S.damping,S.gain*b/c,-S.limit,S.limit);continue}let M=Bl[_];qs(p[_],39/-h[_][1],5.9/M,(-.205*x-.48*(u.v-y)/nn+.065*g)/(M*c),-.34,.34)}this.t+=nn}this.lag-=s*nn,(this.t>3.25||this.t>.27&&this.axes.every(m=>Math.abs(m.q)<.002&&Math.abs(m.v)<.02))&&this.rest()}pose(e,t,n,i=1){let[s,o,...a]=this.axes,{base:h,d:c}=kr[t],l=Ul(Pt(Mn)*St(e),St(Mn)),d=-Ul(Pt(Mn)*Pt(e),St(Mn)),u=a.map((g,T)=>l+g.q),f=h+.037+.115*(l-Mn)+s.q,p=o.q;if(i>1&&n){let g=Fl(i,n);f=xi(f+.022*(i-1),.72,1.01);let T=.58+c*Pt(f)*St(p),v=1.197-c*St(f)-.036,y=2;for(let H=0;H<n;H++){let[_,S]=g[H],M=.09*i+.022,b=w=>T+_*St(w)-S*Pt(w)-M-1.023,E=u[H];for(let w=0;w<6&&b(E)<0;w++)E+=vi(.2,-b(E)/(-S*.77));u[H]=E,y=vi(y,b(E))}return{a:f,b:p,angles:u,pitch:d,gap:y,x:T,y:v}}n&&t===1.5&&(f=vi(f,.799+.23*(1-St(e))));let m=g=>Math.sqrt(Ws(0,1-(g/1.177)**2))*(1-.148*g/1.177);function x(){let g=10,T=.58+c*Pt(f)*St(p),v=1.197-c*St(f)-.036;g=vi(g,T-.061-m(Ws(0,v-.064)));for(let y=0;y<n;y++){let[H,_]=Da[y],[S,M]=g0[y],b=u[y]+zl[y],E=H*St(u[y])-_*Pt(u[y])-Math.abs(St(b))*S/2-Math.abs(Pt(b))*M/2,w=v+H*Pt(u[y])+_*St(u[y])-Math.abs(Pt(b))*S/2-Math.abs(St(b))*M/2-.018;g=vi(g,T+E-m(Ws(0,w))-.015)}return g}for(let g=0;g<5;g++){let T=x();if(T>=-.024)break;f+=vi(.125,(-T-.024)/(.75*c))}return{a:f,b:p,angles:u,pitch:d,gap:x()+.024,x:.58+c*Pt(f)*St(p),y:1.197-c*St(f)-.036}}}});var ab,cb,lb,hb,db,ub,fb,Vl=hn(()=>{Ls();({sin:ab,cos:cb,PI:lb,abs:hb,min:db,max:ub,exp:fb}=Math)});function Gl(r,e,t){let n=kr[r].length,i=kr[r].beads.length,s=t===2,o=[0,.946,.815,.883,.946][e]+(t===3?.075:t===2?-.014:-.045),a=t===3?-.36:s?-.53:-.27,h=Fa(Ys(o),-Ua(o),0),c=Fa(Ua(o)*Ys(a),Ys(o)*Ys(a),Ua(a)),l=(s?.373:t===3?.305:.381)*r/1.5;class d extends Rt{constructor(v){super(),this.end=h.clone().multiplyScalar(v),this.arcLengthDivisions=768}getPoint(v,y=Fa()){let H=1-Math.abs(1-2*v),_=1-H,S=H*(H*(3-2*H)+1.17*_*_),M=3*H*_*(H+.56*_)*(v<.5?-1:1);return y.copy(this.end).multiplyScalar(S).addScaledVector(c,l*M)}}let u=.18,f=n/2;for(let T=0;T<23;T++){let v=(u+f)/2;new d(v).getLength()<n?u=v:f=v}let p=new d((u+f)/2),m=Array.from({length:i},(T,v)=>p.getPointAt((.5+v/i)%1));return{line:p,balls:m,at:T=>m[(i+3*T)%i],tangent:T=>p.getTangentAt(.5+3*T/i)}}var Mb,Ys,Ua,yb,bb,_b,Fa,Ji,ql=hn(()=>{Bt();Vl();Na();({PI:Mb,sin:Ys,cos:Ua,max:yb,min:bb}=Math),_b=new Ft(.024,16,12),Fa=(...r)=>new V(...r);Ji=[[0,1.012,1.087,1.175],[.2,1.005,1.08,1.176],[.4,1.055,1.146,1.267],[.6,1.157,1.239,1.36],[.8,1.301,1.366,1.454],[1,1.473,1.534,1.607]]});function ji(r,e,t,n=y0){let i=new qi(e,null);return i.userData=n,i.position.copy(t),r.add(i),i}function Oa(r,e,t,n,i,s,o,a){let h=ji(r,new Sr(t,n,10,40).scale(1,o,1),e,a);return h.rotation.set(0,i,s),h}function b0(r){let e=[],t=new Set,n=[];for(let i of r){let s=i.geometry.attributes.position;for(let o=0;o<s.count;o++)n.push(xt().fromBufferAttribute(s,o))}for(let i=0;i<150;i++){let s=i*2.399963,o=1-2*(i+.5)/150,a=Math.sqrt(1-o*o),h=xt(a*Math.cos(s),o,a*Math.sin(s)),c=-1/0,l;for(let d of n){let u=h.dot(d);u>c&&(c=u,l=d)}t.has(l)||(t.add(l),e.push(l))}return e}function Wl(r){let e=new st,t=new st,n=new st,i=new Xs,s=r.length;Oa(e,xt(.457,1.065,.008),.069,.028,.25,0,1,{color:[.36,.83,.96,.73],metal:.25,rough:.15}),Oa(e,xt(.527,1.128,.009),.057,.012,.88,-.69,1.55),e.add(t),t.position.set(.58,1.197,0),t.add(n),ji(t,new $n(.075,.049,.05,3,.019),xt(.017,.005,0)).rotation.z=.25;let{line:o,balls:a}=Gl(1.5,4,s),h=s===1?[0]:s===2?[1,-1]:[1,0,-1],c=s===1?[0]:s===2?[.65,-.55]:[.81,0,-.65],l=1/a.length;ji(n,new en(o,144,.0075,10),xt());let d=new Ft(.024,14,10),u=h.map((g,T)=>.5+g*(s===2?4:3)*l+(r[T].mount.chainEndEyeCenter?0:.5*l));ji(n,Dl(a.map((g,T)=>{let v=.5+T*l;for(let y of u)Math.abs(v-y-Math.round(v-y))<.51*l&&!r[u.indexOf(y)].mount.chainEndEyeCenter&&(v+=Math.sign(v-y-Math.round(v-y))*.003);return d.clone().translate(...o.getPointAt(v%1).toArray())})),xt());let f=r.map(({mount:g,parts:T,sku:v},y)=>{let H=h[y],_=u[y],S=new st,M=new st,b=new st;S.position.copy(o.getPointAt(_)),n.add(S),S.add(M),M.add(b);let E=g.bodyToStudy,w=xt(...g.chainEndEyeAxis||g.eyeAxis),C=xt(...g.chainEndEyeCenter||g.eye);b.scale.setScalar(E),b.position.copy(C).multiplyScalar(-E);let A=T.filter(K=>K.name==="Body");for(let K of T)(K.name!=="JumpRing"||g.chainEndEyeCenter)&&ji(b,K.geometry,xt(),K.material);let R=!g.chainEndEyeCenter;R?M.position.y=-(g.innerRadius*E-.008):(Oa(M,xt(),96e-5*E,23e-5*E,0,0,1).quaternion.setFromUnitVectors(xt(0,0,1),w),M.position.y=-.054,ji(M,new Ft(.014,12,8).scale(1,1.42,1),xt(0,.025,0)));let N=new vn;for(let K of A)K.geometry.computeBoundingBox(),N.union(K.geometry.boundingBox);let L=(g.bodyCOM?xt(...g.bodyCOM):N.getCenter(xt())).sub(C).multiplyScalar(E),U=R?-Math.atan2(L.x,-L.y):0,P=o.getTangentAt(_),I=R?Math.atan2(P.x,P.z)-Math.atan2(w.x,w.z):0,Z={10:[.6,0],11:[.6,0],12:[.6,0],13:[.74,0],14:[.26,.93],15:[.74,.62],16:[.43,.34],18:[-.72,-.34],20:[.74,0],21:[.6,0],23:[.89,.34],24:[.43,.62],25:[.43,0],26:[.6,0],28:[.6,0]}[v.slice(3)]||[.24,0],z=v==="AC-15"?.71*H:v==="AC-18"&&!H?1.1:v==="AC-24"&&!H?.4:0,G=(R?I:v==="AC-18"?.46:0)+(s===1?Z[1]:z),q=s===1?Z[0]:v==="AC-24"&&H<0?-.25:c[y];return S.rotation.set(-q,G,0,"XYZ"),{sku:v,slot:H,hinge:S,g:M,body:b,lean:q,yaw:G,center:U,com:L,axis:w,pivot:C,seat:_,weight:v==="AC-12"?2:v==="AC-11"?1:0,points:b0(A),anchor:S.position.clone(),direct:R}});i.configure(f.map(g=>({...g,body:{position:g.com.clone().add(xt(-.057,.021,0))}})),3,0);for(let[g,T]of f.entries()){let v=i.loads[g];v.damping*=T.weight===2?.95:T.weight===1?1.12:1,v.gravity*=1-.035*T.weight}let p=xt();function m(g,T){g.body.updateWorldMatrix(!0,!1);let v=g.body.matrixWorld,y=Math.cos(T),H=Math.sin(T),_=[1/0,1/0,1/0,1/0,1/0],S=v.elements[14]-v.elements[6]*.015<0?-1:1,M=0,b=0;for(let E of g.points){let{x:w,y:C,z:A}=p.copy(E).applyMatrix4(v),R=A*S;_[0]=Math.min(_[0],w-Ji[0][1]),_[1]=Math.min(_[1],w+.4*C-Ji[2][1]),_[2]=Math.min(_[2],w+.6*R-Ji[0][2]),_[3]=Math.min(_[3],w+.4*C+.6*R-Ji[2][2]),_[4]=Math.min(_[4],w+R-Ji[0][3]);let N=y*w+H*A;M=Math.max(M,Math.abs(.97437*N+.22495*(C-.23))),b=Math.max(b,.22495*N-.97437*(C-.23))}return{gap:Math.max(..._),extent:M,bottom:b}}function x(g){let T=Math.atan2(Math.sin(Mn)*Math.cos(g),Math.cos(Mn));t.rotation.y=$s(i.axes[1].q,-.19,.19);let v=$s(i.axes[0].q+.115*(T-Mn),-.055,s===1?.045:.076);n.rotation.z=v;for(let[y,H]of f.entries()){let _=$s(i.axes[y+2].q,-.14,.14);H.hinge.rotation.set(-H.lean,H.yaw,0,"XYZ"),H.g.rotation.z=H.center+.14+.48*T-v*.88+_,s===3&&H.slot===0&&(H.g.rotation.z+=.1);let S=m(H,g);for(let M=0;M<13&&S.gap<.009;M++)H.g.rotation.z+=$s((.013-S.gap)*1.9,.012,.135),S=m(H,g);H.result=S}e.updateMatrixWorld(!0)}return{frame:e,rig:i,drops:f,pose:x}}var xt,$s,y0,Xl=hn(()=>{Bt();ks();Nl();Na();ql();xt=(...r)=>new V(...r),$s=(r,e,t)=>Math.max(e,Math.min(r,t)),y0={color:[.88,.91,.96,1],metal:1,rough:.23}});async function Yl(r,e){let t=new DataView(e),n=t.getUint32(12,!0);if(t.getUint32(0,!0)!==1179937895||t.getUint32(4,!0)!==2||t.getUint32(8,!0)!==e.byteLength)throw Error("Invalid GLB");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n))),s=28+n;if(i.extras?.sku!==r||!i.extras.mount||i.buffers.length!==1||i.buffers[0].uri)throw Error("Unexpected SKU");function o(l){let d=i.bufferViews[l];if(d.buffer||d.byteStride)throw Error("Unexpected view");return[s+(d.byteOffset||0),d.byteLength]}function a(l){let d=i.accessors[l],u={SCALAR:1,VEC2:2,VEC3:3}[d.type],f={5123:Uint16Array,5126:Float32Array}[d.componentType];if(!f||!u)throw Error("Unexpected attribute");return new Ut(new f(e,o(d.bufferView)[0]+(d.byteOffset||0),d.count*u),u)}let h=await Promise.all((i.images||[]).map(async l=>{if(l.uri||l.mimeType!=="image/png")throw Error("Embedded PNG only");let d=new Image,u=new Uint8Array(e,...o(l.bufferView)),f="";for(let p=0;p<u.length;p+=8192)f+=String.fromCharCode(...u.subarray(p,p+8192));return await new Promise((p,m)=>{d.onload=p,d.onerror=()=>m(Error("Invalid embedded print")),d.src="data:image/png;base64,"+btoa(f)}),d})),c=[];for(let l of i.nodes)if(l.mesh!==void 0){if(l.matrix||l.translation||l.rotation||l.scale)throw Error("Review anchor transform");for(let d of i.meshes[l.mesh].primitives){let u=new at,f=d.attributes;u.setAttribute("position",a(f.POSITION)),u.setAttribute("normal",a(f.NORMAL)),f.TEXCOORD_0!==void 0&&u.setAttribute("uv",a(f.TEXCOORD_0)),u.setIndex(a(d.indices));let p=i.materials[d.material],m=p.pbrMetallicRoughness,x=m.baseColorTexture,T={color:(m.baseColorFactor||[1,1,1,1]).map((v,y)=>y===3?v:Math.pow(v,1/2.2)),metal:m.metallicFactor??1,rough:m.roughnessFactor??1,image:x&&h[i.textures[x.index].source],pearl:!!p.extensions?.KHR_materials_iridescence,soft:!!p.extensions?.KHR_materials_sheen};c.push({name:l.name,geometry:u,material:T})}}if(!c.some(l=>l.name==="Body"))throw Error("Missing body");return{sku:r,parts:c,mount:i.extras.mount}}var $l=hn(()=>{Bt()});var Kl={};hu(Kl,{studio:()=>_0});function _0({gl:r,W:e,program:t,a:n,b:i,output:s,transfer:o,pressPose:a}){let h=r.createProgram(),c={},l=new Map,d=new Oe,u=new Oe;function f(C,A){let R=r.createShader(C);if(r.shaderSource(R,`#version 300 es
precision highp float;
`+A),r.compileShader(R),!r.getShaderParameter(R,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(R));r.attachShader(h,R),r.deleteShader(R)}if(f(r.VERTEX_SHADER,`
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
 }`),r.linkProgram(h),!r.getProgramParameter(h,r.LINK_STATUS))throw Error(r.getProgramInfoLog(h));for(let C of["world","normal","lean","turn","shift","pigment","surface","printOn","printTex"])c[C]=r.getUniformLocation(h,C);let p=r.createFramebuffer(),m=r.createRenderbuffer();r.bindRenderbuffer(r.RENDERBUFFER,m),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT24,e,e),r.bindFramebuffer(r.FRAMEBUFFER,p),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i.tex,0),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,m);let x=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;if(r.bindFramebuffer(r.FRAMEBUFFER,null),!x)throw Error("Incomplete overlay");let g={fb:p};function T(C){let A=C.geometry,R=r.createVertexArray(),N=[];r.bindVertexArray(R);function L(z,G){let q=r.createBuffer();N.push(q),r.bindBuffer(z,q),r.bufferData(z,G.array,r.STATIC_DRAW)}for(let[z,G]of[A.attributes.position,A.attributes.normal,A.attributes.uv].entries())G&&(L(r.ARRAY_BUFFER,G),r.vertexAttribPointer(z,G.itemSize,r.FLOAT,!1,0,0),r.enableVertexAttribArray(z));A.index||A.setIndex(Array.from({length:A.attributes.position.count},(z,G)=>G)),L(r.ELEMENT_ARRAY_BUFFER,A.index);let U,{image:P}=C.userData;P&&(U=r.createTexture(),r.bindTexture(r.TEXTURE_2D,U),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,P),r.generateMipmap(r.TEXTURE_2D));let I=A.index.array instanceof Uint32Array?r.UNSIGNED_INT:r.UNSIGNED_SHORT,Z={vao:R,buffers:N,tex:U,type:I,count:A.index.count};return l.set(A,Z),Z}let v=new Map,y,H,_,S;function M(){y?.rig.rest(),H=_=S=null}function b(){for(let C of l.values())r.deleteVertexArray(C.vao),C.buffers.forEach(A=>r.deleteBuffer(A)),C.tex&&r.deleteTexture(C.tex);l.clear()}async function E(C){let A=await Promise.all(C.filter(Boolean).map(async N=>{if(v.has(N))return v.get(N);let L=await fetch(new URL("./models/"+N+".glb",import.meta.url));if(!L.ok)throw Error(N);return Yl(N,await L.arrayBuffer())})),R=Wl(A);return v=new Map(A.map(N=>[N.sku,N])),R}function w(C,A,R,N,L){let U=performance.now(),P=C.rig;y!==C&&(b(),M(),y=C);let I=a(N),Z=I?.[3]||0,z=[R,...I||[]].join(",");if(H!=null&&!L&&U-_<450){let Y=Math.atan2(Math.sin(R-H),Math.cos(R-H));if((Y||Z!==S?.finger)&&P.push(Y,(Z-(S?.finger||0))*5),!P.moving&&S?.signature===z){_=U;return}P.advance((U-_)/1e3,C.drops.length,1.5,3)}else{if(!P.moving&&S?.signature===z)return;P.rest()}H=R,_=U,S={signature:z,finger:Z},C.pose(R);let G=Math.cos(R),q=Math.sin(R),K=Math.round(e*.216*G),D=-Math.round(e*.105);try{let re=function(ee){let Q=l.get(ee.geometry)||T(ee),ce=ee.userData;r.bindVertexArray(Q.vao),r.uniform4fv(c.pigment,ce.color),r.uniform4f(c.surface,ce.metal,ce.rough,+!!ce.pearl,+!!ce.soft),r.uniform1i(c.printOn,+!!Q.tex),Q.tex&&r.bindTexture(r.TEXTURE_2D,Q.tex),r.uniformMatrix4fv(c.world,!1,ee.matrixWorld.elements),r.uniformMatrix3fv(c.normal,!1,d.getNormalMatrix(ee.matrixWorld).elements);let le=()=>r.drawElements(r.TRIANGLES,Q.count,Q.type,0);ce.color[3]>=1?le():(r.colorMask(!1,!1,!1,!1),le(),r.colorMask(!0,!0,!0,!0),r.depthFunc(r.EQUAL),r.enable(r.BLEND),r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA),le(),r.disable(r.BLEND),r.depthFunc(r.LESS))};r.bindFramebuffer(r.FRAMEBUFFER,p),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.bindFramebuffer(r.READ_FRAMEBUFFER,n.fb),r.blitFramebuffer(0,0,e,e,-K,-D,e-K,e-D,r.DEPTH_BUFFER_BIT,r.NEAREST),r.bindFramebuffer(r.FRAMEBUFFER,p),r.useProgram(h),r.uniformMatrix3fv(c.lean,!1,(I?u.fromArray(I):u.identity()).elements),r.uniform2f(c.turn,G,q),r.uniform2f(c.shift,3*K/e,3*D/e),r.activeTexture(r.TEXTURE4),r.uniform1i(c.printTex,4);let Y=[];C.frame.traverseVisible(ee=>{if(ee.isMesh)if(ee.userData.color[3]>=1)re(ee);else{let Q=ee.matrixWorld.elements;Y.push({m:ee,z:Q[14]*G-Q[12]*q})}}),Y.sort((ee,Q)=>ee.z-Q.z).forEach(ee=>re(ee.m)),o(g,null),A.width!==e&&(A.width=A.height=e);let $=A.getContext("2d");$.clearRect(0,0,e,e),$.drawImage(s,0,0),A.dataset.shift=K*100/e,A.style.transform="translate("+K*100/e+"%,"+-100*D/e+"%)",A.dataset.dy=-100*D/e}finally{r.disable(r.BLEND),r.depthFunc(r.LESS),r.colorMask(!0,!0,!0,!0),r.bindVertexArray(null),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,i.tex),r.bindFramebuffer(r.FRAMEBUFFER,null),r.useProgram(t)}}return{load:E,project:w,pause:M,clear(){M(),b(),v.clear(),y=null}}}var Jl=hn(()=>{Bt();Xl();$l()});var du=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}),wn=(r=Date.now())=>du.format(r);function Ao(r,e=wn()){return Math.max(0,3-r.filter(t=>t.date.slice(0,7)===e.slice(0,7)).length)}function mc(r,e,t=wn()){return!Ao(r.added,t)||r.added.some(n=>n.id===e.id)?!1:(r.added.unshift({...e,date:t}),!0)}function gc(r,e=wn()){return Math.max(0,Math.round((Date.parse(e)-Date.parse(r.date))/864e5))}var ar=[{id:"lake",name:"Nebula",date:"2026-12-25",stamp:"A",title:"またキャンプに行こうね",body:"湖のそばで、夕焼けが星空に変わるまで、みんなで火を囲んだにゃ。",note:"次は、あったかいココアも持っていこう。",photo:"湖のほとりで",statue:!0,likes:2,replies:[["モコ","伝言","次は私がマシュマロを持っていくね。"],["ソラ","ペットの感想","ぼくも焼いてみたいな。"]]},{id:"paper",name:"モコ",date:"2026-11-15",stamp:"C",title:"朝の湖から",body:`富士五湖のひとつ、西湖のほとりで朝いちばんに目が覚めたよ。

水が鏡みたいに静かで、向こうの山がもうひとつ、湖の中にあったの。今度はみんなにも見せたいな。`,likes:1},{id:"fire",name:"ソラ",date:"2026-09-19",stamp:"D",title:"マシュマロ、焼けたよ",body:"焦がさずに焼くコツは、ちょっと火から離すこと。外はカリッと、中はとろとろ！",likes:3},{id:"telescope",name:"ルナ",date:"2025-12-12",stamp:"A",title:"冬の星座をさがして",body:"帰り道に見つけた、きれいに並んだ三つの星。みんなの家からも見えてるかな。",likes:2},{id:"boat",name:"モコ",date:"2025-05-05",stamp:"C",title:"紙の舟と、こいのぼり",body:"色紙の裏にみんなで名前を書いて、一せいに浮かべたよ。いちばん遠くまで行ったのは黄色の舟。",likes:1}];function vc(r){let e=r.trim().replace(/[。！!]+$/u,"");if(e==="湖でキャンプをしてきたよ。夜空がきれいだった")return{title:"湖のほとりの星空",body:"湖でキャンプをしてきたんだって。夜空がとってもきれいだったって聞いて、ぼくも窓から空を見上げたにゃ。"};let t=[[/キャンプ|テント/,"焚き火のそばから","ぼくも今度は、みんなと星を数えたいにゃ。"],[/本を|読書|小説/,"今日の一冊","次に会ったら、好きなところを教えてほしいにゃ。"],[/散歩|公園|歩い/,"お散歩だより","ぼくも一緒に歩いてみたいにゃ。"],[/食べ|料理|ごはん/,"おいしい便り","どんな香りがしたのか、気になるにゃ。"]],[,n,i]=t.find(([s])=>s.test(e))||[null,"みんなに届けたいこと","みんなにも聞いてほしくて、ぼくが届けに来たにゃ。"];return{title:n,body:"「"+e+"」って、聞いたよ。"+i}}function xc(r,e,t=650){let n,i,s,o=!1;function a(){i=s=void 0}function h(){o=!0,cancelAnimationFrame(n);for(let d of c)window.removeEventListener(d,a,!0)}let c=["visibilitychange","pagehide","blur","resize","scroll","pointercancel"];for(let d of c)window.addEventListener(d,a,!0);function l(d){if(o)return;let u=r();if(u===null){h();return}if((!u||d-s>150)&&a(),u&&(i??=d,s=d,d-i>=t)){h(),e();return}n=requestAnimationFrame(l)}return n=requestAnimationFrame(l),h}Bt();var jc=4.96,It=(r,e,t)=>r+(e-r)*t;function Zt(r,e,t){let n=Math.min(1,Math.max(0,(r-e)/(t-e)));return n*n*(3-2*n)}var Xc=r=>({clock:r,face:"neutral",action:"idle",speed:0,stride:0,prop:"none",grip:0,focus:0,offer:0,release:0,read:0,blink:!1,headTurn:0,rest:r,sink:0,lean:0,reach:0,tail:0,pitch:0,tilt:0,ear:0});function I1(r,e){let t=e==="A",n=(x,g)=>Zt(r,x,g),i=(x,g,T,v)=>n(x,g)-n(T,v),s=Xc(r+.42),o=Xc(r+1.3),a=n(2.6,4.48),h=i(1.51,2.02,2.94,3.55),c=n(6.04,7.1),l=Math.max(0,Math.min(1,(r-1.97)/2.16)),d=.16,u=(l<d?l*l/(2*d):l>1-d?1-d-(1-l)**2/(2*d):l-d/2)/(1-d),f=Math.min(l/d,(1-l)/d,1),p=2.95*.75/2/Math.SQRT2;if(s.x=It(2.63,p,u)+.26*n(5.55,6.09),s.z=It(-3.88,-p,u)-1.94*(1-n(1.71,2.44))-.26*n(5.55,6.09),s.yaw=-.53-.21*n(3.72,4.28)+.45*n(5.48,6.23),o.x=-p,o.z=p,o.yaw=.57+1.74*n(1.64,2.68)-1.44*n(5.35,6.22),s.speed=f,s.stride=u*10*Math.PI,s.sink=.045*i(3.97,4.14,4.16,4.4)+.052*i(4.28,4.45,4.47,4.73),s.grip=1-n(5.15,5.53),s.reach=i(4.29,4.79,5.13,5.5),s.offer=s.reach,s.lean=.13*s.reach,s.pitch=.14*i(4.12,4.56,4.78,5.05)+.21*i(5.29,5.6,5.64,5.94),s.headTurn=.53*i(3.39,4.32,5.26,5.97)+.21*i(2.24,2.85,3.77,4.33)+.12*n(5.53,6.22),s.ear=.18*i(3.8,4.07,4.2,4.37),s.tail=.21*i(5.22,5.67,6.01,6.47),s.blink=r>3.49&&r<3.59,s.face=r>5.25?"happy":"neutral",o.ear=.24*i(1.24,1.45,1.66,2.09)+.13*i(5.13,5.42,5.59,5.79),o.headTurn=-.55*i(2.37,3.23,5.31,5.76)+.68*i(1.33,1.77,2.03,2.65)-.38*i(5.23,5.67,5.95,6.37),o.pitch=.26*i(4.04,4.61,5.23,5.55)+.28*i(5.62,6.04,6.19,6.46),o.tilt=.15*i(1.4,1.86,2.13,2.65)-.11*i(5.5,5.97,6.19,6.51),o.sink=.047*i(4.81,5.08,5.14,5.46),o.tail=.15*Math.sin(r*4)*i(1.5,2.3,5.85,6.53),o.grip=i(4.28,4.63,6.5,6.93),o.reach=i(4.45,4.84,5.08,5.6),o.offer=o.reach,o.lean=.13*o.reach,o.face=r<1.52?"neutral":r<2.01?"surprise":r<4.52?"curious":r>5.86?"happy":"neutral",o.blink=r>3.71&&r<3.82,!t){let x=i(5.38,5.98,6.68,7.19);s.headTurn+=.19*x,s.pitch+=.21*x,o.pitch+=.14*x,o.tilt-=.09*x,s.face=r>5.35&&r<6.7?"curious":s.face,r>6.12&&(o.face="curious")}let m=n(4.76,5.16);return{a:s,b:o,guest:r>=1.71,open:h,transfer:m,owner:r<jc?"courier":"receiver",roll:.11*Math.sin(r*10)*f+(t?.13:.055)*Math.sin((r-4.81)*8)*i(4.41,4.78,5.29,5.97),el:It(.41,t?.166:.234,a),span:It(12.84,t?6.96:7.3,a)+(t?0:1.8)*c,cy:It(1.54,1.26,a),cx:.32*(1-a)}}var Z1=Math.PI/4,Wn=2.95*.75/2/Math.SQRT2,Qc={x:-Wn,z:Wn,yaw:.57},P1=[Qc,{x:-1.58,z:1.22,yaw:1.24},{x:-.16,z:1.94,yaw:-.42}],Ha=r=>Math.max(0,Math.min(1,r));function L1({x:r,z:e,yaw:t}){return Number.isFinite(t)&&t>=-.5&&t<=1.55&&r>=-1.62&&r<=-.12&&e>=.74&&e<=2&&Math.hypot(Wn-r,-Wn-e)>=2.12}function Yc(r,e,t){let n=r(Ha(e/t)),i=Math.min(t-1,Math.floor(e)),s=e-i,o=[-1,1].map((a,h)=>{let c=i%2===h,l=p=>{let m=r(Ha(p/t)),x=.22248*a;return{x:m.x+x*Math.cos(m.yaw),z:m.z-x*Math.sin(m.yaw),yaw:m.yaw}},d=l(i-(c?1:0)),u=l(i+(c?1:0)),f=Zt(s,.045,.955);return{x:It(d.x,u.x,f),z:It(d.z,u.z,f),yaw:It(d.yaw,u.yaw,f),y:c?.123*Math.sin(Math.PI*f)**2:0}});return{...n,feet:o,sway:Math.sin(Math.PI*e)*.037,lift:.032*Math.sin(Math.PI*s)**2}}function k1(r,e="after",t=Qc){let n=I1(r,"A");if(e==="before")return n;if(!L1(t))throw Error("No reserved approach");let{a:i,b:s}=n,o=(u,f)=>Zt(r,u,f),a=(u,f,p,m)=>o(u,f)-o(p,m),h=u=>u<=.34?0:u<.52?(u-.34)**2/.36/.57:(u-.43)/.57,c=u=>{let f=Math.min(1,u*14/13);return{x:It(2.63,Wn,h(f)),z:It(-5.65,-Wn,f),yaw:-.55*Zt(f,.31,.55)-.2353981633974483*Zt(f,.77,1)}},l=u=>{let f=Math.min(1,u*6/5);return{x:It(t.x,-Wn,f),z:It(t.z,Wn,f),yaw:It(t.yaw,3*Z1,Zt(f,0,.91))}},d=14*Ha((r-1.76)/2.34);return Object.assign(i,Yc(c,d,14)),Object.assign(s,Yc(l,6*o(1.84,3.37),6)),i.speed=a(1.76,1.99,3.85,4.1),i.stride=d*Math.PI,n.open=a(1.49,2.03,3.42,3.99),n.guest=r>=1.76,s.ear=.27*a(1.52,1.68,1.79,2.07)+.125*a(1.95,2.09,2.19,2.49)+.16*a(5.36,5.54,5.66,5.97),s.tail=.22*a(1.86,2.26,2.59,3.16)-.068*a(2.8,3.32,3.42,3.86)+.18*a(5.51,5.95,6.1,6.55),s.sink=.054*a(1.71,1.92,1.95,2.19)+.042*a(3.25,3.39,3.41,3.63)+.055*a(4.83,5.08,5.12,5.42),s.lean=.06*a(1.77,2.02,2.1,2.52)+.071*a(4.52,4.86,5.05,5.44),s.headTurn=.83*a(1.59,1.9,2.17,2.89)-.56*a(2.45,3.17,5.27,5.65)-.39*a(5.19,5.66,6.01,6.41)-.88*o(5.97,6.52),s.pitch=.14*a(1.56,1.72,1.78,2)-.068*a(2.15,2.62,3.18,3.91)+.32*a(4.16,4.68,5.15,5.5)+.21*a(5.68,5.91,5.98,6.29)+.35*o(6.12,6.51),s.tilt=-.12*a(2.66,3.07,3.24,3.57)+.12*a(1.61,1.86,1.95,2.47)-.092*a(5.27,5.58,5.86,6.3),s.face=r<1.65?"neutral":r<1.97?"surprise":r<3.57?"curious":r>5.81&&r<6.18?"happy":"neutral",s.blink=r>3.58&&r<3.68,i.headTurn=.34*a(2.11,2.71,3.34,3.97)+.48*a(3.38,4.23,5.27,5.67)+.31*a(5.23,5.64,6.01,6.29)+.44*o(5.92,6.31),i.face=r>5.64&&r<6.16?"happy":"neutral",i.lean=.077*a(4.15,4.68,5.03,5.45),i.sink=.054*a(3.97,4.1,4.12,4.32)+.032*a(5.48,5.76,5.8,6.07),i.pitch=.245*a(4.07,4.44,4.83,5.23)+.24*a(5.53,5.72,5.8,6.06),i.tail=.17*a(4.17,4.56,4.86,5.59)+.13*a(5.6,5.95,6.24,6.52),i.ear=.135*a(4.06,4.18,4.22,4.43)-.1*a(5.46,5.68,5.7,5.91),i.grip=1-o(5.065,5.57),s.grip=a(4.27,4.855,6.48,6.93),n.transfer=o(4.855,5.065),n.owner=r<jc?"courier":"receiver",n.roll=.048*Math.sin(d*Math.PI)*i.speed-.065*a(4.03,4.29,4.32,4.81)+.035*a(5.11,5.29,5.37,5.79),n}function D1(r,e="after",t=P1[0]){let n=k1(r,"after",t);if(e==="before"||!t.entry)return n;let i=n.b,s=1-Zt(r,1.15,1.78),o=t.entry;if(s>0){i.headTurn+=s*o.look,i.tilt+=s*o.tilt,i.pitch+=s*o.pitch,i.sway+=s*o.weight;let a=i.feet[o.foot];a.y+=s*o.height,a.x+=s*o.step*Math.sin(i.yaw),a.z+=s*o.step*Math.cos(i.yaw)}return n}var $c=new WeakMap;function el(r){let e=$c.get(r);return e||(e=r.scene.children.filter(t=>t.form?.mode===3),$c.set(r,e)),e}function N1(r){let e=r.joints,t=e.grip.parent.children[e.grip.parent.children.indexOf(e.grip)+1];for(let[n,i]of t.children.entries()){i.matrixAutoUpdate=!0,i.matrix.identity();let s=2*n-1,o=n?e.footR:e.footL;o.position.x=s*108,o.rotation.set(0,0,0),o.scale.setScalar(1);let a=el(r)[n+2];a.position.set(s*108*r.unit,.006,.08),a.scale.set(.239,1,.276)}return t}function Kc(r,e,t){let n=r.joints;n.body.position.set(e.sway,e.lift-e.sink,0),n.body.rotation.z=-.59*e.sway,n.hips.rotation.x=e.lean,n.hips.updateWorldMatrix(!0,!1);let i=n.hips.matrixWorld.clone().invert();for(let[s,o]of[n.footL,n.footR].entries()){let a=e.feet[s],h=new V(a.x,a.y,a.z),c=new V(0,1,0);new nt().compose(h,new Qt().setFromAxisAngle(c,a.yaw),new V().setScalar(r.unit)).premultiply(i).decompose(o.position,o.quaternion,o.scale),o.updateWorldMatrix(!0,!1),t.sole=Math.max(t.sole,o.getWorldPosition(new V).distanceTo(h));let d=el(r)[s+2],u=r.scene.worldToLocal(h.clone());d.position.set(u.x,.006,u.z+.08);let f=1-a.y*2;d.scale.set(.239*f,1,.276*f)}}function Jc(r,e,t,n,i){let s=r.joints,o=s.grip.parent.children[s.grip.parent.children.indexOf(s.grip)+1],a=e.grip;if(s.shoulderL.visible=s.shoulderR.visible=a<=0,o.visible=a>0,o.position.set(0,0,0),o.scale.setScalar(1),!!a){o.updateWorldMatrix(!0,!1);for(let[h,c]of o.children.entries()){let l=h*2-1,d=new V(153*l,351,57),u=new V(86*l,267,376),f=n.localToWorld(new V(t*.293,-.105,.025*l*t)),p=new V(228*l,154,87).lerp(o.worldToLocal(f.clone()),a),m=u.clone().sub(d),x=p.clone().sub(d),g=Math.max(0,x.length()-m.length())*.95,T=x.clone().setLength(Math.min(32,g));x.sub(T);let v=x.length()/m.length(),y=m.normalize(),H=new Qt().setFromUnitVectors(y,x.normalize()),_=new nt,S=y.toArray();for(let M=0;M<3;M++)for(let b=0;b<3;b++)_.elements[M*4+b]+=(v-1)*S[M]*S[b];c.matrixAutoUpdate=!1,c.matrix.makeTranslation(...d.clone().add(T).toArray()).multiply(new nt().makeRotationFromQuaternion(H)).multiply(_).multiply(new nt().makeTranslation(...d.clone().negate().toArray())),c.matrixWorldNeedsUpdate=!0,c.updateWorldMatrix(!0,!1),a===1&&(i.contacts++,i.error=Math.max(i.error,c.localToWorld(u).distanceTo(f)),i.stretch=Math.max(i.stretch,v))}}}function U1(r,e,t,n,i){let s={error:0,sole:0,contacts:0,stretch:0},{a:o,b:a}=e,h=Zt(-a.x,.82,1.58);n.joints.tail.rotation.x+=.105+.36*h,n.joints.tail.rotation.y+=.13+.36*h,t.joints.tail.rotation.x+=.15,t.joints.tail.rotation.y=It(1.85-o.yaw,t.joints.tail.rotation.y,Zt(r,3.23,3.94)),Kc(t,o,s),Kc(n,a,s);let c=(T,v)=>Zt(r,T,v),l=c(4.18,4.85),d=c(5.07,5.65),u=Math.PI/4-.13*(1-l)+.17*d,f=o.x+Math.sin(o.yaw)*.69-.293*Math.cos(u),p=o.z+Math.cos(o.yaw)*.69+.293*Math.sin(u),m=.725+.018*Math.sin(r*3.7)+o.lift*.82-o.sink*.7,x=new V(-.088,.735-a.sink+.016*Math.sin(r*4.8),.088),g=new V(0,.778-.041*c(4.91,5.12),0);return i.position.set(f,m,p).lerp(g,l).lerp(x,d),i.rotation.set(-.09-.1*c(5.27,5.75),Math.PI/4-.13*(1-l)+.17*d,e.roll,"YXZ"),i.updateMatrixWorld(!0),Jc(t,o,1,i,s),Jc(n,a,-1,i,s),s}function tl(r,e,t){let n=[r.a,r.b];for(let[o,a]of e.entries()){let h=n[o];a.scene.visible=h.visible,N1(a),a.tick(h.clock,!1,-Math.PI/4,!1,0,99,{life:h});let c=a.joints;c.head.rotation.x+=h.pitch,c.head.rotation.z+=h.tilt,c.earL.rotation.z-=h.ear,c.earR.rotation.z+=h.ear*.6,c.tail.rotation.z+=h.tail,c.tail.rotation.y+=o===1?1.23:1.42}let i=U1(r.local,r,e[0],e[1],t);t.visible=r.envelope;let s=1-Zt(r.t,9.12,10.66);return e[1].joints.tail.rotation.x+=.52*s,e[1].joints.tail.rotation.y+=.85*s,i}var nl=7.5,F1=nl+4.96;function O1(r){if(!Number.isFinite(r))throw Error("invalid time");r=Math.min(13.98,Math.max(9.18,r));let e=Math.min(7.04,Math.max(0,r-nl)),t=D1(e),n=t.a,i=s=>-.75*(1-Zt(s,-3.26,-1.24));n.x+=i(n.z);for(let s of n.feet)s.x+=i(s.z);return t.a.visible=t.guest&&r<17.44,t.b.visible=!0,{...t,t:r,local:e,offset:.75,envelope:t.guest&&e<6.48,focus:Zt(e,2.12,4.37)*(1-Zt(r,13.77,15.23))}}var B1=r=>JSON.stringify([r.viewerId,r.deliveryId]),z1=r=>typeof r=="string"&&!!r.trim()&&r.length<=128;function il(r,e){let t=null,n=!1,i=new Set,s=(c,l,d)=>e(Object.freeze({type:l,reason:d,deliveryId:c.deliveryId,memoryId:c.memoryId,revision:c.revision,claimId:c.claimId}));function o(c,l){if(!t)return!1;let d=t;return t=null,s(d,c,l),!0}function a(c,l){let d=t;if(!d)return!1;if(!Number.isFinite(c)||c<d.last)return o("cancelled","clock");if(!l||l.allowed!==!0||l.claimId!==d.claimId||l.revision!==d.revision||l.grant!==d.grant)return o("cancelled","authority");if(c>=d.expiresAt)return o("timeout","expired");if(l.visible!==!0||l.reduced!==!1||l.laneFree!==!0)return o("skipped",l.visible?l.reduced?"reduced":"occupied":"hidden");let u=c-d.last;if(d.last=c,u>=700)return o("skipped","stalled");if(d.slow=u>85?d.slow+1:0,d.slow>=3&&(d.quality="lite"),d.slow>=10&&u>165)return o("skipped","overload");let f=Math.min(13.98,9.18+(c-d.start)/1e3);try{r(O1(f),d.quality)}catch{return o("cancelled","render")}return t!==d?!1:(f>=F1&&!d.handed&&(d.handed=!0,s(d,"handoff","visual")),f>=13.98&&t===d&&!d.settled&&(d.settled=!0,s(d,"pedestal","visual")),f>=13.98&&t===d&&o("completed","end"),!0)}function h(c,l,d){if(n||t||!c||c.type!=="confirmed_delivery"||c.received!==!0||c.alreadyPresented===!0||![c.claimId,c.viewerId,c.deliveryId,c.memoryId,c.grant].every(z1)||!Number.isSafeInteger(c.revision)||c.revision<1||!Number.isFinite(l)||!Number.isFinite(c.expiresAt)||c.expiresAt<=l||!d||d.allowed!==!0||c.claimId!==d.claimId||d.grant!==c.grant||d.revision!==c.revision)return!1;let u=[B1(c),JSON.stringify(["claim",c.viewerId,c.claimId]),JSON.stringify([c.viewerId,"memory",c.memoryId])];return u.some(f=>i.has(f))?!1:(u.forEach(f=>i.add(f)),t={deliveryId:c.deliveryId,memoryId:c.memoryId,claimId:c.claimId,revision:c.revision,grant:c.grant,start:l,last:l,expiresAt:c.expiresAt,handed:!1,quality:"full",slow:0},a(l,d),!0)}return{start:h,advance:a,cancel:()=>o("cancelled","operator"),dispose(){n=!0,o("cancelled","disposed")},active:()=>!!t}}Ls();Bt();ks();function G1(r){let{actors:e,decor:t,group:n,box:i,ball:s,tube:o,view:a,rot:h,r:c,buf:l,ctx:d,draw:u}=r;if(!d)throw Error("2D unavailable");let f=[Yi(r),Yi(r)],p=n(e);i(p,0,0,0,.67,.442,.045,16773839,.024),o(p,[[-.317,.2,.03],[0,-.018,.032],[.317,.2,.03]],.012,14132627),s(p,0,-.016,.044,.058,.058,.016,16075654),i(p,.237,.115,.035,.097,.116,.008,9665740),i(t,-.1,-.115,0,9.15,.21,9.11,15460849,.09),i(t,-4.45,1.98,0,.13,4,9,16773111,.05),i(t,-1.93,1.98,-4.46,5.08,4,.16,15068671,.05),i(t,1.99,3.63,-4.46,2.81,.69,.16,15068671,.05),i(t,3.91,1.98,-4.46,1.05,4,.16,15068671,.05),i(t,2,-.12,-5.48,2.89,.22,2.4,14541049),i(t,2,1.65,-6.58,3,3.3,.1,9213640);for(let y of[-1,1])i(t,2+y*1.39,1.63,-4.36,.13,3.32,.12,16776190,.04),i(t,2+y*1.4,1.63,-5.52,.08,3.3,2.2,9739212);i(t,2,3.28,-4.36,2.93,.14,.12,16776190,.045);let m=n(t,2,0,-4.24);i(m,0,1.59,0,2.68,3.2,.09,12436982,.04),s(m,-.95,1.35,.08,.12,.12,.12,16763767),o(m,[[-.34,1.84,.12],[0,2.11,.12],[.34,1.84,.12]],.036,16777215),i(m,0,1.73,.12,.53,.31,.06,16777215,.03);let x=[9031160,5610463];for(let y of f)y.scene.traverse(H=>{H.form&&(H.form.base=H.form.col)});let g,T,v=0;return(y,H,_)=>{T!==_&&(T=_,f.forEach((C,A)=>C.scene.traverse(R=>{let N=R.form;N&&(N.col=N.base,A!==_&&([16755142,16751805,16755400,16751037,16751552,16354229].includes(N.base)?N.col=x[0]:N.base===16741538&&(N.col=x[1])))}))),tl(y,f,p);let S=H==="lite"?400:640,M=Math.round(S*746/864);(!g||d.canvas.width!==S)&&(d.canvas.width=S,d.canvas.height=M,g=new ImageData(new Uint8ClampedArray(l,c.image(),S*M*4),S,M));let b=y.focus;m.position.x=2-2.84*Math.min(1,(y.t-9.18)/.33),a.makeRotationX(.349-.183*b).multiply(h.makeRotationY(-Math.PI/4)),a.elements[13]=-1.31+.05*b,a.elements[12]=-1.35*(1-b);let E=b===1&&y.t>=9.51,w=E&&v===S;c.begin(S,M,10.66-4.27*b,w?1:0),w||(u(t),E&&c.save(),v=E?S:0),u(e),d.putImageData(g,0,0)}}var q1=Math.PI,W1=Math.sin,X1=Math.cos;async function al(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new Oe,o=new nt,a=0,h=0,c=new Float32Array(n,t.contact(),24e4),l=new Map,d=new Float32Array(n,t.geometry(),24e4*6),u=new Uint32Array(n,t.tris(),6e5);function f(R,N){if(l.has(R))return l.get(R);let L=N(),U=L.attributes.position,P=L.attributes.normal,I={v:a,n:U.count,t:h,count:L.index?.count||U.count};if(a+I.n>24e4||h+I.count>6e5)throw Error("Room geometry capacity exceeded");for(let Z=0;Z<U.count;Z++,a++){let z=Z*3,G=a*6;d[G]=U.array[z],d[G+1]=U.array[z+1],d[G+2]=U.array[z+2],d[G+3]=P.array[z],d[G+4]=P.array[z+1],d[G+5]=P.array[z+2],L.ao&&(c[a]=L.ao[Z])}if(L.index)u.set(L.index.array,h);else for(let Z=0;Z<I.count;Z++)u[h+Z]=Z;return h+=I.count,l.set(R,I),I}function p(R,N=0,L=0,U=0){let P=new st;return R.add(P),P.position.set(N,L,U),P}function m(R,N,L,U,P,I,Z=.16,z=0){let G=new Ct;return R.add(G),G.position.set(U,P,I),G.form={...N,col:L,gloss:Z,mode:z},G}function x(R,N,L,U,P,I,Z,z,G=0,q=.24){let K=G?f([P,I,Z,G].join(","),()=>new $n(P,I,Z,1,G)):f("box",()=>new Rn),D=m(R,K,z,N,L,U,q);return G||D.scale.set(P,I,Z),D}function g(R,N,L,U,P,I,Z,z,G=.22){let q=m(R,f("egg",()=>new Ft(1,20,14)),z,N,L,U,G);return q.scale.set(P,I,Z),q}function T(R,N,L,U,P=.25){let I=f(JSON.stringify(N)+"r"+L,()=>new en(new pn(N.map(Z=>new V(...Z))),Math.max(8,N.length*2),L,7,!1));return m(R,I,U,0,0,0,P)}function v(R,N,L,U,P,I,Z,z=P){let G=m(R,f("c"+z/P,()=>new In(1,z/P,1,24)),Z,N,L,U);return G.scale.set(P,I,P),G}let y=(R,N,L)=>{let U=Math.min(1,Math.max(0,(R-N)/(L-N)));return U*U*(3-2*U)},H=(R,N,L,U,P)=>y(R,N,L)-y(R,U,P),_=(R,N,L)=>R+Math.atan2(W1(N-R),X1(N-R))*L,S=(R,N,L,U,P,I=.4,Z=.018)=>{let z=m(R,f("shadow",()=>new di(2,2).rotateX(-q1/2)),10037113,N,Z,L,I,3);return z.scale.set(U,1,P),z},M=new st,b=new st,E=new nt,w=new nt,C=r.getContext("2d",{alpha:!1});function A(R){R.updateMatrixWorld(!0),R.traverseVisible(N=>{if(!N.form)return;let{v:L,n:U,t:P,count:I,col:Z,gloss:z,mode:G}=N.form;o.multiplyMatrices(E,N.matrixWorld),i.set(o.elements),i.set(s.getNormalMatrix(o).elements,16),t.object(L,U,P,I,Z,z,G)})}return G1({actors:b,decor:M,view:E,rot:w,ctx:C,r:t,buf:n,group:p,obj:m,shape:f,shadow:S,box:x,ball:g,cyl:v,tube:T,draw:A})}var cl=`/* The receiver reuses the rotating lens and the LCD's existing clipping plane. */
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
`;function ll({detail:r,body:e,panel:t,pad:n,room:i,exit:s,hide:o,reveal:a,paint:h}){let c=new URL(location.href).searchParams.get("delivery");if(!["paper","lake","late"].includes(c))return null;let l=c==="paper"?"paper":"lake";if(!ar.find(O=>O.id===l))return null;let u=l==="paper"?1:0,f=String(1-u),p="demo/"+f+"/"+l,m=l+"/body",x="postchi.f08/"+p,g=x+"/B/1",T=matchMedia("(prefers-reduced-motion: reduce)"),v=il(D,$),y=document.createElement("canvas");y.className="arrival-scene",y.setAttribute("aria-hidden","true");let H=document.createElement("style");H.textContent=cl,document.head.append(H);let _=n.getAttribute("aria-label"),S=document.querySelector("#post"),M=document.querySelectorAll("#family nav button")[1],b=()=>S?.shadowRoot?.querySelector('article[data-id="'+l+'"]'),E=O=>{try{return sessionStorage.getItem(O)==="1"}catch{return!1}},w=O=>{try{return sessionStorage.setItem(O,"1"),E(O)}catch{return!1}},C,A=E(x),R=E(g),N,L,U=0,P,I=!1,Z=O=>t.dispatchEvent(new CustomEvent("postchi:delivery-visual",{detail:Object.freeze({phase:O,deliveryId:p,memoryId:l,mediaId:m,revision:1}),bubbles:!0}));A||(document.body.dataset.sampleLetter="pending");function z(){return A=!0,delete document.body.dataset.sampleLetter,w(x)}let G=()=>r.open&&r.classList.contains("playing")&&!r.classList.contains("guest")&&!document.hidden&&!!b()&&b().dataset.id===l,q=()=>({allowed:G(),visible:!document.hidden,reduced:T.matches,laneFree:!0,grant:"sample",claimId:p,revision:1});function K(){A||T.matches||typeof WebAssembly!="object"||(N??=al(y).catch(()=>null))}function D(O,W){!L||O.t>=13.98||(L.draw(O,W,u),y.isConnected||n.append(y),y.dataset.quality!==W&&(y.dataset.quality=W))}function Y(){L&&(clearTimeout(L.timer),cancelAnimationFrame(L.frame)),L=null,N=null,y.remove(),n.setAttribute("aria-label",_),delete t.dataset.delivery,v.active()&&v.cancel(),h()}function re(){L&&(Y(),Z("cancel"))}function $(O){if(!(!L||O.deliveryId!==p||O.memoryId!==l||O.claimId!==p)){if(O.type==="handoff"||O.type==="pedestal"){t.dataset.delivery=O.type,Z(O.type);return}if(!G()){re();return}ee(O.type==="completed")}}function ee(O=!1){if(I)return;let W=n.getBoundingClientRect(),ne=++U;if(I=!0,N=null,L){let oe=O&&y.isConnected;Y(),oe&&i.append(y)}Z(O?"completed":"skip"),s(()=>{if(I=!1,ne!==U||document.hidden)return;M.click();let oe=b();if(oe){if(oe.scrollIntoView({block:"start",behavior:"instant"}),oe.tabIndex=-1,oe.focus({preventScroll:!0}),O&&!T.matches){let pe=oe.querySelector(".pedestal"),ke=pe.getBoundingClientRect(),J=W.x+W.width*.49-(ke.x+ke.width*.5),ae=W.y+W.height*.58-(ke.y+ke.height*.5);pe.animate([{transform:"translate("+J+"px,"+ae+"px) scale(.17) rotate(-3deg)",opacity:.2},{opacity:1,offset:.42},{transform:"translateY(-2px) scale(1.01)",offset:.82},{transform:"none"}],{duration:490,easing:"cubic-bezier(.24,.7,.22,1)"})}Z("feed")}})}function Q(){if(L||I||!G())return;C?.(),K(),o(),e.focus({preventScroll:!0});let O=A||E(x);if(!z()||O||T.matches||!N)return ee();let W=L={};t.dataset.delivery="enter",n.setAttribute("aria-label","手渡しを省略して手紙を見る"),Z("enter"),W.timer=setTimeout(()=>{L===W&&ee()},950),N.then(ne=>{if(L!==W)return;if(!ne||T.matches)return ee();clearTimeout(W.timer),W.timer=setTimeout(()=>{L===W&&ee()},5750),W.draw=ne;let oe=performance.now(),pe={...q(),type:"confirmed_delivery",received:!0,memoryId:l,deliveryId:p,viewerId:f,expiresAt:oe+5500};if(!v.start(pe,oe,q()))return ee();let ke=0;function J(ae){if(L!==W)return;let B=Math.floor((ae-oe+1.5)*.03);B>ke&&(ke=B,v.advance(ae,q())),L===W&&(W.frame=requestAnimationFrame(J))}L===W&&(W.frame=requestAnimationFrame(J))}).catch(()=>{L===W&&ee()})}function ce(O){if(O===1){ee();return}re(),a(0)}M.addEventListener("click",O=>{O.isTrusted&&!A&&(z(),N=null)});let le=()=>{document.hidden?(U++,I=!1,re()):T.matches&&L&&ee()};return document.addEventListener("visibilitychange",le),window.addEventListener("pagehide",()=>{U++,I=!1,re()}),T.addEventListener?.("change",le),r.addEventListener("close",()=>{re(),N=null,y.remove(),y.width=y.height=0,I=!1}),c==="late"&&queueMicrotask(()=>{let O=S.shadowRoot;if(!O)return;let W=!1;C=()=>{W=!1,oe()};function ne(pe){R||W||!pe.isTrusted||L||I||r.open||S.hidden||pe.type==="keydown"&&![" ","PageDown","ArrowDown","End"].includes(pe.key)||pe.type==="pointerdown"&&!pe.composedPath().includes(S)||(W=!0,oe())}for(let pe of["pointerdown","wheel","keydown"])document.addEventListener(pe,ne,{passive:!0});function oe(){P?.(),P=null;let pe=b();if(!pe)return;pe.dataset.sampleUnseen=String(!R);let ke=pe.querySelector(".print svg");if(!W||R||!ke||ke.closest(".peek"))return;let J=ke.querySelector("image");if(!J)return;let ae=J.href.baseVal,B=new Image,j=!1;B.src=ae,B.decode().then(()=>j=!0,()=>{});let ve,Me=new IntersectionObserver(([Ae])=>{ve?.(),!(Ae.intersectionRatio<.995||R||!ke.isConnected)&&(ve=xc(()=>{if(!ke.isConnected||b()!==pe||J.href.baseVal!==ae)return null;if(!j||L||I||document.hidden||r.open||S.hidden||!document.hasFocus())return!1;let Ee=ke.getBoundingClientRect(),Pe=window.visualViewport,_e=Pe?.offsetLeft||0,me=Pe?.offsetTop||0;return!(Ee.width>0&&Ee.height>0)||Ee.left<_e||Ee.top<me||Ee.right>_e+(Pe?.width||innerWidth)||Ee.bottom>me+(Pe?.height||innerHeight)?!1:[[.5,.5],[.1,.1],[.9,.1],[.1,.9],[.9,.9]].every(([He,Se])=>(He=Ee.left+He*Ee.width,Se=Ee.top+Se*Ee.height,document.elementFromPoint(He,Se)===S&&ke.contains(O.elementFromPoint(He,Se))))},()=>{Me.disconnect(),R=!0,w(g),pe.dataset.sampleUnseen="false"}))},{threshold:.995});P=()=>{Me.disconnect(),ve?.()},Me.observe(ke)}new MutationObserver(oe).observe(O.querySelector("#gallery"),{childList:!0}),oe()}),{get coversRoom(){return!!L&&y.isConnected},get busy(){return!!L},preload:K,start:Q,key:ce,stop:re,title(){return A?"手紙を見る":"手紙を受け取る"}}}var Cr=r=>r.getAttribute("aria-pressed")==="true",Ca=()=>performance.now();function $1(r,e){let t=e.querySelector(".shop");if(t?.open)if(r.matches(".station button,.types button")){if(!Cr(r))return()=>Cr(r)&&"tab"}else if(r.matches(".accessory-tabs button")){if(r.tabIndex!==0)return()=>r.tabIndex===0&&"tab"}else if(r.matches(".pedestal")){let n=e.querySelector(r.dataset.kind?".more":"#detail");if(n.hidden)return()=>!n.hidden&&"tab"}else if(r.matches(".prev,.next,#left,#right")){let n=e.querySelector(r.matches(".prev,.next")?"#ref":"#model"),i=n.textContent;return()=>i!==n.textContent&&"tab"}else{if(r.matches("#turn"))return()=>"tab";if(r.matches("#close"))return()=>!t.open&&"off";if(r.matches("#back,.return")){let n=e.querySelector(".more:not([hidden]),#detail:not([hidden]):not(.returning)");if(n)return()=>(n.hidden||n.classList.contains("returning"))&&"tab"}}}function K1(r,e){if(e.host?.hasAttribute("data-pp-shop"))return $1(r,e);if(r.matches(".pp-settings"))return()=>document.documentElement.classList.contains("pp-panel-open")&&"tab";if(r.matches("[data-nav]")){let n=r.closest("dialog");return()=>n.open?!r.isConnected&&"tab":"off"}if(r.matches(".pp-shop-key"))return()=>r.getAttribute("aria-expanded")==="true"&&"on";if(r.matches("#family [data-act]")){let n=r.dataset.act;if(["join","like","interested","visited"].includes(n)){let i=Cr(r);return()=>(!r.isConnected||i!==Cr(r))&&"tab"}if(["add","edit","delete"].includes(n))return()=>document.querySelector("dialog.sheet[open]")&&"tab"}if(r.matches("dialog.sheet [type=button]")){let n=r.closest("dialog");return()=>!n.open&&"tab"}if(r.matches(".bubble,[data-jump]")){let n=document.querySelector("#family nav [aria-pressed=true]");if(n)return()=>!Cr(n)&&"tab"}if(r.matches(".device .close")&&!r.closest(".returning"))return()=>document.querySelector(".viewer.returning")&&"off";if(r.matches(".lcd-wallet button")){let n=r.closest(".lcd-wallet");return()=>n.hidden&&"menu"}}function hl(r){let e=new WeakMap,t=-1/0;function n(s){if(!s)return;let o=Ca();if(o-t<58)return;let a=o-t<220?.47:.72;t=o,r(s,a)}function i(s){if(!s.isTrusted||s.type==="pointerup"&&!s.isPrimary)return;let o=s.composedPath()[0],a=o.closest?.("button");if(s.type==="pointerup"&&o.closest?.(".touch-room")){let h=document.querySelector(".lcd-menu"),c=h.classList.contains("shown");e.set(s,()=>c!==h.classList.contains("shown")&&"menu");return}if(!(!a||a.disabled)&&s.type==="click"){let h=K1(a,a.getRootNode());h&&e.set(s,h)}}for(let s of["click","pointerup"])document.addEventListener(s,i,!0),document.addEventListener(s,o=>{let a=e.get(o);a&&n(a())});return document.addEventListener("keydown",s=>{if(!s.isTrusted||s.repeat||!["ArrowLeft","ArrowRight","Home","End"].includes(s.key))return;let o=s.composedPath()[0];if(o.matches?.(".accessory-tabs button")&&o.tabIndex===0){let a=Ca();setTimeout(()=>{o.isConnected&&o.tabIndex!==0&&Ca()-a<100&&n("tab")},0)}},!0),n}var dl="./B_joy-DPFWOCGC.wav";var ul="./B_sleep-LA3F3PSU.wav";var fl="./dawn-7YLXLD5O.wav";var pl="./dusk-22C7G5RY.wav";var ml="./mail1-34XQS6GT.wav";var gl="./take-JZ3BE2XW.wav";var i0={joy:dl,sleep:ul,dawn:fl,dusk:pl,mail:ml,take:gl},$i=matchMedia("(prefers-reduced-motion: reduce)"),Ds=()=>new Date(Date.now()+9*36e5),r0=()=>{let r=Ds().getUTCHours();return r>=5&&r<19};function s0(){try{let r=JSON.parse(localStorage.getItem("postpet.preview.panel.v1"))||{};if(r.letterAlert===!1)return!1;if(!r.quiet)return!0;let e=r.from??"22:00",t=r.to??"07:00",n=Ds().toISOString().slice(11,16);return![e,t].every(i=>/^([01]\d|2[0-3]):[0-5]\d$/.test(i))||e===t?!1:e<t?n<e||n>=t:n>=t&&n<e}catch{return!1}}function vl(r){let e=new Map,t=new Set,n=new Set,i,s=!1,o,a,h,c=0,l=-1/0;function d(S){if(e.has(S))return e.get(S).pending;let M={};return e.set(S,M),M.pending=fetch(new URL(i0[S],import.meta.url)).then(async b=>{if(!b.ok)throw Error();let E=await b.arrayBuffer(),w=new DataView(E);if(w.getUint32(0)!==1380533830||w.getUint32(8)!==1463899717||w.getUint32(36)!==1684108385||w.getUint32(24,!0)!==48e3||w.getUint16(20,!0)!==1||w.getUint16(22,!0)!==1||w.getUint16(34,!0)!==16||w.getUint32(40,!0)!==E.byteLength-44)throw Error();M.pcm=new DataView(E,44)}).catch(()=>e.delete(S)),M.pending}function u(S){let M=e.get(S),{ctx:b}=r();if(!M||!b)return;if(M.buffer)return M.buffer;if(!M.pcm)return;let E=b.createBuffer(1,M.pcm.byteLength/2,48e3),w=E.getChannelData(0);for(let C=0;C<w.length;C++)w[C]=M.pcm.getInt16(C*2,!0)/32768;return M.pcm=null,M.buffer=E}function f(){let{ctx:S,audible:M}=r();return M&&S?.state==="running"&&document.hasFocus()&&!document.querySelector(".device.guest")}function p(S,M=!1){try{let{ctx:b,master:E}=r(),w=u(S);if(!w||!f())return;let C=b.createBufferSource(),A=b.createGain(),R={s:C,g:A,loop:M};return C.buffer=w,C.loop=M,C.connect(A),A.connect(E),M&&(A.gain.setValueAtTime(0,b.currentTime),A.gain.linearRampToValueAtTime(1,b.currentTime+.82)),C.onended=()=>{t.delete(R),C.disconnect(),A.disconnect()},C.start(b.currentTime),t.add(R),R}catch{}}function m(S,M=0){if(S)try{let{g:b,s:E}=S,w=E.context.currentTime;if(M){let C=b.gain.value;b.gain.cancelScheduledValues(w),b.gain.setValueAtTime(C,w),b.gain.linearRampToValueAtTime(0,w+M)}E.stop(M?w+M:0),M||(E.disconnect(),b.disconnect(),t.delete(S))}catch{}}function x(S=!0){c++,a=h=null,clearTimeout(o);for(let M of t)(S||!M.ending)&&(M.ending=!0,m(M,S?0:M.loop?.08:.01));for(let M of["dawn","dusk"])e.get(M)?.buffer&&e.delete(M)}let g=()=>i?.matches(".stage.open:not(.studio)")&&location.hash==="#room";function T(){x(!1),!($i.matches||navigator.connection?.saveData||!r().audible)&&(a={},v())}function v(){if(!a||a.armed||!g()||!s)return;let S=a;S.armed=!0;async function M(){if(S!==a||!f()||!g()||!s||$i.matches)return;let b=r0()?"dawn":"dusk";if(S.key!==b){if(await d(b),S!==a||!f()||!g()||!s||$i.matches)return;let C=p(b,!0);if(m(S.item,.82),S.key&&e.delete(S.key),!C)return;S.item=C,S.key=b}let E=Ds(),w=E.getUTCHours();E.setUTCHours(w<5?5:w<19?19:29,0,0,0),o=setTimeout(M,Math.max(1e3,E-Ds()+50))}o=setTimeout(M,2e3)}function y(S){let M=S.target,b=S.detail;if(!M.matches?.(".hand-lcd")||!b)return;let E=new URL(location.href).searchParams.get("delivery");if(!["paper","lake","late"].includes(E))return;let w=E==="paper"?"paper":"lake";if(b.deliveryId!=="demo/"+(w==="paper"?0:1)+"/"+w||b.memoryId!==w||b.mediaId!==w+"/body"||b.revision!==1)return;if(["skip","cancel","completed","pedestal","feed"].includes(b.phase)){x(!1);return}if(!f()||$i.matches||!M.closest(".device.playing[open]:not(.guest)")||M.dataset.delivery!==b.phase)return;let C="take:"+b.deliveryId;b.phase==="enter"&&!n.has(C)?(x(!1),n.add(C),h=M,d("take")):b.phase==="handoff"&&h===M&&(h=null,M.querySelector("canvas.arrival-scene")?.getClientRects().length&&p("take"))}async function H(S){if(S?.type!=="received"||S.verified!==!0||S.incoming!==!0||S.liveArrival!==!0||S.thisDevice!==!0||S.osAlreadyAlerted!==!1||S.allowBell!==!0||S.reading!==!1||typeof S.deliveryId!="string"||!S.deliveryId.trim()||!S.current)return!1;let M="bell:"+S.deliveryId;if(n.has(M))return!1;n.add(M);let b=()=>f()&&!h&&!document.querySelector("dialog[open]")&&s0()&&S.current()===!0;try{let E=performance.now(),w=c;return E-l<8e3||!b()?!1:(l=E,await d("mail"),w===c&&performance.now()-E<250&&b()&&!!p("mail"))}catch{return!1}}function _(){i=document.querySelector(".stage");let S=document.querySelector("dialog.device");S&&new MutationObserver(()=>{(S.matches(".guest")||!S.open)&&x()}).observe(S,{attributes:!0,attributeFilter:["class","open"]}),i&&(new MutationObserver(()=>{a?.armed&&!g()?x(!1):v()}).observe(i,{attributes:!0,attributeFilter:["class"]}),new IntersectionObserver(([b])=>{s=b.intersectionRatio>=.65,!s&&a?.armed?x(!1):v()},{threshold:[.65]}).observe(i));let M=b=>{!b.isTrusted||b.composedPath().includes(i)||b.target.closest?.('header .switch [href="#room"]')||(a||h||t.size)&&x(!1)};for(let b of["pointerdown","click","focusin"])document.addEventListener(b,M,!0);document.addEventListener("postchi:delivery-visual",y),$i.addEventListener?.("change",()=>{$i.matches&&x()}),window.addEventListener("hashchange",()=>x())}return{enter:T,install:_,stop:x,received:H,warm:()=>{d("joy"),d("sleep")},answer:S=>u(S==="sleep"?"sleep":"joy")||u("joy")}}var xl="./l02-GDURGLU2.wav";var Ns={select_down:[0,3216],select_up:[3216,3936],select_edge_down:[7152,3216],select_edge_up:[10368,3936],enter_down:[14304,3216],enter_up:[17520,5136],enter_edge_down:[22656,3216],enter_edge_up:[25872,5136],back_down:[31008,3216],back_up:[34224,4272],back_edge_down:[38496,3216],back_edge_up:[41712,4272],boot:[45984,27360],menu:[73344,3840],paper:[77184,14640],voice:[91824,20448],on:[112272,5760],off:[118032,5328],tab:[123360,3744]};var Pa="postchi.preview.effects.v1",c0=["select","enter","back"],Pn=!0,Kn=35;function Sl(){try{let r=JSON.parse(localStorage.getItem(Pa));typeof r?.enabled=="boolean"&&(Pn=r.enabled),Number.isInteger(r?.volume)&&r.volume>=0&&r.volume<=100&&(Kn=r.volume)}catch{}}Sl();var rt,xn,Zr,Ia,Tl,Us=0,Ml=!1,Rr=null,pi=null,yl=-1,bl=-1/0,_l=-1/0,Ra=new Map,Bs=new Set,Za=()=>window.AudioContext||window.webkitAudioContext,Jn=()=>Pn&&Kn>0&&!document.hidden,Pr=vl(()=>({ctx:rt,master:xn,audible:Jn()}));function El(){Ia||Zr||!Pn||!Za()||(Pr.warm(),Ia=fetch(new URL(xl,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(r=>{if(!r||r.byteLength!==44+2*(Ns.tab[0]+Ns.tab[1]))return;let e=new DataView(r);e.getUint32(0)!==1380533830||e.getUint32(8)!==1463899717||e.getUint32(36)!==1684108385||e.getUint32(24,!0)!==48e3||e.getUint16(20,!0)!==1||e.getUint16(22,!0)!==1||e.getUint16(34,!0)!==16||(Zr=new DataView(r,44))}).catch(()=>{}))}function l0(r){if(r==="voice"||r==="sleep"){let e=Pr.answer(r);if(e)return e;r="voice"}if(!Ra.has(r)){let[e,t]=Ns[r],n=rt.createBuffer(1,t,48e3),i=n.getChannelData(0);for(let s=0;s<t;s++)i[s]=Zr.getInt16((e+s)*2,!0)/32768;Ra.set(r,n)}return Ra.get(r)}function Fs(){if(!(!Jn()||!Za()))try{if(!rt||rt.state==="closed"){let r=Za();rt=new r,xn=rt.createGain(),xn.gain.value=Kn/100,xn.connect(rt.destination),rt.onstatechange=()=>{rt.state!=="running"&&Ir()}}rt.state!=="running"&&(Tl=rt.resume()?.catch(()=>{}))}catch{}}function Al(r=!1){for(let e of Bs)try{let t=rt.currentTime;r||e.g.gain.setTargetAtTime(0,t,.002),e.s.stop(r?0:t+.011)}catch{}Bs.clear()}function Ir(){Pr.stop(),Us++,pi=null,Rr=null,Al(!0)}function Zn(r,e=1,t=0,n=!1){if(!Jn()||!rt||!xn)return!1;if(n||Us++,!Zr||rt.state!=="running"){let i=Us,s=performance.now();return Promise.all([Ia,Tl]).then(()=>{i===Us&&Jn()&&Zr&&rt.state==="running"&&performance.now()-s<160&&wl(r,e,t,n)}).catch(()=>{}),!0}return wl(r,e,t,n)}function wl(r,e,t,n){try{let i=l0(r);n||Al();let s=rt.createBufferSource(),o=rt.createGain(),a={s,g:o};return s.buffer=i,o.gain.value=e,s.connect(o),o.connect(xn),s.onended=()=>{Bs.delete(a),s.disconnect(),o.disconnect()},s.start(rt.currentTime+t),Bs.add(a),!0}catch{return!1}}var Os,Be={ui(r,e="tab"){r.isTrusted&&Os?.(e)},get enabled(){return Pn},get volume(){return Kn},configure(r,e){Pn=r,Kn=Math.max(0,Math.min(100,Math.round(e)||0));try{localStorage.setItem(Pa,JSON.stringify({enabled:Pn,volume:Kn}))}catch{}Jn()||Ir();try{xn&&xn.gain.setTargetAtTime(Pn?Kn/100:0,rt.currentTime,.005),Pn&&(El(),Fs())}catch{}},begin(r,e,t){if(!Jn())return;Fs();let n=performance.now(),i=r===yl&&n-bl<240?.63:1;bl=n,yl=r;let s=c0[r]+(Math.hypot(e,t)>.6?"_edge":""),o=Zn(s+"_down",i);Rr={key:s,scale:i,started:o,time:rt?.currentTime||0}},end(r,e){let t=Rr;if(Rr=null,!r||!t)return;Fs();let n=(rt?.currentTime||0)-t.time,i=t.started?Math.max(0,(e?.027:.096)-n):0;Zn(t.key+"_up",t.scale,i,t.started&&n<.067)},cancel(){Rr=null},menu(){Zn("menu")},toggle(r){Zn(r?"on":"off")},paper(){Zn("paper")},hello(r=!1){let e=performance.now();e-_l>=2200&&Zn(r?"sleep":"voice",.76,.205,!0)&&(_l=e)}};function Hl(){try{El()}catch{}let r=a=>{a.isTrusted&&!a.repeat&&(a.type!=="pointerup"||a.isPrimary)&&Fs()};for(let a of["pointerup","touchend","keydown","click"])document.addEventListener(a,r,{capture:!0,passive:!0});Os=hl(Zn),Pr.install(),window.addEventListener("storage",a=>{a.key===Pa&&(Sl(),Jn()||Ir(),xn&&xn.gain.setTargetAtTime(Pn?Kn/100:0,rt.currentTime,.005))});let e=new WeakSet,t=new WeakMap,n=document.querySelectorAll("header .switch a"),i=()=>document.querySelector("dialog.device.playing[open]");for(let a of["click","pointerup"])document.addEventListener(a,h=>{if(!h.isTrusted||!Jn()||!h.target.closest)return;let c=h.target.closest("header .switch a");c&&a==="click"?pi=c.getAttribute("aria-current")==="true"?null:{a:c,at:performance.now()}:h.target.closest('#family nav button[aria-pressed="false"]')&&a==="click"?e.add(h):a==="click"&&h.target.closest(".inspect")&&document.querySelector(".stage.open")?t.set(h,location.hash):h.target.closest(".inspect,.stage")&&!i()&&e.add(h)},!0),document.addEventListener(a,h=>{if(t.has(h)&&t.get(h)!==location.hash&&Os(location.hash==="#cat"?"on":"off"),!e.has(h))return;let c=h.target.closest("#family nav button");if(c){c.getAttribute("aria-pressed")==="true"&&Zn("tab");return}i()&&(Ml?Os("on"):Ml=Zn("boot"))});let s=new MutationObserver(()=>{if(!(!pi||pi.a.getAttribute("aria-current")!=="true")){if(performance.now()-pi.at<1800){let a=pi.a.hash==="#room";Be.toggle(a),a&&Pr.enter()}pi=null}});n.forEach(a=>s.observe(a,{attributes:!0,attributeFilter:["aria-current"]}));function o(){Ir();try{rt?.suspend()?.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden&&o()}),window.addEventListener("pagehide",o),window.addEventListener("blur",Ir)}var Cl=`/* Inherit the original wallet's grid, ink, header, rhythm and back control. */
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
`;var d0={mail:["M0 3h17v1H0ZM0 4h1v1H0ZM16 4h1v1H16ZM0 5h3v1H0ZM14 5h3v1H14ZM0 6h4v1H0ZM13 6h4v1H13ZM0 7h1v1H0ZM3 7h3v1H3ZM11 7h3v1H11ZM16 7h1v1H16ZM0 8h1v1H0ZM4 8h3v1H4ZM10 8h3v1H10ZM16 8h1v1H16ZM0 9h1v1H0ZM6 9h2v1H6ZM9 9h2v1H9ZM16 9h1v1H16ZM0 10h1v1H0ZM7 10h3v1H7ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM16 12h1v1H16ZM0 13h1v1H0ZM16 13h1v1H16ZM0 14h17v1H0Z","M0 3h17v1H0ZM0 4h17v1H0ZM0 5h1v1H0ZM3 5h11v1H3ZM16 5h1v1H16ZM0 6h1v1H0ZM4 6h9v1H4ZM16 6h1v1H16ZM0 7h3v1H0ZM6 7h5v1H6ZM14 7h3v1H14ZM0 8h4v1H0ZM7 8h3v1H7ZM13 8h4v1H13ZM0 9h6v1H0ZM8 9h1v1H8ZM11 9h6v1H11ZM0 10h7v1H0ZM10 10h7v1H10ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h17v1H0ZM0 13h17v1H0ZM0 14h17v1H0Z"],book:["M0 2h5v1H0ZM12 2h5v1H12ZM0 3h1v1H0ZM5 3h3v1H5ZM9 3h3v1H9ZM16 3h1v1H16ZM0 4h1v1H0ZM8 4h1v1H8ZM16 4h1v1H16ZM0 5h1v1H0ZM8 5h1v1H8ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h1v1H0ZM8 7h1v1H8ZM16 7h1v1H16ZM0 8h1v1H0ZM8 8h1v1H8ZM16 8h1v1H16ZM0 9h1v1H0ZM8 9h1v1H8ZM16 9h1v1H16ZM0 10h1v1H0ZM8 10h1v1H8ZM16 10h1v1H16ZM0 11h1v1H0ZM8 11h1v1H8ZM16 11h1v1H16ZM0 12h1v1H0ZM8 12h1v1H8ZM16 12h1v1H16ZM0 13h5v1H0ZM8 13h1v1H8ZM12 13h5v1H12ZM5 14h7v1H5ZM8 15h1v1H8Z","M0 2h5v1H0ZM12 2h5v1H12ZM0 3h8v1H0ZM9 3h8v1H9ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h8v1H0ZM9 5h8v1H9ZM0 6h8v1H0ZM9 6h8v1H9ZM0 7h8v1H0ZM9 7h8v1H9ZM0 8h8v1H0ZM9 8h8v1H9ZM0 9h8v1H0ZM9 9h8v1H9ZM0 10h8v1H0ZM9 10h8v1H9ZM0 11h8v1H0ZM9 11h8v1H9ZM0 12h8v1H0ZM9 12h8v1H9ZM0 13h8v1H0ZM9 13h8v1H9ZM5 14h7v1H5ZM8 15h1v1H8Z"],heart:["M2 2h4v1H2ZM11 2h4v1H11ZM1 3h1v1H1ZM5 3h2v1H5ZM10 3h2v1H10ZM15 3h1v1H15ZM0 4h1v1H0ZM6 4h2v1H6ZM9 4h2v1H9ZM16 4h1v1H16ZM0 5h1v1H0ZM7 5h3v1H7ZM16 5h1v1H16ZM0 6h1v1H0ZM8 6h1v1H8ZM16 6h1v1H16ZM0 7h2v1H0ZM15 7h2v1H15ZM1 8h2v1H1ZM14 8h2v1H14ZM2 9h2v1H2ZM13 9h2v1H13ZM3 10h2v1H3ZM12 10h2v1H12ZM4 11h2v1H4ZM11 11h2v1H11ZM5 12h2v1H5ZM10 12h2v1H10ZM6 13h2v1H6ZM9 13h2v1H9ZM7 14h3v1H7ZM8 15h1v1H8Z","M2 2h4v1H2ZM11 2h4v1H11ZM1 3h6v1H1ZM10 3h6v1H10ZM0 4h8v1H0ZM9 4h8v1H9ZM0 5h17v1H0ZM0 6h17v1H0ZM0 7h17v1H0ZM1 8h15v1H1ZM2 9h13v1H2ZM3 10h11v1H3ZM4 11h9v1H4ZM5 12h7v1H5ZM6 13h5v1H6ZM7 14h3v1H7ZM8 15h1v1H8Z"],people:["M2 0h1v1H2ZM14 0h1v1H14ZM1 1h1v1H1ZM15 1h1v1H15ZM0 2h1v1H0ZM4 2h1v1H4ZM12 2h1v1H12ZM16 2h1v1H16ZM0 3h1v1H0ZM3 3h1v1H3ZM7 3h3v1H7ZM13 3h1v1H13ZM16 3h1v1H16ZM0 4h1v1H0ZM3 4h1v1H3ZM6 4h2v1H6ZM9 4h2v1H9ZM13 4h1v1H13ZM16 4h1v1H16ZM0 5h1v1H0ZM3 5h1v1H3ZM6 5h2v1H6ZM9 5h2v1H9ZM13 5h1v1H13ZM16 5h1v1H16ZM0 6h1v1H0ZM3 6h1v1H3ZM7 6h3v1H7ZM13 6h1v1H13ZM16 6h1v1H16ZM0 7h1v1H0ZM4 7h1v1H4ZM8 7h1v1H8ZM12 7h1v1H12ZM16 7h1v1H16ZM1 8h1v1H1ZM8 8h1v1H8ZM15 8h1v1H15ZM2 9h1v1H2ZM7 9h3v1H7ZM14 9h1v1H14ZM7 10h3v1H7ZM6 11h1v1H6ZM10 11h1v1H10ZM6 12h1v1H6ZM10 12h1v1H10ZM5 13h7v1H5ZM5 14h1v1H5ZM11 14h1v1H11ZM5 15h1v1H5ZM11 15h1v1H11ZM4 16h2v1H4ZM11 16h2v1H11Z","M2 0h2v1H2ZM13 0h2v1H13ZM1 1h2v1H1ZM14 1h2v1H14ZM0 2h2v1H0ZM4 2h2v1H4ZM11 2h2v1H11ZM15 2h2v1H15ZM0 3h2v1H0ZM3 3h2v1H3ZM7 3h3v1H7ZM12 3h2v1H12ZM15 3h2v1H15ZM0 4h2v1H0ZM3 4h2v1H3ZM6 4h5v1H6ZM12 4h2v1H12ZM15 4h2v1H15ZM0 5h2v1H0ZM3 5h2v1H3ZM6 5h5v1H6ZM12 5h2v1H12ZM15 5h2v1H15ZM0 6h2v1H0ZM3 6h2v1H3ZM7 6h3v1H7ZM12 6h2v1H12ZM15 6h2v1H15ZM0 7h2v1H0ZM4 7h2v1H4ZM8 7h1v1H8ZM11 7h2v1H11ZM15 7h2v1H15ZM1 8h2v1H1ZM8 8h1v1H8ZM14 8h2v1H14ZM2 9h2v1H2ZM7 9h3v1H7ZM13 9h2v1H13ZM7 10h3v1H7ZM6 11h5v1H6ZM6 12h5v1H6ZM5 13h7v1H5ZM5 14h7v1H5ZM5 15h7v1H5ZM4 16h9v1H4Z"],wallet:["M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h1v1H0ZM15 6h1v1H15ZM0 7h1v1H0ZM15 7h1v1H15ZM0 8h1v1H0ZM10 8h7v1H10ZM0 9h1v1H0ZM10 9h1v1H10ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h1v1H0ZM10 10h1v1H10ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h1v1H0ZM10 11h7v1H10ZM0 12h1v1H0ZM15 12h1v1H15ZM0 13h1v1H0ZM15 13h1v1H15ZM0 14h16v1H0Z","M2 2h12v1H2ZM1 3h1v1H1ZM13 3h1v1H13ZM1 4h1v1H1ZM13 4h1v1H13ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h10v1H0ZM16 8h1v1H16ZM0 9h10v1H0ZM12 9h2v1H12ZM16 9h1v1H16ZM0 10h10v1H0ZM12 10h2v1H12ZM16 10h1v1H16ZM0 11h10v1H0ZM16 11h1v1H16ZM0 12h16v1H0ZM0 13h16v1H0ZM0 14h16v1H0Z"]};function zs(r){let[e,t]=d0[r];return'<svg aria-hidden="true" viewBox="0 0 17 17" shape-rendering="crispEdges"><path d="'+e+'"/><path d="'+t+'"/></svg>'}var Rl=`.playing .turn:has(.lcd-face:not([hidden])) .voice{visibility:hidden}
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
`;var f0={0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],",":[0,0,0,0,0,0,8,16],p:[0,0,30,17,17,30,16,16],t:[0,8,30,8,8,9,6]};function Vs(r){let e=0,t="";for(let n of r)f0[n].forEach((i,s)=>{for(let o=0;o<5;o++)i&16>>o&&(t+="M"+(e+o)+" "+s+"h.94v.94h-.94Z")}),e+=n===","?3:6;return'<svg aria-hidden="true" viewBox="0 0 '+(e-1)+' 8" style="width:'+(e-1)+'em"><path d="'+t+'"/></svg>'}function Il(r,e,t,n){let i=document.createElement("style");i.textContent=Rl,document.head.append(i);let s=document.createElement("div");s.hidden=!0,s.className="lcd-wallet lcd-face",r.append(s);let o;function a(){s.hidden||(o(),o=null,s.hidden=!0,s.replaceChildren())}function h(){if(!s.hidden)return;s.innerHTML='<div class="purse">'+t("wallet")+'<strong>おさいふ</strong></div><div class="amount" role="status"></div><button type="button" aria-label="メニューに戻る">'+t("back")+"もどる</button>";let c=s.querySelector(".amount"),l=s.querySelector("button");l.onclick=n,s.hidden=!1,o=e(d=>{let u=d.toLocaleString("ja-JP");c.innerHTML=Vs(u)+Vs("pt")+"<span>"+u+" pt</span>"})}return{open:h,close:a,get visible(){return!s.hidden}}}var mi={};var p0=[{id:1,name:"モコ",view:!0,finish:"cherry"},{id:2,name:"ルナ",invited:!0},{id:3,name:"ソラ",view:!0,finish:"stars"},{id:0,name:"Nebula",owner:!0}],Lr=r=>r?.id===0?r.owner===!0:r?.view===!0,gi=p0.filter(Lr),Gs=r=>gi.find(e=>e.id===r)?.finish;var La=()=>gi.filter(r=>r.id&&!r.owner&&!r.invited&&Lr(r)),Zl={mail:()=>[{name:"手紙を書く"}],heart:()=>[{name:"撫でる"}],book:()=>[2026,2027].map(r=>({year:r,name:r+"年"})),people:La};function Pl({panel:r,pixel:e,body:t,back:n,proceed:i,inbox:s}){let o=document.createElement("style");o.textContent=Cl,document.head.append(o);let a=document.createElement("section");a.className="lcd-picker lcd-face",a.hidden=!0,r.append(a);let h,c,l,d,u,f;function p(){f=u=d=c=null,a.hidden=!0,a.replaceChildren()}function m(y){!c||u||c.length<2||(l=(l+c.length+y)%c.length,x())}function x(){let y=c[l];d.setAttribute("aria-label",y.name),y.year?d.innerHTML='<span class="lcd-year">'+Vs(String(y.year))+"</span><span>年</span>":d.textContent=y.name,a.querySelector(".lcd-position").textContent=y.name+"　"+(l+1)+" / "+c.length}function g(){if(a.hidden||u)return;if(h==="heart"||h==="mail"){i(c[l].receive);return}let y=c[l],H=mi[h];if(typeof H!="function"||h==="people"&&!La().some(M=>M.id===y.id)){n();return}let _=()=>{if(!(u!==_||a.hidden)){if(f=u=null,h==="people"&&!La().some(M=>M.id===y.id)){n();return}d.focus({preventScroll:!0})}};u=_;let S=h==="people"?{demoId:y.id}:{year:y.year};h==="book"&&(S.onBack=M=>{u===_&&(f=M)},S.resume=()=>{!a.hidden&&!u&&c[l]===y&&g()});try{H({...S,panel:r,restore:_})}catch(M){throw _(),M}}function T([y,H],_){if(!Zl[y]||(y==="book"||y==="people")&&typeof mi[y]!="function")return!1;if(h=y,c=Zl[h](),h==="mail"&&s&&s.preload(),h==="mail"&&s&&c.unshift({name:s.title(),receive:!0}),!c.length||(l=_===void 0?0:c.findIndex(E=>(E.year??E.id)===_),l<0))return n(),!0;a.dataset.key=h,a.innerHTML='<div class="purse">'+(h==="people"?zs(h):e(h))+"<strong>"+H+'</strong></div><div class="lcd-options" role="group"></div><button type="button" class="lcd-back" aria-label="メニューに戻る">'+e("back")+'もどる</button><span class="lcd-position" role="status"></span>';let S=a.querySelector(".lcd-options");S.setAttribute("aria-label",H);let M=E=>w=>{a.hidden||u||(w.isTrusted&&Be.menu(),E())};function b(E,w,C,A){let R=document.createElement("button");return R.type="button",R.className=w,R.setAttribute("aria-label",E),R.onclick=M(C),A&&(R.innerHTML=e(A)),S.append(R),R}return c.length>1&&b("前の候補","lcd-step",()=>m(-1),"back"),d=b(H,"lcd-action",g),c.length>1&&b("次の候補","lcd-step",()=>m(1),"next"),a.querySelector(".lcd-back").onclick=M(n),x(),a.hidden=!1,(_===void 0?t:d).focus({preventScroll:!0}),!0}function v(y){if(u){y===2&&f?.();return}y===2?n():y===0?m(1):g()}return{open:T,close:p,action:v,get visible(){return!a.hidden}}}var m0={cherry:{floor:[15758455,16767682,16773033],wall:[16772571,15230325,13783127],seat:[3771269,5356462,9498066,16730723],desk:[15306357,16762772,16773862],plant:[2918523,5817750,9098358],shelf:[13524312,16749941]},stars:{floor:[2703240,7445462,9418980],wall:[4675493,5203394,8693225],seat:[12741938,16095303,16762466,4615353],desk:[3692186,6863055,11924474],plant:[3166904,5735647,7260904],shelf:[3163011,6729161]}};function Ll({tile:r,left:e,right:t,shelf:n,couch:i,desk:s,plant:o,group:a,ball:h,tube:c,box:l}){let d=[];function u(g,T,v){g.traverse(({form:y})=>{if(!y)return;let H=v.indexOf(y.col);H>=0&&d.push({form:y,slot:T,index:H,original:y.col})})}u(r,"floor",[16351941,16750278,16756441]);for(let g of[e,t])u(g,"wall",[16767981,15434689,14385595,16760031,14189765,16754644]);u(n,"shelf",[13588376,16755924]),u(i,"seat",[15160727,16082590,16746676,16772538,16744624,16751300,13587357]),u(s,"desk",[14844866,16755418,16767983,15699649,16758486]),u(o,"plant",[11573990,9476325,9073100]);let f=a(n,-.27,2.07,0);for(let g of[-1,1])h(f,g*.17,.15,0,.17,.16,.17,15216200,.64),c(f,[[g*.17,.27,0],[g*.13,.46,0],[0,.62,0]],.024,2386262);h(f,.16,.58,0,.19,.075,.044,3250529).rotation.z=-.3;let p=a(n,-.25,2.07,0);for(let g of[-1,1])l(p,.13*g,.18,0,.056,.42,.06,16760667).rotation.z=.65*g;let m=a(p,0,.48,0);m.rotation.z=-.46,l(m,0,0,0,.83,.23,.24,16770477,.08),l(m,-.39,0,0,.16,.31,.31,2640531,.07),l(m,.48,0,0,.2,.13,.14,4215450,.04);let x=a(e,-.06,2.66,.16);for(let g=0;g<4;g++)l(x,0,0,0,.49,.065,.065,16764239,.025).rotation.z=g*Math.PI/4;return g=>{let T=m0[g];f.visible=g==="cherry",p.visible=x.visible=g==="stars";for(let{form:v,slot:y,index:H,original:_}of d){let S=T?.[y];v.base=S?S[H%S.length]:_}}}var Ki={mail:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h6v1H0ZM10 5h6v1H10ZM0 6h2v1H0ZM3 6h4v1H3ZM9 6h4v1H9ZM14 6h2v1H14ZM0 7h2v1H0ZM5 7h6v1H5ZM14 7h2v1H14ZM0 8h2v1H0ZM6 8h4v1H6ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM14 10h2v1H14ZM0 11h2v1H0ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M2 4h20v1H2ZM1 5h22v1H1ZM1 6h5v1H1ZM18 6h5v1H18ZM1 7h2v1H1ZM4 7h3v1H4ZM17 7h3v1H17ZM21 7h2v1H21ZM1 8h2v1H1ZM5 8h4v1H5ZM15 8h4v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM6 9h4v1H6ZM14 9h4v1H14ZM21 9h2v1H21ZM1 10h2v1H1ZM8 10h3v1H8ZM13 10h3v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM9 11h6v1H9ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM21 13h2v1H21ZM1 14h2v1H1ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h2v1H1ZM21 17h2v1H21ZM1 18h22v1H1ZM2 19h20v1H2Z",name:"お手紙",line:"M2 4H22V20H2ZM2 5L12 13 22 5"},home:{16:"M6 1h4v1H6ZM5 2h6v1H5ZM4 3h3v1H4ZM9 3h3v1H9ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM12 6h3v1H12ZM0 7h4v1H0ZM12 7h4v1H12ZM0 8h4v1H0ZM12 8h4v1H12ZM2 9h2v1H2ZM6 9h4v1H6ZM12 9h2v1H12ZM2 10h2v1H2ZM6 10h4v1H6ZM12 10h2v1H12ZM2 11h2v1H2ZM6 11h4v1H6ZM12 11h2v1H12ZM2 12h2v1H2ZM6 12h4v1H6ZM12 12h2v1H12ZM2 13h12v1H2ZM2 14h12v1H2Z",24:"M10 2h4v1H10ZM9 3h6v1H9ZM8 4h3v1H8ZM13 4h3v1H13ZM7 5h3v1H7ZM14 5h3v1H14ZM5 6h4v1H5ZM15 6h4v1H15ZM4 7h4v1H4ZM16 7h4v1H16ZM3 8h3v1H3ZM18 8h3v1H18ZM2 9h4v1H2ZM18 9h4v1H18ZM1 10h5v1H1ZM18 10h5v1H18ZM1 11h2v1H1ZM4 11h2v1H4ZM18 11h2v1H18ZM21 11h2v1H21ZM4 12h2v1H4ZM18 12h2v1H18ZM4 13h2v1H4ZM9 13h6v1H9ZM18 13h2v1H18ZM4 14h2v1H4ZM9 14h6v1H9ZM18 14h2v1H18ZM4 15h2v1H4ZM9 15h2v1H9ZM13 15h2v1H13ZM18 15h2v1H18ZM4 16h2v1H4ZM9 16h2v1H9ZM13 16h2v1H13ZM18 16h2v1H18ZM4 17h2v1H4ZM9 17h2v1H9ZM13 17h2v1H13ZM18 17h2v1H18ZM4 18h2v1H4ZM9 18h2v1H9ZM13 18h2v1H13ZM18 18h2v1H18ZM4 19h2v1H4ZM9 19h2v1H9ZM13 19h2v1H13ZM18 19h2v1H18ZM4 20h7v1H4ZM13 20h7v1H13ZM4 21h7v1H4ZM13 21h7v1H13Z",name:"ホーム",line:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8"},date:{16:"M3 0h2v1H3ZM11 0h2v1H11ZM3 1h2v1H3ZM11 1h2v1H11ZM1 2h14v1H1ZM0 3h16v1H0ZM0 4h2v1H0ZM3 4h2v1H3ZM11 4h2v1H11ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h2v1H0ZM14 8h2v1H14ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h2v1H3ZM7 10h2v1H7ZM11 10h2v1H11ZM14 10h2v1H14ZM0 11h2v1H0ZM3 11h2v1H3ZM7 11h2v1H7ZM11 11h2v1H11ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h2v1H0ZM14 13h2v1H14ZM0 14h16v1H0ZM1 15h14v1H1Z",24:"M6 1h2v1H6ZM16 1h2v1H16ZM6 2h2v1H6ZM16 2h2v1H16ZM6 3h2v1H6ZM16 3h2v1H16ZM3 4h18v1H3ZM2 5h20v1H2ZM2 6h2v1H2ZM6 6h2v1H6ZM16 6h2v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM6 7h2v1H6ZM16 7h2v1H16ZM20 7h2v1H20ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h20v1H2ZM2 10h20v1H2ZM2 11h2v1H2ZM20 11h2v1H20ZM2 12h2v1H2ZM6 12h2v1H6ZM10 12h2v1H10ZM14 12h2v1H14ZM20 12h2v1H20ZM2 13h2v1H2ZM6 13h2v1H6ZM10 13h2v1H10ZM14 13h2v1H14ZM20 13h2v1H20ZM2 14h2v1H2ZM20 14h2v1H20ZM2 15h2v1H2ZM20 15h2v1H20ZM2 16h2v1H2ZM6 16h2v1H6ZM10 16h2v1H10ZM14 16h2v1H14ZM20 16h2v1H20ZM2 17h2v1H2ZM6 17h2v1H6ZM10 17h2v1H10ZM14 17h2v1H14ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h2v1H2ZM20 19h2v1H20ZM2 20h20v1H2ZM3 21h18v1H3Z",name:"イベント",line:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"},heart:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h3v1H0ZM6 4h4v1H6ZM13 4h3v1H13ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM14 7h2v1H14ZM0 8h3v1H0ZM13 8h3v1H13ZM1 9h3v1H1ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h3v1H4ZM9 12h3v1H9ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h3v1H2ZM9 5h6v1H9ZM19 5h3v1H19ZM1 6h3v1H1ZM10 6h4v1H10ZM20 6h3v1H20ZM1 7h2v1H1ZM11 7h2v1H11ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h2v1H1ZM21 9h2v1H21ZM1 10h2v1H1ZM21 10h2v1H21ZM1 11h3v1H1ZM20 11h3v1H20ZM2 12h3v1H2ZM19 12h3v1H19ZM3 13h3v1H3ZM18 13h3v1H18ZM4 14h3v1H4ZM17 14h3v1H17ZM5 15h3v1H5ZM16 15h3v1H16ZM6 16h3v1H6ZM15 16h3v1H15ZM7 17h3v1H7ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},like:{16:"M2 2h5v1H2ZM9 2h5v1H9ZM1 3h14v1H1ZM0 4h16v1H0ZM0 5h16v1H0ZM0 6h16v1H0ZM0 7h16v1H0ZM0 8h16v1H0ZM1 9h14v1H1ZM2 10h12v1H2ZM3 11h10v1H3ZM4 12h8v1H4ZM5 13h6v1H5ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M4 3h6v1H4ZM14 3h6v1H14ZM3 4h8v1H3ZM13 4h8v1H13ZM2 5h20v1H2ZM1 6h22v1H1ZM1 7h22v1H1ZM1 8h22v1H1ZM1 9h22v1H1ZM1 10h22v1H1ZM1 11h22v1H1ZM2 12h20v1H2ZM3 13h18v1H3ZM4 14h16v1H4ZM5 15h14v1H5ZM6 16h12v1H6ZM7 17h10v1H7ZM8 18h8v1H8ZM9 19h6v1H9ZM10 20h4v1H10ZM11 21h2v1H11Z",name:"ハート済み",line:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z"},device:{16:"M11 0h2v1H11ZM10 1h3v1H10ZM9 2h3v1H9ZM5 3h6v1H5ZM4 4h8v1H4ZM3 5h3v1H3ZM10 5h3v1H10ZM2 6h3v1H2ZM11 6h3v1H11ZM2 7h2v1H2ZM5 7h6v1H5ZM12 7h2v1H12ZM2 8h2v1H2ZM5 8h6v1H5ZM12 8h3v1H12ZM1 9h3v1H1ZM5 9h6v1H5ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h2v1H1ZM13 11h2v1H13ZM1 12h2v1H1ZM5 12h1v1H5ZM7 12h1v1H7ZM9 12h1v1H9ZM13 12h2v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M15 0h3v1H15ZM15 1h3v1H15ZM14 2h4v1H14ZM13 3h3v1H13ZM8 4h8v1H8ZM7 5h10v1H7ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM4 9h2v1H4ZM7 9h10v1H7ZM18 9h2v1H18ZM3 10h3v1H3ZM7 10h10v1H7ZM18 10h3v1H18ZM3 11h2v1H3ZM7 11h2v1H7ZM15 11h2v1H15ZM19 11h2v1H19ZM3 12h2v1H3ZM7 12h2v1H7ZM15 12h2v1H15ZM19 12h2v1H19ZM2 13h3v1H2ZM7 13h2v1H7ZM15 13h2v1H15ZM19 13h3v1H19ZM2 14h2v1H2ZM7 14h10v1H7ZM20 14h2v1H20ZM2 15h2v1H2ZM7 15h10v1H7ZM20 15h2v1H20ZM2 16h2v1H2ZM20 16h2v1H20ZM2 17h2v1H2ZM7 17h2v1H7ZM11 17h2v1H11ZM15 17h2v1H15ZM20 17h2v1H20ZM2 18h3v1H2ZM7 18h2v1H7ZM11 18h2v1H11ZM15 18h2v1H15ZM19 18h3v1H19ZM3 19h3v1H3ZM18 19h3v1H18ZM4 20h3v1H4ZM17 20h3v1H17ZM5 21h14v1H5ZM6 22h12v1H6Z",name:"端末",line:"M12 4C7 4 3 12 4 17c1 7 15 7 16 0 1-5-3-13-8-13Zm1 0 2-2 M8 9h8v6H8Z M9 18h.1m3 0h.1m3 0h.1"},room:{16:"M7 0h2v1H7ZM5 1h6v1H5ZM3 2h10v1H3ZM1 3h5v1H1ZM10 3h5v1H10ZM0 4h4v1H0ZM12 4h4v1H12ZM0 5h4v1H0ZM12 5h4v1H12ZM0 6h6v1H0ZM10 6h6v1H10ZM0 7h2v1H0ZM3 7h10v1H3ZM14 7h2v1H14ZM0 8h2v1H0ZM5 8h6v1H5ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h4v1H0ZM7 11h2v1H7ZM12 11h4v1H12ZM1 12h5v1H1ZM7 12h2v1H7ZM10 12h5v1H10ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 1h2v1H11ZM9 2h6v1H9ZM7 3h10v1H7ZM5 4h5v1H5ZM11 4h2v1H11ZM14 4h5v1H14ZM3 5h5v1H3ZM11 5h2v1H11ZM16 5h5v1H16ZM1 6h5v1H1ZM11 6h2v1H11ZM18 6h5v1H18ZM1 7h4v1H1ZM19 7h4v1H19ZM1 8h6v1H1ZM17 8h6v1H17ZM1 9h2v1H1ZM4 9h5v1H4ZM15 9h5v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM6 10h5v1H6ZM13 10h5v1H13ZM21 10h2v1H21ZM1 11h2v1H1ZM8 11h8v1H8ZM21 11h2v1H21ZM1 12h2v1H1ZM10 12h4v1H10ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h4v1H1ZM11 17h2v1H11ZM19 17h4v1H19ZM2 18h5v1H2ZM11 18h2v1H11ZM17 18h5v1H17ZM4 19h5v1H4ZM11 19h2v1H11ZM15 19h5v1H15ZM6 20h12v1H6ZM8 21h8v1H8ZM10 22h4v1H10Z",name:"部屋",line:"M2 8 12 3l10 5v9l-10 5-10-5zM2 8l10 5 10-5M12 13v9m0-19v5"},settings:{16:"M3 2h4v1H3ZM2 3h6v1H2ZM0 4h4v1H0ZM6 4h10v1H6ZM0 5h4v1H0ZM6 5h10v1H6ZM2 6h6v1H2ZM3 7h4v1H3ZM9 8h4v1H9ZM8 9h6v1H8ZM0 10h10v1H0ZM12 10h4v1H12ZM0 11h10v1H0ZM12 11h4v1H12ZM8 12h6v1H8ZM9 13h4v1H9Z",24:"M6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM1 6h5v1H1ZM10 6h13v1H10ZM1 7h5v1H1ZM10 7h13v1H10ZM4 8h3v1H4ZM9 8h3v1H9ZM5 9h6v1H5ZM6 10h4v1H6ZM14 13h4v1H14ZM13 14h6v1H13ZM12 15h3v1H12ZM17 15h3v1H17ZM1 16h13v1H1ZM18 16h5v1H18ZM1 17h13v1H1ZM18 17h5v1H18ZM12 18h3v1H12ZM17 18h3v1H17ZM13 19h6v1H13ZM14 20h4v1H14Z",name:"設定",line:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0"},cat:{16:"M3 1h3v1H3ZM10 1h3v1H10ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h5v1H2ZM9 3h5v1H9ZM2 4h2v1H2ZM5 4h2v1H5ZM9 4h2v1H9ZM12 4h2v1H12ZM2 5h2v1H2ZM5 5h6v1H5ZM12 5h3v1H12ZM1 6h3v1H1ZM6 6h4v1H6ZM13 6h2v1H13ZM1 7h2v1H1ZM6 7h4v1H6ZM13 7h2v1H13ZM0 8h3v1H0ZM13 8h3v1H13ZM0 9h2v1H0ZM14 9h2v1H14ZM0 10h2v1H0ZM4 10h2v1H4ZM10 10h2v1H10ZM14 10h2v1H14ZM0 11h2v1H0ZM4 11h2v1H4ZM10 11h2v1H10ZM14 11h2v1H14ZM0 12h3v1H0ZM13 12h3v1H13ZM1 13h3v1H1ZM12 13h3v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M5 1h4v1H5ZM15 1h4v1H15ZM5 2h5v1H5ZM15 2h4v1H15ZM4 3h3v1H4ZM8 3h2v1H8ZM14 3h6v1H14ZM4 4h2v1H4ZM8 4h3v1H8ZM14 4h2v1H14ZM18 4h2v1H18ZM4 5h2v1H4ZM9 5h2v1H9ZM13 5h3v1H13ZM18 5h2v1H18ZM4 6h2v1H4ZM9 6h3v1H9ZM13 6h2v1H13ZM18 6h2v1H18ZM3 7h3v1H3ZM10 7h5v1H10ZM18 7h3v1H18ZM3 8h2v1H3ZM10 8h4v1H10ZM19 8h2v1H19ZM3 9h2v1H3ZM19 9h3v1H19ZM2 10h3v1H2ZM20 10h2v1H20ZM2 11h2v1H2ZM20 11h3v1H20ZM1 12h3v1H1ZM21 12h2v1H21ZM1 13h2v1H1ZM6 13h3v1H6ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h3v1H6ZM15 14h3v1H15ZM21 14h2v1H21ZM1 15h2v1H1ZM6 15h3v1H6ZM15 15h3v1H15ZM21 15h2v1H21ZM1 16h2v1H1ZM21 16h2v1H21ZM1 17h3v1H1ZM10 17h1v1H10ZM12 17h1v1H12ZM14 17h1v1H14ZM20 17h3v1H20ZM2 18h3v1H2ZM11 18h1v1H11ZM13 18h1v1H13ZM19 18h3v1H19ZM3 19h4v1H3ZM17 19h4v1H17ZM4 20h16v1H4ZM6 21h12v1H6Z",name:"Nebula",line:"M2 14 5 3Q6 1 8 4L11 9H13L16 4Q18 1 19 3L22 14Q24 22 12 22T2 14ZM7 15v1m10-1v1"},people:{16:"M3 1h5v1H3ZM2 2h7v1H2ZM10 2h3v1H10ZM2 3h2v1H2ZM7 3h2v1H7ZM10 3h4v1H10ZM2 4h2v1H2ZM7 4h2v1H7ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h7v1H2ZM10 6h4v1H10ZM3 7h5v1H3ZM10 7h3v1H10ZM3 8h5v1H3ZM11 8h2v1H11ZM2 9h7v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM7 10h3v1H7ZM12 10h3v1H12ZM0 11h3v1H0ZM8 11h3v1H8ZM13 11h3v1H13ZM0 12h2v1H0ZM9 12h2v1H9ZM14 12h2v1H14ZM0 13h11v1H0ZM12 13h4v1H12ZM0 14h11v1H0ZM12 14h4v1H12Z",24:"M6 2h5v1H6ZM5 3h7v1H5ZM15 3h4v1H15ZM4 4h3v1H4ZM10 4h3v1H10ZM15 4h5v1H15ZM4 5h2v1H4ZM11 5h2v1H11ZM18 5h3v1H18ZM4 6h2v1H4ZM11 6h2v1H11ZM19 6h2v1H19ZM4 7h2v1H4ZM11 7h2v1H11ZM19 7h2v1H19ZM4 8h2v1H4ZM11 8h2v1H11ZM19 8h2v1H19ZM4 9h3v1H4ZM10 9h3v1H10ZM18 9h3v1H18ZM5 10h7v1H5ZM15 10h5v1H15ZM6 11h5v1H6ZM15 11h4v1H15ZM5 13h7v1H5ZM16 13h4v1H16ZM4 14h9v1H4ZM16 14h5v1H16ZM3 15h3v1H3ZM11 15h3v1H11ZM19 15h3v1H19ZM2 16h3v1H2ZM12 16h3v1H12ZM20 16h3v1H20ZM1 17h3v1H1ZM13 17h3v1H13ZM21 17h2v1H21ZM1 18h2v1H1ZM14 18h2v1H14ZM21 18h2v1H21ZM1 19h2v1H1ZM14 19h2v1H14ZM21 19h2v1H21ZM1 20h15v1H1ZM18 20h5v1H18ZM1 21h15v1H1ZM18 21h5v1H18Z",name:"家族",line:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4"},user:{16:"M6 0h4v1H6ZM5 1h6v1H5ZM4 2h3v1H4ZM9 2h3v1H9ZM4 3h2v1H4ZM10 3h2v1H10ZM4 4h2v1H4ZM10 4h2v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM4 9h8v1H4ZM3 10h10v1H3ZM2 11h3v1H2ZM11 11h3v1H11ZM1 12h3v1H1ZM12 12h3v1H12ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM1 15h14v1H1Z",24:"M10 1h4v1H10ZM9 2h6v1H9ZM8 3h3v1H8ZM13 3h3v1H13ZM7 4h3v1H7ZM14 4h3v1H14ZM7 5h2v1H7ZM15 5h2v1H15ZM7 6h2v1H7ZM15 6h2v1H15ZM7 7h2v1H7ZM15 7h2v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM7 13h10v1H7ZM6 14h12v1H6ZM5 15h3v1H5ZM16 15h3v1H16ZM4 16h3v1H4ZM17 16h3v1H17ZM3 17h3v1H3ZM18 17h3v1H18ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM3 21h18v1H3Z",name:"プロフィール",line:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"},pin:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM2 3h3v1H2ZM11 3h3v1H11ZM2 4h2v1H2ZM12 4h2v1H12ZM2 5h2v1H2ZM7 5h2v1H7ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM12 7h2v1H12ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h2v1H3ZM11 9h2v1H11ZM3 10h3v1H3ZM10 10h3v1H10ZM4 11h3v1H4ZM9 11h3v1H9ZM5 12h6v1H5ZM6 13h4v1H6ZM6 14h4v1H6ZM7 15h2v1H7Z",24:"M8 1h8v1H8ZM7 2h10v1H7ZM6 3h3v1H6ZM15 3h3v1H15ZM5 4h3v1H5ZM16 4h3v1H16ZM4 5h3v1H4ZM17 5h3v1H17ZM4 6h2v1H4ZM10 6h4v1H10ZM18 6h2v1H18ZM4 7h2v1H4ZM9 7h6v1H9ZM18 7h2v1H18ZM4 8h2v1H4ZM9 8h2v1H9ZM13 8h2v1H13ZM18 8h2v1H18ZM4 9h2v1H4ZM9 9h2v1H9ZM13 9h2v1H13ZM18 9h2v1H18ZM4 10h2v1H4ZM9 10h6v1H9ZM18 10h2v1H18ZM4 11h2v1H4ZM10 11h4v1H10ZM18 11h2v1H18ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM5 14h3v1H5ZM16 14h3v1H16ZM6 15h3v1H6ZM15 15h3v1H15ZM7 16h3v1H7ZM15 16h2v1H15ZM8 17h2v1H8ZM14 17h3v1H14ZM8 18h3v1H8ZM13 18h3v1H13ZM9 19h6v1H9ZM10 20h4v1H10ZM10 21h4v1H10ZM11 22h2v1H11Z",name:"場所",line:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},train:{16:"M5 0h6v1H5ZM2 1h12v1H2ZM1 2h14v1H1ZM1 3h2v1H1ZM13 3h2v1H13ZM1 4h2v1H1ZM13 4h2v1H13ZM1 5h2v1H1ZM5 5h6v1H5ZM13 5h2v1H13ZM1 6h2v1H1ZM5 6h6v1H5ZM13 6h2v1H13ZM1 7h2v1H1ZM13 7h2v1H13ZM1 8h2v1H1ZM4 8h2v1H4ZM10 8h2v1H10ZM13 8h2v1H13ZM1 9h2v1H1ZM4 9h2v1H4ZM10 9h2v1H10ZM13 9h2v1H13ZM1 10h2v1H1ZM13 10h2v1H13ZM1 11h14v1H1ZM2 12h12v1H2ZM2 13h3v1H2ZM11 13h3v1H11ZM1 14h3v1H1ZM12 14h3v1H12ZM1 15h2v1H1ZM13 15h2v1H13Z",24:"M8 0h8v1H8ZM8 1h8v1H8ZM5 2h14v1H5ZM4 3h16v1H4ZM3 4h3v1H3ZM18 4h3v1H18ZM3 5h2v1H3ZM6 5h12v1H6ZM19 5h2v1H19ZM3 6h2v1H3ZM6 6h12v1H6ZM19 6h2v1H19ZM3 7h2v1H3ZM6 7h2v1H6ZM16 7h2v1H16ZM19 7h2v1H19ZM3 8h2v1H3ZM6 8h2v1H6ZM16 8h2v1H16ZM19 8h2v1H19ZM3 9h2v1H3ZM6 9h2v1H6ZM16 9h2v1H16ZM19 9h2v1H19ZM3 10h2v1H3ZM6 10h12v1H6ZM19 10h2v1H19ZM3 11h2v1H3ZM6 11h12v1H6ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM6 13h2v1H6ZM16 13h2v1H16ZM19 13h2v1H19ZM3 14h2v1H3ZM6 14h2v1H6ZM16 14h2v1H16ZM19 14h2v1H19ZM3 15h2v1H3ZM19 15h2v1H19ZM3 16h3v1H3ZM18 16h3v1H18ZM4 17h16v1H4ZM5 18h14v1H5ZM5 19h3v1H5ZM16 19h3v1H16ZM4 20h3v1H4ZM17 20h3v1H17ZM3 21h3v1H3ZM18 21h3v1H18ZM3 22h2v1H3ZM19 22h2v1H19Z",name:"最寄り駅",line:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3"},wallet:{16:"M2 1h11v1H2ZM1 2h12v1H1ZM0 3h3v1H0ZM11 3h2v1H11ZM0 4h15v1H0ZM0 5h16v1H0ZM0 6h2v1H0ZM14 6h2v1H14ZM0 7h2v1H0ZM9 7h7v1H9ZM0 8h2v1H0ZM9 8h7v1H9ZM0 9h2v1H0ZM9 9h2v1H9ZM14 9h2v1H14ZM0 10h2v1H0ZM9 10h7v1H9ZM0 11h2v1H0ZM9 11h7v1H9ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM1 14h14v1H1Z",24:"M4 3h14v1H4ZM3 4h15v1H3ZM2 5h3v1H2ZM16 5h2v1H16ZM2 6h19v1H2ZM2 7h20v1H2ZM2 8h2v1H2ZM20 8h2v1H20ZM2 9h2v1H2ZM20 9h2v1H20ZM2 10h2v1H2ZM14 10h8v1H14ZM2 11h2v1H2ZM13 11h9v1H13ZM2 12h2v1H2ZM13 12h2v1H13ZM16 12h2v1H16ZM20 12h2v1H20ZM2 13h2v1H2ZM13 13h2v1H13ZM16 13h2v1H16ZM20 13h2v1H20ZM2 14h2v1H2ZM13 14h2v1H13ZM20 14h2v1H20ZM2 15h2v1H2ZM13 15h9v1H13ZM2 16h2v1H2ZM14 16h8v1H14ZM2 17h2v1H2ZM20 17h2v1H20ZM2 18h2v1H2ZM20 18h2v1H20ZM2 19h20v1H2ZM3 20h18v1H3Z",name:"料金",line:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"},ticket:{16:"M0 2h16v1H0ZM0 3h16v1H0ZM0 4h2v1H0ZM9 4h2v1H9ZM14 4h2v1H14ZM0 5h2v1H0ZM14 5h2v1H14ZM0 6h4v1H0ZM12 6h4v1H12ZM1 7h3v1H1ZM9 7h2v1H9ZM12 7h3v1H12ZM2 8h2v1H2ZM9 8h2v1H9ZM12 8h2v1H12ZM0 9h4v1H0ZM12 9h4v1H12ZM0 10h3v1H0ZM13 10h3v1H13ZM0 11h2v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h16v1H0ZM0 13h16v1H0Z",24:"M1 4h22v1H1ZM1 5h22v1H1ZM1 6h2v1H1ZM14 6h2v1H14ZM21 6h2v1H21ZM1 7h2v1H1ZM14 7h2v1H14ZM21 7h2v1H21ZM1 8h2v1H1ZM21 8h2v1H21ZM1 9h4v1H1ZM19 9h4v1H19ZM2 10h4v1H2ZM14 10h2v1H14ZM18 10h4v1H18ZM4 11h2v1H4ZM14 11h2v1H14ZM18 11h2v1H18ZM4 12h2v1H4ZM14 12h2v1H14ZM18 12h2v1H18ZM2 13h4v1H2ZM18 13h4v1H18ZM1 14h4v1H1ZM19 14h4v1H19ZM1 15h2v1H1ZM14 15h2v1H14ZM21 15h2v1H21ZM1 16h2v1H1ZM14 16h2v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM14 17h2v1H14ZM21 17h2v1H21ZM1 18h22v1H1ZM1 19h22v1H1Z",name:"チケット",line:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"},bell:{16:"M7 0h2v1H7ZM7 1h2v1H7ZM5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM3 5h2v1H3ZM11 5h2v1H11ZM3 6h2v1H3ZM11 6h2v1H11ZM3 7h2v1H3ZM11 7h2v1H11ZM3 8h2v1H3ZM11 8h2v1H11ZM2 9h3v1H2ZM11 9h3v1H11ZM1 10h3v1H1ZM12 10h3v1H12ZM1 11h14v1H1ZM1 12h14v1H1ZM6 14h4v1H6ZM6 15h4v1H6Z",24:"M11 1h2v1H11ZM11 2h2v1H11ZM9 3h6v1H9ZM8 4h8v1H8ZM7 5h3v1H7ZM14 5h3v1H14ZM6 6h3v1H6ZM15 6h3v1H15ZM5 7h3v1H5ZM16 7h3v1H16ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM17 9h2v1H17ZM5 10h2v1H5ZM17 10h2v1H17ZM5 11h2v1H5ZM17 11h2v1H17ZM5 12h2v1H5ZM17 12h2v1H17ZM5 13h2v1H5ZM17 13h2v1H17ZM4 14h3v1H4ZM17 14h3v1H17ZM3 15h3v1H3ZM18 15h3v1H18ZM3 16h2v1H3ZM19 16h2v1H19ZM3 17h18v1H3ZM3 18h18v1H3ZM9 20h2v1H9ZM13 20h2v1H13ZM9 21h6v1H9ZM10 22h4v1H10Z",name:"お知らせ",line:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5"},sharing:{16:"M5 0h6v1H5ZM4 1h8v1H4ZM3 2h3v1H3ZM10 2h3v1H10ZM3 3h2v1H3ZM11 3h2v1H11ZM3 4h2v1H3ZM11 4h2v1H11ZM3 5h2v1H3ZM11 5h2v1H11ZM2 6h12v1H2ZM1 7h14v1H1ZM1 8h2v1H1ZM13 8h2v1H13ZM1 9h2v1H1ZM7 9h2v1H7ZM13 9h2v1H13ZM1 10h2v1H1ZM7 10h2v1H7ZM13 10h2v1H13ZM1 11h2v1H1ZM7 11h2v1H7ZM13 11h2v1H13ZM1 12h2v1H1ZM7 12h2v1H7ZM13 12h2v1H13ZM1 13h2v1H1ZM13 13h2v1H13ZM1 14h14v1H1ZM2 15h12v1H2Z",24:"M9 2h6v1H9ZM8 3h8v1H8ZM7 4h3v1H7ZM14 4h3v1H14ZM6 5h3v1H6ZM15 5h3v1H15ZM6 6h2v1H6ZM16 6h2v1H16ZM6 7h2v1H6ZM16 7h2v1H16ZM6 8h2v1H6ZM16 8h2v1H16ZM4 9h16v1H4ZM3 10h18v1H3ZM3 11h2v1H3ZM19 11h2v1H19ZM3 12h2v1H3ZM19 12h2v1H19ZM3 13h2v1H3ZM11 13h2v1H11ZM19 13h2v1H19ZM3 14h2v1H3ZM11 14h2v1H11ZM19 14h2v1H19ZM3 15h2v1H3ZM11 15h2v1H11ZM19 15h2v1H19ZM3 16h2v1H3ZM11 16h2v1H11ZM19 16h2v1H19ZM3 17h2v1H3ZM11 17h2v1H11ZM19 17h2v1H19ZM3 18h2v1H3ZM19 18h2v1H19ZM3 19h2v1H3ZM19 19h2v1H19ZM3 20h18v1H3ZM4 21h16v1H4Z",name:"共有とプライバシー",line:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2"},photo:{16:"M0 1h16v1H0ZM0 2h16v1H0ZM0 3h2v1H0ZM14 3h2v1H14ZM0 4h2v1H0ZM10 4h2v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM10 5h2v1H10ZM14 5h2v1H14ZM0 6h2v1H0ZM5 6h2v1H5ZM14 6h2v1H14ZM0 7h2v1H0ZM4 7h4v1H4ZM11 7h2v1H11ZM14 7h2v1H14ZM0 8h2v1H0ZM3 8h13v1H3ZM0 9h5v1H0ZM7 9h9v1H7ZM0 10h4v1H0ZM8 10h3v1H8ZM13 10h3v1H13ZM0 11h3v1H0ZM9 11h2v1H9ZM14 11h2v1H14ZM0 12h2v1H0ZM14 12h2v1H14ZM0 13h16v1H0ZM0 14h16v1H0Z",24:"M2 3h20v1H2ZM1 4h22v1H1ZM1 5h2v1H1ZM21 5h2v1H21ZM1 6h2v1H1ZM21 6h2v1H21ZM1 7h2v1H1ZM15 7h3v1H15ZM21 7h2v1H21ZM1 8h2v1H1ZM15 8h3v1H15ZM21 8h2v1H21ZM1 9h2v1H1ZM8 9h2v1H8ZM15 9h3v1H15ZM21 9h2v1H21ZM1 10h2v1H1ZM7 10h4v1H7ZM17 10h2v1H17ZM21 10h2v1H21ZM1 11h2v1H1ZM6 11h6v1H6ZM16 11h4v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM5 12h3v1H5ZM10 12h3v1H10ZM15 12h8v1H15ZM1 13h2v1H1ZM4 13h3v1H4ZM11 13h6v1H11ZM19 13h4v1H19ZM1 14h5v1H1ZM12 14h4v1H12ZM20 14h3v1H20ZM1 15h4v1H1ZM13 15h3v1H13ZM21 15h2v1H21ZM1 16h3v1H1ZM14 16h3v1H14ZM21 16h2v1H21ZM1 17h2v1H1ZM15 17h2v1H15ZM21 17h2v1H21ZM1 18h2v1H1ZM21 18h2v1H21ZM1 19h22v1H1ZM2 20h20v1H2Z",name:"写真",line:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},book:{16:"M0 2h6v1H0ZM10 2h6v1H10ZM0 3h16v1H0ZM0 4h2v1H0ZM5 4h6v1H5ZM14 4h2v1H14ZM0 5h2v1H0ZM7 5h2v1H7ZM14 5h2v1H14ZM0 6h2v1H0ZM7 6h2v1H7ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h2v1H7ZM14 7h2v1H14ZM0 8h2v1H0ZM7 8h2v1H7ZM14 8h2v1H14ZM0 9h2v1H0ZM7 9h2v1H7ZM14 9h2v1H14ZM0 10h2v1H0ZM7 10h2v1H7ZM14 10h2v1H14ZM0 11h2v1H0ZM7 11h2v1H7ZM14 11h2v1H14ZM0 12h6v1H0ZM7 12h2v1H7ZM10 12h6v1H10ZM0 13h16v1H0ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M1 4h8v1H1ZM15 4h8v1H15ZM1 5h10v1H1ZM13 5h10v1H13ZM1 6h2v1H1ZM8 6h8v1H8ZM21 6h2v1H21ZM1 7h2v1H1ZM10 7h4v1H10ZM21 7h2v1H21ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h2v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM11 13h2v1H11ZM21 13h2v1H21ZM1 14h2v1H1ZM11 14h2v1H11ZM21 14h2v1H21ZM1 15h2v1H1ZM11 15h2v1H11ZM21 15h2v1H21ZM1 16h2v1H1ZM11 16h2v1H11ZM21 16h2v1H21ZM1 17h2v1H1ZM11 17h2v1H11ZM21 17h2v1H21ZM1 18h8v1H1ZM11 18h2v1H11ZM15 18h8v1H15ZM1 19h22v1H1ZM8 20h8v1H8ZM10 21h4v1H10Z",name:"取扱説明書",line:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},chat:{16:"M1 1h11v1H1ZM0 2h12v1H0ZM0 3h2v1H0ZM10 3h2v1H10ZM0 4h2v1H0ZM10 4h2v1H10ZM0 5h2v1H0ZM10 5h2v1H10ZM13 5h2v1H13ZM0 6h2v1H0ZM10 6h2v1H10ZM13 6h3v1H13ZM0 7h2v1H0ZM10 7h2v1H10ZM14 7h2v1H14ZM0 8h2v1H0ZM10 8h2v1H10ZM14 8h2v1H14ZM0 9h2v1H0ZM4 9h8v1H4ZM14 9h2v1H14ZM0 10h2v1H0ZM3 10h9v1H3ZM14 10h2v1H14ZM0 11h5v1H0ZM14 11h2v1H14ZM0 12h4v1H0ZM7 12h6v1H7ZM14 12h2v1H14ZM0 13h2v1H0ZM7 13h9v1H7ZM12 14h4v1H12ZM14 15h2v1H14Z",24:"M3 2h13v1H3ZM2 3h15v1H2ZM1 4h3v1H1ZM15 4h3v1H15ZM1 5h2v1H1ZM16 5h2v1H16ZM1 6h2v1H1ZM16 6h2v1H16ZM1 7h2v1H1ZM16 7h2v1H16ZM19 7h2v1H19ZM1 8h2v1H1ZM5 8h2v1H5ZM8 8h2v1H8ZM11 8h2v1H11ZM16 8h2v1H16ZM19 8h3v1H19ZM1 9h2v1H1ZM5 9h2v1H5ZM8 9h2v1H8ZM11 9h2v1H11ZM16 9h2v1H16ZM20 9h3v1H20ZM1 10h2v1H1ZM16 10h2v1H16ZM21 10h2v1H21ZM1 11h2v1H1ZM16 11h2v1H16ZM21 11h2v1H21ZM1 12h2v1H1ZM16 12h2v1H16ZM21 12h2v1H21ZM1 13h2v1H1ZM15 13h3v1H15ZM21 13h2v1H21ZM1 14h2v1H1ZM6 14h11v1H6ZM21 14h2v1H21ZM1 15h2v1H1ZM5 15h11v1H5ZM21 15h2v1H21ZM1 16h6v1H1ZM21 16h2v1H21ZM1 17h5v1H1ZM21 17h2v1H21ZM1 18h3v1H1ZM10 18h9v1H10ZM21 18h2v1H21ZM1 19h2v1H1ZM10 19h10v1H10ZM21 19h2v1H21ZM18 20h5v1H18ZM19 21h4v1H19ZM21 22h2v1H21Z",name:"会話",line:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"},reply:{16:"M6 1h2v1H6ZM5 2h3v1H5ZM4 3h4v1H4ZM3 4h5v1H3ZM2 5h3v1H2ZM6 5h6v1H6ZM1 6h3v1H1ZM6 6h7v1H6ZM0 7h3v1H0ZM11 7h3v1H11ZM0 8h3v1H0ZM12 8h3v1H12ZM1 9h3v1H1ZM6 9h3v1H6ZM13 9h2v1H13ZM2 10h3v1H2ZM6 10h6v1H6ZM13 10h2v1H13ZM3 11h13v1H3ZM4 12h4v1H4ZM11 12h5v1H11ZM5 13h3v1H5ZM12 13h4v1H12ZM6 14h2v1H6ZM14 14h2v1H14Z",24:"M9 3h2v1H9ZM8 4h3v1H8ZM7 5h4v1H7ZM6 6h5v1H6ZM5 7h3v1H5ZM9 7h2v1H9ZM4 8h3v1H4ZM9 8h7v1H9ZM3 9h3v1H3ZM9 9h9v1H9ZM2 10h3v1H2ZM15 10h5v1H15ZM1 11h3v1H1ZM17 11h4v1H17ZM1 12h3v1H1ZM19 12h2v1H19ZM2 13h3v1H2ZM19 13h3v1H19ZM3 14h3v1H3ZM9 14h5v1H9ZM20 14h2v1H20ZM4 15h3v1H4ZM9 15h9v1H9ZM20 15h3v1H20ZM5 16h3v1H5ZM9 16h2v1H9ZM13 16h6v1H13ZM21 16h2v1H21ZM6 17h5v1H6ZM17 17h6v1H17ZM7 18h4v1H7ZM18 18h5v1H18ZM8 19h3v1H8ZM20 19h3v1H20ZM9 20h2v1H9ZM21 20h2v1H21Z",name:"返信",line:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z"},edit:{16:"M10 1h2v1H10ZM9 2h4v1H9ZM8 3h6v1H8ZM7 4h4v1H7ZM12 4h3v1H12ZM6 5h9v1H6ZM5 6h3v1H5ZM10 6h4v1H10ZM4 7h3v1H4ZM10 7h3v1H10ZM3 8h3v1H3ZM9 8h3v1H9ZM2 9h3v1H2ZM8 9h3v1H8ZM1 10h3v1H1ZM7 10h3v1H7ZM1 11h2v1H1ZM6 11h3v1H6ZM1 12h2v1H1ZM5 12h3v1H5ZM0 13h7v1H0ZM0 14h6v1H0ZM0 15h4v1H0Z",24:"M16 1h2v1H16ZM15 2h4v1H15ZM14 3h6v1H14ZM13 4h3v1H13ZM18 4h3v1H18ZM12 5h4v1H12ZM19 5h3v1H19ZM11 6h6v1H11ZM20 6h3v1H20ZM10 7h3v1H10ZM15 7h3v1H15ZM20 7h3v1H20ZM9 8h3v1H9ZM16 8h6v1H16ZM8 9h3v1H8ZM17 9h4v1H17ZM7 10h3v1H7ZM17 10h3v1H17ZM6 11h3v1H6ZM16 11h3v1H16ZM5 12h3v1H5ZM15 12h3v1H15ZM4 13h3v1H4ZM14 13h3v1H14ZM3 14h3v1H3ZM13 14h3v1H13ZM3 15h3v1H3ZM12 15h3v1H12ZM3 16h4v1H3ZM11 16h3v1H11ZM3 17h5v1H3ZM10 17h3v1H10ZM2 18h3v1H2ZM6 18h6v1H6ZM2 19h2v1H2ZM6 19h5v1H6ZM2 20h8v1H2ZM2 21h5v1H2Z",name:"書く",line:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4"},zoom:{16:"M3 0h6v1H3ZM2 1h8v1H2ZM1 2h3v1H1ZM8 2h3v1H8ZM0 3h3v1H0ZM5 3h1v1H5ZM9 3h3v1H9ZM0 4h2v1H0ZM5 4h1v1H5ZM10 4h2v1H10ZM0 5h2v1H0ZM3 5h5v1H3ZM10 5h2v1H10ZM0 6h2v1H0ZM5 6h1v1H5ZM10 6h2v1H10ZM0 7h2v1H0ZM5 7h1v1H5ZM10 7h2v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h10v1H2ZM3 11h6v1H3ZM10 11h3v1H10ZM11 12h3v1H11ZM12 13h3v1H12ZM13 14h3v1H13ZM14 15h2v1H14Z",24:"M5 1h8v1H5ZM4 2h10v1H4ZM3 3h3v1H3ZM12 3h3v1H12ZM2 4h3v1H2ZM13 4h3v1H13ZM1 5h3v1H1ZM8 5h2v1H8ZM14 5h3v1H14ZM1 6h2v1H1ZM8 6h2v1H8ZM15 6h2v1H15ZM1 7h2v1H1ZM8 7h2v1H8ZM15 7h2v1H15ZM1 8h2v1H1ZM5 8h8v1H5ZM15 8h2v1H15ZM1 9h2v1H1ZM5 9h8v1H5ZM15 9h2v1H15ZM1 10h2v1H1ZM8 10h2v1H8ZM15 10h2v1H15ZM1 11h2v1H1ZM8 11h2v1H8ZM15 11h2v1H15ZM1 12h3v1H1ZM8 12h2v1H8ZM14 12h3v1H14ZM2 13h3v1H2ZM13 13h3v1H13ZM3 14h3v1H3ZM12 14h4v1H12ZM4 15h13v1H4ZM5 16h8v1H5ZM15 16h3v1H15ZM16 17h3v1H16ZM17 18h3v1H17ZM18 19h3v1H18ZM19 20h3v1H19ZM20 21h3v1H20ZM21 22h2v1H21Z",name:"拡大",line:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"},trash:{16:"M5 0h6v1H5ZM5 1h6v1H5ZM5 2h2v1H5ZM9 2h2v1H9ZM0 3h16v1H0ZM0 4h16v1H0ZM2 5h2v1H2ZM12 5h2v1H12ZM2 6h2v1H2ZM7 6h2v1H7ZM12 6h2v1H12ZM2 7h2v1H2ZM7 7h2v1H7ZM12 7h2v1H12ZM2 8h2v1H2ZM7 8h2v1H7ZM12 8h2v1H12ZM2 9h2v1H2ZM7 9h2v1H7ZM12 9h2v1H12ZM2 10h2v1H2ZM7 10h2v1H7ZM12 10h2v1H12ZM2 11h2v1H2ZM7 11h2v1H7ZM12 11h2v1H12ZM2 12h2v1H2ZM7 12h2v1H7ZM12 12h2v1H12ZM2 13h2v1H2ZM12 13h2v1H12ZM2 14h12v1H2ZM3 15h10v1H3Z",24:"M8 2h8v1H8ZM8 3h8v1H8ZM8 4h2v1H8ZM14 4h2v1H14ZM2 5h20v1H2ZM2 6h20v1H2ZM5 7h2v1H5ZM17 7h2v1H17ZM5 8h2v1H5ZM17 8h2v1H17ZM5 9h2v1H5ZM9 9h2v1H9ZM13 9h2v1H13ZM17 9h2v1H17ZM5 10h2v1H5ZM9 10h2v1H9ZM13 10h2v1H13ZM17 10h2v1H17ZM5 11h2v1H5ZM9 11h2v1H9ZM13 11h2v1H13ZM17 11h2v1H17ZM5 12h2v1H5ZM9 12h2v1H9ZM13 12h2v1H13ZM17 12h2v1H17ZM5 13h2v1H5ZM9 13h2v1H9ZM13 13h2v1H13ZM17 13h2v1H17ZM5 14h2v1H5ZM9 14h2v1H9ZM13 14h2v1H13ZM17 14h2v1H17ZM5 15h2v1H5ZM9 15h2v1H9ZM13 15h2v1H13ZM17 15h2v1H17ZM5 16h2v1H5ZM9 16h2v1H9ZM13 16h2v1H13ZM17 16h2v1H17ZM5 17h2v1H5ZM9 17h2v1H9ZM13 17h2v1H13ZM17 17h2v1H17ZM5 18h2v1H5ZM17 18h2v1H17ZM5 19h2v1H5ZM17 19h2v1H17ZM5 20h14v1H5ZM6 21h12v1H6Z",name:"削除",line:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"},eye:{16:"M5 2h6v1H5ZM4 3h8v1H4ZM3 4h3v1H3ZM10 4h3v1H10ZM2 5h3v1H2ZM11 5h3v1H11ZM1 6h3v1H1ZM6 6h4v1H6ZM12 6h3v1H12ZM0 7h3v1H0ZM6 7h4v1H6ZM13 7h3v1H13ZM0 8h3v1H0ZM6 8h4v1H6ZM13 8h3v1H13ZM1 9h3v1H1ZM6 9h4v1H6ZM12 9h3v1H12ZM2 10h3v1H2ZM11 10h3v1H11ZM3 11h3v1H3ZM10 11h3v1H10ZM4 12h8v1H4ZM5 13h6v1H5Z",24:"M7 5h10v1H7ZM6 6h12v1H6ZM5 7h3v1H5ZM16 7h3v1H16ZM4 8h3v1H4ZM17 8h3v1H17ZM3 9h3v1H3ZM10 9h4v1H10ZM18 9h3v1H18ZM2 10h3v1H2ZM9 10h6v1H9ZM19 10h3v1H19ZM1 11h3v1H1ZM9 11h2v1H9ZM13 11h2v1H13ZM20 11h3v1H20ZM1 12h3v1H1ZM9 12h2v1H9ZM13 12h2v1H13ZM20 12h3v1H20ZM2 13h3v1H2ZM9 13h6v1H9ZM19 13h3v1H19ZM3 14h3v1H3ZM10 14h4v1H10ZM18 14h3v1H18ZM4 15h3v1H4ZM17 15h3v1H17ZM5 16h3v1H5ZM16 16h3v1H16ZM6 17h12v1H6ZM7 18h10v1H7Z",name:"確認",line:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"},external:{16:"M9 0h7v1H9ZM9 1h7v1H9ZM0 2h7v1H0ZM12 2h4v1H12ZM0 3h7v1H0ZM11 3h5v1H11ZM0 4h2v1H0ZM10 4h3v1H10ZM14 4h2v1H14ZM0 5h2v1H0ZM9 5h3v1H9ZM14 5h2v1H14ZM0 6h2v1H0ZM8 6h3v1H8ZM14 6h2v1H14ZM0 7h2v1H0ZM7 7h3v1H7ZM0 8h2v1H0ZM6 8h3v1H6ZM0 9h2v1H0ZM6 9h2v1H6ZM12 9h2v1H12ZM0 10h2v1H0ZM12 10h2v1H12ZM0 11h2v1H0ZM12 11h2v1H12ZM0 12h2v1H0ZM12 12h2v1H12ZM0 13h2v1H0ZM12 13h2v1H12ZM0 14h14v1H0ZM0 15h14v1H0Z",24:"M14 2h8v1H14ZM14 3h8v1H14ZM2 4h10v1H2ZM18 4h4v1H18ZM2 5h10v1H2ZM17 5h5v1H17ZM2 6h2v1H2ZM16 6h3v1H16ZM20 6h2v1H20ZM2 7h2v1H2ZM15 7h3v1H15ZM20 7h2v1H20ZM2 8h2v1H2ZM14 8h3v1H14ZM20 8h2v1H20ZM2 9h2v1H2ZM13 9h3v1H13ZM20 9h2v1H20ZM2 10h2v1H2ZM12 10h3v1H12ZM2 11h2v1H2ZM11 11h3v1H11ZM2 12h2v1H2ZM10 12h3v1H10ZM18 12h2v1H18ZM2 13h2v1H2ZM10 13h2v1H10ZM18 13h2v1H18ZM2 14h2v1H2ZM18 14h2v1H18ZM2 15h2v1H2ZM18 15h2v1H18ZM2 16h2v1H2ZM18 16h2v1H18ZM2 17h2v1H2ZM18 17h2v1H18ZM2 18h2v1H2ZM18 18h2v1H18ZM2 19h2v1H2ZM18 19h2v1H18ZM2 20h18v1H2ZM2 21h18v1H2Z",name:"外部ページ",line:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"},check:{16:"M14 3h2v1H14ZM13 4h3v1H13ZM12 5h3v1H12ZM11 6h3v1H11ZM0 7h2v1H0ZM10 7h3v1H10ZM0 8h3v1H0ZM9 8h3v1H9ZM1 9h3v1H1ZM8 9h3v1H8ZM2 10h3v1H2ZM7 10h3v1H7ZM3 11h6v1H3ZM4 12h4v1H4ZM5 13h2v1H5Z",24:"M20 5h2v1H20ZM19 6h3v1H19ZM18 7h3v1H18ZM17 8h3v1H17ZM16 9h3v1H16ZM15 10h3v1H15ZM2 11h2v1H2ZM14 11h3v1H14ZM2 12h3v1H2ZM13 12h3v1H13ZM3 13h3v1H3ZM12 13h3v1H12ZM4 14h3v1H4ZM11 14h3v1H11ZM5 15h3v1H5ZM10 15h3v1H10ZM6 16h6v1H6ZM7 17h4v1H7ZM8 18h2v1H8Z",name:"チェック",line:"M4 12l5 5L20 6"},plus:{16:"M7 2h2v1H7ZM7 3h2v1H7ZM7 4h2v1H7ZM7 5h2v1H7ZM7 6h2v1H7ZM2 7h12v1H2ZM2 8h12v1H2ZM7 9h2v1H7ZM7 10h2v1H7ZM7 11h2v1H7ZM7 12h2v1H7ZM7 13h2v1H7Z",24:"M11 4h2v1H11ZM11 5h2v1H11ZM11 6h2v1H11ZM11 7h2v1H11ZM11 8h2v1H11ZM11 9h2v1H11ZM11 10h2v1H11ZM4 11h16v1H4ZM4 12h16v1H4ZM11 13h2v1H11ZM11 14h2v1H11ZM11 15h2v1H11ZM11 16h2v1H11ZM11 17h2v1H11ZM11 18h2v1H11ZM11 19h2v1H11Z",name:"追加",line:"M12 4V20M4 12H20"},minus:{16:"M2 7h12v1H2ZM2 8h12v1H2Z",24:"M4 11h16v1H4ZM4 12h16v1H4Z",name:"減らす",line:"M4 12H20"},cross:{16:"M2 2h2v1H2ZM12 2h2v1H12ZM2 3h3v1H2ZM11 3h3v1H11ZM3 4h3v1H3ZM10 4h3v1H10ZM4 5h3v1H4ZM9 5h3v1H9ZM5 6h6v1H5ZM6 7h4v1H6ZM6 8h4v1H6ZM5 9h6v1H5ZM4 10h3v1H4ZM9 10h3v1H9ZM3 11h3v1H3ZM10 11h3v1H10ZM2 12h3v1H2ZM11 12h3v1H11ZM2 13h2v1H2ZM12 13h2v1H12Z",24:"M4 4h2v1H4ZM18 4h2v1H18ZM4 5h3v1H4ZM17 5h3v1H17ZM5 6h3v1H5ZM16 6h3v1H16ZM6 7h3v1H6ZM15 7h3v1H15ZM7 8h3v1H7ZM14 8h3v1H14ZM8 9h3v1H8ZM13 9h3v1H13ZM9 10h6v1H9ZM10 11h4v1H10ZM10 12h4v1H10ZM9 13h6v1H9ZM8 14h3v1H8ZM13 14h3v1H13ZM7 15h3v1H7ZM14 15h3v1H14ZM6 16h3v1H6ZM15 16h3v1H15ZM5 17h3v1H5ZM16 17h3v1H16ZM4 18h3v1H4ZM17 18h3v1H17ZM4 19h2v1H4ZM18 19h2v1H18Z",name:"閉じる",line:"M5 5L19 19M5 19L19 5"},back:{16:"M10 2h2v1H10ZM9 3h3v1H9ZM8 4h3v1H8ZM6 5h4v1H6ZM5 6h4v1H5ZM4 7h3v1H4ZM4 8h3v1H4ZM5 9h3v1H5ZM6 10h4v1H6ZM7 11h4v1H7ZM9 12h3v1H9ZM10 13h2v1H10Z",24:"M16 4h2v1H16ZM15 5h3v1H15ZM13 6h4v1H13ZM12 7h4v1H12ZM11 8h3v1H11ZM9 9h4v1H9ZM8 10h4v1H8ZM7 11h3v1H7ZM7 12h3v1H7ZM8 13h4v1H8ZM9 14h4v1H9ZM11 15h3v1H11ZM12 16h4v1H12ZM13 17h4v1H13ZM15 18h3v1H15ZM16 19h2v1H16Z",name:"戻る",line:"M15 5l-7 7 7 7"},next:{16:"M4 2h2v1H4ZM4 3h3v1H4ZM5 4h3v1H5ZM6 5h4v1H6ZM7 6h4v1H7ZM9 7h3v1H9ZM9 8h3v1H9ZM8 9h3v1H8ZM6 10h4v1H6ZM5 11h4v1H5ZM4 12h3v1H4ZM4 13h2v1H4Z",24:"M6 4h2v1H6ZM6 5h3v1H6ZM7 6h4v1H7ZM8 7h4v1H8ZM10 8h3v1H10ZM11 9h4v1H11ZM12 10h4v1H12ZM14 11h3v1H14ZM14 12h3v1H14ZM12 13h4v1H12ZM11 14h4v1H11ZM10 15h3v1H10ZM8 16h4v1H8ZM7 17h4v1H7ZM6 18h3v1H6ZM6 19h2v1H6Z",name:"進む",line:"M9 5l7 7-7 7"},stack:{16:"M7 2h2v1H7ZM6 3h4v1H6ZM5 4h6v1H5ZM4 5h3v1H4ZM9 5h3v1H9ZM3 6h3v1H3ZM10 6h3v1H10ZM2 7h3v1H2ZM11 7h3v1H11ZM2 8h3v1H2ZM11 8h3v1H11ZM3 9h3v1H3ZM10 9h3v1H10ZM4 10h3v1H4ZM9 10h3v1H9ZM2 11h2v1H2ZM5 11h6v1H5ZM12 11h2v1H12ZM2 12h12v1H2ZM3 13h10v1H3ZM5 14h6v1H5ZM7 15h2v1H7Z",24:"M11 4h2v1H11ZM10 5h4v1H10ZM9 6h6v1H9ZM8 7h3v1H8ZM13 7h3v1H13ZM7 8h3v1H7ZM14 8h3v1H14ZM6 9h3v1H6ZM15 9h3v1H15ZM5 10h3v1H5ZM16 10h3v1H16ZM4 11h3v1H4ZM17 11h3v1H17ZM4 12h3v1H4ZM17 12h3v1H17ZM5 13h3v1H5ZM16 13h3v1H16ZM6 14h3v1H6ZM15 14h3v1H15ZM4 15h2v1H4ZM7 15h3v1H7ZM14 15h3v1H14ZM18 15h2v1H18ZM4 16h3v1H4ZM8 16h3v1H8ZM13 16h3v1H13ZM17 16h3v1H17ZM5 17h3v1H5ZM9 17h6v1H9ZM16 17h3v1H16ZM6 18h3v1H6ZM10 18h4v1H10ZM15 18h3v1H15ZM7 19h3v1H7ZM11 19h2v1H11ZM14 19h3v1H14ZM8 20h3v1H8ZM13 20h3v1H13ZM9 21h6v1H9ZM10 22h4v1H10ZM11 23h2v1H11Z",name:"重ねる",line:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"},clock:{16:"M5 1h6v1H5ZM4 2h8v1H4ZM3 3h3v1H3ZM10 3h3v1H10ZM2 4h3v1H2ZM7 4h2v1H7ZM11 4h3v1H11ZM1 5h3v1H1ZM7 5h2v1H7ZM12 5h3v1H12ZM1 6h2v1H1ZM7 6h2v1H7ZM13 6h2v1H13ZM1 7h2v1H1ZM7 7h2v1H7ZM13 7h2v1H13ZM1 8h2v1H1ZM7 8h4v1H7ZM13 8h2v1H13ZM1 9h2v1H1ZM8 9h3v1H8ZM13 9h2v1H13ZM1 10h3v1H1ZM12 10h3v1H12ZM2 11h3v1H2ZM11 11h3v1H11ZM3 12h3v1H3ZM10 12h3v1H10ZM4 13h8v1H4ZM5 14h6v1H5Z",24:"M7 1h10v1H7ZM6 2h12v1H6ZM5 3h3v1H5ZM16 3h3v1H16ZM4 4h3v1H4ZM17 4h3v1H17ZM3 5h3v1H3ZM11 5h2v1H11ZM18 5h3v1H18ZM2 6h3v1H2ZM11 6h2v1H11ZM19 6h3v1H19ZM1 7h3v1H1ZM11 7h2v1H11ZM20 7h3v1H20ZM1 8h2v1H1ZM11 8h2v1H11ZM21 8h2v1H21ZM1 9h2v1H1ZM11 9h2v1H11ZM21 9h2v1H21ZM1 10h2v1H1ZM11 10h2v1H11ZM21 10h2v1H21ZM1 11h2v1H1ZM11 11h2v1H11ZM21 11h2v1H21ZM1 12h2v1H1ZM11 12h4v1H11ZM21 12h2v1H21ZM1 13h2v1H1ZM12 13h4v1H12ZM21 13h2v1H21ZM1 14h2v1H1ZM14 14h2v1H14ZM21 14h2v1H21ZM1 15h2v1H1ZM21 15h2v1H21ZM1 16h3v1H1ZM20 16h3v1H20ZM2 17h3v1H2ZM19 17h3v1H19ZM3 18h3v1H3ZM18 18h3v1H18ZM4 19h3v1H4ZM17 19h3v1H17ZM5 20h3v1H5ZM16 20h3v1H16ZM6 21h12v1H6ZM7 22h10v1H7Z",name:"時間",line:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"}};var Ba="postchi.letters.self.tryon.v1",Ql=r=>typeof r=="string"&&/^AC-(1[0-9]|2[0-8])$/.test(r);function eh(r){try{let e=JSON.parse(r),t=e.filter(Boolean);if(e.length===3&&e.every(n=>n===null||Ql(n))&&new Set(t).size===t.length)return e}catch{}return[null,null,null]}function w0(r,e){if(!Ql(e))return;let t=r.slice(),n=r.includes(e),i=r.indexOf(n?e:null);if(!(i<0))return t[i]=n?null:e,t}var yn=eh(null),Qi=!1,eo=!1,to=!0,th=()=>{},no=()=>{},Ks,jn,Mi,nh=0,Js,js=new Map;function S0(){for(let r of js.values())r.hidden=!0,r.parentElement?.classList.remove("wearing")}function Qs(){Mi?.pause(),S0(),Js=null}async function jl(r,e){if(Qi||!r)return!1;Qi=!0,eo=!1,no();try{let t;if(r.some(Boolean)&&(jn||!e||!r.every(n=>!n||yn.includes(n)))){if(!jn)throw Error("WebGL2 unavailable");Mi||(Mi=(await Promise.resolve().then(()=>(Jl(),Kl))).studio(jn)),t=await Mi.load(r)}if(Qs(),t||Mi?.clear(),Ks=t,yn=r,nh++,e)try{r.some(Boolean)?localStorage.setItem(Ba,JSON.stringify(r)):localStorage.removeItem(Ba),to=!0}catch{to=!1}return th(),!0}catch(t){return eo=!0,console.warn("試着データを読み込めません",t),!1}finally{Qi=!1,no()}}var rn={init(r){th=r;try{yn=eh(localStorage.getItem(Ba))}catch{to=!1}document.addEventListener("visibilitychange",()=>{document.hidden&&Mi?.pause()})},bind(r){jn=r,yn.some(Boolean)&&jl(yn,!1)},lost(){jn=Ks=void 0,Qs(),eo=!0,no()},get revision(){return nh},draw(r,e,t,n,i){if(!Ks||!n||!jn){Js&&Qs();return}r!==Js&&(Qs(),Js=r);let s=js.get(r);s||(s=document.createElement("canvas"),s.setAttribute("aria-hidden","true"),s.className="self-charms",s.style.pointerEvents="none",s.style.mixBlendMode="normal",s.style.position="absolute",s.style.filter="drop-shadow(2px 4px 3px #20396221)",r.closest(".turn")&&(s.style.inset="0"),r.after(s),js.set(r,s));try{Mi.project(Ks,s,e,t,i),(s.hidden||!r.parentElement.classList.contains("wearing"))&&(s.hidden=!1,r.parentElement.classList.add("wearing"),s.dataset.slots=yn.map(o=>o||"-").join(","))}catch(o){console.warn("試着の表示を停止しました",o),rn.lost()}},sync(r){let e=js.get(r);e&&!e.hidden&&(e.style.transform=r.style.transform+" translate("+e.dataset.shift+"%,"+e.dataset.dy+"%)",e.style.opacity=r.style.opacity)},panel(r,e){let t=c=>r.querySelector(c),n=t(".fit-toggle"),i=t(".more .disclaimer"),s=i.textContent,o=t(".more .fit-actions"),a=null;function h(){let c=yn.filter(Boolean).length;for(let f of r.querySelectorAll("[data-sku]")){let p=yn.includes(f.dataset.sku);f.querySelector(".offer-state").textContent=p?"試着中":"試着",f.setAttribute("aria-label",f.dataset.label+"、"+(p?"試着中":"試着用")+"、詳細"),f.toggleAttribute("data-fitted",p)}let l=!!a,d=l&&yn.includes(a);if(o.classList.toggle("trying",l),n.hidden=!l,!l){i.textContent=s;return}let u=!d&&c===3;n.disabled=Qi||u||!jn&&!d,n.textContent=Qi?"準備中…":d?"外す":u?"3つまで":"試着する",i.textContent=Qi?"試着を準備しています":jn?eo?"表示できませんでした。もう一度お試しください。":u?"試着中のチャームを1つ外してください。":to?"試着用　·　このブラウザに保存　·　"+c+" / 3":"試着用　·　保存できないため今回のみ":"試着にはWebGL 2が必要です",t(".more .spec .state").textContent=d?"試着中":"試着用"}return n.onclick=async c=>{let l=a;if(!l||n.disabled)return;await jl(w0(yn,l),!0)&&l===a&&t("dialog").open&&(c.isTrusted&&Be.menu(),e())},no=h,c=>{a=c?.type==="charm"?"AC-"+c.no:null,a||(t(".more .spec .state").textContent="未所持"),h()}}};var ih=`body.product .viewer .color-key{position:absolute;right:3%;bottom:4%;width:44px;height:44px;color:var(--mute,#516079);z-index:3;touch-action:manipulation;border-radius:50%}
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
`;var rh=`.fit-actions.trying{display:flex;gap:12px;padding:15px 6px}
.more .fit-actions.trying .return{margin:0;flex:.95;font-size:14px}
.more .fit-toggle{color:#12648a}
.more .fit-toggle:not(:disabled):before,.extras [data-fitted] .offer-state:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:#fa568d;box-shadow:0 0 5px #fa568d77,inset 0 1px 2px #fff9;margin-right:6px}
.extras [data-fitted] .offer-state{color:#12648a}
.extras [data-fitted] .offer-state:before{margin-right:3px}
.more:has(.trying) .spec b:last-child,.extras [data-sku] .offer b{display:none}
.extras [data-sku] .offer{justify-content:center;gap:6px}
@media(max-width:360px){.more .fit-actions.trying .key{font-size:13px}}
`;var sh=`*{box-sizing:border-box} .pack{--eo:#e44081;--slate:#334660;position:relative;display:block;isolation:isolate;container-type:inline-size;aspect-ratio:168/242;width:100%;text-align:left;font-family:var(--seed);color:#203753}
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
`;var oh=`.bar{padding-bottom:11px}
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
`;var C0=[["10","Nebula Milk","Nebula 乳白",0,76,.414349,.091473],["11","Nebula Aqua","Nebula クリア",3,76,.414349,.091473],["12","Nebula Lilac","Nebula ライラック",5,76,.414349,.091473],["13","Floppy Disk","ミニフロッピーディスク",3,76,.278548,.092991],["14","UFO","UFO",1,84,.54954,.206639],["15","Letter","封筒",0,83,.255178,.205188],["16","Stamp","切手",5,76,.582588,.119892],["17","Crescent","三日月",3,76,.429843,.117772],["18","Mint Dice","サイコロ",1,76,.263637,.232179],["19","Gummy Bear","グミベア",2,76,.436892,.12701],["20","Headphones","ミニヘッドホン",5,76,.556666,.123805],["21","Planet","惑星",0,81,.5,.155233],["22","Pixel Bolt","ピクセル稲妻",2,78,.579231,.116711],["23","Voxel Toy","ボクセル端末",3,76,.459988,.159386],["24","Air Mail","ラバーストラップ",4,86,.191773,.414808],["25","Postchi","Postchi ロゴ",0,87,.187528,.339502],["26","inue","inue",3,76,.476348,.09911],["27","Nebula Tail","Nebulaのしっぽ",2,78,.477886,.10617],["28","Ice Blue Mini","ミニパッケージ",1,77,.543772,.079929]].map(([r,e,t,n,i,s,o])=>Object.freeze({id:Number(r)-1,no:r,en:e,ja:t,tone:n,size:i,x:s,y:o,type:"charm",chain:!1})),R0=[[3,"Ball Chain","ボールチェーン","chain"],[4,"Red Ring","レッドリング","connector"],[5,"Black Loop","ブラックループ","connector"]].map(([r,e,t,n="charm"])=>Object.freeze({id:r,en:e,ja:t,type:n,chain:n!=="charm",no:"0"+(r+1)})),ah=[...C0,...R0];function ch(r){let e=r?.rare===!0&&r.priceBand==="high"?ah.find(t=>"AC-"+t.no===r.model):null;return["チャーム","チェーンと連結部品"].map((t,n)=>{let i=ah.filter(o=>o.chain===!!n),s=i.includes(e)?e:null;return s&&i.unshift(...i.splice(i.indexOf(s),1)),{name:t,items:i,feature:s}})}var I0=['<path d="M12 4C7 4 3.8 11 3.8 15c0 9.4 16.4 9.4 16.4 0C20.2 11 17 4 12 4Z M14 4V2h2v4M9 10h6v5H9ZM9 18h.1m3 0h.1m3 0h.1"/>','<circle cx="8" cy="6" r="4"/><path d="m9 9 3 3m-1 2 5-5 5 6-5.5 6-6.5-5Z"/>','<path d="M5 11V6Q5 4 7 4H17Q19 4 19 6V11M6 14V12A2 2 0 0 0 2 12V16Q2 18 4 18H20Q22 18 22 16V12A2 2 0 0 0 18 12V14ZM5 18V21M19 18V21"/>','<path d="m9 6 6 6-6 6"/>','<path d="m15 6-6 6 6 6"/>','<path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3m-3 3-3 3a5 5 0 1 1-7-7l3-3m2 5 6-6"/>'],Qn=r=>'<svg aria-hidden="true" class="pic" viewBox="0 0 24 24">'+I0[r]+"</svg>";function lh(r,e,t,n=!1){let{id:i,no:s,en:o,chain:a,tone:h,size:c,x:l,y:d}=r,u=a?"ac-p"+i+".webp":"ac-"+s+(n?"-detail":"-card")+".webp",f="",p="",m='class="catch l'+i+'"';if(!a){let x=50-c/2,g=70.8-c/2;f=` style="width:${c}cqw;height:${c}cqw;left:${x}cqw;top:${g}cqw"`,m=`class="catch" style="left:${x+c*l-.68}cqw;top:30cqw;transform:none;height:${g+c*d-31}cqw"`,p=` style="white-space:nowrap;letter-spacing:0;font-size:${Math.min(10.2,119/(o.length+.7))}cqw"`}return`<span class="sleeve" aria-hidden="true"><span class="pack flexbox n${h??i} ${e?"mini":""} ${a?"pe loops":"pg"}">
  <span class="frame"><span class="in"><span class="logoP"></span><span class="idx">No.<b>${s}</b></span>
   <span class="window"></span><img class="item"${f} draggable="false" alt="" src="${t(u)}">
  </span><span class="inkP"><b${p}>${o}</b><span>AC-${s}</span></span>
  <i class="paper-hole"></i><i class="staple"></i><i class="staple right"></i><i ${m}></i>
  <i class="insert"></i><i class="zipseal"></i><i class="film"></i><i class="trace"></i></span>
 </span></span>`}function hh(r,{trigger:e,asset:t,close:n,spotlight:i,roomMount:s}){let o=q=>r.querySelector(q),a=o("dialog"),h=o("#list"),c=o("nav"),l=o(".grid"),d=o("#back"),u=document.createElement("style");u.textContent=sh+`
`+oh+rh,r.append(u),e.title="ストア",e.setAttribute("aria-label",e.title),o("#panelTitle").textContent="ストア",c.className="types",l.classList.add("device-grid"),c.insertAdjacentHTML("beforebegin",`<nav class="station" aria-label="売り場"><i class="shuttle"></i>
  ${["端末","アクセサリー","ルーム"].map((q,K)=>"<button>"+Qn(K)+q+"</button>").join("")}</nav>`),l.insertAdjacentHTML("afterend",`<div class="departments" hidden></div>
  <section class="room-slot slab" hidden aria-label="ルーム売り場">${Qn(2)}<h2>ルーム</h2><p>家具・壁・床を別画面で試せます。<br>本体の残高や持ち物は変わりません。</p><a class="key" href="/letters/room-study">ROOM試作を開く</a></section>`),o(".surfaces").insertAdjacentHTML("beforeend",`<section class="content more" aria-labelledby="item-title" hidden>
  <div class="stand"><div class="view-pack">
    <button class="cap prev" aria-label="前の商品">${Qn(4)}</button><div class="large-pack"></div>
    <button class="cap next" aria-label="次の商品">${Qn(3)}</button>
   </div>
   <div class="imprintArea ink" aria-live="polite"><div class="caption"><span class="kind"></span><h2 tabindex="-1" id="item-title"></h2></div>
    <div class="spec"><span id="ref"></span><b class="state">未所持</b><b>— pt</b></div></div>
  </div><small class="disclaimer" role="status">展示サンプルのため、購入できません。</small>
  <div class="fit-actions"><button class="key return">一覧に戻る</button><button class="key fit-toggle" hidden>試着する</button></div>
 </section>`);let f=document.createElement("div");f.className="switchboard",h.prepend(f),f.append(o(".station"),c);let p=rn.panel(r,n),m=[...r.querySelectorAll(".station button")],x=o(".departments"),g=o(".more"),T=o(".large-pack"),v=matchMedia("(prefers-reduced-motion: reduce)"),y=0,H=0,_=-1,S,M,b,E=document.createElement("div");E.className="accessory-tabs",E.setAttribute("role","tablist"),E.setAttribute("aria-label","アクセサリーの種類"),E.hidden=!0,f.append(E);let w=ch(i),C=[0,0,0],A=w.map(()=>0),R=0;function N(q){if(q!==R){A[R]=h.scrollTop,R=q;for(let[K,D]of[...E.children].entries())D.setAttribute("aria-selected",String(K===R)),D.tabIndex=K===R?0:-1,x.children[K].hidden=K!==R;h.scrollTop=A[R]}}E.addEventListener("keydown",q=>{if(q.altKey||q.metaKey||q.ctrlKey)return;let K=w.length-1,D={ArrowLeft:R===0?K:R-1,ArrowRight:R===K?0:R+1,Home:0,End:K}[q.key];Number.isInteger(D)&&(q.preventDefault(),q.stopPropagation(),N(D),E.children[R].focus({preventScroll:!0}))});function L(){for(let[q,{items:K,feature:D}]of w.entries()){let Y=document.createElement("button");Y.type="button",Y.id="accessory-tab-"+q,Y.setAttribute("role","tab"),Y.setAttribute("aria-controls","accessory-panel-"+q),Y.setAttribute("aria-selected",String(q===R)),Y.tabIndex=q===R?0:-1,Y.innerHTML=Qn(q?5:1)+(q?"チェーン":"チャーム"),q&&Y.setAttribute("aria-description","連結部品を含む"),Y.onclick=()=>N(q),E.append(Y);let re=document.createElement("section");re.id="accessory-panel-"+q,re.setAttribute("role","tabpanel"),re.setAttribute("aria-labelledby",Y.id),re.hidden=q!==R,re.innerHTML=(D?'<small class="feature-note ink">No. '+D.no+"　希少・高価格帯（仮）</small>":"")+'<div class="grid extras"></div>';let $=re.querySelector(".extras");for(let[ee,Q]of K.entries()){let ce=Q===D,le=document.createElement("button");le.className="pedestal"+(ce?" hero":""),le.dataset.state="未所持",le.dataset.kind=Q.type;let O={charm:"チャーム",chain:"チェーン",connector:"連結部品"}[Q.type];le.setAttribute("aria-label",Q.ja+"、"+O+"、AC-"+Q.no+(ce?"、希少・高価格帯（仮）":"")+"、未所持、価格未定、詳細"),le.innerHTML=lh(Q,!ce,t)+'<span class="offer ink">'+Qn(Q.chain?5:1)+'<span class="offer-state">未所持</span><b>— pt</b>'+Qn(3)+"</span>",Q.chain||(le.dataset.sku="AC-"+Q.no,le.dataset.label=Q.ja+"、チャーム、AC-"+Q.no),le.onclick=()=>Z(ee,le),$.append(le)}x.append(re)}p(null)}function U(){if(!b)return;let{api:q,host:K}=b;b=null;try{q?.destroy()}finally{K.remove(),delete a.dataset.embedded}}function P(){if(!s)return;let q=document.createElement("div");q.className="room-host",a.append(q),a.dataset.embedded="room";let K=b={host:q};try{if(K.api=s(q,{entry:"store",onClose:()=>{b===K&&n()},onSection:D=>{b!==K||!["device","accessories"].includes(D)||(I(D==="device"?0:1),m[H].focus({preventScroll:!0}))}}),typeof K.api?.destroy!="function")throw new TypeError("Expected ROOM destroy()");b!==K&&K.api.destroy()}catch(D){b===K&&(K.api=null,U()),console.error(D)}}function I(q){q===H&&b||(U(),C[H]=h.scrollTop,H=q,a.dataset.section=["device","accessory","room"][q],m.forEach((K,D)=>K.setAttribute("aria-pressed",String(q===D))),o(".shuttle").style.transform="translateX("+100*q+"%)",c.hidden=q!==0,l.inert=q!==0,x.hidden=q!==1,o(".room-slot").hidden=q!==2,q===1&&!E.childElementCount&&L(),E.hidden=q!==1,h.scrollTop=C[q],q===2&&P())}function Z(q,K){_=q;let D=w[R].items[q];if(K&&(y=h.scrollTop,S=K,h.inert=!0,g.hidden=!1,d.style.visibility="",g.scrollTop=0),T.classList.toggle("highlighted",D===w[R].feature),T.innerHTML=lh(D,!1,t,!0),o("#item-title").textContent=D.ja,o("#ref").textContent="AC-"+D.no+"　"+{charm:"チャーム",chain:"チェーン",connector:"連結部品"}[D.type],o(".kind").innerHTML=Qn(D.chain?5:1),p(D),K&&o("#item-title").focus({preventScroll:!0}),M?.cancel(),!v.matches){let Y=S.querySelector(".pack").getBoundingClientRect(),re=T.getBoundingClientRect(),$=K?{transform:"translate("+(Y.left-re.left)+"px,"+(Y.top-re.top)+"px) scale("+Y.width/re.width+")"}:{opacity:.3,transform:"translateY(8px)"};M=T.animate([$,{opacity:1,transform:"none"}],{duration:K?460:210,easing:"cubic-bezier(.18,.74,.24,1)"})}}function z(q=!0){_<0||(M?.cancel(),g.hidden=!0,h.inert=!1,d.style.visibility="hidden",q&&(S.focus({preventScroll:!0}),h.scrollTop=y),_=-1,S=null,p(null))}m.forEach((q,K)=>q.onclick=()=>I(K));function G(q){let K=w[R].items.length;Z((_+q+K)%K)}return o(".prev").onclick=()=>G(-1),o(".next").onclick=()=>G(1),o(".return").onclick=()=>z(),a.addEventListener("keydown",q=>{q.key==="Escape"&&_>=0&&!q.isComposing&&(q.preventDefault(),q.stopPropagation(),z())},!0),I(0),{back(){return _<0?!1:(z(),!0)},reset(){z(!1),I(0),C.fill(0),A.fill(0),h.scrollTop=0}}}var ei={mail:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5.6 4.5h12.8q3.6 0 3.6 3.6v7.8q0 3.6 -3.6 3.6h-12.8q-3.6 0 -3.6 -3.6v-7.8q0 -3.6 3.6 -3.6ZM2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6"/>',home:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z"/>',date:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01"/>',heart:'<g style="display:var(--pp-hollow,inline)"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g><g style="display:var(--pp-solid,none)"><path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/></g>',like:'<path fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z"/>',device:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2M9.6 9h4.8q1.6 0 1.6 1.6v2.8q0 1.6 -1.6 1.6h-4.8q-1.6 0 -1.6 -1.6v-2.8q0 -1.6 1.6 -1.6ZM9 18h.1m2.9 0h.1m2.9 0h.1"/>',room:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21"/>',settings:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5M6 7a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM12 17a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z"/>',cat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"/>',people:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4.5 7.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20"/>',user:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z"/>',pin:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22ZM9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z"/>',train:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 2.6h6q5 0 5 5v6.399999999999999q0 5 -5 5h-6q-5 0 -5 -5v-6.399999999999999q0 -5 5 -5ZM4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3"/>',wallet:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4"/>',ticket:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2"/>',bell:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21"/>',sharing:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M7 10V7a5 5 0 0 1 10 0V10M7 10h10q3 0 3 3v5q0 3 -3 3h-10q-3 0 -3 -3v-5q0 -3 3 -3ZM12 14v2.5"/>',photo:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 4h14q3 0 3 3v10q0 3 -3 3h-14q-3 0 -3 -3v-10q0 -3 3 -3ZM2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2"/>',book:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',chat:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2"/>',reply:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z"/>',edit:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10"/>',zoom:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10h6M10 7v6"/>',trash:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6"/>',eye:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"/>',external:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13"/>',check:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12l5 5L20 6"/>',plus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 4V20M4 12H20"/>',minus:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M4 12H20"/>',cross:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 5L19 19M5 19L19 5"/>',back:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/>',next:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>',stack:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16"/>',clock:'<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M12 3a9 9 0 1 0 .01 0M12 7V12L16 14"/>'};var io=`:host{font:15px/1.55 var(--seed);color:#26354c;--print:#203650;--quiet:#59677b}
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
`;var dh=`/* Settings and shop share panel.css. Use the family tab's resin insert here, too. */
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
`;var uh=`/* Shelf dimensions at 390px: 182px plinth, 168px card, 150.3px device.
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
`;var fh={cherry:`<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,stars:`<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,daisy:Array.from({length:6},(r,e)=>`<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${e*60})" fill="#fffefa"/>`).join("")+'<circle r="2.8" fill="#f7b01e"/>',cloud:`<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`},k0=[[11,8,.84,-12],[44,8,.52,11],[129,10,.63,-8],[156,7,.82,16],[7,44,.68,-14],[88,38,.54,11],[117,51,.74,20],[148,61,1.14,-12],[168,43,.52,16],[26,55,1.02,11],[56,46,.72,-6],[4,76,.82,5],[12,105,1.12,-15],[2,133,.66,10],[8,161,.9,15],[21,188,1.15,-20],[5,208,.65,-6],[47,208,.87,13],[84,207,.56,0],[125,208,.84,-10],[157,201,1.08,20],[140,183,.6,8],[163,164,1.25,-16],[156,142,.66,3],[164,116,.9,10],[154,94,1.1,-8],[166,73,.76,11]],D0=[[24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],[7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]];function N0(r){if(!Object.hasOwn(fh,r))return"";let e="shop-print-"+r,t=r==="stars"?D0.map(([i,s])=>`<circle cx="${i}" cy="${s}" r="1" fill="#fff7c9"/>`).join(""):"",n=k0.map(([i,s,o,a],h)=>(r==="daisy"&&h>3&&(s+=h%2?1.35:-2,a+=h*7),r==="cloud"&&(a=0,h>5&&(s+=h%2?2.7:-2.5,o*=.92)),r==="cherry"&&h>5&&(a-=8,o*=.96),`<use href="#${e}" transform="translate(${i} ${s}) rotate(${a}) scale(${o})" opacity="${o>.7?.94:.71}"/>`)).join("");return`<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${e}">${fh[r]}</g></defs>${t}${n}</svg>`}var U0={ice:"Ice Blue",mint:"Mint Green",violet:"Lavender",rose:"Sakura Pink",mandarin:"Mandarin",dusk:"Midnight",cherry:"Cherry Picnic",stars:"Starry Sky",daisy:"Daisy",cloud:"Cotton Cloud"};function ph({id:r,key:e,pattern:t,name:n,model:i}){return`<span class="sleeve">
    <span class="package" data-print-key="${t?e:"pearl"}">
      <span class="backing" aria-hidden="true">
        ${t?N0(e):""}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${r}</strong></span>
        <span class="toy"><canvas></canvas><img alt="" draggable="false" hidden></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${n}</span>
        <b class="package-name" lang="en" aria-hidden="true">${U0[e]??n}</b>
        <span class="package-model">${i}${t?'<span class="edition">SPECIAL</span>':""}</span>
      </span>
    </span>
  </span>`}var yi=[["01","アイスブルー","ice",!1],["02","チェリーピクニック","cherry",!0],["03","ミントグリーン","mint",!1],["04","ほしぞら","stars",!0],["05","ラベンダー","violet",!1],["06","デイジー","daisy",!0],["07","サクラピンク","rose",!1],["08","チェッカー","checker",!0],["09","マンダリン","mandarin",!1],["10","わたぐも","cloud",!0],["11","ミッドナイト","dusk",!1],["12","ラブレター","love",!0]].map(([r,e,t,n])=>({id:r,name:e,key:t,pattern:n,model:"PP-"+r,price:n?600:300})),mh=new Set(["08","12"]),gh=yi.filter(r=>!mh.has(r.id)),ro=new Map(yi.map(r=>[r.id,r])),F0=["ice","rose","mint","violet"];function vh(r,e=0){return e?F0[e]:ro.get(r).key}var O0="postpet.letters.shell.v1",za="postpet.letters.shop.demo.v1",xh=1200,B0=["ice","mint","violet","rose","dusk"];function z0(r){let e=B0.includes(r)?yi.find(t=>t.key===r).id:"01";return{owned:[...new Set(["01","03",e])],equipped:e,balance:xh}}function V0(r,e){if(!r)return e;try{let{owned:t,equipped:n,balance:i}=JSON.parse(r);if(Array.isArray(t)&&t.every(s=>ro.has(s))&&t.includes(n)&&t.includes("01")&&t.includes("03")&&Number.isSafeInteger(i)&&i>=0&&i<=xh)return{owned:[...new Set(t)],equipped:n,balance:i}}catch{}return e}function Mh(r){let e,t;try{e=r.localStorage,t=e.getItem(O0)}catch{e=null}let n=z0(t),i=new Set,s=n;function o(){if(e)try{s=V0(e.getItem(za),n)}catch{e=null}}function a(){return{...s,owned:[...s.owned],persistent:!!e}}function h(){i.forEach(l=>l(a()))}function c(l){s=l;try{e?.setItem(za,JSON.stringify(s))}catch{e=null}return h(),{ok:!0,reason:"ok"}}return o(),r.addEventListener("storage",l=>{e&&(l.key===za||l.key===null)&&(o(),h())}),{state:a,subscribe(l){return i.add(l),()=>i.delete(l)},buy(l){o();let d=ro.get(l);return!d||mh.has(l)?{ok:!1,reason:"invalid"}:s.owned.includes(l)?{ok:!1,reason:"owned"}:d.price>s.balance?{ok:!1,reason:"insufficient"}:c({...s,owned:[...s.owned,l],balance:s.balance-d.price})},equip(l){return o(),ro.has(l)?s.owned.includes(l)?c({...s,equipped:l}):{ok:!1,reason:"unowned"}:{ok:!1,reason:"invalid"}},reset(){return c(n)}}}function Va(r){if(!r?.[4]||!r[1])return null;let[e,t,n,i]=r,s=((e-1)*.031+.013*n)*t,o=(.021+.012*i)*t,a=-((e-1)*.65+.22*n)*t*Math.PI/180,h=Math.cos(s),c=Math.sin(s),l=Math.cos(o),d=Math.sin(o),u=Math.cos(a),f=Math.sin(a);return[u*h-f*d*c,f*h+u*d*c,-l*c,-f*l,u*l,d,u*c+f*d*h,f*c-u*d*h,l*h]}function yh(r,e){let t=r.parentElement;if(!t?.classList.contains("turn"))return;if(!e){if(t.hasAttribute("data-lean")){t.removeAttribute("data-lean");for(let d of["screen","keys","roll","offset","shade"])t.style.removeProperty("--lean-"+d)}return}let n=(d,u)=>t.style.setProperty("--lean-"+d,u),i=d=>d*100/3+"cqw",s=(d,u)=>i(d)+" "+i(u),o=.024*e[3]+.36*e[6],a=.024*(1-e[4])-.36*e[7],h=Math.atan2(-e[1],e[0]),c=.206+1.5*(1-736/852);n("offset",s(o+c*Math.sin(h),a+c*(1-Math.cos(h)))),n("roll",h+"rad");let l="matrix("+[e[0],-e[1],-e[3],e[4],0,0].join(",")+")";n("screen","translate("+i(o)+","+i(a)+") "+l),n("keys","translate("+i(.36*e[6])+","+i(-.36*e[7])+") "+l),n("shade",s(o*.45,a*.55)),t.setAttribute("data-lean","")}function Ga(r,e){for(let t=0;t<r.length;t+=3){let n=r[t],i=r[t+1],s=r[t+2];r[t]=e[0]*n+e[3]*i+e[6]*s,r[t+1]=e[1]*n+e[4]*i+e[7]*s,r[t+2]=e[2]*n+e[5]*i+e[8]*s}}var Ln="#fffdf4",G0="#ed194e",Dr={cherry(r){r.strokeStyle="#19654d",r.lineWidth=.117,r.lineCap="round",r.beginPath(),r.moveTo(-.5,-.31),r.quadraticCurveTo(.02,.1,.1,.83),r.quadraticCurveTo(.14,.14,.54,-.33),r.stroke(),r.fillStyle="#128654",r.beginPath(),r.moveTo(.09,.78),r.quadraticCurveTo(-.51,1.1,-.88,.57),r.quadraticCurveTo(-.2,.35,.09,.78),r.fill();for(let e of[-.47,.47]){let t=e<0?-.38:-.24;bn(r,e,t,.46,"#ba1739"),bn(r,e,t+.05,.435,"#ff1549"),bn(r,e-.18,t+.23,.103,Ln)}},daisy(r){r.fillStyle="#fff";for(let e=0;e<6;e++)r.beginPath(),r.ellipse(.65,0,.35,.152,0,0,Math.PI*2),r.fill(),r.rotate(Math.PI/3);bn(r,0,0,.36,"#ffbf16")},cloud(r){for(let e of[-.575,0,.575])bn(r,e,-.185,.425,"#fff");bn(r,0,.012,.63,"#fff")},love(r,e=Ln){r.fillStyle=e,r.beginPath(),r.moveTo(0,.47);for(let t of[1,-1])t===-1&&r.moveTo(0,.47),r.bezierCurveTo(t*.43,1.21,t*1.39,.62,t*.81,-.1),r.lineTo(0,-.91),r.lineTo(0,.47);r.fill()},stars(r){r.fillStyle="#ffda48",r.beginPath(),r.moveTo(.91,0);for(let e of[1,-1])r.quadraticCurveTo(e*.18,e*.12,0,e*1.1),r.quadraticCurveTo(-e*.18,e*.12,-e*.91,0);r.fill()}};function bn(r,e,t,n,i){r.beginPath(),r.fillStyle=i,r.arc(e,t,n,0,Math.PI*2),r.fill()}function q0(r){r.fillStyle=Ln,r.beginPath(),r.roundRect(-1,-.64,2,1.28,.1),r.fill(),r.strokeStyle="#ff91ad",r.lineWidth=.07,r.beginPath(),r.moveTo(-.96,.58),r.lineTo(0,-.13),r.lineTo(.96,.58),r.stroke(),r.scale(.4,.4),Dr.love(r,G0)}function W0(r){for(let e of[-1,1]){let t=n=>e*(.67-.11*n-.24*n*n);for(let n=0;n<6;n++)for(let i=0;i<2;i++){let s=.32-n*.1,o=i*.093;r.fillStyle=(n+i)%2?"#1e2744":Ln,r.beginPath(),r.moveTo(t(s)+e*o,s),r.lineTo(t(s)+e*(o+.094),s),r.lineTo(t(s-.101)+e*(o+.094),s-.101),r.lineTo(t(s-.101)+e*o,s-.101),r.fill()}}for(let e=-5;e<5;e++)for(let t=0;t<2;t++){let n=e*.103,i=.779+t*.1;r.fillStyle=(e+t)%2?"#202741":Ln,r.beginPath(),r.moveTo(n,i-.45*n*n),r.lineTo(n+.104,i-.45*(n+.104)**2),r.lineTo(n+.104,i+.101-.45*(n+.104)**2),r.lineTo(n,i+.101-.45*n*n),r.fill()}}function X0(r,e,t){r.beginPath(),r.rect(-1.02,-1.18,2.04,2.36),r.roundRect(-.596,-.496,1.192,1.04,.085),r.rect(-.105,1.049,.21,.131);for(let n of[-.299,0,.299]){let i=n?-.772:-.84;r.moveTo(n+.112,i),r.arc(n,i,.112,0,Math.PI*2)}r.clip("evenodd");for(let n=0;n<7;n++){let i=1.113-n*.345;for(let s=-3;s<=3;s++){let o=.051+(s-(n%2?0:.5))*.378;e(o,i,t==="stars"?.108:.116),t==="stars"&&bn(r,o-.057,i-.13,.014,"#ffda48")}}}function qa(r){if(!Object.hasOwn(Dr,r)&&r!=="checker")return null;let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d");t.setTransform(320,0,0,-320,384,384);function n(i,s,o,a=0,h=Dr[r],c){t.save(),t.translate(i,s),t.rotate(a),t.scale(o,o),h(t,c),t.restore()}if(r==="checker")W0(t);else if(r==="stars"||r==="daisy"||r==="cloud")X0(t,n,r);else{let i=r==="love"?q0:Dr[r];n(0,.837,.151,.09,i);for(let s of[-1,1])n(s*.489,.67,.078,-s*.29),n(s*.786,.073,.111,-s*.19),n(s*.662,-.553,.069,s*.2),bn(t,s*.228,.813,.024,Ln),bn(t,s*.75,-.135,.021,Ln),bn(t,s*.732,.269,.024,Ln),n(s*.237,-.967,.052,s*.29,Dr[r],Ln)}return e}function bh(r,e,t,n,i,s){let o=Math.cos(n),a=Math.sin(n),h=3/t;for(let c=0;c<t;c++){let l=1.73-(c+.5)*h;if(Math.abs(l)>(s?1.12:1.07))continue;let d=Math.floor(384-320*l)*768;for(let u=0,f=c*t;u<t;u++,f++){if(e[f]===-3)continue;let p=(u+.5)*h-1.5,m=p*o-e[f]*a;if(Math.abs(m)>.93)continue;let x=p*a+e[f]*o,g=s?s[0]*m+s[1]*l+s[2]*x:m,T=s?s[3]*m+s[4]*l+s[5]*x:l,v=i[(s?Math.floor(384-320*T)*768:d)+Math.floor(384+320*g)];if(!v)continue;let y=r[f],H=y&255,_=y>>8&255,S=y>>16&255,M=(v>>>24)*(.89/255),b=(H+_+S)/765,E=Math.max(0,b-.69)*172,w=.7+.36*b,C=(A,R)=>Math.min(255,A*(1-M)+(w*R+E)*M);r[f]=4278190080|C(H,v&255)|C(_,v>>8&255)<<8|C(S,v>>16&255)<<16}}}var er={ice:{name:"アイスブルー",swatch:"#60cdff",rgb:[6409215,5283054,11920639,9684479,16734876,16745147,11873392],trans:[.81,.957,1]},mint:{name:"ミントグリーン",swatch:"#59dfbb",rgb:[3730877,2137749,12255210,6942671,16758574,16764740,12808497],trans:[.73,1,.895]},violet:{name:"ラベンダー",swatch:"#b094fa",rgb:[11962623,7821018,15125503,12164607,3070918,7208921,1664404],trans:[.905,.8,1]},rose:{name:"サクラピンク",swatch:"#ff89b7",rgb:[16745133,15224457,16763100,16752070,15941488,16733569,11215701],trans:[1,.76,.88]},mandarin:{name:"マンダリン",swatch:"#ff973f",rgb:[16748597,14899986,16767645,16753976,16011272,16740387,11221002],trans:[1,.75,.42]},dusk:{name:"ミッドナイト",swatch:"#3655a2",rgb:[3424657,2173289,8886236,4675231,12178926,11329279,5003667],trans:[.54,.62,.86]},cherry:{name:"チェリーピクニック",swatch:"#ff91a1",rgb:[16749216,15349861,16763066,16750714,14163770,16065341,9574981],trans:[1,.79,.77]},stars:{name:"ほしぞら",swatch:"#5161cf",rgb:[5529036,2367859,11581183,6775276,16763448,16767848,10114584],trans:[.63,.64,.99]},daisy:{name:"デイジー",swatch:"#69dcc1",rgb:[5039807,1352844,11730923,5959886,16759841,16767282,13399580],trans:[.75,1,.87]},checker:{name:"チェッカー",swatch:"#8695ad",rgb:[8753576,4277597,13226974,10069181,15677198,16729364,9840677],trans:[.79,.8,.79]},cloud:{name:"わたぐも",swatch:"#5dc2ff",rgb:[6671103,2655456,12906495,8765439,14743039,13825791,3636942],trans:[.77,.94,1]},love:{name:"ラブレター",swatch:"#ff6495",rgb:[16734095,15210843,16760021,16740771,16764626,16760783,10887508],trans:[1,.62,.78]}},et=new Float32Array(65536*13),wh=!1;function Y0(){let r=n=>Math.max(0,Math.min(1,n)),e=(n,i,s)=>r((i+s-Math.abs(n))/(2*s)),t=(n,i,s,o)=>e(n,s,.054)*e(i,o,.047);for(let n=0;n<65536;n++){let i=(n%256-127.5)/127.5,s=((n>>8)-127.5)/127.5,o=Math.sqrt(i*i+s*s);o>1&&(i/=o,s/=o);let a=Math.sqrt(Math.max(1e-5,1-i*i-s*s)),h=1-a,c=2*i*a,l=2*s*a,d=2*a*a-1,u=r(-.51*i+.65*s+.58*a),f=r(.83*i-.53*s+.29*a),p=r(-.39*i+.55*s+.74*a)**24,m=(t(c+.39+l*.28,l-.6,.32,.09)*.87+t(c+.78-l*.2,l-.12,.035,.55)*.9+t(c-.84+l*.21,l-.24,.047,.41)*.93+t(c-.33,l+.79,.43,.03)*.52)*r(1+d*2),x=(t(c+.66,l-.05,.075,.7)+t(c-.53,l+.02,.19,.73))*r(-d*3),g=r(c*.74-l*.66)**5,T=h**2,v=t(c+.16+l*.38,l-.41,.5,.025)*r(2*d)+t(c-.67,l+.07,.019,.62)*r(2*d),y=m*79+x*92+p*29+v*38+T*12,H=1-.54*t(l+.68+c*.26,c,.17,.84)*r(-3*d)-.51*h**5-.24*t(c-.87,l+.24,.073,.48)*r(d*8),_=.5+.5*Math.sin(57*a+c*7+l*3),S=28*_*h+52*T*Math.pow(_,4),M=n*13;et[M]=h,et[M+1]=T,et[M+2]=u,et[M+3]=f,et[M+4]=m,et[M+5]=p,et[M+6]=g,et[M+7]=y,et[M+8]=H,et[M+9]=S,et[M+10]=l,et[M+11]=c,et[M+12]=x}wh=!0}var _h=[0,1,14,16,2,3,15];function Wa(r="ice",e=!1,t=!1){wh||Y0();let n=256,i=new Uint8Array(18*n*n*4),s=[6409215,5283054,16734876,16745147,11386073,15841909,16777215,6591444,12180722,2306904,2442890,16053759,1648213,10729941,11920639,11873392,9684479,12285252],{rgb:o,trans:a}=er[r];_h.forEach((c,l)=>s[c]=o[l]);let h=c=>Math.max(0,Math.min(1,c));for(let c of t?_h:s.keys()){let l=s[c],d=l>>16,u=l>>8&255,f=l&255;for(let p=0,m=0;p<65536;p++,m+=13){let x=et[m],g=et[m+1],T=et[m+2],v=et[m+3],y=et[m+4],H=et[m+5],_=et[m+6],S=et[m+7],M=et[m+8],b=et[m+9],E=et[m+10],w=et[m+11],C=et[m+12],A=(c<<18)+p*4,R=d,N=u,L=f,U=0;if(c===0||c===1||c===14||c===16){let P=(c===0?.13:c===16?.16:c===14?.13:.31)+(r==="ice"?0:r==="dusk"?.11:.075),I=h(P+.3*x+.65*g+.034*T);if(U=(1-I)*255,R=(R-44*x)*I*M+S+_*38+b,N=(N-85*x)*I*M+S+7*T+b,L=L*I*(.31+.69*M)+S+_*19+b,e&&r!=="ice"){let Z=Math.min(a[0]/.81,a[1]/.957,a[2]);R+=U*.73*(a[0]-Z*.81),N+=U*.73*(a[1]-Z*.957),L+=U*.73*(a[2]-Z),U*=Z}}else if(c===2||c===3||c===15){let P=.77+.24*T-.07*v,I=y*44+H*130+x*36+23*_;R=R*P+I+25,N=N*P+I+19*T,L=L*P+I+30}else if(c===4||c===5||c===13){let P=.42+.45*T+.18*E+.14*w+y*.55+C*.83+.33*g+.17*Math.sin(E*15+w*4);R=R*P+25,N=N*P+24,L=L*P+32}else{let P=.69+.4*T+.18*v,I=11*y+12*H+x*15;R=R*P+I,N=N*P+I,L=L*P+I}i[A]=Math.max(0,Math.min(255,R)),i[A+1]=Math.max(0,Math.min(255,N)),i[A+2]=Math.max(0,Math.min(255,L)),i[A+3]=U}}return i}var so;function Sh(r){let e=new Map;return(t,n)=>{if(!e.has(t)){let i=Wa(t,r,!0);e.set(t,[0,1,2,3,14,15,16].map(s=>[s,i.slice(s<<18,s+1<<18)]))}for(let[i,s]of e.get(t))n(i,s)}}async function $0(){let r=await fetch("mesh.gzdata");if(!r.ok)throw Error("mesh");let e=await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[t,n]=new Uint32Array(e,0,2);if(t!==192532||n!==263840||e.byteLength!==8+t*25+n*12)throw Error("geometry");return{bytes:e,nv:t,nt:n}}var Th=[1,0,0,0,1,0,0,0,1];function Eh(r,e,t){let n=Math.hypot(e,t);if(!r||!n)return Th;let i=e/n,s=-t/n,o=.34*n*r,a=Math.cos(o),h=Math.sin(o),c=a-1;return[1+c*i*i,c*i*s,-h*i,c*i*s,1+c*s*s,-h*s,h*i,h*s,a]}function K0(r,e,t,n){let i=r.memory.buffer;new Uint8Array(i,r.geo(),e.bytes.byteLength).set(new Uint8Array(e.bytes)),new Uint8Array(i,r.atlas(),t.length).set(t);let s=document.createElement("canvas");s.width=852,s.height=736;let o=s.getContext("2d");o.drawImage(n,0,-112),new Uint8Array(i,r.screen(),852*736*4).set(o.getImageData(0,0,852,736).data),r.init();let a=new Float32Array(i,r.geo()+8,3*e.nv),h=new Float32Array(e.bytes,8,3*e.nv),c=new Float32Array(i,r.geo()+8+12*e.nv,3*e.nv),l=new Float32Array(e.bytes,8+12*e.nv,3*e.nv),d=new Uint8Array(e.bytes,8+24*e.nv+12*e.nt,e.nv),u=[[],[],[]];d.forEach((T,v)=>{let y=3*v;(T===2||T===15)&&a[y+1]<0&&u[1+Math.round(a[y]/.299)].push(y)});let f=!1,p=-1,m="ice",x,g=Sh(!0);return(T,v,y=-1,H="ice",_)=>{if(m!==H){let U=qa(H);x=U&&new Uint32Array(U.getContext("2d").getImageData(0,0,U.width,U.height).data.buffer),g(H,(P,I)=>new Uint8Array(i,r.atlas()+(P<<18),I.length).set(I)),m=H}let[S,M,b,E]=Array.isArray(y)?y:[-1,0,0,0];f&&(a.set(h),c.set(l));for(let U of new Set([p,S]))if(U>=0){let P=U===S?M:0,I=(U-1)*.299,Z=U===1?-.84:-.772,z=Eh(P,b,E);for(let G of u[U]){let q=h[G]-I,K=h[G+1]-Z,D=h[G+2]-.379;a[G]=I+z[0]*q+z[3]*K+z[6]*D,a[G+1]=Z+z[1]*q+z[4]*K+z[7]*D-.008*P,a[G+2]=.379+z[2]*q+z[5]*K+z[8]*D-.047*P;let Y=l[G],re=l[G+1],$=l[G+2];c[G]=z[0]*Y+z[3]*re+z[6]*$,c[G+1]=z[1]*Y+z[4]*re+z[7]*$,c[G+2]=z[2]*Y+z[5]*re+z[8]*$}}p=S,f=!!_,_&&(Ga(a,_),Ga(c,_));let w=Math.min(1080,Math.max(820,Math.round(devicePixelRatio*(T.parentElement?.clientWidth||360))));T.width!==w&&(T.width=T.height=w);let C=r.draw(w,Math.cos(v),Math.sin(v)),A=new Uint32Array(i,C,w*w),R=C+1080*1080*4,N=r.depthBuffer?.()??R,L=N+w*w*4<=i.byteLength&&new Float32Array(i,N,w*w);if(L&&L[0]===-3&&L[L.length-1]===-3){for(let U=0;U<A.length;U++)L[U]===-3&&(A[U]=0);x&&bh(A,L,w,v,x,_)}T.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(i,C,w*w*4),w,w),0,0)}}var J0=`#version 300 es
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
}`,j0=`#version 300 es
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
}`;function Q0(r,e,{bytes:t,nv:n,nt:i},s,o){let a=e.createProgram();for(let[I,Z]of[[e.VERTEX_SHADER,J0],[e.FRAGMENT_SHADER,j0]]){let z=e.createShader(I);if(e.shaderSource(z,Z),e.compileShader(z),!e.getShaderParameter(z,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(z));e.attachShader(a,z)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));e.useProgram(a);let h=I=>e.getUniformLocation(a,I),c=h("rot"),l=h("width"),d=new Uint8Array(t,8+24*n+12*i,n),u=new Uint32Array(t,8+24*n,i*3),f=[[],[],[]];for(let I=0;I<u.length;I+=3){let Z=d[u[I]];f[Z===0?2:Z===1||Z===14||Z===16?1:0].push(u[I],u[I+1],u[I+2])}let p=new Uint32Array(u.length),m=0,x=f.map(I=>{let Z=m*p.BYTES_PER_ELEMENT;return p.set(I,m),m+=I.length,[I.length,Z]});e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW);for(let I=0;I<3;I++)e.enableVertexAttribArray(I),e.vertexAttribPointer(I,I===2?1:3,I===2?e.UNSIGNED_BYTE:e.FLOAT,!1,0,I===2?d.byteOffset:8+I*12*n);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,p,e.STATIC_DRAW);function g(I,Z){e.activeTexture(e.TEXTURE0+Z);let z=e.createTexture();return e.bindTexture(I,z),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(I,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(I,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),z}e.uniform1i(h("lcd"),0),e.uniform1i(h("studio"),1),e.uniform1i(h("under"),2);let T=h("printed");e.uniform1i(h("printLayer"),3),g(e.TEXTURE_2D,3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),g(e.TEXTURE_2D,0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),g(e.TEXTURE_2D_ARRAY,1),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA8,256,256,18,0,e.RGBA,e.UNSIGNED_BYTE,s);let v=r.width,y=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,y),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT24,v,v);let H=()=>{let I=g(e.TEXTURE_2D,2);e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,v,v);let Z=e.createFramebuffer();if(e.bindFramebuffer(e.FRAMEBUFFER,Z),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,I,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,y),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete material buffer");return{tex:I,fb:Z}},_=H(),S=H();e.enable(e.DEPTH_TEST),e.clearColor(1,1,1,0),e.uniform1f(l,v),e.viewport(0,0,v,v);let M=I=>e.drawElements(e.TRIANGLES,x[I][0],e.UNSIGNED_INT,x[I][1]);function b(I,Z){e.bindFramebuffer(e.READ_FRAMEBUFFER,I.fb),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,Z),e.blitFramebuffer(0,0,v,v,0,0,v,v,e.COLOR_BUFFER_BIT,e.NEAREST)}let E=h("lean"),w=h("cap"),C=h("tilt"),A=h("transmission"),R=Sh(!1),N="ice";e.uniform3fv(A,er.ice.trans);function L(I,Z=-1,z="ice",G){if(N!==z){let re=qa(z);e.uniform1i(T,re?1:0),re&&(e.activeTexture(e.TEXTURE3),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,re)),e.activeTexture(e.TEXTURE1),R(z,($,ee)=>e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,256,256,1,e.RGBA,e.UNSIGNED_BYTE,ee)),e.activeTexture(e.TEXTURE2),e.uniform3fv(A,er[z].trans),N=z}let[q,K,D,Y]=Array.isArray(Z)?Z:[-1,0,0,0];e.uniformMatrix3fv(E,!1,G||Th),e.uniformMatrix3fv(C,!1,Eh(K,D,Y)),e.uniform4f(w,(q-1)*.299,K,D,Y),e.uniform2f(c,Math.cos(I),Math.sin(I)),e.bindFramebuffer(e.FRAMEBUFFER,_.fb),e.bindTexture(e.TEXTURE_2D,S.tex),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),M(0),b(_,S.fb),e.bindTexture(e.TEXTURE_2D,_.tex),M(1),b(S,_.fb),e.bindTexture(e.TEXTURE_2D,S.tex),M(2),b(_,null),e.bindFramebuffer(e.FRAMEBUFFER,null)}L(0);let U=new Uint8Array(128);e.readPixels(Math.floor(v*.79),Math.floor(v*.425),1,32,e.RGBA,e.UNSIGNED_BYTE,U);let P=0;for(let I=0;I<U.length;I+=4)U[I+1]>108&&U[I+2]>140&&P++;if(e.getError()!==e.NO_ERROR||P<16)throw Error("Missing transmission in material preview");return rn.bind({gl:e,W:v,program:a,a:_,b:S,output:r,transfer:b,pressPose:Va}),(I,Z,z,G,q)=>{if(e.isContextLost())throw Error("context lost");L(Z,z,G,q),I.width!==v&&(I.width=I.height=v);let K=I.getContext("2d");K.clearRect(0,0,v,v),K.drawImage(r,0,0)}}async function Ah(r){let e=document.createElement("canvas");e.width=e.height=Math.min(1280,Math.max(1e3,Math.round(460*devicePixelRatio)));let t=$0(),n=fetch("raster.wasm").then(d=>d.arrayBuffer()).then(d=>WebAssembly.compile(d)).catch(()=>null),i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!1,depth:!1,antialias:!1}),s=Wa(),o=await t,a,h;if(i)try{a=Q0(e,i,o,s,r)}catch(d){console.warn(d)}let c=await n,l=()=>{if(!c)throw Error("Software renderer unavailable");return h??=K0(new WebAssembly.Instance(c).exports,o,s,r)};return a||(a=l()),so=(d,u,f,p,m)=>{let x=Va(p);try{a(d,u,p,m,x)}catch(g){console.warn(g),rn.lost(),a=l(),a(d,u,p,m,x)}yh(d,x)}}var Xa,Hh,Ch;function oo(r,e,t=0){if(!so||!Object.hasOwn(er,e))return!1;Xa??=document.createElement("canvas"),(e!==Hh||t!==Ch)&&(so(Xa,t,!1,-1,e),Hh=e,Ch=t);let n=r.getContext("2d"),i=r.width;n.clearRect(0,0,i,i),n.drawImage(Xa,0,0,i,i);let s=Math.cos(t),o=document.querySelector(".room canvas.scene");return s>.09&&o?.width&&o.height&&!o.closest(".static-room")&&(n.save(),n.translate(i*(.5+.12*Math.sin(t)),i*(.5+.206/3)),n.scale(i*s/3,i/3),n.beginPath(),n.roundRect(-.56,-.484,1.12,.968,.064),n.clip(),n.drawImage(o,-.56,-.484,1.12,.968),n.restore()),!0}var ao=-.28,em=2*Math.PI,tm=(r,e)=>Math.atan2(Math.sin(e-r),Math.cos(e-r));function Rh(r,e,t,n){let i=r.querySelector("canvas"),s=r.querySelector("img"),o=e.querySelector("span"),a=r.getRootNode().querySelector("#gesture"),h,c,l,d,u,f,p,m,x;function g(){clearTimeout(u),h&&!d&&(d=requestAnimationFrame(T))}function T(_){if(d=0,!h)return;let S=Math.max(0,Math.min(_-f,70));if(f=_,l){let{from:w,distance:C,time:A,ms:R}=l,N=Math.max(0,Math.min((_-A)/R,1));p=w+C*N*N*(3-2*N),N===1&&(l=null)}else if(!c&&m){let w=Math.exp(-S*.0054);p+=m*(1-w)/.0054,m*=w,Math.abs(m)<8e-5&&(m=0)}let M=!!(l||m||c),b=Math.cos(p)<0,E=oo(i,h.key,p);b!==x&&(x=b,o.textContent=x?"表面を見る":"裏面を見る",E||n(s,h,x)),a.hidden=!E,s.hidden=E,M&&!c?g():(!E||!t&&!b)&&(u=setTimeout(g,E?75:400))}function v(_,S){m=0,t?(p+=_,l=null):l={time:performance.now(),from:p,distance:_,ms:S},g()}function y(){let _=(Math.floor(p/Math.PI+.5)+1)*Math.PI;v(_-p,830)}e.onclick=y,r.onclick=_=>{_.detail||y()},r.onkeydown=_=>{(_.key==="ArrowRight"||_.key==="ArrowLeft")&&(_.preventDefault(),v(_.key==="ArrowLeft"?-Math.PI/6:Math.PI/6,220))},r.onpointerdown=_=>{!_.isPrimary||_.button!==0||(r.setPointerCapture(_.pointerId),c={id:_.pointerId,x:_.clientX,last:_.clientX,time:_.timeStamp,from:p,moved:!1},m=0,l=null)},r.onpointermove=_=>{if(!c||c.id!==_.pointerId)return;let S=_.clientX-c.x;if(!c.moved&&Math.abs(S)<4)return;c.moved=!0;let M=em/(r.clientWidth*.94);p=c.from+S*M;let b=(_.clientX-c.last)*M/Math.max(8,_.timeStamp-c.time);m=Math.max(-.022,Math.min(.022,.45*m+.55*b)),c.time=_.timeStamp,c.last=_.clientX,g()},r.onpointerup=_=>{if(!c||c.id!==_.pointerId)return;let S=c;if(c=null,!S.moved){y();return}(t||_.timeStamp-S.time>85)&&(m=0),g()},r.onpointercancel=r.onlostpointercapture=_=>{c?.id===_.pointerId&&(m=0,c=null,g())};function H(){cancelAnimationFrame(d),clearTimeout(u),d=0,c=l=h=null,m=0}return{start(_,S){H(),h=_,x=null,i.width=i.height=Math.min(1080,Math.ceil(r.clientWidth*Math.max(2,devicePixelRatio))),s.hidden=!0,f=performance.now(),p=S&&!t?ao:0,p&&(l={time:f,from:p,distance:-p,ms:720}),T(f)},returnToShelf(){c=null,v(tm(p,ao),520)},stop:H}}var ti=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+r+'">'+ei[r]+"</svg>",ni=r=>r.toLocaleString("ja-JP")+" pt",co=new WeakMap;function Ih(r,e){let t=0,n=[350,1100];r.style.opacity="0",delete r.dataset.failed;function i(){r.onload=r.onerror=null}function s(){r.onload===s&&(r.style.opacity="",i())}function o(){if(r.onerror===o){if(t===n.length){r.dataset.failed="1",i();return}setTimeout(()=>{r.onerror===o&&r.isConnected&&(r.src=e)},n[t++])}}r.onload=s,r.onerror=o,r.src=e}function Zh({viewer:r,asset:e,store:t,reduced:n,roomMount:i,spotlight:s}){if(co.has(r))return co.get(r);let o=document.createElement("div");o.dataset.ppShop="1";let a=o.attachShadow({mode:"open"});a.innerHTML=`
 <style>${io}
${dh}
${uh}</style>
 <dialog class="shop" aria-labelledby="panelTitle">
  <div class="bar">
   <button class="cap" id="back" aria-label="戻る">${ti("back")}</button>
   <h2 tabindex="-1" id="panelTitle">端末ショップ</h2>
   <button class="cap" id="close" aria-label="閉じる">${ti("cross")}</button>
  </div>
  <div class="surfaces">
   <section class="content" id="list">
    <nav aria-label="種類">
     <i class="lens"></i><button>カラー</button><button>スペシャル</button><button>所持中</button>
    </nav>
    <div class="wallet ink">${ti("wallet")}<span>所持ポイント</span><small>（試作）</small><b id="balance"></b></div>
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
      <button class="cap" id="left" aria-label="前の端末">${ti("back")}</button>
      <button class="cap" id="right" aria-label="次の端末">${ti("next")}</button>
     </div>
     <div class="rotate">
      <small id="gesture">左右にドラッグして回転</small>
      <button id="turn">
       <svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7C-4 9 2 17 12 17s16-8 3-10m3-3-3 3 3 3"/></svg>
       <span>裏面を見る</span>
      </button>
     </div>
     <div class="imprintArea ink">
      <div class="caption">${ti("device")}<h2 tabindex="-1" id="name"></h2></div>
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
 </dialog>`;let h=document.createElement("button");h.type="button",h.className="pp-shop-key",h.title="端末ショップ",h.setAttribute("aria-label",h.title),h.setAttribute("aria-haspopup","dialog"),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8a9.2 9.2 0 1 0 0 18.4c1.9 0 2.7-1.6 1.6-3.1-1.6-2.3.1-3.9 2.5-3.9h1.8c2.3 0 3.4-1.4 3.4-3.5C21.3 6.2 16.8 2.8 12 2.8Z"/><g fill="currentColor" stroke="none"><circle cx="7.1" cy="12.6" r="1.35"/><circle cx="9.3" cy="8.1" r="1.35"/><circle cx="14.7" cy="7.7" r="1.35"/></g></svg>';let c=document.createElement("style");c.textContent=".pp-shop-key{display:grid;place-items:center;position:absolute;right:3%;bottom:4%;width:44px;height:44px;z-index:3;touch-action:manipulation;background:none;border:none;padding:0;color:var(--mute,#596273);cursor:pointer}.pp-shop-key svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.72}.viewer:has(.pp-shop-key):not(:has(.stage.open)):not(.in-hand) .inspect{bottom:calc(4% + 45px)}.viewer:has(.stage.open) .pp-shop-key,.viewer.in-hand .pp-shop-key{display:none}html.pp-shop-open{overflow:hidden}",document.head.append(c),document.body.append(o),r.append(h);let l=O=>a.querySelector(O),d=l("dialog"),u=l("#list"),f=l(".grid"),p=[...a.querySelectorAll("nav button")],m=l("#detail"),x=l(".big"),g=l("#action"),T=l("#buy"),v=O=>O.focus({preventScroll:!0}),y=(O,W)=>e("d"+yi.indexOf(O)+"-"+Number(W)+".webp"),H=Rh(x,l("#turn"),n,(O,W,ne)=>Ih(O,y(W,ne))),_=new Map,S=0,M=[],b=null,E=!1,w=!1,C,A,R,N=(O,W)=>W.owned.includes(O.id),L=(O,W)=>W.equipped===O.id?"使用中":N(O,W)?"所持中":"";function U(O){let W=document.createElement("button");return W.className="pedestal",W.innerHTML=ph(O)+`
    <span class="offer ink">
     ${ti("device")}<span class="offer-state"></span>
     <b>${ni(O.price)}</b>${ti("next")}
    </span>`,W.onclick=()=>K(O),W}function P(){if(!d.open||b)return;let O=M.filter(J=>!_.get(J).dataset.rendered);if(!O.length)return;let W=O.find(J=>_.get(J).querySelector("img").hidden)||O[0],ne=_.get(W),oe=ne.querySelector("canvas"),pe=ne.querySelector("img"),ke=Math.min(420,Math.ceil(oe.offsetWidth*Math.max(2,devicePixelRatio)));if(oe.width=oe.height=ke,oo(oe,W.key,ao))ne.dataset.rendered="1",pe.hidden=!0;else if((pe.hidden||pe.dataset.failed)&&(pe.hidden=!1,Ih(pe,y(W,!1))),!O.some(J=>_.get(J).querySelector("img").hidden)){R=setTimeout(P,500);return}C=requestAnimationFrame(P)}function I(){let O=t.state();l("#balance").textContent=ni(O.balance);for(let ne of a.querySelectorAll(".warning"))ne.hidden=O.persistent,ne.textContent="保存できないため、変更はこのページを開いている間だけ有効です。";M=gh.filter(ne=>S===0?!ne.pattern:S===1?ne.pattern:N(ne,O));for(let ne of M){_.has(ne)||_.set(ne,U(ne));let oe=_.get(ne),pe=L(ne,O);oe.dataset.state=pe,oe.querySelector(".offer-state").textContent=pe||"未所持"}let W=M.map(ne=>_.get(ne));(W.length!==f.children.length||W.some((ne,oe)=>ne!==f.children[oe]))&&f.replaceChildren(...W),cancelAnimationFrame(C),clearTimeout(R),b?w||G():C=requestAnimationFrame(P)}function Z(O){S=O,z(!1),p.forEach((W,ne)=>W.setAttribute("aria-pressed",ne===S)),l(".lens").style.transform="translateX("+S*100+"%)",I(),u.scrollTop=0}p.forEach((O,W)=>O.onclick=()=>Z(W));function z(O){l("#reset").hidden=O,l("#askReset").hidden=!O,O&&(l("#keep").focus(),u.scrollTop=u.scrollHeight)}l("#reset").onclick=()=>z(!0),l("#keep").onclick=()=>{z(!1),v(l("#reset"))},l("#restore").onclick=()=>{t.reset(),Z(0),v(p[0])};function G(O=!1){let W=t.state(),ne=b,oe=N(ne,W),pe=W.equipped===ne.id,ke=ne.price-W.balance;(oe||ke>0)&&(E=!1),l("#name").textContent=ne.name,l("#model").textContent=ne.model,l("#status").textContent=L(ne,W),l("#price").textContent=ni(ne.price),l("#message").textContent=E?"この端末を購入しますか？":O?"購入しました":!oe&&ke>0?"あと "+ni(ke)+" 必要です":"",l("#calculation").textContent=E?"購入後の残高　"+ni(W.balance)+" → "+ni(W.balance-ne.price):"所持ポイント（試作）　"+ni(W.balance),g.hidden=E,g.disabled=pe||!oe&&ke>0,g.textContent=pe?"使用中":oe?"着せ替える":ni(ne.price)+" で購入する",l("#buy").hidden=l("#cancel").hidden=!E,l("#left").hidden=l("#right").hidden=M.length<2||E}g.onclick=()=>{w||!b||(N(b,t.state())?t.equip(b.id).ok?Q():G():(E=!0,G(),E&&l("#cancel").focus()))},l("#cancel").onclick=()=>{E=!1,G(),g.focus()},T.onclick=()=>{if(!E||!b||w)return;E=!1;let O=t.buy(b.id);G(O.ok),g.focus()};function q(O,W=!1){A?.cancel();let ne=_.get(O).querySelector(".toy");ne.style.visibility="hidden";let oe=ne.getBoundingClientRect(),pe=x.getBoundingClientRect(),ke=oe.x+oe.width/2-pe.x-pe.width/2,J=oe.y+oe.height/2-pe.y-pe.height/2,ae=[{transform:"translate("+ke+"px,"+J+"px) scale("+oe.width/pe.width+") rotate(10deg)"},{transform:"translate(0,-3px) scale(1.014) rotate(-2deg)",offset:.74},{transform:"none"}];n||(W&&(ae.reverse(),ae[1].offset=.16),A=x.animate(ae,{duration:W?600:900,fill:"both",easing:W?"cubic-bezier(.45,0,.14,1)":"cubic-bezier(.18,.62,.24,1)"}))}function K(O,W=0){w||(b&&(_.get(b).querySelector(".toy").style.visibility=""),b=O,E=!1,G(),u.inert=!0,m.hidden=!1,m.scrollTop=0,l("#back").style.visibility="",H.start(O,!W),W?n||(A?.cancel(),A=x.animate([{opacity:.3,transform:"translateX("+W*42+"px) scale(.96)"},{opacity:1,transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.74,.24,1)"})):(v(l("#name")),q(O)))}function D(O){b&&!E&&K(M[(M.indexOf(b)+O+M.length)%M.length],O)}l("#left").onclick=()=>D(-1),l("#right").onclick=()=>D(1);function Y(){w=!1,E=!1;for(let O of f.querySelectorAll(".toy"))O.style.visibility="";u.classList.remove("returning"),A?.cancel(),A=null,H.stop(),m.hidden=!0,m.inert=!1,m.classList.remove("returning"),u.inert=!1,l("#back").style.visibility="hidden",b=null}let re=hh(a,{trigger:h,asset:e,close:Q,roomMount:i,spotlight:s});function $(){if(re.back()||w)return;if(E){l("#cancel").click();return}if(!b){Q();return}let O=_.get(b),W=()=>{Y(),I(),v(O.isConnected?O:p[S])};if(n||!O.isConnected){W();return}w=!0;let ne=O.getBoundingClientRect(),oe=u.getBoundingClientRect();(ne.bottom>oe.bottom||ne.top<oe.top)&&(u.scrollTop+=ne.top-oe.top+(ne.height-oe.height)/2),u.classList.add("returning"),m.classList.add("returning"),m.inert=!0,H.returnToShelf(),q(b,!0),A.onfinish=W}l("#back").onclick=$,d.oncancel=O=>{O.preventDefault(),$()},d.onclick=O=>{if(O.target!==d)return;let W=d.getBoundingClientRect();(O.clientX<W.left||O.clientX>W.right||O.clientY<W.top||O.clientY>W.bottom)&&Q()};function ee(){d.open||document.querySelector(":modal")||(Y(),d.showModal(),h.setAttribute("aria-expanded","true"),document.documentElement.classList.add("pp-shop-open"),Z(0),v(l("#panelTitle")))}function Q(){d.open&&(cancelAnimationFrame(C),clearTimeout(R),re.reset(),d.close(),Y(),document.documentElement.classList.remove("pp-shop-open"),h.setAttribute("aria-expanded","false"),h.isConnected&&v(h))}h.onclick=ee,l("#close").onclick=Q;let ce=t.subscribe(()=>{d.open&&I()}),le={open:ee,close:Q,trigger:h,destroy(){Q(),ce(),h.remove(),o.remove(),c.remove(),co.delete(r)}};return co.set(r,le),le}function Ph({viewport:r,paint:e,reduced:t}){let n=document.createElement("style");n.textContent=ih,document.head.append(n),rn.init(e);let i=Mh(window),{trigger:s,close:o}=Zh({viewer:r,store:i,reduced:t,asset:c=>new URL("./shop/"+c,import.meta.url).href});s.classList.add("color-key");let a;function h({equipped:c}){if(a===c)return;a=c;let l=yi.find(d=>d.id===c);r.dataset.shell=l.key,s.setAttribute("aria-description","現在は"+l.name),e()}return h(i.state()),i.subscribe(h),{close:o,watchBalance(c){return c(i.state().balance),i.subscribe(({balance:l})=>c(l))},color:c=>Gs(c)??vh(a,c),enable(c){s.hidden=!c}}}var Lh=`.hand-lcd,.hardware,.hand-badge,.hand-status{display:none}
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
`;var Vt=(r,e,t)=>"M"+(r-t)+" "+e+"a"+t+" "+t+" 0 1 0 "+2*t+" 0a"+t+" "+t+" 0 1 0 "+-2*t+" 0Z",mn=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"q"+i+" 0 "+i+" "+i+"v"+(n-2*i)+"q0 "+i+" "+-i+" "+i+"h"+(2*i-t)+"q"+-i+" 0 "+-i+" "+-i+"v"+(2*i-n)+"q0 "+-i+" "+i+" "+-i+"Z",kh=Object.fromEntries(Object.entries(Ki).map(([r,e])=>[r,e.line]));Object.assign(kh,{mail:mn(2,4.5,20,15,3.6)+"M2.7 6.6 10.1 12Q12 13.4 13.9 12L21.3 6.6",home:"M3 11Q3 9 5 7.6L10 3.7Q12 2 14 3.7L19 7.6Q21 9 21 11V18Q21 21 18 21H15V16A3 3 0 0 0 9 16V21H6Q3 21 3 18Z",heart:"M12 21C10 19 2 14 2 8.8C2 3 8 1.3 12 6.4C16 1.3 22 3 22 8.8C22 14 14 19 12 21Z",device:"M12 4C7 4 3.8 11 3.8 15.1C3.8 24.5 20.2 24.5 20.2 15.1C20.2 11 17 4 12 4ZM13 4Q13.7 2 16 2"+mn(8,9,8,6,1.6)+"M9 18h.1m2.9 0h.1m2.9 0h.1",settings:"M2.5 7H6m6 0h9.5M2.5 17H12m6 0h3.5"+Vt(9,7,3)+Vt(15,17,3),people:Vt(8.5,7.5,4)+"M2 21Q2 14 8.5 14T15 21M16 4a3.6 3.6 0 0 1 0 7.2M17.5 14.3Q22 15 22 20",room:"M10 3Q12 2 14 3L20 6Q22 7 22 9V15Q22 17 20 18L14 21Q12 22 10 21L4 18Q2 17 2 15V9Q2 7 4 6ZM2.6 7.4 12 12.2 21.4 7.4M12 12.2V21",bell:"M12 3Q18.5 3 18.5 10C18.5 14 23.5 17.8 18 17.8H6C.5 17.8 5.5 14 5.5 10Q5.5 3 12 3ZM10 21Q12 22.8 14 21",sharing:"M7 10V7a5 5 0 0 1 10 0V10"+mn(4,10,16,11,3)+"M12 14v2.5",reply:"M3 11 10 4V8C17 8 21 12 21 20Q17 14 10 14V18Z",edit:"M3 20 4 16 16 4C19 1 23 5 20 8L8 20 4 21Q2.8 21.2 3 20ZM14 6 18 10",photo:mn(2,4,20,16,3)+"M2 16 7 11Q8 10 9 11L13 15 15 13Q16 12 17 13L22 17M15 8h.2",pin:"M12 22C10 20 4.5 15.5 4.5 10A7.5 7.5 0 1 1 19.5 10C19.5 15.5 14 20 12 22Z"+Vt(12,10,2.7),train:mn(4,2.6,16,16.4,5)+"M4 11H20M9 6h6M8 15h.1M16 15h.1M8 19l-2 3M16 19l2 3",cat:"M2 13 5 4Q6 1 8 4L11 8H13L16 4Q18 1 19 4L22 13Q24 21 12 21T2 13ZM7.4 13v1.3m9.2-1.3v1.3M10 17q1 1 2 0 1 1 2 0"});var im={mail:mn(2,5,20,14,1)+"M2.65 5.8 11.3 12.55Q12 13.1 12.7 12.55L21.35 5.8",home:"M1.5 11.1 12 2.7 22.5 11.1M4.4 8.8V21H10V14H14V21H19.6V8.8",date:mn(3,4.5,18,16.5,1.4)+"M7.7 1.7V7M16.3 1.7V7M3 9.7H21M6.6 13.6H9M10.8 13.6H13.2M15 13.6H17.4M6.6 17.3H9M10.8 17.3H13.2",heart:"M12 20.6 3.9 12.5A5.15 5.15 0 0 1 11.2 5.2L12 6 12.8 5.2A5.15 5.15 0 0 1 20.1 12.5Z",device:"M12 4.4C7.8 4.4 3.7 11.1 3.7 15.1C3.7 24.3 20.3 24.3 20.3 15.1C20.3 11.1 16.2 4.4 12 4.4ZM13.5 4.6Q14.3 2.9 16.2 2.2"+mn(7.8,9.4,8.4,5.4,.7)+"M8 17.9h1.8m1.3 0h1.8m1.3 0H16",room:"M2.5 7.5 12 2.7 21.5 7.5V16.6L12 21.4 2.5 16.6ZM2.5 7.5 12 12.3 21.5 7.5M12 12.3V21.4M12 2.7V7.7",settings:"M2 7H6.4M11.6 7H22M2 17H12.4M17.6 17H22"+Vt(9,7,2.6)+Vt(15,17,2.6),cat:"M2.2 14 5.3 3H6.7L10 8H14L17.3 3H18.7L21.8 14Q22 17 19 19Q16.6 20.7 12 20.7T5 19Q2 17 2.2 14ZM7.6 12.4v3.1m8.8-3.1v3.1M10 16.5Q11 18 12 16.5Q13 18 14 16.5",people:Vt(8,7.5,3.6)+"M2 21V19A5 5 0 0 1 7 14H9A5 5 0 0 1 14 19V21ZM15 4A3.6 3.6 0 0 1 15 11.2M16 14H17Q22 14 22 19V21H17",user:Vt(12,7.4,4.2)+"M4.5 21V19Q4.5 14.2 12 14.2Q19.5 14.2 19.5 19V21Z",pin:"M12 22 6.2 14A7.2 7.2 0 1 1 17.8 14Z"+Vt(12,9.65,2.65),train:mn(4,2.5,16,16,3)+"M4 6.5H20M4 12H20M12 6.5V12M7 15.3H9.3M14.7 15.3H17M8 18.5 5 22M16 18.5 19 22",wallet:"M20 7V3.5H4.75A1.75 1.75 0 0 0 3 5.25V19Q3 20.5 4.5 20.5H21V7H4.75A1.75 1.75 0 0 1 3 5.25M21 11H17A2.75 2.75 0 0 0 17 16.5H21",ticket:"M2 5H22V9.5A2.5 2.5 0 0 0 22 14.5V19H2V14.5A2.5 2.5 0 0 0 2 9.5ZM14.5 5V8M14.5 10.5V13.5M14.5 16V19",bell:"M12 1.6V4M3 17.5 5.8 14.7V10.2a6.2 6.2 0 0 1 12.4 0V14.7L21 17.5ZM9.5 20A2.56 2.56 0 0 0 14.5 20",sharing:mn(4.3,10,15.4,11,1)+"M7.4 10V7A4.6 4.6 0 1 1 16.6 7V10M12 13.5V17.5",photo:mn(2,4.5,20,15,1.3)+"M2 17 8 11 13.4 16.4 16.7 13.1 22 18.4"+Vt(15.4,9,1.1),book:"M2 4H8.5Q11 4 12 6Q13 4 15.5 4H22V19H15.5Q13 19 12 21Q11 19 8.5 19H2ZM12 6V21",chat:"M2 3H16V13H9L5 16.5V13H2ZM10 16V18H16L20 21.5V18H22V8H19",reply:"M2 11.5 10 4.5V8.2H12.5Q21 8.2 21 17V19.6Q17.7 14.8 12.5 14.8H10V18.5Z",edit:"M3 21V16.6L16.7 2.9Q17.3 2.3 17.9 2.9L21.1 6.1Q21.7 6.7 21.1 7.3L7.4 21ZM14.2 5.4 18.6 9.8M3 16.6 7.4 21",zoom:Vt(10,10,7.35)+"M15.2 15.2 21.8 21.8M6.1 10H13.9M10 6.1V13.9",trash:"M2 6.5H22M8.5 6.5V3H15.5V6.5M5 6.5 6 21H18L19 6.5M10 10V17.5M14 10V17.5",eye:"M2 12Q6.2 4.8 12 4.8T22 12Q17.8 19.2 12 19.2T2 12Z"+Vt(12,12,3.4),external:"M12 4H3.5V20.5H20V12M14 3H21V10M21 3 10.5 13.5",check:"M3.5 12 9.4 17.9 20.5 6.8",plus:"M12 3.5V20.5M3.5 12H20.5",minus:"M3.5 12H20.5",cross:"M5 5 19 19M5 19 19 5",back:"M15.7 4.5 8.2 12 15.7 19.5",next:"M8.3 4.5 15.8 12 8.3 19.5",stack:"M2 7.6 12 2.6 22 7.6 12 12.6ZM2 12 12 17 22 12M2 16.4 12 21.4 22 16.4",clock:Vt(12,12,9.2)+"M12 5.8V12L16.8 14.8"},zt=(r,e,t,n,i)=>"M"+(r+i)+" "+e+"h"+(t-2*i)+"l"+i+" "+i+"v"+(n-2*i)+"l-"+i+" "+i+"h"+(2*i-t)+"l-"+i+" -"+i+"v"+(2*i-n)+"Z",rm={mail:zt(2,5,20,14,1)+"M3 6 10 12H14L21 6",home:"M2 11 11 3H13L22 11M5 9V21H10V15H14V21H19V9",date:zt(3,5,18,16,2)+"M8 2V7M16 2V7M3 10H21M7 14H9M11 14H13M15 14H17M7 17.5H9M11 17.5H13M15 17.5H17",heart:"M12 21 2 11V7L5 4H9L12 7 15 4H19L22 7V11Z",device:"M10 5H14L17 8 20 14V18L17 21H7L4 18V14L7 8ZM13 5 16 2H18M8 10H16V15H8ZM8 18H10M11 18H13M14 18H16",room:"M2 8 11 3H13L22 8V16L13 21H11L2 16ZM2 8 11 13H13L22 8M12 13V21M12 3V8",settings:"M2 7H6M12 7H22M2 17H12M18 17H22"+zt(6,4,6,6,2)+zt(12,14,6,6,2),cat:"M2 13 5 3H7L10 8H14L17 3H19L22 13V17L18 21H6L2 17ZM7 12V15M17 12V15M10 16V17H14V16",people:zt(5,4,7,7,2)+"M2 21V18L6 14H11L15 18V21ZM15 4H18L20 6V9L18 11H15M16 14H18L22 18V21H18",user:zt(8,3,8,8,2.5)+"M4 21V18L8 14H16L20 18V21Z",pin:"M12 22 5 13V7L9 3H15L19 7V13Z"+zt(9.5,7.5,5,5,1),train:zt(4,3,16,16,3)+"M4 11H20M8 7H16M7 15H9M15 15H17M8 19 5 22M16 19 19 22",wallet:"M19 7V3H5L3 5V19L5 21H21V7H5L3 5M21 11H16L14 13V15L16 17H21",ticket:"M2 5H22V9L20 11V13L22 15V19H2V15L4 13V11L2 9ZM14 5V8M14 11V13M14 16V19",bell:"M12 2V5M3 18V17L6 14V9L10 5H14L18 9V14L21 17V18ZM10 21H14",sharing:zt(4,10,16,11,2)+"M7 10V6L10 3H14L17 6V10M12 14V18",photo:zt(2,4,20,16,2)+"M2 17 8 11 13 16 16 13 22 19M14 9H17",book:"M2 4H9L12 6 15 4H22V19H15L12 21 9 19H2ZM12 6V21",chat:"M2 5 4 3H14L16 5V11L14 13H8L4 17V13H2ZM10 16 12 18H16L20 22V18H22V10L20 8H19",reply:"M2 11 10 4V8H15L19 10 22 15V20L17 16 14 15H10V19Z",edit:"M3 21V16L16 3H18L21 6V8L8 21ZM14 5 19 10",zoom:zt(3,3,14,14,4)+"M15 15 22 22M6 10H14M10 6V14",trash:"M2 6H22M8 6V3H16V6M5 6V19L7 21H17L19 19V6M10 10V17M14 10V17",eye:"M2 12 9 5H15L22 12 15 19H9Z"+zt(9,9,6,6,2),external:"M12 5H5L3 7V19L5 21H18L20 19V12M14 3H21V10M21 3 10 14",check:"M3 12 9 18 21 6",plus:"M12 3V21M3 12H21",minus:"M3 12H21",cross:"M5 5 19 19M5 19 19 5",back:"M16 5H14L7 12 14 19H16",next:"M8 5H10L17 12 10 19H8",stack:"M2 8 10 3H14L22 8 14 13H10ZM2 12 10 17H14L22 12M2 16 10 21H14L22 16",clock:zt(3,3,18,18,5)+"M12 6V12L16 16"},Dh={a:kh,b:im,c:rm};for(let r of Object.values(Dh))r.like=r.heart;var P_=Object.keys(Ki);function sm(r,e){if(e==="lcd")return'<path d="'+Ki[r][24]+'" fill="currentColor" stroke="none"/>';let t=Dh[e];if(!t?.[r])throw Error("Missing "+e+"/"+r);let n={a:1.7,b:1.85,c:2}[e];return'<path fill="'+(r==="like"?"currentColor":"none")+'" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="'+(e==="a"?"round":"butt")+'" stroke-linejoin="round" d="'+t[r]+'"/>'}function Nh(r,e,t=24){return'<svg viewBox="0 0 24 24" width="'+t+'" height="'+t+'" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+sm(r,e)+"</svg>"}var Uh=`/* Project about the same LCD centre as the handheld (40.7333% + 32.2667% / 2). */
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
`;var Fh="cubic-bezier(.42,0,.18,1)",$a=870,lo=$a+1090,Ya=r=>gi.find(e=>e.id===r&&e.id!==0&&!e.owner&&!e.invited&&Lr(e)),Oh=r=>r.focus({preventScroll:!0});function Bh({detail:r,body:e,panel:t,pad:n,badge:i,reduced:s,change:o,ready:a}){let h=document.createElement("style");h.textContent=Uh,document.head.append(h);let c=t.querySelector(".lcd-picker"),l,d=!1,u,f,p=[],m=(M,b,E)=>{let w=M.animate(b,{duration:E,fill:"both",id:"communication"});return p.push(w),w};function x(){d=!1,cancelAnimationFrame(u);for(let M of p)M.onfinish=null,M.cancel();p.length=0,f?.remove(),f=null,r.removeAttribute("data-communicating"),i.removeAttribute("aria-label"),e.inert=!1}function g(){x(),l=null}function T(){if(!l)return;let{restore:M}=l;g(),o(0),c.hidden=!1,n.inert=!0,M(),s||e.animate([{opacity:.45},{opacity:1}],{duration:180,easing:"ease-out"})}function v(){let M=document.createElement("div"),b=document.createElement("div");M.className="lcd-departure",b.className="lcd-source",M.inert=!0,M.setAttribute("aria-hidden","true");let E=e.cloneNode(!0),w=e.querySelectorAll("canvas");E.querySelectorAll("[id]").forEach(A=>A.removeAttribute("id")),E.querySelectorAll("canvas").forEach((A,R)=>{A.getContext("2d").drawImage(w[R],0,0)});let C=document.createElement("div");return C.className="lcd-grid",E.querySelector(".hand-lcd").append(C),b.append(E),M.append(b),r.append(M),f=M,{source:E,grid:C}}function y(M){if(M===l){if(!Ya(M.demoId)){T();return}x(),o(M.demoId),Oh(e)}}function H(M){if(l!==M)return;if(!Ya(M.demoId)){T();return}if(s){c.hidden=!0,n.inert=!1,y(M);return}let{source:b,grid:E}=v();c.hidden=!0,n.inert=!1,o(M.demoId),r.setAttribute("data-communicating",""),i.lastChild.textContent=" 取り消す",i.setAttribute("aria-label","通信を取り消す"),Oh(i);let w=r.clientHeight/e.offsetWidth,C=Math.min(.48,w*.658),A=Math.max(1.86,w/.239);m(f,[{maskPosition:"0px 0px"},{maskPosition:"0px -96px"}],200),m(b.querySelector(":scope > canvas"),[{opacity:1},{opacity:0}],465),m(b.querySelector(".hardware"),[{opacity:1},{opacity:0}],185),m(b,[{transform:"scale(1)",easing:Fh},{transform:"scale("+A+")"}],845),m(E,[{opacity:0},{opacity:1}],235),m(f,[{opacity:1},{opacity:1,offset:.54},{opacity:0}],$a);let R=m(e,[{transform:"scale(.19)",opacity:0},{transform:"scale(.19)",opacity:0,offset:175/lo,easing:"cubic-bezier(.33,.04,.16,1)"},{transform:"scale(.305)",opacity:1,offset:432/lo,easing:"cubic-bezier(.22,.68,.18,1)"},{transform:"scale("+C+")",opacity:1,offset:$a/lo,easing:Fh},{transform:"scale(1)",opacity:1}],lo);R.onfinish=()=>y(M)}function _(M){if(l||M.panel!==t||!Ya(M.demoId)||!c||c.hidden||c.dataset.key!=="people"||!r.open){M.restore();return}l=M,d=!0,e.inert=!0;let b=()=>{if(M===l){if(!a()){u=requestAnimationFrame(b);return}H(M)}};s?b():u=requestAnimationFrame(b)}let S;return c.addEventListener("pointerdown",M=>{M.isPrimary&&c.dataset.key==="people"&&(S={id:M.pointerId,x:M.clientX,y:M.clientY,button:M.target.closest("button")})}),c.addEventListener("pointermove",M=>{S?.id===M.pointerId&&Math.hypot(S.x-M.clientX,S.y-M.clientY)>8&&(S=null)}),c.addEventListener("pointercancel",()=>S=null),c.addEventListener("click",M=>{if(c.dataset.key!=="people")return;let b=S;S=null,(M.pointerType||M.detail)&&b?.button!==M.target.closest("button")&&(M.preventDefault(),M.stopImmediatePropagation())},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&d&&T()}),{open:_,stop:g,back:T,get busy(){return d}}}var zh=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Ki[r][24]+'"/></svg>',bi=[["mail","お手紙"],["book","本棚"],["heart","ふれあい"],["people","通信"],["wallet","おさいふ"]],am=["SELECT","ENTER","BACK"];function Ka({detail:r,canvas:e,large:t,room:n,stage:i,reduced:s,paint:o,tap:a,hello:h,turn:c,face:l}){let d=document.createElement("style");d.textContent=Lh,document.head.append(d);let u=r.querySelector(".turn"),f=r.querySelector(".close"),p=(k,ie,de,we="")=>{let De=document.createElement(ie);return De.className=de,De.innerHTML=we,k.append(De),De},m=p(u,"div","hand-lcd"),x=p(m,"button","touch-room");x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転");let g=p(m,"div","lcd-menu"),T=p(g,"span","lcd-title");T.setAttribute("aria-live","polite");let v=bi.map(([k,ie],de)=>{let we=p(g,"button","lcd-choice",zs(k));return we.dataset.item=k,we.setAttribute("aria-label",ie),we.onclick=()=>{b&&!w&&!A&&Be.menu(),M=de,oe()},we}),y=p(u,"div","hardware"),H=am.map((k,ie)=>{let de=p(y,"button","cap-key",'<i aria-hidden="true"></i><span>'+k+"</span>");return de.setAttribute("aria-label",k+"　"+["選択","決定","戻る"][ie]),de}),_=p(r,"button","hand-badge"),S=p(r,"span","hand-status");S.setAttribute("role","status");let M=0,b=!1,E=-1,w=0,C=!1,A=!1,R,N,L,U=0,P,I,Z,z,G=i.parentElement,q=Ph({viewport:G,paint:o,reduced:s}),K=Il(m,q.watchBalance,zh,()=>Q(M)),D=ll({detail:r,body:u,panel:m,pad:x,room:n,exit:Ze,hide:ee,reveal:Q,paint:o}),Y=Pl({panel:m,pixel:zh,body:u,back:()=>Q(M),inbox:D,proceed:k=>k?D.start():oe(!0)}),re=r.getAttribute("aria-label");function $(k){S.textContent=k,clearTimeout(z),z=setTimeout(()=>{S.textContent=""},1800)}function ee(){Y.close(),K.close(),x.inert=!1,clearTimeout(R),C=!1,g.classList.remove("shown"),g.inert=!0,g.setAttribute("aria-hidden","true")}function Q(k=0){!b||w||A||((K.visible||Y.visible)&&(Y.close(),K.close(),x.inert=!1,u.focus({preventScroll:!0})),M=k,C=!0,g.inert=!1,g.setAttribute("aria-hidden","false"),g.classList.add("shown"),T.textContent=bi[k][1],v.forEach((ie,de)=>ie.setAttribute("aria-pressed",String(de===k))),clearTimeout(R),R=setTimeout(()=>{g.contains(document.activeElement)||ee()},4100))}g.addEventListener("focusout",()=>{C&&Q(M)});let ce=0;function le(){ce&&c(-ce),ce=0}let O=Bh({detail:r,body:u,panel:m,pad:x,badge:_,reduced:s,change:W,ready:()=>E<0&&!u.hasAttribute("data-lean")});mi.people=O.open;function W(k){let ie=gi.find(we=>we.id===k);if(k&&!ie)return;let de=ie?.name??"Nebula";le(),w=k,P=null,r.classList.toggle("guest",k!==0),_.innerHTML=Nh("back","a",18)+de+"の端末　・　閲覧中",_.hidden=!k,r.setAttribute("aria-label",de+"の端末"),x.setAttribute("aria-label",k?"閲覧のみ、ドラッグで部屋を回転":"液晶をタップでメニュー、ドラッグで部屋を回転"),o()}_.onclick=k=>{k.isTrusted&&(w||O.busy)&&Be.menu(),O.back()},document.querySelector("#family nav")?.addEventListener("click",k=>{(w||O.busy||Y.visible||D?.busy)&&k.target.closest("button")&&Ze()});function ne(k,ie){return!b||w||A||(ee(),M=k,!Y.open(bi[k],ie))?!1:(Y.visible&&(clearTimeout(Z),P=null,x.inert=!0),!0)}function oe(k=!1){if(!(!b||w||A)){if(!k&&M<4){if(ne(M))return}else ee();if(M===0){let ie=document.querySelectorAll("#family nav button")[1];ie&&Ze(()=>{ie.click(),document.querySelector("#family").scrollIntoView({behavior:s?"instant":"smooth",block:"start"})})}else if(M===1){let ie=document.querySelector(".read-shelf");ie&&ie.click()}else M===2?h():bi[M][0]==="people"?ne(3):bi[M][0]==="wallet"&&(clearTimeout(Z),P=null,x.inert=!0,K.open(),u.focus({preventScroll:!0}))}}function pe(k){let ie={receive:0,read:1,check:3}[k];return ie===void 0||w||Y.visible||K.visible?!1:(M=ie,oe(!0),!0)}function ke(k){if(!(!b||A)){if(clearTimeout(Z),O.busy){k===2&&O.back();return}if(w){k===2?O.back():$("閲覧のみ　・　BACKで端末選択へ");return}if(D?.busy){D.key(k);return}if(Y.visible){Y.action(k);return}if(K.visible){Q(k===0?(M+1)%bi.length:M);return}if(k===2){C?ee():Ze();return}if(k===0){Q(C?(M+1)%bi.length:0);return}C?oe():Q()}}let J=null,ae=null,B=0,j=0,ve=0,Me=0,Ae=0,Ee=()=>E<0?-1:[E,B,j,ve,!s];function Pe(k){B=k,E>=0&&H[E].style.setProperty("--cap-stroke",Math.max(0,k)),o()}function _e(k,ie,de){cancelAnimationFrame(Ae);let we=performance.now(),De=B;if(s){Pe(k),de?.();return}function Ne(Ve){let F=Math.max(0,Math.min(1,(Ve-we)/ie)),te=k?1-(1-F)**3*(1+1.4*F):1-Math.exp(-6.7*F)*(Math.cos(8.25*F)+6.7/8.25*Math.sin(8.25*F));Pe(F===1?k:De+(k-De)*te),F<1?Ae=requestAnimationFrame(Ne):de?.()}Ae=requestAnimationFrame(Ne)}let me;function He(k,ie){return ie.clientX>=k.left&&ie.clientX<=k.right&&ie.clientY>=k.top&&ie.clientY<=k.bottom}function Se(k,ie){let{r:de,radius:we}=me,De=ie?(ie.clientX-de.left-de.width/2)/we:0,Ne=ie?(ie.clientY-de.top-de.height/2)/we:0,Ve=Math.max(1,Math.hypot(De,Ne));j=De/Ve,ve=Ne/Ve,k.style.setProperty("--shade-x",j*.25+.1+"cqw"),k.style.setProperty("--shade-y",ve*.22+.35+"cqw")}function ye(k,ie){!b||A||(clearTimeout(N),clearTimeout(Z),E!==k&&(E>=0&&H[E].style.removeProperty("--cap-stroke"),B=0),clearTimeout(R),E=k,Me=performance.now(),me={r:H[k].getBoundingClientRect(),radius:u.offsetWidth*.026},Se(H[k],ie),Be.begin(k,j,ve),H.forEach((de,we)=>de.classList.toggle("down",k===we)),s||navigator.vibrate?.(8),Pe(Math.max(.14,B)),_e(1,120))}function xe(k=!1){if(k&&Be.cancel(),J=null,ae=null,me=null,clearTimeout(N),E<0)return;let ie=()=>{H[E]?.style.removeProperty("--cap-stroke"),E=-1,B=0,o()};if(H.forEach(we=>we.classList.remove("down")),k){cancelAnimationFrame(Ae),ie();return}let de=s?0:Math.max(0,96-(performance.now()-Me));de?N=setTimeout(()=>_e(0,320,ie),de):_e(0,320,ie)}function ge(k,ie){Be.end(ie,s),xe(),ie?ke(k):C&&Q(M)}function X(){(J!==null||ae!==null||E>=0)&&xe(!0),P=null,C&&Q(M)}H.forEach((k,ie)=>{k.onpointerdown=de=>{!de.isPrimary||de.button!==0||J!==null||ae!==null||P||A||(de.preventDefault(),J=de.pointerId,k.setPointerCapture(J),ye(ie,de))},k.onpointermove=de=>{E!==ie||J!==de.pointerId||!He(me.r,de)||(Se(k,de),o())},k.onpointerup=de=>{E!==ie||J!==de.pointerId||ge(ie,He(me.r,de)||He(k.getBoundingClientRect(),de))},k.onlostpointercapture=k.onpointercancel=de=>{J===de.pointerId&&X()},k.oncontextmenu=de=>de.preventDefault(),k.onclick=de=>{!de.pointerType&&de.detail===0&&J===null&&ae===null&&!P&&(ye(ie),ge(ie,!0))}}),window.addEventListener("blur",X),document.addEventListener("visibilitychange",()=>{document.hidden&&X()}),r.addEventListener("focusout",k=>{ae!==null&&!r.contains(k.relatedTarget)&&X()}),x.onpointerdown=k=>{!k.isPrimary||k.button!==0||J!==null||ae!==null||P||A||(clearTimeout(Z),x.setPointerCapture(k.pointerId),P={id:k.pointerId,x:k.clientX,y:k.clientY,last:k.clientX,moved:!1})},x.onpointermove=k=>{if(P?.id===k.pointerId&&(Math.hypot(P.x-k.clientX,P.y-k.clientY)>6&&(P.moved=!0),P.moved)){D?.stop();let ie=(k.clientX-P.last)*Math.PI*2/x.clientWidth;w&&(ce+=ie),w||ee(),c(ie),P.last=k.clientX}},x.onpointerup=k=>{if(P?.id!==k.pointerId)return;let ie=P;if(P=null,!ie.moved){if(D?.busy){D.key(1);return}if(w){$("左右にドラッグで部屋を回転");return}if(a(k)){Y.visible||ee();return}C?ee():Q()}},x.onlostpointercapture=x.onpointercancel=k=>{P?.id===k.pointerId&&(P=null)},x.onclick=k=>{if(!k.pointerType&&k.detail===0&&J===null&&ae===null&&!P){if(D?.busy){D.key(1);return}w?$("左右にドラッグで部屋を回転"):Q()}},r.addEventListener("keydown",k=>{if(!b||A||k.altKey||k.metaKey||k.ctrlKey)return;if(O.busy){k.key==="Backspace"&&(k.preventDefault(),k.repeat||O.back());return}if(w&&(k.key==="ArrowLeft"||k.key==="ArrowRight")){k.preventDefault();let de=k.key==="ArrowLeft"?-.19:.19;ce+=de,c(de);return}let ie={ArrowLeft:0,ArrowRight:0,Backspace:2}[k.key];if(k.key==="Enter"||k.key===" ")if(H.includes(k.target))ie=H.indexOf(k.target);else if(k.target===u||k.target===x)ie=1;else return;ie!==void 0&&(k.preventDefault(),!(k.repeat||J!==null||ae!==null||P)&&(ae=k.key,ye(ie)))}),r.addEventListener("keyup",k=>{ae!==k.key||E<0||(k.preventDefault(),ge(E,!0))}),document.addEventListener("keydown",k=>{if(!(!b||k.key!=="Escape"||k.defaultPrevented||document.querySelector(":modal")||k.composedPath().some(ie=>ie.matches?.(":modal")))){if(k.repeat){k.preventDefault();return}k.preventDefault(),X(),ke(2)}});let ue="cubic-bezier(.42,0,.18,1)";function be(){let k=i.getBoundingClientRect(),ie=r.getBoundingClientRect(),de=.95*k.height/u.offsetWidth,we=k.left+k.width/2-(ie.left+ie.width/2),De=k.top+.475*k.height-(ie.top+u.offsetTop+u.offsetHeight/2),Ne=e.style.transform.match(/rotate\(([-.0-9]+)deg/);return"translate("+we+"px,"+De+"px) rotate("+(Ne?.[1]||13)+"deg) scale("+de+")"}function Ie(k){U=k,b=!0,A=!1,M=0,G.append(r),r.classList.add("playing"),r.setAttribute("aria-label","Nebulaの端末"),G.classList.add("in-hand"),i.inert=!0,r.show(),u.focus({preventScroll:!0}),f.hidden=!1,_.hidden=!0,ee(),I=be(),L=u.animate([{transform:I},{transform:"translate(0,0) rotate(0deg) scale(1)"}],{duration:s?0:1090,easing:ue}),Z=setTimeout(()=>{!w&&!C&&Q()},s?0:1100)}function Ze(k){if(A||!b)return;D?.stop(),O.stop(),ee(),clearTimeout(Z),(J!==null||ae!==null)&&X(),A=!0,w&&(le(),w=0,f.hidden=!1,_.hidden=!0,u.inert=!1,r.classList.remove("guest"),o());let ie=getComputedStyle(u).transform;L?.cancel(),G.classList.add("returning"),l(U,!0);let de=u.animate([{transform:ie},{transform:be()}],{duration:s?0:930,easing:"cubic-bezier(.4,0,.24,1)",fill:"forwards"});de.onfinish=()=>{A&&(de.cancel(),r.close(),Fe(),k&&k())}}function Fe(){b&&(D?.stop(),O.stop(),clearTimeout(Z),clearTimeout(z),ee(),xe(!0),L?.cancel(),G.classList.remove("in-hand","returning"),i.inert=!1,document.body.append(r),le(),x.setAttribute("aria-label","液晶をタップでメニュー、ドラッグで部屋を回転"),S.textContent="",A=b=!1,P=null,w=0,f.hidden=!1,_.hidden=!0,u.inert=!1,r.classList.remove("playing","guest"),r.setAttribute("aria-label",re),l(U),location.hash==="#play"&&history.replaceState(null,"","#device"))}f.hidden=!1,_.hidden=!0,ee();function se(k=w){return{visitor:k,createInteriors:Ll,finish:Gs(k)}}return{shells:q,roomOptions:se,get coversRoom(){return D?.coversRoom},get active(){return b},get cap(){return Ee()},get visitor(){return w},open:Ie,exit:Ze,reset:Fe,object:pe}}var Vh=`body.product main .room-probe{margin:0 auto -1.2cqw;display:flex;align-items:center;justify-content:center;gap:4px;width:max-content;isolation:isolate;font-family:var(--seed,sans-serif);position:relative}
body.product main .room-probe[hidden],.viewer.returning+.room-probe,.viewer:has(.guest,[data-communicating],.playing.exhibiting)+.room-probe{visibility:hidden;pointer-events:none}
body.product main .room-probe button{display:grid;place-items:center;position:relative;min-height:44px;min-width:48px;width:auto;font:bold clamp(11px,3.05cqw,13px)/1 var(--seed,sans-serif);letter-spacing:0;color:#36536d;border:none;box-shadow:none;cursor:pointer;padding:0 2.5cqw;border-radius:0;white-space:nowrap;background:none;touch-action:manipulation}
body.product main .room-probe button:before{content:"";position:absolute;inset:6px 0;z-index:-1;background:linear-gradient(#fff,#edf1f6);border:1px solid #dfe7ee;border-radius:24px;box-shadow:0 2px 3px #15284318}
body.product main .room-probe button[aria-pressed=true]{color:#fff}
body.product main .room-probe button[aria-pressed=true]:before{background:linear-gradient(#487da4,#255579);border-color:#34678a}
body.product main .room-probe button:disabled{opacity:.52;cursor:default}
body.product main .room-probe button:focus-visible{outline:2px solid #2581bf;outline-offset:-3px}
body.product main .room-probe button:nth-child(3){margin-left:2.2cqw}
body.product main .room-probe button:nth-child(n+3){min-width:16cqw}
`;function Gh(r,e){if(new URLSearchParams(location.search).get("roomCompare")!=="1")return null;let t=document.createElement("style");t.textContent=Vh,document.head.append(t);let n=document.createElement("div");n.className="room-probe",n.setAttribute("role","group"),n.setAttribute("aria-label","部屋の比較・この画面のみ");let i={expanded:!1,aligned:!1,equal:!1},o=["現行 8×8","星空 12×12","4体整列","等倍"].map((h,c)=>{let l=document.createElement("button");return l.type="button",l.textContent=h,l.dataset.probe=c,n.append(l),l.onclick=d=>{d.stopPropagation(),c<2?i.expanded=c===1:c===2?i.aligned=!i.aligned:i.equal=!i.equal,a(),e()},l});function a(h=!1){n.hidden=h;let c=[!i.expanded,i.expanded,i.aligned,i.expanded&&i.equal];o.forEach((l,d)=>l.setAttribute("aria-pressed",String(c[d]))),o[3].disabled=!i.expanded,o[3].textContent=i.expanded&&i.equal?"全景":"等倍",o[2].textContent=i.aligned?"整列解除":"4体整列"}return a(),r.after(n),{state:i,sync(h){n.hidden!==h&&(n.hidden=h)}}}function qh(r,e,t=!1){let n=[],i=Math.PI;function s(d,u){n.push([d-r/2,u-e/2])}function o(d,u,f,p){for(let m=0;m<=p;m++){let x=u+(f-u)*m/p;s(d+c*Math.cos(x),c+c*Math.sin(x))}}function a(d,u,f,p){let m=Math.max(1,Math.ceil(Math.hypot(d-f,u-p)/4));for(let x=1;x<m;x++)s(d+(f-d)*x/m,u+(p-u)*x/m)}let h=r/2,c=Math.min(e/2,r*.32);function l(d){let u=d?e:0,f=d?-1:1,p=(g,T)=>s(d?r-g:g,u-f*T);if(!t){if(d){a(r-c,e,c,e);return}let g=Math.min(27,(r-2*c)*.45);a(c,0,h-g,0);for(let T=0;T<=48;T++){let v=T/24-1;p(h+g*v,7.9*(1+Math.cos(i*v)))}a(h+g,0,r-c,0);return}let m=Math.max(3,2*Math.round(((r-2*c)/35-1)/2)+1),x=(r-2*c)/(2*m);for(let g=1;g<2*m;g++){let T=g%2===1,v=c+x*g,y=T?!d&&g===m?21:11:0,H=T?0:!d&&g===m+1?21:11,_=T?0:!d&&g===m-1?21:11,S=.33;for(let M=0;M<=9;M++){let b=M/9;p(v+S*x*(2*b-1),y+S*((H-y)*(1-b)**2+(_-y)*b*b))}}}return o(c,i/2,1.5*i,64),l(!1),o(r-c,-i/2,i/2,64),l(!0),n}var{sin:sn,cos:Nr,PI:_i,exp:lm,min:kn,max:Dn,round:tr}=Math,Wh=26,Ur={ice:[122,187,235],berry:[252,127,184],iris:[167,144,246],peach:[255,142,93]};var Gt=r=>lm(-r*r);function ho(r,e,t,n,i){let s=r[0],o=r[1],a=e[0]-s,h=e[1]-o,c=t[0]-s,l=t[1]-o,d=a*l-c*h;if(d<1e-5)return;let u=Math.ceil(kn(s,e[0],t[0])),f=Dn(s,e[0],t[0]),p=Math.ceil(kn(o,e[1],t[1])),m=Dn(o,e[1],t[1]);for(let x=p;x<=m;x++)for(let g=u;g<=f;g++){let T=((g-s)*l-(x-o)*c)/d,v=(a*(x-o)-h*(g-s))/d;if(T<-1e-5||v<-1e-5||T+v>1.00001)continue;let y=4*(g+x*i);for(let H=0;H<3;H++)n[y+H]=r[H+2]*(1-T-v)+e[H+2]*T+t[H+2]*v;n[y+3]=255}}function hm(r,e,t,n,i){let s=qh(e,t,n),o=s.length,a=kn(3,Dn(2,devicePixelRatio)),h=tr((e+Wh*2)*a),c=tr((t+Wh*2)*a);r.width!==h&&(r.width=h),r.height!==c&&(r.height=c);let l=r.getContext("2d"),d=l.createImageData(r.width,r.height),u=s.map(([_,S],M)=>{let[b,E]=s[(M+1)%o],w=Math.hypot(b-_,E-S);return[(E-S)/w,(_-b)/w]}),f=s.map(([_,S],M)=>{let[b,E]=u[(M+o-1)%o],[w,C]=u[M],A=Math.hypot(b+w,E+C);return{x:_,y:S,nx:(b+w)/A,ny:(E+C)/A}}),p=[];function m(_,S,M){p.push({z:S,ct:Nr(M),st:sn(M),vertices:f.map(({x:b,y:E,nx:w,ny:C})=>({x:b-w*_,y:E-C*_,nx:w,ny:C,p:[0,0,0,0,0]}))})}if(i)for(let _=-6;_<=6;_++)m(0,_*2,_i/2);else{for(let S=0;S<=6;S++){let M=S*_i/12;m(2.45*(1-sn(M)),-12+2.45*(1-Nr(M)),_i-M)}for(let S=1;S<12;S++)m(0,(12-2.45)*(S/6-1),_i/2);for(let S=6;S>=0;S--){let M=S*_i/12;m(2.45*(1-sn(M)),12-2.45*(1-Nr(M)),M)}}let x=new Path2D;s.forEach(([_,S])=>x.lineTo(_,S)),x.closePath();let g=r.width/2,T=r.height/2,v=f.map(({nx:_,ny:S})=>Math.atan2(S,_)*180/_i),y=new Float32Array(o);function H(_,S,M,b,E,w,C,A){let R=d.data;R.fill(0);let N=(Math.atan2(-w,-E)-Math.atan2(.2912,.2382))*180/_i;for(let P=0;P<o;P++)y[P]=(v[P]-N+720)%360;for(let P=0;P<p.length;P++){let{z:I,vertices:Z}=p[P],z=360*((i?0:25)+P*(i?2:1));for(let G=0;G<o;G++){let{x:q,y:K,p:D}=Z[G];D[0]=g+(_*q+M*K+E*I)*a,D[1]=T+(S*q+b*K+w*I)*a;let Y=y[G],re=Y|0,$=Y-re,ee=4*(z+re),Q=4*(z+(re+1)%360),ce=A[ee]*(1-$)+A[Q]*$,le=A[ee+2]*(1-$)+A[Q+2]*$,O=kn(.85,Dn(0,le-ce)/115);for(let W=0;W<3;W++){let ne=A[ee+W]*(1-$)+A[Q+W]*$;D[W+2]=ne+7+O*(C[W]-Ur.ice[W])}}}for(let P of[!0,!1])for(let I=1;I<p.length;I++){let Z=p[I-1].vertices,z=p[I].vertices;for(let G=0;G<o;G++){let q=(G+1)%o,K=Z[G].p,D=Z[q].p,Y=z[G].p,re=z[q].p;ho(K,P?Y:D,P?D:Y,R,r.width),ho(Y,P?re:D,P?D:re,R,r.width)}}l.putImageData(d,0,0),l.save(),l.setTransform(_*a,S*a,M*a,b*a,g+E*a*12,T+w*a*12),l.globalCompositeOperation="destination-over";let L=l.createLinearGradient(-e*.47,-t*.26,e*.46,t*.32),U=C.map((P,I)=>tr([222,230,241][I]+.075*(P-Ur.ice[I])));L.addColorStop(0,"rgba(242,245,249,.78)"),L.addColorStop(.61,"rgba("+U+",.82)"),L.addColorStop(1,"rgba(223,230,240,.76)"),l.fillStyle=L,l.fill(x),l.restore()}return function(S,M,b,E,w,C,A,R,N){if(N)return H(S,M,b,E,w,C,A,N);let L=d.data;L.fill(0);let U;for(let{z:Z,ct:z,st:G,vertices:q}of p){let K=i?0:Gt((Z-6.4)/1.4)+Gt((Z+8)/1.3);for(let{x:D,y:Y,nx:re,ny:$,p:ee}of q){ee[0]=g+(S*D+b*Y+w*Z)*a,ee[1]=T+(M*D+E*Y+C*Z)*a;let Q=(S*re+b*$)*G+w*z,ce=(M*re+E*$)*G+C*z,le=4*(tr(255.5+253*Q)+512*tr(255.5+253*ce)),O=R?R[le+1]/255:.62,W=D/e+.5+w*.28+Z*.0018,ne=Gt((W-.12)/.031)+Gt((W-.72)/.062)+Gt((W-.89)/.014),oe=Gt((.73*Q-.68*ce-.27)/.05)+Gt((Q+.55*ce+.92)/.046),pe=kn(1,.77*K+.51*ne+.85*oe+Dn(0,O-.66)*2.8+.81*Gt((z-.96)/.033)),ke=i?.97-.24*sn(W*19+$*3)+.11*Z/12:.87-.28*sn(W*19+$*3)+.39*Gt((Z+4)/3),J=Dn(0,.56-O)*.94+(i?.26*Gt((Z-12)/.6)+.18*Gt((Z+12)/.6):.19*Gt((Z+10.9)/.52)+.07*Gt((Z-8)/1.5));for(let ae=0;ae<3;ae++)ee[ae+2]=255-(1-pe)*((255-A[ae])*ke+205*J)}if(U)for(let D=0;D<o;D++){let Y=(D+1)%o;ho(U[D].p,U[Y].p,q[D].p,L,r.width),ho(q[D].p,U[Y].p,q[Y].p,L,r.width)}U=q}l.putImageData(d,0,0),l.save(),l.setTransform(S*a,M*a,b*a,E*a,g+w*a*12,T+C*a*12),l.globalCompositeOperation="destination-over";let P=e*(w+.18),I=l.createLinearGradient(-e*.55+P,-t*.42,e*.53+P,t*.7);for(let[Z,z]of[[0,.86],[.22,.32],[.23,.6],[.36,.62],[.38,.28],[.79,.23],[1,.8]])I.addColorStop(Z,"rgba(255,255,255,"+z+")");if(l.fillStyle=I,l.fill(x),i&&(l.strokeStyle="rgba("+A+",.88)",l.lineWidth=.85,l.stroke(x)),l.clip(x),l.translate(-w*16,-C*16),i){let Z=l.createLinearGradient(-e*.5+P,-t*.28,e*.5+P,t*.18),z=A.map((G,q)=>tr(G*[.16,.34,.56][q]));Z.addColorStop(0,"rgb("+z+")"),Z.addColorStop(.45,"rgba("+z+",.76)"),Z.addColorStop(.79,"rgba("+A+",.73)"),Z.addColorStop(1,"rgba("+A+",.18)"),l.strokeStyle=Z,l.lineWidth=1.55,l.stroke(x)}else l.strokeStyle="rgba("+A+",.47)",l.lineWidth=2.2,l.stroke(x),l.translate(w*4,C*4),l.strokeStyle="#ffffffee",l.lineWidth=1.2,l.stroke(x);l.restore()}}function Xh(r,e){let t=document.createElement("canvas");t.ariaHidden="true";let n=0,i=!1,s=0,o=0,a,h,c=0,l=-1e3,d=!1,u=0,f=0,p=0,m=0,x=0,g,T,v={light:"studio",shape:"normal",ink:"print",edge:"auto",cut:"laser"},y=!1,H=!1,_="ice",S=[];function M(){let L=v.cut==="laser";H=v.shape==="burst"||v.shape==="auto"&&r.dataset.priority==="important";let U=r.querySelector(".label").textContent,P=document.body.dataset.signal;if(_=v.edge==="auto"?H?"peach":P==="letter"?"berry":P==="plan"?"ice":/タスク|イベント/.test(U)?"iris":"ice":v.edge,r.dataset.burst=H,r.dataset.ink=v.ink,r.style.setProperty("--dye-plate",Ur[_]),s&&o){a=hm(t,s,o,H,L),S=[...r.querySelectorAll(":scope>span")];for(let I of S)I.style.transformOrigin=s/2-I.offsetLeft+"px "+(o/2-I.offsetTop)+"px";l=-1e3,b()}}function b(){!c&&i&&!document.hidden&&a&&(c=requestAnimationFrame(C))}let E=0,w=0;new URL(location.href).searchParams.has("delivery")&&window.addEventListener("postchi:delivery-visual",L=>{!L.target.matches?.(".hand-lcd")||!L.detail?.deliveryId?.startsWith("demo/")||(L.detail.phase==="enter"&&!E?E=performance.now():E&&["completed","cancel","skip"].includes(L.detail.phase)&&(w+=performance.now()-E,E=0,b()))});function C(L){if(E&&!d&&Math.abs(m)+Math.abs(p)<1e-4&&l>=0){c=0;return}if(c=0,!i||document.hidden||!a)return;if(L-l<(d||Math.abs(m)>.01?15:32)&&!e){b();return}let U=kn(2.2,(L-l)/16.67);l=L;let P=e||y?0:((E||L)-w)*.001;for(let O=0;O<3;O++)m+=((Number(d)-p)*.094-m*.41)*U/3,p+=m*U/3;x*=Math.pow(.91,U),d||(n*=Math.pow(.8,U));let I=sn(P*1.06),Z=.285+.027*I-p*f*.16,z=-.218+.044*sn(P*.89)+x+p*u*.16+n,G=Nr(z),q=0,K=sn(z)*sn(Z),D=Nr(Z),Y=sn(z)*D,re=-sn(Z),$=v.ink==="inside",ee=$?2:12,Q=v.light==="studio"?T:null;a(G,q,K,D,Y,re,Ur[_],h,Q);let ce="matrix("+[G,q,K,D,Y*ee,re*ee].join(",")+")";for(let O of S)O.style.transform=ce;let le=1+.18*I-.52*p;r.style.transform="translate(-1px,"+(-2.6*I+p*3)+"px) rotate("+(-1.45+.35*sn(P*1.06+.5))+"deg)",t.style.filter=Q?"drop-shadow(1px "+2*le+"px 2px #3b547818) drop-shadow("+4*le+"px "+11*le+"px "+9*le+"px #28375626)":"drop-shadow(1px "+3*le+"px 2.4px rgba("+Ur[_]+",.35)) drop-shadow("+4*le+"px "+10*le+"px "+7*le+"px #253c5a3a)",!e&&(!y||d||Math.abs(m)+Math.abs(p)+Math.abs(n)>1e-4)&&b()}let A=new Image;A.onload=()=>{let L=document.createElement("canvas");L.width=L.height=512;let U=L.getContext("2d");U.drawImage(A,0,0),h=U.getImageData(0,0,512,512).data,b()},A.src="plate-probe.webp";let R=new Image;R.onload=()=>{let L=document.createElement("canvas");L.width=360,L.height=50;let U=L.getContext("2d");U.drawImage(R,0,0),T=U.getImageData(0,0,360,50).data,b()},R.src="plate-optics.png",new ResizeObserver(([L])=>{let U=L.borderBoxSize?.[0]?.inlineSize??r.offsetWidth,P=L.borderBoxSize?.[0]?.blockSize??r.offsetHeight;!U||!P||(t.parentNode||(r.prepend(t),r.classList.add("etched")),s=U,o=P,M())}).observe(r),new MutationObserver(M).observe(document.body,{attributes:!0,attributeFilter:["data-signal"]}),new MutationObserver(M).observe(r.querySelector(".label"),{subtree:!0,childList:!0,characterData:!0}),new MutationObserver(M).observe(r,{attributes:!0,attributeFilter:["data-priority"]}),new IntersectionObserver(([L])=>{i=L.isIntersecting,i&&b()}).observe(r),document.addEventListener("visibilitychange",b);function N(L){let U=r.getBoundingClientRect();u=kn(1,Dn(-1,2*(L.clientX-U.left)/U.width-1)),f=kn(1,Dn(-1,2*(L.clientY-U.top)/U.height-1))}r.addEventListener("pointerdown",L=>{!L.isPrimary||e||(d=!0,b(),N(L))});for(let L of["pointerup","pointercancel","blur"])window.addEventListener(L,()=>{d=!1});return{spin(L){g!=null&&i&&!e&&!y&&(x=Dn(-.134,kn(.134,x+((L-g+216)%144-72)*.006))),g=L}}}function Yh(r,e,t,n){let i=document.body,s=document.querySelector(".bubble"),o=Xh(s,n),a=document.createElement("span");a.className="transmitter",a.ariaHidden="true",a.innerHTML="<i></i>",r.append(a);let h=document.createElement("span");h.className="knock",h.hidden=!0,h.ariaHidden="true",e.append(h);let c=document.createElement("span");c.className="signal-status",c.role="status",s.after(c);let l="",d="",u=-1e6,f=-1e6;function p(g){l=g,i.dataset.signal=l,c.textContent=l==="letter"?"手紙の着信":l==="plan"?"予定の通知":""}function m(g){l!==g&&(p(g),u=-1e6,f=performance.now(),n||t())}function x(){p(""),u=-1e6}return p(""),s.addEventListener("click",x),document.querySelector("#family nav button").addEventListener("click",x),{sync(g){let v=["soon","today","tomorrow"].includes(g.kind)?g.key.split("/").slice(1).join("/"):"";v&&d!==v&&l!=="letter"&&p("plan"),!v&&d&&l==="plan"&&x(),d=v},receive(){l!=="letter"&&m("letter")},begin(g){u=g},cancel(){u=-1e6},time(g){return(g-u)/1e3},frame(g,T,v,y,H,_,S){o.spin(S);let M=(g-u)/1e3,b=Math.max(0,1-Math.abs(M-1.72)/.18,1-Math.abs(M-2.2)/.18),w=Math.max(0,1-(_-f)/900)*.65*Math.sin((_-f)*.048)+b*.5*Math.sin(42*M);r.style.setProperty("--jolt",n?"0px":w.toFixed(2)+"px"),a.style.transform="translate(-50%,"+v*100+"%) rotate("+T+"deg)",a.style.opacity=y;let C=H?.contact,A=!!C&&M>1.65&&M<2.58&&b>.01;h.hidden=!A,A&&(h.style.left=C.x*100+"%",h.style.top=C.y*100+"%",h.style.opacity=b,h.style.scale=1.6-b),e.style.setProperty("--lcd",Math.min(1,Math.max(.1,((H?.light??.8)-.49)*2.4)).toFixed(2)),e.style.setProperty("--pulse",String(b))}}}function $h(r,e){let n=document.createElement("canvas"),i=document.body.dataset;n.width=n.height=100,n.setAttribute("aria-hidden","true"),r.append(n);let s=document.createElement("canvas");s.width=s.height=100,s.className="backing",s.setAttribute("aria-hidden","true"),r.append(s);let o=s.getContext("2d"),a=n.getContext("2d",{willReadFrequently:!0}),h="",c=-1e5;return(l,d,u,f,p,m)=>{if(i.finish==="f")return;let x=i.cast==="still",g=d*Math.PI/72,T=l+"/"+Math.round(d*2),v=!e.hidden;if(v&&T!==h&&m-c>24){a.fillStyle="white",a.fillRect(0,0,100,100),a.drawImage(e,0,0,100,100);let S=a.getImageData(0,0,100,100),M=S.data;if(document.body.classList.contains("product")){let b=0,E=0,w=0;for(let A=0;A<400*30;A+=4)M[A]>175&&M[A]-M[A+1]>36&&M[A+2]>140&&(b+=A/4%100,E+=Math.floor(A/4/100),w++);let C=r.parentElement.querySelector(".transmitter");C&&(C.hidden=w<3,C.style.setProperty("--ax",b/(w||1)+.5+"%"),C.style.setProperty("--ay",E/(w||1)+.5+"%"),r.style.setProperty("--ax",b/(w||1)+.5+"%"),r.style.setProperty("--ay",E/(w||1)+.5+"%"))}for(let b=0;b<100;b++){let E=b*100*4,w=100,C=-1;for(let A=0;A<100;A++){let R=E+4*A;Math.min(M[R],M[R+1],M[R+2])<225&&(w=Math.min(w,A),C=A)}for(let A=0;A<100;A++){let R=E+4*A,N=Math.min(A-w,C-A);M[R]=48,M[R+1]=65,M[R+2]=90,M[R+3]=N<0?0:N<4?190:242}}a.putImageData(S,0,0);for(let b=0;b<M.length;b+=4)M[b]=M[b+1]=M[b+2]=255,M[b+3]&&(M[b+3]=M[b+3]===190?155:245);o.putImageData(S,0,0),h=T,c=m}let y=x||!v||!h;r.classList.toggle("posed",y);let H=x?0:f*100;i.resin&&(r.style.setProperty("--penumbra",(3.6-H*.42).toFixed(2)+"cqw"),r.style.setProperty("--cast-alpha",(.26+H*.032).toFixed(3))),r.style.opacity=p,s.hidden=!v,s.style.transform=x?"rotate("+(u-13)+"deg) translateY("+100*f+"%)":"none",r.style.transform="translate(-50%,"+H*1.32+"%) rotate("+(x?13:u)+"deg)";let _=x?1:.56+.44*Math.abs(Math.cos(g));r.style.getPropertyValue("--span")!==_.toFixed(3)&&r.style.setProperty("--span",_.toFixed(3)),r.style.setProperty("--glint",(x?0:Math.sin(g)*22).toFixed(2)+"deg")}}var{abs:lw,sin:Nn,cos:td,atan2:ja,PI:nr}=Math,Qa=r=>Math.max(0,Math.min(1,r)),wi=r=>(r=Qa(r),r*r*(3-2*r)),uo=(r,e,t)=>r+ja(Nn(e-r),td(e-r))*t;function nd(r,e){return r?.confirmed===!0&&r?.joined===!0&&r.vehicle==="model3"&&Number.isFinite(r.start)&&Number.isFinite(r.end)&&r.start<=e&&e<r.end}var id=864e5,Kh=["morning","noon","dusk","night","late"],dm=[7,13,17,21,1],um=r=>r<5||r>=23?"late":r<10?"morning":r<16?"noon":r<19?"dusk":"night";function fm(r){if(!Number.isFinite(r))return NaN;let e=Math.floor(r/1e4),t=Math.floor(r/100)%100,n=r%100,i=Date.UTC(e,t-1,n),s=new Date(i);return s.getUTCMonth()===t-1&&s.getUTCDate()===n?i/id:NaN}function mo(r,e=[],t="auto",n=null){let i=new Date(r+324e5),s=Math.floor(i.getTime()/id),o=M=>fm(M.due),a=e.find(M=>!M.type&&M.joined&&o(M)>=s),h=t==="plan"&&a,c=h?o(a):s,l=h?9:Kh.includes(t)?dm[Kh.indexOf(t)]:i.getUTCHours(),d=um(l),f=t==="auto"&&n?.joined===!0&&n?.confirmed===!0&&Number.isFinite(n.start)&&Number.isFinite(n.end)&&n.end>n.start?(n.start-r)/6e4:1/0,p=e.find(M=>M.type===2&&o(M)>=c&&o(M)<=c+1),m=a?o(a)-c:1/0,x=e.find(M=>M.type===1&&M.active&&(o(M)>=c||!Number.isFinite(o(M)))),g=f>0&&f<=90,T=g?"soon":m===0?"today":p?"task":m===1?"tomorrow":m<=6?"later":x?"interest":"quiet",v=T==="task"?p:T==="interest"?x:T==="soon"||T==="quiet"?null:a,y=v?.place&&v.name.includes(v.place)?v.place:v?.name,H=y&&Array.from(y).length<=15?y:T==="task"?"タスク":T==="interest"?"あのイベント":"家族の予定",_=!!v?.pending,S={soon:"もうすぐ出発の時間にゃ！",today:_?"今日の"+H+"、どうなったかにゃ？":"今日は"+H+"にゃ！",tomorrow:_?"明日の"+H+"、決まるかにゃ？":"明日は"+H+"にゃ！",task:p?.pending?"仮の期限、確認するにゃ":(p&&o(p)===c?"今日":"明日")+"が期限のタスクがあるにゃ",later:H+"、楽しみにゃん",interest:H+"、気になるにゃ"}[T];return{phase:d,kind:T,pending:_,message:S,canSample:!!a,preview:t,days:m,near:g,key:[d,T,_,H,c,t].join("/")}}var fo=[.92,1.27],Jh=[.31,-1.04],pm=[1.64,1.78],jh=[-.31,.76],mm=[-.28,-1.33],po=[.22,1.91],ec=[1.44,.47],tc=[.34,.28],Qh={hello:[fo,2,1,null],stretch:[fo,3.6,.7,null],snooze:[jh,10,12,null],read:[jh,5.4,3,.86],tea:[po,4.6,1.7,null],stars:[mm,3.4,2,2.68],receive:[Jh,2.35,.4,2.75],deliver:[pm,2.44,.35,.78],check:[Jh,3,1,2.75],chat:[po,3.3,.8,null],play:[tc,4.2,1,null],groom:[ec,3.4,1,.37],friend:[po,2.35,1,-1.32],listen:[ec,2,1.2,.38],eager:[fo,3.4,.5,null],wander:[tc,1.5,1.8,null]},gm={morning:{stretch:6,tea:6,play:3,groom:4,friend:2,read:1,stars:2},noon:{play:7,friend:5,tea:2,read:4,groom:3,wander:4,listen:2},dusk:{tea:5,stars:6,read:4,friend:3,play:3,groom:2},night:{read:7,stars:7,tea:4,groom:3,snooze:2,listen:1},late:{snooze:14,stretch:1,groom:3,stars:2,read:1}},ed={morning:"stretch",noon:"play",dusk:"tea",night:"read",late:"snooze"},Ja={hello:["おかえりにゃ！","待ってたにゃん"],stretch:["ふわぁ…おはようにゃ","ん〜っ、のびのびにゃ"],snooze:["すぅ…","むにゃ、むにゃ…"],read:["もうひとページだけにゃ","ここまで読んだにゃ"],stars:["あの星、見えるかにゃ？","きらきらしてるにゃ…"],tea:["ふうふう…","ひとやすみするにゃ"],play:["あっ、ひかってるにゃ！","つかまえたにゃ！"],groom:["おてて、きれいにするにゃ"],friend:["ねえねえ、ちょっといいかにゃ？"],listen:["ん？　何か聞こえたにゃ"],wander:["こっちも見てくるにゃ"],receive:["お手紙、運ぶにゃ！"],deliver:["ポストに入ったにゃ！"],check:["お返事、来てるかにゃ？"],chat:["今日は何しようかにゃ？"],eager:["そわそわするにゃ…"]};function go(r=Math.random){let e,t=[],n=[],i,s,o=-99,a=-99,h=-99,c=0,l=0,d=-100,u=0,f=null,p=0,m=!1,x=_=>_[Math.floor(r()*_.length)];function g(_,S){if(t.length)return t.shift();let{phase:M,kind:b}=_,E=b==="today"||b==="soon",w=E?19:b==="tomorrow"||b==="task"?32:55;if(b!=="quiet"&&(M!=="late"||_.near)&&S-o>w)return o=S,E?(t.push(_.pending?"check":"chat"),"eager"):b==="task"||b==="tomorrow"?(t.push("deliver","chat"),"receive"):"chat";let C={...gm[M]};M!=="late"&&S-a>38&&(C.receive=S-a>72?17:6),_.pending&&M!=="late"&&(C.check=3),!E&&M!=="late"&&(C.hello=2),E&&M!=="late"&&(C.eager=5);let A=Object.entries(C).filter(([L])=>!n.slice(-2).includes(L)),R=r()*A.reduce((L,[,U])=>L+U,0),N=A.find(([,L])=>(R-=L)<=0)?.[0]||"wander";return N==="receive"&&t.push("deliver"),N}function T(_,S,M,b=!1){let[E,w,C,A]=Qh[_];_==="wander"&&(E=x([tc,fo,ec,po]));let R=b?E:e.to,N=E[0]-R[0],L=E[1]-R[1],U=Math.hypot(N,L),P=(M.phase==="late"?.67:M.near||M.kind==="today"?1.52:1.1)*(.89+.22*r()),I=U>.04?.36+U/P:0,Z=w+r()*C,z=S+I,G=x(Ja[_]);["eager","chat","check"].includes(_)&&M.message&&(G=M.message),_==="stretch"&&M.phase!=="morning"&&(G=Ja.stretch[1]),_==="receive"&&(a=S),(_==="eager"||_==="chat")&&(o=S),_==="deliver"&&(h=z+1.38),_==="hello"&&(G=m?"おかえりにゃ！":x(["ここにいるにゃん","こっち見てにゃ！"]),m=!1),_==="check"&&M.pending&&(G="お返事、来てるかにゃ？"),_==="chat"&&M.kind==="today"&&!M.pending&&(G="そろそろ準備するにゃ！");let q=b?A:e.yaw;e={id:++p,name:_,from:R,to:E,yaw:A,fromYaw:q,heading:ja(N,L),d:U,walk:I,wait:Z,start:S,arrive:z,end:z+Z,pace:P,say:G,vocal:b||!n.length||["chat","eager","deliver","friend","check"].includes(_)||r()<.44,sign:r()<.5?-1:1},n=[...n.slice(-3),_]}function v(_,S,M,b,E,w){let C=w.key!==i;if(!e||C){let ge=!e||w.preview!==e.preview;if(t=[],f=null,o=-99,ge){h=a=-99,n=[];let X=w.kind==="soon"||w.kind==="today"&&w.preview==="auto"&&w.phase!=="late"||w.preview==="plan",ue=X?"eager":ed[w.phase];X&&(o=_,t.push(w.pending?"check":"chat")),T(ue,_,w,!0)}else e.name==="receive"&&t.push("deliver"),w.phase!=="late"&&w.kind!=="quiet"&&s===w.phase&&e.name!=="receive"&&e.name!=="deliver"&&(w.kind==="soon"||w.kind==="today"?t.push("eager"):t.push("check")),e.name!=="deliver"&&e.name!=="receive"&&(_<e.arrive?e.wait=.7:e.wait=Math.min(e.wait,_-e.arrive+.7),e.end=e.arrive+e.wait,e.vocal=!1),s!==w.phase&&!w.near&&t.push(ed[w.phase]);s=w.phase,i=w.key}if(_>=e.end){let ge;e.name==="receive"?(ge="deliver",t[0]===ge&&t.shift()):f?(ge=f,f=null,t=[],ge==="receive"&&t.push("deliver")):ge=g(w,_),T(ge,_,w)}e.preview=w.preview;let A=e,R=_-A.arrive,N=_-A.start,L=R<0,U=A.walk?Qa(N/A.walk):1,P=U<.15?U*U/.255:U>.85?1-(1-U)**2/.255:(U-.075)/.85,I=Math.min(1,U/.15,(1-U)/.15),Z=A.from[0]+(A.to[0]-A.from[0])*P,z=A.from[1]+(A.to[1]-A.from[1])*P,G=-M-.12,q=A.fromYaw??G,K=A.yaw??G,D=A.walk?uo(A.heading,K,wi((R+.24)/.63)):K,Y=uo(q,D,wi(N/.48)),re=(1-wi((b-1.45)/.63))*wi(b/.23),$=(ge,X)=>wi((R-ge)/X),ee=$(.06,.49)*(1-$(A.wait-.6,.6)),Q=L?"walk":A.name,ce=ge=>Q===ge?ee:0,le=ge=>Q===ge?$(.22,.42)*(1-$(A.wait-.64,.45)):0,O="neutral",W=A.name==="deliver"?"letter":"none",ne=+(W==="letter"),oe=0,pe=0,ke=le("read"),J=le("tea"),ae=ce("snooze")*(1-re),B=ce("eager"),j=ce("stretch")*Math.sin(nr*Qa((R-.22)/(A.wait-.46))),ve=J*($(1.14,.82)-$(2.7,.6));Q==="receive"?(W="letter",ne=$(.57,.57),oe=Nn(nr*$(.22,1.04)),O=R<.88?"surprise":"happy"):Q==="deliver"?(oe=$(.15,.55)-$(1.22,.48),pe=$(.68,.68),ne=1-$(1.32,.4),O=R<1.3?"neutral":"happy"):ke||J?(W=ke?"book":"cup",ne=ke||J,O=ke?R>3.5&&["night","late"].includes(w.phase)?"sleepy":"curious":ve>.65?"happy":"neutral"):Q==="snooze"||Q==="stretch"?O=Q==="stretch"&&R>2?"happy":"sleepy":["play","stars","listen","check","groom"].includes(Q)?O=Q==="play"&&R>2.9?"happy":"curious":Q==="eager"&&(O=R<.66?"surprise":"happy"),Q==="snooze"&&b>=1.35&&b<2.1&&(O="neutral"),b<1.35?O=u>1&&b<.35?"surprise":"happy":E&&!L&&["hello","chat","friend","listen"].includes(Q)&&(O="talk"),Q==="deliver"||Q==="receive"||(Y=uo(Y,G,re));let Ae=ge=>Math.max(-.94,Math.min(.94,ja(Nn(ge-Y),td(ge-Y)))),Ee=L?Ae(A.heading)*(1-wi(N/.45))+Ae(K)*wi((R+.48)/.48):0;c||(c=S+1.5+r()*2),S>=c&&(l=S+.09+.07*r(),c=S+(r()<.15?.29:1.95+r()*3.3));let Pe=ce("play"),_e=Pe*Nn(nr*$(2.24,.75)),me=Nn(R*2.15)*.62,He=uo(Ee+.24*ce("listen")*A.sign+Pe*me+.18*ke*Nn(R*2.76)+.34*B*Nn(5*R),Ae(G),re),Se=Nn(nr*$(1,.51))*.21*B+.37*_e+B*Nn(nr*$(1.87,.47))*.25,ye=Q==="deliver"?1.35:Q==="play"&&A.say===Ja.play[1]?2.87:.18,xe=A.vocal&&R>=ye&&R<ye+(Q==="snooze"?2.45:3.45)?A.say:"";return{roomFrom:A.from,roomTo:A.to,roomProgress:P,id:A.id,x:Z,z,yaw:Y,action:Q,face:O,prop:W,grip:ne,offer:oe,release:pe,read:ke,speed:I,headTurn:He,nap:ae,stretch:j,tea:J,sip:ve,play:Pe,swat:_e,hop:Se,eager:B,rest:R,track:me,stars:ce("stars"),groom:ce("groom"),friend:ce("friend"),check:ce("check"),blink:S<l,extra:u>1?re:0,say:xe,postTime:_-h,phase:w.phase,stride:P*Math.ceil(A.d/.39)*nr,focus:re}}function y(_,S){return Be.hello(e?.name==="snooze"&&_-d>=3),u=_-d<3?u+1:1,d=_,u>=3?"ふふっ、くすぐったいにゃ！":u===2?"もっとなでてほしいにゃん":e?.name==="snooze"?"んにゅ…？　おはようにゃ":S.message||x(["呼んだかにゃ？","こっちにいるにゃ！","なでてくれたにゃん"])}function H(_,S){!Qh[_]||!e||_==="receive"&&(e.name==="receive"||e.name==="deliver")||(f=_,["deliver","receive"].includes(e.name)||(e.end=Math.min(e.end,Math.max(e.arrive+.76,S+.76)),e.wait=e.end-e.arrive))}return{sample:v,touch:y,visit:H,returning(_){m=!0,H("hello",_)}}}Bt();var nc=[[1.55,4.58,"左奥"],[1.55,7.61,"左手前"],[5.97,1.54,"奥の壁"],[4.56,10.5,"手前"]];var rd=()=>({v:1,owner:"fixture-owner",revision:0,owned:[0,1,3,6,7,8,9],placements:[{id:8,turn:1},{id:9,turn:1},null,null],wall:6,floor:7});var ic=[[8.57,9.12,.55],[4.51,7.56,1.07],[9.59,4.88,.53],[5.96,4.68,.79]];var ii=r=>(r-6)*.75;function sd({decor:r,left:e,right:t,lowLeft:n,lowRight:i,tile:s,jewels:o,couch:a,desk:h,shelf:c,post:l,flag:d,basket:u,globe:f,lamp:p,plant:m,arch:x,obj:g,group:T,box:v,cyl:y,ball:H,shadow:_,tube:S,shape:M}){e.position.x=n.position.x=t.position.z=i.position.z=-4.37,o.forEach(Z=>{Z.position.x*=1.5,Z.position.z*=1.5}),s.children.at(-1).scale.set(1.5,1,1.5);let b=e.children[0],E=t.children[0];b.scale.set(1.57,1.24,1),b.position.x=.4,E.position.x=-1.48,E.scale.set(1.402,1.26,1),r.children.splice(r.children.indexOf(s),1),r.children.unshift(s);for(let Z of e.children.slice(1,3))Z.position.x=-3.76,Z.scale.x=1.23;for(let Z of t.children.slice(1,5))Z.position.x<0?Z.visible=!1:(Z.position.x=4.23,Z.scale.x=.35);c.position.set(-ii(1.55),.02,.45),h.position.set(ii(3.04),0,.54),u.position.set(-3.88,2.12,-3.78),f.position.set(1.81,0,.91),p.position.set(-3.46,2.18,-1.81);let w=ii(11.25)-2.44;l.position.x+=w,l.position.z+=w,d.position.x+=w,d.position.z+=w;let C=T(t,ii(9.5),0,.075);x(C,0,2.85,1.68,.97,15258111);let A=C.children[0];A.children.slice(4,-1).forEach(Z=>Z.visible=!1),A.children[1].form.col=11307738,A.children.at(-1).form.col=16772850,v(C,0,.045,.07,3.065,.09,.49,16772853,.035),H(C,-1,.94,.21,.125,.125,.12,16766589,.72),S(C,[[-.3,1.56,.175],[0,1.83,.175],[.3,1.56,.175]],.044,16774881),v(C,0,1.45,.17,.44,.32,.08,16774881,.035);let R=T(e);for(let Z of[1.13,.08]){let z=T(e,Z,3.15,.18);v(z,0,0,0,.98,.81,.072,16775397,.03),v(z,0,0,.04,.82,.65,.026,Z>.5?10332664:16752573),H(z,-.13,.058,.062,.14,.14,.022,16771472),v(z,.105,-.19,.066,.36,.19,.032,16770541).rotation.z=.52}for(let Z=-8;Z<=8;Z++){let z=.38*Z,G=2.76+1.3*Math.sqrt(1-z*z/13);v(R,z+.4,G/2,.027,.139,G,.03,11525334)}let N=T(r,ii(1.35),0,ii(10.54));_(N,0,0,.95,.83),y(N,0,.085,0,.81,.17,16763375),y(N,0,.19,0,.744,.06,16774364);let L=T(N,0,.58,0);L.rotation.y=.48;let U=M("tent",()=>new br(1,1,4));for(let[Z,z,G,q]of[[.69,0,0,16755296],[.35,-.184,.311,12277351]]){let K=g(L,U,q,0,z,G);K.rotation.y=Math.PI/4,K.scale.set(Z,Z*1.1,Z)}y(L,0,.54,0,.021,.55,10510995),v(L,.16,.72,0,.32,.193,.046,16211604);let P=new Map([[8,a],[9,m]]);a.scale.set(.78,1,.78),r.add(a,m);let I=(Z,z)=>Z.traverse(G=>{let q=G.form;if(!q)return;let K=q.original??=q.col;q.base=z[K]??K});return({layout:Z})=>{P.forEach(z=>z.visible=!1),Z.placements.forEach((z,G)=>{if(!z)return;let q=P.get(z.id);q.visible=!0,q.position.set(ii(nc[G][0]),0,ii(nc[G][1])),q.rotation.y=z.turn*Math.PI/2}),R.visible=Z.wall===4,I(b,R.visible?{16767981:16775135,14385595:8633018,15434689:9821395}:{}),I(s,Z.floor===5?{16750278:9755099,16756441:13891820,16351941:8174030}:{})}}var ad=[1,.743,.785,.81],cd=432*.00206/.79,vm=[[1.39,1.88],[-1.06,1.45],[1.92,-1.04],[-.27,-.89]],ld=(r,e)=>e?[(ic[r][0]-6)*.75,(ic[r][1]-6)*.75]:vm[r];function od([r,e]){return r===.31&&e===-1.04?[-1.81,-2.18]:r===1.64&&e===1.78?[3.14,3.28]:r===-.31&&e===.76?[-1.48,-.56]:r===-.28&&e===-1.33?[-.16,-2.33]:[r,e]}function hd(r,e,t,n){if(t){let[c,l]=ld(0,e);return{...r,x:c,z:l,yaw:-n-.09,headTurn:0,speed:0,nap:0,friend:0,peek:void 0}}if(!e||!r.roomFrom)return r;let[i,s]=od(r.roomFrom),[o,a]=od(r.roomTo),h=r.roomProgress;return{...r,x:i+(o-i)*h,z:s+(a-s)*h}}function dd(r,e,t,n){for(let i=1;i<4;i++){let s=r[i].root,o=s.position.x,a=s.position.y,h=s.position.z;if(t){let[c,l]=ld(i,e);s.position.set(c,0,l),s.rotation.y=-n+[0,.2,-.17,0][i]}else i===1?(s.position.x-=.26,s.position.z-=.42):i===2?s.position.set(-3.34,.655,-1.065):(s.position.x+=.48,s.position.z-=.42);for(let c of r[i].doze)c.position.x+=s.position.x-o,c.position.y+=s.position.y-a,c.position.z+=s.position.z-h}}var ud=(r,e,t)=>[["receive",3.9375,.68,3.9375,!0],["check",-1.99,1.65,-3.62,r],["stars",-1.48,3.36,-4.37,t],["read",-3.92,1.5,-3.34,e]];Bt();function fd({shape:r,obj:e,group:t,box:n,ball:i,tube:s,shadow:o,cyl:a}){let h=new st,c=t(h),l=[],d=[],u=2304326,f=4084096,p=13490937,m=15068671,x=16776442,g=t(c,-.22,.951,.39);g.name="seat.driver",g.rotation.y=-.96,g.scale.setScalar(.62);function T(v,y,H){let _=r(v,()=>{let S=[],M=[];y.forEach(([w,C,A,R,N],L)=>{for(let U=0;U<48;U++){let P=Math.PI*2*U/48,I=L*48+U,Z=L*48+(U+1)%48,z=G=>Math.sign(G)*Math.pow(Math.abs(G),N);S.push(w+A*z(Math.cos(P)),C,R*z(Math.sin(P))),L&&M.push(I-48,I,Z,Z,Z-48,I-48)}});let E=new at;return E.setAttribute("position",new Je(S,3)),E.setIndex(M),E.computeVertexNormals(),E});e(c,_,H,0,0,0,.59)}o(h,0,0,3.55,1.71,.52),n(c,0,.345,0,4.92,.21,1.97,u,.1),T("sedan",[[0,.28,2.38,1,.47],[0,.42,2.58,1.04,.47],[0,.7,2.61,1.09,.5],[.005,.85,2.57,1.085,.55],[.064,.975,2.38,1.06,.58],[.18,1.06,1.93,1.01,.61],[.24,1.09,1.72,.92,.55],[.24,1.09,.01,.01,1]],m),T("windows",[[.26,1.068,1.72,.97,.55],[.31,1.17,1.48,.93,.55],[.36,1.22,1.35,.88,.5],[.36,1.22,.001,.001,1]],u),n(c,.96,1.24,0,.72,.56,1.58,f,.17),n(c,-1.15,1.24,0,.26,.27,1.49,f,.106);for(let v of[-1,1]){s(c,[[-1.52,1.06,.78*v],[-1.14,1.46,.73*v],[-1.02,1.6,.72*v]],.043,u),s(c,[[.76,1.52,.72*v],[1.22,1.38,.76*v],[1.82,1.07,.78*v]],.047,u),s(c,[[-1.04,1.09,v*.89],[.02,1.09,v*.96],[1.27,1.1,v*.88]],.028,f),i(c,-1,1.13,v*1.05,.17,.077,.133,m);for(let y of[.12,1.15])n(c,y,.89,(y>1?1.026:1.081)*v,.24,.036,.034,f,.016);for(let y of[-1.62,1.61]){o(h,y,v,.63,.34,.68);let H=t(c,y,.486,v*1.02);l.push(H);let _=(S,M,b,E)=>{a(H,0,0,v*b,S,M,E).rotation.x=Math.PI/2};_(.482,.338,0,1382705),_(.372,.348,0,p),_(.332,.35,0,u);for(let S=0;S<10;S++){let M=t(H,0,0,v*.181);M.rotation.z=S*Math.PI/5,n(M,.177,0,0,.32,.074,.019,p).rotation.z=.22*v}_(.113,.39,0,f),_(.065,.4,0,x)}s(c,[[-2.56,.74,.4*v],[-2.47,.79,.69*v],[-2.21,.856,.9*v]],.081,u),s(c,[[-2.601,.781,.41*v],[-2.5,.837,.71*v],[-2.19,.917,.91*v]],.046,x),s(c,[[2.58,.77,.31*v],[2.48,.79,.69*v],[2.25,.84,.89*v]],.07,16075378)}s(c,[[-2.52,.45,-.67],[-2.607,.41,0],[-2.52,.45,.67]],.058,u),s(c,[[-1.02,1.6,-.72],[-1.17,1.61,0],[-1.02,1.6,.72]],.034,f),s(c,Array.from({length:17},(v,y)=>[-.766+.07*Math.cos(y*Math.PI/8),1.42+.19*Math.cos(y*Math.PI/8),.485+.207*Math.sin(y*Math.PI/8)]),.04,u);for(let v of[-1,1])for(let y=0;y<4;y++)d.push(n(h,0,.014,v*1.63,.81,.018,.078,12172530,.009));return{seat:g,world:h,update(v){c.position.y=.016*Math.sin(v*8),c.rotation.z=.006*Math.sin(v*5);for(let y of l)y.rotation.z=6*v;d.forEach((y,H)=>{y.position.x=(H*1.72+v*2.89)%6.88-3.44,y.scale.x=Math.max(.001,Math.min(1,(3.43-Math.abs(y.position.x))*2.3))})}}}Ls();Bt();ks();var Tt=Math.PI,qe=Math.sin,on=Math.cos,rc=Math.abs,qt=16775675,vo=16772538;var sc=2105425,pd={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function xm(r,e){let t=pd[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((l,d)=>s.addColorStop(d/3,l)),i.fillStyle=s,i.fillRect(0,0,512,512);let o=8578,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;function h(l,d,u,f){let p=i.createRadialGradient(l,d,0,l,d,u);p.addColorStop(0,f),p.addColorStop(1,"transparent"),i.fillStyle=p,i.fillRect(l-u,d-u,2*u,2*u)}i.globalCompositeOperation="lighter";for(let l=0;l<(e==="late"?90:e==="night"?165:63);l++){let d=a()*512;h(d,396-.51*d+100*(a()+a()-1),a()*73+12,"#fa62bc20")}for(let l=0;l<560;l++){let d=512*a(),u=512*a(),f=a()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+a()*.68)+")",i.beginPath(),i.arc(d,u,f,0,Tt*2),i.fill(),l%29===0&&(h(d,u,17,"#e5a2ffad"),i.fillRect(d-6,u-1,12,2),i.fillRect(d-1,u-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let c=i.createLinearGradient(0,-48,0,46);c.addColorStop(0,"#fff7dc"),c.addColorStop(.55,"#ffb4e3"),c.addColorStop(1,"#9870ed"),h(0,0,96,"#ffbfed99"),i.fillStyle=c,i.beginPath(),i.arc(0,0,44,0,2*Tt),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,Tt+1),i.stroke(),new Uint8Array(r.memory.buffer,r.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function md(r){let{instance:e}=await WebAssembly.instantiate(await(await fetch("room.wasm?m=12")).arrayBuffer()),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),s=new Oe,o=new nt,a,h="",c=go(),l=0,d=0,u=new Float32Array(n,t.contact(),24e4),f=new Map,p=new Float32Array(n,t.geometry(),24e4*6),m=new Uint32Array(n,t.tris(),6e5);function x($,ee){if(f.has($))return f.get($);let Q=ee(),ce=Q.attributes.position,le=Q.attributes.normal,O={v:l,n:ce.count,t:d,count:Q.index?.count||ce.count};if(l+O.n>24e4||d+O.count>6e5)throw Error("Room geometry capacity exceeded");for(let W=0;W<ce.count;W++,l++)p.set(ce.array.subarray(W*3,W*3+3),l*6),p.set(le.array.subarray(W*3,W*3+3),l*6+3),Q.ao&&(u[l]=Q.ao[W]);if(Q.index)m.set(Q.index.array,d);else for(let W=0;W<O.count;W++)m[d+W]=W;return d+=O.count,f.set($,O),O}function g($,ee=0,Q=0,ce=0){let le=new st;return $.add(le),le.position.set(ee,Q,ce),le}function T($,ee,Q,ce,le,O,W=.16,ne=0){let oe=new Ct;return $.add(oe),oe.position.set(ce,le,O),oe.form={...ee,col:Q,gloss:W,mode:ne},oe}function v($,ee,Q,ce,le,O,W,ne,oe=0,pe=.24){let ke=oe?x([le,O,W,oe].join(","),()=>new $n(le,O,W,1,oe)):x("box",()=>new Rn),J=T($,ke,ne,ee,Q,ce,pe);return oe||J.scale.set(le,O,W),J}function y($,ee,Q,ce,le,O,W,ne,oe=.22){let pe=T($,x("egg",()=>new Ft(1,20,14)),ne,ee,Q,ce,oe);return pe.scale.set(le,O,W),pe}function H($,ee,Q,ce,le=.25){let O=x(JSON.stringify(ee)+"r"+Q,()=>new en(new pn(ee.map(W=>new V(...W))),Math.max(8,ee.length*2),Q,7,!1));return T($,O,ce,0,0,0,le)}function _($,ee,Q,ce,le,O,W,ne=le){let oe=T($,x("c"+ne/le,()=>new In(1,ne/le,1,24)),W,ee,Q,ce);return oe.scale.set(le,O,le),oe}let S=($,ee,Q)=>{let ce=Math.min(1,Math.max(0,($-ee)/(Q-ee)));return ce*ce*(3-2*ce)},M=($,ee,Q,ce,le)=>S($,ee,Q)-S($,ce,le),b=($,ee,Q)=>$+Math.atan2(qe(ee-$),on(ee-$))*Q,E=($,ee,Q,ce,le,O=.4,W=.018)=>{let ne=T($,x("shadow",()=>new di(2,2).rotateX(-Tt/2)),10037113,ee,W,Q,O,3);return ne.scale.set(ce,1,le),ne},w=new st;function C($){let ee=new st,Q=new st,ce=g(ee,-2.87,0,0),le=g(ee,0,0,-2.87),O=g(ee,-2.87,0,0),W=g(ee,0,0,-2.87);O.rotation.y=Tt/2,ce.rotation.y=Tt/2;let ne=g(ee),oe=$?12:8,pe=(oe-8)*.375;v(ne,0,-.16,0,6.07+2*pe,.3,6.07+2*pe,16351941,.075,.8);for(let X=0;X<oe;X++)for(let ue=0;ue<oe;ue++)v(ne,(X-(oe-1)/2)*.75,-.036,(ue-(oe-1)/2)*.75,.748,.073,.748,(X+ue)%2?16750278:16756441,.022,.36);for(let X of[-1,1]){for(let ue of[-.258,-.042])v(ne,0,ue,(3.028+pe)*X,5.97+2*pe,.019,.014,16771326),v(ne,(3.028+pe)*X,ue,0,.014,.019,5.97+2*pe,16771326);for(let ue=1;ue<oe;ue++)v(ne,(ue-oe/2)*.75,-.15,(3.032+pe)*X,.012,.22,.012,16767487),v(ne,(3.032+pe)*X,-.15,(ue-oe/2)*.75,.012,.22,.012,16767487)}function ke(X,ue,be,Ie,Ze,Fe){let se=g(X,ue,be,Ie);v(se,0,0,0,Ze,Ze,Ze,Fe,.04,.77);for(let k of[-1,1])for(let ie of[-1,1])v(se,0,k*Ze/2,ie*Ze/2,Ze,.018,.018,16772863),v(se,k*Ze/2,0,ie*Ze/2,.018,Ze,.018,16772863),v(se,k*Ze/2,ie*Ze/2,0,.018,.018,Ze,16772863);return se}let J=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([X,ue,be],Ie)=>ke(Q,X,-.75,ue,be,Ie%2?15112935:11841532));v(ne,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function ae(X,ue,be,Ie,Ze,Fe,se=!1){let k=g(X,ue,0,0),ie=Array.from({length:33},(Ne,Ve)=>[be*.5*on(Ve*Tt/32),Ie+Ze*qe(Ve*Tt/32),0]),de=x("arch"+be,()=>{let Ne=new at,Ve=[],F=[];for(let te=0;te<ie.length;te++){let[fe,Te]=ie[te];if(Ve.push(fe/be,-.5,0,fe/be,Te/(Ie+Ze)-.5,0),te){let he=2*te;F.push(he-2,he-1,he,he,he-1,he+1)}}return Ne.setIndex(F),Ne.setAttribute("position",new Je(Ve,3)),Ne.computeVertexNormals(),Ne});T(k,de,Fe,0,(Ie+Ze)/2,0,.08,se?2:1).scale.set(be,Ie+Ze,1);let De=[[be/2,.01,0],[be/2,Ie*.88,0],...ie,[-be/2,Ie*.88,0],[-be/2,.01,0]];if(H(k,De,.105,se?9864174:15434689,.68),H(k,De,.043,se?15782655:16766185,.55).position.z=.088,H(k,De,.023,qt,.15).position.z=.124,!se){for(let Ne of[-1,0,1]){let Ve=Ie+Ze*Math.sqrt(1-Ne*Ne*.31);v(k,Ne*be*.277,Ve/2,.03,.061,Ve,.075,14385595,.016),v(k,Ne*be*.277,Ve/2,.075,.022,Ve,.015,16774907)}v(k,0,Ie*.94,.05,be,.062,.075,14189765,.012),v(k,0,Ie*.94,.09,be,.02,.02,qt)}v(k,0,.12,.1,be+.14,.19,.25,16754644,.038)}ae(ce,.36,4.63,2.31,1.09,16767981),ae(le,.12,3.65,2.05,1.47,5652906,!0);for(let[X,ue,be]of[[ce,-2.39,1],[le,2.48,.95],[le,-2.44,.84]])v(X,ue,.49,0,be,.97,.11,16760031,.035,.59),v(X,ue,.97,0,be,.055,.15,16772351,.018,.75);let B=g(ce,1.19,.02,.37);v(B,0,1.01,0,2.09,2,.51,13588376,.05);for(let X of[1.37,2.03,.71])v(B,0,X,.02,2.18,.072,.62,16755924,.022);for(let X=0;X<11;X++)for(let ue of[0,1]){let be=.35+.19*rc(qe(X*4+ue));v(B,-.89+X*.174,.75+ue*.66+be*.5,.29,.146,be,.22,[14385339,16225731,11113179,16761565,16764060][(X+ue*3)%5],.013),v(B,-.89+X*.174,.84+ue*.66,.405,.116,.025,.016,16772341)}let j=g(O,.58,0,1.09);E(j,0,0,1.75,.91,.55),v(j,0,.43,-.51,2.63,.94,.37,16082590,.16),v(j,0,.29,0,2.64,.36,1.04,15160727,.13);for(let X of[-1,1]){v(j,X*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,v(j,X*.52,.53,.05,1.03,.25,.92,16751300,.11),v(j,X*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let ue of[-1,1])_(j,X*1.03,.095,ue*.37,.071,.19,13587357)}v(j,.68,.88,-.09,.57,.52,.24,vo,.116).rotation.z=.25;let ve=g(ce,-1.76,0,.49);E(ve,0,0,.64,.57),_(ve,0,.35,0,.36,.66,12100078,.26),_(ve,0,.65,0,.38,.074,16569850),_(ve,0,.69,0,.31,.024,7627949);for(let X=0;X<9;X++)_(ve,0,.76+X*.17,0,.09,.17,X%2?7625640:8877254,.128);for(let X=0;X<12;X++){let ue=g(ve,0,2.12,0);ue.rotation.y=X*2.4;let be=[],Ie=[];for(let Ze=0;Ze<=9;Ze++){let Fe=Ze/9,se=.158*qe(Fe*Tt)**.74,k=.62*qe(2.9*Fe)+Fe*(X%2?.47:-.28),ie=Fe*(X%2?.66:1.02);if(be.push(ie,k,-se,ie,k+.55*se,0,ie,k,se),Ze)for(let de=0;de<2;de++){let we=Ze*3+de;Ie.push(we-3,we-2,we,we,we-2,we+1)}}T(ue,x("leaf"+X%2,()=>{let Ze=new at;return Ze.setAttribute("position",new Je(be,3)),Ze.setIndex(Ie),Ze.computeVertexNormals(),Ze}),[11573990,9476325,9073100][X%3],0,0,0,.47)}let Me=g(W,.74,0,.68);E(Me,0,0,1.43,.68,.42);for(let X of[-.86,.86])for(let ue of[-.31,.31])v(Me,X,.47,ue,.11,.93,.11,14844866,.03);v(Me,0,.96,0,2.13,.15,1.04,16755418,.065);let Ae=g(Me,.23,1.08,-.12);Ae.rotation.y=-.22,v(Ae,0,.02,0,.64,.14,.52,14128601,.05),v(Ae,0,.54,0,1.08,.93,.65,16767983,.12,.6),v(Ae,0,.56,.33,.91,.72,.07,6769042,.034),v(Ae,0,.56,.37,.8,.6,.04,5723834,.02),v(Ae,0,.56,.396,.4,.26,.014,16770796);for(let X of[-1,1])v(Ae,X*.094,.626,.408,.235,.026,.018,16739751).rotation.z=X*.58;v(Me,.2,1.073,.34,.94,.081,.3,qt,.03);for(let X=0;X<9;X++)for(let ue=0;ue<3;ue++)v(Me,-.183+X*.095,1.12,.248+ue*.091,.08,.024,.071,16230870);v(Me,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let X of[-1,1])v(Me,X*.44,.68,-.417,.83,.31,.06,16758486,.025),y(Me,X*.44,.68,-.459,.059,.059,.039,vo,.74);for(let X=-2;X<=2;X++)v(Ae,X*.096,.6,-.329,.036,.28,.02,11306680,.009);let Ee=g(ee,-2.39,.01,-2.33);E(Ee,0,0,.75,.74);for(let X=0;X<3;X++){let ue=g(Ee,0,X*.129+.076,0);ue.rotation.y=.17*X,v(ue,0,0,0,.67,.113,.74,[11766998,16745388,8360427][X],.023),v(ue,-.02,0,0,.66,.066,.746,qt)}let Pe=g(ee,2.44,.016,2.44);Pe.rotation.y=-2.36,E(Pe,0,0,.52,.43),_(Pe,0,.048,0,.22,.09,15492522),_(Pe,0,.275,0,.056,.48,12160987),v(Pe,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let X of[-1,1]){v(Pe,0,.66,X*.196,.306,.193,.021,qt,.01);for(let ue of[-1,1])v(Pe,ue*.077,.705,X*.21,.189,.02,.014,16738721).rotation.z=ue*.54}v(Pe,0,.892,0,.415,.018,.07,8597870,.009);let _e=g(Q,2.661,.673,2.254);_e.rotation.y=-2.36;let me=g(_e);_(me,0,.227,0,.022,.45,9981842),v(me,.099,.422,0,.24,.152,.025,16736409,.012),y(me,0,0,0,.065,.065,.06,vo);let He=Array.from({length:9},(X,ue)=>{let be=g(Q);for(let Ie=0;Ie<2;Ie++)y(be,0,0,0,.027,.117,.026,ue%3?16774845:qt).rotation.z=Ie*Tt/2;return be}),Se=g(ce,1.72,0,.88);_(Se,0,2.8,0,.022,1.02,11299753),_(Se,0,2.45,0,.11,.12,16755320);let ye=g(Q,-1.99,2.18,-1.72);y(ye,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let xe=g(Q,.97,2.4,-2.13);v(xe,0,0,0,.46,.29,.04,16774652,.018);for(let X of[-1,1])v(xe,X*.11,.06,.027,.26,.03,.02,16206492).rotation.z=X*.59;let ge=Array.from({length:3},()=>{let X=g(Q);for(let ue of[-1,1])v(X,0,.092*ue,0,.18,.044,.045,16773286,.018);return v(X,0,0,0,.25,.044,.045,16773286,.018).rotation.z=.84,X});return $&&(sd({decor:ee,left:ce,right:le,lowLeft:O,lowRight:W,tile:ne,jewels:J,couch:j,desk:Me,shelf:B,post:Pe,flag:_e,basket:Ee,globe:Se,lamp:ye,plant:ve,arch:ae,obj:T,group:g,box:v,cyl:_,ball:y,shadow:E,tube:H,shape:x})({layout:rd()}),xe.position.x=Me.position.x+.23,xe.position.z=W.position.z+Me.position.z),{decor:ee,effects:Q,left:ce,right:le,pc:Ae,couch:j,tile:ne,shelf:B,desk:Me,plant:ve,jewels:J,lamp:ye,ping:xe,dreams:ge,rod:me,stars:He,post:Pe}}let A=C(!1),R=A.couch,N;function L($,ee,Q,ce,le,O){let W=g(w,ee,0,Q);W.scale.setScalar(ce);let ne=E(W,0,0,1.28,.91,.52,.035);E(W,0,0,.64,.41,.56,.042);let oe=g(W),pe=g(oe,0,1.23,.02),ke=[],J=[],ae=[],B=[],j=$===1,ve=$===2,Me=$===3;y(pe,0,0,0,.79,.6,.572,le,.26);let Ae=g(oe,0,.39,-.19);Me?(y(Ae,.63,.19,0,.27,.56,.26,le).rotation.z=-.79,y(Ae,.94,.51,0,.213,.267,.204,qt).rotation.z=-.79):y(Ae,.04,.1,-.26,.245,.245,.245,qt),y(oe,0,.49,0,.43,.49,.35,le),y(oe,0,.48,.21,.308,.34,.18,qt);let Ee=g(pe,0,-.178,.552);y(pe,0,-.141,.507,Me?.31:.237,.178,.092,qt),y(Ee,0,.102,.048,.068,.043,.031,sc),Ee.position.z+=.052,H(Ee,[[-.14,.034,0],[-.109,-.003,0],[-.05,-.006,0],[0,.032,0],[.049,-.006,0],[.107,-.004,0],[.14,.034,0]],.024,sc,.04);let Pe=y(Ee,0,-.008,-.01,.075,.068,.022,11609952,.02);for(let ye of[-1,1]){let xe=g(pe,(ve?.561:j?.304:.37)*ye,.345,0);if(B.push(xe),ve)y(xe,0,.065,0,.263,.251,.168,le),y(xe,0,.074,.083,.174,.157,.104,O);else if(j)y(xe,0,.414,0,.215,.592,.153,le),y(xe,0,.448,.07,.127,.438,.104,O);else{let ue=x("pointed",()=>{let Ze=new Ft(1,16,14),Fe=Ze.attributes.position;for(let se=0;se<Fe.count;se++){let k=1-.51*Fe.getY(se);Fe.setX(se,Fe.getX(se)*k),Fe.setZ(se,Fe.getZ(se)*k)}return Ze.computeVertexNormals(),Ze});T(xe,ue,le,0,.229,0,.16).scale.set(.274,Me?.462:.602,.219),T(xe,ue,O,0,.208,.12,.1).scale.set(.163,Me?.316:.39,.125)}let ge=g(pe,.298*ye,.044,.51);ge.rotation.y=ye*.282,ae.push(ge),y(ge,0,0,.036,.086,.126,.064,sc,.13),y(ge,-.032,.053,.095,.024,.026,.014,qt,.03).form.mode=1,y(pe,.48*ye,-.115,.443,.104,.056,.027,16753583,.06).rotation.y=ye*.57,ke.push(y(W,.235*ye,.106,.093,.175,.114,.206,le));let X=g(oe,ye*.34,.59,.175);J.push(X),y(X,0,-.101,.085,.124,.188,.153,le).rotation.x=-.28,Me&&y(X,0,-.19,.141,.111,.099,.125,qt)}if(j){for(let ye of[-1,1])y(pe,.407+ye*.106,.499,.211,.134,.105,.061,6414299).rotation.z=ye*.43;y(pe,.407,.499,.277,.075,.072,.046,vo)}ve&&(_(oe,0,.698,0,.433,.146,8940772),v(oe,.176,.553,.358,.14,.32,.068,12032255,.026).rotation.z=.36);let _e=new V,me=ve?Array.from({length:3},(ye,xe)=>{let ge=g(w);return y(ge,0,0,0,.079,.079,.075,12312575,.74),y(ge,-.029,.042,.053,.019,.019,.019,qt),ge}):[],He=-1,Se=0;return{root:W,point:_e,doze:me,tick(ye,xe,ge){let X=ye*(1.95+$*.21)+$*1.7,ue=qe(ye*.94+$*2.11),be=qe(X*1.24),Ie=Math.max(0,on(X*.91))**8*(xe?.135:.057);Se+=(Number(xe)-Se)*(1-Math.exp(-8*Math.max(0,Math.min(.25,ye-He)))),He=ye;let Ze=ye%42,Fe=ve?M(Ze,6,7.8,17,19)*(1-Se):0,se=Me?M(Ze,3,5,14,16):0,k=Me?M(Ze,5,5.6,13.4,14):0,ie=j?M(Ze,22,24,31,33):0,de=j?M(Ze,2,4.5,10.5,13)+M(Ze,25,27,30,32):0,we=j?qe(Tt*de):Me?qe(Tt*se):0,De=we*Math.abs(qe(7*ye))*(j?.31:.12),Ne=ve?R.scale.y*.65:0;W.position.set(ee+.048*ue+(j?.38*de:Me?-.64*se:0),Ne,Q+.042*on(ye*1.05+$*2.11)-(j?.52*de:Me?.39*se:0));let Ve=-ge+.47*qe(ge+.69813)*(1-Se)+qe(X*.65)*.17+(j?.29:Me?-.21:0),F=Me?M(Ze,2.3,3.3,13.9,14.9):0,te=Me?F:j?ie:.64*Fe;W.rotation.y=b(Ve,Me?3.4:j?2.86:1.1,te*(1-Se));let fe=Fe*.18;oe.position.y=.02+.025*be+Ie+De-fe,pe.rotation.x=-.365+.054*qe(X*1.38)+.062*Se*qe(X*3)+Fe*.53+.18*k-.32*ie,pe.rotation.y=.13*on(X*.96)+qe(ye*2.2)*.13*k,pe.rotation.z=.065*be+.29*Fe;let Te=rc(qe(ye*.864+$*1.472+.51));for(let he=0;he<2;he++){let Ce=he*2-1;ae[he].scale.y=Math.max(.069,Math.min(1,Te*13+.055)*(1-Fe)),B[he].rotation.z=Ce*(j?-.21:Me?-.31:-.082)+.075*qe(X*1.72+Ce)+Ce*(De*.87+Fe*.12),J[he].rotation.z=Ce*(.25+.16*be+Se*(1+.65*qe(3*X))+De),J[he].rotation.x=-k*(1.89+.48*qe(ye*10+he*Tt)),J[he].position.y=.59+.51*k,ke[he].position.y=.112+Ie+De+.05*Math.max(0,Ce*qe(X*1.78))+.09*we*Math.max(0,Ce*qe(ye*9)),ke[he].position.z=.093+fe+.144*we*Ce*on(ye*9)}for(let he=0;he<me.length;he++){let Ce=me[he],ze=(ye*.57+he/3)%1;Ce.visible=Fe>.05&&W.visible,Ce.position.copy(W.position),Ce.position.y+=1.19+.81*ze,Ce.position.x+=.44+.14*qe(4*ze),Ce.position.z+=.39,Ce.scale.setScalar((.58+ze)*Fe*qe(Tt*ze))}Ae.rotation.z=.19*be,Ae.rotation.y=.35*qe(X*.98),Pe.scale.y=.006+Se*(.042+.032*qe(ye*18)),ne.scale.x=1.02-Ie-De*.64},anchor(){return _e.set(0,.62,0).applyMatrix4(pe.matrixWorld).applyMatrix4(U),{front:P.elements[2]*W.position.x+P.elements[10]*W.position.z>.35,x:.5+_e.x/q,y:.5-_e.y/q*852/736,r:W.scale.x/q,h:W.scale.x*(j?1.33:1.08)/q}}}}let U=new nt,P=new nt,I=r.getContext("2d",{alpha:!1}),Z=Yi({actors:w,group:g,obj:T,shape:x,shadow:E,view:U,rot:P,box:v}),z,G=[Z,L(1,-1.34,2.25,.743,16774117,16754877),L(2,-1.54,-.21,.785,7459327,12363004),L(3,2.13,-.94,.81,16751173,16769968)],q=9.25,K="",D,Y=[];function re($){$.updateMatrixWorld(!0),$.traverseVisible(ee=>{if(!ee.form)return;let{v:Q,n:ce,t:le,count:O,col:W,gloss:ne,mode:oe}=ee.form;o.multiplyMatrices(U,ee.matrixWorld),i.set(o.elements),i.set(s.getNormalMatrix(o).elements,16),t.object(Q,ce,le,O,W,ne,oe)})}return($,ee,Q,ce,le=!1,O=99,W={})=>{let ne=ee-.69813,oe=.441,pe=Math.max(1,Math.min(1160,Math.round(ce))),ke=Math.round(pe*736/852);if((r.width!==pe||!D)&&(r.width=pe,r.height=ke,D=new ImageData(new Uint8ClampedArray(n,t.image(),pe*ke*4),pe,ke)),W.ride)return z??=fd({shape:x,obj:T,group:g,box:v,ball:y,tube:H,shadow:E,cyl:_}),Z.scene.parent!==z.seat&&z.seat.add(Z.scene),q=7.35,U.makeRotationX(.245).multiply(P.makeRotationY(ee+.55)),U.elements[13]=-1.31,t.begin(pe,ke,q,0),K="",Z.tick($,!1,0,!0,ee,O,{...W,prop:"none"}),z.update($),re(z.world),I.putImageData(D,0,0),[];Z.scene.parent!==w&&w.add(Z.scene);let J=W.visitor||0;if(Z.scene.visible=!J,G.slice(1).forEach((F,te)=>{F.root.visible=!J||J===te+1}),le)return q=1830*Z.unit,U.makeRotationX(.126).multiply(P.makeRotationY(ee-.204)),U.elements[13]=-690*Z.unit,U.elements[12]=-185*on(ee-.204)*Z.unit,t.begin(pe,ke,q,0),K="",Z.tick($,!1,0,!0,ee,O,W),re(Z.scene),I.putImageData(D,0,0),[];let ae=!J&&W.compare,B=!!ae?.expanded,j=!!ae?.aligned,{decor:ve,effects:Me,left:Ae,right:Ee,pc:Pe,couch:_e,tile:me,shelf:He,desk:Se,plant:ye,jewels:xe,lamp:ge,ping:X,dreams:ue,rod:be,stars:Ie,post:Ze}=B?N??=C(!0):A;q=B&&!ae.equal?13.875:9.25,U.makeRotationX(oe).multiply(P.makeRotationY(ne)),U.elements[13]=-.89,Ae.visible=qe(ne)<-.06,Ee.visible=on(ne)>.06,Pe.visible=on(ne)>-.16,_e.scale.y=.72+.28*Math.min(1,Math.max(0,1-qe(ne)*2));let Fe=W.life||c.sample(W.roomClock??$,$,ne,O,Q===0,mo(Date.now())),se=hd(Fe,B,j,ne),k=se.phase,ie=W.finish,de=k+"/"+(ie||"home")+"/"+Number(B);if(de!==h){!B&&W.createInteriors&&!a&&(a=W.createInteriors({tile:me,left:Ae,right:Ee,shelf:He,couch:_e,desk:Se,plant:ye,group:g,ball:y,tube:H,box:v})),B||a?.(ie),h=de,xm(t,k);let[,,,,F,te,fe]=pd[k],Te=(he,Ce)=>{if(!he.form||he.form.mode===2||he.form.mode===3)return;let ze=he.form,Ge=ze.base??=ze.col,We=Qe=>1-Ce*(1-Qe);ze.col=Math.round((Ge>>16)*We(F))*65536+Math.round((Ge>>8&255)*We(te))*256+Math.round((Ge&255)*We(fe))};ve.traverse(he=>Te(he,1));for(let he of G.slice(1))he.root.traverse(Ce=>Te(Ce,.56))}let we=pe+"/"+ee+"/"+de+"/"+q;t.begin(pe,ke,q,we===K?1:0),we!==K&&(re(ve),t.save(),K=we);for(let F=0;F<xe.length;F++)xe[F].position.y=-.765+.106*qe($*1.36+F);let De=se.postTime,Ne=k==="night"||k==="late";ge.scale.setScalar((Ne?1.11:1)+.037*qe($*2.8)),ge.visible=Ae.visible;let Ve=se.action==="receive"||se.action==="check";X.visible=Pe.visible&&Ve,X.position.y=2.39+.08*qe($*6.2),X.scale.setScalar(.75+.19*qe($*5));for(let[F,te]of ue.entries()){if(te.visible=!J&&se.nap>.15,!te.visible)continue;let fe=(F/3+$*.49)%1;te.position.set(se.x+.89*on(ne)+.14*qe(fe*5),1.48+1.31*fe,se.z+.86*qe(ne)),te.scale.setScalar(Math.sin(Math.PI*fe)*se.nap*(.68+fe*.52)),te.rotation.y=-ne,te.rotation.z=.23*qe(fe*5)}be.rotation.z=-1.54*(1-M(De,0,.54,17.6,18.2));for(let F=0;F<Ie.length;F++){let te=F*2.4,fe=Math.min(1,Math.max(0,(De-F*.045)/1.32)),Te=Ie[F];Te.visible=fe>0&&fe<1,Te.position.set(Ze.position.x+.68*qe(te)*fe,.82+1.34*fe-fe*fe*.45,Ze.position.z+.68*on(te)*fe),Te.rotation.y=-ne,Te.rotation.z=te+fe,Te.scale.setScalar(qe(Tt*fe)**.78)}for(let F=1;F<4;F++)G[F].root.scale.setScalar(B||j?cd:ad[F]);if(G.forEach((F,te)=>F.tick($,Q===te,ne,!1,ee,O,{...W,life:se})),!J&&se.friend>.05){let F=G[1].root;F.rotation.y=b(F.rotation.y,1.48,se.friend),F.position.y+=se.friend*.18*rc(qe($*4))}if(J){let F=G[J].root;F.position.set(.65+.1*qe($),0,.95+.1*on($)),F.rotation.y=-ne+.18*qe($*1.4)}if((B||j)&&dd(G,B,j,ne),re(Me),re(w),I.putImageData(D,0,0),Y=G.map(F=>F.anchor(q)),se.measure){let F=0;for(let te=0;te<10;te++)for(let fe=0;fe<10;fe++){let Te=4*(Math.floor(ke*(.18+.07*te))*pe+Math.floor(pe*(.18+.07*fe)));F+=D.data[Te]*.21+D.data[Te+1]*.72+D.data[Te+2]*.07}Y.light=F/25500}if(se.peek!=null){let F=Z.joints.pawR.getWorldPosition(new V).applyMatrix4(U);Y.contact={x:.5+F.x/q,y:.5-F.y/q*852/736}}Y.targets=[];for(let[F,te,fe,Te,he]of B?ud(Pe.visible,Ae.visible,Ee.visible):[["receive",2.44,.68,2.44,!0],["check",.97,1.66,-2.05,Pe.visible],["stars",.14,2.59,-2.87,Ee.visible],["read",-1.77,.62,-.58,!0]]){if(!he)continue;let Ce=new V(te,fe,Te).applyMatrix4(U);Y.targets.push({name:F,x:.5+Ce.x/q,y:.5-Ce.y/q*852/736})}return Y}}var gd=(r,e)=>r?.querySelector(e)?.textContent.trim()||"";function vd(r,e){return[...r.querySelectorAll("dt")].find(n=>n.textContent.trim()===e)?.nextElementSibling?.textContent.trim()||""}function Mm(r){return[...r.matchAll(/(\d{4})年(\d+)月(\d+)日/g)].map(([,t,n,i])=>Number(t)*1e4+Number(n)*100+Number(i))}var xd=()=>Number(new Intl.DateTimeFormat("ja-JP",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date).replace(/\D/g,"")),Md=r=>r.replace(/^\d{4}年/,"").replace(/（[^）]*）/g,"").trim(),Si=(r,e=24)=>[...r].length>e?[...r].slice(0,e-1).join("")+"…":r;function yd(r,e,t){let n=[...r.querySelectorAll("section:not(#post)")],i=[],s="",o,a=e.cloneNode(!0);function h(){o=xd();let l=[];function d(m,x){let g=gd(m,"h2"),T=vd(m,x===2?"期限":"いつ"),v=vd(m,"どこ"),y=Mm(T),H=y.at(-1);if(!g||H<o||m.querySelector('[data-state="visited"]'))return;let _=!!m.querySelector('[data-act="join"][aria-pressed="true"]'),S=/相談中|未定|候補|仮決定/.test(gd(m,".flag"))||T.includes("（仮）"),M=m.querySelector('[data-state="like"]'),b=y.length>1&&y[0]<=o?H:y[0],E=Md(T.split("〜").at(-1))+(T.includes("（仮）")?"（仮）":""),w=[];if(x===0){let[C,A]=E.split(/\s+/),R=v&&g.includes(v)?v:g;w=[C?C+"は"+R+"にゃ！":g+"にゃ！",A?A+"の予定だよ！":g+"、楽しみだね！",(v||R)+"、楽しみだね♪",C?C+"の予定を見てね！":g+"を見てね！"]}else x===2?w=[g+"、確認してね！",E?Si(g,12)+"の期限は"+E+"だよ！":g+"、忘れずにね！"]:(w=[Si(g,18)+(M?"、気になるね！":"、どうかな？")],E&&w.push(Si(g,12)+"は"+E+(y.length>1?"までだよ！":"だよ！")),v&&w.push(Si(g,13)+"は"+Si(v.split("（")[0],12)+"だよ"));l.push({card:m,type:x,joined:_,pending:S,lines:w.map(C=>Si(C,28)),due:b??1/0,when:T,place:v,name:g,active:!!M})}n.forEach((m,x)=>m.querySelectorAll(":scope > article:not(.logs)").forEach(g=>d(g,x))),l.sort((m,x)=>m.due-x.due||m.type-x.type||Number(x.active)-Number(m.active));let u=l[0],f=l.find(m=>!m.type),p=JSON.stringify(l.map(m=>[m.name,m.when,m.place,m.type,m.active,m.joined,m.pending]));if(p!==s){if(s=p,t(l),i=u?[...u.lines,...l.slice(1).flatMap(m=>m.lines.slice(0,2))]:["お手紙、来るかな？","次はどこに行こう？"],f&&f.when==="2026年12月31日（木） お昼"&&f.place==="びっくりドンキー"&&f.name==="家族でびっくりドンキー")e.querySelector(".label").innerHTML=a.querySelector(".label").innerHTML,e.lastElementChild.innerHTML=a.lastElementChild.innerHTML;else{let m=f||u,x=e.querySelector(".label");x.lastChild.textContent=f?"次の集まり":m?.type===2?"タスク":"気になるイベント",e.lastElementChild.textContent=m?Si([Md(m.when),m.name].filter(Boolean).join("　"),42):""}e.hidden=!u,e.onclick=()=>{let m=f||u;m&&(r.querySelectorAll("nav button")[m.type===1?2:0].click(),m.card.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}))}}}h();let c=new MutationObserver(h);for(let l of n)c.observe(l,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["data-state","aria-pressed"]});return document.addEventListener("visibilitychange",()=>{document.hidden||h()}),setInterval(()=>{o!==xd()&&h()},6e4),l=>i[l%i.length]}var ym={home:"M3 10 11 3q1-1 2 0l8 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-8h6v8",chat:"M16 10V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11l4-3h8q2 0 2-2ZM8 16q0 3 3 3h7l4 3V11q0-2-2-2",people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 4a4 4 0 0 1 0 7M22 21v-2q0-3-3-4",user:"M20 21a8 8 0 0 0-16 0M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z",date:"M5 4h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM8 2v4m8-4v4M3 10h18M8 14h.01m4 0h.01m4 0h.01M8 18h.01m4 0h.01m4 0h.01",pin:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",train:"M4 9C4 0 20 0 20 9v5q0 5-5 5H9q-5 0-5-5ZM8 4v4q4 5 8 0V4M8 14l1 1m7-1-1 1m-7 4-2 3m10-3 2 3",wallet:"M20 8V5q0-2-2-2H5a2 2 0 0 0 0 4h15q1 0 1 2v10q0 2-2 2H5q-2 0-2-2V5m18 8h-4a2 2 0 0 0 0 4h4",ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM13 5v2m0 4v2m0 4v2",hand:"M2 16l3 3 4-4q1-1 3-1h3a2 2 0 0 1 0 4h-4m6-2 3-3a2 2 0 0 1 3 3l-6 6H7l-3-3M9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM19 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",edit:"M3 21l1-5L17 3a3 3 0 0 1 4 4L8 20zM15 5l4 4",trash:"M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M5 6v14q0 2 2 2h10q2 0 2-2V6m-9 5v6m4-6v6",heart:"M12 21 3 12C-3 5 7-1 12 6c5-7 15-1 9 6Z",check:"M4 12l5 5L20 6",plus:"M4 12h16M12 4v16",external:"M19 13v6q0 2-2 2H5q-2 0-2-2V7q0-2 2-2h6M15 2h7v7m0-7L11 13",mail:"M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 7l10 6 10-6",bell:"M5 9a7 7 0 0 1 14 0q0 5 3 8H2q3-3 3-8ZM10 21q2 2 4 0M4 2 1 7m19-5 3 5",eye:"M1 12c4-10 18-10 22 0-4 10-18 10-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",sparkle:"m10 2 2 8 8 2-8 2-2 8-2-8-7-2 7-2ZM19 1v6m-3-3h6M5 18v5m-2-2h4",circle:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z",back:"m15 4-8 8 8 8",more:"M4 12h.1M12 12h.1M20 12h.1",speech:"M3 21l1-4a10 9 0 1 1 4 2Z",note:"M6 21h13q2 0 2-2V5q0-2-2-2H9Q7 3 7 5v14a2 2 0 1 1-4 0V9q0-2 2-2h2m5 1h5m-5 5h3",idea:"M8 17c0-4-3-4-3-9a7 7 0 0 1 14 0c0 5-3 5-3 9v2H8ZM8 16h8m-6 6h4",square:"M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM7 12l4 4 6-8",family:"M7 20q-6-1-4-8Q4 2 10 2m-1 10Q8 2 15 2q5 0 5 8 5 8 0 8v2q-3 3-5 0-3 3-5 0v-2q-4-1-1-6Z"},bm=r=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+ym[r]+'"/></svg>',dt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=ei[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":bm(r)},Ti=(r="nebula",e="nebula")=>'<img class="pet" src="muse/'+r+(r==="moco"?".webp":".png")+'" alt="'+e+'">',Sd="自分",Td="nebula（"+Sd+"）",_n=(r,e,t,n="")=>"<dt>"+dt(r)+e+'</dt><dd class="'+n+'">'+t+"</dd>",Ed=(r,e,t)=>'<a class="'+t+'" href="'+r+'" target="_blank" rel="noopener noreferrer">'+e+"</a>",Ad=r=>Ed(r,"<span>公式ページを見る</span>"+dt("external"),"official"),Hd=r=>Ed("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(r),r,"venue"),Cd='<button data-act="edit">'+dt("edit")+'編集</button><button data-act="delete" aria-label="削除">'+dt("trash")+"</button>",ac=(r=!1)=>'<div class="actions">'+(r?'<button class="favorite" data-act="like" aria-label="いいね" aria-pressed="true">'+dt("heart")+"<span>1</span></button>":"")+Cd+"</div>",bd="家族でびっくりドンキーに行く案が出ています。お昼ご飯の候補です。時間と店舗は相談中です。";function _d(r,e,t,n){return'<div class="message '+(r?"mine":"")+'">'+(r?Ti("mail"):Ti("moco","モコ"))+"<div><b>"+e+"</b><p>"+t+"</p></div><time>"+n+"</time></div>"}function _m(r,e,t,n){return'<button class="log" data-jump="'+r+'">'+Ti("mail")+'<span><span class="loghead"><b>'+Td+"</b><strong>"+e+"…</strong><time>"+t+' 00:00</time></span><span class="logbody">'+n+'</span><span class="stamp">'+dt("mail")+"nebulaがリマインドのお手紙を持ってきたにゃ</span></span></button>"}var wm=`
<article id="dinner">
 <div class="hero dinner"><span class="flag">候補を相談中</span><img src="muse/donkey.png" alt="びっくりドンキー"></div>
 <div class="pad">
 <div class="author">家族が追加</div>
 <h2>家族でびっくりドンキー</h2>
 <p class="description">木製ディッシュに盛り、お箸で食べる独自スタイルのハンバーグが特徴のハンバーグレストラン。安全・安心で健康な食の提供を目指しています。</p>
 <dl>
 ${_n("people","だれ",'<div class="attend"><span>'+Ti()+Ti("fox","参加者")+'</span><button data-act="join" aria-pressed="true">'+dt("check")+"参加中</button></div>")}
 ${_n("date","いつ","2026年12月31日（木） お昼")}
 ${_n("pin","どこ",Hd("びっくりドンキー"),"place")}
 ${_n("train","最寄","未確認","muted")}
 ${_n("wallet","料金","1人あたり1,000〜1,600円くらい（目安）")}
 </dl>
 ${Ad("https://www.bikkuri-donkey.com/")}
 <div class="letters">
 <h3>${dt("chat")}まとめ</h3>
 <p>${bd}</p>
 <p class="hint">それぞれのMuseが、お手紙を運んで持ち主の声を届け合っています。</p>
 ${_d(!1,"モコ（家族）",bd,"12/29 10:00")}
 ${_d(!0,Td,"お昼の候補だにゃ。お店と時間はこれから決めようにゃ。","12/29 11:00")}
 </div>
 ${ac(!0)}
 </div>
</article>
<article class="logs">
 <h3>${dt("chat")}みんなのログ</h3>
 <p class="hint">それぞれのMuseがお手紙を運んで届けた、決まったことや節目のダイジェストです。詳しいやり取りは各カードの「まとめ」にあります。</p>
 ${_m("beyond","ヨ","12/28","あと13日で終了にゃ（1月11日まで）")}
</article>`,Sm=[{id:"beyond",title:"ヨシロットン展 彼方との交信／BEYOND EARTH",image:"beyond.webp",tag:"もうすぐ終わる・あと13日　気になる",status:"visited",review:!0,description:"アーティスト・ヨシロットンの東京では8年ぶりの大型個展。JAXA協力の光と音のインスタレーションやポケカコラボ展示を楽しめる。",date:"2026年10月30日（金）〜2027年1月11日（月・祝）",place:"TOKYO NODE（虎ノ門ヒルズ ステーションタワー45階・49階）",station:"未確認",price:"一般 平日2,200円／土日祝2,500円、大学生 平日1,800円／土日祝2,000円、中高生 平日1,300円／土日祝1,500円、小学生 平日600円／土日祝800円",url:"https://www.tokyonode.jp/events/yoshirotten/index.html"},{id:"uketsu",title:"雨穴の変な世界展。",image:"uketsu.webp",status:"like",description:"雨穴の「変な世界」を丸ごと味わうテーマパーク型展覧会。『変な家』などの作品世界や再現された部屋など、さまざまな展示が集結する。",date:"2026年10月23日（金）〜2027年1月17日（日）",place:"寺田倉庫 G1ビル",station:"りんかい線天王洲アイル駅B出口から徒歩4分",price:"前売券：大人2,700円（通常日）・2,900円（特定日）／中高生1,800円・2,000円／4歳〜小学生700円・900円／3歳以下無料",deadline:"前売券はご来場前日23:59まで",url:"https://uketsu.jp/museum/"},{id:"musical",title:"ミュージカル『バック・トゥ・ザ・フューチャー』",image:"musical.webp",url:"https://www.shiki.jp/applause/backtothefuture/"}];function Tm(r){return`<article id="${r.id}">
 <div class="hero art"><img src="muse/${r.image}" alt="${r.tag||"気になる"}"></div>
 <div class="pad">
 ${r.date?`<div class="author">${r.review?"<span>"+dt("eye")+"要確認</span>":""}${Sd}が追加</div>`:""}
 <h2>${r.title}</h2>
 ${r.date?`<p class="description">${r.description}</p><dl>
 ${_n("date","いつ",r.date)}
 ${_n("pin","どこ",Hd(r.place),"place")}
 ${_n("train","最寄",r.station,r.station==="未確認"?"muted":"regular")}
 ${_n("wallet","料金",r.price)}
 ${r.deadline?_n("ticket","締切",r.deadline,"deadline"):""}</dl>`:""}
 ${Ad(r.url)}
 ${r.status?`<div class="response" data-state="${r.status}"></div>`:""}
 ${ac()}
 </div></article>`}function oc(r){let e=r.dataset.state==="like",t=r.dataset.state==="visited";r.innerHTML=`<div class="interest">${e?"<b>興味がある人 1人</b>"+Ti():"まだ誰も「興味がある」と言っていません。"}</div>
 <p class="hint">あと${e?2:3}人が興味を持つと、日程調整がはじまります。</p>
 ${t?'<div class="visited">もう行った人 1人 <span>'+Ti()+dt("check")+"</span></div>":""}
 <div class="answers">
 <button data-act="interested" aria-pressed="${e}">${dt("heart")}<span>興味がある${e?"（取り消す）":""}</span></button>
 <button data-act="visited" aria-pressed="${t}">${dt("check")}<span>もう行った${t?"（取り消す）":""}</span></button>
 </div>`}var wd=["home","letters","events"];function Rd(r,e,t){let n=new URL(location.href),i=u=>'<button class="create" data-act="add">'+dt("plus")+u+"を追加</button>";r.innerHTML=`
 <nav aria-label="家族の掲示板">
 <button>${dt("home")}ホーム <small>1</small></button>
 <button>お手紙</button>
 <button>気になるイベント <small>3</small></button>
 </nav>
 <section>${wm}</section>
 <section id="post" hidden></section>
 <section hidden>${i("イベント")}${Sm.map(Tm).join("")}</section>
`;let s=[...r.querySelectorAll("nav button")],o=[...r.querySelectorAll("section")];function a(u){s.forEach((p,m)=>p.setAttribute("aria-pressed",u===m)),o.forEach((p,m)=>p.hidden=u!==m);let f=new URL(location.href);f.searchParams.set("tab",wd[u]),history.replaceState(null,"",f)}function h(){o.forEach((u,f)=>{f!==1&&(s[f].querySelector("small").textContent=u.querySelectorAll(":scope > article:not(.logs)").length)});for(let u of r.querySelectorAll("[data-jump]"))u.hidden=!document.getElementById(u.dataset.jump)}let c=u=>u?.scrollIntoView({block:"start",behavior:t?"instant":"smooth"});s.forEach((u,f)=>u.onclick=()=>a(f)),e.onclick=()=>{a(0),c(r.querySelector("#dinner")||r)},r.querySelectorAll(".response").forEach(oc),a(Math.max(0,wd.indexOf(n.searchParams.get("tab")||"letters")));let l=document.createElement("dialog");l.className="sheet",document.body.append(l);function d(u,f,p){let m=u==="delete",x=u==="add",g=!1,T=m?"削除":x?"追加":"保存",v=x?g?"タスクを追加":"イベントを追加":f.querySelector("h2").textContent;l.innerHTML='<form method="dialog"><h3></h3><div class="inputs"></div><div class="buttons"><button type="button">キャンセル</button><button type="submit">'+T+"</button></div></form>",l.querySelector("h3").textContent=v,l.querySelector("[type=button]").onclick=()=>l.close();let y=[];function H(_,S,M=!1){let b=document.createElement(M?"textarea":"input"),E=document.createElement("label");E.textContent=_,b.value=S?.textContent||"",b.required=y.length===0,b.maxLength=M?1200:200,E.append(b),l.querySelector(".inputs").append(E),y.push({input:b,el:S})}if(!m&&(H(x&&!g?"イベント名・URL・説明":g?"タスク名":"タイトル",f?.querySelector("h2")),!x)){let _=f.querySelector(".description");_&&H("概要",_,!0),f.querySelectorAll("dd:not(.owner):not(:has(.attend))").forEach(S=>H(S.previousElementSibling.textContent,S.querySelector("a")||S))}l.querySelector("form").onsubmit=_=>{if(_.preventDefault(),m)f.remove();else if(x){let S=document.createElement("article");S.className=g?"task":"",S.innerHTML='<div class="pad"><h2></h2>'+(g?'<div class="finish"><button data-act="complete">'+dt("check")+"完了にする</button>"+Cd+"</div>":'<div class="response"></div>'+ac())+"</div>",S.querySelector("h2").textContent=y[0].input.value.trim(),p.querySelector(".create").after(S),g||oc(S.querySelector(".response"))}else for(let{input:S,el:M}of y)M.textContent=S.value.trim(),M.matches(".venue")&&(M.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(M.textContent));l.close(),h()},l.showModal()}r.onclick=u=>{let f=u.target.closest("button");if(!f||f.closest("#post"))return;if(f.dataset.jump){let T=document.getElementById(f.dataset.jump);if(!T)return;a(o.indexOf(T.closest("section"))),T.closest("details")&&(T.closest("details").open=!0),c(T);return}let p=f.dataset.act;if(!p)return;let m=f.getAttribute("aria-pressed")==="true",x=f.closest("article"),g=f.closest("section");if(p==="join")f.setAttribute("aria-pressed",!m),f.innerHTML=m?"参加する":dt("check")+"参加中",x.querySelector(".attend img").hidden=m;else if(p==="like")f.setAttribute("aria-pressed",!m),f.querySelector("span").textContent=m?"0":"1";else if(p==="interested"||p==="visited"){let T=f.closest(".response");T.dataset.state=m?"none":p==="visited"?"visited":"like",oc(T),T.querySelector('[data-act="'+p+'"]').focus({preventScroll:!0})}else if(p==="complete"){let T=g.querySelector("details"),v=!x.closest("details");v?(T.append(x),T.open=!0):T.before(x),f.innerHTML=dt("check")+(v?"未完了に戻す":"完了にする");let y=x.querySelector(".flags span:nth-child(2)");y&&(y.innerHTML=v?dt("check")+"完了":dt("circle")+"未完了",y.previousElementSibling.hidden=v),h()}else d(p,x,g)}}function Id(r){for(let i of r.querySelectorAll("dd")){if(i.children.length)continue;let s=i.textContent.split(/(くらい（目安）|（目安）|[0-9]{4}年[0-9]+月[0-9]+日（[^）]+）|[0-9,]+(?:〜[0-9,]+)?円)/);s.length>1&&i.replaceChildren(...s.map((o,a)=>a%2?Object.assign(document.createElement("span"),{className:"unit",textContent:o}):o))}let e=r.querySelector("nav"),t=document.createElement("i");t.ariaHidden="true",t.className="lens",e.append(t);function n(){let i=e.querySelector("[aria-pressed=true]");i&&(t.style.width=i.offsetWidth+"px",t.style.transform="translateX("+i.offsetLeft+"px)")}new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),n()}var xo=["January","February","March","April","May","June","July","August","September","October","November","December"],Em={o:[170,"M85 86 C136 86 170 126 170 180 C170 235 135 275 85 275 C35 275 0 235 0 180 C0 126 34 86 85 86 Z M85 145 C52 145 52 216 85 216 C118 216 118 145 85 145 Z"],s:[141,"M133 111 C146 130 132 154 114 154 C99 154 91 144 76 144 C60 144 58 157 73 162 L100 171 C127 180 141 193 141 218 C141 253 112 275 69 275 C42 275 18 266 6 251 C-9 232 3 207 23 207 C40 207 48 219 68 219 C84 219 87 206 70 201 L45 193 C16 184 3 169 3 144 C3 109 34 86 74 86 C100 86 122 96 133 111 Z"],t:[121,"M24 92 V79 Q24 47 57 47 Q90 47 90 79 V92 H93 Q117 92 117 118 Q117 146 93 146 H90 V194 Q90 207 100 207 C119 207 125 231 116 249 C109 264 96 272 73 272 C40 272 24 252 24 215 V146 Q0 146 0 119 Q0 92 24 92Z"],c:[163,"M88 86 C118 86 145 97 157 117 C169 136 155 159 137 162 Q122 165 108 155 C89 141 65 151 65 180 C65 203 83 222 108 206 Q129 192 145 201 C161 210 166 229 156 245 C143 265 117 275 88 275 C37 275 0 237 0 180 C0 126 37 86 88 86Z"],h:[182,"M0 237 V69 Q0 34 33 34 Q67 34 67 69 V107 Q83 86 116 86 C156 86 182 116 182 163 V236 Q182 272 149 272 Q115 272 115 236 V175 C115 136 67 136 67 176 V237 Q67 272 33 272 Q0 272 0 237Z"],i:[96,"M0 139 C0 114 11 102 34 102 Q68 102 68 139 V194 Q68 208 78 211 C96 216 100 237 91 253 C83 267 68 272 51 272 C15 272 0 250 0 215 Z M37 12a34 34 0 1 0 0 68a34 34 0 1 0 0 -68Z"],J:[159,"M89 67Q89 32 124 32T159 67V182C159 239 132 275 76 275C43 275 20 262 6 241C-9 218 6 190 31 190C48 190 54 211 72 211Q89 211 89 182Z"],F:[167,"M0 235V74Q0 35 39 35H136Q167 35 167 65T136 95H70V131H120Q150 131 150 160T120 189H70V235Q70 272 35 272T0 235Z"],M:[262,"M0 237V77C0 22 69 18 90 62L131 151L172 62C193 18 262 22 262 77V237Q262 272 229 272T196 237V158L162 230C149 257 113 257 100 230L66 158V237Q66 272 33 272T0 237Z"],A:[226,"M3 227L62 70C81 19 145 19 164 70L223 227C239 273 175 293 160 247L156 234H70L66 247C51 293 -13 273 3 227ZM88 178H138L113 101Z"],S:[184,"M171 64C192 92 167 123 139 113C122 107 110 94 87 94C66 94 60 112 84 120L123 132C161 144 184 164 184 202C184 246 149 275 92 275C56 275 24 264 7 244C-12 222 9 183 40 195C58 202 70 214 96 214C118 214 122 196 99 189L61 177C23 165 3 144 3 108C3 65 37 32 91 32C127 32 154 44 171 64Z"],O:[227,"M113 32C182 32 227 83 227 154S182 275 113 275S0 225 0 154S44 32 113 32ZM113 96C54 96 54 211 113 211S172 96 113 96Z"],N:[214,"M0 237V77C0 28 53 16 78 55L146 158V68Q146 32 180 32T214 68V230C214 278 163 289 138 253L68 149V237Q68 272 34 272T0 237Z"],D:[212,"M0 232V75Q0 35 40 35H93C166 35 212 81 212 153C212 225 166 272 93 272H40Q0 272 0 232ZM70 98V209H91C157 209 157 98 91 98Z"],a:[180,"M117 105C134 75 180 86 180 119V239C180 275 136 284 117 256C80 298 0 272 0 181C0 92 78 61 117 105ZM91 145C56 145 56 215 91 215C125 215 125 145 91 145Z"],b:[180,"M0 69Q0 34 33 34Q67 34 67 69V103C109 64 180 99 180 181C180 266 109 298 63 256C45 284 0 275 0 239ZM89 145C55 145 55 215 89 215C124 215 124 145 89 145Z"],e:[172,"M64 199C68 225 96 228 121 216C155 199 177 241 145 261C90 294 0 270 0 182C0 124 35 86 88 86C142 86 172 129 172 174Q172 198 145 198ZM58 163H116C115 119 59 119 58 163Z"],g:[180,"M115 104C131 75 180 85 180 120V245C180 308 141 338 87 338C60 338 39 333 21 321C-4 304 12 266 42 275C66 282 111 300 113 246C66 286 0 254 0 176C0 97 74 62 115 104ZM91 144C56 144 56 208 91 208C125 208 125 144 91 144Z"],l:[85,"M0 68Q0 34 33 34Q67 34 67 68V193C67 209 85 211 85 235C85 257 71 272 50 272Q0 272 0 210Z"],m:[270,"M0 236V122C0 87 42 74 62 103C84 80 126 79 145 108C183 65 270 81 270 159V236Q270 272 238 272T206 236V172C206 138 167 138 167 172V236Q167 272 135 272T103 236V172C103 138 64 138 64 172V236Q64 272 32 272T0 236Z"],n:[182,"M0 236V122C0 88 42 73 64 104C102 67 182 83 182 163V236Q182 272 149 272Q115 272 115 236V175C115 136 67 136 67 176V237Q67 272 33 272Q0 272 0 236Z"],p:[180,"M0 302V121C0 87 46 74 63 104C108 62 180 97 180 181C180 264 109 297 67 257V302Q67 337 33 337Q0 337 0 302ZM89 145C55 145 55 215 89 215C124 215 124 145 89 145Z"],r:[134,"M0 237V122C0 88 43 74 62 105C91 72 134 85 134 121C134 143 121 155 101 156C78 157 67 168 67 192V237Q67 272 33 272Q0 272 0 237Z"],u:[182,"M0 125Q0 89 33 89Q67 89 67 125V187C67 227 115 227 115 187V125Q115 89 149 89Q182 89 182 125V241C182 274 140 288 119 257C81 294 0 279 0 198Z"],v:[181,"M3 135C-13 91 49 68 64 110L91 190L117 110C132 68 194 91 178 135L137 242C121 283 61 283 45 242Z"],y:[181,"M3 135C-13 91 49 68 64 110L92 183L118 110C133 68 196 90 178 136L109 315C93 356 32 336 47 294L59 261Z"]};function Zd(r){let e=xo[r-1],t=0,n="";for(let s of e){let[o,a]=Em[s];n+='<path transform="translate('+t+')" d="'+a+'"/>',t+=o+19}let i=t-19+44;return'<svg class="art month-sign" aria-hidden="true" focusable="false" width="'+i/10+'" height="36" viewBox="-21 0 '+i+' 360"><defs><g id="month-cut" fill-rule="evenodd">'+n+'</g><linearGradient id="month-face" x1="0" y1="0" x2=".14" y2="1"><stop stop-color="#454953"/><stop offset=".23" stop-color="#202329"/><stop offset=".48" stop-color="#090a0c"/><stop offset=".55" stop-color="#15171b"/><stop offset=".83" stop-color="#090a0c"/><stop offset="1" stop-color="#1b1d21"/></linearGradient><linearGradient id="month-rim" x2=".22" y2="1"><stop stop-color="#d7dbe0"/><stop offset=".18" stop-color="#808690"/><stop offset=".34" stop-color="#393e43"/><stop offset=".75" stop-color="#111216"/><stop offset="1" stop-color="#595b5e"/></linearGradient></defs><g stroke-linejoin="round"><use href="#month-cut" transform="translate(2 13)" fill="#030407" stroke="#070809" stroke-width="4"/><use href="#month-cut" transform="translate(1 7)" fill="#30343a" stroke="#17191b" stroke-width="5"/><use href="#month-cut" fill="url(#month-face)" stroke="url(#month-rim)" stroke-width="5"/></g></svg>'}var Pd=`/* Full page with the settings bar's surface, cap and safe-area spacing. */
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
`;function Ld({overlay:r,entries:e,card:t,icon:n}){let i=document.createElement("style");i.textContent=Pd;let s=document.createElement("section");s.hidden=!0,s.className="month-feed",s.setAttribute("aria-labelledby","month-title"),s.innerHTML='<div class="months"><button type="button" class="years" aria-label="年の選択に戻る">'+n("back")+'</button><h2 id="month-title" aria-live="polite" aria-atomic="true"></h2><div class="ticks" role="group" aria-label="月を選択"></div></div><div class="month-view" role="region" aria-labelledby="month-title" tabindex="0"><div class="entries"></div></div>',r.append(i,s);let o=P=>s.querySelector(P),a=o(".month-view"),h=o(".entries"),c=o(".years"),l=xo.map((P,I)=>{let Z=document.createElement("button");return Z.type="button",Z.setAttribute("aria-label",I+1+"月 "+P),Z.innerHTML="<i></i>",Z.onclick=()=>_(I+1),o(".ticks").append(Z),Z}),d=!1;function u(P){d=P,s.hidden||s.classList.toggle("using-keys",P)}document.addEventListener("pointerdown",()=>u(!1),!0),document.addEventListener("keydown",()=>u(!0),!0);let f=new Map,p,m,x,g,T,v=P=>Number(P.date.slice(5,7));function y(){p.offsets.set(p.month,a.scrollTop)}function H(P=0){T?.cancel();let I=e(m),Z=p.month,z=new Set(I.map(v)),G=I.filter(K=>v(K)===Z),q=o("#month-title");q.innerHTML="<small>"+m+'</small><span lang="en">'+xo[Z-1]+"</span>"+Zd(Z),l.forEach((K,D)=>{let Y=D+1===Z;K.tabIndex=Y?0:-1,K.setAttribute("aria-current",Y?"date":"false"),K.firstChild.className=Y?"now":z.has(D+1)?"filled":""}),a.classList.toggle("vacant",!G.length),h.innerHTML=G.length?G.map(K=>t(K,!0)).join(""):'<div class="quiet"><span aria-hidden="true">'+n("post")+"</span><p>"+(I.length?"この月の手紙はありません":"この年の手紙はまだありません")+"</p></div>",a.scrollTop=p.offsets.get(Z)??0,P&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(T=h.animate([{opacity:.4,transform:"translateX("+P*12+"px)"},{opacity:1,transform:"none"}],{duration:185,easing:"ease-out"}))}function _(P){if(g=null,!p||s.hidden||P===p.month||P<1||P>12)return;let I=Math.sign(P-p.month),Z=r.activeElement;y(),p.month=P,H(I),l.includes(Z)&&l[P-1].focus({preventScroll:!0}),Be.paper()}c.onclick=L;function S(P){if(P.altKey||P.ctrlKey||P.metaKey||P.shiftKey||!p)return;let I={ArrowLeft:p.month-1,ArrowRight:p.month+1,Home:1,End:12}[P.key],Z=["Escape","Backspace","GoBack","BrowserBack"].includes(P.key);!Number.isInteger(I)&&!Z||(P.preventDefault(),P.stopPropagation(),!P.repeat&&(Z?L():_(I)))}a.addEventListener("pointerdown",P=>{g=null;let I=a.getBoundingClientRect();!P.isPrimary||P.button!==0||P.clientX-I.left<14||I.right-P.clientX<14||(g={id:P.pointerId,x:P.clientX,y:P.clientY,top:a.scrollTop},a.setPointerCapture(P.pointerId))});function M(P){if(!g||P.pointerId!==g.id)return;let I=P.clientX-g.x,Z=P.clientY-g.y;if(Math.abs(a.scrollTop-g.top)>3||Math.hypot(I,Z)>=10&&Math.abs(I)<Math.abs(Z)*1.45){g=null;return}return I}a.addEventListener("pointermove",M),a.addEventListener("pointerup",P=>{let I=M(P);g=null,Math.abs(I)>=Math.max(42,a.clientWidth*.14)&&_(p.month-Math.sign(I))});for(let P of["pointercancel","lostpointercapture"])a.addEventListener(P,()=>{g=null});let b=0,E,w,C=!1,A=[],R;function N(){if(!p)return;y(),T?.cancel();let P=x;p=g=x=null,document.removeEventListener("keydown",S,!0),s.hidden=!0,h.replaceChildren();for(let I of A)I.inert=!1;A=[],R||document.documentElement.classList.remove("pp-panel-open"),C=!1,P?.()}function L(){if(!(!p||C)){if(E&&history.state?.postchiAlbum===E){C=!0;try{history.back();return}catch{}}N()}}window.addEventListener("popstate",P=>{if(E){if(P.state?.postchiAlbum!==E){N();return}p||w?.()}});function U(){s.hidden||!p||(y(),H())}return{refresh:U,open({year:P,restore:I,onBack:Z,resume:z}){if(p)return;m=String(P);let G=wn(),q=e(m).at(-1);if(p=f.get(m)??{month:m===G.slice(0,4)?Number(G.slice(5,7)):q?v(q):1,offsets:new Map},f.set(m,p),x=I,w=z,Z?.(L),!E||history.state?.postchiAlbum!==E){E=performance.timeOrigin+"-"+ ++b;try{history.pushState({...history.state,postchiAlbum:E},"")}catch{E=null}}R=document.documentElement.classList.contains("pp-panel-open"),document.documentElement.classList.add("pp-panel-open"),A=[...document.body.children].filter(K=>K!==r.host&&!K.inert&&!K.matches("style,script,link"));for(let K of A)K.inert=!0;document.addEventListener("keydown",S,!0),s.hidden=!1,u(d),H(),l[p.month-1].focus({preventScroll:!0})}}}var kd=`:host{font:14px/1.6 var(--seed);color:#263750;--blue:#205775;--pink:#cc4579;--ink:#172f50;--print:0 1px 0 #ac9c89,.4px 1.5px 1px #30282952,1px 3px 4px #23253624,3px 5px 9px #3730400c}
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

button[aria-pressed=true] svg[data-print=heart]{--pp-hollow:none;--pp-solid:inline}`;var Cm=[[/マシュマロ|焚き火|焚火|たき火|キャンプファイヤー/,3],[/キャンプ|テント|野営|camping/i,1],[/誕生|ケーキ|お祝い|おめでとう|記念日|祝日|バースデー|birthday/i,4],[/本を|本屋|図書|書店|読書|文庫|小説|絵本|マンガ|漫画|勉強|book/i,5],[/珈琲|コーヒー|紅茶|お茶|カフェ|喫茶|ココア|coffee/i,6],[/列車|電車|鉄道|新幹線|駅で|乗り換え|train/i,13],[/ドライブ|車で|運転|高速道|クルマ|旅行|お出かけ|ツーリング|drive/i,7],[/舟|湖|ボート|富士|夕焼け|朝焼け|朝日|水面|lake/i,2],[/雪|冬|クリスマス|スキー|snow/i,11],[/紅葉|秋|もみじ|落ち葉|イチョウ/,10],[/海|浜辺|砂浜|泳|プール|貝|夏|ビーチ|beach/i,9],[/桜|花|春|散歩|公園|歩い|庭|植物|さんぽ/,8],[/昼寝|おやすみ|眠|ねこ|猫|ネコ|わんこ|寝て|のんびり|ひと休み/,12],[/ごはん|ご飯|食べ|料理|レストラン|おいし|美味|ランチ|ディナー|朝食|パン|オムライス|ハンバーグ|カレー|パスタ|ラーメン|寿司|お弁当|夕食/,14],[/星|宇宙|夜空|プラネタリウム|月を|天体|銀河|ロケット|土星/,15]],Dd=["手紙","キャンプ","湖の紙舟","焚き火","お祝い","本","喫茶店","ドライブ","桜","海辺","紅葉","雪だるま","お昼寝","列車","食卓","星空"];function Mo(r,e,t="",n="A"){let i=[r,e,t].map(a=>a.trim().normalize("NFKC")).join(" "),s=7;for(let a of i)s=Math.imul(s,31)+a.codePointAt(0)>>>0;return{motif:[e,r,t].map(a=>Cm.find(([h])=>h.test(a.normalize("NFKC")))?.[1]).find(Boolean)??0,seed:s,slot:n}}function Rm(){let r="M0 0";for(let[e,t]of[[1,0],[0,1],[-1,0],[0,-1]])for(let n=0;n<9;n++)r+="l"+e*2+" "+t*2+"a3 3 0 0 0 "+e*6+" "+t*6+"l"+e*2+" "+t*2;return r+"Z"}var Im=Rm();function Ei(r,e,t=!1){let n={A:0,C:1,D:2}[r]??0,i=t?0:Dd[e?.motif]?Number(e.motif):[1,2,3][n],s=Number(e?.seed)>>>0,o=(s%7-3)*.18,a=t?[0,32,-34][n]:s%13-6+[0,4,-4][n],h=["#fffcf2","#fff5ef","#f2f9fc"][n],c=i%4,l=Math.floor(i/4),d=[c*256+10+s%5,l*256+10+(s>>5&3),232,232],u=[37,44,51].map(p=>'<path d="M-49 '+p+'q11 -5 23 0t23 0t22 0"/>').join(""),f=t?"":'<g fill="none" stroke="#695588" opacity=".38" stroke-width="1.2"><circle cx="-1" cy="45" r="27"/>'+u+"</g>";return'<span class="seal" role="img" aria-label="'+Dd[i]+'の切手"><svg class="art" viewBox="0 0 90 90" overflow="visible" aria-hidden="true"><g transform="rotate('+o+' 45 45)" class="cut"><path d="'+Im+'" fill="'+h+'"/><svg x="6.5" y="6.5" width="77" height="77" class="art picture" viewBox="'+d.join(" ")+'" overflow="hidden" style="filter:hue-rotate('+a+'deg)"><image href="art/stamps.webp" width="1024" height="1024"/></svg></g>'+f+"</svg></span>"}var bo="postpet.letters.v1",Zm={book:"M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15",pen:"M4 17 17 4q3-3 5 2L8 20l-5 1zM15 6l4 4",post:"M2 4H22V20H2ZM2 5L12 13 22 5",heart:"M12 21 3 12C-2 6 6 -1 12 6 18 -1 26 6 21 12Z",stack:"M2 8 12 3 22 8 12 13ZM2 12 12 17 22 12M2 16 12 21 22 16",split:"M3 3H21V10H3ZM3 14H21V21H3Z",cross:"M5 5L19 19M5 19L19 5",plus:"M12 4V20M4 12H20",minus:"M4 12H20",reply:"M3 13 10 6V10Q21 10 21 20Q18 15 10 16V20Z",clock:"M12 3a9 9 0 1 0 .01 0M12 7V12L16 14",photo:"M2 4h20v16H2zM2 17l6-6 5 5 3-3 6 5M15 8h.2"},Pm=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Zm[r]+'"/></svg>',Lt=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=ei[e];return t?'<svg viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":Pm(r)},Wt=r=>String(r??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Od=(r,e="")=>{let[t,n,i,s]={A:[1010,158,397,260],B:[134,164,1266,489],C:[809,95,366,285],D:[867,100,302,237],E:[91,89,1353,694]}[r],o="CD".includes(r)?'width="1254" height="1254"':'width="1536" height="1024"';return'<svg class="art '+r+'" '+(e?'role="img" aria-label="'+e+'"':'aria-hidden="true"')+' preserveAspectRatio="xMidYMid slice" viewBox="'+[t,n,i,s].join(" ")+'" overflow="hidden"><image href="art/'+r+'.webp" '+o+"/></svg>"},mt=(r,e,t="",n="")=>'<button type="button" class="'+t+'" data-do="'+r+'" '+n+">"+e+"</button>",lc=r=>r.slice(5).replace("-","."),Lm=mt("close",Lt("cross"),"round",'aria-label="閉じる"'),Nd=r=>'<figure class="print">'+Od("B","テントと星を映す夕暮れの湖、焚き火を眺めるNebula")+"<figcaption>"+Wt(r)+"</figcaption></figure>",km=()=>'<figure class="camp">'+Od("E","焚き火を囲むNebulaの小さなキャンプ場")+"</figure>",cc=r=>r?'<aside aria-label="本人からのひとこと">'+Wt(r)+"</aside>":"",Dm=new URL(location.href).searchParams.get("heading")==="low",Nm=r=>Wt(r).replace(/[ァ-ヺー]+[、。]?/gu,e=>e.length<=8?"<span>"+e+"</span>":e),Ud=(r,e="")=>'<div class="paper'+(Dm?" low-title":"")+'">'+Ei(r.stamp,r.imprint)+"<strong>"+Nm(r.title)+"</strong><p>"+Wt(r.body)+"</p>"+cc(r.note)+e+"</div>",Um=r=>'<figure class="souvenir">'+Ei(r.stamp,r.imprint)+"<strong>"+Wt(r.title)+"</strong><small>NEBULA　・　"+lc(r.date)+"</small></figure>",Fm=r=>"<time>"+lc(r)+"</time>",Om=()=>({added:[],meta:{}}),yo=Om(),_o=!1;function Ai(){if(_o)return yo;try{return JSON.parse(localStorage.getItem(bo))||yo}catch{return _o=!0,yo}}function Fd(r){yo=r;try{localStorage.setItem(bo,JSON.stringify(r))}catch{_o=!0}}function Bd(){let e=document.querySelector("#post").attachShadow({mode:"open"}),t=document.createElement("div");document.body.append(t);let n=t.attachShadow({mode:"open"}),i="<style>"+kd+"</style>";e.innerHTML=i+'<div id="gallery"></div>',n.innerHTML=i+'<dialog aria-labelledby="headline"></dialog><div class="toast" role="status"></div>';let s=e.querySelector("#gallery"),o=n.querySelector("dialog"),a=document.createElement("button");a.className="read-shelf",a.innerHTML=Lt("book")+"本棚",a.onclick=D=>{z(),Be.ui(D)},document.querySelector(".viewer").append(a);let h=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",c=Ai(),l=new URL(location.href).searchParams.get("view")!=="stack",d=new Set,u="",f={},p,m,x,g=()=>[...c.added,...ar],T=D=>g().find(Y=>Y.id===D),v=D=>c.meta[D]||{},y=D=>g().filter(Y=>Y.date.startsWith(D)).sort((Y,re)=>Y.date.localeCompare(re.date));function H(D){let Y=n.querySelector(".toast");Y.textContent=D,clearTimeout(x),x=setTimeout(()=>Y.textContent="",3e3)}function _(D,Y){c=Ai();let re=c.meta[D]??={};Y(re),Fd(c),C()}function S(D){let Y=[];return(D.photo||v(D.id).photo)&&Y.push({label:"写真",html:Nd(D.photo||"湖のほとりで")}),D.statue&&Y.push({label:"ジオラマ",html:km()}),D.owner&&gc(D)>=2&&Y.push({label:"記念の絵葉書",html:Um(D)}),Y}function M(D){let Y=[...D.replies||[],...v(D.id).replies||[]];return Y.length?'<div class="answers">'+Y.map(([re,$,ee])=>'<div class="answer"><b>'+Wt(re)+"</b><span>"+Wt(ee)+"</span></div>").join("")+"</div>":""}function b(D){return Lt("post")+"<b>"+Wt(D.name)+"</b>"+Fm(D.date)}function E(D,Y){let re=!!v(D.id).liked;if(Y){let $=(D.likes||0)+Number(re);return"<footer>"+b(D)+'<span class="respond" role="img" aria-label="返信">'+Lt("reply")+'</span><span class="heart'+(re?" liked":"")+'" role="img" aria-label="ハート '+$+'">'+Lt("heart")+$+"</span></footer>"+M(D)}return"<footer>"+b(D)+mt("reply",Lt("reply"),"respond",'aria-label="返事を書く"')+mt("heart",Lt("heart")+"<span>"+((D.likes||0)+Number(re))+"</span>","heart",'aria-label="'+(re?"ハートを取り消す":"ハートをつける")+'" aria-pressed="'+re+'"')+"</footer>"+M(D)}function w(D,Y=!1){let re=S(D),$=D.id,ee=d.has($),Q=!Y&&!l&&re.length,ce=(v($).notes||[]).map(oe=>'<div class="addition"><time>'+lc(oe.date)+"</time>"+Wt(oe.body)+"</div>").join(""),le=Ud(D,Y?ce:""),O=re[0]?.html,ne='<div class="pedestal">'+(Q?'<button class="spread '+(ee?"unfolded":"")+'" data-do="toggle" aria-expanded="'+ee+'" aria-label="'+(ee?"まとめる":"作品を広げる")+'">'+(ee?"":'<div class="peek">'+O+"</div>")+le+"</button>":le);if(Q&&ee&&(ne+='<div class="unfold">'+re.map(oe=>oe.html).join("")+"</div>"),Q&&(ne+=mt("toggle",Lt(ee?"minus":"stack")+(ee?"一つに重ねる":re.map(oe=>oe.label).join("と")+"を広げる"),"reveal",'aria-expanded="'+ee+'"')),Y||(ne+=ce),Y||l)for(let oe of re)ne+="<footer>"+b(D)+'</footer></div><div class="pedestal">'+oe.html;return'<article data-id="'+Wt($)+'">'+ne+E(D,Y)+"</div></article>"}function C(){s.innerHTML='<div class="toolbar">'+mt("write",Lt("pen")+"手紙を書く","write")+"</div>"+g().filter(D=>D.date.startsWith(wn().slice(0,4))||ar.slice(0,3).includes(D)).map(D=>w(D)).join("")+'<p class="fine">試作版　・　'+(_o?"この画面のみ":"このブラウザ内に保存")+"<br>実際の送信やAI生成は行いません。</p>"}function A(D,Y){o.innerHTML='<div class="rail"><h2 id="headline">'+D+"</h2>"+Lm+"</div>"+Y,o.open||o.showModal(),o.scrollTop=0}let R=(D,Y,re="",$=180,ee=3)=>"<label>"+D+'<textarea rows="'+ee+'" name="'+Y+'" maxlength="'+$+'">'+Wt(re)+"</textarea></label>",N=D=>o.querySelector('[name="'+D+'"]').value.trim();function L(){for(let D of o.querySelectorAll("textarea"))f[D.name]=D.value.trim()}function U(){c=Ai();let D=Ao(c.added);if(!D)return A("今月の切手",'<div class="empty">'+Lt("post")+"<h3>今月の3通を届けたよ。</h3><p>また来月、新しい切手が届くにゃ。<br>今ある手紙には、いつでも追記できるよ。</p></div>"+c.added.slice(0,3).map($=>mt("edit:"+$.id,Lt("pen")+Wt($.title),"row")).join(""));let Y=c.added.filter($=>$.date.startsWith(wn().slice(0,7))).map($=>$.stamp),re=["A","C","D"].filter($=>!Y.includes($));re.includes(f.stamp)||(f.stamp=re[0]),A("Nebula に話す",'<div class="speak"><img src="muse/nebula.png" alt="">今日はどんなことがあったの？</div>'+R("ペットに聞かせる出来事","story",f.story,240)+mt("sample","例を入れる　「湖でキャンプをしてきたよ」","textlink")+R("そのまま添えるひとこと（任意）","personal",f.personal,140,2)+'<div class="stock"><b>切手を選ぶ</b><small>今月 あと'+D+'枚</small></div><div class="stamps">'+re.map($=>mt("seal:"+$,Ei($,null,!0),"",'aria-pressed="'+(f.stamp===$)+'" aria-label="'+{A:"白の切手",C:"桜色の切手",D:"水色の切手"}[$]+'"')).join("")+'</div><p class="fine">手紙に合わせて切手の絵柄が変わります。<br>試作用の文面をお使いください。このブラウザだけに残ります。</p><p class="error" role="alert"></p>'+mt("proof","下書きを見る","primary"))}function P(){let D=vc(f.story);f.title=f.title||D.title,f.body=f.body||D.body,f.imprint=Mo(f.title,f.body,f.personal,f.stamp),A("届ける前に",'<small>Nebula が書いた手紙　・　文面を直せます</small><div class="proof paper">'+Ei(f.stamp,f.imprint)+R("見出し","title",f.title,42,1)+R("本文","body",f.body,520,4)+cc(f.personal)+"</div>"+mt("withPhoto",Lt("photo")+(f.photo?"湖の見本写真を外す":"湖の見本写真を添える"),"row",'aria-pressed="'+!!f.photo+'"')+(f.photo?Nd("湖のほとりで"):"")+'<p class="fine">試作では2日後に記念の絵葉書が加わります。<br>家族への送信はありません。</p><p role="alert" class="error"></p>'+mt("send","切手を1枚使って残す","primary")+mt("back","書き直す","back"))}function I(D){let Y=T(u),re=D&&!Y.photo&&!v(u).photo;A(D?"思い出に追記":"返事を書く","<h3>"+Wt(Y.title)+"</h3>"+R(D?"書き添える言葉":"お返事","reply","",220)+(re?'<label class="check"><input type="checkbox" name="include">湖の見本写真を加える</label>':"")+'<p class="fine">切手は使いません。試作の中だけに残ります。</p><p class="error" role="alert"></p>'+mt(D?"append":"respond",D?"この思い出に追加":"返事を残す","primary")+(!D&&(Y.owner||Y.id==="lake")?mt("add","この手紙に書き添える","back"):""))}let Z=Ld({overlay:n,entries:y,card:w,icon:Lt});mi.book=D=>{c=Ai(),Z.open(D)};function z(){let D=[...new Set(g().map(Y=>Y.date.slice(0,4)))].sort().reverse();A("家族の本棚",'<div class="books">'+D.map((Y,re)=>mt("book:"+Y,'<span class="cover"><b>'+Y+"</b>"+Ei(y(Y).at(-1).stamp,y(Y).at(-1).imprint)+"<span>家族のアルバム</span></span>","volume")).join("")+'</div><p class="fine">年ごとに一冊。表紙を開いて、届いた順にめくれます。</p>')}function G(){let D=y(p),Y=D[m];u=Y.id,A(p+"年のアルバム",'<div class="pagebar">'+mt("shelf",Lt("book")+"本棚","textlink")+"<b>"+Number(Y.date.slice(5,7))+"月"+Number(Y.date.slice(-2))+"日</b><span>"+(m+1)+" / "+D.length+'</span></div><div class="page">'+Ud(Y)+S(Y).map(re=>re.html).join("")+(v(u).notes||[]).map(re=>cc(re.body)).join("")+E(Y)+'</div><div class="pagebar">'+mt("prev","前の一通","lift",m===0?"disabled":"")+mt("next","次の一通","lift",m===D.length-1?"disabled":"")+"</div>")}function q(D){Array.from(s.querySelectorAll("article")).find(re=>re.dataset.id===D)?.scrollIntoView({block:"start",behavior:h})}function K(D){let Y=D.target.closest("button[data-do]");if(!Y)return;let[re,$]=Y.dataset.do.split(":"),ee=Y.closest("article");ee&&(u=ee.dataset.id);let Q=ce=>o.querySelector(".error").textContent=ce;if(re==="close"){o.close(),Be.ui(D);return}if(re==="toggle"){let ce=ee.getBoundingClientRect().top;d.has(u)?d.delete(u):d.add(u);let le=document.createElement("template");le.innerHTML=w(T(u));let O=le.content.firstElementChild;ee.replaceWith(O),ce<0&&O.scrollIntoView({block:"start",behavior:h}),O.querySelector(".spread").focus({preventScroll:!0}),Be.ui(D,"paper");return}if(re==="heart"){let ce=o.open;_(u,O=>O.liked=!O.liked),ce&&G();let le=(ce?o:s.querySelector('[data-id="'+CSS.escape(u)+'"]')).querySelector(".heart");le.focus({preventScroll:!0}),Be.ui(D),h==="smooth"&&le.animate([{scale:1},{scale:1.15},{scale:1}],{duration:250});return}if(re==="shelf"){z(),Be.ui(D);return}if(re==="book"){p=$,m=0,G(),Be.ui(D,"paper");return}if(re==="prev"||re==="next"){m+=re==="next"?1:-1,G(),Be.paper();return}if(re==="write"){f={},U(),Be.ui(D);return}if(re==="edit"){u=$,I(!0),Be.ui(D);return}if(re==="sample"){o.querySelector("[name=story]").value="湖でキャンプをしてきたよ。夜空がきれいだった！";return}if(re==="seal"){f.stamp!==$&&Be.ui(D),f.stamp=$,Y.parentElement.querySelectorAll("button").forEach(ce=>ce.setAttribute("aria-pressed",ce===Y));return}if(re==="proof"){if(!N("story"))return Q("出来事をひとつ聞かせてください。");N("story")!==f.story&&(f.title="",f.body=""),L(),P(),Be.ui(D,"paper");return}if(re==="withPhoto"){L(),f.photo=!f.photo,P(),Be.ui(D);return}if(re==="back"){L(),U(),Be.ui(D);return}if(re==="send"){if(L(),!f.body||!f.title)return Q("見出しと本文を入れてください。");let ce=crypto.randomUUID(),le={id:ce,owner:!0,name:"Nebula",stamp:f.stamp,imprint:Mo(f.title,f.body,f.personal,f.stamp),title:f.title,body:f.body,note:f.personal,photo:f.photo?"湖のほとりで":"",likes:0},O=()=>{if(c=Ai(),!mc(c,le))return U();Fd(c),f={},C(),o.close(),q(ce),H("一通の思い出を残しました")};return Y.disabled=!0,navigator.locks?navigator.locks.request(bo,O):O()}if(re==="reply"||re==="add"){I(re==="add"),Be.ui(D);return}if(re==="append"||re==="respond"){let ce=N("reply"),le=o.querySelector("[name=include]")?.checked;if(!ce&&!le)return Q("内容を入力してください。");_(u,O=>{re==="respond"?(O.replies??=[]).push(["自分","伝言",ce]):(ce&&(O.notes??=[]).push({date:wn(),body:ce}),le&&(O.photo=!0))}),o.close(),q(u),H(re==="respond"?"返事を残しました":"同じ思い出に追加しました")}}n.addEventListener("input",D=>{D.target.matches(".proof textarea")&&(f.imprint=Mo(N("title"),N("body"),f.personal,f.stamp),o.querySelector(".proof .seal").outerHTML=Ei(f.stamp,f.imprint))}),e.addEventListener("click",K),n.addEventListener("click",K),window.addEventListener("storage",D=>{(D.key===bo||D.key===null)&&(c=Ai(),C(),Z.refresh())}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!o.open&&(c=Ai(),C(),Z.refresh())}),C()}function wo(){let r="#17294c",e="#d82b67",t="#fffaf0",n="#f9dae3",i='"LINE Seed JP","LINE Seed JP Extra","Hiragino Sans",sans-serif',s=async w=>{let C=new Image;return C.src=new URL("../paper/"+w,import.meta.url),await C.decode(),C},o,a;async function h(){[a]=await Promise.all([s("logo.svg"),document.fonts.load('700 30px "LINE Seed JP"'),document.fonts.load('400 30px "LINE Seed JP"'),document.fonts.load('700 30px "LINE Seed JP Extra"'),document.fonts.load('400 30px "LINE Seed JP Extra"')])}function c(w,C,A,R=1.5){let N=document.createElement("canvas");return N.width=w*R,N.height=C*R,o=N.getContext("2d",{willReadFrequently:!0}),o.scale(R,R),o.lineCap=o.lineJoin="round",o.fillStyle=A,o.fillRect(0,0,w,C),N}function l(w,C,A,R){o.save(),o.translate(w,C),o.scale(A,A),R(),o.restore()}function d(w,C,A,R,N=r,L=700,U=i){o.font=L+" "+R+"px "+U,o.fillStyle=N,o.fillText(w,C,A)}function u(w,C=r,A=3,R=null){let N=new Path2D(w);R&&(o.fillStyle=R,o.fill(N)),A&&(o.lineWidth=A,o.strokeStyle=C,o.stroke(N))}function f(w,C,A,R=r){u("M"+w+" "+C+"h"+A,R,2)}function p(w,C,A,R=r,N=null,L=3){o.beginPath(),o.arc(w,C,A,0,Math.PI*2),N&&(o.fillStyle=N,o.fill()),L&&(o.lineWidth=L,o.strokeStyle=R,o.stroke())}function m(w,C,A){for(let R=0;R<A;R++)u("M"+(w+R*14)+" "+C+"l12 -17",e,5)}function x(w,C,A,R,N=1){o.save(),o.globalAlpha=N;for(let L=0;L<A;L+=6)for(let U=0;U<R;U+=6)p(w+L,C+U+L%12*.5,1.8,e,e,0);o.restore()}function g(w,C,A){o.drawImage(a,w,C,A,A/3.93)}function T(w,C,A,R=!0){l(w,C,A,()=>{u("M-48 -9Q-45 -39 -34 -63Q-24 -87 -13 -63L0 -33Q18 -98 31 -64Q41 -49 47 -11Q62 4 52 23C43 45 -31 48 -49 28Q-66 9 -48 -9Z",r,4,t),u("M-41 -21L-29 -51L-18 -27M15 -26L27 -51L39 -20",r,3),R?(p(-24,8,11,r,r),p(24,8,11,r,r),u("M-28 2q-7 6 0 12M20 2q-7 6 0 12",t,2)):u("M-37 12q11 -19 22 0M13 12q11 -19 22 0",r,5),u("M-12 20q5 9 12 1q7 8 12 -1",r,4)})}function v(w,C,A,R=0){l(w,C,A,()=>{o.save(),o.beginPath(),o.ellipse(-6,131,127,25,-.06,0,Math.PI*2),o.clip(),x(-147,97,300,68,.65),o.restore();let N="M0 -145C72 -145 137 -22 133 27C127 175 -127 175 -133 27C-137 -22 -72 -145 0 -145Z";u("M62 -107L99 -176L113 -170L76 -101Z",r,4,t),p(107,-178,21,r,t,4),u(N,r,4,t),o.save(),o.clip(new Path2D(N)),o.translate(8,4),x(-151,-156,300,310,.67),o.translate(-15,-9),u(N,r,2,t),o.restore(),g(-42,-107,84),u("M-72 -66h144q12 0 12 12V38q0 13 -13 13H-71q-13 0 -13 -13V-54q0 -12 12 -12Z",r,4),u("M-68 -57h136q7 0 7 7V34q0 8 -7 8H-68q-7 0 -7 -8v-84q0 -7 7 -7Z",r,2.3),x(-70,-52,140,91,.24),T(0,1,.77,R!==2);for(let L=-1;L<2;L++)p(49*L,89-Math.abs(L)*9,15,r,t,4),u("M"+(49*L-12)+" "+(88-Math.abs(L)*9)+"q7 18 23 6",r,1.6)})}function y(w,C){d("0"+w,48,99,66,e,900,"Arial,sans-serif"),d(C,155,95,43),m(653,91,7),f(48,122,704)}function H(w){f(48,639,704),d("POSTPET   /   USER GUIDE",48,677,19,r,700,"Arial,sans-serif"),d("0"+w,720,677,21,e)}function _(){g(51,60,375),d("取扱説明書",52,238,69),d("家族とつながる通信端末",55,302,27),m(57,355,10),d("はじめに",55,438,26,e),["端末をくるっと回したり、","部屋をのぞいたり。","まずは、ペットに","会いに行きましょう。"].forEach((w,C)=>d(w,55,486+C*37,23,r,400)),v(533,395,1.23),u("M664 154l-15 -75h-90M585 375l117 -17h62M535 507l57 89h120",e,2.5),d("アンテナ",513,66,22),d("画面",713,344,20),d("操作ボタン",589,624,20),f(52,646,694),d("PP  –  01     /     USER GUIDE",53,687,20,r,700,"Arial,sans-serif"),d("保存版",670,687,22,e)}function S(w){l((w-1)%2*800,Math.floor((w-1)/2)*720,1,()=>{y(w,["端末を回す","部屋に入る","ペットにふれる","次の集まりを見る"][w-1]),[["端末に指を置いて、左右にすべらせます。","裏側までぐるっと回してみましょう。"],["端末の画面をタップすると、部屋が開きます。","右上の切り替えボタンからも移動できます。"],["部屋にいるペットをタップしてみましょう。","どんな反応が返ってくるかな？"],["端末の下にある吹き出しをタップすると、","次の集まりのカードに移動できます。"]][w-1].forEach((A,R)=>d(A,50,189+R*48,31,r,400)),l(400,414,1,()=>{w===1&&(v(0,10,.88),u("M-160 -34q-180 70 12 101l-27 -23m27 23l-36 12M160 -34q180 70 -12 101l27 -23m-27 23l36 12",e,7)),w===2&&(v(-203,8,.77),u("M-76 -8H24l-25 -18M24 -8L-1 10",e,7),u("M70 -44l126 -67 131 58V73l-135 51L70 70ZM70 70l126 -60 131 63M196 -111V10",r,4),u("M228 -77l68 26v70l-68 -29ZM260 -64V3M228 -39l68 26",r,3),x(144,51,122,22,.55),T(173,6,.82)),w===3&&(T(-50,20,1.82,!1),u("M-172 -74l-31 -26m25 48l-41 -4M67 -72l36 -32M75 -50l40 -5",e,6),u("M96 -89C54 -130 108 -156 118 -123C132 -157 182 -129 118 -75Z",e,3,e),u("M159 131L74 65Q56 45 72 34Q85 26 126 56L103 -14Q101 -42 128 -27L156 22Q171 10 187 29Q200 19 217 36Q240 29 250 58L258 103",r,4,t)),w===4&&(u("M-274 -85H262q32 0 32 32V39q0 35 -32 35H14L-17 103L-30 74H-274q-29 0 -29 -35V-53q0 -32 29 -32Z",r,4),u("M-238 -31h89v64h-89ZM-238 -31l45 36 44 -36",e,5),d("次の集まり",-93,15,43),u("M191 25l20 61 14 -20 31 -9z",e,4,e),u("M173 9l-19 -8m40 1l-1 -20m15 26l17 -12",e,4))}),d(["左右にドラッグ","端末から部屋へ","タップしてごあいさつ","吹き出しから予定へ"][w-1],50,606,26,e),H(w)})}function M(w){w?l(1100,0,1,()=>{o.scale(-1,1),g(52,52,250),d("アバター行動規定",53,200,47),d("AVATAR PROTOCOL",55,245,23,e,700,"Arial"),x(45,458,460,170,.57),E(300,463,1.94),f(48,648,457),d("保存版　 /　 見本",55,689,22),o.fillStyle=e,o.fillRect(0,0,18,720);for(let C of[125,535])o.fillStyle=r,o.fillRect(23,C,3,65)}):(g(52,54,240),d("アバター行動規定",51,218,46),d("この冊子について",53,345,30,e),["ペットがどう振る舞うかを、","家族とMuseで共有するための","冊子です。","本文は準備中です。"].forEach((C,A)=>d(C,54,400+A*47,28,r,400)),d("目次",610,107,41),["人格","伝言","行動","共有","演出"].forEach((C,A)=>{let R=178+A*101;f(610,R-20,432),d("0"+(A+1),610,R+36,31,e),d(C,688,R+36,32),d(["性格と話し方","本人の言葉と感想","手紙と訪問","伝えてよいこと","しぐさと表情"][A],785,R+36,22,r,400)}))}async function b(w,C=!1){let A=w===0?1600:w===1?1100:1672,R=w===1?720:w===2?941:1440,N;if(!C){let G=w===2?await s("model.png"):null;if(N=c(A,R,t,w===2?1:1.5),!w)for(let q=1;q<=4;q++)S(q);w===1&&M(!1),w===2&&o.drawImage(G,0,0,A,R)}let L=c(A,R,w===1?n:w===2?"#e3f5ff":t,C?.5:w===2?1:1.5);if(w===1)M(!0);else{if(w===2){for(let G=0;G<A;G+=20)u("M"+G+" 0v"+R,"#aad3e3",1);for(let G=0;G<R;G+=20)f(0,G,A,"#c8e3ec")}l(A,0,1,()=>{o.scale(-1,1),w?(g(42,47,205),d("NEBULA",40,181,83,r,900,"Arial"),d("キャラクター設定資料",43,239,32),E(580,221,2.32),d("MODEL SHEET   /   01",45,405,22),m(46,315,13)):_()}),l(0,R,1,()=>{o.scale(1,-1);for(let G=0;G<2;G++){let q=A*(.25+.5*G),K=R/4;T(q,K,1.3,!!G),g(q-97,K+95,194),m(q-50,K-138,7)}})}if(C)return L;let U=G=>G.getContext("2d").getImageData(0,0,G.width,G.height),P=U(N),I=U(L),Z=399,z=()=>((Z=Math.imul(1664525,Z)+1013904223|0)>>>0)/4294967296;for(let G=0;G<P.data.length;G+=4){let q=12*(z()+z()-1);for(let K=G;K<G+3;K++){let D=P.data[K],Y=I.data[K];P.data[K]=D+q-(255-Y)*.029,I.data[K]=Y+q-(255-D)*.029}}return{front:P,back:I,aspect:A/R}}function E(w,C,A){l(w,C,A,()=>{let R="#f092b6",N="#ffe799",L="#e64c88",U="#123766";u("M20 54C72 56 56 -1 71 -10C78 -15 96 -5 88 4C73 6 87 73 25 64",U,3,R),u("M68 -6C69 -28 106 -31 107 -3C107 10 97 12 89 8C79 4 79 9 74 7Q67 6 68 -6Z",U,3,N),u("M-15 24C-65 76 -32 80 -26 65L-15 27M-17 20C-24 43 -35 56 -17 74Q-21 90 -11 89Q-4 89 -3 80H6Q4 91 15 90Q22 89 21 73C37 57 19 28 19 24Z",U,4,R),u("M15 43C17 65 22 78 34 73Q50 62 21 29",U,4,R);let P="M-47 -5Q-46 -35 -29 -68Q-18 -88 -9 -55Q-5 -40 0 -38Q8 -79 19 -78Q34 -78 47 -9C76 17 47 42 0 42C-52 42 -72 15 -47 -5Z";u(P,U,0,R),o.save(),o.clip(new Path2D(P)),u("M-45 -31Q-21 -72 -5 -41L7 -42Q17 -74 47 -26V-92H-45Z",L,0,L),o.restore(),u(P,U,4),u("M-38 -10Q-22 -76 -14 -13ZM10 -13Q21 -78 36 -6Z",N,0,N);for(let I of[-22,24])p(I,10,14,U,U),l(I,10,1,()=>u("M-3 -10Q-14 0 -3 10Q-7 0 -3 -10Z",N,1,N));u("M-10 22q0 8 9 3q8 7 12 -1",U,4)})}return{ready:h,printing:b}}async function zd(r,e,t,n){let{ready:i,printing:s}=wo(),o=J=>r.getElementById(J),a=o("stage"),h=a.getContext("2d"),c=o("fold"),l=[...r.querySelectorAll("nav button")],d=l.map(J=>J.textContent),u=document.createElement("canvas"),f=u.getContext("2d"),p=document.createElement("canvas"),m=p.getContext("2d"),{PI:x,sin:g,cos:T,exp:v,abs:y,min:H,max:_,hypot:S}=Math,M=(J,ae=0,B=1)=>_(ae,H(B,J)),b=J=>(J=M(J),J*J*(3-2*J)),E,w,C,A,R,N,L=1,U=0,P=0,I=0,Z=0,z=0,G=0,q=0,K=0,D=0,Y=[0,0],re=matchMedia("(prefers-reduced-motion:reduce)");function $(J=!1){let ae=a.getBoundingClientRect();N=H(2.8,_(devicePixelRatio,1.5),Math.sqrt((J?36e4:27e5)/(ae.width*ae.height))),A=a.width=u.width=Math.round(ae.width*N),R=a.height=u.height=Math.round(ae.height*N),p.width=Math.ceil(A/3),p.height=Math.ceil(R/3),C=f.createImageData(A,R),w=new Float32Array(A*R),Q()}function ee(J,ae,B){let j=J[0],ve=J[1],Me=ae[0]-j,Ae=ae[1]-ve,Ee=B[0]-j,Pe=B[1]-ve,_e=Me*Pe-Ae*Ee;if(y(_e)<1e-4)return;let me=_(0,Math.ceil(H(j,ae[0],B[0]))),He=H(A-1,Math.floor(_(j,ae[0],B[0]))),Se=_(0,Math.ceil(H(ve,ae[1],B[1]))),ye=H(R-1,Math.floor(_(ve,ae[1],B[1])));if(He<me||ye<Se)return;let xe=_e>0?E.front:E.back,ge=xe.data,X=C.data,ue=Pe/_e,be=-Ae/_e,Ie=xe.width,Ze=xe.height,Fe=ae[2]-J[2],se=B[2]-J[2],k=ae[3]-J[3],ie=B[3]-J[3],de=ae[4]-J[4],we=B[4]-J[4],De=ae[5]-J[5],Ne=B[5]-J[5];for(let Ve=Se;Ve<=ye;Ve++){let F=((me-j)*Pe-(Ve-ve)*Ee)/_e,te=((Ve-ve)*Me-(me-j)*Ae)/_e;for(let fe=me,Te=Ve*A+fe;fe<=He;fe++,Te++,F+=ue,te+=be){if(F<-1e-4||te<-1e-4||F+te>1.0001)continue;let he=J[2]+Fe*F+se*te;if(w[Te]>he)continue;w[Te]=he;let Ce=(J[3]+k*F+ie*te)*(Ie-1.001),ze=(J[4]+de*F+we*te)*(Ze-1.001),Ge=Ce|0,We=ze|0,Qe=Ce-Ge,je=ze-We,Xt=4*(We*Ie+Ge),vt=Te*4,kt=J[5]+De*F+Ne*te;for(let ft=0;ft<3;ft++){let Et=Xt+ft,Yt=Et+Ie*4;X[vt+ft]=((ge[Et]*(1-Qe)+ge[Et+4]*Qe)*(1-je)+(ge[Yt]*(1-Qe)+ge[Yt+4]*Qe)*je)*kt}X[vt+3]=255}}}function Q(){if(!E||!A)return;let J=I===1,ae=E.aspect,B=b(J?Z:Z/.53),j=J?1:b((Z-.5)/.5),ve=(1-B)*x,Me=(1-j)*x,Ae=g(x*Z),Ee=(-.047*(1-B)+.018*g(x*j))*(J?-.78:1),Pe=-ae*.5*(1-B),_e=-.5*(1-j),me=H(A*.79/ae,R*.8/(J?2:1),N*560),He=H(A*.9/(2*ae),R*.9/2,N*595);D=L/((1-B)/me+B/He),Y=[_(0,D*ae*(1+B)*.5-A*.42),_(0,D*(1+j)*.5-R*.42)],U=M(U,-Y[0],Y[0]),P=M(P,-Y[1],Y[1]);let Se=A/2+U,ye=R/2+P,xe=72,ge=J?34:64,X=[],ue=g(Ee),be=T(Ee),Ie=(se,k)=>se*(xe+1)+k;function Ze(se,k,ie,de){if(se<=0)return[se,0,0];let we=de*k,De=H(k,se/de),Ne=_(0,se-we),Ve=.035*g(k)*g(x*Ne/ie);return[de*g(De)+Ne*T(De)-Ve*g(De),de*(1-T(De))+Ne*g(De)+Ve*T(De),De]}let Fe=[];for(let se=0;se<=xe;se++){let k=2*se/xe-1,ie=ae*k*(.26+.74*y(k)),de=ve+.095*g(ve)*(1-y(k));Fe.push([ie,...Ze(ie,de,ae,J?.008:.009)])}for(let se=0;se<=ge;se++){let k=2*se/ge-1,ie=J?k:k*(.3+.7*y(k)),[de,we]=Ze(ie,Me,1,.003);for(let De=0;De<=xe;De++){let[Ne,Ve,F,te]=Fe[De],fe=(Ne/ae+1)/2,Te=(ie+1)/2,he=Ve-g(te)*we,Ce=de,ze=F+T(te)*we,Ge=v(-y(Ne)*24),We=J?0:v(-y(ie)*23),Qe=.014*(.32*g(6*he+Ce)+.38*g(5*Ce-he)+.25*g(4*Ce+he*4))*(.3+.7*Z);ze+=Qe+.011*(1-Ge)*B+.009*(1-We)*j+.012*(he*he+Ce*Ce)*Z+.007*g(3*he-2*Ce)+.006*he;let je=.09*Ae,Xt=he-Pe-.085*ze,vt=Ce-_e-.058*ze,kt=Se+D*(Xt*be-vt*ue),ft=ye+D*(Xt*ue+vt*be),Et=1-(J?.135:.065)*Ge*B-.07*We*j+.019*g(Ce*14+he*3)*Z;J&&(Et-=.06*v(-y(Ne)*7)*B),X.push([kt,ft,ze,fe,Te,Et,kt+D*(je+ze*.24),ft+D*(je+ze*.34)])}}for(let se=0;se<=ge;se++)for(let k=0;k<=xe;k++){let ie=X[Ie(se,k)],de=X[Ie(se,_(0,k-1))],we=X[Ie(se,H(xe,k+1))],De=X[Ie(_(se-1,0),k)],Ne=X[Ie(H(se+1,ge),k)],Ve=we[0]-de[0],F=we[1]-de[1],te=(we[2]-de[2])*D,fe=Ne[0]-De[0],Te=Ne[1]-De[1],he=(Ne[2]-De[2])*D,Ce=F*he-te*Te,ze=te*fe-Ve*he,Ge=Ve*Te-F*fe,We=S(Ce,ze,Ge)||1,Qe=(-Ce*.42-ze*.55+Ge*.72)*(Ge<0?-1:1)/We;ie[5]*=M(.53+.64*Qe,.58,1.08)}w.fill(-20),C.data.fill(0),m.clearRect(0,0,p.width,p.height),m.fillStyle="#342c36";for(let se=0;se<ge;se++)for(let k=0;k<xe;k++){let ie=Ie(se,k),de=X[ie],we=X[ie+1],De=X[ie+xe+1],Ne=X[ie+xe+2];ee(de,we,De),ee(De,we,Ne)}for(let se=0;se<4;se++){let k=se%2*xe/2,ie=(se>>1)*ge/2;m.beginPath();let de=(we,De)=>{let Ne=X[Ie(De,we)];m.lineTo(Ne[6]/3,Ne[7]/3)};for(let we=0;we<=xe/2;we++)de(k+we,ie);for(let we=1;we<=ge/2;we++)de(k+xe/2,ie+we);for(let we=xe/2-1;we>=0;we--)de(k+we,ie+ge/2);for(let we=ge/2-1;we>0;we--)de(k,ie+we);m.closePath(),m.fill()}h.clearRect(0,0,A,R);for(let[se,k,ie,de]of[[.018,.037,.051,.22],[.005,.011,.012,.21]])h.save(),h.globalAlpha=de,h.filter="blur("+_(1,D*(ie+Ae*.05))+"px)",h.drawImage(p,D*se,D*k,A,R),h.restore();f.putImageData(C,0,0),h.drawImage(u,0,_(1,D*(J?.008:.006)*(1-.75*Z))),h.globalCompositeOperation="source-atop",h.fillStyle="rgba(52,36,30,0.43)",h.fillRect(0,0,A,R),h.globalCompositeOperation="source-over",h.drawImage(u,0,0)}function ce(){r.getElementById("chapters").hidden=I!==1||!z;let J=z?"たたむ":"ひらく";I===1&&z&&(J="閉じる"),c.querySelector("span").textContent=J,a.setAttribute("aria-label",d[I]+"を"+J),c.disabled=!E,o("notice").textContent=E?I===2?"三面図の見本です。寸法・色番号は仮の値です。":L>1?"ドラッグして移動":z?"タップして拡大できます":I===1?"アバターの行動規定　・　本文は準備中です":"タップしてひらく":"印刷物を準備しています",o("small").disabled=L<=1,o("large").disabled=L>=4.5,a.style.cursor=L>1?"grab":z?"zoom-in":"pointer"}function le(J){G||(G=J),Z+=Math.sign(z-Z)*H(y(z-Z),H(150,J-G)/(I===1?1150:2e3)),G=J,Z!==z?(Q(),q=requestAnimationFrame(le)):(q=0,G=0,$(),ce())}function O(){if(E){if(z=1-z,L=1,U=P=0,ce(),re.matches){cancelAnimationFrame(q),q=G=0,Z=z,$();return}q||($(!0),q=requestAnimationFrame(le))}}async function W(J){oe.clear(),pe=!0;let ae=++K;I=J,E=null,l.forEach((j,ve)=>j.setAttribute("aria-pressed",ve===J)),cancelAnimationFrame(q),q=G=0,Z=z=U=P=0,L=1,$(),ce();let B=await s(J);t.aborted||ae!==K||(E=B,Q(),ce())}function ne(J,ae=0,B=0){let j=M(L*J,1,4.5);U=ae-(ae-U)*j/L,P=B-(B-P)*j/L,L=j,j===1&&(U=P=0),ce(),Q()}let oe=new Map,pe=!1,ke=()=>{let[J,ae]=[...oe.values()];return S(J.x-ae.x,J.y-ae.y)};a.onpointerdown=J=>{a.setPointerCapture(J.pointerId),oe.size||(pe=!1),oe.set(J.pointerId,{x:J.clientX,y:J.clientY}),oe.size>1&&(pe=!0)},a.onpointermove=J=>{let ae=oe.get(J.pointerId);if(!ae)return;let B=J.clientX-ae.x,j=J.clientY-ae.y;if(!pe&&S(B,j)<5)return;pe=!0;let ve=oe.size===2?ke():0;if(ae.x=J.clientX,ae.y=J.clientY,ve){ne(ke()/ve);return}L>1&&(U+=B*N,P+=j*N,Q())},a.onpointercancel=J=>{pe=!0,oe.delete(J.pointerId)},a.onpointerup=J=>{oe.has(J.pointerId)&&(oe.delete(J.pointerId),!(pe||oe.size)&&(!z||q?O():L>1?ne(1/L):ne(2.35,J.offsetX*N-A/2,J.offsetY*N-R/2)))},a.onwheel=J=>{J.preventDefault(),ne(Math.exp(-J.deltaY*.002),J.offsetX*N-A/2,J.offsetY*N-R/2)},a.onkeydown=J=>{["Enter"," "].includes(J.key)&&(J.preventDefault(),O())},c.onclick=O,o("large").onclick=()=>ne(1.55),o("small").onclick=()=>ne(1/1.55),l.forEach((J,ae)=>J.onclick=()=>{ae!==I&&W(ae).catch(n)}),window.addEventListener("resize",()=>{U=P=0,$()},{signal:t}),t.addEventListener("abort",()=>{K++,cancelAnimationFrame(q),E=C=w=null}),$(),await i(),!t.aborted&&(await W(e),!t.aborted&&I===e&&!z&&requestAnimationFrame(()=>{!t.aborted&&I===e&&!z&&O()}))}var hc=[];async function Vd(r){let{ready:e,printing:t}=wo();await e();let n=[...r.querySelectorAll("canvas")];for(let i=0;i<n.length;i++){let s=n[i];if(!r.open||!s.isConnected)return;if(i===3){let o=new Image;o.src=new URL("../reference-r01/device.svg",import.meta.url),await o.decode();let a=s.getContext("2d");a.translate(240,240),a.rotate(.045),a.fillStyle="#d7eaf5",a.fillRect(-197,-170,394,340),a.strokeStyle="#1d436d",a.lineWidth=3,a.strokeRect(-185,-158,370,316),a.fillStyle="#1d436d",a.font="bold 32px sans-serif",a.fillText("PostPet   技術仕様書",-156,-102),a.drawImage(o,-153,-90,306,230);continue}if(!hc[i]){let o=await t(i,!0),a=o,h=document.createElement("canvas");h.width=480,h.height=480;let c=h.getContext("2d");c.imageSmoothingQuality="high",c.translate(240,240),c.rotate([-.08,.06,-.045][i]),c.scale(-1,1);let l=[409,273,411][i],d=[369,358,231][i];for(let u=3;u>=0;u--)c.fillStyle=u%2?"#b4a69e":"#f3eee1",c.fillRect(-l/2-u,-d/2+4*u,l,d);c.drawImage(o,a.width/2,0,a.width/2,i===1?a.height:a.height/2,-l/2,-d/2,l,d),hc[i]=h}s.getContext("2d").drawImage(hc[i],0,0)}}var Fr={id:"PP-TR-001",revision:"01",date:"2026.12.30",chapters:[["01","設計と運用","分担","ChatGPT が設計し、3Dモデルを作る。","Nebula が移植し、実機で確かめる。","結果を受けて ChatGPT が検収する。"],["02","ペットの役目","設計","本人の言葉とペットの感想を分ける。","管理者とペットの権限も分ける。","部屋のしぐさで既読を決めない。"],["03","手紙と作品","試作","一つの出来事を、一通にまとめる。","写真が遅れても手紙を先に届ける。","届いた写真は同じ一通に添える。"],["04","居場所と訪問","設計","一人一室。ペットの居場所は一つ。","留守中の部屋には置き手紙を残す。","訪問先は許可された人にだけ示す。"],["05","行動前の確認","設計","共有の許可、本人の設定、行動規定。","順番に確かめ、一つでも禁止なら止める。","確認できない間も自動では動かない。"],["06","改訂と検査","運用","変更した項目と戻し方を版ごとに残す。","適用と動作確認は別々に記録する。","未確認の項目は次の検査に引き継ぐ。"]]};function Gd(r,e){let t=v=>r.getElementById(v),n=t("tray"),i=t("strip"),s=t("mode"),o=t("fold"),a=()=>{let v=document.createElement("section");return i.append(v),v},h=a();h.innerHTML='<div class="head">PostPet <small>TECHNICAL<br>REFERENCE</small></div><h1>技術仕様書</h1><img src="../reference-r01/device.svg" alt="架空の通信端末の分解イメージ"><div class="imprint"></div>',h.lastChild.textContent=Fr.id+"　 REV."+Fr.revision+"　 /　"+Fr.date;for(let v=0;v<3;v++){let y=a();for(let[_,S,M,...b]of Fr.chapters.slice(v*2,v*2+2)){let E=document.createElement("article");for(let[w,C]of[["small",M],["h2",_+"　"+S],...b.map(A=>["p",A])]){let A=document.createElement(w);A.textContent=C,E.append(A)}y.append(E)}let H=document.createElement("div");H.className="diagram";for(let _ of[["設計","移植","検収"],["自室","訪問","帰宅"],["許可","設定","規定"]][v]){let S=document.createElement("span");S.textContent=_,H.append(S)}y.children[0].after(H)}let c=0,l=0,d=!1,u=0,f=0,p=[...i.children],m=matchMedia("(prefers-reduced-motion:reduce)");function x(){let v=n.clientWidth,y=n.clientHeight,H=c*c*(3-2*c),_=(1-H)*Math.PI*.499+H*.06,S=Math.cos(_),M=Math.sin(_),b=Math.min((v-30)/(420*(1+3*S)),(y-28)/510,1.22);i.style.transform="translate(-50%,-50%) scale("+b+")",i.style.width=(1+3*S)*420+"px",p.forEach((E,w)=>{let C=w?w%2?-_:_:0,A=w?(1+(w-1)*S)*420:0,R=w&&!(w%2)?420*M:0;E.style.transform="translate3d("+A+"px,0,"+(R-w*.05)+"px) rotateY("+C+"rad)",E.style.filter="brightness("+(1+(w%2?-.31:.08)*Math.sin(Math.abs(C)))+")",E.style.visibility=w&&c===0?"hidden":"visible"}),o.textContent=l?"たたむ":"ひらく",s.textContent=d?"全体":"拡大",t("hint").textContent=d?"上下にスクロールして読めます":l?"タップして拡大　・　全6章":"PP-TR-001　／　技術仕様書"}function g(v){f||(f=v),c+=Math.sign(l-c)*Math.min(Math.abs(l-c),(v-f)/1450),f=v,x(),l!==c?u=requestAnimationFrame(g):u=f=0}function T(v){d=!1,n.classList.remove("read"),l=v,m.matches?(c=v,x()):u||(u=requestAnimationFrame(g))}o.onclick=()=>T(1-l),s.onclick=()=>{cancelAnimationFrame(u),u=f=0,l=c=1,d=!d,n.classList.toggle("read",d),n.scrollTop=0,x()},i.onclick=()=>{l?d||s.click():T(1)},window.addEventListener("resize",x,{signal:e}),e.addEventListener("abort",()=>cancelAnimationFrame(u)),x(),requestAnimationFrame(()=>{e.aborted||T(1)})}var qd=`<header><a href="settings.html" aria-label="設定に戻る"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><img src="../muse-v16/postpet-b.webp" alt="PostPet"><span>付属品</span><div class="tools">
<button id="small" aria-label="縮小" disabled><svg viewBox="0 0 24 24"><path d="M6 12H18"/></svg></button>
<button id="large" aria-label="拡大"><svg viewBox="0 0 24 24"><path d="M6 12H18M12 6v12"/></svg></button></div></header>
<main><canvas id="stage" role="button" tabindex="0" aria-label="取扱説明書をひらく"></canvas></main>
<footer>
<div id="notice" aria-live="polite">印刷物を準備しています</div>
<button id="fold" disabled><svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/></svg><span>ひらく</span></button>
<nav aria-label="付属品"><button aria-pressed="true">取扱説明書</button><button aria-pressed="false">行動規定</button><button aria-pressed="false">設定資料</button></nav>
</footer>
`;var Wd=`<header><a href="../paper/settings.html">‹　設定</a><strong>技術仕様書</strong><button id="mode">拡大</button></header>
<main id="tray"><div id="strip"></div></main>
<footer><span id="hint" aria-live="polite"></span><button id="fold">ひらく</button><a class="sample" href="states.html">設定と下書きの動作見本　›</a></footer>
`;var Xd=`:root{color:#172d4b;background:#f1f3f6;--raised:inset 1px 1px 1px #fff,inset -1px -1px 1.5px #bcc5d24d,0 2px 3px #8492ab24,4px 7px 13px #6c7c9929,-5px -6px 12px #fff;--inlet:inset 2px 3px 6px #52607c30,inset -2px -2px 5px #fff}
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
`;var Yd=`*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:#183555;font:15px "LINE Seed JP",sans-serif;display:grid;grid-template-rows:auto 1fr auto;height:100dvh}header,footer{padding:18px 5vw;display:flex;justify-content:space-between;align-items:center}a,button{color:inherit;text-decoration:none;font:inherit;font-weight:700}button,header a{border:1px solid #fff;background:#f8f9fb;border-radius:30px;min-width:78px;padding:11px 16px;box-shadow:-4px -4px 9px white,3px 4px 8px #20375026;cursor:pointer}main{min-height:0;position:relative;overflow:clip;background:radial-gradient(ellipse,#fff,transparent 75%)}#strip{position:absolute;top:50%;left:50%;height:510px;transform-style:preserve-3d;cursor:zoom-in}section{position:absolute;transform-origin:left center;width:420px;height:510px;padding:38px 27px 27px;background-color:#dfedf4;color:#14385e;background-image:linear-gradient(90deg,#04234120,transparent 3%,transparent 97%,#fff7),linear-gradient(#7aacc124 1px,transparent 1px),linear-gradient(90deg,#7aacc124 1px,transparent 1px);background-size:100% 100%,14px 14px,14px 14px;box-shadow:0 3px 2px #36577944,3px 13px 23px -9px #213e5d54;display:flex;flex-direction:column;justify-content:space-between}section:before{content:"";position:absolute;inset:13px;border:1.3px solid #27486a;outline:1px solid #6587a3;outline-offset:3px;pointer-events:none}.head,.imprint,small{font:bold 14px monospace;letter-spacing:.04em}.head{font:bold 39px Arial;letter-spacing:-2px;line-height:.9}.head small,article small{float:right;letter-spacing:.07em;border:1px solid;padding:4px 9px}h1{font-size:36px;letter-spacing:.08em;margin:4px 0 0}section img{width:100%;height:283px}.imprint{padding-top:10px;border-top:1px solid}h2{font-size:23px;margin:0 0 14px;padding-bottom:9px;border-bottom:2px solid}p{font-size:16px;line-height:1.7;margin:0}.diagram{display:flex;align-items:center;justify-content:space-between;margin:12px 0}.diagram span{font-size:15px;border:1px solid;padding:7px 19px;position:relative}.diagram span+span:before{content:"⟶";position:absolute;left:-51px;top:0;font-size:24px}footer{flex-direction:column;gap:14px;padding-bottom:max(16px,env(safe-area-inset-bottom))}#hint,.sample{color:#536a81;font-size:13px}#fold{min-width:168px;background:#e1f2fe;color:#135882}main.read{overflow-y:auto}.read #strip{position:static;transform:none!important;display:grid;gap:20px;height:auto;width:min(100% - 32px,510px)!important;margin:15px auto 24px;cursor:auto}.read section{width:100%;height:auto;position:relative;transform:none!important;filter:none!important;gap:14px}.read section img{height:auto}.read .head{font-size:28px}.read .diagram span{padding:8px 12px}.read .diagram span+span:before{display:none}.read .diagram:before{content:"";position:absolute;left:40px;right:40px;height:1px;background:currentColor}.read .diagram span{background:#e1eff7}.read h2{font-size:19px}.read article small{font-size:12px}@media(max-height:490px){header,footer{padding:6px 16px;flex-direction:row}#hint{display:none}}
`;var $d=`.extras-title{margin:22px 2px 10px;font-size:15px;letter-spacing:.055em;color:var(--print)}
.extras{display:flex;align-items:stretch;justify-content:space-between;gap:7px;background:var(--matte);box-shadow:var(--card);border-radius:22px;padding:12px 9px 17px}
.sample{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;color:var(--print);font-size:13px;text-decoration:none}
.sample span{display:block;width:100%}
.sample canvas{width:100%;height:auto;display:block;filter:drop-shadow(1px 3px 3px #21284036);transition:transform .24s}
.sample:hover canvas,.sample:focus-visible canvas{transform:translateY(-4px)}
.sample b{margin-top:5px}
@media(max-width:360px){.sample{font-size:12px}.extras{padding:8px 5px 13px}}
.extras{display:grid;grid-template-columns:1fr 1fr;gap:15px 12px}.sample span{max-width:145px}.sample b{margin:0}.sample canvas{aspect-ratio:1}`;var Kd=`dialog{position:fixed;inset:0;width:100%;max-width:none;height:100dvh;max-height:none;padding:0;margin:0;border:none;color:inherit;overflow:hidden;overscroll-behavior:contain}
dialog::backdrop{background:#f1f3f6}
.page{font-family:var(--seed);overscroll-behavior:contain}
#chapters{position:absolute;right:14px;bottom:calc(96px + env(safe-area-inset-bottom));min-height:44px;width:60px;font-size:13px}
#chapters[hidden]{display:none}
@media(max-height:680px){#chapters{bottom:calc(76px + env(safe-area-inset-bottom))}}
@media(orientation:landscape) and (max-height:520px){#chapters{position:static}}
@media(max-width:360px){.read section{padding:25px}.read .diagram span{padding:6px;font-size:13px}.read .head{font-size:23px}}
`;var Jd=["取扱説明書","行動規定","設定資料","技術仕様書"],jd='<h3 class="extras-title">付属品　旧版の復元</h3><p style="margin:0 2px 12px;font-size:12px;color:var(--quiet)">分析用の旧資料です。色・寸法は仮です。</p><div class="extras">'+Jd.map((r,e)=>'<button type="button" class="sample" data-insert="'+e+'" aria-haspopup="dialog"><span><canvas width="480" height="480" aria-hidden="true"></canvas></span><b>'+r+"</b></button>").join("")+"</div>",Qd=$d+".sample{gap:0;font-weight:400}@media(prefers-reduced-motion:reduce){.sample canvas{transition:none;transform:none}}";function eu(r){Vd(r).catch(()=>{for(let e of r.querySelectorAll(".sample canvas"))e.hidden=!0})}function tu(r,e){let t=Number(r.dataset.insert),n=t===3,i=document.createElement("div"),s=i.attachShadow({mode:"open"});document.body.append(i);let o=(n?Yd:Xd).replaceAll(":root",":host").replaceAll("body{",".page{").replaceAll("../muse-v16/frost-grain.svg","frost-grain.svg");s.innerHTML="<style>"+o+Kd+'</style><dialog aria-label="'+Jd[t]+'"><div class="page">'+(n?Wd:qd.replace("../muse-v16/postpet-b.webp","shop/postchi-c.webp").replace('alt="PostPet"','alt="Postchi"'))+"</div></dialog>";let a=s.querySelector("dialog"),h=s.querySelector("header a"),c=new AbortController,{signal:l}=c,d=r.closest("dialog").scrollTop;function u(p=!1){l.aborted||(c.abort(),a.close(),i.remove(),r.isConnected&&(r.closest("dialog").scrollTop=d,r.focus({preventScroll:!0}),p&&e()))}h.href="#",h.setAttribute("aria-label","設定に戻る"),h.onclick=p=>{p.preventDefault(),u()},a.oncancel=p=>{p.preventDefault(),u()},n?s.querySelector(".sample").remove():(s.querySelector("#notice").insertAdjacentHTML("afterend",'<button id="chapters" hidden>目次</button>'),s.querySelector("#chapters").onclick=()=>u(!0)),a.showModal();function f(){l.aborted||(s.getElementById("notice").textContent="紙面を読み込めませんでした。設定に戻ってもう一度お試しください。")}n?Gd(s,l):zd(s,t,l,f).catch(f)}var nu={schemaVersion:1,scope:"local-preview",precedence:["museConsent","memberSettings","avatarRules"],groups:[{id:"sharing",name:"近況と共有",rows:[{key:"calendar",label:"カレンダー",help:"予定から手紙の話題を見つけます。",default:!1},{key:"photos",label:"写真",help:"写真から話題を見つけます。手紙にはイラストを添えます。",default:!1},{key:"conversation",label:"Museとの会話",help:"会話の中から家族に伝えたい話題を探します。",default:!1}]},{id:"delivery",name:"手紙の届け方",choice:{key:"deliveryMode",default:"review",options:[{value:"manual",label:"自分で届ける",help:"自分で書き始めた手紙だけを届けます。"},{value:"review",label:"届ける前に確認",help:"Nebulaが下書きを用意し、あなたの確認を待ちます。"},{value:"auto",label:"Nebulaにおまかせ",help:"許可した範囲で、確認を待たずに手紙を届けます。"}]},rows:[{key:"autoReply",label:"自動で返事を書く",help:"届いた手紙にNebulaが自分の言葉で返事を書きます。",default:!1},{key:"autoAlbum",label:"アルバムに自動で残す",help:"手紙を部屋の本棚にあるアルバムに加えます。",default:!1}]},{id:"family",name:"家族と訪問",rows:[{key:"visits",label:"家族の訪問を受け入れる",help:"家族のアバターがあなたの部屋に遊びに来られます。",default:!1}]},{id:"alerts",name:"通知",rows:[{key:"letterAlert",label:"お手紙が届いたとき",default:!0},{key:"eventAlert",label:"イベントの締切前",default:!1},{key:"dayAlert",label:"集まりの当日",default:!0},{key:"quiet",label:"おやすみ時間",help:"この時間帯は通知音を鳴らしません。",default:!1}],times:[{key:"from",label:"開始",default:"22:00"},{key:"to",label:"終了",default:"07:00"}]}],manual:{version:null,history:[],chapters:[{id:"personality",title:"人格",topic:"性格と話し方",body:null},{id:"messages",title:"伝言",topic:"本人の言葉とペットの感想",body:null},{id:"behavior",title:"行動",topic:"手紙を届けるとき、訪問するとき",body:null},{id:"sharing",title:"共有",topic:"家族に伝えてよいこと",body:null},{id:"motion",title:"演出",topic:"部屋でのしぐさと表情",body:null}]}};var Ym={settings:"M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",back:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",exit:"M6 6l12 12M18 6 6 18",sharing:"M7 10V8a5 5 0 1 1 10 0v2M5 10h14v10H5zM12 14v2",delivery:"M2 5h20v14H2zM2 6l10 8 10-8",family:"M2 20v-1a6 5 0 0 1 12 0v1M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M15 5a3.5 3.5 0 0 1 0 7M17 14a5 5 0 0 1 5 5v1",alerts:"M4 17c3-3 2-6 2-8a6 6 0 1 1 12 0c0 2-1 5 2 8zM10 20q2 2 4 0M12 2v1",check:"M4 12l5 5L20 6",tick:"M3 11L10 18L21 5",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"},$m=r=>'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+Ym[r]+'"/></svg>',Hi=r=>{let e={post:"mail",delivery:"mail",family:"people",alerts:"bell",pen:"edit",exit:"cross",tick:"check"}[r]||r,t=ei[e];return t?'<svg class="pic" viewBox="0 0 24 24" aria-hidden="true" data-print="'+e+'">'+t+"</svg>":$m(r)},So=r=>String(r).padStart(2,"0"),To=r=>String(r??"").replace(/[<>&"']/g,e=>"&#"+e.charCodeAt(0)+";"),{groups:ri,manual:an}=nu,Km=[["Nebula","自分","nebula.png"],["モコ","家族","moco.webp"],["ソラ","家族","fox.png"],["ルナ","招待中",""]],iu="postpet.preview.panel.v1",ru=ri.find(r=>r.id==="delivery").choice.options,Jm=ri.flatMap(r=>[...r.rows,...r.times||[],...r.choice?[r.choice]:[]]),ou=r=>typeof r=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r);function su(r={}){return Object.fromEntries(Jm.map(e=>{let t=r?.[e.key],n=e.options?e.options.some(i=>i.value===t):typeof e.default=="boolean"?typeof t=="boolean":ou(t);return[e.key,n?t:e.default]}))}function au(){Hl();let r=document.createElement("button");r.className="pp-settings",r.setAttribute("aria-label","設定"),r.setAttribute("aria-haspopup","dialog"),r.innerHTML=Hi("settings"),document.querySelector("main header").append(r);let e=document.createElement("div");document.body.append(e);let t=e.attachShadow({mode:"open"});t.innerHTML="<style>"+io+Qd+'</style><dialog aria-labelledby="panelTitle"></dialog>';let n=t.querySelector("dialog"),i=su(),s=!1,o="",a=0;function h(){if(!s)try{i=su(JSON.parse(localStorage.getItem(iu)))}catch{s=!0}}function c(){try{localStorage.setItem(iu,JSON.stringify(i))}catch{s=!0}}let l=(b,E)=>'<button class="cap" data-nav="'+b+'" aria-label="'+E+'">'+Hi(b)+"</button>",d=()=>'<div class="idplate"><div class="screen"><img alt="" src="muse/mini.svg"></div><div><small>わたしの相棒</small><b>Nebula</b></div><span class="led" aria-hidden="true"></span></div>',u=b=>({sharing:ri[0].rows.filter(E=>i[E.key]).map(E=>E.label).join("・")||"すべてオフ",delivery:ru.find(E=>E.value===i.deliveryMode).label,family:i.visits?"訪問を受け入れる":"訪問はオフ",alerts:i.quiet?"おやすみ時間を設定中":ri[3].rows.some(E=>i[E.key])?"オン":"オフ"})[b];function f(){return d()+'<div class="slab menu">'+ri.map(b=>'<button data-nav="'+b.id+'">'+Hi(b.id)+"<b>"+b.name+"</b><small>"+u(b.id)+"</small>"+Hi("next")+"</button>").join("")+"</div>"+jd}function p(b){return'<div class="slab">'+b.map(E=>'<button class="toggle" type="button" role="switch" aria-checked="'+i[E.key]+'" aria-labelledby="lab-'+E.key+'" '+(E.help?'aria-describedby="help-'+E.key+'"':"")+' data-switch="'+E.key+'"><span><b id="lab-'+E.key+'">'+E.label+"</b>"+(E.help?'<small id="help-'+E.key+'">'+E.help+"</small>":"")+'</span><i aria-hidden="true"></i></button>').join("")+"</div>"}function m(b){return b.id==="sharing"?"<h3>近況を見つける場所</h3>"+p(b.rows)+'<details class="info"><summary>どこまで家族に伝わる？</summary><p>オンにした場所で、各Museに共有を許した範囲の話題だけが候補になります。ここでオフにすると、その場所から新しい話題を拾いません。</p><p>写真そのものは届けません。イラストにしても共有できる範囲は変わりません。</p><p>Museの共有ルール、わたしの設定、アバターの行動ルールの順に確認します。</p></details>'+T("delivery","手紙の届け方"):b.id==="delivery"?'<h3>近況を手紙にするとき</h3><fieldset class="slab" aria-label="配達方法">'+ru.map(E=>'<label class="option"><input type="radio" name="mode" value="'+E.value+'" '+(i.deliveryMode===E.value?"checked":"")+"><span><b>"+E.label+"</b><small>"+E.help+"</small></span></label>").join("")+'</fieldset><p class="message" role="status">'+g()+"</p>"+p(b.rows):b.id==="family"?"<h3>わたしの部屋</h3>"+p(b.rows)+'<h3>家族のメンバー</h3><div class="slab">'+Km.map(([E,w,C])=>'<div class="person">'+(C?'<img src="muse/'+C+'" alt="">':"<i>"+Hi("delivery")+"</i>")+"<b>"+E+"</b><small>"+w+"</small></div>").join("")+"</div>":"<h3>お知らせを受け取るとき</h3>"+p(b.rows.slice(0,-1))+"<h3>サウンド</h3>"+p(b.rows.slice(-1))+'<div id="times" '+(i.quiet?"":"hidden")+">"+b.times.map(E=>"<label>"+E.label+'<input aria-label="'+E.label+'" type="time" value="'+i[E.key]+'" required data-time="'+E.key+'"></label>').join("")+'<small role="status">'+x()+'</small></div><div class="slab sound-controls"><button class="toggle" type="button" role="switch" aria-checked="'+Be.enabled+'" data-effects><b>操作音</b><i aria-hidden="true"></i></button><label>音量<input type="range" min="0" max="100" value="'+Be.volume+'" aria-label="操作音の音量" data-volume><output>'+Be.volume+"%</output></label></div>"}function x(){return i.from===i.to?"開始と終了は別の時刻にしてください。":i.from>i.to?"翌朝まで通知音を止めます。":"設定した時間内は通知音を止めます。"}function g(){return i.deliveryMode!=="manual"&&!ri[0].rows.some(b=>i[b.key])?"「近況と共有」がすべてオフのため、近況から手紙は作られません。":i.deliveryMode==="auto"?"自動配達は共有を許可した話題に限ります。":""}let T=(b,E)=>'<button class="jump" data-nav="'+b+'">'+E+Hi("next")+"</button>",v=b=>an.chapters.findIndex(E=>E.id===b.slice(3));function y(b){let E=v(b),w=an.chapters[E],C='<div class="imprint"><b>Postchi</b><small>'+(an.version?"Ver. "+To(an.version):"見本")+"</small></div>";return w?'<div class="sheet leaf">'+C+"<h3>第 "+So(E+1)+" 章</h3><h2>"+w.title+"</h2><p>"+w.topic+'</p><div class="lines">'+(w.body?To(w.body):"<small>本文は準備中です。</small>")+'</div><div class="folio">'+So(E+1)+" / "+So(an.chapters.length)+'</div></div><div class="pages">'+(E?T("ch-"+an.chapters[E-1].id,"前の章"):"")+T("manual","目次")+(E<an.chapters.length-1?T("ch-"+an.chapters[E+1].id,"次の章"):"")+"</div>":'<div class="sheet">'+C+"<h2>アバターの行動ルール</h2>"+an.chapters.map((A,R)=>'<button class="index" data-nav="ch-'+A.id+'"><em>'+So(R+1)+"</em><span><b>"+A.title+"</b><small>"+A.topic+"</small></span>"+Hi("next")+"</button>").join("")+(an.history.length?"<details><summary>変更履歴</summary>"+an.history.map(A=>"<p>"+To(A.date)+"　"+To(A.summary)+"</p>").join("")+"</details>":"")+'</div><p class="message">家族とMuseが同じルールを参照します。'+(an.chapters.every(A=>!A.body)?"<br>この見本には、まだ本文が入っていません。":"")+"</p>"}function H(b){let E=o,w=ri.find(R=>R.id===b);o==="menu"&&(a=n.scrollTop),o=b;let C=w?.name||(b==="menu"?"設定":"取扱説明書");n.innerHTML='<div class="bar">'+(b==="menu"?"<span></span>":l("back","戻る"))+'<h2 id="panelTitle" tabindex="-1">'+C+"</h2>"+l("exit","閉じる")+'</div><div class="content">'+(w?m(w):b==="menu"?f():y(b))+(b==="manual"||b.startsWith("ch-")?"":'<p class="disclaimer">試作版 ・ '+(s?"この画面だけに保存":"このブラウザだけに保存")+"<br>実際の共有・配達・通知は行いません。</p>")+"</div>",n.open||n.showModal(),b==="menu"&&eu(n),n.scrollTop=b==="menu"?a:0,(E&&n.querySelector(E==="manual"?'[data-insert="1"]':'[data-nav="'+E+'"]')||n.querySelector("h2")).focus({preventScroll:!0})}function _(b){document.documentElement.classList.add("pp-panel-open"),h(),a=0,H(b)}function S(){o==="menu"?n.close():H(o.startsWith("ch-")?"manual":"menu")}r.onclick=()=>_("menu"),n.addEventListener("cancel",b=>{b.preventDefault(),S()}),n.addEventListener("close",()=>{document.documentElement.classList.remove("pp-panel-open"),o="",r.focus({preventScroll:!0})}),n.oninput=b=>{b.target.hasAttribute("data-volume")&&(Be.configure(Be.enabled,b.target.valueAsNumber),n.querySelector(".sound-controls output").textContent=Be.volume+"%")},n.onclick=b=>{let E=b.target.closest("[data-insert]");if(E)return tu(E,()=>H("manual"));let w=b.target.closest("[data-effects]");if(w){Be.configure(!Be.enabled,Be.volume),w.setAttribute("aria-checked",String(Be.enabled)),Be.enabled&&Be.toggle(!0);return}let C=b.target.closest("[data-nav]")?.dataset.nav;if(C==="exit")return n.close();if(C==="back")return S();if(C)return H(C);let A=b.target.closest("[data-switch]");if(A){let R=A.dataset.switch;i[R]=!i[R],A.setAttribute("aria-checked",String(i[R])),c(),Be.toggle(i[R]),R==="quiet"&&(n.querySelector("#times").hidden=!i.quiet)}},n.onchange=b=>{let E=b.target;if(E.name==="mode"&&(i.deliveryMode=E.value,n.querySelector(".message").textContent=g(),c()),E.dataset.time){let w=E.dataset.time,C=w==="from"?"to":"from";if(!ou(E.value)||E.value===i[C]){E.value=i[w],n.querySelector("#times small").textContent="開始と終了には異なる時刻を選んでください。";return}i[w]=E.value,n.querySelector("#times small").textContent=x(),c()}};let M=new URL(location.href).searchParams.get("settings");["menu","manual",...ri.map(b=>b.id)].includes(M)&&_(M)}var _t=r=>document.querySelector(r),jm=r=>Array.from(document.querySelectorAll(r)),gt=_t(".stage"),bt=_t(".room"),dc=_t(".shadow"),ir=_t("canvas"),cu=jm("header a"),ut=matchMedia("(prefers-reduced-motion:reduce)").matches;Rd(_t("#family"),_t(".bubble"),ut);Id(_t("#family"));Qm();function Qm(){let r=document.body.dataset.finish?$h(dc,ir):null,e=_t("dialog"),t=_t(".inspect"),n=_t(".turn canvas"),i=F=>Math.min(1,Math.max(0,F)),s=F=>(F=i(F),F*F*(3-2*F)),o=F=>(F%144+144)%144,a=[],h=new WeakMap,c=Gh(gt.parentElement,()=>{I=!0,ae()}),l=0,d,u=!1,f=location.hash==="#cat",p=0,m=-1e4,x=f||location.hash==="#room",g=location.hash==="#back"?72:-10,T=null,v=null,y=null,H=0,_=0,S=0,M=0,b=!0,E,w=0,C=0,A=0,R=-500,N=[],L=0,U=0,P=0,I=!0,Z=bt.querySelector(".voice"),z=bt.querySelector(".scene"),G=go(),q=[],K=null,D,Y,re="",$=-1,ee=9200,Q=-1,ce=0,le="",O=!1,W=-1,ne=Yh(gt,bt,()=>{!x&&!e.open&&(O=!0,I=!0,ae())},ut);function oe(){let F=Date.now();Y=mo(F,q,"auto",K),ne.sync(Y),le!==Y.key&&(le=Y.key,re="",$=-1,Q=-1,ee=C+9500),I=!0,ae()}let pe=yd(_t("#family"),_t(".bubble"),F=>{q=F,L=0,$=-1,oe()});setInterval(oe,3e4),document.addEventListener("visibilitychange",()=>{if(document.hidden){Ne(),ce=Date.now();return}oe(),ce&&Date.now()-ce>9e4&&Y.phase!=="late"&&G.returning(l)});let ke=()=>nd(K,Date.now()),J=["#ff75b0","#48b9bb","#8381ef","#f69a54"];r&&new MutationObserver(ae).observe(document.body,{attributes:!0,attributeFilter:["data-finish","data-cast"]});function ae(){!_&&!document.hidden&&(b||e.open||v)&&(_=requestAnimationFrame(Ve))}new IntersectionObserver(([F])=>{b=F.isIntersecting,A=0,b&&ae()},{rootMargin:"80px"}).observe(gt),document.addEventListener("visibilitychange",()=>{A=0,ae()}),md(z).then(F=>{E=F,ae()}).catch(F=>{console.error(F),bt.classList.add("static-room"),ae()});let B="neutral",j="none";function ve(){clearTimeout(D),oe();let F=Date.now(),te=K?.start>F?K.start:K?.end;Number.isFinite(te)&&te>F&&(D=setTimeout(ve,Math.min(te-F,2147483647)))}window.addEventListener("postpet:trip",F=>{K=F.detail,ve()});function Me(){m=C,ut&&setTimeout(()=>{m=-1e4,I=!0,ae()},1150),I=!0,ae()}function Ae(F,te=!1,fe=""){F===0&&te&&Me(),U=F,L++,P=C,re=te&&F===0?G.touch(C/1e3,Y):fe,$=C+(te?3350:2900),ee=C+8e3+Math.random()*5100,I=!0,ae()}function Ee(F,te=!1){let fe=(te?bt:gt).getBoundingClientRect(),Te=(F.clientX-fe.left)/fe.width,he=(F.clientY-fe.top)/fe.height,Ce=-1,ze=1.14;N.forEach((We,Qe)=>{let je=Math.hypot((Te-We.x)/We.r,(he-We.y-We.h*.62)/(We.h*1.43));je<ze&&(Ce=Qe,ze=je)});let Ge=N.targets?.find(We=>Math.hypot((We.x-Te)*1.16,We.y-he)<(We.name==="receive"?.059:.082));return te&&Ge&&(ze>.74||Ge.name==="receive")&&se?.object(Ge.name)?!0:Ge&&(ze>.74||Ge.name==="receive")&&!ut?(G.visit(Ge.name,l),Ae(0,!1,{receive:"ポストまで運んでくるにゃ！",read:"本を読もうかにゃ",stars:"お空を見てくるにゃ",check:"パソコンを見てくるにゃ"}[Ge.name]),!0):Ce>=0?(Ae(Ce,!0),!0):!1}function Pe(F,te,fe=null,Te=0,he=1,Ce=0,ze=0){let Ge=e.open;c?.sync(!!(f||se?.visitor||ke()||v||Ge&&!se?.active));let We=g*Math.PI/72,Qe=Math.cos(We),je=Math.sin(We),Xt=te?gt:Ge?_t(".turn"):gt;bt.parentNode!==Xt&&Xt.append(bt);let kt=!(E||bt.classList.contains("static-room"))||!te&&(Qe<.09||!fe||fe.hidden);if(bt.hidden=kt,kt)return;let ft=!te&&ze<.44&&!se?.active;if(bt.classList.toggle("small",ft),te)bt.style.transform="none",bt.style.borderRadius="0";else{let $t=.37333333333333335,Le=.36/3,Ke=.206/3,At=Ge?1:.95*736/852,si=Ge?.5*852/736-.5:-.025*(1-ze)+.95*Ce;bt.style.transform="translateY("+si*100+"%) rotate("+Te+"deg) scale("+At*he+") translate("+100*Le*je+"%,"+100*Ke*852/736*(1-ze)+"%) scale("+$t*Qe+","+$t+")",bt.style.borderRadius="5.8% / 6.7%"}if(!E)return;let Et=ke()&&!se?.visitor;if(Z.hidden=!!(f||Et||se?.visitor),f||Et){N=[];let $t=T?.moved||H;($t||I||F-R>32)&&(E(C/1e3,f?p:w,0,ft?368:$t?764:1120,!0,(C-m)/1e3,f?{face:B,prop:j,ride:j==="ride"}:{ride:!0}),R=F,I=!1);return}let Yt=te&&(T?.moved||H),cn=Yt?480:ft&&!Ge?368:Ge?634:Math.min(960,Math.max(720,Math.round(460*devicePixelRatio))),Ci=ft?67:33;if(I||Yt||z.width!==cn||F-R>=Ci){let $t=(C-m)/1e3,Le=G.sample(l,C/1e3,w-.69813,$t,U===0&&C<$,Y);if(Le.pet=u?1:0,ne&&Le.action==="receive"&&Le.grip>.5&&W!==Le.id&&(W=Le.id,ne.receive()),ne&&ft&&!Ge&&!v){Le.measure=!0,O&&!y&&document.body.dataset.signal&&(O=!1,ne.begin(C),$=-1,ee=C+6200);let Ke=ne.time(C);Ke>=0&&Ke<4.2&&(Le.peek=Ke,Le.say="",Ke>.65&&Ke<3.5&&(Le.face="curious"))}!u&&Le.say&&Q!==Le.id&&C>=$&&$t>2.2?(Q=Le.id,Ae(0,!1,Le.say),(Le.action==="chat"||Le.action==="hello")&&(Le.face="talk")):!u&&C>ee&&Y.phase!=="late"&&!ut&&Le.action==="walk"&&Ae(1+L%3),ut&&$<0&&(re=Y.message||pe(0),U=0,$=1/0),N=E(C/1e3,w,C<$?U:-1,cn,!1,$t,{roomClock:l,life:Le,...se?.roomOptions(),compare:!se?.visitor&&c?.state}),R=F,I=!1}if(ne&&ft&&ne.time(C)<4.2){Z.style.opacity="0";return}let gn=N[U];if(!gn)return;if(C>=$){Z.style.opacity="0",gt.removeAttribute("aria-description");return}let rr=re||pe(L);Z.textContent!==rr&&(Z.textContent=rr,gt.setAttribute("aria-description",rr));let sr=gn.front,ln=ft?gn.x:Math.max(.38,Math.min(.62,gn.x)),or=sr?Math.min(.721,gn.y+gn.h*1.96+.025):Math.max(.24,gn.y-gn.h*.72-.024);Z.classList.toggle("under",sr),Z.style.left=ln*100+"%",Z.style.top=or*100+"%",Z.style.setProperty("--tip","clamp(16px,calc(50% + "+(gn.x-ln)*100+"cqw),100% - 16px)"),Z.style.setProperty("--speaker",J[U]),Z.style.opacity=Yt?"0":"1"}function _e(F,te){let fe=new Image;fe.decoding="async",fe.onload=()=>{a[F]=fe,ae()},fe.src=te}async function me(F){let te=await fetch("spin/turn"+F+".bin");if(!te.ok)throw Error("turn "+te.status);let fe=await te.blob(),Te=new DataView(await fe.arrayBuffer());for(let he=0;he<Te.byteLength;){let Ce=Te.getUint8(he),ze=Te.getUint32(he+1,!0);if(he+=5,Ce>143||!ze||he+ze>Te.byteLength)throw Error("turn data");_e(Ce,URL.createObjectURL(fe.slice(he,he+ze,"image/webp"))),he+=ze}}async function He(){for(let F of[[0,4],[2,6],[1,3],[5,7]])await Promise.allSettled(F.map(me))}function Se(F,te){let fe=o(Math.round(te)),Te=a[fe];for(let Ce=1;!Te&&Ce<=72;Ce++)Te=a[o(fe-Ce)]||a[o(fe+Ce)];if(!Te)return!1;if(h.get(F)===Te)return!0;F.width<996&&(F.width=F.height=F===ir?1100:1320);let he=F.getContext("2d",{alpha:!1});return he.imageSmoothingQuality="high",he.drawImage(Te,0,0,F.width,F.height),h.set(F,Te),!0}let ye=new Image;ye.src="home.png";let xe=ye.decode(),ge=new WeakMap,X,ue,be=!1,Ie=!1;function Ze(F){if(X=F,H=0,T=y=null,F==="blue"&&!be){be=!0;for(let te of[134,0,72])_e(te,"spin/f"+String(te).padStart(3,"0")+".webp");He()}F==="ice"&&!Ie&&(Ie=!0,xe.then(()=>Ah(ye)).then(te=>{ue=te,k()}).catch(te=>{console.error(te),Ie=!1,X==="ice"&&Ze("blue")})),ae()}function Fe(F,te){let fe=F.parentElement,Te=!!(T||y||H||v&&te!==0),he=te*Math.PI/72,Ce=!0;if(X==="blue")ge.delete(F),Ce=Se(F,te);else{h.delete(F);let ze=ue;Ce=!!ze;let Ge=F===n?se?.cap??-1:-1,We=se?.shells.color(F===n?se.visitor:0)??"ice",Qe=F===ir||!se?.visitor,je=X+"/"+te+"/"+Te+"/"+Ge+"/"+We+"/"+rn.revision+"/"+Qe;Ce&&ge.get(F)!==je&&(ze(F,he,Te,Ge,We),ge.set(F,je)),Ce&&rn.draw(F,he,Ge,Qe,ut)}return F.hidden=!Ce,fe.classList.toggle("busy",!Ce),F}let se=typeof Ka=="function"?Ka({detail:e,canvas:ir,large:n,room:bt,stage:gt,reduced:ut,paint(){I=!0,ae()},tap:F=>Ee(F,!0),hello:()=>Ae(0,!0),turn(F){w+=F,I=!0,ae()},snap(F,te,fe){if(ue){let he=document.createElement("canvas");ue(he,0,!0,-1,se.shells.color(F)),fe.getContext("2d").drawImage(he,0,0,420,420)}else fe.getContext("2d").drawImage(n,0,0,420,420);if(!E)return;let Te=te.getContext("2d");te.width=212,te.height=183,E(C/1e3,0,-1,212,!1,10,{roomClock:l,...se.roomOptions(F)}),Te.drawImage(z,0,0,212,183),I=!0},face(F,te=!1){if(te&&!ut){y={t:performance.now(),from:g,diff:F-g,ms:890},ae();return}g=F,H=0,y=T=null,I=!0,ae()}}):null;function k(){cu.forEach((F,te)=>F.setAttribute("aria-current",te===+!x)),gt.setAttribute("aria-label",f?"ピンクの猫。左右にドラッグして回転、タップであいさつ":x?"左右にドラッグして部屋を回転、キャラをタップでお話、余白をタップで端末へ":se?"左右にドラッグして回転、タップで端末を手に取る":"左右にドラッグして回転、タップで部屋へ"),gt.classList.toggle("open",x&&!v),(x||v)&&se?.shells.close(),se?.shells.enable(!x&&!v&&X==="ice"&&!!ue),t.hidden=!!v,t.title=f?"部屋に戻る":x?"ピンクの猫を拡大":"端末を拡大",t.setAttribute("aria-label",t.title),t.classList.toggle("exit-cat",f),gt.classList.toggle("studio",f),f&&gt.removeAttribute("aria-description"),ae()}function ie(F){v||e.open||!x||(f=F,p=0,H=0,y=T=null,I=!0,m=-1e4,history.replaceState(null,"",F?"#cat":"#room"),k(),ut||bt.animate([{opacity:.2,scale:".965"},{opacity:1,scale:"1"}],{duration:275,easing:"ease-out"}))}function de(F){f&&ie(!1),!(v||x===F)&&(ne&&(O=!1,ne.cancel()),x=F,H=0,y=T=null,history.replaceState(null,"",F?"#room":"#device"),v={t:performance.now(),angle:x?o(g+72)-72:-10},k())}cu.forEach((F,te)=>F.onclick=fe=>{if(fe.preventDefault(),se?.active){se.exit(()=>de(!te));return}de(!te)}),window.addEventListener("hashchange",()=>{if(location.hash==="#cat"){x=!0,ie(!0);return}if(location.hash==="#back"){f=!1,g=72,x=!1,v=null,k(),De();return}e.open&&e.close(),de(location.hash==="#room")});function we(){if(!se||x)return de(!x);if(e.open||v)return;Ne(),ne?.cancel(),O=!1;let F=o(g+72)-72;g=F,H=0,y=T=null,se.open(F),F&&!ut?y={t:performance.now(),from:F,diff:-F,ms:890}:g=0,ae()}function De(){x||v||e.open||(H=0,y=T=null,e.showModal(),_t(".turn").focus({preventScroll:!0}),ae())}t.onclick=()=>x?ie(!f):se?we():De(),_t(".close").onclick=()=>se?.active?se.exit():e.close(),e.onclose=()=>{se?.reset(),H=0,y=T=null,location.hash==="#back"&&history.replaceState(null,"","#device"),ae()};function Ne(){clearTimeout(d),u&&(u=!1,I=!0,ae())}for(let F of[gt,_t(".turn")])F.onpointerdown=te=>{if(!(se?.active||v||!te.isPrimary||te.button!==0)){if(F.setPointerCapture(te.pointerId),H=0,y=null,x&&!f&&!ut&&N[0]&&F===gt){let fe=gt.getBoundingClientRect(),Te=N[0];Math.hypot(((te.clientX-fe.left)/fe.width-Te.x)/Te.r,((te.clientY-fe.top)/fe.height-Te.y-Te.h*.62)/Te.h)<1.09&&(d=setTimeout(()=>{!T||T.moved||T.id!==te.pointerId||(T.held=!0,u=!0,Me(),Ae(0,!1,"ごろごろ…気持ちいいにゃん"))},410))}T={id:te.pointerId,x:te.clientX,y:te.clientY,last:te.clientX,t:te.timeStamp,angle:x?(f?p:w)*72/Math.PI:g,moved:!1},ae()}},F.onpointermove=te=>{if(!T||te.pointerId!==T.id||T.held)return;let fe=te.clientX-T.x;if(Math.hypot(fe,te.clientY-T.y)>6&&(T.moved=!0),!T.moved)return;let Te=144/(Math.min(F.clientWidth,window.innerWidth)*.94);if(x){let he=(T.angle+fe*Te)*Math.PI/72;f?p=he:w=he,I=!0}else g=T.angle+fe*Te;H=Math.max(-.25,Math.min(.25,.45*H+.55*(te.clientX-T.last)*Te/Math.max(8,te.timeStamp-T.t))),T.last=te.clientX,T.t=te.timeStamp,ae()},F.onpointerup=te=>{if(!T||T.id!==te.pointerId)return;let fe=T;if(T=null,Ne(),!fe.held){if(!fe.moved&&F===gt){if(f){Me();return}if(x&&Ee(te))return;we();return}(ut||te.timeStamp-fe.t>85)&&(H=0),ae()}},F.onlostpointercapture=F.onpointercancel=()=>{Ne(),T=null,ae()},F.onkeydown=te=>{if(!se?.active){if(x&&!v){if(te.key==="ArrowLeft"||te.key==="ArrowRight"){te.preventDefault();let fe=te.key==="ArrowLeft"?-.19:.19;y=null,f?p+=fe:w+=fe,I=!0,H=0,ae()}else f&&te.key==="Escape"?ie(!1):!f&&/^[1-4]$/.test(te.key)&&Ae(+te.key-1,!0);return}!x&&!v&&["ArrowLeft","ArrowRight"].includes(te.key)&&(te.preventDefault(),y=null,g+=te.key==="ArrowLeft"?-3:3,H=0,ae())}};gt.onclick=F=>{F.detail===0&&(f?Me():we())};function Ve(F){_=0;let te=Math.min(42,Math.max(0,F-S));if(S=F,u&&(m=Math.max(m,C-590)),A&&!ut){let he=Math.min(400,F-A);C+=he;let Ce=C-m;E&&!f&&!ke()&&(l+=.001*he*(1-s(Ce/170)+s((Ce-1420)/510)))}if(A=F,x&&!v){if(!T&&H){let he=H*te*Math.PI/72;f?p+=he:w+=he,H*=Math.exp(-te*.0064),Math.abs(H)<.001&&(H=0)}Pe(F,!0),(H||y||!ut)&&ae();return}let fe=0,Te=0;if(v){let he=ut?1:i((F-v.t)/(x?1090:930)),Ce=x?he:1-he;if(Te=s(Ce/.48),g=v.angle*(1-Te),fe=s((Ce-.38)/.62),he===1&&(v=null,k(),x)){Pe(F,!0);return}}else if(y){let he=ut?1:i((F-y.t)/(y.ms??200+Math.abs(y.diff)*5.8));g=y.from+y.diff*s(he),he===1&&(y=null)}else!T&&!ut&&(g=o(g+H*te),H*=Math.exp(-te*.0054),Math.abs(H)<.001&&(H=0),e.open||(M+=te*.001));if(e.open){let he=Fe(n,g);if(se?.coversRoom)return;Pe(F,!1,he)}else{let he=Fe(ir,g),Ce=(13+1.25*Math.sin(M*1.3))*(1-Te),ze=1.12/3,Ge=1+fe*(1/(.95*736/852*ze)-1),We=.206/3,Qe=.008*Math.sin(M*1.62)*(1-Te),je=Qe-We*Ge*fe+.025*fe/.95,Xt=s((fe-.64)/.355);he.style.transform="translate(-50%,"+100*je+"%) rotate("+Ce+"deg) scale("+Ge+")",he.style.opacity=1-Xt,rn.sync(he),r&&r(X,g,Ce,Qe,1-s(fe*3),F),(!r||document.body.dataset.finish==="f")&&(dc.style.opacity=(1-s(fe*3))*(.9+.1*Math.sin(M*1.62)),dc.style.transform="scaleX("+(1-.37*Math.abs(Math.sin(g*Math.PI/72)))+")"),Pe(F,!1,he,Ce,Ge,Qe,fe),ne?.frame(C,Ce,Qe,ir.hidden?0:1-s(fe*3),N,F,g)}(v||y||H||!ut)&&ae()}Ze("ice"),k(),location.hash==="#back"&&De(),se&&location.hash==="#play"&&requestAnimationFrame(we)}Bd();au();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
