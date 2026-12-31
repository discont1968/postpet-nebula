var Ri=(()=>{for(var s=new Uint8Array(128),e=0;e<64;e++)s[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,i=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=s[t.charCodeAt(r++)],l=s[t.charCodeAt(r++)],c=s[t.charCodeAt(r++)],h=s[t.charCodeAt(r++)];i[o++]=a<<2|l>>4,i[o++]=l<<4|c>>2,i[o++]=c<<6|h}return i}})();var sr=0,rr=1,or=2,ar=3,cr=4,lr=5,hr=6,ur=7;var dr=300;var Gs=1e3,Zn=1001,Ws=1002;var lo=1006;var ho=1008;var uo=1009;var fo=1015;var po=1023;var ei=2300,Gi=2301,Vi=2302,Xs=2400,qs=2401,js=2402;var fr="",at="srgb",Ys="srgb-linear",Zs="linear",Hi="srgb";var Js=35044;var Jn=2e3,$s=2001;var Mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nd=Math.PI/180,Ea=180/Math.PI;function _i(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[e&255]+ze[e>>8&255]+"-"+ze[e>>16&15|64]+ze[e>>24&255]+"-"+ze[t&63|128]+ze[t>>8&255]+"-"+ze[t>>16&255]+ze[t>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function xe(s,e,t){return Math.max(e,Math.min(t,s))}function Ca(s,e){return(s%e+e)%e}function Is(s,e,t){return(1-t)*s+t*e}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function qe(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var K=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=m;return}if(u!==m||l!==f||c!==d||h!==p){let g=1-a,_=l*f+c*d+h*p+u*m,S=_>=0?1:-1,x=1-_*_;if(x>Number.EPSILON){let I=Math.sqrt(x),N=Math.atan2(I,_*S);g=Math.sin(g*N)/I,a=Math.sin(a*N)/I}let b=a*S;if(l=l*g+f*b,c=c*g+d*b,h=h*g+p*b,u=u*g+m*b,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this.z=xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this.z=xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ps.copy(this).projectOnVector(e),this.sub(Ps)}reflect(e){return this.sub(Ps.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ps=new A,Yr=new He,ce=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],_=i[6],S=i[1],x=i[4],b=i[7],I=i[2],N=i[5],E=i[8];return r[0]=o*m+a*S+l*I,r[3]=o*g+a*x+l*N,r[6]=o*_+a*b+l*E,r[1]=c*m+h*S+u*I,r[4]=c*g+h*x+u*N,r[7]=c*_+h*b+u*E,r[2]=f*m+d*S+p*I,r[5]=f*g+d*x+p*N,r[8]=f*_+d*b+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(i*c-h*n)*m,e[2]=(a*n-i*o)*m,e[3]=f*m,e[4]=(h*t-i*l)*m,e[5]=(i*r-a*t)*m,e[6]=d*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ls.makeScale(e,t)),this}rotate(e){return this.premultiply(Ls.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ls=new ce;function mo(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Zr={};function Qs(s){s in Zr||(Zr[s]=!0,console.warn(s))}var Jr=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$r=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ra(){let s={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Hi&&(i.r=Ct(i.r),i.g=Ct(i.g),i.b=Ct(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Hi&&(i.r=vn(i.r),i.g=vn(i.g),i.b=vn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fr?Zs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ys]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:Jr,fromXYZ:$r,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:at},outputColorSpaceConfig:{drawingBufferColorSpace:at}},[at]:{primaries:e,whitePoint:n,transfer:Hi,toXYZ:Jr,fromXYZ:$r,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:at}}}),s}var ot=Ra();function Ct(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var dn,Wi=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dn===void 0&&(dn=Ks("canvas")),dn.width=e.width,dn.height=e.height;let i=dn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=dn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ct(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ct(t[n]/255)*255):t[n]=Ct(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ia=0,Xi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ia++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ds(i[o].image)):r.push(Ds(i[o]))}else r=Ds(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ds(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wi.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pa=0,Us=new A,bn=class s extends Mn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Zn,i=Zn,r=lo,o=ho,a=po,l=uo,c=s.DEFAULT_ANISOTROPY,h=fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pa++}),this.uuid=_i(),this.name="",this.source=new Xi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Us).x}get height(){return this.source.getSize(Us).y}get depth(){return this.source.getSize(Us).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dr)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=dr;bn.DEFAULT_ANISOTROPY=1;var Wt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ft.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ft.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ft.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ft):ft.fromBufferAttribute(r,o),ft.applyMatrix4(e.matrixWorld),this.expandByPoint(ft);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ii.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ii.copy(n.boundingBox)),Ii.applyMatrix4(e.matrixWorld),this.union(Ii)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ft),ft.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),Pi.subVectors(this.max,Xn),fn.subVectors(e.a,Xn),pn.subVectors(e.b,Xn),mn.subVectors(e.c,Xn),kt.subVectors(pn,fn),Vt.subVectors(mn,pn),Qt.subVectors(fn,mn);let t=[0,-kt.z,kt.y,0,-Vt.z,Vt.y,0,-Qt.z,Qt.y,kt.z,0,-kt.x,Vt.z,0,-Vt.x,Qt.z,0,-Qt.x,-kt.y,kt.x,0,-Vt.y,Vt.x,0,-Qt.y,Qt.x,0];return!Ns(t,fn,pn,mn,Pi)||(t=[1,0,0,0,1,0,0,0,1],!Ns(t,fn,pn,mn,Pi))?!1:(Li.crossVectors(kt,Vt),t=[Li.x,Li.y,Li.z],Ns(t,fn,pn,mn,Pi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ft).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ft).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tt=[new A,new A,new A,new A,new A,new A,new A,new A],ft=new A,Ii=new Wt,fn=new A,pn=new A,mn=new A,kt=new A,Vt=new A,Qt=new A,Xn=new A,Pi=new A,Li=new A,en=new A;function Ns(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){en.fromArray(s,r);let a=i.x*Math.abs(en.x)+i.y*Math.abs(en.y)+i.z*Math.abs(en.z),l=e.dot(en),c=t.dot(en),h=n.dot(en);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var La=new Wt,qn=new A,Fs=new A,qi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):La.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qn.subVectors(e,this.center);let t=qn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qn.copy(e.center).add(Fs)),this.expandByPoint(qn.copy(e.center).sub(Fs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Ee=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,p,m,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,m,g)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,m,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/gn.setFromMatrixColumn(e,0).length(),r=1/gn.setFromMatrixColumn(e,1).length(),o=1/gn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,m=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-m*c,t[9]=-a*l,t[2]=m-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;t[0]=f+m*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=m+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;t[0]=f-m*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=m-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,m=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+m,t[1]=l*u,t[5]=m*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*h,t[4]=m-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-m*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,m=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+m,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=m*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Da,e,Ua)}lookAt(e,t,n){let i=this.elements;return $e.subVectors(e,t),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Ht.crossVectors(n,$e),Ht.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Ht.crossVectors(n,$e)),Ht.normalize(),Di.crossVectors($e,Ht),i[0]=Ht.x,i[4]=Di.x,i[8]=$e.x,i[1]=Ht.y,i[5]=Di.y,i[9]=$e.y,i[2]=Ht.z,i[6]=Di.z,i[10]=$e.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],_=n[14],S=n[3],x=n[7],b=n[11],I=n[15],N=i[0],E=i[4],v=i[8],C=i[12],T=i[1],R=i[5],z=i[9],O=i[13],V=i[2],H=i[6],Y=i[10],B=i[14],ne=i[3],D=i[7],G=i[11],J=i[15];return r[0]=o*N+a*T+l*V+c*ne,r[4]=o*E+a*R+l*H+c*D,r[8]=o*v+a*z+l*Y+c*G,r[12]=o*C+a*O+l*B+c*J,r[1]=h*N+u*T+f*V+d*ne,r[5]=h*E+u*R+f*H+d*D,r[9]=h*v+u*z+f*Y+d*G,r[13]=h*C+u*O+f*B+d*J,r[2]=p*N+m*T+g*V+_*ne,r[6]=p*E+m*R+g*H+_*D,r[10]=p*v+m*z+g*Y+_*G,r[14]=p*C+m*O+g*B+_*J,r[3]=S*N+x*T+b*V+I*ne,r[7]=S*E+x*R+b*H+I*D,r[11]=S*v+x*z+b*Y+I*G,r[15]=S*C+x*O+b*B+I*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],m=e[7],g=e[11],_=e[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+m*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+_*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],m=e[13],g=e[14],_=e[15],S=u*g*c-m*f*c+m*l*d-a*g*d-u*l*_+a*f*_,x=p*f*c-h*g*c-p*l*d+o*g*d+h*l*_-o*f*_,b=h*m*c-p*u*c+p*a*d-o*m*d-h*a*_+o*u*_,I=p*u*l-h*m*l-p*a*f+o*m*f+h*a*g-o*u*g,N=t*S+n*x+i*b+r*I;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/N;return e[0]=S*E,e[1]=(m*f*r-u*g*r-m*i*d+n*g*d+u*i*_-n*f*_)*E,e[2]=(a*g*r-m*l*r+m*i*c-n*g*c-a*i*_+n*l*_)*E,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*E,e[4]=x*E,e[5]=(h*g*r-p*f*r+p*i*d-t*g*d-h*i*_+t*f*_)*E,e[6]=(p*l*r-o*g*r-p*i*c+t*g*c+o*i*_-t*l*_)*E,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*E,e[8]=b*E,e[9]=(p*u*r-h*m*r-p*n*d+t*m*d+h*n*_-t*u*_)*E,e[10]=(o*m*r-p*a*r+p*n*c-t*m*c-o*n*_+t*a*_)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*E,e[12]=I*E,e[13]=(h*m*i-p*u*i+p*n*f-t*m*f-h*n*g+t*u*g)*E,e[14]=(p*a*i-o*m*i-p*n*l+t*m*l+o*n*g-t*a*g)*E,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,m=o*h,g=o*u,_=a*u,S=l*c,x=l*h,b=l*u,I=n.x,N=n.y,E=n.z;return i[0]=(1-(m+_))*I,i[1]=(d+b)*I,i[2]=(p-x)*I,i[3]=0,i[4]=(d-b)*N,i[5]=(1-(f+_))*N,i[6]=(g+S)*N,i[7]=0,i[8]=(p+x)*E,i[9]=(g-S)*E,i[10]=(1-(f+m))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=gn.set(i[0],i[1],i[2]).length(),o=gn.set(i[4],i[5],i[6]).length(),a=gn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],pt.copy(this);let c=1/r,h=1/o,u=1/a;return pt.elements[0]*=c,pt.elements[1]*=c,pt.elements[2]*=c,pt.elements[4]*=h,pt.elements[5]*=h,pt.elements[6]*=h,pt.elements[8]*=u,pt.elements[9]*=u,pt.elements[10]*=u,t.setFromRotationMatrix(pt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===$s)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Jn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===$s)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gn=new A,pt=new Ee,Da=new A(0,0,0),Ua=new A(1,1,1),Ht=new A,Di=new A,$e=new A,Kr=new Ee,Qr=new He,ti=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qr.setFromEuler(this),this.setFromQuaternion(Qr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Na=0,eo=new A,_n=new He,Et=new Ee,Ui=new A,jn=new A,Fa=new A,Oa=new He,to=new A(1,0,0),no=new A(0,1,0),io=new A(0,0,1),so={type:"added"},Ba={type:"removed"},xn={type:"childadded",child:null},Os={type:"childremoved",child:null},mt=class s extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Na++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new ti,n=new He,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ce}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.multiply(_n),this}rotateOnWorldAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.premultiply(_n),this}rotateX(e){return this.rotateOnAxis(to,e)}rotateY(e){return this.rotateOnAxis(no,e)}rotateZ(e){return this.rotateOnAxis(io,e)}translateOnAxis(e,t){return eo.copy(e).applyQuaternion(this.quaternion),this.position.add(eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(to,e)}translateY(e){return this.translateOnAxis(no,e)}translateZ(e){return this.translateOnAxis(io,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Et.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ui.copy(e):Ui.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Et.lookAt(jn,Ui,this.up):Et.lookAt(Ui,jn,this.up),this.quaternion.setFromRotationMatrix(Et),i&&(Et.extractRotation(i.matrixWorld),_n.setFromRotationMatrix(Et),this.quaternion.premultiply(_n.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(so),xn.child=e,this.dispatchEvent(xn),xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ba),Os.child=e,this.dispatchEvent(Os),Os.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Et.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Et.multiply(e.parent.matrixWorld)),e.applyMatrix4(Et),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(so),xn.child=e,this.dispatchEvent(xn),xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,e,Fa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,Oa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mt.DEFAULT_UP=new A(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gt={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function Bs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Ca(e,1),t=xe(t,0,1),n=xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bs(o,r,e+1/3),this.g=Bs(o,r,e),this.b=Bs(o,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=at){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=go[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}copyLinearToSRGB(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return ot.workingToColorSpace(ke.copy(this),e),Math.round(xe(ke.r*255,0,255))*65536+Math.round(xe(ke.g*255,0,255))*256+Math.round(xe(ke.b*255,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(ke.copy(this),t);let n=ke.r,i=ke.g,r=ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(ke.copy(this),t),e.r=ke.r,e.g=ke.g,e.b=ke.b,e}getStyle(e=at){ot.workingToColorSpace(ke.copy(this),e);let t=ke.r,n=ke.g,i=ke.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gt),this.setHSL(Gt.h+e,Gt.s+t,Gt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gt),e.getHSL(Ni);let n=Is(Gt.h,Ni.h,t),i=Is(Gt.s,Ni.s,t),r=Is(Gt.l,Ni.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Fe;Fe.NAMES=go;var Ie=new A,Fi=new K,za=0,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:za++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Js,this.updateRanges=[],this.gpuType=fo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fi.fromBufferAttribute(this,t),Fi.applyMatrix3(e),this.setXY(t,Fi.x,Fi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ie.fromBufferAttribute(this,t),Ie.applyMatrix3(e),this.setXYZ(t,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ie.fromBufferAttribute(this,t),Ie.applyMatrix4(e),this.setXYZ(t,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ie.fromBufferAttribute(this,t),Ie.applyNormalMatrix(e),this.setXYZ(t,Ie.x,Ie.y,Ie.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ie.fromBufferAttribute(this,t),Ie.transformDirection(e),this.setXYZ(t,Ie.x,Ie.y,Ie.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=qe(t,this.array),n=qe(n,this.array),i=qe(i,this.array),r=qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Js&&(e.usage=this.usage),e}};var Yi=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zi=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ye=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ka=0,rt=new Ee,zs=new mt,yn=new A,Ke=new Wt,Yn=new Wt,Ne=new A,je=class s extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mo(e)?Zi:Yi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rt.makeRotationFromQuaternion(e),this.applyMatrix4(rt),this}rotateX(e){return rt.makeRotationX(e),this.applyMatrix4(rt),this}rotateY(e){return rt.makeRotationY(e),this.applyMatrix4(rt),this}rotateZ(e){return rt.makeRotationZ(e),this.applyMatrix4(rt),this}translate(e,t,n){return rt.makeTranslation(e,t,n),this.applyMatrix4(rt),this}scale(e,t,n){return rt.makeScale(e,t,n),this.applyMatrix4(rt),this}lookAt(e){return zs.lookAt(e),zs.updateMatrix(),this.applyMatrix4(zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yn).negate(),this.translate(yn.x,yn.y,yn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(Ke.min,Yn.min),Ke.expandByPoint(Ne),Ne.addVectors(Ke.max,Yn.max),Ke.expandByPoint(Ne)):(Ke.expandByPoint(Yn.min),Ke.expandByPoint(Yn.max))}Ke.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ne.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ne));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ne.fromBufferAttribute(a,c),l&&(yn.fromBufferAttribute(e,c),Ne.add(yn)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new A,l[v]=new A;let c=new A,h=new A,u=new A,f=new K,d=new K,p=new K,m=new A,g=new A;function _(v,C,T){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),f.fromBufferAttribute(r,v),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(m.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[v].add(m),a[C].add(m),a[T].add(m),l[v].add(g),l[C].add(g),l[T].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,C=S.length;v<C;++v){let T=S[v],R=T.start,z=T.count;for(let O=R,V=R+z;O<V;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new A,b=new A,I=new A,N=new A;function E(v){I.fromBufferAttribute(i,v),N.copy(I);let C=a[v];x.copy(C),x.sub(I.multiplyScalar(I.dot(C))).normalize(),b.crossVectors(N,C);let R=b.dot(l[v])<0?-1:1;o.setXYZW(v,x.x,x.y,x.z,R)}for(let v=0,C=S.length;v<C;++v){let T=S[v],R=T.start,z=T.count;for(let O=R,V=R+z;O<V;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),m=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ne.fromBufferAttribute(e,t),Ne.normalize(),e.setXYZ(t,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let _=0;_<h;_++)f[p++]=c[d++]}return new Rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nn=class s extends je{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function p(m,g,_,S,x,b,I,N,E,v,C){let T=b/E,R=I/v,z=b/2,O=I/2,V=N/2,H=E+1,Y=v+1,B=0,ne=0,D=new A;for(let G=0;G<Y;G++){let J=G*R-O;for(let le=0;le<H;le++){let he=le*T-z;D[m]=he*S,D[g]=J*x,D[_]=V,c.push(D.x,D.y,D.z),D[m]=0,D[g]=0,D[_]=N>0?1:-1,h.push(D.x,D.y,D.z),u.push(le/E),u.push(1-G/v),B+=1}}for(let G=0;G<v;G++)for(let J=0;J<E;J++){let le=f+J+H*G,he=f+J+H*(G+1),_e=f+(J+1)+H*(G+1),Le=f+(J+1)+H*G;l.push(le,he,Le),l.push(he,_e,Le),ne+=6}a.addGroup(d,ne,C),d+=ne,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _o(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ge(s){let e={};for(let t=0;t<s.length;t++){let n=_o(s[t]);for(let i in n)e[i]=n[i]}return e}var sn=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ni=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}};var Sn=class s extends je{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,m=[],g=n/2,_=0;S(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(d,2));function S(){let b=new A,I=new A,N=0,E=(t-e)/n;for(let v=0;v<=r;v++){let C=[],T=v/r,R=T*(t-e)+e;for(let z=0;z<=i;z++){let O=z/i,V=O*l+a,H=Math.sin(V),Y=Math.cos(V);I.x=R*H,I.y=-T*n+g,I.z=R*Y,u.push(I.x,I.y,I.z),b.set(H,E,Y).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-T),C.push(p++)}m.push(C)}for(let v=0;v<i;v++)for(let C=0;C<r;C++){let T=m[C][v],R=m[C+1][v],z=m[C+1][v+1],O=m[C][v+1];(e>0||C!==0)&&(h.push(T,R,O),N+=3),(t>0||C!==r-1)&&(h.push(R,z,O),N+=3)}c.addGroup(_,N,0),_+=N}function x(b){let I=p,N=new K,E=new A,v=0,C=b===!0?e:t,T=b===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*T,0),f.push(0,T,0),d.push(.5,.5),p++;let R=p;for(let z=0;z<=i;z++){let V=z/i*l+a,H=Math.cos(V),Y=Math.sin(V);E.x=C*Y,E.y=g*T,E.z=C*H,u.push(E.x,E.y,E.z),f.push(0,T,0),N.x=H*.5+.5,N.y=Y*.5*T+.5,d.push(N.x,N.y),p++}for(let z=0;z<i;z++){let O=I+z,V=R+z;b===!0?h.push(V,V+1,O):h.push(V+1,V,O),v+=3}c.addGroup(_,v,b===!0?1:2),_+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class s extends Sn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new K:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,i=[],r=[],o=[],a=new A,l=new Ee;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(xe(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},An=class extends Qe{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new K){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ji=class extends An{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pr(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Oi=new A,ks=new pr,Vs=new pr,Hs=new pr,Xt=class extends Qe{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Oi.subVectors(i[0],i[1]).add(i[0]),c=Oi);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Oi.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Oi),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),ks.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,m,g),Vs.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,m,g),Hs.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,m,g)}else this.curveType==="catmullrom"&&(ks.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vs.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hs.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ks.calc(l),Vs.calc(l),Hs.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ro(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Va(s,e){let t=1-s;return t*t*e}function Ha(s,e){return 2*(1-s)*s*e}function Ga(s,e){return s*s*e}function Kn(s,e,t,n){return Va(s,e)+Ha(s,t)+Ga(s,n)}function Wa(s,e){let t=1-s;return t*t*t*e}function Xa(s,e){let t=1-s;return 3*t*t*s*e}function qa(s,e){return 3*(1-s)*s*s*e}function ja(s,e){return s*s*s*e}function Qn(s,e,t,n,i){return Wa(s,e)+Xa(s,t)+qa(s,n)+ja(s,i)}var si=class extends Qe{constructor(e=new K,t=new K,n=new K,i=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new K){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qn(e,i.x,r.x,o.x,a.x),Qn(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$i=class extends Qe{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qn(e,i.x,r.x,o.x,a.x),Qn(e,i.y,r.y,o.y,a.y),Qn(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ri=class extends Qe{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ki=class extends Qe{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oi=class extends Qe{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Kn(e,i.x,r.x,o.x),Kn(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ai=class extends Qe{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Kn(e,i.x,r.x,o.x),Kn(e,i.y,r.y,o.y),Kn(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ci=class extends Qe{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ro(a,l.x,c.x,h.x,u.x),ro(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new K().fromArray(i))}return this}},Qi=Object.freeze({__proto__:null,ArcCurve:Ji,CatmullRomCurve3:Xt,CubicBezierCurve:si,CubicBezierCurve3:$i,EllipseCurve:An,LineCurve:ri,LineCurve3:Ki,QuadraticBezierCurve:oi,QuadraticBezierCurve3:ai,SplineCurve:ci}),es=class extends Qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qi[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qi[i.type]().fromJSON(i))}return this}},li=class extends es{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ri(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new oi(this.currentPoint.clone(),new K(e,t),new K(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new si(this.currentPoint.clone(),new K(e,t),new K(n,i),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ci(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new An(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wn=class extends li{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new li().fromJSON(i))}return this}};function Ya(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=xo(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Qa(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return hi(r,o,t,a,l,c,0),o}function xo(s,e,t,n,i){let r;if(i===hc(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=oo(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=oo(o/n|0,s[o],s[o+1],r);return r&&Tn(r,r.next)&&(di(r),r=r.next),r}function rn(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Tn(t,t.next)||Te(t.prev,t,t.next)===0)){if(di(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hi(s,e,t,n,i,r,o){if(!s)return;!o&&r&&sc(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ja(s,n,i,r):Za(s)){e.push(l.i,s.i,c.i),di(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=$a(rn(s),e),hi(s,e,t,n,i,r,2)):o===2&&Ka(s,e,t,n,i,r):hi(rn(s),e,t,n,i,r,1);break}}}function Za(s){let e=s.prev,t=s,n=s.next;if(Te(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&$n(i,a,r,l,o,c,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ja(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Te(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),m=Math.max(a,l,c),g=Math.max(h,u,f),_=er(d,p,e,t,n),S=er(m,g,e,t,n),x=s.prevZ,b=s.nextZ;for(;x&&x.z>=_&&b&&b.z<=S;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&$n(a,h,l,u,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==i&&b!==o&&$n(a,h,l,u,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=_;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&$n(a,h,l,u,c,f,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=S;){if(b.x>=d&&b.x<=m&&b.y>=p&&b.y<=g&&b!==i&&b!==o&&$n(a,h,l,u,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $a(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Tn(n,i)&&vo(n,t,t.next,i)&&ui(n,i)&&ui(i,n)&&(e.push(n.i,t.i,i.i),di(t),di(t.next),t=s=i),t=t.next}while(t!==s);return rn(t)}function Ka(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ac(o,a)){let l=Mo(o,a);o=rn(o,o.next),l=rn(l,l.next),hi(o,e,t,n,i,r,0),hi(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Qa(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=xo(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(oc(c))}i.sort(ec);for(let r=0;r<i.length;r++)t=tc(i[r],t);return t}function ec(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function tc(s,e){let t=nc(s,e);if(!t)return e;let n=Mo(t,s);return rn(n,n.next),rn(t,t.next)}function nc(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Tn(s,t))return t;do{if(Tn(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yo(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ui(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ic(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ic(s,e){return Te(s.prev,s,e.prev)<0&&Te(e.next,s,s.next)<0}function sc(s,e,t,n){let i=s;do i.z===0&&(i.z=er(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,rc(i)}function rc(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function er(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function oc(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function yo(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function $n(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&yo(s,e,t,n,i,r,o,a)}function ac(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!cc(s,e)&&(ui(s,e)&&ui(e,s)&&lc(s,e)&&(Te(s.prev,s,e.prev)||Te(s,e.prev,e))||Tn(s,e)&&Te(s.prev,s,s.next)>0&&Te(e.prev,e,e.next)>0)}function Te(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Tn(s,e){return s.x===e.x&&s.y===e.y}function vo(s,e,t,n){let i=zi(Te(s,e,t)),r=zi(Te(s,e,n)),o=zi(Te(t,n,s)),a=zi(Te(t,n,e));return!!(i!==r&&o!==a||i===0&&Bi(s,t,e)||r===0&&Bi(s,n,e)||o===0&&Bi(t,s,n)||a===0&&Bi(t,e,n))}function Bi(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function zi(s){return s>0?1:s<0?-1:0}function cc(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&vo(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ui(s,e){return Te(s.prev,s,s.next)<0?Te(s,e,s.next)>=0&&Te(s,s.prev,e)>=0:Te(s,e,s.prev)<0||Te(s,s.next,e)<0}function lc(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Mo(s,e){let t=tr(s.i,s.x,s.y),n=tr(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function oo(s,e,t,n){let i=tr(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function di(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tr(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hc(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var nr=class{static triangulate(e,t,n=2){return Ya(e,t,n)}},tn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];ao(e),co(n,e);let o=e.length;t.forEach(ao);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,co(n,t[l]);let a=nr.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ao(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function co(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var fi=class s extends je{constructor(e=new wn([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ye(i,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:uc,x,b=!1,I,N,E,v;_&&(x=_.getSpacedPoints(h),b=!0,f=!1,I=_.computeFrenetFrames(h,!1),N=new A,E=new A,v=new A),f||(g=0,d=0,p=0,m=0);let C=a.extractPoints(c),T=C.shape,R=C.holes;if(!tn.isClockWise(T)){T=T.reverse();for(let y=0,w=R.length;y<w;y++){let L=R[y];tn.isClockWise(L)&&(R[y]=L.reverse())}}function O(y){let L=10000000000000001e-36,F=y[0];for(let U=1;U<=y.length;U++){let j=U%y.length,k=y[j],M=k.x-F.x,P=k.y-F.y,q=M*M+P*P,$=Math.max(Math.abs(k.x),Math.abs(k.y),Math.abs(F.x),Math.abs(F.y)),ae=L*$*$;if(q<=ae){y.splice(j,1),U--;continue}F=k}}O(T),R.forEach(O);let V=R.length,H=T;for(let y=0;y<V;y++){let w=R[y];T=T.concat(w)}function Y(y,w,L){return w||console.error("THREE.ExtrudeGeometry: vec does not exist"),y.clone().addScaledVector(w,L)}let B=T.length;function ne(y,w,L){let F,U,j,k=y.x-w.x,M=y.y-w.y,P=L.x-y.x,q=L.y-y.y,$=k*k+M*M,ae=k*q-M*P;if(Math.abs(ae)>Number.EPSILON){let Z=Math.sqrt($),ue=Math.sqrt(P*P+q*q),te=w.x-M/Z,W=w.y+k/Z,ee=L.x-q/ue,ie=L.y+P/ue,se=((ee-te)*q-(ie-W)*P)/(k*q-M*P);F=te+k*se-y.x,U=W+M*se-y.y;let re=F*F+U*U;if(re<=2)return new K(F,U);j=Math.sqrt(re/2)}else{let Z=!1;k>Number.EPSILON?P>Number.EPSILON&&(Z=!0):k<-Number.EPSILON?P<-Number.EPSILON&&(Z=!0):Math.sign(M)===Math.sign(q)&&(Z=!0),Z?(F=-M,U=k,j=Math.sqrt($)):(F=k,U=M,j=Math.sqrt($/2))}return new K(F/j,U/j)}let D=[];for(let y=0,w=H.length,L=w-1,F=y+1;y<w;y++,L++,F++)L===w&&(L=0),F===w&&(F=0),D[y]=ne(H[y],H[L],H[F]);let G=[],J,le=D.concat();for(let y=0,w=V;y<w;y++){let L=R[y];J=[];for(let F=0,U=L.length,j=U-1,k=F+1;F<U;F++,j++,k++)j===U&&(j=0),k===U&&(k=0),J[F]=ne(L[F],L[j],L[k]);G.push(J),le=le.concat(J)}let he;if(g===0)he=tn.triangulateShape(H,R);else{let y=[],w=[];for(let L=0;L<g;L++){let F=L/g,U=d*Math.cos(F*Math.PI/2),j=p*Math.sin(F*Math.PI/2)+m;for(let k=0,M=H.length;k<M;k++){let P=Y(H[k],D[k],j);Ue(P.x,P.y,-U),F===0&&y.push(P)}for(let k=0,M=V;k<M;k++){let P=R[k];J=G[k];let q=[];for(let $=0,ae=P.length;$<ae;$++){let Z=Y(P[$],J[$],j);Ue(Z.x,Z.y,-U),F===0&&q.push(Z)}F===0&&w.push(q)}}he=tn.triangulateShape(y,w)}let _e=he.length,Le=p+m;for(let y=0;y<B;y++){let w=f?Y(T[y],le[y],Le):T[y];b?(E.copy(I.normals[0]).multiplyScalar(w.x),N.copy(I.binormals[0]).multiplyScalar(w.y),v.copy(x[0]).add(E).add(N),Ue(v.x,v.y,v.z)):Ue(w.x,w.y,0)}for(let y=1;y<=h;y++)for(let w=0;w<B;w++){let L=f?Y(T[w],le[w],Le):T[w];b?(E.copy(I.normals[y]).multiplyScalar(L.x),N.copy(I.binormals[y]).multiplyScalar(L.y),v.copy(x[y]).add(E).add(N),Ue(v.x,v.y,v.z)):Ue(L.x,L.y,u/h*y)}for(let y=g-1;y>=0;y--){let w=y/g,L=d*Math.cos(w*Math.PI/2),F=p*Math.sin(w*Math.PI/2)+m;for(let U=0,j=H.length;U<j;U++){let k=Y(H[U],D[U],F);Ue(k.x,k.y,u+L)}for(let U=0,j=R.length;U<j;U++){let k=R[U];J=G[U];for(let M=0,P=k.length;M<P;M++){let q=Y(k[M],J[M],F);b?Ue(q.x,q.y+x[h-1].y,x[h-1].x+L):Ue(q.x,q.y,u+L)}}}We(),Nt();function We(){let y=i.length/3;if(f){let w=0,L=B*w;for(let F=0;F<_e;F++){let U=he[F];Be(U[2]+L,U[1]+L,U[0]+L)}w=h+g*2,L=B*w;for(let F=0;F<_e;F++){let U=he[F];Be(U[0]+L,U[1]+L,U[2]+L)}}else{for(let w=0;w<_e;w++){let L=he[w];Be(L[2],L[1],L[0])}for(let w=0;w<_e;w++){let L=he[w];Be(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}n.addGroup(y,i.length/3-y,0)}function Nt(){let y=i.length/3,w=0;Xe(H,w),w+=H.length;for(let L=0,F=R.length;L<F;L++){let U=R[L];Xe(U,w),w+=U.length}n.addGroup(y,i.length/3-y,1)}function Xe(y,w){let L=y.length;for(;--L>=0;){let F=L,U=L-1;U<0&&(U=y.length-1);for(let j=0,k=h+g*2;j<k;j++){let M=B*j,P=B*(j+1),q=w+F+M,$=w+U+M,ae=w+U+P,Z=w+F+P;bt(q,$,ae,Z)}}}function Ue(y,w,L){l.push(y),l.push(w),l.push(L)}function Be(y,w,L){Ae(y),Ae(w),Ae(L);let F=i.length/3,U=S.generateTopUV(n,i,F-3,F-2,F-1);De(U[0]),De(U[1]),De(U[2])}function bt(y,w,L,F){Ae(y),Ae(w),Ae(F),Ae(w),Ae(L),Ae(F);let U=i.length/3,j=S.generateSideWallUV(n,i,U-6,U-3,U-2,U-1);De(j[0]),De(j[1]),De(j[3]),De(j[1]),De(j[2]),De(j[3])}function Ae(y){i.push(l[y*3+0]),i.push(l[y*3+1]),i.push(l[y*3+2])}function De(y){r.push(y.x),r.push(y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dc(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qi[i.type]().fromJSON(i)),new s(n,e.options)}},uc={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new K(r,o),new K(a,l),new K(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],m=e[r*3],g=e[r*3+1],_=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new K(o,1-l),new K(c,1-u),new K(f,1-p),new K(m,1-_)]:[new K(a,1-l),new K(h,1-u),new K(d,1-p),new K(g,1-_)]}};function dc(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pi=class s extends je{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],m=[],g=[];for(let _=0;_<h;_++){let S=_*f-o;for(let x=0;x<c;x++){let b=x*u-r;p.push(b,-S,0),m.push(0,0,1),g.push(x/a),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let S=0;S<a;S++){let x=S+c*_,b=S+c*(_+1),I=S+1+c*(_+1),N=S+1+c*_;d.push(x,b,N),d.push(b,I,N)}this.setIndex(d),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(m,3)),this.setAttribute("uv",new ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var mi=class s extends je{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,f=new A,d=[],p=[],m=[],g=[];for(let _=0;_<=n;_++){let S=[],x=_/n,b=0;_===0&&o===0?b=.5/t:_===n&&l===Math.PI&&(b=-.5/t);for(let I=0;I<=t;I++){let N=I/t;u.x=-e*Math.cos(i+N*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+N*r)*Math.sin(o+x*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(N+b,1-x),S.push(c++)}h.push(S)}for(let _=0;_<n;_++)for(let S=0;S<t;S++){let x=h[_][S+1],b=h[_][S],I=h[_+1][S],N=h[_+1][S+1];(_!==0||o>0)&&d.push(x,b,N),(_!==n-1||l<Math.PI)&&d.push(b,I,N)}this.setIndex(d),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(m,3)),this.setAttribute("uv",new ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var on=class s extends je{constructor(e=new ai(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new K,h=new A,u=[],f=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(d,2));function m(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),S(),_()}function g(x){h=e.getPointAt(x/t,h);let b=o.normals[x],I=o.binormals[x];for(let N=0;N<=i;N++){let E=N/i*Math.PI*2,v=Math.sin(E),C=-Math.cos(E);l.x=C*b.x+v*I.x,l.y=C*b.y+v*I.y,l.z=C*b.z+v*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let x=1;x<=t;x++)for(let b=1;b<=i;b++){let I=(i+1)*(x-1)+(b-1),N=(i+1)*x+(b-1),E=(i+1)*x+b,v=(i+1)*(x-1)+b;p.push(I,N,v),p.push(N,E,v)}}function S(){for(let x=0;x<=t;x++)for(let b=0;b<=i;b++)c.x=x/t,c.y=b/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Qi[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ki(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function fc(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var an=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ts=class extends an{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xs,endingEnd:Xs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case qs:r=e,a=2*t-n;break;case js:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qs:o=e,l=2*n-t;break;case js:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,g=m*p,_=-f*g+2*f*m-f*p,S=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,x=(-1-d)*g+(1.5+d)*m+.5*p,b=d*g-d*m;for(let I=0;I!==a;++I)r[I]=_*o[h+I]+S*o[c+I]+x*o[l+I]+b*o[u+I];return r}},ns=class extends an{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},is=class extends an{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},et=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new is(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ts(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ei:t=this.InterpolantFactoryMethodDiscrete;break;case Gi:t=this.InterpolantFactoryMethodLinear;break;case Vi:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ei;case this.InterpolantFactoryMethodLinear:return Gi;case this.InterpolantFactoryMethodSmooth:return Vi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&fc(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vi,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=t[u+p];if(m!==t[f+p]||m!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};et.prototype.ValueTypeName="";et.prototype.TimeBufferType=Float32Array;et.prototype.ValueBufferType=Float32Array;et.prototype.DefaultInterpolation=Gi;var qt=class extends et{constructor(e,t,n){super(e,t,n)}};qt.prototype.ValueTypeName="bool";qt.prototype.ValueBufferType=Array;qt.prototype.DefaultInterpolation=ei;qt.prototype.InterpolantFactoryMethodLinear=void 0;qt.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends et{constructor(e,t,n,i){super(e,t,n,i)}};ss.prototype.ValueTypeName="color";var rs=class extends et{constructor(e,t,n,i){super(e,t,n,i)}};rs.prototype.ValueTypeName="number";var os=class extends an{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},gi=class extends et{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new os(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var jt=class extends et{constructor(e,t,n){super(e,t,n)}};jt.prototype.ValueTypeName="string";jt.prototype.ValueBufferType=Array;jt.prototype.DefaultInterpolation=ei;jt.prototype.InterpolantFactoryMethodLinear=void 0;jt.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends et{constructor(e,t,n,i){super(e,t,n,i)}};as.prototype.ValueTypeName="vector";var cs=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bo=new cs,ls=class{constructor(e){this.manager=e!==void 0?e:bo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr="\\[\\]\\.:\\/",pc=new RegExp("["+mr+"]","g"),gr="[^"+mr+"]",mc="[^"+mr.replace("\\.","")+"]",gc=/((?:WC+[\/:])*)/.source.replace("WC",gr),_c=/(WCOD+)?/.source.replace("WCOD",mc),xc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gr),yc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gr),vc=new RegExp("^"+gc+_c+xc+yc+"$"),Mc=["material","materials","bones","map"],ir=class{constructor(e,t,n){let i=n||Me.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Me=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pc,"")}static parseTrackName(e){let t=vc.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Mc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=ir;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var id=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var bc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sc=`#ifdef USE_ALPHAHASH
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
#endif`,Ac=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ec=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cc=`#ifdef USE_AOMAP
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
#endif`,Rc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ic=`#ifdef USE_BATCHING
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
#endif`,Pc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nc=`#ifdef USE_IRIDESCENCE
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
#endif`,Fc=`#ifdef USE_BUMPMAP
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
#endif`,Oc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xc=`#define PI 3.141592653589793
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
} // validated`,qc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jc=`vec3 transformedNormal = objectNormal;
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
#endif`,Yc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$c=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,el=`#ifdef USE_ENVMAP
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
#endif`,tl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nl=`#ifdef USE_ENVMAP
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
#endif`,il=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sl=`#ifdef USE_ENVMAP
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
#endif`,rl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ol=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,al=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ll=`#ifdef USE_GRADIENTMAP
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
}`,hl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ul=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fl=`uniform bool receiveShadow;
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
#endif`,pl=`#ifdef USE_ENVMAP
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
#endif`,ml=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_l=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yl=`PhysicalMaterial material;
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
#endif`,vl=`struct PhysicalMaterial {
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
}`,Ml=`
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
#endif`,bl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Al=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,El=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Il=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pl=`#if defined( USE_POINTS_UV )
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
#endif`,Ll=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ul=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ol=`#ifdef USE_MORPHTARGETS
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
#endif`,Bl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wl=`#ifdef USE_NORMALMAP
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
#endif`,Xl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ql=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$l=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ql=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,th=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ih=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oh=`float getShadowMask() {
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
}`,ah=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ch=`#ifdef USE_SKINNING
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
#endif`,lh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hh=`#ifdef USE_SKINNING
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
#endif`,uh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ph=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mh=`#ifdef USE_TRANSMISSION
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
#endif`,gh=`#ifdef USE_TRANSMISSION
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
#endif`,_h=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bh=`uniform sampler2D t2D;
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
}`,Sh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ah=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Th=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eh=`#include <common>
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
}`,Ch=`#if DEPTH_PACKING == 3200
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
}`,Rh=`#define DISTANCE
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
}`,Ih=`#define DISTANCE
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
}`,Ph=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dh=`uniform float scale;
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
}`,Uh=`uniform vec3 diffuse;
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
}`,Nh=`#include <common>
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
}`,Fh=`uniform vec3 diffuse;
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
}`,Oh=`#define LAMBERT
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
}`,Bh=`#define LAMBERT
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
}`,zh=`#define MATCAP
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
}`,kh=`#define MATCAP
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
}`,Vh=`#define NORMAL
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
}`,Hh=`#define NORMAL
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
}`,Gh=`#define PHONG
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
}`,Wh=`#define PHONG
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
}`,Xh=`#define STANDARD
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
}`,qh=`#define STANDARD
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
}`,jh=`#define TOON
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
}`,Yh=`#define TOON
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
}`,Zh=`uniform float size;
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
}`,Jh=`uniform vec3 diffuse;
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
}`,$h=`#include <common>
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
}`,Kh=`uniform vec3 color;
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
}`,Qh=`uniform float rotation;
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
}`,eu=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:bc,alphahash_pars_fragment:Sc,alphamap_fragment:Ac,alphamap_pars_fragment:wc,alphatest_fragment:Tc,alphatest_pars_fragment:Ec,aomap_fragment:Cc,aomap_pars_fragment:Rc,batching_pars_vertex:Ic,batching_vertex:Pc,begin_vertex:Lc,beginnormal_vertex:Dc,bsdfs:Uc,iridescence_fragment:Nc,bumpmap_pars_fragment:Fc,clipping_planes_fragment:Oc,clipping_planes_pars_fragment:Bc,clipping_planes_pars_vertex:zc,clipping_planes_vertex:kc,color_fragment:Vc,color_pars_fragment:Hc,color_pars_vertex:Gc,color_vertex:Wc,common:Xc,cube_uv_reflection_fragment:qc,defaultnormal_vertex:jc,displacementmap_pars_vertex:Yc,displacementmap_vertex:Zc,emissivemap_fragment:Jc,emissivemap_pars_fragment:$c,colorspace_fragment:Kc,colorspace_pars_fragment:Qc,envmap_fragment:el,envmap_common_pars_fragment:tl,envmap_pars_fragment:nl,envmap_pars_vertex:il,envmap_physical_pars_fragment:pl,envmap_vertex:sl,fog_vertex:rl,fog_pars_vertex:ol,fog_fragment:al,fog_pars_fragment:cl,gradientmap_pars_fragment:ll,lightmap_pars_fragment:hl,lights_lambert_fragment:ul,lights_lambert_pars_fragment:dl,lights_pars_begin:fl,lights_toon_fragment:ml,lights_toon_pars_fragment:gl,lights_phong_fragment:_l,lights_phong_pars_fragment:xl,lights_physical_fragment:yl,lights_physical_pars_fragment:vl,lights_fragment_begin:Ml,lights_fragment_maps:bl,lights_fragment_end:Sl,logdepthbuf_fragment:Al,logdepthbuf_pars_fragment:wl,logdepthbuf_pars_vertex:Tl,logdepthbuf_vertex:El,map_fragment:Cl,map_pars_fragment:Rl,map_particle_fragment:Il,map_particle_pars_fragment:Pl,metalnessmap_fragment:Ll,metalnessmap_pars_fragment:Dl,morphinstance_vertex:Ul,morphcolor_vertex:Nl,morphnormal_vertex:Fl,morphtarget_pars_vertex:Ol,morphtarget_vertex:Bl,normal_fragment_begin:zl,normal_fragment_maps:kl,normal_pars_fragment:Vl,normal_pars_vertex:Hl,normal_vertex:Gl,normalmap_pars_fragment:Wl,clearcoat_normal_fragment_begin:Xl,clearcoat_normal_fragment_maps:ql,clearcoat_pars_fragment:jl,iridescence_pars_fragment:Yl,opaque_fragment:Zl,packing:Jl,premultiplied_alpha_fragment:$l,project_vertex:Kl,dithering_fragment:Ql,dithering_pars_fragment:eh,roughnessmap_fragment:th,roughnessmap_pars_fragment:nh,shadowmap_pars_fragment:ih,shadowmap_pars_vertex:sh,shadowmap_vertex:rh,shadowmask_pars_fragment:oh,skinbase_vertex:ah,skinning_pars_vertex:ch,skinning_vertex:lh,skinnormal_vertex:hh,specularmap_fragment:uh,specularmap_pars_fragment:dh,tonemapping_fragment:fh,tonemapping_pars_fragment:ph,transmission_fragment:mh,transmission_pars_fragment:gh,uv_pars_fragment:_h,uv_pars_vertex:xh,uv_vertex:yh,worldpos_vertex:vh,background_vert:Mh,background_frag:bh,backgroundCube_vert:Sh,backgroundCube_frag:Ah,cube_vert:wh,cube_frag:Th,depth_vert:Eh,depth_frag:Ch,distanceRGBA_vert:Rh,distanceRGBA_frag:Ih,equirect_vert:Ph,equirect_frag:Lh,linedashed_vert:Dh,linedashed_frag:Uh,meshbasic_vert:Nh,meshbasic_frag:Fh,meshlambert_vert:Oh,meshlambert_frag:Bh,meshmatcap_vert:zh,meshmatcap_frag:kh,meshnormal_vert:Vh,meshnormal_frag:Hh,meshphong_vert:Gh,meshphong_frag:Wh,meshphysical_vert:Xh,meshphysical_frag:qh,meshtoon_vert:jh,meshtoon_frag:Yh,points_vert:Zh,points_frag:Jh,shadow_vert:$h,shadow_frag:Kh,sprite_vert:Qh,sprite_frag:eu},X={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},So={basic:{uniforms:Ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Fe(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Ge([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Ge([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Ge([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Fe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Ge([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Ge([X.points,X.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Ge([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Ge([X.common,X.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Ge([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Ge([X.sprite,X.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Ge([X.common,X.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Ge([X.lights,X.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};So.physical={uniforms:Ge([So.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var cn=(1+Math.sqrt(5))/2,En=1/cn,h2=[new A(-cn,En,0),new A(cn,En,0),new A(-En,0,cn),new A(En,0,cn),new A(0,cn,-En),new A(0,cn,En),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];var u2=new Float32Array(16),d2=new Float32Array(9),f2=new Float32Array(4);var p2={[sr]:rr,[or]:hr,[cr]:ur,[ar]:lr,[rr]:sr,[hr]:or,[ur]:cr,[lr]:ar};var Re=Math.PI,{sin:Q,cos:Ce,abs:Zt,pow:To}=Math,Ao=16755142,tu=16741538,hs=16770444,Yt=1060458,wo=(s,e)=>Math.sign(s)*To(Zt(s),e),Se=s=>Math.max(0,Math.min(s,1)),xi=(s,e,t,n=t)=>Math.exp(-((s/t)**2+(e/n)**2)),Cn=s=>(s=Se(s),s*s*(3-2*s));function Rn({actors:s,group:e,obj:t,shape:n,shadow:i,view:r,rot:o,box:a}){let l={};function c(M,P,q=0,$=0,ae=0){let Z=new ni;return Z.name=P,Z.position.set(q,$,ae),M.add(Z),l[P]=Z,Z}let h=c(s,"root"),u=c(h,"body"),f=c(u,"hips"),d=.00206;f.scale.setScalar(d);let p=c(f,"head",0,684,0),m=e(p,0,-684,0),g=c(f,"grip",0,289,335),_=e(g),S=e(f),x=[],b=[],I=[],N=[],E=new A,v=0;function C(M,P,q,$=.26,ae=4){return t(M,n("courier"+v++,()=>P),q,0,0,0,$,ae)}function T(M,P,q,$,ae=.7,Z=()=>0,ue=.26,te=4){let W=P.map(()=>new A),ee=P.map(re=>new A(...re)),ie=q.map(([re,fe,pe])=>{let me=ee[fe].clone().sub(ee[re]).cross(ee[pe].clone().sub(ee[re])).normalize();if(me.lengthSq())for(let ge of[re,fe,pe])W[ge].add(me);return me});W.forEach(re=>re.normalize());let se=new Map;q.forEach(([re,fe,pe,me],ge)=>{if(!ie[ge].lengthSq())return;let we=me??$;se.has(we)||se.set(we,{pos:[],n:[],shade:[]});let{pos:Ft,n:Ze,shade:tt}=se.get(we);if((M===m||M===f)&&[re,fe,pe].some(_t=>ee[_t].z>112)){let nt=function(xt,$t,Ot,St){if(!St){for(let[dt,Je]of[xt,$t,Ot])Ft.push(dt.x,dt.y,dt.z),Ze.push(Je.x,Je.y,Je.z),tt.push(Se(Z(dt.x,dt.y,dt.z)));return}let kn=(dt,Je)=>[dt[0].clone().lerp(Je[0],.5),dt[1].clone().lerp(Je[1],.5)],At=kn(xt,$t),wi=kn($t,Ot),wt=kn(Ot,xt);nt(xt,At,wt,St-1),nt($t,wi,At,St-1),nt(Ot,wt,wi,St-1),nt(At,wi,wt,St-1)},_t=[re,fe,pe].map(xt=>[ee[xt],W[xt].clone().lerp(ie[ge],ae).normalize()]);nt(..._t,3);return}for(let _t of[re,fe,pe]){let nt=W[_t].clone().lerp(ie[ge],ae).normalize();Ft.push(...P[_t]),Ze.push(...nt.toArray()),tt.push(Se(Z(...P[_t])))}});for(let[re,{pos:fe,n:pe,shade:me}]of se){let ge=new je;ge.setAttribute("position",new ye(fe,3)),ge.setAttribute("normal",new ye(pe,3)),ge.ao=me,C(M,ge,re,re===Yt?.95:ue,re===Yt?5:te)}}function R(M,P,q,$,ae,Z,ue,te){let W=P.flat(),ee=[],ie=P[0].length;for(let se=0;se<P.length-1;se++)for(let re=0;re<ie;re++){let fe=se*ie+re,pe=se*ie+(re+1)%ie,me=pe+ie,ge=fe+ie,we=ue?.(re,se);(re+se)%2?ee.push([fe,pe,me,we],[me,ge,fe,we]):ee.push([fe,pe,ge,we],[pe,me,ge,we])}T(M,W,ee,q,$,ae,Z,te)}function z(M,P,q,$=16,ae=1,Z=.72,ue,te=.25){let W=P.map(([ee,ie,se,re=0,fe=0,pe=0])=>Array.from({length:$},(me,ge)=>{let we=(ge+pe)*2*Re/$;return[re+ie*wo(Q(we),ae),ee,fe+se*wo(Ce(we),ae)]}));R(M,W,q,Z,ue,te)}function O(M,P,q,$,ae,Z,ue,te,W=12,ee=8,ie=.68,se,re=.22,fe=4){let pe=Array.from({length:ee+1},(me,ge)=>{let we=Re*(ge/ee-.5);return Array.from({length:W},(Ft,Ze)=>{let tt=(Ze+ge%2*.24)*2*Re/W;return[P+ae*Ce(we)*Q(tt),q+Z*Q(we),$+ue*Ce(we)*Ce(tt)]})});R(M,pe,te,ie,se,re,void 0,fe)}function V(M,P,q,$,ae,Z,ue,te,W,ee){let ie=new on(new Xt(P.map(re=>new A(...re))),ae,q,Z,!1),se=Array.from({length:ae+1},(re,fe)=>Array.from({length:Z},(pe,me)=>{let ge=(fe*(Z+1)+me)*3;return Array.from(ie.attributes.position.array.slice(ge,ge+3))}));R(M,se,$,ue,te,W,void 0,ee)}let H=i(h,.17,-.05,1.58,.72,.22,.002),Y=i(h,0,0,1.01,.41,.36,.004);for(let M of[H,Y])M.form.col=5457273;z(m,[[365,0,0],[382,174,166],[425,310,280,0,0,.13],[524,404,352,0,0,-.09],[644,432,377,0,0,.08],[756,407,361,0,0,-.12],[849,347,308,0,0,.16],[919,240,225],[960,126,119,0,0,-.16],[969,0,0]],Ao,16,.94,.77,(M,P,q)=>.68*Se((495-P)/108)+Se(q/120)*(.31*xi(Zt(M)-198,P-664,99,98)+.09*xi(Zt(M)-196,P-655,117,122)+.18*xi(M,P-524,96,24))+.17*xi(Zt(M)-166,P-925,120,54),.37);for(let M of[-1,1]){let P=c(p,M<0?"earL":"earR",M*175,211,0),q=e(P,-M*175,-895,0);b.push(P);let $=[],ae=[-1,-.85,-.65,-.48,-.245,0,.245,.48,.65,.85,1];for(let te=0;te<11;te++){let ee=function(ie,se){let re=Zt(ie),fe=Math.max(0,1-(re/.46)**2),pe=1-re**1.54,[me,ge,we,Ft]=[[776,169,177,121],[936,172,166,130],[998+pe*61,166,159,124],[1030+pe*99,159,153,117],[1041+(re<.5?117+26*fe:72*pe),154,146,112],[1054+pe*154,151,144,106],[1176+pe*97,142,117,84],[1276+pe*39,135,86,62],[1347+pe*12,128,55,42],[1372,125,31,25],[1388,124,0,0]][te],Ze=[1,1,.92,.72,.405,1,1,1,1,1,1][te],tt=ie*(re<.51?Ze:1);return[M*(ge+we*tt),me,18+(se?-1:1)*Ft*To(Math.max(0,1-tt*tt),.41)+(se?0:9*fe*(te<5))]},W=[];for(let ie of ae)W.push(ee(ie,!1));for(let ie of ae.slice(1,-1).reverse())W.push(ee(ie,!0));$.push(W)}R(q,$,Ao,.77,(te,W,ee)=>.35*Se((92-Zt(te))/90)*Se((1200-W)/180)+.09*Se((960-W)/60),.21,(te,W)=>W>=5?tu:W<4&&te>=3&&te<7?hs:16755400);let Z=e(m,M*193,674,339);Z.rotation.y=M*.305,I.push(Z);let ue=[];for(let te=0;te<=22;te++){let W=Re*(te/22-.5),ee=(M<0?-.29:-.54)*Ce(W),ie=[];for(let se=0;se<32;se++){let re=se<7?-Re/2+(ee+Re/2)*se/7:se<18?ee+(Re/2-ee)*(se-7)/11:Re/2+Re*(se-18)/14;ie.push([94*Ce(W)*Q(re),96*Q(W),54*Ce(W)*Ce(re)])}ue.push(ie)}R(Z,ue,hs,.035,(te,W,ee)=>.28*Se(1-ee/28),.31,te=>te<7||te>24?hs:Yt)}let B=e(m,0,535,352);V(B,[[-83,18,-7],[-74,0,-4],[-52,-10,0],[-24,-8,3],[0,9,4],[24,-8,3],[52,-10,0],[74,0,-4],[83,18,-7]],13.4,Yt,32,10,.08,()=>0,.53,5);for(let M of[-1,1])O(B,M*83,18,-7,13.5,13.5,13.5,Yt,12,9,.04,()=>0,.53,5);z(f,[[50,0,0],[63,117,101],[107,191,158],[188,230,190],[284,237,196],[359,213,169],[443,158,128],[464,0,0]],16751805,14,.94,.73,(M,P,q)=>.7*Se((P-237)/180)+.33*xi(M,P-259,193,116)*Se(q/80)+.16*Se((115-P)/48));for(let M of[-1,1]){let P=c(f,M<0?"footL":"footR",M*108,0,0);N.push(P),z(P,[[0,0,0,0,43],[6,47,89,0,62],[20,61,103,0,60],[43,67,109,0,56],[66,69,100,0,48],[88,70,85,0,20],[111,65,67,0,-1],[134,0,0]],16751037,12,.91,.69,(te,W,ee)=>Se(W/117)*.65+.31*Se(1-W/23)),i(h,M*108*d,.08,.239,.276,.69,.006).form.col=6698325;let q=c(f,M<0?"shoulderL":"shoulderR",175*M,333,38);x.push(q);let $=c(q,M<0?"pawL":"pawR",57*M,-157,30);z(q,[[-204,0,0,57*M,31],[-167,59,61,63*M,32],[-123,66,65,53*M,27],[-65,59,57,35*M,14],[-5,47,54,4*M,0],[26,0,0,0,-5]],16751552,11,.94,.71,(te,W,ee)=>.42*Se((W+75)/93)),O($,5*M,-15,7,60,56,61,16751552,11,7,.68);let ae=e(S),Z=[[153,351,57,49],[186,309,118,74],[192,285,203,81],[167,272,285,74],[127,266,344,58],[99,268,368,38],[86,267,376,0]],ue=Z.map(([te,W,ee,ie],se)=>{let[re,,fe]=Z[Math.max(0,se-1)],[pe,,me]=Z[Math.min(se+1,Z.length-1)],ge=Math.atan2(pe-re,me-fe);return Array.from({length:10},(we,Ft)=>{let Ze=Ft*Re/5;return[M*(te+ie*Ce(Ze)*Ce(ge)),W+ie*Q(Ze),ee-ie*Ce(Ze)*Q(ge)]})});R(ae,ue,16751037,.74,(te,W,ee)=>.38*Se((210-ee)/130)+.06*Se((247-W)/57))}let D=16774388,G=16775927,J=[[-141,-103,0],[141,-103,0],[141,103,0],[-141,103,0]],le=[...J,...J.map(([M,P])=>[M,P,-14])],he=[[0,1,2],[2,3,0],[6,5,4],[4,7,6]];for(let M=0;M<4;M++){let P=(M+1)%4;he.push([P,M,M+4],[P,M+4,P+4])}T(_,le,he,D,1,(M,P)=>.054+.09*Se(-P/120),.12);for(let M=0;M<6;M++){let P=82+M*2.35;T(_,[[-141,P,1+M],[0,P-114,1+M],[141,P,1+M],[141,P+3,1+M],[-141,P+3,1+M]],[[0,1,2],[0,2,3],[0,3,4]],D,1,()=>.078+M*.048,.05)}T(_,[[-141,103,10],[-140,94,10],[-4,-11,13],[4,-11,13],[140,94,10],[141,103,10],[0,102,11]],[[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6]],G,1,()=>0,.29);let _e=c(f,"tail",0,122,-139),We=[[0,17,0,0,41,42],[120,-4,-81,6,49,52],[231,5,-106,-12,56,54],[333,39,-92,-30,56,57],[412,99,-56,-49,41,59],[460,191,-5,-60,22,62],[484,303,48,-65,9,65],[493,418,89,-66,5,68],[505,515,127,-70,19,72],[532,587,164,-74,45,87],[571,623,191,-62,76,108],[617,649,213,-44,105,126],[669,665,232,-22,113,134],[724,665,248,2,125,132],[770,650,260,24,121,117],[810,626,270,30,97,87],[841,607,276,24,62,54],[861,598,279,0,0,0]].map(([M,P,q,$,ae,Z])=>Array.from({length:12},(ue,te)=>{let W=te*Re/6;return[M+$*Ce(W),P+ae*Ce(W),q+Z*Q(W)]}));R(_e,We,16354229,.69,(M,P)=>.38*Se((276-M)/160)+.08*Se((P-460)/70)*Se((620-P)/90),.26,Nt);function Nt(M,P){return P>=10?hs:16354229}let Xe=c(g,"book");for(let M of[-1,1]){let P=e(Xe,M*71,0,0);if(P.rotation.y=-M*.29,a(P,0,0,0,145,183,28,16774631,7),a(P,0,0,16,151,194,10,8485853,4),a(P,0,0,22,125,165,3,12171007,4),M===1){a(P,0,16,25,69,43,3,16775151);for(let q of[-1,1])a(P,q*17,25,28,41,6,4,15169966).rotation.z=q*.55}}a(Xe,0,0,3,19,193,39,6773416,7);let Ue=[[],[]];for(let M=0;M<2;M++)for(let P of[-1,1]){let q=e(m,P*193,670,357);q.rotation.y=P*.38;let $=M?29:-14;V(q,[[-78,0,0],[-48,$*.74,8],[0,$,12],[48,$*.74,8],[78,0,0]],13,Yt,12,8,.1,()=>0,.4,5);for(let ae of[-78,78])O(q,ae,0,0,13,13,13,Yt,9,6,.2,()=>0,.4,5);Ue[M].push(q)}let Be=c(m,"jaw",0,524,364);O(Be,0,0,0,43,43,16,Yt,16,10,.15,()=>0,.36,5);let bt=e(Be);O(bt,0,-20,14,25,12,5,16744611,14,8,.21);let Ae=c(g,"cup"),De=[];z(Ae,[[-85,0,0],[-81,83,83],[-71,98,98],[61,124,113],[75,124,113],[75,111,99],[57,109,99],[57,0,0]],10018293,18,1,.35),O(Ae,0,62,0,109,4,98,11359035),V(Ae,[[102,42,0],[158,42,0],[167,-9,0],[103,-49,0]],14,7983086,12,8,.26,()=>0,.24,4);for(let M of[-1,1])O(Ae,15*M,0,113,13,35,6,16776410);for(let M=0;M<3;M++){let P=e(Ae);O(P,0,0,0,13,16,13,16774893,7,6),De.push(P)}let y=new Map([["letter",_],["book",Xe],["cup",Ae]]),w=e(h);for(let M of[-1,1]){let P=e(w);P.rotation.z=M*Re/4,O(P,0,0,0,.052,.19,.043,16769134,8,8,.48,()=>0,.4,1)}O(w,0,0,0,.091,.091,.09,16776925,10,10,.5,()=>0,.6,1);let L=Array.from({length:5},()=>{let M=e(w);return O(M,0,0,0,.025,.025,.025,16756022,7,7,.5,()=>0,.4,1),M}),F=e(h);for(let M of[-1,1]){let P=e(F);P.rotation.z=-M*.73,O(P,M*.037,0,0,.083,.145,.066,16733845)}let U=e(Xe);a(U,70,0,-17,139,177,4,16773055,1);function j(M,P){if(y.has(M))throw Error("Duplicate prop");g.add(P),y.set(M,P)}function k(M,P,q,$,ae,Z,ue={}){let te=ue.ride,W=$||te?{face:ue.face||"neutral",prop:ue.prop||"none",speed:0,stride:0,x:0,z:0,yaw:0,headTurn:0,read:0,focus:0,action:te?"ride":"pose",grip:ue.prop&&ue.prop!=="none"?1:0,release:0,offer:0}:ue.life,{nap:ee=0,stretch:ie=0,eager:se=0,play:re=0,swat:fe=0,hop:pe=0,rest:me=0,groom:ge=0,sip:we=0,tea:Ft=0,friend:Ze=0,extra:tt=0,check:_t=0}=W,nt=W.pet||0,xt=Q(2.17*M+.21*Q(M*.71)),$t=Math.pow(Math.max(0,Ce(M*2.5+.47*Q(M*2.2))),19),Ot=ge*(.56+.42*Q(7.31*me)),St=ee*(.72+.27*Q(me*1.72)),kn=pe+.06*tt*(1+Q(M*13)),At=re*(1-W.focus);w.visible=At>.01,w.position.set(1.42*W.track||0,1.06+.57*Ce(me*2.34)+fe*.44,1.07),w.scale.setScalar(.03+At*(.96+.16*Q(M*9))),w.rotation.z=.36*Q(M*3),L.forEach((oe,ve)=>{let st=(ve*.2+M*1.32)%1;oe.position.set(.31*Q(7*ve)*st,-.42*st,.31*Ce(7*ve)*st),oe.scale.setScalar(Q(st*Re))}),F.visible=!$&&Z<1.54&&Z>.01,F.position.set(-.93+.13*Q(Z*4),1.85+Z*.66+.15*nt*Q(4*M),.69),F.scale.setScalar(Math.max(.001,Q(Re*Se(Z/1.54)))*(1+tt*.45)),De.forEach((oe,ve)=>{let st=(ve/3+M*.71)%1;oe.position.set(53*Q(ve*4+st*1.4),84+st*143,84+st*31),oe.scale.setScalar(.01+Q(st*Re))}),U.rotation.y=-Re*Cn((me-2.23)/.91),U.visible=W.read>.5&&me>2.23&&me<3.14;let{action:wi,read:wt,offer:dt,release:Je,speed:Br,stride:zr,headTurn:wa}=W,Kt=Q(Re*Se(Z/1.18))**2,kr=Q(Re*Se(Z/.54)),it=$?M*.8:M*1.8,Vr=Q(it*1.53),yt=$?.3:1,Vn=nt||Z<1.1?"happy":W.face,Hr=Vn==="curious",Ti=Vn==="sleepy",Hn=Vn==="talk",Bt=Vn==="surprise",Ei=Vn==="happy",Ta=!($&&ue.fixed)&&($?Zt(Q((M+1.3)*.933))<.067:W.blink),Gr=Ei||Ti||Ta,zt=Q(zr)*Br*(1-W.focus);h.position.set(W.x,0,W.z),h.rotation.y=W.yaw,u.position.set(.041*zt+.034*se*Q(me*7),.14*kr+.045*Zt(zt)+kn,0),f.scale.y=d*(1+($?0:.008*xt)+.072*ie-.055*ee-.06*pe),f.position.y=-.025*ee,u.rotation.z=-.049*zt;for(let oe=0;oe<2;oe++){let ve=2*oe-1;N[oe].position.z=te?142:zt*ve*97+ee*108,N[oe].position.y=te?43:ee*24+(1-W.focus)*Br*Math.max(0,ve*Ce(zr))*78,N[oe].rotation.x=te?-.62:.31*ve*zt-ee*.59,x[oe].scale.y=1+.34*ie+.22*fe,x[oe].position.z=38+74*ie+55*fe,x[oe].rotation.x=te?-1.44:.54*ve*zt+.07*Q(it+oe)-.13-1.13*ie-.89*fe-.75*_t*(.75+.25*Q(me*9+oe*Re))-(oe?1.51*ge:0)-.45*ee,x[oe].rotation.z=ve*(.05+.046*Q(it+oe)+1.05*ie+.42*se+(oe?1.03*fe+1.17*Ze+.62*ge+.66*Ot+1.75*Kt+.65*Number(Hn):.25*Kt)),I[oe].visible=!Gr,I[oe].scale.set(Bt?1.04:1,Bt?1.14:Hr&&oe===0?.9:1,1),Ue[0][oe].visible=Gr&&!Ei,Ue[1][oe].visible=Ei,b[oe].rotation.z=ve*(.03*Q(it*1.13+oe)*yt+.12*Kt-.06*Number(Bt)+.12*Number(Ti)+.21*$t*(oe?.4:1)+.13*ee+.15*ie+.16*nt-.086*fe)}p.position.y=684+5*Vr*yt-46*St+15*ie+3*xt*yt,p.rotation.set(($?0:te?-.12:-.303)+yt*.029*Q(it)+.19*wt-.2*(W.stars||0)+.26*St-.19*ie-.092*we-.17*At*Ce(me*2.34)+.18*At+.12*Ot+.047*Ze*Q(me*9)+.1*Number(Ti)+.031*Number(Hn)*Q(7*it)-.1*Kt,wa+yt*(.11-.08*ee)*Q(it*.71)+.065*wt*Q(it*1.75)+.18*ge,yt*.042*Q(it*.9)+.17*Kt+.15*Number(Hr)-.105*Number(Ti)-.19*St-.1*fe-.14*Ot+.19*nt*Q(4*M)),_e.visible=!te,_e.rotation.x=yt*(.117-.085*ee)*Q(it*1.3-.4)-.092*zt+.16*ee,_e.rotation.z=yt*.047*Q(it)+.16*Kt+.086*zt-.31*ee+.08*ie+.14*se*Q(me*6.3)+.14*fe,_e.rotation.y=.13*yt*Q(it*.72)+.14*$t+.19*At*Q(me*4)-.32*ee,B.visible=!Bt&&ie<.65,B.scale.set(Ei?1.1:1,Hn?.79:1,1),Be.visible=Bt||Hn||ie>.65,Be.position.y=Bt||ie>.65?534:504,Be.scale.set(Bt?.77:1,Bt?.94:ie>.65?ie:.37+.33*(1+Q(M*16+Q(M*5))),1),bt.visible=Hn;let Cs=W.grip>.12&&!te;for(let oe of x)oe.visible=!Cs;S.visible=Cs,g.visible=Cs;for(let[oe,ve]of y)ve.visible=oe===W.prop;let Wr=4*Vr*yt+22*Kt+28*dt+22*wt+96*we;if(S.position.y=Wr,g.position.set(0,289+Wr+Je*112+156*Q(Je*Re),335+Je*176+20*wt+103*we),g.rotation.x=-.24*Q(Je*Re)-.17*wt-.29*we,g.scale.setScalar(Math.max(.001,W.grip*(1-.48*Je)*(1-Cn((Je-.88)/.12)))),Y.scale.x=1.02-kr*.26-pe*.6+.13*ee,h.children.forEach(oe=>{oe.form?.mode===3&&(oe.visible=!te)}),W.peek!=null){let oe=W.peek,ve=Cn((oe-.12)/1.12)*(1-Cn((oe-3.01)/1.14)),st=Rs=>Math.exp(-Math.pow((oe-Rs)/.108,2)),Gn=st(1.72)+st(2.2),Xr=4.1,qr=-.82,jr=Xr*Ce(.441)-qr*Q(.441);if(h.position.lerp(new A(-jr*Q(q),qr*Ce(.441)+Xr*Q(.441)-1.45,jr*Ce(q)),ve),h.rotation.y+=Math.atan2(Q(-q-h.rotation.y),Ce(-q-h.rotation.y))*ve,h.scale.setScalar(1+ve*1.16),u.rotation.x=-.25*ve,u.position.y+=ve*(.04*Gn-.24+.028*Q(5*oe)),p.rotation.y*=1-ve,p.rotation.z+=ve*(.1+.065*Q(4*oe)),p.rotation.x+=.09*ve,Y.visible=ve<.06,ve>.28){S.visible=g.visible=!1;for(let Rs of x)Rs.visible=!0}let un=x[1],Ci=Cn((oe-.88)/.54)*(1-Cn((oe-2.42)/.52));un.rotation.x+=(-2.52+.92*Gn-un.rotation.x)*Ci,un.rotation.z+=(.88+.12*Gn-un.rotation.z)*Ci,un.position.z+=Ci*(30+25*Gn),un.scale.y+=.28*Ci+.16*Gn}else h.scale.setScalar(1),u.rotation.x=0;return W}return{scene:h,unit:d,tick:k,joints:l,attach:j,anchor(M){return E.set(0,312,0).applyMatrix4(p.matrixWorld).applyMatrix4(r),{front:o.elements[2]*h.position.x+o.elements[10]*h.position.z>.22,x:.5+E.x/M,y:.5-E.y/M*852/736,r:1.03/M,h:1.31/M}}}}var Eo=Ri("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");var _r=Ri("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");var yi=new A;function ct(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;yi.copy(e),yi[n]=0,yi.normalize();let c=.5*o/(o+a),h=1-yi.angleTo(s)/l;return Math.sign(yi[t])===1?h*c:a/(o+a)+c+c*(1-h)}var us=class s extends nn{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new A,c=new A,h=new A(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new A,g=.5/o;for(let _=0,S=0;_<u.length;_+=3,S+=2)switch(l.fromArray(u,_),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[_+0]=h.x*Math.sign(l.x)+c.x*r,u[_+1]=h.y*Math.sign(l.y)+c.y*r,u[_+2]=h.z*Math.sign(l.z)+c.z*r,f[_+0]=c.x,f[_+1]=c.y,f[_+2]=c.z,Math.floor(_/p)){case 0:m.set(1,0,0),d[S+0]=ct(m,c,"z","y",r,n),d[S+1]=1-ct(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[S+0]=1-ct(m,c,"z","y",r,n),d[S+1]=1-ct(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[S+0]=1-ct(m,c,"x","z",r,e),d[S+1]=ct(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[S+0]=1-ct(m,c,"x","z",r,e),d[S+1]=1-ct(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[S+0]=1-ct(m,c,"x","y",r,e),d[S+1]=1-ct(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[S+0]=ct(m,c,"x","y",r,e),d[S+1]=1-ct(m,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var vt=Math.PI,vi=Math.sin,Co=Math.cos,su=Math.abs,In=16775675,xr=16772538;var ru={morning:["#7b9fef","#a8dcff","#ffdcdb","#ffe69e",1,.985,.94],noon:["#4f59dd","#7da6ff","#aeceff","#ffbdf6",1,1,1],dusk:["#5146b4","#ef84ac","#ffc88d","#ff9a92",1,.86,.82],night:["#171a68","#4c48c1","#704bd4","#eea2f7",.78,.79,.99],late:["#101447","#272e8a","#4a4eac","#9064de",.56,.61,.89]};function ou(s,e){let t=ru[e],n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),r=i.createLinearGradient(80,0,400,512);t.slice(0,4).forEach((h,u)=>r.addColorStop(u/3,h)),i.fillStyle=r,i.fillRect(0,0,512,512);let o=8578,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;function l(h,u,f,d){let p=i.createRadialGradient(h,u,0,h,u,f);p.addColorStop(0,d),p.addColorStop(1,"transparent"),i.fillStyle=p,i.fillRect(h-f,u-f,2*f,2*f)}i.globalCompositeOperation="lighter";for(let h=0;h<(e==="late"?90:e==="night"?165:63);h++){let u=a()*512;l(u,396-.51*u+100*(a()+a()-1),a()*73+12,"#fa62bc20")}for(let h=0;h<560;h++){let u=512*a(),f=512*a(),d=a()*1.6;i.fillStyle="rgba(232,247,255,"+(.32+a()*.68)+")",i.beginPath(),i.arc(u,f,d,0,vt*2),i.fill(),h%29===0&&(l(u,f,17,"#e5a2ffad"),i.fillRect(u-6,f-1,12,2),i.fillRect(u-1,f-8,2,16))}i.globalCompositeOperation="source-over",i.translate(...{morning:[312,201],noon:[271,141],dusk:[284,227],night:[289,173],late:[224,155]}[e]),i.rotate(-.38);let c=i.createLinearGradient(0,-48,0,46);c.addColorStop(0,"#fff7dc"),c.addColorStop(.55,"#ffb4e3"),c.addColorStop(1,"#9870ed"),l(0,0,96,"#ffbfed99"),i.fillStyle=c,i.beginPath(),i.arc(0,0,44,0,2*vt),i.fill(),i.strokeStyle="#ffefc7",i.lineWidth=5,i.beginPath(),i.ellipse(0,0,79,16,0,-1,vt+1),i.stroke(),new Uint8Array(s.memory.buffer,s.stars(),512*512*4).set(i.getImageData(0,0,512,512).data)}async function ds(s){let{instance:e}=await WebAssembly.instantiate(WebAssembly.validate(_r)?_r:Eo),t=e.exports,n=t.memory.buffer,i=new Float32Array(n,t.matrix(),25),r=new ce,o=new Ee,a=0,l=0,c=new Float32Array(n,t.contact(),24e4),h=new Map,u=new Float32Array(n,t.geometry(),24e4*6),f=new Uint32Array(n,t.tris(),6e5);function d(y,w){if(h.has(y))return h.get(y);let L=w(),F=L.attributes.position,U=L.attributes.normal,j={v:a,n:F.count,t:l,count:L.index?.count||F.count};if(a+j.n>24e4||l+j.count>6e5)throw Error("Room geometry capacity exceeded");for(let k=0;k<F.count;k++,a++)u.set(F.array.subarray(k*3,k*3+3),a*6),u.set(U.array.subarray(k*3,k*3+3),a*6+3),L.ao&&(c[a]=L.ao[k]);if(L.index)f.set(L.index.array,l);else for(let k=0;k<j.count;k++)f[l+k]=k;return l+=j.count,h.set(y,j),j}function p(y,w=0,L=0,F=0){let U=new sn;return y.add(U),U.position.set(w,L,F),U}function m(y,w,L,F,U,j,k=.16,M=0){let P=new mt;return y.add(P),P.position.set(F,U,j),P.form={...w,col:L,gloss:k,mode:M},P}function g(y,w,L,F,U,j,k,M,P=0,q=.24){let $=P?d([U,j,k,P].join(","),()=>new us(U,j,k,1,P)):d("box",()=>new nn),ae=m(y,$,M,w,L,F,q);return P||ae.scale.set(U,j,k),ae}function _(y,w,L,F,U,j,k,M,P=.22){let q=m(y,d("egg",()=>new mi(1,20,14)),M,w,L,F,P);return q.scale.set(U,j,k),q}function S(y,w,L,F,U=.25){let j=d(JSON.stringify(w)+"r"+L,()=>new on(new Xt(w.map(k=>new A(...k))),Math.max(8,w.length*2),L,7,!1));return m(y,j,F,0,0,0,U)}function x(y,w,L,F,U,j,k,M=U){let P=m(y,d("c"+M/U,()=>new Sn(1,M/U,1,24)),k,w,L,F);return P.scale.set(U,j,U),P}let b=(y,w,L)=>{let F=Math.min(1,Math.max(0,(y-w)/(L-w)));return F*F*(3-2*F)},I=(y,w,L,F,U)=>b(y,w,L)-b(y,F,U),N=(y,w,L)=>y+Math.atan2(vi(w-y),Co(w-y))*L,E=(y,w,L,F,U,j=.4,k=.018)=>{let M=m(y,d("shadow",()=>new pi(2,2).rotateX(-vt/2)),10037113,w,k,L,j,3);return M.scale.set(F,1,U),M},v=new sn,C=new sn,T=p(v,-2.87,0,0),R=p(v,0,0,-2.87),z=p(v,-2.87,0,0),O=p(v,0,0,-2.87);z.rotation.y=vt/2,T.rotation.y=vt/2;let V=p(v);g(V,0,-.16,0,9.07,.3,9.07,16351941,.075,.8);for(let y=0;y<12;y++)for(let w=0;w<12;w++)g(V,(y-5.5)*.75,-.036,(w-5.5)*.75,.748,.073,.748,(y+w)%2?16750278:16756441,.022,.36);for(let y of[-1,1]){for(let w of[-.258,-.042])g(V,0,w,4.528*y,8.97,.019,.014,16771326),g(V,4.528*y,w,0,.014,.019,8.97,16771326);for(let w=1;w<12;w++)g(V,(w-6)*.75,-.15,4.532*y,.012,.22,.012,16767487),g(V,4.532*y,-.15,(w-6)*.75,.012,.22,.012,16767487)}function H(y,w,L,F,U,j){let k=p(y,w,L,F);g(k,0,0,0,U,U,U,j,.04,.77);for(let M of[-1,1])for(let P of[-1,1])g(k,0,M*U/2,P*U/2,U,.018,.018,16772863),g(k,M*U/2,0,P*U/2,.018,U,.018,16772863),g(k,M*U/2,P*U/2,0,.018,.018,U,16772863);return k}let Y=[[-2.3,1.91,.57],[2.18,-2.22,.62],[1.99,1.75,.51],[-1.12,2.44,.32],[-1.95,-1.85,.49],[2.44,.21,.34]].map(([y,w,L],F)=>H(C,y,-.75,w,L,F%2?15112935:11841532));g(V,0,-.42,0,4.12,.42,4.12,12355042,.09,.8);function B(y,w,L,F,U,j,k=!1){let M=p(y,w,0,0),P=Array.from({length:33},(Z,ue)=>[L*.5*Co(ue*vt/32),F+U*vi(ue*vt/32),0]),q=d("arch"+L,()=>{let Z=new je,ue=[],te=[];for(let W=0;W<P.length;W++){let[ee,ie]=P[W];if(ue.push(ee/L,-.5,0,ee/L,ie/(F+U)-.5,0),W){let se=2*W;te.push(se-2,se-1,se,se,se-1,se+1)}}return Z.setIndex(te),Z.setAttribute("position",new ye(ue,3)),Z.computeVertexNormals(),Z});m(M,q,j,0,(F+U)/2,0,.08,k?2:1).scale.set(L,F+U,1);let ae=[[L/2,.01,0],[L/2,F*.88,0],...P,[-L/2,F*.88,0],[-L/2,.01,0]];if(S(M,ae,.105,k?9864174:15434689,.68),S(M,ae,.043,k?15782655:16766185,.55).position.z=.088,S(M,ae,.023,In,.15).position.z=.124,!k){for(let Z of[-1,0,1]){let ue=F+U*Math.sqrt(1-Z*Z*.31);g(M,Z*L*.277,ue/2,.03,.061,ue,.075,14385595,.016),g(M,Z*L*.277,ue/2,.075,.022,ue,.015,16774907)}g(M,0,F*.94,.05,L,.062,.075,14189765,.012),g(M,0,F*.94,.09,L,.02,.02,In)}g(M,0,.12,.1,L+.14,.19,.25,16754644,.038)}B(T,.36,4.63,2.31,1.09,16767981),B(R,.12,3.65,2.05,1.47,5652906,!0);for(let[y,w,L]of[[T,-2.39,1],[R,2.48,.95],[R,-2.44,.84]])g(y,w,.49,0,L,.97,.11,16760031,.035,.59),g(y,w,.97,0,L,.055,.15,16772351,.018,.75);let ne=p(T,1.19,.02,.37);g(ne,0,1.01,0,2.09,2,.51,13588376,.05);for(let y of[1.37,2.03,.71])g(ne,0,y,.02,2.18,.072,.62,16755924,.022);for(let y=0;y<11;y++)for(let w of[0,1]){let L=.35+.19*su(vi(y*4+w));g(ne,-.89+y*.174,.75+w*.66+L*.5,.29,.146,L,.22,[14385339,16225731,11113179,16761565,16764060][(y+w*3)%5],.013),g(ne,-.89+y*.174,.84+w*.66,.405,.116,.025,.016,16772341)}let D=p(z,.58,0,1.09);E(D,0,0,1.75,.91,.55),g(D,0,.43,-.51,2.63,.94,.37,16082590,.16),g(D,0,.29,0,2.64,.36,1.04,15160727,.13);for(let y of[-1,1]){g(D,y*.525,.86,-.4,1.05,.79,.33,16746676,.15).rotation.x=-.13,g(D,y*.52,.53,.05,1.03,.25,.92,16751300,.11),g(D,y*1.2,.57,0,.35,.73,1.14,16744624,.11);for(let w of[-1,1])x(D,y*1.03,.095,w*.37,.071,.19,13587357)}g(D,.68,.88,-.09,.57,.52,.24,xr,.116).rotation.z=.25;let G=p(T,-1.76,0,.49);E(G,0,0,.64,.57),x(G,0,.35,0,.36,.66,12100078,.26),x(G,0,.65,0,.38,.074,16569850),x(G,0,.69,0,.31,.024,7627949);for(let y=0;y<9;y++)x(G,0,.76+y*.17,0,.09,.17,y%2?7625640:8877254,.128);for(let y=0;y<12;y++){let w=p(G,0,2.12,0);w.rotation.y=y*2.4;let L=[],F=[];for(let U=0;U<=9;U++){let j=U/9,k=.158*vi(j*vt)**.74,M=.62*vi(2.9*j)+j*(y%2?.47:-.28),P=j*(y%2?.66:1.02);if(L.push(P,M,-k,P,M+.55*k,0,P,M,k),U)for(let q=0;q<2;q++){let $=U*3+q;F.push($-3,$-2,$,$,$-2,$+1)}}m(w,d("leaf"+y%2,()=>{let U=new je;return U.setAttribute("position",new ye(L,3)),U.setIndex(F),U.computeVertexNormals(),U}),[11573990,9476325,9073100][y%3],0,0,0,.47)}let J=p(O,.74,0,.68);E(J,0,0,1.43,.68,.42);for(let y of[-.86,.86])for(let w of[-.31,.31])g(J,y,.47,w,.11,.93,.11,14844866,.03);g(J,0,.96,0,2.13,.15,1.04,16755418,.065);let le=p(J,.23,1.08,-.12);le.rotation.y=-.22,g(le,0,.02,0,.64,.14,.52,14128601,.05),g(le,0,.54,0,1.08,.93,.65,16767983,.12,.6),g(le,0,.56,.33,.91,.72,.07,6769042,.034),g(le,0,.56,.37,.8,.6,.04,5723834,.02),g(le,0,.56,.396,.4,.26,.014,16770796);for(let y of[-1,1])g(le,y*.094,.626,.408,.235,.026,.018,16739751).rotation.z=y*.58;g(J,.2,1.073,.34,.94,.081,.3,In,.03);for(let y=0;y<9;y++)for(let w=0;w<3;w++)g(J,-.183+y*.095,1.12,.248+w*.091,.08,.024,.071,16230870);g(J,0,.65,-.35,1.82,.44,.1,15699649,.046);for(let y of[-1,1])g(J,y*.44,.68,-.417,.83,.31,.06,16758486,.025),_(J,y*.44,.68,-.459,.059,.059,.039,xr,.74);for(let y=-2;y<=2;y++)g(le,y*.096,.6,-.329,.036,.28,.02,11306680,.009);let he=p(v,-2.39,.01,-2.33);E(he,0,0,.75,.74);for(let y=0;y<3;y++){let w=p(he,0,y*.129+.076,0);w.rotation.y=.17*y,g(w,0,0,0,.67,.113,.74,[11766998,16745388,8360427][y],.023),g(w,-.02,0,0,.66,.066,.746,In)}let _e=p(v,2.44,.016,2.44);_e.rotation.y=-2.36,E(_e,0,0,.52,.43),x(_e,0,.048,0,.22,.09,15492522),x(_e,0,.275,0,.056,.48,12160987),g(_e,0,.66,0,.58,.43,.39,16736671,.12,.48);for(let y of[-1,1]){g(_e,0,.66,y*.196,.306,.193,.021,In,.01);for(let w of[-1,1])g(_e,w*.077,.705,y*.21,.189,.02,.014,16738721).rotation.z=w*.54}g(_e,0,.892,0,.415,.018,.07,8597870,.009);let Le=p(C,2.661,.673,2.254);Le.rotation.y=-2.36;let We=p(Le);x(We,0,.227,0,.022,.45,9981842),g(We,.099,.422,0,.24,.152,.025,16736409,.012),_(We,0,0,0,.065,.065,.06,xr);let Nt=Array.from({length:9},(y,w)=>{let L=p(C);for(let F=0;F<2;F++)_(L,0,0,0,.027,.117,.026,w%3?16774845:In).rotation.z=F*vt/2;return L}),Xe=p(T,1.72,0,.88);x(Xe,0,2.8,0,.022,1.02,11299753),x(Xe,0,2.45,0,.11,.12,16755320);let Ue=p(C,-1.99,2.18,-1.72);_(Ue,0,0,0,.31,.31,.31,16773046,.57).form.mode=1;let Be=new Ee,bt=new Ee,Ae=s.getContext("2d",{alpha:!1});function De(y){y.updateMatrixWorld(!0),y.traverseVisible(w=>{if(!w.form)return;let{v:L,n:F,t:U,count:j,col:k,gloss:M,mode:P}=w.form;o.multiplyMatrices(Be,w.matrixWorld),i.set(o.elements),i.set(r.getNormalMatrix(o).elements,16),t.object(L,F,U,j,k,M,P)})}return typeof document<"u"&&ou(t,"noon"),Nt.forEach(y=>y.visible=!1),{geometry:u,idx:f,decor:v,left:T,right:R,lowLeft:z,lowRight:O,tile:V,jewels:Y,couch:D,desk:J,shelf:ne,post:_e,flag:Le,basket:he,globe:Xe,lamp:Ue,plant:G,arch:B,obj:m,group:p,box:g,cyl:x,ball:_,shadow:E,tube:S,shape:d,actors:C,view:Be,rot:bt,r:t,buf:n,ctx:Ae,draw:De}}var Ro=[[1.55,4.58],[1.55,7.61]],Jt=s=>(s-6)*.75;function Pn({decor:s,left:e,right:t,lowLeft:n,lowRight:i,tile:r,jewels:o,couch:a,desk:l,shelf:c,post:h,flag:u,basket:f,globe:d,lamp:p,plant:m,arch:g,obj:_,group:S,box:x,cyl:b,ball:I,shadow:N,tube:E,shape:v}){e.position.x=n.position.x=t.position.z=i.position.z=-4.37,o.forEach(D=>{D.position.x*=1.5,D.position.z*=1.5}),r.children.at(-1).scale.set(1.5,1,1.5);let C=e.children[0],T=t.children[0];C.scale.set(1.57,1.24,1),C.position.x=.4,T.position.x=-1.48,T.scale.set(1.402,1.26,1),s.children.splice(s.children.indexOf(r),1),s.children.unshift(r);for(let D of e.children.slice(1,3))D.position.x=-3.76,D.scale.x=1.23;for(let D of t.children.slice(1,5))D.position.x<0?D.visible=!1:(D.position.x=4.23,D.scale.x=.35);c.position.set(-Jt(1.55),.02,.45),l.position.set(Jt(3.04),0,.54),f.position.set(-3.88,2.12,-3.78),d.position.set(1.81,0,.91),p.position.set(-3.46,2.18,-1.81);let R=Jt(11.25)-2.44;h.position.x+=R,h.position.z+=R,u.position.x+=R,u.position.z+=R;let z=S(t,Jt(9.5),0,.075);g(z,0,2.85,2.33,.97,15258111);let O=z.children[0];O.children.slice(4,-1).forEach(D=>D.visible=!1),O.children[1].form.col=11307738,O.children.at(-1).form.col=16772850,x(z,0,.045,.07,3.065,.09,.49,16772853,.035),I(z,-1,.94,.21,.125,.125,.12,16766589,.72),E(z,[[-.3,1.56,.175],[0,1.83,.175],[.3,1.56,.175]],.044,16774881),x(z,0,1.45,.17,.44,.32,.08,16774881,.035);let V=S(e);for(let D of[1.13,.08]){let G=S(e,D,3.15,.18);x(G,0,0,0,.98,.81,.072,16775397,.03),x(G,0,0,.04,.82,.65,.026,D>.5?10332664:16752573),I(G,-.13,.058,.062,.14,.14,.022,16771472),x(G,.105,-.19,.066,.36,.19,.032,16770541).rotation.z=.52}for(let D=-8;D<=8;D++){let G=.38*D,J=2.76+1.3*Math.sqrt(1-G*G/13);x(V,G+.4,J/2,.027,.139,J,.03,11525334)}let H=S(s,Jt(1.35),0,Jt(10.54));N(H,0,0,.95,.83),b(H,0,.085,0,.81,.17,16763375),b(H,0,.19,0,.744,.06,16774364);let Y=S(H,0,.58,0);Y.rotation.y=.48;let B=v("tent",()=>new ii(1,1,4));for(let[D,G,J,le]of[[.69,0,0,16755296],[.35,-.184,.311,12277351]]){let he=_(Y,B,le,0,G,J);he.rotation.y=Math.PI/4,he.scale.set(D,D*1.1,D)}b(Y,0,.54,0,.021,.55,10510995),x(Y,.16,.72,0,.32,.193,.046,16211604);let ne=new Map([[8,a],[9,m]]);a.scale.set(.78,1,.78),s.add(a,m),O.children[0].visible=!1,z.children.slice(2).forEach(D=>D.visible=!1);for(let[D,G]of[a,m].entries())G.position.set(Jt(Ro[D][0]),0,Jt(Ro[D][1])),G.rotation.y=Math.PI/2;V.visible=!1}var Io=[["idle","default look_around stretch doze sit",3e3,8e3,"stand","none","current center_rug","idle","partial"],["sleep","default curled sprawled",1e4,3e4,"rest","none","bed","snooze","partial"],["wake","default sleepy energetic",3600,3600,"stand","none","bed","stretch","partial"],["greeting","default wave bow shy",2e3,2e3,"stand","none","current center_rug door","hello","partial"],["eat","default hearty sleepy snack",8e3,18e3,"rest","cup","table","tea","approximate"],["play","default ball bounce tired_finish",5e3,12e3,"stand","none","play_area","play","partial"],["tidy","default broom duster shelf",6e3,14e3,"stand","none","shelf center_rug","groom","approximate"],["window","default rain_watch sunset sigh",6e3,15e3,"stand","none","window","stars","partial"],["letter_writing","default thinking sealing",8e3,2e4,"stand","none","desk","check","approximate"],["letter_carry","default hurried careful",1e3,15e3,"stand","letter","mailbox door","receive","partial"],["letter_deliver","default proud shy",2440,2440,"stand","letter","door mailbox","deliver","partial"],["waiting","default clock_watch fidget sit_wait",6e3,15e3,"stand","none","clock_corner door","eager","partial"],["visitor_interact","default chat laugh see_off",5e3,12e3,"stand","none","center_rug door","friend","partial"],["celebrating","default hop arms_up spin",3400,3400,"stand","none","center_rug current","eager","partial"]];var br=new Map(Io.map(([s,e,t,n,i,r,o,a,l])=>[s,{variants:e.split(" "),min:t,max:n,end:i,prop:r,places:o.split(" "),legacy:a,status:l}])),U2=[...new Set([...br.values()].flatMap(s=>s.places))],cu="neutral happy excited calm sleepy proud shy curious focused tired".split(" "),lu="idle_tick room_opened morning_time meal_time night_time letter_arrival visitor_arrival visitor_present visitor_leaving event_confirmed event_soon event_finished task_completed weather_change user_tap".split(" "),fs=s=>typeof s=="string"&&/^fic_[a-z0-9_]{1,64}$/.test(s),hu="directive_version directive_id avatar_id action place mood reason priority duration_ms seed interruptible target variant expiry".split(" "),yr=(s,e)=>s&&typeof s=="object"&&Object.keys(s).every(t=>e.includes(t))&&e.every(t=>Object.hasOwn(s,t)),vr=(s,e)=>Number.isInteger(s)&&s>=0&&s<=e,Mr=s=>({kind:"idle",why:s}),uu=Date.parse("2030-01-01T09:00:00+09:00"),ps={now:uu,enabled:!0,quiet:!1,visitors:!0,actor:"fic_pet_a"};function du(s,e,t=!1){if(e?.enabled!==!0||!Number.isFinite(e.now))return{kind:"stop"};if(!yr(s,hu)||!fs(s.directive_id)||!fs(s.avatar_id)||s.avatar_id!==e.actor)return{kind:"drop"};let n=s.expiry;if(!yr(n,["expires_at","policy"])||!["drop_if_expired","downgrade_to_idle","finish_if_started"].includes(n.policy)||typeof n.expires_at!="string"||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(n.expires_at)||!Number.isFinite(Date.parse(n.expires_at)))return{kind:"drop"};if(Date.parse(n.expires_at)<=e.now)return n.policy==="downgrade_to_idle"?Mr("expired"):{kind:"expired"};if(s.directive_version!==1||!br.has(s.action))return Mr("unknown");let i=br.get(s.action),r=s.target;return!vr(s.priority,100)||!vr(s.seed,4294967295)||!vr(s.duration_ms,864e5)||!cu.includes(s.mood)||!lu.includes(s.reason)||!i.places.includes(s.place)||!["resume","restart","locked","discard"].includes(s.interruptible)||!yr(r,["type","id"])||!{none:r.id===null,zone:r.id===s.place,avatar:fs(r.id),card:fs(r.id),prop:["envelope","ball","broom","cup","pen"].includes(r.id)}[r.type]||!["none","zone","avatar","card","prop"].includes(r.type)||typeof s.variant!="string"?{kind:"drop"}:e.quiet!==!1&&!["idle","sleep"].includes(s.action)||(s.reason.startsWith("visitor_")||s.action==="visitor_interact"||r.type==="avatar")&&e.visitors!==!0?{kind:"stop"}:s.action==="letter_deliver"&&!t?Mr("no letter"):{kind:"play",cmd:{...s,duration_ms:Math.min(i.max,Math.max(i.min,s.duration_ms)),variant:"default"},fallback:s.variant!=="default"}}function fu(s,e,t,n,i,r,o,a,l={type:"zone",id:e}){return{directive_version:1,directive_id:"fic_"+s+"_"+o,avatar_id:ps.actor,action:s,place:e,reason:t,priority:n,interruptible:i,mood:r,seed:o,variant:"default",duration_ms:a,target:l,expiry:{expires_at:"2030-01-01T00:01:00Z",policy:"drop_if_expired"}}}function Mi(s,e){let t=(n,i,r,o,a,l,c,h)=>fu(n,i,r,o,a,l,e,c,h);switch(s){case"plan":return[t("waiting","clock_corner","event_soon",60,"resume","curious",7e3)];case"mail":return[t("letter_carry","mailbox","letter_arrival",65,"locked","proud",5e3,{type:"prop",id:"envelope"}),t("letter_deliver","mailbox","letter_arrival",90,"locked","proud",2440)];case"guest":return[t("greeting","door","visitor_arrival",85,"locked","happy",2e3)];case"wake":return[t("wake","bed","morning_time",75,"locked","sleepy",3600)];default:return[t("idle","current","idle_tick",10,"discard","neutral",6e3,{type:"none",id:null})]}}function Po(s,e=ps){if(!Array.isArray(s)||s.length<1||s.length>2||!e||!Number.isFinite(e.now))return{kind:"drop",commands:[]};let t=!1,n=0,i=[],r=new Set;for(let l of s){let c=du(l,{...e,now:e.now+n},t);if(c.kind!=="play"||r.has(l.directive_id))return{kind:c.kind==="play"?"duplicate":c.kind,commands:[]};let h=c.cmd;r.add(h.directive_id),t=h.action==="letter_carry",i.push(h),n+=h.duration_ms}let o=i.map(l=>l.action).join("/"),a={waiting:"plan","letter_carry/letter_deliver":"mail",greeting:"guest",wake:"wake",idle:"idle"}[o];return!a||Mi(a,i[0]?.seed).some((l,c)=>l.duration_ms!==i[c].duration_ms||l.seed!==i[c].seed||l.place!==i[c].place||l.target.type!==i[c].target.type||l.target.id!==i[c].target.id)?{kind:"idle",commands:[]}:{kind:"play",scene:a,commands:i}}var Do={mail:["\u624B\u7D19\u3092\u5C4A\u3051\u308B",7.44,[[0,"\u6C17\u3065\u304F"],[.8,"\u62B1\u3048\u308B"],[1.8,"\u6B69\u304F"],[4.4,"\u6B62\u307E\u308B"],[5,"\u5DEE\u3057\u51FA\u3059"],[6.28,"\u96E2\u3059"],[6.9,"\u4F59\u97FB"]]],walk:["\u6B69\u304F\u30FB\u6B62\u307E\u308B",6,[[0,"\u4E88\u5099\u52D5\u4F5C"],[.6,"\u6B69\u304F"],[3.8,"\u6B62\u307E\u308B"],[4.5,"\u5411\u304D\u76F4\u308B"]]],turn:["\u632F\u308A\u5411\u304F",4,[[0,"\u8033\u3092\u7ACB\u3066\u308B"],[.5,"\u898B\u308B"],[1.1,"\u632F\u308A\u5411\u304F"],[2,"\u3046\u306A\u305A\u304F"]]],shelf:["\u68DA\u3078\u8FD1\u3065\u304F",6,[[0,"\u6C17\u3065\u304F"],[.55,"\u6B69\u304F"],[3.9,"\u6B62\u307E\u308B"],[4.3,"\u898B\u4E0A\u3052\u308B"]]],wake:["\u76EE\u3092\u899A\u307E\u3059",3.6,[[0,"\u3046\u305F\u305F\u5BDD"],[.58,"\u76EE\u899A\u3081"],[1.4,"\u4F38\u3073"],[2.85,"\u8131\u529B"]]],idle:["\u3072\u3068\u4F11\u307F",6,[[0,"\u547C\u5438"],[1.4,"\u8033\u3092\u52D5\u304B\u3059"],[3.6,"\u898B\u56DE\u3059"]]],plan:["\u660E\u65E5\u306E\u4E88\u5B9A",7,[[0,"\u6642\u8A08\u306B\u6C17\u3065\u304F"],[.55,"\u6B69\u304F"],[3.55,"\u898B\u4E0A\u3052\u308B"],[5.2,"\u305D\u308F\u305D\u308F"]]],guest:["\u6765\u5BA2",2,[[0,"\u6C17\u3065\u304F"],[.28,"\u632F\u308A\u5411\u304F"],[.72,"\u6328\u62F6"]]]};var Uo=s=>Math.max(0,Math.min(1,s)),pu=s=>(s=Uo(s),s*s*(3-2*s)),Lo=(s,e,t)=>s+(e-s)*t,It=(s,e,t)=>s+Math.atan2(Math.sin(e-s),Math.cos(e-s))*t,{sin:ms,cos:mu,PI:Sr}=Math;function No(s){let{seed:e,scene:t,mode:n}=s;if(n==="manual")return{scene:t,seconds:Do[t][1],commands:[],kind:"manual"};let i=Po(Mi(t,e),{...ps,quiet:s.quiet,visitors:s.visitors});return i.kind!=="play"?{...i,scene:"idle",seconds:6}:{...i,seconds:i.commands.reduce((r,o)=>r+o.duration_ms,0)/1e3}}function Ln(s,e,t,n=!1){let{scene:i,seconds:r,commands:o}=s,a=e.seed>>>0,l=n?1.32:1,c=Math.max(0,Math.min(r,t)),h=(_,S)=>pu((c-_)/(S-_)),u=(_,S,x,b)=>h(_,S)*(1-h(x,b)),f=(Math.imul(a,1664525)+1013904223>>>0)/4294967296,p=1.36+(Math.imul(a^1404219185,2246822519)>>>0)/4294967296*1.8,m={x:0,z:0,yaw:.68,headTurn:0,lookY:0,tilt:0,ear:0,tail:0,wave:0,sink:0,action:i,face:"neutral",blink:(c+5-p)%5<.12,rest:c,focus:0,prop:"none",grip:0,offer:0,release:0,speed:0,stride:0,read:0,nap:0,stretch:0,phase:e.phase,clock:c+.48*f,mark:Do[i][2].filter(([_])=>c>=_).at(-1)[1],cmd:o[+(i==="mail"&&c>=5)]};function g(_,S,x,b,I,N,E,v){let C=Uo((c-_)/(S-_)),T=.14,R=(C<T?C*C/(2*T):C>1-T?1-T-(1-C)**2/(2*T):C-T/2)/(1-T),z=Math.hypot(I-x,N-b),O=Math.atan2(I-x,N-b);m.x=Lo(x,I,R),m.z=Lo(b,N,R),m.speed=Math.min(C/T,(1-C)/T,1),m.stride=Sr*Math.round(z/.4)*R,m.yaw=It(It(E,O,h(_-.42,_+.25)),v,h(S-.15,S+.53)),m.headTurn=It(0,O-E,.27*u(_-.53,_-.29,_,_+.21))+It(0,v-O,.37*u(S-.42,S-.11,S+.06,S+.46)),m.sink=.045*u(S-.1,S+.09,S+.13,S+.4)}switch(i){case"mail":{g(1.8,4.4,-1.75,.08,1.1,2.25,.74,1.94),m.ear=u(.08,.23,.38,.62)*.21,m.lookY=.29*u(.31,.79,1.13,1.66)+.06*u(5,5.34,6.1,6.7),m.tilt=.12*u(.38,.88,1.1,1.45),m.prop="letter",m.grip=h(.68,1.15)*(1-h(6.53,6.79)),m.offer=u(5.13,5.68,6.22,6.67),m.release=h(6.12,6.69),m.sink+=.07*u(4.98,5.15,5.16,5.55),m.tail=.14*u(1,1.38,1.4,1.88)+.15*u(6.34,6.8,6.88,7.43),m.face=c<.3?"neutral":c<.68?"surprise":c<1.26?"curious":c<1.73||c>6.55?"happy":"neutral",m.yaw=It(m.yaw,.78,h(6.62,7.4));break}case"walk":g(.6,3.8,-1.65,1.3,1.6,-.9,.6,1.55),m.yaw=It(m.yaw,.7,h(4.48,5.19)),m.headTurn-=.37*u(4.14,4.5,4.6,5.12);break;case"turn":m.yaw=It(2.52,.65,h(1,1.85)),m.headTurn=-.79*u(.31,.86,1.12,1.81),m.ear=.23*u(0,.26,.38,.71),m.lookY=.23*u(2,2.28,2.31,2.67),m.face=c<1.7?"curious":"happy";break;case"shelf":g(.55,3.9,1.48,1.21,-2.33,.8,.68,-1.57),m.lookY=-.19*h(4,4.66),m.tilt=.14*h(4.27,4.88),m.face="curious";break;case"plan":g(.55,3.55,-.5,1.31,.15,-2.23,.64,Sr),m.lookY=-.49*u(3.55,4.12,5.07,5.7),m.yaw=It(m.yaw,2.24,h(5.14,5.86)),m.headTurn+=.19*ms(6*c)*u(5.21,5.7,6.42,7),m.ear=.21*u(4.17,4.36,4.4,4.65),m.speed=.48*u(5.31,5.61,6.22,6.66),m.stride=(c-5.31)*Sr*2,m.face="curious";break;case"guest":m.x=2.05,m.z=-2.32,m.yaw=It(.65,2.85,h(.23,.82)),m.wave=u(.65,.97,1.62,1.98),m.face=c<.37?"surprise":"happy",m.ear=.18*u(0,.18,.24,.4);break;case"wake":m.x=-1.78,m.z=-1.66,m.nap=1-h(.53,1.52),m.stretch=u(1.32,2.12,2.42,3.13),m.tilt=-.17*m.nap,m.face=c<1.05?"sleepy":c<2.39?"neutral":"happy",m.lookY=.2*m.nap+.13*u(2.85,3.08,3.11,3.44);break;default:m.headTurn=.4*ms((c-3.5)*2+.24*f)*u(3.14,3.73,5.02,5.87),m.ear=.23*u(1.36,1.56,1.59,1.93)}return s.kind==="stop"&&(m.face="sleepy",m.nap=1,m.headTurn=m.ear=0),s.kind==="stop"||(e.face!=="auto"&&(m.face=e.face),e.gaze!=="auto"&&(m.headTurn={left:-.75,right:.75,front:0,up:0,down:0}[e.gaze],m.lookY=e.gaze==="up"?-.38:e.gaze==="down"?.46:0),n&&(i==="wake"&&(m.stretch=1.24*u(1.51,1.98,2.36,3.02),m.sink=.085*u(1.19,1.45,1.47,1.89),m.tilt+=.12*m.stretch,m.ear+=.14*m.stretch),m.tilt+=.106*ms(c*4)*u(.1,.5,r-.6,r),m.tail+=.135*ms(4*c),m.ear+=.097*mu(5*c),m.sink*=l,m.headTurn*=l,m.wave*=l)),m}var{sin:gs,cos:gu,PI:Bo}=Math,zo=s=>Math.max(0,Math.min(1,s)),_u=s=>(s=zo(s),s*s*s*(s*(s*6-15)+10)),Pe=(s,e,t)=>_u((s-e)/(t-e)),Fo=(s,e,t)=>s+(e-s)*t,ko=s=>Math.atan2(gs(s),gu(s)),Oo=(s,e)=>{let t=s+e*2654435761>>>0;return t=Math.imul(t^t>>>16,569420461),t=Math.imul(t^t>>>15,1935289751),((t^t>>>15)>>>0)/4294967296},bi={day:["\u4E00\u65E5\u306E\u901A\u3057",36,[[0,"\u8D77\u5E8A"],[3.6,"\u898B\u56DE\u3059"],[9.6,"\u6B69\u304F"],[14.6,"\u5EA7\u308B"],[20.6,"\u623B\u308B"],[25.6,"\u7720\u308B"]]],wake:["\u671D\u306E\u76EE\u899A\u3081",3.6,[[0,"\u5BDD\u606F"],[.45,"\u7247\u8033"],[1.1,"\u76EE\u3092\u958B\u304F"],[1.55,"\u4F38\u3073"],[2.65,"\u3072\u3068\u606F"]]],idle:["\u8FBA\u308A\u3092\u898B\u308B",6,[[0,"\u9759\u6B62"],[.76,"\u6C17\u3065\u304F"],[1.32,"\u898B\u3064\u3081\u308B"],[3.1,"\u53CD\u5BFE\u5074"],[4.78,"\u623B\u3059"]]],walk:["\u6B69\u304F\u30FB\u6B62\u307E\u308B",5,[[0,"\u76EE\u7DDA"],[.55,"\u8E0F\u307F\u51FA\u3059"],[2.1,"\u6B69\u304F"],[3.77,"\u6E1B\u901F"],[4.26,"\u6B62\u307E\u308B"]]],sit:["\u5EA7\u3063\u3066\u4F11\u3080",6,[[0,"\u8170\u3092\u4E0B\u308D\u3059"],[1.48,"\u4F11\u3080"],[3.25,"\u307E\u3069\u308D\u3080"],[4.68,"\u7ACB\u3064"]]],sleep:["\u591C\u306E\u7720\u308A",10.4,[[0,"\u7720\u6C17"],[1.18,"\u5EA7\u308B"],[2.36,"\u76EE\u3092\u9589\u3058\u308B"],[4.2,"\u5BDD\u606F"]]],tap:["\u30BF\u30C3\u30D7\u53CD\u5FDC",3,[[0,"\u3088\u305D\u898B"],[.46,"\u7247\u8033"],[.8,"\u3053\u3061\u3089\u3092\u898B\u308B"],[1.9,"\u623B\u308B"]]]},xu=["wake","idle","walk","sit","return","sleep"],wr=[-1.78,-1.66],Tr=[.33,.68],Ar=["late","morning","noon","dusk","night","late"];function yu(s,e){if(e!=="auto")return{phase:e};let t=(s%1440+1440)%1440;for(let[n,i]of[300,600,960,1140,1380].entries()){if(t<i-24)return{phase:Ar[n]};if(t<=i+24)return{phase:Ar[n],to:Ar[n+1],weight:Pe(t,i-24,i+24)}}return{phase:"late"}}function vu(s,e){return["wake","idle"].includes(s)?Mi(s,e)[0]:null}function Vo(s){let e=s.scene,t=bi[e][1],n=(e==="day"?xu:[e]).map((i,r)=>{let o=bi[i==="return"?"walk":i][1];return{name:i,start:e==="day"?bi.day[2][r][0]:0,duration:o,cmd:vu(i,s.seed,o)}});return{scene:e,seconds:t,cues:n,kind:"score"}}function Mu(s,e,t){let[n,i]=t?Tr:wr,[r,o]=t?wr:Tr,a=r-n,l=o-i,c=Math.hypot(a,l),h=Math.atan2(a,l),u=zo((e-.55)/3.71),f=.16,d=(u<f?u*u/(2*f):u>1-f?1-f-(1-u)**2/(2*f):u-f/2)/(1-f);s.x=n+a*d,s.z=i+l*d;let p=ko(h-.68);s.yaw=.68+p*(Pe(e,.05,.87)-Pe(e,4.03,4.99)),s.headTurn+=p*.22*(Pe(e,.01,.31)-Pe(e,.34,.87)-Pe(e,3.62,4.09)+Pe(e,4.2,4.99)),s.speed=Math.min(u/f,(1-u)/f,1),s.stride=Bo*8*d,s.sink=.042*(Pe(e,.18,.44)-Pe(e,.49,.79))+.056*(Pe(e,4.04,4.27)-Pe(e,4.33,4.72)),s.tail+=.14*gs(s.stride-.7)*s.speed}function Ho(s,e,t,n=!1,i=null){let r=Math.max(0,Math.min(s.seconds,t)),o=e.seed>>>0,a=s.cues.filter(T=>T.start<=r).at(-1),l=a.name,c=(r-a.start)/a.duration*bi[l==="return"?"walk":l][1],h=s.scene==="day"?r:r+({wake:0,idle:3.6,walk:9.6,sit:14.6,sleep:25.6,tap:6}[l]||0),u=s.scene==="day",f=e.minutes+(u?r*40:0),d=yu(f,e.phase),p=bi[s.scene][2].filter(([T])=>r>=T).at(-1)[1];if(n&&["wake","idle"].includes(l)&&!u){let T={...e,mode:"manual",phase:d.phase};return{...Ln(No(T),T,r),...d,mark:p,minutes:f,legacy:!0}}let m=(T,R)=>Pe(c,T,R),g=(T,R,z,O)=>m(T,R)-m(z,O),_=Oo(o,1),S=Oo(o,2),x=_>.5?1:-1,b=gs(Bo*2*(h/36*9+S)),I=h,[N,E]=l==="sit"||!u&&["idle","tap"].includes(l)?Tr:wr,v={...d,x:N,z:E,yaw:.68,headTurn:0,lookY:0,tilt:0,ear:0,earB:0,tail:0,sink:0,seat:0,face:"neutral",blink:!1,action:a.cmd?.action??l,rest:I,focus:0,prop:"none",grip:0,offer:0,release:0,speed:0,stride:0,read:0,nap:0,stretch:0,clock:I+.6*_,mark:p,cmd:a.cmd,minutes:f,breathe:b},C=h%4.35;if(v.blink=Math.abs(C-(1.59+S*1.6))<.063,l==="wake")v.nap=1-m(.67,1.72),v.seat=1-m(.85,1.84),v.ear=.26*g(.35,.62,.72,1.16),v.earB=.17*g(.56,.82,.9,1.2),v.face=c<1.1?"sleepy":c<1.58?"curious":c<2.67?"happy":"neutral",v.stretch=g(1.45,2.17,2.43,3.03),v.sink=.072*g(1.13,1.41,1.49,1.84)+.055*g(2.56,2.96,3,3.37),v.tilt=-.15*g(.46,.97,1.39,1.82)+.16*g(1.62,2.17,2.35,2.9),v.lookY=.18*g(2.54,2.93,2.98,3.43),v.tail=.32*g(1.43,2.3,2.56,3.48);else if(l==="idle"){v.ear=.22*g(.57,.85,.9,1.24),v.earB=.08*g(.86,1.08,1.1,1.3);let T=g(.82,1.49,2.62+_*.5,3.76)-.79*g(3.18,3.95,4.46+S*.4,5.72);v.headTurn=x*(.47+.34*S)*T,v.yaw+=x*.17*g(1.15,1.92,3.35,4.14),v.lookY=-.19*g(1.1,1.83,2.39,3.08)+.14*g(3.34,4.1,4.75,5.42),v.tilt=.11*x*g(1.37,1.96,2.21,2.88),v.face=c>1.14&&c<2.98?"curious":"neutral",v.tail=.24*gs(c*2.1)*g(.5,1.6,4.6,5.87)}else l==="walk"||l==="return"?Mu(v,c,l==="return"):l==="sit"?(v.seat=g(.45,1.31,4.75,5.68),v.nap=.55*g(2.31,3.32,3.84,4.57),v.tilt=-.14*g(1.42,2.2,3.86,4.75),v.lookY=.18*g(.13,.54,.75,1.3)+.15*g(4.27,4.8,4.99,5.51),v.ear=.17*g(3.71,4.03,4.13,4.53),v.face=c>3.12&&c<4.14?"sleepy":"neutral"):l==="sleep"?(v.seat=m(.83,1.99),v.nap=m(1.53,3.96),v.face=c>=2.36?"sleepy":"neutral",v.lookY=.19*g(.16,.83,.92,1.59)+.11*g(1.58,2.1,2.36,3),v.ear=.09*g(3.53,3.77,3.82,4.26)):l==="tap"&&(v.headTurn=.62,v.yaw=.93,i||(i={at:.46,yaw:.69}));if(i&&r>=i.at&&r-i.at<2.05&&l!=="sleep"&&!(l==="wake"&&c<1.45)){let T=r-i.at,R=Pe(T,.11,.49)-Pe(T,1.25,2.05);v.ear+=.26*(Pe(T,0,.14)-Pe(T,.19,.48)),v.earB+=.11*(Pe(T,.11,.28)-Pe(T,.36,.54));let z=ko(i.yaw-v.yaw);v.headTurn=Fo(v.headTurn,Math.max(-1.07,Math.min(1.07,z)),R),v.lookY=Fo(v.lookY,-.04,R),v.tilt+=.14*(Pe(T,.34,.71)-Pe(T,.95,1.5)),T>.28&&T<1.43&&(v.face=T>.83&&T<1.19?"happy":"curious"),T>=0&&T<2.05&&(v.mark="\u30BF\u30C3\u30D7\u53CD\u5FDC")}return v.nap===1&&(v.blink=!1,v.clock=.6*_,v.rest=0),e.face!=="auto"&&(v.face=e.face),e.gaze!=="auto"&&(v.headTurn={left:-.75,right:.75,front:0,up:0,down:0}[e.gaze],v.lookY=e.gaze==="up"?-.38:e.gaze==="down"?.46:0),v}var Er={version:"K05-fixture-1",simulation:!0,commands:[],effects:[],score:[[0,6e3,"\u6C17\u3065\u304F","day.idle","\u68DA \u2192 \u672C","\u8033\u3001\u8996\u7DDA\u3001\u9996\u3001\u5C3E\u306E\u9806\u3002\u5BFE\u8C61\u65B9\u5411\u306F\u65B0\u898F"],[6e3,11e3,"\u8FD1\u3065\u304F","day.walk","\u8DB3\u5143 \u2192 \u8AAD\u66F8\u4F4D\u7F6E","\u56FA\u5B9A\u7D4C\u8DEF\u306E\u307F\u3002\u672A\u78BA\u8A8D\u306E\u5BA4\u5185\u306B\u306F\u51FA\u3055\u306A\u3044"],[11e3,13e3,"\u8170\u3092\u4E0B\u308D\u3059","day.sit","\u672C","\u5E8A\u4E0A\u306E\u5EA7\u308A\u3002\u5EA7\u9762\u3078\u306F\u63A5\u7D9A\u3057\u306A\u3044"],[13e3,16400,"\u8AAD\u307F\u59CB\u3081\u308B","hold.sit","\u5DE6\u9801 \u2192 \u53F3\u9801","\u672C\u306E\u628A\u6301\u3001\u958B\u304D\u3001\u884C\u306E\u8996\u7DDA\u306F\u65B0\u898F"],[16400,18450,"\u58F0\u306B\u6C17\u3065\u304F","hold.sit + hit","\u672C\u4EBA \u2192 \u540C\u3058\u884C","\u8033\u3068\u76EE\u3060\u3051\u3002\u672C\u3092\u843D\u3068\u3055\u305A\u4E21\u624B\u3092\u7DAD\u6301"],[18450,23e3,"\u7D9A\u304D\u3092\u898B\u308B","hold.sit","\u540C\u3058\u884C \u2192 \u6B21\u306E\u9801","\u4E00\u56DE\u3060\u3051\u9801\u3092\u3081\u304F\u308B\u3002\u3057\u304A\u308A\u3092\u631F\u3080"],[23e3,27e3,"\u3072\u3068\u606F","day.sit","\u672C \u2192 \u6B63\u9762","\u9589\u672C\u3068\u89E3\u653E\u3092\u78BA\u8A8D\u3057\u3066\u304B\u3089\u8D77\u7ACB"],[27e3,3e4,"\u4F59\u97FB","idle","\u6B63\u9762","\u91CD\u5FC3\u3092\u6B8B\u3057\u3066\u4F11\u3080\u3002\u7121\u7406\u306B\u6B21\u3078\u79FB\u3089\u306A\u3044"]],channels:["startMs","endMs","intent","F02 base","gaze","notes"],facts:[],seed:101,minutes:660,tapMs:16400,responseMs:2050,fixture:"F09-reading/1"};var Oe=Math.PI,Cr=s=>Math.max(0,Math.min(1,s)),lt=(s,e,t)=>s+(e-s)*t,be=(s,e,t)=>{let n=Cr((s-e)/(t-e));return n*n*(3-2*n)},{sin:Pt,cos:Su}=Math,Au=Object.freeze({rev:1,seat:[0,.055,-.25],rack:[0,.255,.99],shelf:[-1.55,1.14,-2.65],cell:.75}),Wo={scene:"day",seed:Er.seed,minutes:660,phase:"noon",face:"auto",gaze:"auto"},wu=Vo(Wo);function Rr(s,e,t){return!s.visible||s.blocked||s.rev!==Au.rev||!s.seat||!s.shelf?"yield":s.reduced?"still":e?!Number.isFinite(e.at)||!Number.isInteger(e.seq)||e.seq<=s.seq||t<e.at||t-e.at>.3||t-s.last<6?"stale":t<14.5||t>18.2?"busy":"respond":"play"}var Xo=Math.hypot(2.11,2.34),Tu=[0,.084,.199,.316,.434,.55,.668,.782,.888,.965,1,1];function Go(s,e){let t=l=>{let c=Tu[Math.max(l,0)],h=(1-be(l,7,10))*Oe/2;return{x:Xo*(c-1)+s*.22248*Su(h),z:.258-s*.22248*Pt(h),yaw:h}},n=s<0?1:2;for(;n<10&&e>=n;)n+=2;if(n>11||e>=n)return{...t(Math.min(11,n)),y:0};let i=t(n-2),r=t(n),o=Cr(e-n+1),a=be(o,0,1);return{x:lt(i.x,r.x,a),z:lt(i.z,r.z,a),yaw:lt(i.yaw,r.yaw,a),y:.114*Pt(Oe*o)**2}}function qo(s,e=16.4){if(!Number.isFinite(s)||s<0||s>30)throw RangeError("score time");let t=(D,G)=>be(s,D,G),n=(D,G,J,le)=>t(D,G)-t(J,le),i=Ho(wu,Wo,3.6+Math.min(s,13)+Math.min(3.7,Math.max(0,s-23))),r=s<6?0:s>=11?1:Cr((i.x+1.78)/2.11),o=s<6?0:s>=11?11:10*r+be(s,9.94,10.88),a=[Go(-1,o),Go(1,o)],l=n(6.5,7.13,9.8,10.72),c=n(11.36,12.45,25.46,26.64),h=(a[0].x+a[1].x)*.5,u=lt(Xo*(r-1),h,.27*l),f=Oe/2*(1-be(o,7,10.8)),d=.258-.319*c+.025*Pt(Oe*o)*l,p=n(11.84,12.96,24.54,25.39),m=n(13.02,13.95,23.78,24.5),g=n(13.3,14.46,23.08,24.11),_=t(20.58,21.96),x=s-(e===null?1/0:e),b=be(x,.11,.49)-be(x,1.25,2.05),I=be(x,0,.14)-be(x,.19,.48),N=be(x,.11,.28)-be(x,.36,.54),E=Math.max(0,s-14.45-Math.max(0,Math.min(x,2.05))),v=0,C=0;for(let D=0;D<6;D++){let G=D*1.04;C+=be(E,G,G+.865)-be(E,G+.87,G+1.04),v+=be(E,G+.87,G+1.04)}let T=lt(-1+2*C,.76,t(20.26,20.58))*(1-_)+(-1+2*t(22.02,23.04))*_,R=n(13.42,14.45,23.43,24.5),z=n(.94,1.85,3.6,5.62),O=3.6+s,V=.07-.2*z+.18*n(4.1,5.4,6.4,7.2)+.16*n(9.8,11.76,13,14.36)+R*(.16+.018*v*(1-_))+.065*n(23,24.08,25.4,26.6)+.015*Pt(O*1.9),H=.75*z-.54*n(.05,.53,.78,1.65)-.22*n(9.8,10.23,10.55,11.26)+.119*R*T+.24*n(26.3,27.6,28.48,30),Y=lt(12*R*T+18*n(.62,.89,2.8,4.55),43,b),B=lt(-16*R-7*n(10,11,12.4,13.3)+(1-_)*(4-v)*1.5*R,36,b),ne=[.51,3.69,6.29,10.77,13.24,20.45,22.86,25.14,27.85].some(D=>s>D&&s<D+.117);return{t:s,rest:O,feet:a,x:u,yaw:f,z:d,settle:c,reach:p,carry:m,open:g,turn:_,phase:o,weight:l,reading:R,look:b,eyeX:Y,eyeY:B,line:v,scan:T,head:[V,H+Pt(s*1.3)*.022,.073*z-.036*R+.036*Pt(O)*(.45+.55*(1-R))],ear:[.24*n(.59,.76,.88,1.28)+-.27*I-.135*b,.16*n(.72,.99,1.06,1.42)+.19*N+.096*b],blink:ne,breath:Pt(2.17*O+.21*Pt(O*.71)),tail:.075*Pt(O*1.64)+.17*n(2.15,2.82,3.15,4.46)-.29*n(11.33,12.85,24.88,26.96),active:x>=0&&x<2.05,beat:Er.score.findIndex(D=>Math.min(s,29.999)*1e3<D[1]),cursor:E}}var{sin:Ir,cos:Eu}=Math;function jo(s){let{decor:e,box:t,group:n,ball:i,cyl:r,shadow:o,tube:a}=s;return t(e,0,.024,-.248,1.24,.062,.408,14137580,.03),t(e,0,.016,-.25,1.27,.033,.423,11638227,.016),o(e,0,-.24,.91,.42,.28,.001),o(e,0,.99,.63,.35,.3,.003),t(e,0,.066,.99,.69,.13,.317,14857646,.058),t(e,0,.177,.99,.744,.156,.38,16768957,.072),t(e,0,.171,1.175,.183,.051,.019,16775151,.008),s.left}function Yo(s){let{actors:e,group:t,box:n,ball:i,tube:r}=s,o=t(e),a=[],l=[],c=[-1,1],h=.336;for(let d of c){let p=t(o);a.push(p),n(p,d*.199,0,.023,.383,.487,.046,7561674,.017),n(p,d*.377,-.035,.0035,.027,.189,.055,6903225,.002),n(p,d*.2,0,.048,.333,.429,.007,11971071,.003),n(p,d*.197,0,-.013,.359,.453,.026,16774106,.009),n(p,d*.195,0,-.027,.354,.444,.004,16776698);for(let m=0;m<6;m++)n(p,d*.193,.14-.048*m,-.031,m===5?.14:.23,.009,.002,12496592);if(d===1){for(let g=0;g<4;g++){let _=t(p,.204,.024,.055);_.rotation.z=g*Oe/2,n(_,0,.027,0,.042,.077,.006,16768897,.003).rotation.z=Oe/4}i(p,.3,.139,.057,.019,.019,.008,16775642),i(p,.114,.091,.057,.01,.01,.006,16777215)}else for(let m=0;m<2;m++)n(p,-.193,.083-m*.034,.055,.157-m*.057,.015,.006,16772535)}n(o,0,0,0,.112,.486,.052,5783982,.018);for(let d of[-.162,.162])n(o,0,d,.029,.049,.014,.004,16766327);for(let d=0;d<12;d++){let p=t(o);if(n(p,h/24,0,0,h/12+.001,.432,.0035,16775396),d>=2&&d<10)for(let m=0;m<6;m++)n(p,h/24,.14-.048*m,-.002,h/12,.008,.001,12035276);l.push(p)}let u=t(o);n(u,0,0,0,.027,.126,.007,16736379);function f(d){let p=lt(Oe/2,.315,d.open),m=.33*d.open;o.position.set(0,.255+.2435+.095*d.carry+d.breath*.008*d.carry,.99-.058*d.open),o.rotation.set(m,0,0);for(let[b,I]of a.entries())I.rotation.y=c[b]*p,I.position.x=c[b]*.035*(1-d.open);let g=p,_=Oe-p,S=d.turn,x=new A(0,0,-.036*d.open);for(let[b,I]of l.entries()){let N=lt(g,_,S)+.43*Ir(Oe*S)*(b/11-.55);I.position.copy(x),I.rotation.y=N,x.x+=h/12*Eu(N),x.z-=h/12*Ir(N)}return u.position.set(.028*d.open,.243-.278*be(d.t,21.69,22.84),-.042),u.position.y-=.142,u.rotation.z=.06*Ir(d.t*3)*d.carry,o.updateMatrixWorld(!0),{angle:p,pitch:m}}return{book:o,leaves:a,sheet:l,set:f,tag:u}}var{sin:Ye,cos:Cu}=Math,Pr=(...s)=>new Ee().makeTranslation(...s);async function Zo(s){let e=await ds(s);Pn(e);let t=e.decor;t.position.set(-1.95,-5e-4,-.25),e.decor=new t.constructor,e.decor.add(t);let{actors:n,view:i,rot:r,ctx:o,r:a,buf:l,draw:c,decor:h}=e,u=Rn(e),f=u.joints,d=u.unit,p=u.scene.children.filter(C=>C.form?.mode===3),m=f.grip.parent.children[f.grip.parent.children.indexOf(f.grip)+1],g=f.head.children[0].children.filter(C=>Math.abs(C.position.x)===193&&C.position.y===674);if(g.length!==2||m.children.length!==2)throw Error("03 rig changed");let _=jo(e),S=Yo(e),x,b,I=[];function N(C,T){let R=m.children[C],z=C?1:-1,O=S.leaves[C],V=new A(z*153,351,57),H=new A(z*86,267,376),Y=H.clone().sub(V),B=T.reach,ne=new A(z*170,336,54),D=new A(z*(227+14*Ye(T.t*2)),163,73+93*T.weight*z*Ye(T.phase*Oe)+10*Ye(T.t*.94)),G=new A(z*.3905,-.071,.027-.046*T.open);C===1&&(G.y+=.075*Ye(Oe*T.turn));let J=O.localToWorld(G),le=m.worldToLocal(J.clone());D.lerp(le,B),D.x+=z*81*Ye(Oe*B);let he=D.clone().sub(ne),_e=Y.length(),Le=Math.max(0,he.length()-_e),We=Math.min(48,Le);ne.addScaledVector(he,We/he.length()),he.subVectors(D,ne);let Nt=he.length()/_e,Xe=Y.normalize(),Ue=new He().setFromUnitVectors(Xe,he.normalize()),Be=Xe.toArray(),bt=new Ee;for(let Ae=0;Ae<3;Ae++)for(let De=0;De<3;De++)bt.elements[Ae*4+De]+=(Nt-1)*Be[Ae]*Be[De];R.matrixAutoUpdate=!1,R.matrix.copy(Pr(...ne.toArray())).multiply(new Ee().makeRotationFromQuaternion(Ue)).multiply(bt).multiply(Pr(-V.x,-V.y,-V.z)),R.matrixWorldNeedsUpdate=!0,R.updateWorldMatrix(!0,!1),I[C]={scale:Nt,shift:We*d,delta:R.localToWorld(H).distanceTo(J),world:J}}function E(C,T){let R=qo(C,T),{weight:z,phase:O,settle:V,breath:H}=R;u.tick(R.rest,!1,0,!1,0,99,{life:{x:R.x,z:R.z,yaw:R.yaw,blink:R.blink,headTurn:0,speed:0,stride:0,focus:0,read:0,grip:1,release:0,offer:0,face:"neutral",rest:R.rest,prop:"none"}}),f.hips.scale.setScalar(d),f.grip.visible=!1,m.visible=!0,m.position.set(0,0,0),f.body.position.set(.034*z*Ye(Oe*O),.047*z*Ye(Oe*O)**2-.048*V,0),f.body.rotation.z=-.044*z*Ye(Oe*O),f.head.rotation.set(...R.head),f.head.position.y=684+H*3;for(let B=0;B<2;B++){let ne=B?1:-1,D=B?f.earR:f.earL;D.rotation.z=ne*(.04*Ye(C*1.81+B)+R.ear[B]),D.rotation.x=.025*Ye(C*2+B)-.51*R.ear[B],g[B].position.set(193*ne+R.eyeX,674+R.eyeY,339-ne*.305*R.eyeX)}f.tail.rotation.set(.049*Ye(R.rest*1.22),-.49+.37*V+.044*Ye(R.rest*1.4),.023*Ye(C*2.1)+.13*R.tail),f.hips.updateWorldMatrix(!0,!1);let Y=f.hips.matrixWorld.clone().invert();for(let[B,ne]of[f.footL,f.footR].entries()){let D=R.feet[B],G=new A(D.x,D.y,D.z);new Ee().makeRotationY(D.yaw).scale(new A(d,d,d)).setPosition(G).premultiply(Y).decompose(ne.position,ne.quaternion,ne.scale);let le=p[B+2],he=u.scene.worldToLocal(new A(D.x+.08*Ye(D.yaw),.006,D.z+.08*Cu(D.yaw)));le.position.copy(he),le.rotation.y=D.yaw-R.yaw,le.scale.set(.239*(1-2*D.y),1,.276*(1-2*D.y))}S.set(R);for(let B=0;B<2;B++)N(B,R);return n.updateMatrixWorld(!0),R}function v(C,{tap:T=16.4,mode:R="story",width:z=768,aspect:O=1}={}){let V=E(C,T),H=z,Y=Math.round(z/O);(!x||s.width!==H||s.height!==Y)&&(s.width=H,s.height=Y,x=new ImageData(new Uint8ClampedArray(l,a.image(),H*Y*4),H,Y),b="");let B=be(C,6.04,13.64)-be(C,24.02,28.6),ne=be(C,0,5.94)-be(C,6,11),D=be(C,18.86,20.45)-be(C,22.53,24.16),G=lt(-1.63,.235,be(C,5.72,10.92))-.09*B,J=1.18-.47*D,le=.05+.15*B+.55*D,he=.68-.3*B+.05*ne-1.9*D,_e=.274-.1*B+.55*D,Le=6.95-.52*ne-3.23*B-1.32*D;C>=24.02&&(Le-=1.76*be(C,24.02,28.6)),R==="wide"&&(G=-.82,J=1.16,le=0,he=.56,_e=.365,Le=7.36),R==="hands"&&(G=V.x,le=V.z+.5,J=.84,he=V.yaw-1.36,_e=.58,Le=2.31),Le*=Math.max(1,O);let We=[G,J,le,he,_e,Le].join("/");return i.makeRotationX(_e).multiply(r.makeRotationY(-he)).multiply(Pr(-G,-J,-le)),a.begin(H,Y,Le,We===b?1:0),b!==We&&(_.visible=he>-.6,c(h),a.save(),b=We),c(n),o.putImageData(x,0,0),V}return{render:v,pose:E,cat:u,j:f,eyes:g,prop:S,arms:m,grips:I,api:e}}var Jo={2:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,23,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,24,23,22,21,20,19,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,17,16,15,14,13,12,11,11,11,11,11,12,12,13,14,15,16,17,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,19,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,23,24,25,26,27,28,29,30,31,32,32,32,32,32,32,32,32,32,32,31,31,30,29,28,27,26,25,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,25,25,25,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,26,26,27,27,27,27,27,27,27,27,27,27,27,28,28,29,30,30,31,31,32,33,33,34,34,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,35,34,34,33,32,32,31,30,30,29,28,27,27,26,25,24,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23]],4:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,23,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,24,23,22,21,20,19,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,17,16,15,14,13,12,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,10,9,8,8,8,8,8,8,8,9,10,11,12,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,25,25,25,24,24,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,21,19,17,15,13,11,9,7,6,6,6,6,6,6,6,6,5,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,6,8,10,12,14,15,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,15,14,12,10,8,6,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,7,9,11,13,15,17,19,21,23,25,25,25,25,25,25,25,25,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,26,26,25,24,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,22,21,20,19,18,18,17,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,22,22,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],[15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,16,17,18,18,19,20,21,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,22,21,20,19,18,18,18,18,18,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17],[22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,24,25,26,27,28,29,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,31,32,33,32,31,31,31,31,31,31,31,31,30,29,28,27,26,25,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23]]};function _s(s){let e=s.joints,t=e.grip.parent.children[e.grip.parent.children.indexOf(e.grip)+1];for(let[n,i]of t.children.entries()){i.matrixAutoUpdate=!0,i.matrix.identity();let r=2*n-1,o=n?e.footR:e.footL;o.position.x=r*108,o.rotation.set(0,0,0),o.scale.setScalar(1);let a=s.scene.children.filter(l=>l.form?.mode===3)[n+2];a.position.set(r*108*s.unit,.006,.08),a.scale.set(.239,1,.276)}return t}function xs(s,e,t){let n=s.joints;n.body.position.set(e.sway,e.lift-e.sink,0),n.body.rotation.z=-.59*e.sway,n.hips.rotation.x=e.lean,s.scene.updateMatrixWorld(!0);let i=n.hips.matrixWorld.clone().invert();for(let[r,o]of[n.footL,n.footR].entries()){let a=e.feet[r],l=new A(a.x,a.y,a.z),c=new A(0,1,0);new Ee().compose(l,new He().setFromAxisAngle(c,a.yaw),new A().setScalar(s.unit)).premultiply(i).decompose(o.position,o.quaternion,o.scale),o.updateWorldMatrix(!0,!1),t.sole=Math.max(t.sole,o.getWorldPosition(new A).distanceTo(l));let u=s.scene.children.filter(p=>p.form?.mode===3)[r+2],f=s.scene.worldToLocal(l.clone());u.position.set(f.x,.006,f.z+.08);let d=1-a.y*2;u.scale.set(.239*d,1,.276*d)}}function $o(s,e){let t={sole:0};for(let[n,i]of e.entries()){let r=s.poses[n];if(i.scene.visible=r.visible,!r.visible)continue;_s(i),i.tick(r.clock,!1,-Math.PI/4,!1,0,99,{life:r});let o=i.joints;r.face==="talk"&&(o.shoulderR.rotation.z-=.65),o.head.rotation.x+=r.pitch,o.head.rotation.z+=r.tilt,o.earL.rotation.z-=r.ear,o.earR.rotation.z+=r.ear*.6;let a=o.tail.rotation,l=s.t*12,c=Math.floor(l),h=Jo[s.count][n],u=l-c,f=h[c],d=h[c+1],p=(d-(h[c-1]??f))/2,m=((h[c+2]??d)-f)/2;a.y=.12+.09*(f+u*(p+u*(3*(d-f)-2*p-m+u*(2*(f-d)+p+m))))+.028*Math.sin(r.clock*2.4),a.x=.115+.021*Math.sin(r.clock*2.45),a.z=.016*Math.cos(r.clock*1.7),xs(i,r,t)}return t}function Ko(s){let{group:e,actors:t,box:n,ball:i,tube:r,view:o,rot:a,r:l,buf:c,ctx:h,draw:u}=s;Pn(s);let f=e(t),d=[f,f,t,t].map((b,I)=>{let N=Rn({...s,actors:b});return I&&N.scene.traverse(E=>{let v=E.form;v&&([16755142,16751805,16755400,16751037,16751552,16354229].includes(v.col)?v.col=[0,9031160,16760183,11443450][I]:v.col===16741538&&(v.col=[0,5610463,16747865,8413656][I]))}),N}),p=e(s.shelf,-.54,2.165,.19);s.cyl(p,0,-.035,0,.25,.09,6768557),s.cyl(p,0,.032,0,.184,.055,16768888);let m=e(p,0,.34,.008);m.rotation.y=-.87;let g=new wn;for(let b=0;b<10;b++){let I=b*Math.PI/5,N=b%2?.156:.316;g[b?"lineTo":"moveTo"](-N*Math.sin(I),N*Math.cos(I))}g.closePath();let _=s.shape("keepsake-star",()=>new fi(g,{depth:.083,bevelSegments:2,bevelSize:.026,bevelThickness:.034}));s.obj(m,_,16759081,0,0,-.041,.77),i(m,-.022,.021,.073,.052,.052,.023,16775920);let S="",x;return(b,I="full",N=!1)=>{f.position.x=0,f.updateMatrixWorld(!0);let E=$o(b,d),v=I==="lite"?552:864,C=Math.round(v*746/864);(h.canvas.width!==v||!x)&&(h.canvas.width=v,h.canvas.height=C,x=new ImageData(new Uint8ClampedArray(c,l.image(),v*C*4),v,C),S="");let T=b.focus||0,R=T===2,z=R?6.9:T?6.52:14.45;o.makeRotationX(R?.48:T?.3:.441).multiply(a.makeRotationY(R?-.14:T?2.05:-.69813)),o.elements[13]=R?-2.34:T?-.64:-1.05,o.elements[12]=R?1.74:.57*T;for(let V of[s.left,s.right,s.lowLeft,s.lowRight,s.lamp,s.couch,s.basket])V.visible=T!==1;let O=v+"/"+T;return l.begin(v,C,z,+(S===O)),S!==O&&(u(s.decor),l.save(),S=O),u(t),h.putImageData(x,0,0),E}}var Lr=Math.PI;var Si=(s,e,t)=>s+(e-s)*t,ys=s=>Math.min(1,Math.max(0,s)),Ru=s=>ys(s)**2*(3-2*ys(s)),Dr=(s,e,t)=>s+Math.atan2(Math.sin(e-s),Math.cos(e-s))*t;var Qo=s=>(s-6)*.75,Iu=(s,e=.22)=>(s<e?s*s/(2*e):s>1-e?1-e-(1-s)**2/(2*e):s-e/2)/(1-e);function ea(s,e,t,n){let i=s.findLastIndex(([T])=>e>=T),[r,o,a]=s[Math.max(0,i)],[l,c,h]=s[i+1]||[r,o,a],u=t[o],f=t[c],d=Math.hypot(f[0]-u[0],f[1]-u[1]),p=Math.abs(Dr(a,h,1)-a),m=Math.ceil(Math.max(d/.48,p/.62)),g=m>0&&e>=r&&e<l,_=g?Iu(ys((e-r)/(l-r)))*(m+1):0;function S(T){let R=m?ys(T/m):0;return{x:Qo(Si(u[0],f[0],R)),z:Qo(Si(u[1],f[1],R)),yaw:Dr(a,h,R)}}let x=S(_),b=Math.floor(_),I=Ru(_-b),N=d===0,E=[-1,1].map((T,R)=>{let z=Y=>{let{x:B,z:ne,yaw:D}=S(Y),G=B+T*.22248*Math.cos(D),J=ne-T*.22248*Math.sin(D);return{x:G,z:J,y:n(G,J,D),yaw:D}},O=b%2===R,V=z(b-+O),H=z(b+ +O);return{planted:!g||!O,x:Si(V.x,H.x,I),z:Si(V.z,H.z,I),y:Si(V.y,H.y,I)+(O?(N?.069:.101)*Math.sin(Lr*I)**2:0),yaw:Dr(V.yaw,H.yaw,I)}}),v=g?Math.min(1,_,m+1-_)*(N?.55:1):0,C=Math.sin(_*Lr)*v;return{...x,feet:E,sway:.029*C,lift:.026*C*C,stride:_*Lr,speed:v,station:g?c:o,run:g}}var Pu=["gather","talk","cards","shelf"],ia=["A","B","C","D"],ta=[0,3e3,9e3,12e3,15e3,18e3,21e3,24e3,26e3,3e4],Lu=1.39,Du={gather:["\u81EA\u7531\u6B69\u884C","\u5171\u901A\u306E\u5834\u6240\u3078","\u4E92\u3044\u306B\u9593\u3092\u7A7A\u3051\u308B","\u4E2D\u592E\u3092\u898B\u308B","\u96A3\u306B\u76EE\u3092\u5411\u3051\u308B","\u8033\u3092\u50BE\u3051\u308B","\u4E2D\u592E\u3078\u5411\u304D\u76F4\u308B","\u5225\u308C\u306E\u76EE\u914D\u305B","\u5225\u3005\u306E\u5834\u6240\u3078"],talk:["\u81EA\u7531\u6B69\u884C","\u5E2D\u3078\u5411\u304B\u3046","\u9806\u306B\u8170\u3092\u4E0B\u308D\u3059","\u8A71\u3059\u3057\u3050\u3055","\u76F8\u624B\u304C\u5FDC\u3058\u308B","\u6B21\u306E\u3057\u3050\u3055","\u3046\u306A\u305A\u304D\u304C\u8FD4\u308B","\u7ACB\u3061\u4E0A\u304C\u308B","\u5E2D\u3092\u96E2\u308C\u308B"],cards:["\u81EA\u7531\u6B69\u884C","\u5353\u3092\u56F2\u3080","\u8170\u3092\u4E0B\u308D\u3059","\u88CF\u5411\u304D\u3067\u4E00\u679A\u51FA\u3059","\u6B21\u306E\u4E00\u679A\u3092\u7F6E\u304F","\u4E00\u679A\u3092\u305D\u3063\u3068\u6ED1\u3089\u305B\u308B","\u624B\u3092\u5F15\u3044\u3066\u5F85\u3064","\u672D\u3092\u7247\u3065\u3051\u3066\u7ACB\u3064","\u5353\u3092\u96E2\u308C\u308B"],shelf:["\u5225\u3005\u306B\u6B69\u304F","\u68DA\u3078\u5BC4\u308B","\u6A2A\u306B\u4E26\u3093\u3067\u773A\u3081\u308B","\u54C1\u304B\u3089\u76F8\u624B\u3078\u8996\u7DDA\u3092\u79FB\u3059","\u96A3\u304C\u3046\u306A\u305A\u304F","\u3082\u3046\u4E00\u5EA6\u773A\u3081\u308B","\u8FD4\u4E8B\u306E\u3057\u3050\u3055","\u76EE\u3067\u6328\u62F6\u3059\u308B","\u5DE6\u53F3\u306B\u96E2\u308C\u308B"]},Mt=s=>Number.isSafeInteger(s)&&s>0,Ur=(s,e)=>Array.isArray(s)&&s.length===e.length&&e.every(t=>s.includes(t)),Nr=s=>{let e=Math.min(1,Math.max(0,s));return e*e*(3-2*e)},vs=(s,e,t)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t],na=(s,e)=>Math.hypot(s[0]-e[0],s[1]-e[1]);function Ms(s="shelf",e=3,t=1){let n=ia.slice(0,e);return{fixture:!0,mode:"rehearsal",round:t,activity:s,now:0,layoutRev:1,grantRev:1,until:6e4,roster:n.map((i,r)=>({id:i,rev:1,presence:r?"visiting":"home",room:"demo",visit:"fx-"+i,seq:1,until:6e4,sole:!0,connected:!0,family:!0,mutual:!0,participate:!0,voiceGesture:!0,prop:!0})),viewers:[...n],accept:!0,online:!0,quiet:!1,visible:!0,enabled:!0,cancel:!1,recall:!1,delivery:!1,tap:null,reduced:!1,item:s==="shelf"?{asset:"fx-shell",rev:1,until:6e4,display:[...n],topic:[...n],owner:!0,thirdPartyClear:!0}:null,occupied:[],obstacle:null}}function Fr(s,e,t){if(s==="shelf"){let r=6+2.94*(t-(e-1)/2);return[[r,9.3],[r,8.4-t%2*.6],[r,2.8]]}let n=[[-1,0],[1,0],[0,-1],[0,1]][t],i=r=>[6+r*n[0],6+r*n[1]];return[i(4.55),i(4.05),i(2.42)]}var sa=(s,e)=>s+"-point-"+e,ra=s=>s==="talk"||s==="cards";function Uu(s,e){return["stage","lane","activity-"+s,...e.flatMap((t,n)=>["actor-"+t,sa(s,n),...ra(s)?["seat-"+n]:[]]),...s==="shelf"?["display"]:s==="cards"?["table","card"]:[]]}var Ve=(s,e)=>({schema:"K06/1",simulation:!0,phase:s,reason:e,until:null,elapsed:0,step:-1,phrase:"",token:null,revision:null,activity:null,members:[],speaker:null,fiction:null,goal:null,object:null,prop:null,locked:[],layoutRev:null,contact:!1,realVisit:!1,commands:[],effects:[],facts:[]});function Nu(s){if(s.fixture!==!0||s.mode!=="rehearsal"||s.enabled!==!0||s.visible!==!0||!Pu.includes(s.activity)||!Mt(s.round)||!Mt(s.layoutRev)||!Mt(s.grantRev)||!Array.isArray(s.roster)||s.roster.length<2||s.roster.length>4)return Ve("ordinary","no_session");if(s.online!==!0||s.roster.some(t=>!t||t.connected!==!0||t.sole!==!0||t.room!=="demo"||!Mt(t.seq)||!Mt(t.rev)||t.visit!=="fx-"+t.id))return Ve("checking","presence_unknown");let e=s.roster.map(t=>t.id);if(!e.every((t,n)=>t===ia[n])||!Ur(s.viewers,e))return Ve("ordinary","audience");if(!Mt(s.until)||s.now>=s.until||s.accept!==!0||s.recall!==!1||s.quiet!==!1||s.roster.some((t,n)=>t.family!==!0||t.mutual!==!0||!Mt(t.until)||s.now>=t.until||t.presence!==(n===0?"home":"visiting")))return Ve("hide_guests","visit_stop");if(s.delivery!==!1||s.reduced!==!1||s.cancel!==!1||s.roster.some(t=>t.participate!==!0||(s.activity==="talk"||s.activity==="shelf")&&t.voiceGesture!==!0||s.activity==="cards"&&t.prop!==!0))return Ve("ordinary","yield");if(s.activity==="shelf"){let t=s.item;if(!t||t.asset!=="fx-shell"||!Mt(t.rev)||!Mt(t.until)||s.now>=t.until||t.owner!==!0||t.thirdPartyClear!==!0||!Ur(t.display,e)||!Ur(t.topic,e))return Ve("ordinary","unavailable")}return null}function Fu(s){return JSON.stringify([s.activity,s.layoutRev,s.grantRev,s.roster.map(e=>[e.id,e.rev,e.visit,e.seq]),s.activity==="shelf"?s.item?.rev:null])}function Ou(s){if(s.obstacle===null)return!0;let e=s.obstacle;return!Array.isArray(e)||e.length!==2||!e.every(Number.isFinite)?!1:s.roster.every((t,n)=>{let[i,,r]=Fr(s.activity,s.roster.length,n),o=Math.max(0,Math.min(1,((e[0]-i[0])*(r[0]-i[0])+(e[1]-i[1])*(r[1]-i[1]))/na(i,r)**2));return na(vs(i,r,o),e)>Lu+.5})}function Bu(s,e,t,n,i){let r=s.activity,o=s.roster.length,a=s.now-e,l=ta.findLastIndex(g=>g<=a),c=s.roster.map(g=>g.id),h=a>=12e3&&a<24e3?Math.floor((a-12e3)/3e3)%o:-1,u=h>=0&&(r==="talk"||r==="shelf"),f=h>=0&&r==="cards",d=s.roster.map((g,_)=>{let[S,x,b]=Fr(r,o,_);return a<3e3?vs(S,x,Nr(a/3e3)):a<26e3?vs(x,b,Nr((a-3e3-_*430)/4500)):vs(b,x,Nr((a-26e3-(o-_-1)*240)/3250))}),p=r==="shelf"?[6,.5]:[6,6],m=s.roster.map(({id:g,rev:_},S)=>{let x=a<3e3||a>=3e3+S*430&&a<7500+S*430||a>=26e3+(o-S-1)*240&&a<29250+(o-S-1)*240,[b,I]=d[S],N=ra(r),E=h===S,v=i===g&&!x&&!f&&!u&&l===2&&!N,C=u?E?l%2?(S+1)%o:(S+o-1)%o:h:r==="gather"&&h>=0?(S+1)%o:-1,T=C>=0?d[C]:x?Fr(r,o,S)[a>=26e3?1:2]:p;return{id:g,rev:_,seq:s.roster[S].seq,x:b,z:I,face:T,focus:v?"viewer":x?"front":C>=0?"peer":"point",peer:C>=0?c[C]:null,anchor:sa(r,S),seat:N?"seat-"+S:null,beat:v?"glance":x?"walk":a<9e3||a>=26e3?"wait":N&&l===2?"sit":N&&l===7?"stand":u?E?l%2?"gesture":"nod":"listen":f&&E?"card":"observe",seated:N&&a>=12e3&&a<24e3,hand:f&&E?(a-12e3)%3e3<1800?"place":"draw_back":"free",tap:v}});return{...Ve("playing","fixture"),activity:r,phase:"playing",step:l,elapsed:a,token:"fx-group-"+s.round,revision:s.grantRev,layoutRev:s.layoutRev,phrase:Du[r][l],members:m,speaker:u?c[h]:null,fiction:u?"gesture_only":null,goal:{id:r==="shelf"?"demo-shelf":r==="cards"?"demo-table":"demo-middle",rev:s.layoutRev},object:r==="shelf"?{id:"fx-shell",rev:s.item.rev}:null,prop:f?"blank_card":null,locked:n,until:Math.min(t,e+ta[l+1])}}function bs(){let s=0,e=-1,t=null,n=new Set,i=new Map;function r(o){let a=o.round,l=g=>(t?.round===a&&(t=null),Mt(a)&&(n.add(a),i.delete(a)),g),c=Nu(o);if(c)return l(c);if(!Number.isSafeInteger(o.now)||o.now<0||o.now<e)return l(Ve("checking","clock"));if(e=o.now,t&&e>=t.expiry){let g=t.round;if(n.add(g),t=null,g===a)return Ve("done","ended")}if(n.has(a)||!i.has(a)&&a<s&&t?.round!==a)return Ve("ordinary","closed");let h=Fu(o),u=o.roster.map(g=>g.id),f=Uu(o.activity,u);if(t?.round===a&&t.key!==h||i.has(a)&&i.get(a).key!==h)return l(Ve("ordinary","changed"));s=Math.max(s,a);let d=Math.min(o.until,...o.roster.map(g=>g.until),o.activity==="shelf"?o.item.until:1/0),p=i.get(a);if(p&&o.now>=p.deadline)return l(Ve("ordinary","wait_expired"));let m=!Array.isArray(o.occupied)||f.some(g=>o.occupied.includes(g))||!Ou(o);if(t?.round===a){if(m)return l(Ve("ordinary","release"))}else{if(t||m)return p||i.set(a,{key:h,deadline:Math.min(o.now+3e3,d)}),{...Ve("wait","reserved_or_blocked"),until:i.get(a).deadline};if(i.delete(a),d-o.now<3e4)return l(Ve("ordinary","insufficient_window"));t={round:a,key:h,start:o.now,expiry:o.now+3e4,locks:f}}return t.expiry=Math.min(t.expiry,d),o.now>=t.expiry?l(Ve("done","ended")):Bu(o,t.start,t.expiry,[...t.locks],o.tap)}return{tick:r,busy:()=>t!==null}}var Ut=[7.03,6.18],oa=2.23,ln={radius:.931,height:.446,topRadius:.862},Fn={radius:.693,height:.018},Ss=5e-4,{sin:ut,cos:Lt,PI:Dt,atan2:Un,hypot:la}=Math,gt=s=>(s-6)*.75,Nn=[Dt/2,-Dt/2,0,Dt].map((s,e)=>({id:"seat-"+e,x:Ut[0]-oa*ut(s),z:Ut[1]-oa*Lt(s),yaw:s})),aa=[[4.78,9.52],[9.5,2.72],[4.66,3.52],[9.08,9.47]],Dn={},zu=Nn.map(({x:s,z:e,yaw:t},n)=>{let[i,r]=aa[n],o=Un(s-i,e-r),a=n*.32,l="from"+n,c="seat"+n;Dn[l]=[i,r],Dn[c]=[s,e];let h=26+n*.08,u="to"+n;Dn[u]=aa[[2,3,1,0][n]];let f=Un(Dn[u][0]-s,Dn[u][1]-e);return[[0,l,o+.3],[1.67+a,l,o],[2.2+n*.11,l,o],[5.85+n*.11,c,o],[7.16+a,c,t],[h,c,t],[h+1,c,f],[29.98-n*.02,u,f]]}),ca=s=>Math.max(0,Math.min(s,1)),ku=s=>ca(s)**2*(3-2*ca(s)),Or=(s,e,t)=>ku((s-e)/(t-e)),ht=(s,e,t,n,i)=>Or(s,e,t)*(1-Or(s,n,i)),Vu=(s,e)=>ht(s,9.18+e*.31,10.61+e*.31,24.1+(3-e)*.17,25.38+(3-e)*.17),Hu=(s,e,t)=>{let n=bs(),i=Ms(e,s);return n.tick(i),n.tick({...i,now:Math.min(29999,Math.round(t*1e3))})},ha=[[0,0,43*.00206]];for(let s=0;s<12;s++){let e=s*Dt/6,t=n=>Math.sign(n)*Math.abs(n)**.91;ha.push([Math.fround(47*t(ut(e)))*.00206,6*.00206,Math.fround(62+89*t(Lt(e)))*.00206])}function Gu(s,e){let t=Dt/12,n=(Un(s,e)+Dt*2)%t-t/2;return la(s,e)*Lt(n)<=Fn.radius*Lt(t/2)?Fn.height:Ss}function Wu(s,e,t,n,i){let r=ut(i),o=Lt(i),a=Ss;for(let[l,c,h]of ha)a=Math.max(a,Gu(t-s+o*l+r*h,n-e+o*h-r*l)-c);return a}function ua(s,e=4,t="talk",n=null){s=Math.max(0,Math.min(s,30));let i=t==="cards",r=s>=12&&s<24,o=Math.floor((s-12)/3),a=s-12-3*o;n??=Hu(e,t,s);let l=r?o%e:-1,c=n.members,h=zu.map((d,p)=>{if(p>=e)return{visible:!1,x:0,z:0};let m=s+[.33,2.52,1.24,3.72][p],g=Ln({scene:"idle",seconds:6,commands:[]},{seed:283+p,phase:0},m%6),_=Nn[p],S=gt(_.x),x=gt(_.z),b=(H,Y,B)=>Wu(S,x,H,Y,B),I=ea(d,s,Dn,b),N=Vu(s,p),E={...g,...I,clock:m,visible:!0,rest:m,sit:N,pitch:.19,tilt:0,ear:0,headTurn:0,sink:0,lean:0,blink:m%3.72<.113,face:"neutral",friend:0,reach:0},v=.21*p,C=ht(s,7.7+v,8.29+v,26,26.5),T=ht(s,8.8+p*.31,10.06+p*.31,24.65+(3-p)*.17,25.5+(3-p)*.17);for(let[H,Y]of E.feet.entries()){let B=9.03+p*.31+H*.5,ne=24.44+(3-p)*.17+(1-H)*.5,D=ht(s,B,B+.5,ne,ne+.5),G=(H*2-1)*.052*D;Y.x+=ut(E.yaw)*.221*D+Lt(E.yaw)*G,Y.z+=Lt(E.yaw)*.221*D-ut(E.yaw)*G,Y.planted=Y.planted&&(D===0||D===1),Y.y+=.071*ut(Dt*D)**2,Y.yaw+=(H*2-1)*D*.09}for(let H of E.feet)H.y=Math.max(H.y,b(H.x,H.z,H.yaw));let R=1-Or(la(E.x-S,E.z-x),.42,.88);E.lift+=Ss+(Fn.height-Ss)*R,E.lean=-.033*N,E.pitch+=.194*T,E.ear=.11*T;let z=(H,Y)=>{let B=Nn[H];return Un(ut(Un(B.x-_.x,B.z-_.z)-E.yaw),Lt(Un(B.x-_.x,B.z-_.z)-E.yaw))},O=ht(a,.18,.57,2.19,2.88),V=l===p;if(r){let H=c[p]?.peer,Y=H?"ABCD".indexOf(H):-1,B=V?0:.08+(p+o)%e*.078,ne=ht(a,.04+B,.57+B,2.22+B,2.94),D=c[l]?.peer===c[p]?.id;if(i)E.pitch+=.37*ne,E.headTurn=(V?-.19:.36*z(l))*O,E.reach=V?ht(a,.24,1.22,1.8,2.51):0,E.ear+=.15*ne,V||(E.tilt=.09*(p%2?1:-1)*ne);else{E.headTurn=Y>=0?z(Y)*ne:0,E.pitch-=.076*ne;let G=ht(a,1.38+B,1.67+B,1.74+B,2.16+B),J=V&&(a>.53&&a<.95||a>1.11&&a<1.71);E.face=J?"talk":D&&a>1.8&&a<2.17?"happy":"neutral",E.pitch+=V?.084*O*ut(a*5.1):D?.205*G:.06*G,E.friend=V?.45*ht(a,.18,.8,1.35,2.24):0,E.tilt=(p%2?1:-1)*ne*(V?.15:.085),E.ear+=.18*ht(a,B,.26+B,.49+B,1.11+B)}}return E.pitch+=.124*ut(N*Dt),E.headTurn-=C*.11*ut(m*1.278),E.lift+=.029*ut(Dt*N),E}),u={x:0,z:0,yaw:.18,visible:i};if(i&&r){let d=Nn[l],p=.58*ht(a,.03,.89,1.21,1.8);u.x=-ut(d.yaw)*p,u.z=-Lt(d.yaw)*p,u.yaw+=ht(a,.07,1.01,1.35,2.2)*(.16+d.yaw*.45)}let f=s<2?"\u5353\u306B\u6C17\u3065\u304F":s<7.98?"\u305D\u308C\u305E\u308C\u306E\u5E2D\u3078":s<9?"\u5411\u304D\u3092\u63C3\u3048\u308B":s<12?"\u8170\u3092\u4E0B\u308D\u3059":s<24?i?"\u672D\u3092\u898B\u9001\u308B":"\u58F0\u3092\u304B\u3051\u308B\u3057\u3050\u3055":s<26?"\u7ACB\u3061\u4E0A\u304C\u308B":s<29.95?"\u305D\u308C\u305E\u308C\u306E\u5834\u6240\u3078":"\u8A66\u5199\u304C\u7D42\u4E86";return{t:s,count:e,poses:h,card:u,mode:t,who:l,beat:a,caption:f}}var da={2:[[28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,27,27,26,25,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,25,26,27,28,29,30,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,31,30,29,28,27,26,25,24,23,22,21,20,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19],[24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,25,24,23,22,21,20,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19]],3:[[28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,27,27,26,25,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,25,26,27,28,29,30,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,31,30,29,28,27,26,25,24,23,22,21,20,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,23,24,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,25,24,23,22,21,20,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19],[12,12,12,12,12,12,13,13,13,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,14,14,13,13,13,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12]],4:[[28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,27,27,26,25,24,23,22,21,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,22,23,24,25,26,27,28,30,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,31,30,28,26,24,23,22,21,20,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,23,24,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,25,24,23,22,21,20,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19],[12,12,12,12,12,12,13,13,13,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,14,14,13,13,13,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,28,28,27,26,25,24,23,22,22,21,21,21,21,20,20,20,20,19,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,17,16,15,14,14,14,13,13,12,12,11,11,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10]]};function fa(s,e){let t={sole:0};for(let[n,i]of e.entries()){let r=s.poses[n];if(i.scene.visible=r.visible,!r.visible)continue;i.joints.footL.matrixAutoUpdate=i.joints.footR.matrixAutoUpdate=!0,_s(i),i.tick(r.clock,!1,-Math.PI/4,!1,0,99,{life:r});let o=i.joints;r.face==="talk"&&(o.shoulderR.rotation.z-=.65),o.head.rotation.x+=r.pitch,o.head.rotation.z+=r.tilt,o.earL.rotation.z-=r.ear,o.earR.rotation.z+=r.ear*.6;let a=o.tail.rotation,l=s.t*12,c=Math.floor(l),h=da[s.count][n],u=l-c,f=h[c],d=h[c+1],p=(d-(h[c-1]??f))/2,m=((h[c+2]??d)-f)/2;a.y=.12+.09*(f+u*(p+u*(3*(d-f)-2*p-m+u*(2*(f-d)+p+m))))+.028*Math.sin(r.clock*2.4),a.x=.115+.021*Math.sin(r.clock*2.45),a.z=.056*r.sit+.016*Math.cos(r.clock*1.7),o.shoulderR.rotation.set(-1.23*r.reach+(1-r.reach)*o.shoulderR.rotation.x,-.52*r.reach,o.shoulderR.rotation.z,"YXZ"),o.shoulderR.rotation.z+=.1*r.reach,o.shoulderL.rotation.x-=.31*r.sit,r.sink=50*o.hips.scale.y*Math.cos(r.lean)*r.sit,xs(i,r,t);let g=o.hips.matrixWorld.clone().invert();for(let[S,x]of[o.footL,o.footR].entries()){let b=r.feet[S];x.matrixAutoUpdate=!1,x.matrix.compose(new A(b.x,b.y,b.z),new He().setFromAxisAngle(new A(0,1,0),b.yaw),new A().setScalar(i.unit)).premultiply(g),x.matrixWorldNeedsUpdate=!0}i.scene.children.filter(S=>S.form?.mode===3).forEach((S,x)=>S.position.y=x<2?.021:Math.max(.004,r.feet[x-2].y+.003))}return t}function pa(s){let{group:e,actors:t,box:n,ball:i,tube:r,view:o,rot:a,r:l,buf:c,ctx:h,draw:u}=s;Pn(s);let f=e(t),d=[f,f,t,t].map((I,N)=>{let E=Rn({...s,actors:I});return N&&E.scene.traverse(v=>{let C=v.form;C&&([16755142,16751805,16755400,16751037,16751552,16354229].includes(C.col)?C.col=[0,9031160,16760183,11443450][N]:C.col===16741538&&(C.col=[0,5610463,16747865,8413656][N]))}),E}),p=Nn.map(({x:I,z:N,yaw:E},v)=>{let C=e(s.decor,gt(I),0,gt(N));C.rotation.y=E;let T=[12866435,4159161,12740672,8286148][v];return s.cyl(C,0,.006,0,Fn.radius,.012,T),s.cyl(C,0,.015,0,Fn.radius,.006,[16770543,14415615,16770228,15065087][v]),C}),m=e(s.decor,gt(Ut[0]),0,gt(Ut[1])),g=(I,N,E,v,C=N)=>s.cyl(m,0,I,0,N,E,v,C);s.shadow(m,0,0,1.16,1.16,.41),g(.052,.57,.1,7891890,.63),g(.14,.256,.125,16772048,.466),g(.243,.397,.177,16770764,.256),g(.314,.87,.078,11497884,.754),g(.375,ln.radius,.085,16768444,.906),g(.418,.907,.04,16775390),g(.4385,.879,.009,3898769),g(.4445,ln.topRadius,.003,7318456);let _=e(t,gt(Ut[0]),0,gt(Ut[1])),S=e(_);n(S,0,ln.height+.009,0,.296,.018,.42,16775125,.008),n(S,0,ln.height+.019,0,.26,.002,.384,9070541),n(S,0,ln.height+.021,0,.228,.002,.352,16772575),n(S,0,ln.height+.023,0,.212,.002,.336,9730266);let x="",b;return(I,N="full",E=!1)=>{f.position.x=0,f.updateMatrixWorld(!0);let v=fa(I,d);for(let[ne,D]of p.entries())D.visible=ne<I.count;S.visible=I.card.visible,S.position.set(I.card.x,0,I.card.z),S.rotation.y=I.card.yaw;let C=N==="lite"?552:864,T=Math.round(C*746/864);(h.canvas.width!==C||!b)&&(h.canvas.width=C,h.canvas.height=T,b=new ImageData(new Uint8ClampedArray(c,l.image(),C*T*4),C,T),x="");let R=I.focus||0,z=R?8.48:14.45,O=R?I.count===2?.02:-.785:-.41,V=R?I.count===2?.36:1.02:.514;o.makeRotationX(V).multiply(a.makeRotationY(O));let H=gt(Ut[0]),Y=gt(Ut[1]);o.elements[13]=R?-.85*Math.cos(V)+Math.sin(V)*(-H*Math.sin(O)+Y*Math.cos(O)):-1.02,o.elements[12]=R?-(H*Math.cos(O)+Y*Math.sin(O)):0;let B=C+"/"+R+"/"+I.count;return l.begin(C,T,z,+(x===B)),x!==B&&(u(s.decor),l.save(),x=B),u(t),h.putImageData(b,0,0),v}}var zn={door:[9.5,-1.5],pane:[9.5,3.78],pause:[8.12,3.36],near:[5.76,3.27],middle:[8.6,4.86],home:[5.21,6.53],far:[5.01,6.32],palm:[5.87,9.65],orb:[9.05,8.45],pass:[9.5,8.7],turn:[9.5,5.03],stop:[9.4,6.12],sidestep:[5.89,4.36]},On={star:[1.02,2.27],glass:[4.32,.13],palm:[1.55,7.61],tent:[1.35,10.54],door:[9.5,0]},hn=Math.PI,Xu=(s,e)=>Math.atan2(s,e),Bn=(s,e,t)=>s+(e-s)*t,Ts=s=>Math.min(1,Math.max(0,s)),ga=s=>Ts(s)**2*(3-2*Ts(s)),As=(s,e,t)=>s+Math.atan2(Math.sin(e-s),Math.cos(e-s))*t,qu=(s,e)=>Xu(e[0]-s[0],e[1]-s[1]),ma=s=>(s-6)*.75,Ai={2:[9,34.8],4:[0,39.4]},ju=[[0,"\u5C0F\u3055\u306A\u30C6\u30F3\u30C8\u3092\u898B\u306B"],[5.2,"\u5165\u308A\u53E3\u3092\u8B72\u308B"],[9,"\u6843\u8272\u306E\u5B50\u304C\u904A\u3073\u306B\u6765\u308B"],[11.9,"\u7A93\u306E\u661F\u306B\u6C17\u3065\u304F"],[13.48,"\u68DA\u306E\u661F\u3092\u898B\u3064\u3051\u308B"],[16.6,"\u3044\u3063\u3057\u3087\u306B\u3001\u540C\u3058\u661F\u3092"],[17.92,"\u6843\u8272\u306E\u5B50\u304C\u76F8\u624B\u3092\u898B\u308B"],[19.24,"\u5C11\u3057\u9045\u308C\u3066\u3001\u3046\u306A\u305A\u304F"],[20.9,"\u3082\u3046\u4E00\u5EA6\u3001\u661F\u3092\u898B\u308B"],[22,"\u5225\u306E\u5834\u6240\u3078"],[24.4,"\u3075\u3068\u3001\u76EE\u304C\u5408\u3046"],[26.3,"\u5225\u308C\u306E\u76EE\u914D\u305B"],[29.1,"\u4E00\u4EBA\u305A\u3064\u3001\u51FA\u53E3\u3078"],[34,"\u6700\u5F8C\u306B\u3082\u3046\u4E00\u5EA6\u3001\u632F\u308A\u8FD4\u308B"]],ws=[[[9,"door",0],[11.87,"pane",-.66],[12.58,"pane",-1.35],[13.37,"pane",-1.35],[14.55,"pause",-1.74],[16.42,"near",-1.73],[17.9,"near",-1.73],[18.85,"near",-.69],[20.37,"near",-.69],[21.22,"near",-1.73],[21.84,"near",-1.73],[23.04,"near",.97],[24.72,"middle",.58],[25.42,"middle",-.53],[25.53,"middle",-.53],[26.71,"middle",2.52],[27.43,"pane",hn],[29.08,"door",hn]],[[0,"home",1.92],[10.15,"home",1.92],[11.32,"home",2.11],[13.31,"home",2.11],[14.43,"home",3.66],[15.39,"far",4.07],[18.45,"far",4.07],[19.28,"far",2.8],[20.21,"far",2.8],[21.1,"far",4.07],[22.28,"far",4.07],[23.58,"far",2.09],[24.6,"home",1.82],[26.42,"home",1.82],[27.53,"home",2.13],[29.09,"home",2.13],[30.22,"home",2.88],[31.78,"sidestep",2.34],[33.46,"sidestep",.06],[35.26,"sidestep",.06],[36.5,"sidestep",1.81],[37.42,"sidestep",2.16],[38.51,"home",2.07]],[[.15,"door",0],[3.6,"pass",-.36],[5.39,"palm",-1.4],[10.11,"palm",-1.4],[11.57,"palm",-2.64],[24.22,"palm",-2.64],[25.69,"palm",-1.65],[33.72,"palm",-1.65],[35.1,"palm",1.4],[36.44,"pass",2.46],[39.38,"door",hn]],[[5.51,"door",0],[8.23,"stop",-.03],[9.5,"orb",-.32],[10.75,"orb",-2.22],[23.04,"orb",-2.22],[24.31,"orb",-1.68],[28.9,"orb",-1.68],[29.96,"orb",-3.1],[33.56,"door",hn]]],Yu=[ws[0].filter(([s])=>s<25.53).concat([[25.8,"middle",.2],[27.61,"orb",.11],[28.83,"orb",-1.34],[29.83,"orb",-1.34],[31.15,"orb",-3.12],[34.78,"door",-Math.PI]]),ws[1].filter(([s])=>s<26.42).concat([[26.93,"home",1.04],[29.5,"home",1.04],[32.24,"home",2.12]]),...ws.slice(2)],Zu=(s,e=.22)=>(s<e?s*s/(2*e):s>1-e?1-e-(1-s)**2/(2*e):s-e/2)/(1-e);function Ju(s,e){let t=s.findLastIndex(([v])=>e>=v),[n,i,r]=s[Math.max(0,t)],[o,a,l]=s[t+1]||[n,i,r],c=zn[i],h=zn[a],u=Math.hypot(h[0]-c[0],h[1]-c[1]),f=Math.abs(As(r,l,1)-r),d=Math.ceil(Math.max(u/.48,f/.62)),p=d>0&&e>=n&&e<o,m=p?Zu(Ts((e-n)/(o-n)))*(d+1):0;function g(v){let C=d?Ts(v/d):0;return{x:ma(Bn(c[0],h[0],C)),z:ma(Bn(c[1],h[1],C)),yaw:As(r,l,C)}}let _=g(m),S=Math.floor(m),x=ga(m-S),b=u===0,I=[-1,1].map((v,C)=>{let T=V=>{let{x:H,z:Y,yaw:B}=g(V);return{x:H+v*.22248*Math.cos(B),z:Y-v*.22248*Math.sin(B),yaw:B}},R=S%2===C,z=T(S-+R),O=T(S+ +R);return{x:Bn(z.x,O.x,x),z:Bn(z.z,O.z,x),y:R?(b?.059:.096)*Math.sin(hn*x)**2:0,yaw:As(z.yaw,O.yaw,x)}}),N=p?Math.min(1,m,d+1-m)*(b?.55:1):0,E=Math.sin(m*hn)*N;return{..._,feet:I,sway:.029*E,lift:.026*E*E,stride:m*hn,speed:N,station:p?a:i,run:p}}function _a(s,e=4,t=!0){let n=(o,a)=>ga((s-o)/(a-o)),i=(o,a,l,c)=>n(o,a)*(1-n(l,c)),r=(e===2?Yu:ws).map((o,a)=>{let l=s+[.32,1.6,3.7,.95][a],h={...Ln({scene:"idle",seconds:6,commands:[]},{seed:315+a,phase:0},l%6),...Ju(o,s),clock:l,rest:l,pitch:.18,tilt:0,ear:0,tail:0,headTurn:0,sink:0,lean:0,face:"neutral",blink:l%3.63<.115};return h.visible=a<e&&(a===1||s>=o[0][0]&&s<o.at(-1)[0]),h});for(let[o,a]of r.entries()){if(a.pitch=.185,a.headTurn=.045*Math.sin(a.clock*1.43),!t)continue;let l=(u,f,d=.3)=>{let p=qu([a.x/.75+6,a.z/.75+6],u),m=As(a.yaw,p,1)-a.yaw;a.headTurn=Bn(a.headTurn,Math.max(-.85,Math.min(.85,m))-.11*Math.sin(a.clock*1.8*.71),f),a.pitch=Bn(a.pitch,d,f)},c=r[o===0?1:0],h=[c.x/.75+6,c.z/.75+6];if(o<2){o?l(h,i(9.13,9.84,13.01,14.09)):l(On.glass,i(11.4,12.12,13.02,13.88),-.01);let u=o?14.13:13.27;l(On.star,i(u,u+.74,21.7,22.61),.095);let f=o?i(18.31,18.93,20.02,20.93):i(17.7,18.36,20.16,21);l(h,f);let d=o?19.27:18.34,p=i(d-.16,d,d+.44,d+.68);a.ear=.25*i(u-.24,u,u+.04,u+.43)+.19*f,a.pitch+=.21*i(d,d+.19,d+.23,d+.48),a.tilt=(o?-.15:.13)*f,a.friend=.19*p,p>.18&&(a.face="talk"),o===0&&s>19.57&&s<19.97&&(a.face="happy"),l(h,i(23.76,24.66,25.63,26.51)),e===2&&o===0&&l(On.palm,i(27.9,28.9,29.93,30.69)),o===1&&l(h,i(26,26.41,28.9,29.3)),a.friend+=.45*i(25.01+o*.27,25.29+o*.27,25.48+o*.27,25.91+o*.27)}else o===2?(l(On.tent,i(4.27,5.08,9.84,10.92)+i(25.22,26.39,33.23,34.02),.53),l(On.palm,i(11.5,12.26,17.2,18.66),.07)):(l(On.star,i(10.06,10.98,19.16,20.67),.19),l(h,i(23.23,24.25,27.88,28.79)))}return{t:s,poses:r,count:e,beat:e===2&&s>=25.85?s<29.88?"\u7A7A\u3044\u3066\u3044\u305F\u5834\u6240\u3078":"\u3082\u3046\u4E00\u5EA6\u632F\u308A\u8FD4\u308B":ju.findLast(([o])=>o<=s)?.[1]}}var xa="H03/classic/F06-open",$u={role:"rehearsal",revision:1,clock:0,until:4e4,quiet:!1,recall:!1,online:!0,mock:!0,established:!0,host:!0,visitor:!0,shown:!0,roomFree:!0,layout:xa,keepsake:!0},ya=["peach","blue","apricot","lilac"];function va(s){return s?.role!=="rehearsal"||s.mock!==!0||s.established!==!0?"\u672A\u6210\u7ACB":s.host!==!0||s.visitor!==!0||s.quiet!==!1||s.recall!==!1||!(s.clock>=0&&s.clock<s.until)||s.revision!==1?"\u8A2A\u554F\u505C\u6B62":s.online!==!0?"\u6240\u5728\u78BA\u8A8D\u4E2D":s.keepsake!==!0?"\u5C0F\u7269\u306E\u6F14\u6280\u3092\u4E2D\u6B62":s.layout!==xa?"\u914D\u7F6E\u5909\u66F4":s.shown!==!0?"\u975E\u8868\u793A":s.roomFree!==!0?"\u4ED6\u306E\u6F14\u6280\u3092\u512A\u5148":null}var Es=[[1,"home",0,14.43],[1,"far",14.43,24.6],[1,"home",24.6,39.4],[0,"door",9,11.87],[0,"pane",11.87,14.55],[0,"near",14.55,23.04],[0,"middle",23.04,26.71],[0,"pane",26.71,27.43],[0,"door",27.43,29.08],[2,"door",.15,3.6],[2,"pass",3.6,5.39],[2,"palm",5.39,35.1],[2,"pass",35.1,36.44],[2,"door",36.44,39.38],[3,"door",5.51,8.23],[3,"orb",8.23,29.96],[3,"door",29.96,33.56]];function Ma(s){let e=ya.slice(0,s);return{...$u,viewers:e,display:[...e],topic:[...e],members:e.map(t=>({id:t,sole:!0,mutual:!0,gesture:!0}))}}function ba(s,e){let t=ya.slice(0,s);return!Array.isArray(e.members)||e.members.length!==s||!t.every((n,i)=>e.members[i]?.id===n&&e.members[i].sole===!0&&e.members[i].mutual===!0&&e.members[i].gesture===!0)?"\u6240\u5728\u78BA\u8A8D\u4E2D":[e.viewers,e.display,e.topic].every(n=>Array.isArray(n)&&n.length===s&&t.every(i=>n.includes(i)))?null:"\u5C0F\u7269\u306E\u6F14\u6280\u3092\u4E2D\u6B62"}function Ku(s,e,t=[]){let n=va(e)||(s>4?"\u6E80\u5BA4":Ai[s]?ba(s,e):"\u4EBA\u6570\u5BFE\u8C61\u5916");if(n)return{reason:n,holds:[]};let[i,r]=Ai[s],o=[],a=s===2?[...Es.slice(0,3),...Es.slice(3,7),[0,"middle",23.04,25.8],[0,"orb",25.8,31.15],[0,"door",31.15,34.78]]:[...Es.slice(0,2),[1,"home",24.6,30.22],[1,"sidestep",30.22,38.51],[1,"home",38.51,39.4],...Es.slice(3)];for(let[l,c,h,u]of a){if(l>=s||h>=r||u<=i)continue;let f=Math.max(i,h),d=Math.min(r,u);if([...t,...o].some(([p,m,g,_])=>{if(p===l||g>=d||_<=f)return!1;if(!zn[m])return!0;let[S,x]=zn[m],b=zn[c];return c===m||Math.hypot(b[0]-S,b[1]-x)<2.78}))return{reason:"\u901A\u8DEF\u5F85\u3061",holds:[]};o.push([l,c,f,d])}return{reason:null,holds:o}}function Sa(){let s=[],e=0,t=0;function n(){s=[],e++}return{stop:n,open(i,r,o=[]){n(),t=i;let a=Ku(i,r,o);return s=a.holds,{id:e,reason:a.reason}},allowed(i,r){return i!==e||!s.length?!1:va(r)||ba(t,r)?(n(),!1):!0},at(i){return s.filter(([,r,o,a])=>o<=i&&a>i).length},get size(){return s.length}}}var Qu="H03/F06-open/table-D02";function Aa(){let s=null,e=0;function t(){s=null,e++}function n(r,o,a={}){if(t(),r>4)return{reason:"\u6E80\u5BA4"};if(![2,3,4].includes(r)||!["talk","cards"].includes(o)||a.layout&&a.layout!==Qu)return{reason:"\u5BFE\u8C61\u5916"};let l=bs(),c={...Ms(o,r,e),...a};if(c.obstacle!==null||c.layoutRev!==1||c.roster.length!==r||c.activity!==o||c.occupied.includes("H03-lane")||c.occupied.includes("table"))return{reason:"\u901A\u8DEF\u5F85\u3061"};let h=l.tick(c);return h.phase!=="playing"?{reason:h.reason}:(s={k:l,f:c},{id:e})}function i(r,o,a={}){if(r!==e||!s)return null;let{f:l,k:c}=s,h={...l,...a,now:Math.round(o*1e3)};if(h.obstacle!==null||h.layoutRev!==1||h.occupied.includes("H03-lane")||h.occupied.includes("table"))return t(),null;let u=c.tick(h);return u.phase!=="playing"?(t(),null):{...u,locked:[...new Set([...u.locked,"H03-lane","table"])]}}return{open:n,tick:i,stop:t,get busy(){return!!s}}}async function Wg(s,e){if(s==="1"){let u=await Zo(e),f={visible:!0,blocked:!1,reduced:!1,seat:!0,shelf:!0,rev:1,seq:0,last:-1/0},d=null;return{duration:30,drop(){f.blocked=!0,d=null},touch(p){return d!==null&&p<Math.max(d+2.05,18.21)?!0:Rr(f,{seq:f.seq+1,at:p},p)!=="respond"?!1:(d=p,f.seq++,f.last=p,!0)},sample(p){if(Rr(f,null,p)!=="play")return null;let m=u.render(p,{width:720,aspect:864/746,tap:d});return m.active?"answer":d!==null&&p<d+3?"resume":m.turn>0&&m.turn<1?"turn":m.open===1?"read":"book"+m.beat}}}if(!/^(star|talk)[24]$/.test(s))return null;let t=Number(s.at(-1)),n=s.startsWith("star"),i=(n?Ko:pa)(await ds(e)),r=n?Sa():Aa(),o=n?Ma(t):null,{id:a,reason:l}=n?r.open(t,o):r.open(t,"talk");if(l||a===void 0)return r.stop(),null;let[c,h]=n?Ai[t]:[0,30];return{duration:h-c,drop:r.stop,touch:()=>!1,sample(u){let f=u+c;if(n){if(o.clock=f*1e3,!r.allowed(a,o))return null;let m=_a(f,t,!0);return m.focus=f>=14&&f<16.3?2:+(f>=16.3&&f<22),i(m),m.focus===2?"shelf":m.focus?"star":"visit"}let d=r.tick(a,Math.min(29.999,f));if(!d)return null;let p=ua(f,t,"talk",d);return p.focus=+(f>=7.6&&f<26.1),i(p),p.who>=0?"talk"+p.who:p.focus?"seat":"walk"}}}export{Wg as create};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
