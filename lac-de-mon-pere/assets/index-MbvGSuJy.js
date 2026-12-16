(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Gc="180",cf=0,bl=1,lf=2,th=1,uf=2,wi=3,ci=0,ln=1,Ne=2,Gi=0,Xs=1,Hr=2,wl=3,Sl=4,hf=5,us=100,ff=101,df=102,pf=103,mf=104,gf=200,vf=201,xf=202,_f=203,Ya=204,ja=205,Mf=206,yf=207,bf=208,wf=209,Sf=210,Ef=211,Tf=212,Af=213,Rf=214,$a=0,Ka=1,Za=2,js=3,Ja=4,Qa=5,tc=6,ec=7,eh=0,Cf=1,Pf=2,Wi=0,Lf=1,Df=2,If=3,nh=4,Uf=5,Ff=6,Nf=7,ih=300,$s=301,Ks=302,nc=303,ic=304,Zr=306,Gn=1e3,ds=1001,sc=1002,En=1003,zf=1004,Qo=1005,je=1006,aa=1007,Wn=1008,li=1009,sh=1010,oh=1011,Io=1012,Wc=1013,vs=1014,Fn=1015,Yn=1016,Xc=1017,qc=1018,Uo=1020,rh=35902,ah=35899,ch=1021,lh=1022,fn=1023,Fo=1026,No=1027,bs=1028,Yc=1029,jc=1030,$c=1031,Kc=1033,Lr=33776,Dr=33777,Ir=33778,Ur=33779,oc=35840,rc=35841,ac=35842,cc=35843,lc=36196,uc=37492,hc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,vc=37813,xc=37814,_c=37815,Mc=37816,yc=37817,bc=37818,wc=37819,Sc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Lc=36285,Dc=36286,Of=3200,Bf=3201,uh=0,kf=1,Oi="",Ze="srgb",Zs="srgb-linear",Vr="linear",Ie="srgb",Es=7680,El=519,Hf=512,Vf=513,Gf=514,hh=515,Wf=516,Xf=517,qf=518,Yf=519,Gr=35044,gs=35048,Tl="300 es",ai=2e3,Wr=2001;class ro{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const To=Math.PI/180,zo=180/Math.PI;function ws(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Zc(n,t){return(n%t+t)%t}function jf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $f(n,t,e){return n!==t?(e-n)/(t-n):0}function Ao(n,t,e){return(1-e)*n+e*t}function Kf(n,t,e,i){return Ao(n,t,1-Math.exp(-e*i))}function Zf(n,t=1){return t-Math.abs(Zc(n,t*2)-t)}function Jf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function td(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ed(n,t){return n+Math.random()*(t-n)}function nd(n){return n*(.5-Math.random())}function id(n){n!==void 0&&(Al=n);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(n){return n*To}function od(n){return n*zo}function rd(n){return(n&n-1)===0&&n!==0}function ad(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ld(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+i)/2),h=r((t+i)/2),f=o((t-i)/2),p=r((t-i)/2),u=o((i-t)/2),v=r((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*v,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*v,a*l);break;case"ZYZ":n.set(c*v,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Je={DEG2RAD:To,RAD2DEG:zo,generateUUID:ws,clamp:_e,euclideanModulo:Zc,mapLinear:jf,inverseLerp:$f,lerp:Ao,damp:Kf,pingpong:Zf,smoothstep:Jf,smootherstep:Qf,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:od,isPowerOfTwo:rd,ceilPowerOfTwo:ad,floorPowerOfTwo:cd,setQuaternionFromProperEuler:ld,normalize:Mn,denormalize:Vs};class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ai{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const p=o[r+0],u=o[r+1],v=o[r+2],g=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=v,t[e+3]=g;return}if(f!==g||c!==p||l!==u||h!==v){let d=1-a;const m=c*p+l*u+h*v+f*g,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const b=Math.sqrt(x),w=Math.atan2(b,m*M);d=Math.sin(d*w)/b,a=Math.sin(a*w)/b}const _=a*M;if(c=c*d+p*_,l=l*d+u*_,h=h*d+v*_,f=f*d+g*_,d===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=o[r],p=o[r+1],u=o[r+2],v=o[r+3];return t[e]=a*v+h*f+c*u-l*p,t[e+1]=c*v+h*p+l*f-a*u,t[e+2]=l*v+h*u+a*p-c*f,t[e+3]=h*v-a*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(o/2),p=c(i/2),u=c(s/2),v=c(o/2);switch(r){case"XYZ":this._x=p*h*f+l*u*v,this._y=l*u*f-p*h*v,this._z=l*h*v+p*u*f,this._w=l*h*f-p*u*v;break;case"YXZ":this._x=p*h*f+l*u*v,this._y=l*u*f-p*h*v,this._z=l*h*v-p*u*f,this._w=l*h*f+p*u*v;break;case"ZXY":this._x=p*h*f-l*u*v,this._y=l*u*f+p*h*v,this._z=l*h*v+p*u*f,this._w=l*h*f-p*u*v;break;case"ZYX":this._x=p*h*f-l*u*v,this._y=l*u*f+p*h*v,this._z=l*h*v-p*u*f,this._w=l*h*f+p*u*v;break;case"YZX":this._x=p*h*f+l*u*v,this._y=l*u*f+p*h*v,this._z=l*h*v-p*u*f,this._w=l*h*f-p*u*v;break;case"XZY":this._x=p*h*f-l*u*v,this._y=l*u*f-p*h*v,this._z=l*h*v+p*u*f,this._w=l*h*f+p*u*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=o*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,i=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),h=2*(a*e-o*s),f=2*(o*i-r*e);return this.x=e+c*l+r*f-a*h,this.y=i+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ca.copy(this).projectOnVector(t),this.sub(ca)}reflect(t){return this.sub(ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new G,Rl=new Ai;class xe{constructor(t,e,i,s,o,r,a,c,l){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],v=i[8],g=s[0],d=s[3],m=s[6],M=s[1],x=s[4],_=s[7],b=s[2],w=s[5],T=s[8];return o[0]=r*g+a*M+c*b,o[3]=r*d+a*x+c*w,o[6]=r*m+a*_+c*T,o[1]=l*g+h*M+f*b,o[4]=l*d+h*x+f*w,o[7]=l*m+h*_+f*T,o[2]=p*g+u*M+v*b,o[5]=p*d+u*x+v*w,o[8]=p*m+u*_+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,p=a*c-h*o,u=l*o-r*c,v=e*f+i*p+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=f*g,t[1]=(s*l-h*i)*g,t[2]=(a*i-s*r)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*o-a*e)*g,t[6]=u*g,t[7]=(i*c-l*e)*g,t[8]=(r*e-i*o)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(la.makeScale(t,e)),this}rotate(t){return this.premultiply(la.makeRotation(-t)),this}translate(t,e){return this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const la=new xe;function fh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ud(){const n=Oo("canvas");return n.style.display="block",n}const Cl={};function Bo(n){n in Cl||(Cl[n]=!0,console.warn(n))}function hd(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Pl=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){const n={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ie&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ie&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zs]:{primaries:t,whitePoint:i,transfer:Vr,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),n}const Re=fd();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ts;class dd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Oo("canvas")),Ts.width=t.width,Ts.height=t.height;const s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Oo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ti(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class Jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ua(s[r].image)):o.push(ua(s[r]))}else o=ua(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function ua(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let md=0;const ha=new G;class dn extends ro{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,i=ds,s=ds,o=je,r=Wn,a=fn,c=li,l=dn.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ws(),this.name="",this.source=new Jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ih;dn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,i=0,s=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],v=c[9],g=c[2],d=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(v-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(v+d)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(u+1)/2,b=(m+1)/2,w=(h+p)/4,T=(f+g)/4,E=(v+d)/4;return x>_&&x>b?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=w/i,o=T/i):_>b?_<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),i=w/s,o=E/s):b<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),i=T/o,s=E/o),this.set(i,s,o,e),this}let M=Math.sqrt((d-v)*(d-v)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(d-v)/M,this.y=(f-g)/M,this.z=(p-h)/M,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends ro{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);const s={width:t,height:e,depth:i.depth},o=new dn(s);this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends gd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class dh extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vd extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Kn):Kn.fromBufferAttribute(o,r),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tr.copy(i.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),er.subVectors(this.max,fo),As.subVectors(t.a,fo),Rs.subVectors(t.b,fo),Cs.subVectors(t.c,fo),Pi.subVectors(Rs,As),Li.subVectors(Cs,Rs),ts.subVectors(As,Cs);let e=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-ts.z,ts.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,ts.z,0,-ts.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-ts.y,ts.x,0];return!fa(e,As,Rs,Cs,er)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,As,Rs,Cs,er))?!1:(nr.crossVectors(Pi,Li),e=[nr.x,nr.y,nr.z],fa(e,As,Rs,Cs,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const mi=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,tr=new ji,As=new G,Rs=new G,Cs=new G,Pi=new G,Li=new G,ts=new G,fo=new G,er=new G,nr=new G,es=new G;function fa(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){es.fromArray(n,o);const a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=t.dot(es),l=e.dot(es),h=i.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const xd=new ji,po=new G,da=new G;class ii{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):xd.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);const e=po.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(po,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(da)),this.expandByPoint(po.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const gi=new G,pa=new G,ir=new G,Di=new G,ma=new G,sr=new G,ga=new G;class ph{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pa.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(pa);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ir),a=Di.dot(this.direction),c=-Di.dot(ir),l=Di.lengthSq(),h=Math.abs(1-r*r);let f,p,u,v;if(h>0)if(f=r*c-a,p=r*a-c,v=o*h,f>=0)if(p>=-v)if(p<=v){const g=1/h;f*=g,p*=g,u=f*(f+r*p+2*a)+p*(r*f+p+2*c)+l}else p=o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;else p=-o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-v?(f=Math.max(0,-(-r*o+a)),p=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+p*(p+2*c)+l):p<=v?(f=0,p=Math.min(Math.max(-o,-c),o),u=p*(p+2*c)+l):(f=Math.max(0,-(r*o+a)),p=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+p*(p+2*c)+l);else p=r>0?-o:o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(pa).addScaledVector(ir,p),u}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const i=gi.dot(this.direction),s=gi.dot(gi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(o=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,o){ma.subVectors(e,t),sr.subVectors(i,t),ga.crossVectors(ma,sr);let r=this.direction.dot(ga),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Di.subVectors(this.origin,t);const c=a*this.direction.dot(sr.crossVectors(Di,sr));if(c<0)return null;const l=a*this.direction.dot(ma.cross(Di));if(l<0||c+l>r)return null;const h=-a*Di.dot(ga);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,e,i,s,o,r,a,c,l,h,f,p,u,v,g,d){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,h,f,p,u,v,g,d)}set(t,e,i,s,o,r,a,c,l,h,f,p,u,v,g,d){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=p,m[3]=u,m[7]=v,m[11]=g,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),o=1/Ps.setFromMatrixColumn(t,1).length(),r=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const p=r*h,u=r*f,v=a*h,g=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+v*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=v+u*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,u=c*f,v=l*h,g=l*f;e[0]=p+g*a,e[4]=v*a-u,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-v,e[6]=g+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,u=c*f,v=l*h,g=l*f;e[0]=p-g*a,e[4]=-r*f,e[8]=v+u*a,e[1]=u+v*a,e[5]=r*h,e[9]=g-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,u=r*f,v=a*h,g=a*f;e[0]=c*h,e[4]=v*l-u,e[8]=p*l+g,e[1]=c*f,e[5]=g*l+p,e[9]=u*l-v,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,u=r*l,v=a*c,g=a*l;e[0]=c*h,e[4]=g-p*f,e[8]=v*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+v,e[10]=p-g*f}else if(t.order==="XZY"){const p=r*c,u=r*l,v=a*c,g=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+g,e[5]=r*h,e[9]=u*f-v,e[2]=v*f-u,e[6]=a*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,Md)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ii.crossVectors(i,Pn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ii.crossVectors(i,Pn)),Ii.normalize(),or.crossVectors(Pn,Ii),s[0]=Ii.x,s[4]=or.x,s[8]=Pn.x,s[1]=Ii.y,s[5]=or.y,s[9]=Pn.y,s[2]=Ii.z,s[6]=or.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],v=i[2],g=i[6],d=i[10],m=i[14],M=i[3],x=i[7],_=i[11],b=i[15],w=s[0],T=s[4],E=s[8],y=s[12],S=s[1],A=s[5],P=s[9],z=s[13],O=s[2],I=s[6],U=s[10],L=s[14],F=s[3],H=s[7],Y=s[11],K=s[15];return o[0]=r*w+a*S+c*O+l*F,o[4]=r*T+a*A+c*I+l*H,o[8]=r*E+a*P+c*U+l*Y,o[12]=r*y+a*z+c*L+l*K,o[1]=h*w+f*S+p*O+u*F,o[5]=h*T+f*A+p*I+u*H,o[9]=h*E+f*P+p*U+u*Y,o[13]=h*y+f*z+p*L+u*K,o[2]=v*w+g*S+d*O+m*F,o[6]=v*T+g*A+d*I+m*H,o[10]=v*E+g*P+d*U+m*Y,o[14]=v*y+g*z+d*L+m*K,o[3]=M*w+x*S+_*O+b*F,o[7]=M*T+x*A+_*I+b*H,o[11]=M*E+x*P+_*U+b*Y,o[15]=M*y+x*z+_*L+b*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],v=t[3],g=t[7],d=t[11],m=t[15];return v*(+o*c*f-s*l*f-o*a*p+i*l*p+s*a*u-i*c*u)+g*(+e*c*u-e*l*p+o*r*p-s*r*u+s*l*h-o*c*h)+d*(+e*l*f-e*a*u-o*r*f+i*r*u+o*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*p+s*r*f-i*r*p+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],v=t[12],g=t[13],d=t[14],m=t[15],M=f*d*l-g*p*l+g*c*u-a*d*u-f*c*m+a*p*m,x=v*p*l-h*d*l-v*c*u+r*d*u+h*c*m-r*p*m,_=h*g*l-v*f*l+v*a*u-r*g*u-h*a*m+r*f*m,b=v*f*c-h*g*c-v*a*p+r*g*p+h*a*d-r*f*d,w=e*M+i*x+s*_+o*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=M*T,t[1]=(g*p*o-f*d*o-g*s*u+i*d*u+f*s*m-i*p*m)*T,t[2]=(a*d*o-g*c*o+g*s*l-i*d*l-a*s*m+i*c*m)*T,t[3]=(f*c*o-a*p*o-f*s*l+i*p*l+a*s*u-i*c*u)*T,t[4]=x*T,t[5]=(h*d*o-v*p*o+v*s*u-e*d*u-h*s*m+e*p*m)*T,t[6]=(v*c*o-r*d*o-v*s*l+e*d*l+r*s*m-e*c*m)*T,t[7]=(r*p*o-h*c*o+h*s*l-e*p*l-r*s*u+e*c*u)*T,t[8]=_*T,t[9]=(v*f*o-h*g*o-v*i*u+e*g*u+h*i*m-e*f*m)*T,t[10]=(r*g*o-v*a*o+v*i*l-e*g*l-r*i*m+e*a*m)*T,t[11]=(h*a*o-r*f*o-h*i*l+e*f*l+r*i*u-e*a*u)*T,t[12]=b*T,t[13]=(h*g*s-v*f*s+v*i*p-e*g*p-h*i*d+e*f*d)*T,t[14]=(v*a*s-r*g*s-v*i*c+e*g*c+r*i*d-e*a*d)*T,t[15]=(r*f*s-h*a*s+h*i*c-e*f*c-r*i*p+e*a*p)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,f=a+a,p=o*l,u=o*h,v=o*f,g=r*h,d=r*f,m=a*f,M=c*l,x=c*h,_=c*f,b=i.x,w=i.y,T=i.z;return s[0]=(1-(g+m))*b,s[1]=(u+_)*b,s[2]=(v-x)*b,s[3]=0,s[4]=(u-_)*w,s[5]=(1-(p+m))*w,s[6]=(d+M)*w,s[7]=0,s[8]=(v+x)*T,s[9]=(d-M)*T,s[10]=(1-(p+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Ps.set(s[0],s[1],s[2]).length();const r=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);const l=1/o,h=1/r,f=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,e.setFromRotationMatrix(Zn),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=ai,c=!1){const l=this.elements,h=2*o/(e-t),f=2*o/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s);let v,g;if(c)v=o/(r-o),g=r*o/(r-o);else if(a===ai)v=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Wr)v=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=ai,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s);let v,g;if(c)v=1/(r-o),g=r/(r-o);else if(a===ai)v=-2/(r-o),g=-(r+o)/(r-o);else if(a===Wr)v=-1/(r-o),g=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ps=new G,Zn=new Ee,_d=new G(0,0,0),Md=new G(1,1,1),Ii=new G,or=new G,Pn=new G,Dl=new Ee,Il=new Ai;class jn{constructor(t=0,e=0,i=0,s=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const Ul=new G,Ls=new Ai,vi=new Ee,rr=new G,mo=new G,bd=new G,wd=new Ai,Fl=new G(1,0,0),Nl=new G(0,1,0),zl=new G(0,0,1),Ol={type:"added"},Sd={type:"removed"},Ds={type:"childadded",child:null},va={type:"childremoved",child:null};class un extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const t=new G,e=new jn,i=new Ai,s=new G(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new xe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Nl,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Nl,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rr.copy(t):rr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(mo,rr,this.up):vi.lookAt(rr,mo,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(vi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ol),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),va.child=t,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ol),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),p=r(t.skeletons),u=r(t.animations),v=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}un.DEFAULT_UP=new G(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new G,xi=new G,xa=new G,_i=new G,Is=new G,Us=new G,Bl=new G,_a=new G,Ma=new G,ya=new G,ba=new Ue,wa=new Ue,Sa=new Ue;class Qn{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Jn.subVectors(s,e),xi.subVectors(i,e),xa.subVectors(t,e);const r=Jn.dot(Jn),a=Jn.dot(xi),c=Jn.dot(xa),l=xi.dot(xi),h=xi.dot(xa),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const p=1/f,u=(l*c-a*h)*p,v=(r*h-a*c)*p;return o.set(1-u-v,v,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,_i.x),c.addScaledVector(r,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return ba.setScalar(0),wa.setScalar(0),Sa.setScalar(0),ba.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,i),Sa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ba,o.x),r.addScaledVector(wa,o.y),r.addScaledVector(Sa,o.z),r}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),xi.subVectors(t,e),Jn.cross(xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Jn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Is.subVectors(s,i),Us.subVectors(o,i),_a.subVectors(t,i);const c=Is.dot(_a),l=Us.dot(_a);if(c<=0&&l<=0)return e.copy(i);Ma.subVectors(t,s);const h=Is.dot(Ma),f=Us.dot(Ma);if(h>=0&&f<=h)return e.copy(s);const p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(Is,r);ya.subVectors(t,o);const u=Is.dot(ya),v=Us.dot(ya);if(v>=0&&u<=v)return e.copy(o);const g=u*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(i).addScaledVector(Us,a);const d=h*v-u*f;if(d<=0&&f-h>=0&&u-v>=0)return Bl.subVectors(o,s),a=(f-h)/(f-h+(u-v)),e.copy(s).addScaledVector(Bl,a);const m=1/(d+g+p);return r=g*m,a=p*m,e.copy(i).addScaledVector(Is,r).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Ea(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Zc(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Ea(r,o,t+1/3),this.g=Ea(r,o,t),this.b=Ea(r,o,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const i=gh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Re.workingToColorSpace(gn.copy(this),t),Math.round(_e(gn.r*255,0,255))*65536+Math.round(_e(gn.g*255,0,255))*256+Math.round(_e(gn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(gn.copy(this),e);const i=gn.r,s=gn.g,o=gn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case i:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-i)/f+2;break;case o:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Ze){Re.workingToColorSpace(gn.copy(this),t);const e=gn.r,i=gn.g,s=gn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ar);const i=Ao(Ui.h,ar.h,e),s=Ao(Ui.s,ar.s,e),o=Ao(Ui.l,ar.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new zt;zt.NAMES=gh;let Ed=0;class ao extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Xs,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=ja,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ya&&(i.blendSrc=this.blendSrc),this.blendDst!==ja&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jo extends ao{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Si=Td();function Td(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,o[c]=l|h}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function Ad(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=_e(n,-65504,65504),Si.floatView[0]=n;const t=Si.uint32View[0],e=t>>23&511;return Si.baseTable[e]+((t&8388607)>>Si.shiftTable[e])}function Rd(n){const t=n>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[t]+(n&1023)]+Si.exponentTable[t],Si.floatView[0]}class $o{static toHalfFloat(t){return Ad(t)}static fromHalfFloat(t){return Rd(t)}}const qe=new G,cr=new Tt;let Cd=0;class Ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gr,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),i=Mn(i,this.array),s=Mn(s,this.array),o=Mn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gr&&(t.usage=this.usage),t}}class vh extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class xh extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Gt extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Pd=0;const zn=new Ee,Ta=new un,Fs=new G,Ln=new ji,go=new ji,an=new G;class Se extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fh(t)?xh:vh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new xe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return Ta.lookAt(t),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Gt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];go.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Ln.min,go.min),Ln.expandByPoint(an),an.addVectors(Ln.max,go.max),Ln.expandByPoint(an)):(Ln.expandByPoint(go.min),Ln.expandByPoint(go.max))}Ln.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)an.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(an));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(t,l),an.add(Fs)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new G,c[E]=new G;const l=new G,h=new G,f=new G,p=new Tt,u=new Tt,v=new Tt,g=new G,d=new G;function m(E,y,S){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,S),p.fromBufferAttribute(o,E),u.fromBufferAttribute(o,y),v.fromBufferAttribute(o,S),h.sub(l),f.sub(l),u.sub(p),v.sub(p);const A=1/(u.x*v.y-v.x*u.y);isFinite(A)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-u.y).multiplyScalar(A),d.copy(f).multiplyScalar(u.x).addScaledVector(h,-v.x).multiplyScalar(A),a[E].add(g),a[y].add(g),a[S].add(g),c[E].add(d),c[y].add(d),c[S].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,y=M.length;E<y;++E){const S=M[E],A=S.start,P=S.count;for(let z=A,O=A+P;z<O;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new G,_=new G,b=new G,w=new G;function T(E){b.fromBufferAttribute(s,E),w.copy(b);const y=a[E];x.copy(y),x.sub(b.multiplyScalar(b.dot(y))).normalize(),_.crossVectors(w,y);const A=_.dot(c[E])<0?-1:1;r.setXYZW(E,x.x,x.y,x.z,A)}for(let E=0,y=M.length;E<y;++E){const S=M[E],A=S.start,P=S.count;for(let z=A,O=A+P;z<O;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);const s=new G,o=new G,r=new G,a=new G,c=new G,l=new G,h=new G,f=new G;if(t)for(let p=0,u=t.count;p<u;p+=3){const v=t.getX(p+0),g=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),r.fromBufferAttribute(e,d),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,d),a.add(h),c.add(h),l.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h);let u=0,v=0;for(let g=0,d=c.length;g<d;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let m=0;m<h;m++)p[v++]=l[u++]}return new Ve(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){const p=l[h],u=t(p,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],f=o[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kl=new Ee,ns=new ph,lr=new ii,Hl=new G,ur=new G,hr=new G,fr=new G,Aa=new G,dr=new G,Vl=new G,pr=new G;class Vt extends un{constructor(t=new Se,e=new jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){dr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],f=o[c];h!==0&&(Aa.fromBufferAttribute(f,t),r?dr.addScaledVector(Aa,h):dr.addScaledVector(Aa.sub(e),h))}e.add(dr)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(o),ns.copy(t.ray).recast(t.near),!(lr.containsPoint(ns.origin)===!1&&(ns.intersectSphere(lr,Hl)===null||ns.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(kl.copy(o).invert(),ns.copy(t.ray).applyMatrix4(kl),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,p=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,g=p.length;v<g;v++){const d=p[v],m=r[d.materialIndex],M=Math.max(d.start,u.start),x=Math.min(a.count,Math.min(d.start+d.count,u.start+u.count));for(let _=M,b=x;_<b;_+=3){const w=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=mr(this,m,t,i,l,h,f,w,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const v=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let d=v,m=g;d<m;d+=3){const M=a.getX(d),x=a.getX(d+1),_=a.getX(d+2);s=mr(this,r,t,i,l,h,f,M,x,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,g=p.length;v<g;v++){const d=p[v],m=r[d.materialIndex],M=Math.max(d.start,u.start),x=Math.min(c.count,Math.min(d.start+d.count,u.start+u.count));for(let _=M,b=x;_<b;_+=3){const w=_,T=_+1,E=_+2;s=mr(this,m,t,i,l,h,f,w,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const v=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let d=v,m=g;d<m;d+=3){const M=d,x=d+1,_=d+2;s=mr(this,r,t,i,l,h,f,M,x,_),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Ld(n,t,e,i,s,o,r,a){let c;if(t.side===ln?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===ci,a),c===null)return null;pr.copy(a),pr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:n}}function mr(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,ur),n.getVertexPosition(c,hr),n.getVertexPosition(l,fr);const h=Ld(n,t,e,i,ur,hr,fr,Vl);if(h){const f=new G;Qn.getBarycoord(Vl,ur,hr,fr,f),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,c,l,f,new Tt)),o&&(h.uv1=Qn.getInterpolatedAttribute(o,a,c,l,f,new Tt)),r&&(h.normal=Qn.getInterpolatedAttribute(r,a,c,l,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new G,materialIndex:0};Qn.getNormal(ur,hr,fr,p.normal),h.face=p,h.barycoord=f}return h}class Oe extends Se{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],f=[];let p=0,u=0;v("z","y","x",-1,-1,i,e,t,r,o,0),v("z","y","x",1,-1,i,e,-t,r,o,1),v("x","z","y",1,1,t,i,e,s,r,2),v("x","z","y",1,-1,t,i,-e,s,r,3),v("x","y","z",1,-1,t,e,i,s,o,4),v("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(f,2));function v(g,d,m,M,x,_,b,w,T,E,y){const S=_/T,A=b/E,P=_/2,z=b/2,O=w/2,I=T+1,U=E+1;let L=0,F=0;const H=new G;for(let Y=0;Y<U;Y++){const K=Y*A-z;for(let ot=0;ot<I;ot++){const gt=ot*S-P;H[g]=gt*M,H[d]=K*x,H[m]=O,l.push(H.x,H.y,H.z),H[g]=0,H[d]=0,H[m]=w>0?1:-1,h.push(H.x,H.y,H.z),f.push(ot/T),f.push(1-Y/E),L+=1}}for(let Y=0;Y<E;Y++)for(let K=0;K<T;K++){const ot=p+K+I*Y,gt=p+K+I*(Y+1),Mt=p+(K+1)+I*(Y+1),tt=p+(K+1)+I*Y;c.push(ot,gt,tt),c.push(gt,Mt,tt),F+=6}a.addGroup(u,F,y),u+=F,p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Js(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function yn(n){const t={};for(let e=0;e<n.length;e++){const i=Js(n[e]);for(const s in i)t[s]=i[s]}return t}function Dd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _h(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}const co={clone:Js,merge:yn};var Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ge extends ao{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Qc extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new G,Gl=new Tt,Wl=new Tt;class In extends Qc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Gl,Wl),e.subVectors(Wl,Gl)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(To*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ns=-90,zs=1;class Fd extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(Ns,zs,t,e);s.layers=this.layers,this.add(s);const o=new In(Ns,zs,t,e);o.layers=this.layers,this.add(o);const r=new In(Ns,zs,t,e);r.layers=this.layers,this.add(r);const a=new In(Ns,zs,t,e);a.layers=this.layers,this.add(a);const c=new In(Ns,zs,t,e);c.layers=this.layers,this.add(c);const l=new In(Ns,zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Mh extends dn{constructor(t=[],e=$s,i,s,o,r,a,c,l,h){super(t,e,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nd extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Oe(5,5,5),o=new Ge({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Gi});o.uniforms.tEquirect.value=e;const r=new Vt(s,o),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=je),new Fd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class Le extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zd={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const g of t.hand.values()){const d=e.getJointPose(g,i),m=this._getHandJoint(l,g);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,v=.005;l.inputState.pinching&&p>u+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class tl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Od extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ti extends dn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=En,h=En,f,p){super(null,r,a,c,l,h,s,o,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn extends Ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Os=new Ee,Xl=new Ee,gr=[],ql=new ji,Bd=new Ee,vo=new Vt,xo=new ii;class ko extends Vt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),ql.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),xo.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(i),t.ray.intersectsSphere(xo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Os),Xl.multiplyMatrices(i,Os),vo.matrixWorld=Xl,vo.raycast(t,gr);for(let r=0,a=gr.length;r<a;r++){const c=gr[r];c.instanceId=o,c.object=this,e.push(c)}gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,bs,Fn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ca=new G,kd=new G,Hd=new xe;class zi{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ca.subVectors(i,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ca),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new ii,Vd=new Tt(.5,.5),vr=new G;class el{constructor(t=new zi,e=new zi,i=new zi,s=new zi,o=new zi,r=new zi){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],f=o[5],p=o[6],u=o[7],v=o[8],g=o[9],d=o[10],m=o[11],M=o[12],x=o[13],_=o[14],b=o[15];if(s[0].setComponents(l-r,u-h,m-v,b-M).normalize(),s[1].setComponents(l+r,u+h,m+v,b+M).normalize(),s[2].setComponents(l+a,u+f,m+g,b+x).normalize(),s[3].setComponents(l-a,u-f,m-g,b-x).normalize(),i)s[4].setComponents(c,p,d,_).normalize(),s[5].setComponents(l-c,u-p,m-d,b-_).normalize();else if(s[4].setComponents(l-c,u-p,m-d,b-_).normalize(),e===ai)s[5].setComponents(l+c,u+p,m+d,b+_).normalize();else if(e===Wr)s[5].setComponents(c,p,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);const e=Vd.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gd extends ao{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yl=new Ee,Ic=new ph,xr=new ii,_r=new G;class Wd extends un{constructor(t=new Se,e=new Gd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xr.copy(i.boundingSphere),xr.applyMatrix4(s),xr.radius+=o,t.ray.intersectsSphere(xr)===!1)return;Yl.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(Yl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const p=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let v=p,g=u;v<g;v++){const d=l.getX(v);_r.fromBufferAttribute(f,d),jl(_r,d,c,s,t,e,this)}}else{const p=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let v=p,g=u;v<g;v++)_r.fromBufferAttribute(f,v),jl(_r,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function jl(n,t,e,i,s,o,r){const a=Ic.distanceSqToPoint(n);if(a<e){const c=new G;Ic.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Jr extends dn{constructor(t,e,i,s,o,r,a,c,l){super(t,e,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yh extends dn{constructor(t,e,i=vs,s,o,r,a=En,c=En,l,h=Fo,f=1){if(h!==Fo&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class bh extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qe extends Se{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],p=[],u=[];let v=0;const g=[],d=i/2;let m=0;M(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(p,3)),this.setAttribute("uv",new Gt(u,2));function M(){const _=new G,b=new G;let w=0;const T=(e-t)/i;for(let E=0;E<=o;E++){const y=[],S=E/o,A=S*(e-t)+t;for(let P=0;P<=s;P++){const z=P/s,O=z*c+a,I=Math.sin(O),U=Math.cos(O);b.x=A*I,b.y=-S*i+d,b.z=A*U,f.push(b.x,b.y,b.z),_.set(I,T,U).normalize(),p.push(_.x,_.y,_.z),u.push(z,1-S),y.push(v++)}g.push(y)}for(let E=0;E<s;E++)for(let y=0;y<o;y++){const S=g[y][E],A=g[y+1][E],P=g[y+1][E+1],z=g[y][E+1];(t>0||y!==0)&&(h.push(S,A,z),w+=3),(e>0||y!==o-1)&&(h.push(A,P,z),w+=3)}l.addGroup(m,w,0),m+=w}function x(_){const b=v,w=new Tt,T=new G;let E=0;const y=_===!0?t:e,S=_===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,d*S,0),p.push(0,S,0),u.push(.5,.5),v++;const A=v;for(let P=0;P<=s;P++){const O=P/s*c+a,I=Math.cos(O),U=Math.sin(O);T.x=y*U,T.y=d*S,T.z=y*I,f.push(T.x,T.y,T.z),p.push(0,S,0),w.x=I*.5+.5,w.y=U*.5*S+.5,u.push(w.x,w.y),v++}for(let P=0;P<s;P++){const z=b+P,O=A+P;_===!0?h.push(O,O+1,z):h.push(O+1,O,z),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nl extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),h(),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(o.slice(),3)),this.setAttribute("uv",new Gt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new G,_=new G,b=new G;for(let w=0;w<e.length;w+=3)u(e[w+0],x),u(e[w+1],_),u(e[w+2],b),c(x,_,b,M)}function c(M,x,_,b){const w=b+1,T=[];for(let E=0;E<=w;E++){T[E]=[];const y=M.clone().lerp(_,E/w),S=x.clone().lerp(_,E/w),A=w-E;for(let P=0;P<=A;P++)P===0&&E===w?T[E][P]=y:T[E][P]=y.clone().lerp(S,P/A)}for(let E=0;E<w;E++)for(let y=0;y<2*(w-E)-1;y++){const S=Math.floor(y/2);y%2===0?(p(T[E][S+1]),p(T[E+1][S]),p(T[E][S])):(p(T[E][S+1]),p(T[E+1][S+1]),p(T[E+1][S]))}}function l(M){const x=new G;for(let _=0;_<o.length;_+=3)x.x=o[_+0],x.y=o[_+1],x.z=o[_+2],x.normalize().multiplyScalar(M),o[_+0]=x.x,o[_+1]=x.y,o[_+2]=x.z}function h(){const M=new G;for(let x=0;x<o.length;x+=3){M.x=o[x+0],M.y=o[x+1],M.z=o[x+2];const _=d(M)/2/Math.PI+.5,b=m(M)/Math.PI+.5;r.push(_,1-b)}v(),f()}function f(){for(let M=0;M<r.length;M+=6){const x=r[M+0],_=r[M+2],b=r[M+4],w=Math.max(x,_,b),T=Math.min(x,_,b);w>.9&&T<.1&&(x<.2&&(r[M+0]+=1),_<.2&&(r[M+2]+=1),b<.2&&(r[M+4]+=1))}}function p(M){o.push(M.x,M.y,M.z)}function u(M,x){const _=M*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function v(){const M=new G,x=new G,_=new G,b=new G,w=new Tt,T=new Tt,E=new Tt;for(let y=0,S=0;y<o.length;y+=9,S+=6){M.set(o[y+0],o[y+1],o[y+2]),x.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),w.set(r[S+0],r[S+1]),T.set(r[S+2],r[S+3]),E.set(r[S+4],r[S+5]),b.copy(M).add(x).add(_).divideScalar(3);const A=d(b);g(w,S+0,M,A),g(T,S+2,x,A),g(E,S+4,_,A)}}function g(M,x,_,b){b<0&&M.x===1&&(r[x]=M.x-1),_.x===0&&_.z===0&&(r[x]=b/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nl(t.vertices,t.indices,t.radius,t.details)}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const h=i[s],p=i[s+1]-h,u=(r-h)/p;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Tt:new G);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new G,s=[],o=[],r=[],a=new G,c=new Ee;for(let u=0;u<=t;u++){const v=u/t;s[u]=this.getTangentAt(v,new G)}o[0]=new G,r[0]=new G;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(_e(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,v))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(_e(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let v=1;v<=t;v++)o[v].applyMatrix4(c.makeRotationAxis(s[v],u*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class il extends hi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Tt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*f+this.aX,l=p*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xd extends il{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function sl(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let p=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;p*=h,u*=h,s(r,a,p,u)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Mr=new G,Pa=new sl,La=new sl,Da=new sl;class ui extends hi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new G){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Mr.subVectors(s[0],s[1]).add(s[0]),l=Mr);const f=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Mr.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(p),u),d=Math.pow(p.distanceToSquared(h),u);g<1e-4&&(g=1),v<1e-4&&(v=g),d<1e-4&&(d=g),Pa.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,v,g,d),La.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,v,g,d),Da.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,v,g,d)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),La.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Da.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(Pa.calc(c),La.calc(c),Da.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $l(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function qd(n,t){const e=1-n;return e*e*t}function Yd(n,t){return 2*(1-n)*n*t}function jd(n,t){return n*n*t}function Ro(n,t,e,i){return qd(n,t)+Yd(n,e)+jd(n,i)}function $d(n,t){const e=1-n;return e*e*e*t}function Kd(n,t){const e=1-n;return 3*e*e*n*t}function Zd(n,t){return 3*(1-n)*n*n*t}function Jd(n,t){return n*n*n*t}function Co(n,t,e,i,s){return $d(n,t)+Kd(n,e)+Zd(n,i)+Jd(n,s)}class wh extends hi{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Co(t,s.x,o.x,r.x,a.x),Co(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qd extends hi{constructor(t=new G,e=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new G){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Co(t,s.x,o.x,r.x,a.x),Co(t,s.y,o.y,r.y,a.y),Co(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sh extends hi{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tp extends hi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends hi{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Ro(t,s.x,o.x,r.x),Ro(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends hi{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Ro(t,s.x,o.x,r.x),Ro(t,s.y,o.y,r.y),Ro(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ah extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set($l(a,c.x,l.x,h.x,f.x),$l(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}}var Xr=Object.freeze({__proto__:null,ArcCurve:Xd,CatmullRomCurve3:ui,CubicBezierCurve:wh,CubicBezierCurve3:Qd,EllipseCurve:il,LineCurve:Sh,LineCurve3:tp,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:Th,SplineCurve:Ah});class ep extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Xr[s.type]().fromJSON(s))}return this}}class Uc extends ep{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Sh(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Eh(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new wh(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s),new Tt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Ah(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new il(t,e,i,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let Ho=class extends Uc{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Uc().fromJSON(s))}return this}};function np(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Rh(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(i&&(o=ap(n,t,o,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){const u=n[p],v=n[p+1];u<a&&(a=u),v<c&&(c=v),u>h&&(h=u),v>f&&(f=v)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Vo(o,r,e,a,c,l,0),r}function Rh(n,t,e,i,s){let o;if(s===xp(n,t,e,i)>0)for(let r=t;r<e;r+=i)o=Kl(r/i|0,n[r],n[r+1],o);else for(let r=e-i;r>=t;r-=i)o=Kl(r/i|0,n[r],n[r+1],o);return o&&Qs(o,o.next)&&(Wo(o),o=o.next),o}function xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||ke(e.prev,e,e.next)===0)){if(Wo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Vo(n,t,e,i,s,o,r){if(!n)return;!r&&o&&fp(n,i,s,o);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(o?sp(n,i,s,o):ip(n)){t.push(c.i,n.i,l.i),Wo(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=op(xs(n),t),Vo(n,t,e,i,s,o,2)):r===2&&rp(n,t,e,i,s,o):Vo(xs(n),t,e,i,s,o,1);break}}}function ip(n){const t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,o,r),f=Math.min(a,c,l),p=Math.max(s,o,r),u=Math.max(a,c,l);let v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=p&&v.y>=f&&v.y<=u&&bo(s,a,o,c,r,l,v.x,v.y)&&ke(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function sp(n,t,e,i){const s=n.prev,o=n,r=n.next;if(ke(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,p=r.y,u=Math.min(a,c,l),v=Math.min(h,f,p),g=Math.max(a,c,l),d=Math.max(h,f,p),m=Fc(u,v,t,e,i),M=Fc(g,d,t,e,i);let x=n.prevZ,_=n.nextZ;for(;x&&x.z>=m&&_&&_.z<=M;){if(x.x>=u&&x.x<=g&&x.y>=v&&x.y<=d&&x!==s&&x!==r&&bo(a,h,c,f,l,p,x.x,x.y)&&ke(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=u&&_.x<=g&&_.y>=v&&_.y<=d&&_!==s&&_!==r&&bo(a,h,c,f,l,p,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=u&&x.x<=g&&x.y>=v&&x.y<=d&&x!==s&&x!==r&&bo(a,h,c,f,l,p,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=g&&_.y>=v&&_.y<=d&&_!==s&&_!==r&&bo(a,h,c,f,l,p,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function op(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Qs(i,s)&&Ph(i,e,e.next,s)&&Go(i,s)&&Go(s,i)&&(t.push(i.i,e.i,s.i),Wo(e),Wo(e.next),e=n=s),e=e.next}while(e!==n);return xs(e)}function rp(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&mp(r,a)){let c=Lh(r,a);r=xs(r,r.next),c=xs(c,c.next),Vo(r,t,e,i,s,o,0),Vo(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function ap(n,t,e,i){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=Rh(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(pp(l))}s.sort(cp);for(let o=0;o<s.length;o++)e=lp(s[o],e);return e}function cp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function lp(n,t){const e=up(n,t);if(!e)return t;const i=Lh(e,n);return xs(i,i.next),xs(e,e.next)}function up(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,r;if(Qs(n,e))return e;do{if(Qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>o&&(o=f,r=e.x<e.next.x?e:e.next,f===i))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Ch(s<l?i:o,s,c,l,s<l?o:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);Go(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&hp(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function hp(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function fp(n,t,e,i){let s=n;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dp(s)}function dp(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let r=i,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,e*=2}while(t>1);return n}function Fc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function pp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ch(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function bo(n,t,e,i,s,o,r,a){return!(n===r&&t===a)&&Ch(n,t,e,i,s,o,r,a)}function mp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!gp(n,t)&&(Go(n,t)&&Go(t,n)&&vp(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Qs(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qs(n,t){return n.x===t.x&&n.y===t.y}function Ph(n,t,e,i){const s=br(ke(n,t,e)),o=br(ke(n,t,i)),r=br(ke(e,i,n)),a=br(ke(e,i,t));return!!(s!==o&&r!==a||s===0&&yr(n,e,t)||o===0&&yr(n,i,t)||r===0&&yr(e,n,i)||a===0&&yr(e,t,i))}function yr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function br(n){return n>0?1:n<0?-1:0}function gp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ph(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Go(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function vp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Lh(n,t){const e=Nc(n.i,n.x,n.y),i=Nc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Kl(n,t,e,i){const s=Nc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xp(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class _p{static triangulate(t,e,i=2){return np(t,e,i)}}class Xn{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Xn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Zl(t),Jl(i,t);let r=t.length;e.forEach(Zl);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Jl(i,e[c]);const a=_p.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Zl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Jl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class qr extends Se{constructor(t=new Ho([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Mp;let x,_=!1,b,w,T,E;m&&(x=m.getSpacedPoints(h),_=!0,p=!1,b=m.computeFrenetFrames(h,!1),w=new G,T=new G,E=new G),p||(d=0,u=0,v=0,g=0);const y=a.extractPoints(l);let S=y.shape;const A=y.holes;if(!Xn.isClockWise(S)){S=S.reverse();for(let V=0,X=A.length;V<X;V++){const W=A[V];Xn.isClockWise(W)&&(A[V]=W.reverse())}}function z(V){const W=10000000000000001e-36;let et=V[0];for(let ft=1;ft<=V.length;ft++){const ct=ft%V.length,dt=V[ct],Rt=dt.x-et.x,Dt=dt.y-et.y,N=Rt*Rt+Dt*Dt,C=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(et.x),Math.abs(et.y)),Z=W*C*C;if(N<=Z){V.splice(ct,1),ft--;continue}et=dt}}z(S),A.forEach(z);const O=A.length,I=S;for(let V=0;V<O;V++){const X=A[V];S=S.concat(X)}function U(V,X,W){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(X,W)}const L=S.length;function F(V,X,W){let et,ft,ct;const dt=V.x-X.x,Rt=V.y-X.y,Dt=W.x-V.x,N=W.y-V.y,C=dt*dt+Rt*Rt,Z=dt*N-Rt*Dt;if(Math.abs(Z)>Number.EPSILON){const st=Math.sqrt(C),mt=Math.sqrt(Dt*Dt+N*N),pt=X.x-Rt/st,Wt=X.y+dt/st,Ct=W.x-N/mt,jt=W.y+Dt/mt,Kt=((Ct-pt)*N-(jt-Wt)*Dt)/(dt*N-Rt*Dt);et=pt+dt*Kt-V.x,ft=Wt+Rt*Kt-V.y;const vt=et*et+ft*ft;if(vt<=2)return new Tt(et,ft);ct=Math.sqrt(vt/2)}else{let st=!1;dt>Number.EPSILON?Dt>Number.EPSILON&&(st=!0):dt<-Number.EPSILON?Dt<-Number.EPSILON&&(st=!0):Math.sign(Rt)===Math.sign(N)&&(st=!0),st?(et=-Rt,ft=dt,ct=Math.sqrt(C)):(et=dt,ft=Rt,ct=Math.sqrt(C/2))}return new Tt(et/ct,ft/ct)}const H=[];for(let V=0,X=I.length,W=X-1,et=V+1;V<X;V++,W++,et++)W===X&&(W=0),et===X&&(et=0),H[V]=F(I[V],I[W],I[et]);const Y=[];let K,ot=H.concat();for(let V=0,X=O;V<X;V++){const W=A[V];K=[];for(let et=0,ft=W.length,ct=ft-1,dt=et+1;et<ft;et++,ct++,dt++)ct===ft&&(ct=0),dt===ft&&(dt=0),K[et]=F(W[et],W[ct],W[dt]);Y.push(K),ot=ot.concat(K)}let gt;if(d===0)gt=Xn.triangulateShape(I,A);else{const V=[],X=[];for(let W=0;W<d;W++){const et=W/d,ft=u*Math.cos(et*Math.PI/2),ct=v*Math.sin(et*Math.PI/2)+g;for(let dt=0,Rt=I.length;dt<Rt;dt++){const Dt=U(I[dt],H[dt],ct);Q(Dt.x,Dt.y,-ft),et===0&&V.push(Dt)}for(let dt=0,Rt=O;dt<Rt;dt++){const Dt=A[dt];K=Y[dt];const N=[];for(let C=0,Z=Dt.length;C<Z;C++){const st=U(Dt[C],K[C],ct);Q(st.x,st.y,-ft),et===0&&N.push(st)}et===0&&X.push(N)}}gt=Xn.triangulateShape(V,X)}const Mt=gt.length,tt=v+g;for(let V=0;V<L;V++){const X=p?U(S[V],ot[V],tt):S[V];_?(T.copy(b.normals[0]).multiplyScalar(X.x),w.copy(b.binormals[0]).multiplyScalar(X.y),E.copy(x[0]).add(T).add(w),Q(E.x,E.y,E.z)):Q(X.x,X.y,0)}for(let V=1;V<=h;V++)for(let X=0;X<L;X++){const W=p?U(S[X],ot[X],tt):S[X];_?(T.copy(b.normals[V]).multiplyScalar(W.x),w.copy(b.binormals[V]).multiplyScalar(W.y),E.copy(x[V]).add(T).add(w),Q(E.x,E.y,E.z)):Q(W.x,W.y,f/h*V)}for(let V=d-1;V>=0;V--){const X=V/d,W=u*Math.cos(X*Math.PI/2),et=v*Math.sin(X*Math.PI/2)+g;for(let ft=0,ct=I.length;ft<ct;ft++){const dt=U(I[ft],H[ft],et);Q(dt.x,dt.y,f+W)}for(let ft=0,ct=A.length;ft<ct;ft++){const dt=A[ft];K=Y[ft];for(let Rt=0,Dt=dt.length;Rt<Dt;Rt++){const N=U(dt[Rt],K[Rt],et);_?Q(N.x,N.y+x[h-1].y,x[h-1].x+W):Q(N.x,N.y,f+W)}}}k(),q();function k(){const V=s.length/3;if(p){let X=0,W=L*X;for(let et=0;et<Mt;et++){const ft=gt[et];J(ft[2]+W,ft[1]+W,ft[0]+W)}X=h+d*2,W=L*X;for(let et=0;et<Mt;et++){const ft=gt[et];J(ft[0]+W,ft[1]+W,ft[2]+W)}}else{for(let X=0;X<Mt;X++){const W=gt[X];J(W[2],W[1],W[0])}for(let X=0;X<Mt;X++){const W=gt[X];J(W[0]+L*h,W[1]+L*h,W[2]+L*h)}}i.addGroup(V,s.length/3-V,0)}function q(){const V=s.length/3;let X=0;$(I,X),X+=I.length;for(let W=0,et=A.length;W<et;W++){const ft=A[W];$(ft,X),X+=ft.length}i.addGroup(V,s.length/3-V,1)}function $(V,X){let W=V.length;for(;--W>=0;){const et=W;let ft=W-1;ft<0&&(ft=V.length-1);for(let ct=0,dt=h+d*2;ct<dt;ct++){const Rt=L*ct,Dt=L*(ct+1),N=X+et+Rt,C=X+ft+Rt,Z=X+ft+Dt,st=X+et+Dt;at(N,C,Z,st)}}}function Q(V,X,W){c.push(V),c.push(X),c.push(W)}function J(V,X,W){_t(V),_t(X),_t(W);const et=s.length/3,ft=M.generateTopUV(i,s,et-3,et-2,et-1);R(ft[0]),R(ft[1]),R(ft[2])}function at(V,X,W,et){_t(V),_t(X),_t(et),_t(X),_t(W),_t(et);const ft=s.length/3,ct=M.generateSideWallUV(i,s,ft-6,ft-3,ft-2,ft-1);R(ct[0]),R(ct[1]),R(ct[3]),R(ct[1]),R(ct[2]),R(ct[3])}function _t(V){s.push(c[V*3+0]),s.push(c[V*3+1]),s.push(c[V*3+2])}function R(V){o.push(V.x),o.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yp(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xr[s.type]().fromJSON(s)),new qr(i,t.options)}}const Mp={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Tt(o,r),new Tt(a,c),new Tt(l,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],v=t[s*3+2],g=t[o*3],d=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new Tt(r,1-c),new Tt(l,1-f),new Tt(p,1-v),new Tt(g,1-m)]:[new Tt(a,1-c),new Tt(h,1-f),new Tt(u,1-v),new Tt(d,1-m)]}};function yp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ol extends nl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ol(t.radius,t.detail)}}class rl extends Se{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,f=new G,p=new Tt,u=new G,v=new G,g=new G;let d=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:d=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-d,u.z=m*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:d=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-d,u.z=m*0,v.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(v)}for(let M=0;M<=e;M++){const x=i+M*h*s,_=Math.sin(x),b=Math.cos(x);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*_,f.y=t[w].y,f.z=t[w].x*b,r.push(f.x,f.y,f.z),p.x=M/e,p.y=w/(t.length-1),a.push(p.x,p.y);const T=c[3*w+0]*_,E=c[3*w+1],y=c[3*w+0]*b;l.push(T,E,y)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const _=x+M*t.length,b=_,w=_+t.length,T=_+t.length+1,E=_+1;o.push(b,w,E),o.push(T,E,w)}this.setIndex(o),this.setAttribute("position",new Gt(r,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.points,t.segments,t.phiStart,t.phiLength)}}class si extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,u=[],v=[],g=[],d=[];for(let m=0;m<h;m++){const M=m*p-r;for(let x=0;x<l;x++){const _=x*f-o;v.push(_,-M,0),g.push(0,0,1),d.push(x/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const x=M+l*m,_=M+l*(m+1),b=M+1+l*(m+1),w=M+1+l*m;u.push(x,_,w),u.push(_,b,w)}this.setIndex(u),this.setAttribute("position",new Gt(v,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}class al extends Se{constructor(t=new Ho([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(r,2));function l(h){const f=s.length/3,p=h.extractPoints(e);let u=p.shape;const v=p.holes;Xn.isClockWise(u)===!1&&(u=u.reverse());for(let d=0,m=v.length;d<m;d++){const M=v[d];Xn.isClockWise(M)===!0&&(v[d]=M.reverse())}const g=Xn.triangulateShape(u,v);for(let d=0,m=v.length;d<m;d++){const M=v[d];u=u.concat(M)}for(let d=0,m=u.length;d<m;d++){const M=u[d];s.push(M.x,M.y,0),o.push(0,0,1),r.push(M.x,M.y)}for(let d=0,m=g.length;d<m;d++){const M=g[d],x=M[0]+f,_=M[1]+f,b=M[2]+f;i.push(x,_,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return bp(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new al(i,t.curveSegments)}}function bp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class qi extends Se{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new G,p=new G,u=[],v=[],g=[],d=[];for(let m=0;m<=i;m++){const M=[],x=m/i;let _=0;m===0&&r===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const w=b/e;f.x=-t*Math.cos(s+w*o)*Math.sin(r+x*a),f.y=t*Math.cos(r+x*a),f.z=t*Math.sin(s+w*o)*Math.sin(r+x*a),v.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),d.push(w+_,1-x),M.push(l++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const x=h[m][M+1],_=h[m][M],b=h[m+1][M],w=h[m+1][M+1];(m!==0||r>0)&&u.push(x,_,w),(m!==i-1||c<Math.PI)&&u.push(_,b,w)}this.setIndex(u),this.setAttribute("position",new Gt(v,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class to extends Se{constructor(t=new Th(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new G,c=new G,l=new Tt;let h=new G;const f=[],p=[],u=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(p,3)),this.setAttribute("uv",new Gt(u,2));function g(){for(let x=0;x<e;x++)d(x);d(o===!1?e:0),M(),m()}function d(x){h=t.getPointAt(x/e,h);const _=r.normals[x],b=r.binormals[x];for(let w=0;w<=s;w++){const T=w/s*Math.PI*2,E=Math.sin(T),y=-Math.cos(T);c.x=y*_.x+E*b.x,c.y=y*_.y+E*b.y,c.z=y*_.z+E*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=s;_++){const b=(s+1)*(x-1)+(_-1),w=(s+1)*x+(_-1),T=(s+1)*x+_,E=(s+1)*(x-1)+_;v.push(b,w,E),v.push(w,T,E)}}function M(){for(let x=0;x<=e;x++)for(let _=0;_<=s;_++)l.x=x/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new to(new Xr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ye extends ao{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cs extends ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class wp extends ao{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sp extends ao{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ia={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Ep{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){const u=l[f],v=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Tp=new Ep;class cl{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}cl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bs=new WeakMap;class Ap extends cl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Ia.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let f=Bs.get(r);f===void 0&&(f=[],Bs.set(r,f)),f.push({onLoad:e,onError:s})}return r}const a=Oo("img");function c(){h(),e&&e(this);const f=Bs.get(this)||[];for(let p=0;p<f.length;p++){const u=f[p];u.onLoad&&u.onLoad(this)}Bs.delete(this),o.manager.itemEnd(t)}function l(f){h(),s&&s(f),Ia.remove(`image:${t}`);const p=Bs.get(this)||[];for(let u=0;u<p.length;u++){const v=p[u];v.onError&&v.onError(f)}Bs.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ia.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class Rp extends cl{constructor(t){super(t)}load(t,e,i,s){const o=new dn,r=new Ap(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Dh extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cp extends Dh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ua=new Ee,Ql=new G,tu=new G;class Pp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ql),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ih extends Qc{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Lp extends Pp{constructor(){super(new Ih(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dp extends Dh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Lp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class _s extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Ip extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class ll{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function eu(n,t,e,i){const s=Up(i);switch(e){case ch:return n*t;case bs:return n*t/s.components*s.byteLength;case Yc:return n*t/s.components*s.byteLength;case jc:return n*t*2/s.components*s.byteLength;case $c:return n*t*2/s.components*s.byteLength;case lh:return n*t*3/s.components*s.byteLength;case fn:return n*t*4/s.components*s.byteLength;case Kc:return n*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:case cc:return Math.max(n,16)*Math.max(t,8)/4;case oc:case ac:return Math.max(n,8)*Math.max(t,8)/2;case lc:case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(n){switch(n){case li:case sh:return{byteLength:1,components:1};case Io:case oh:case Yn:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case vs:case Wc:case Fn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);function Uh(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Fp(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,v)=>u.start-v.start);let p=0;for(let u=1;u<f.length;u++){const v=f[p],g=f[u];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let u=0,v=f.length;u<v;u++){const g=f[u];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,cg=`#define TOON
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
}`,lg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Np,alphahash_pars_fragment:zp,alphamap_fragment:Op,alphamap_pars_fragment:Bp,alphatest_fragment:kp,alphatest_pars_fragment:Hp,aomap_fragment:Vp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:jp,iridescence_fragment:$p,bumpmap_pars_fragment:Kp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:o0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:c0,displacementmap_vertex:l0,emissivemap_fragment:u0,emissivemap_pars_fragment:h0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:v0,envmap_physical_pars_fragment:R0,envmap_vertex:x0,fog_vertex:_0,fog_pars_vertex:M0,fog_fragment:y0,fog_pars_fragment:b0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:S0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:I0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:N0,lights_fragment_end:z0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:H0,map_fragment:V0,map_pars_fragment:G0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:j0,morphcolor_vertex:$0,morphnormal_vertex:K0,morphtarget_pars_vertex:Z0,morphtarget_vertex:J0,normal_fragment_begin:Q0,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:cm,opaque_fragment:lm,packing:um,premultiplied_alpha_fragment:hm,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:xm,shadowmap_vertex:_m,shadowmask_pars_fragment:Mm,skinbase_vertex:ym,skinning_pars_vertex:bm,skinning_vertex:wm,skinnormal_vertex:Sm,specularmap_fragment:Em,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Im,worldpos_vertex:Um,background_vert:Fm,background_frag:Nm,backgroundCube_vert:zm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:km,depth_vert:Hm,depth_frag:Vm,distanceRGBA_vert:Gm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:jm,meshbasic_vert:$m,meshbasic_frag:Km,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:Qm,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:og,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:cg,points_vert:lg,points_frag:ug,shadow_vert:hg,shadow_frag:fg,sprite_vert:dg,sprite_frag:pg},Yt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},ri={basic:{uniforms:yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:yn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:yn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:yn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:yn([Yt.points,Yt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:yn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:yn([Yt.common,Yt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:yn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:yn([Yt.sprite,Yt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:yn([Yt.common,Yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:yn([Yt.lights,Yt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ri.physical={uniforms:yn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const wr={r:0,b:0,g:0},ss=new jn,mg=new Ee;function gg(n,t,e,i,s,o,r){const a=new zt(0);let c=o===!0?0:1,l,h,f=null,p=0,u=null;function v(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function g(x){let _=!1;const b=v(x);b===null?m(a,c):b&&b.isColor&&(m(b,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(x,_){const b=v(_);b&&(b.isCubeTexture||b.mapping===Zr)?(h===void 0&&(h=new Vt(new Oe(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Js(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(_.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(ss)),h.material.toneMapped=Re.getTransfer(b.colorSpace)!==Ie,(f!==b||p!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,u=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Vt(new si(2,2),new Ge({name:"BackgroundMaterial",uniforms:Js(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Re.getTransfer(b.colorSpace)!==Ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(wr,_h(n)),i.buffers.color.setClear(wr.r,wr.g,wr.b,_,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:g,addToRenderList:d,dispose:M}}function vg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let o=s,r=!1;function a(S,A,P,z,O){let I=!1;const U=f(z,P,A);o!==U&&(o=U,l(o.object)),I=u(S,z,P,O),I&&v(S,z,P,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(I||r)&&(r=!1,_(S,A,P,z),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,A,P){const z=P.wireframe===!0;let O=i[S.id];O===void 0&&(O={},i[S.id]=O);let I=O[A.id];I===void 0&&(I={},O[A.id]=I);let U=I[z];return U===void 0&&(U=p(c()),I[z]=U),U}function p(S){const A=[],P=[],z=[];for(let O=0;O<e;O++)A[O]=0,P[O]=0,z[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:z,object:S,attributes:{},index:null}}function u(S,A,P,z){const O=o.attributes,I=A.attributes;let U=0;const L=P.getAttributes();for(const F in L)if(L[F].location>=0){const Y=O[F];let K=I[F];if(K===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),Y===void 0||Y.attribute!==K||K&&Y.data!==K.data)return!0;U++}return o.attributesNum!==U||o.index!==z}function v(S,A,P,z){const O={},I=A.attributes;let U=0;const L=P.getAttributes();for(const F in L)if(L[F].location>=0){let Y=I[F];Y===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const K={};K.attribute=Y,Y&&Y.data&&(K.data=Y.data),O[F]=K,U++}o.attributes=O,o.attributesNum=U,o.index=z}function g(){const S=o.newAttributes;for(let A=0,P=S.length;A<P;A++)S[A]=0}function d(S){m(S,0)}function m(S,A){const P=o.newAttributes,z=o.enabledAttributes,O=o.attributeDivisors;P[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),O[S]!==A&&(n.vertexAttribDivisor(S,A),O[S]=A)}function M(){const S=o.newAttributes,A=o.enabledAttributes;for(let P=0,z=A.length;P<z;P++)A[P]!==S[P]&&(n.disableVertexAttribArray(P),A[P]=0)}function x(S,A,P,z,O,I,U){U===!0?n.vertexAttribIPointer(S,A,P,O,I):n.vertexAttribPointer(S,A,P,z,O,I)}function _(S,A,P,z){g();const O=z.attributes,I=P.getAttributes(),U=A.defaultAttributeValues;for(const L in I){const F=I[L];if(F.location>=0){let H=O[L];if(H===void 0&&(L==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),L==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){const Y=H.normalized,K=H.itemSize,ot=t.get(H);if(ot===void 0)continue;const gt=ot.buffer,Mt=ot.type,tt=ot.bytesPerElement,k=Mt===n.INT||Mt===n.UNSIGNED_INT||H.gpuType===Wc;if(H.isInterleavedBufferAttribute){const q=H.data,$=q.stride,Q=H.offset;if(q.isInstancedInterleavedBuffer){for(let J=0;J<F.locationSize;J++)m(F.location+J,q.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<F.locationSize;J++)d(F.location+J);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let J=0;J<F.locationSize;J++)x(F.location+J,K/F.locationSize,Mt,Y,$*tt,(Q+K/F.locationSize*J)*tt,k)}else{if(H.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)m(F.location+q,H.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let q=0;q<F.locationSize;q++)d(F.location+q);n.bindBuffer(n.ARRAY_BUFFER,gt);for(let q=0;q<F.locationSize;q++)x(F.location+q,K/F.locationSize,Mt,Y,K*tt,K/F.locationSize*q*tt,k)}}else if(U!==void 0){const Y=U[L];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(F.location,Y);break;case 3:n.vertexAttrib3fv(F.location,Y);break;case 4:n.vertexAttrib4fv(F.location,Y);break;default:n.vertexAttrib1fv(F.location,Y)}}}}M()}function b(){E();for(const S in i){const A=i[S];for(const P in A){const z=A[P];for(const O in z)h(z[O].object),delete z[O];delete A[P]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const A=i[S.id];for(const P in A){const z=A[P];for(const O in z)h(z[O].object),delete z[O];delete A[P]}delete i[S.id]}function T(S){for(const A in i){const P=i[A];if(P[S.id]===void 0)continue;const z=P[S.id];for(const O in z)h(z[O].object),delete z[O];delete P[S.id]}}function E(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:d,disableUnusedAttributes:M}}function xg(n,t,e){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let v=0;v<f;v++)u+=h[v];e.update(u,i,1)}function c(l,h,f,p){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let v=0;v<l.length;v++)r(l[v],h[v],p[v]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*p[g];e.update(v,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _g(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==fn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==li&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Fn&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function Mg(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new zi,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){const v=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,m=n.get(f);if(!s||v===null||v.length===0||o&&!d)o?h(null):l();else{const M=o?0:i,x=M*4;let _=m.clippingState||null;c.value=_,_=h(v,p,x,u);for(let b=0;b!==x;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,v){const g=f!==null?f.length:0;let d=null;if(g!==0){if(d=c.value,v!==!0||d===null){const m=u+g*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<m)&&(d=new Float32Array(m));for(let x=0,_=u;x!==g;++x,_+=4)r.copy(f[x]).applyMatrix4(M,a),r.normal.toArray(d,_),d[_+3]=r.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function yg(n){let t=new WeakMap;function e(r,a){return a===nc?r.mapping=$s:a===ic&&(r.mapping=Ks),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===nc||a===ic)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Nd(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Ws=4,nu=[.125,.215,.35,.446,.526,.582],hs=20,Fa=new Ih,iu=new zt;let Na=null,za=0,Oa=0,Ba=!1;const ls=(1+Math.sqrt(5))/2,ks=1/ls,su=[new G(-ls,ks,0),new G(ls,ks,0),new G(-ks,0,ls),new G(ks,0,ls),new G(0,ls,-ks),new G(0,ls,ks),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],bg=new G;class ou{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=bg}=o;Na=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,za,Oa),this._renderer.xr.enabled=Ba,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:je,minFilter:je,generateMipmaps:!1,type:Yn,format:fn,colorSpace:Zs,depthBuffer:!1},s=ru(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(o)),this._blurMaterial=Sg(o,t,e)}return s}_compileMaterial(t){const e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,i,s,o){const c=new In(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(iu),f.toneMapping=Wi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const g=new jo({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),d=new Vt(new Oe,g);let m=!1;const M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,m=!0):(g.color.copy(iu),m=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[x],o.y,o.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[x],o.z)):(c.up.set(0,l[x],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[x]));const b=this._cubeSize;Sr(s,_*b,x>2?b:0,b,b),f.setRenderTarget(s),m&&f.render(d,c),f.render(t,c)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===$s||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Vt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Sr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,Fa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=su[(s-o-1)%su.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Vt(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,v=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*hs-1),g=o/v,d=isFinite(o)?1+Math.floor(h*g):hs;d>hs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${hs}`);const m=[];let M=0;for(let T=0;T<hs;++T){const E=T/g,y=Math.exp(-E*E/2);m.push(y),T===0?M+=y:T<d&&(M+=2*y)}for(let T=0;T<m.length;T++)m[T]=m[T]/M;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=m,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:x}=this;p.dTheta.value=v,p.mipInt.value=x-i;const _=this._sizeLods[s],b=3*_*(s>x-Ws?s-x+Ws:0),w=4*(this._cubeSize-_);Sr(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(f,Fa)}}function wg(n){const t=[],e=[],i=[];let s=n;const o=n-Ws+1+nu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-Ws?c=nu[r-n+Ws-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,v=6,g=3,d=2,m=1,M=new Float32Array(g*v*u),x=new Float32Array(d*v*u),_=new Float32Array(m*v*u);for(let w=0;w<u;w++){const T=w%3*2/3-1,E=w>2?0:-1,y=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];M.set(y,g*v*w),x.set(p,d*v*w);const S=[w,w,w,w,w,w];_.set(S,m*v*w)}const b=new Se;b.setAttribute("position",new Ve(M,g)),b.setAttribute("uv",new Ve(x,d)),b.setAttribute("faceIndex",new Ve(_,m)),t.push(b),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ru(n,t,e){const i=new Ri(n,t,e);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Sg(n,t,e){const i=new Float32Array(hs),s=new G(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function au(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function cu(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ul(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Eg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===nc||c===ic,h=c===$s||c===Ks;if(l||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new ou(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new ou(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Tg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ag(n,t,e,i){const s={},o=new WeakMap;function r(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",r),delete s[p.id];const u=o.get(p);u&&(t.remove(u),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const u in p)t.update(p[u],n.ARRAY_BUFFER)}function l(f){const p=[],u=f.index,v=f.attributes.position;let g=0;if(u!==null){const M=u.array;g=u.version;for(let x=0,_=M.length;x<_;x+=3){const b=M[x+0],w=M[x+1],T=M[x+2];p.push(b,w,w,T,T,b)}}else if(v!==void 0){const M=v.array;g=v.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const b=x+0,w=x+1,T=x+2;p.push(b,w,w,T,T,b)}}else return;const d=new(fh(p)?xh:vh)(p,1);d.version=g;const m=o.get(f);m&&t.remove(m),o.set(f,d)}function h(f){const p=o.get(f);if(p){const u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Rg(n,t,e){let i;function s(p){i=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,u){n.drawElements(i,u,o,p*r),e.update(u,i,1)}function l(p,u,v){v!==0&&(n.drawElementsInstanced(i,u,o,p*r,v),e.update(u,i,v))}function h(p,u,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,p,0,v);let d=0;for(let m=0;m<v;m++)d+=u[m];e.update(d,i,1)}function f(p,u,v,g){if(v===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<p.length;m++)l(p[m]/r,u[m],g[m]);else{d.multiDrawElementsInstancedWEBGL(i,u,0,o,p,0,g,0,v);let m=0;for(let M=0;M<v;M++)m+=u[M]*g[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Cg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Pg(n,t,e){const i=new WeakMap,s=new Ue;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==f){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var u=S;p!==void 0&&p.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),d===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const T=new Float32Array(b*w*4*f),E=new dh(T,b,w,f);E.type=Fn,E.needsUpdate=!0;const y=_*4;for(let A=0;A<f;A++){const P=m[A],z=M[A],O=x[A],I=b*w*4*A;for(let U=0;U<P.count;U++){const L=U*y;v===!0&&(s.fromBufferAttribute(P,U),T[I+L+0]=s.x,T[I+L+1]=s.y,T[I+L+2]=s.z,T[I+L+3]=0),g===!0&&(s.fromBufferAttribute(z,U),T[I+L+4]=s.x,T[I+L+5]=s.y,T[I+L+6]=s.z,T[I+L+7]=0),d===!0&&(s.fromBufferAttribute(O,U),T[I+L+8]=s.x,T[I+L+9]=s.y,T[I+L+10]=s.z,T[I+L+11]=O.itemSize===4?s.w:1)}}p={count:f,texture:E,size:new Tt(b,w)},i.set(a,p),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let v=0;for(let d=0;d<l.length;d++)v+=l[d];const g=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function Lg(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Fh=new dn,lu=new yh(1,1),Nh=new dh,zh=new vd,Oh=new Mh,uu=[],hu=[],fu=new Float32Array(16),du=new Float32Array(9),pu=new Float32Array(4);function lo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=uu[s];if(o===void 0&&(o=new Float32Array(s),uu[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qr(n,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Dg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Ng(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;pu.set(i),n.uniformMatrix2fv(this.addr,!1,pu),nn(e,i)}}function zg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;du.set(i),n.uniformMatrix3fv(this.addr,!1,du),nn(e,i)}}function Og(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;fu.set(i),n.uniformMatrix4fv(this.addr,!1,fu),nn(e,i)}}function Bg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function Gg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function Yg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(lu.compareFunction=hh,o=lu):o=Fh,e.setTexture2D(t||o,s)}function jg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zh,s)}function $g(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Oh,s)}function Kg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nh,s)}function Zg(n){switch(n){case 5126:return Dg;case 35664:return Ig;case 35665:return Ug;case 35666:return Fg;case 35674:return Ng;case 35675:return zg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}function Jg(n,t){n.uniform1fv(this.addr,t)}function Qg(n,t){const e=lo(t,this.size,2);n.uniform2fv(this.addr,e)}function t1(n,t){const e=lo(t,this.size,3);n.uniform3fv(this.addr,e)}function e1(n,t){const e=lo(t,this.size,4);n.uniform4fv(this.addr,e)}function n1(n,t){const e=lo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function i1(n,t){const e=lo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function s1(n,t){const e=lo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function o1(n,t){n.uniform1iv(this.addr,t)}function r1(n,t){n.uniform2iv(this.addr,t)}function a1(n,t){n.uniform3iv(this.addr,t)}function c1(n,t){n.uniform4iv(this.addr,t)}function l1(n,t){n.uniform1uiv(this.addr,t)}function u1(n,t){n.uniform2uiv(this.addr,t)}function h1(n,t){n.uniform3uiv(this.addr,t)}function f1(n,t){n.uniform4uiv(this.addr,t)}function d1(n,t,e){const i=this.cache,s=t.length,o=Qr(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Fh,o[r])}function p1(n,t,e){const i=this.cache,s=t.length,o=Qr(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||zh,o[r])}function m1(n,t,e){const i=this.cache,s=t.length,o=Qr(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Oh,o[r])}function g1(n,t,e){const i=this.cache,s=t.length,o=Qr(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Nh,o[r])}function v1(n){switch(n){case 5126:return Jg;case 35664:return Qg;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return o1;case 35667:case 35671:return r1;case 35668:case 35672:return a1;case 35669:case 35673:return c1;case 5125:return l1;case 36294:return u1;case 36295:return h1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}class x1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zg(e.type)}}class _1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v1(e.type)}}class M1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function mu(n,t){n.seq.push(t),n.map[t.id]=t}function y1(n,t,e){const i=n.name,s=i.length;for(ka.lastIndex=0;;){const o=ka.exec(i),r=ka.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){mu(e,l===void 0?new x1(a,n,t):new _1(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new M1(a),mu(e,f)),e=f}}}class Fr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);y1(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function gu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const b1=37297;let w1=0;function S1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const vu=new xe;function E1(n){Re._getMatrix(vu,Re.workingColorSpace,n);const t=`mat3( ${vu.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case Vr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+S1(n.getShaderSource(t),a)}else return o}function T1(n,t){const e=E1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function A1(n,t){let e;switch(t){case Lf:e="Linear";break;case Df:e="Reinhard";break;case If:e="Cineon";break;case nh:e="ACESFilmic";break;case Ff:e="AgX";break;case Nf:e="Neutral";break;case Uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new G;function R1(){Re.getLuminanceCoefficients(Er);const n=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function P1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function L1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function wo(n){return n!==""}function _u(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(n){return n.replace(D1,U1)}const I1=new Map;function U1(n,t){let e=me[t];if(e===void 0){const i=I1.get(t);if(i!==void 0)e=me[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zc(e)}const F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(n){return n.replace(F1,N1)}function N1(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function bu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function z1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function O1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Ks:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function k1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Cf:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function H1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function V1(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=z1(e),l=O1(e),h=B1(e),f=k1(e),p=H1(e),u=C1(e),v=P1(o),g=s.createProgram();let d,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(wo).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(wo).join(`
`),m.length>0&&(m+=`
`)):(d=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),m=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?me.tonemapping_pars_fragment:"",e.toneMapping!==Wi?A1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,T1("linearToOutputTexel",e.outputColorSpace),R1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),r=zc(r),r=_u(r,e),r=Mu(r,e),a=zc(a),a=_u(a,e),a=Mu(a,e),r=yu(r),a=yu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+d+r,_=M+m+a,b=gu(s,s.VERTEX_SHADER,x),w=gu(s,s.FRAGMENT_SHADER,_);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(w)||"",I=P.trim(),U=z.trim(),L=O.trim();let F=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,w);else{const Y=xu(s,b,"vertex"),K=xu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+Y+`
`+K)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||L==="")&&(H=!1);H&&(A.diagnostics={runnable:F,programLog:I,vertexShader:{log:U,prefix:d},fragmentShader:{log:L,prefix:m}})}s.deleteShader(b),s.deleteShader(w),E=new Fr(s,g),y=L1(s,g)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,b1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}let G1=0;class W1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new X1(t),e.set(t,i)),i}}class X1{constructor(t){this.id=G1++,this.code=t,this.usedTimes=0}}function q1(n,t,e,i,s,o,r){const a=new mh,c=new W1,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let u=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,S,A,P,z){const O=P.fog,I=z.geometry,U=y.isMeshStandardMaterial?P.environment:null,L=(y.isMeshStandardMaterial?e:t).get(y.envMap||U),F=L&&L.mapping===Zr?L.image.height:null,H=v[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=Y!==void 0?Y.length:0;let ot=0;I.morphAttributes.position!==void 0&&(ot=1),I.morphAttributes.normal!==void 0&&(ot=2),I.morphAttributes.color!==void 0&&(ot=3);let gt,Mt,tt,k;if(H){const Me=ri[H];gt=Me.vertexShader,Mt=Me.fragmentShader}else gt=y.vertexShader,Mt=y.fragmentShader,c.update(y),tt=c.getVertexShaderID(y),k=c.getFragmentShaderID(y);const q=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),Q=z.isInstancedMesh===!0,J=z.isBatchedMesh===!0,at=!!y.map,_t=!!y.matcap,R=!!L,V=!!y.aoMap,X=!!y.lightMap,W=!!y.bumpMap,et=!!y.normalMap,ft=!!y.displacementMap,ct=!!y.emissiveMap,dt=!!y.metalnessMap,Rt=!!y.roughnessMap,Dt=y.anisotropy>0,N=y.clearcoat>0,C=y.dispersion>0,Z=y.iridescence>0,st=y.sheen>0,mt=y.transmission>0,pt=Dt&&!!y.anisotropyMap,Wt=N&&!!y.clearcoatMap,Ct=N&&!!y.clearcoatNormalMap,jt=N&&!!y.clearcoatRoughnessMap,Kt=Z&&!!y.iridescenceMap,vt=Z&&!!y.iridescenceThicknessMap,Bt=st&&!!y.sheenColorMap,ie=st&&!!y.sheenRoughnessMap,Qt=!!y.specularMap,kt=!!y.specularColorMap,ae=!!y.specularIntensityMap,B=mt&&!!y.transmissionMap,It=mt&&!!y.thicknessMap,Ht=!!y.gradientMap,Xt=!!y.alphaMap,At=y.alphaTest>0,yt=!!y.alphaHash,te=!!y.extensions;let fe=Wi;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(fe=n.toneMapping);const Ce={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:gt,fragmentShader:Mt,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:k,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:J,batchingColor:J&&z._colorsTexture!==null,instancing:Q,instancingColor:Q&&z.instanceColor!==null,instancingMorph:Q&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Zs,alphaToCoverage:!!y.alphaToCoverage,map:at,matcap:_t,envMap:R,envMapMode:R&&L.mapping,envMapCubeUVHeight:F,aoMap:V,lightMap:X,bumpMap:W,normalMap:et,displacementMap:p&&ft,emissiveMap:ct,normalMapObjectSpace:et&&y.normalMapType===kf,normalMapTangentSpace:et&&y.normalMapType===uh,metalnessMap:dt,roughnessMap:Rt,anisotropy:Dt,anisotropyMap:pt,clearcoat:N,clearcoatMap:Wt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:jt,dispersion:C,iridescence:Z,iridescenceMap:Kt,iridescenceThicknessMap:vt,sheen:st,sheenColorMap:Bt,sheenRoughnessMap:ie,specularMap:Qt,specularColorMap:kt,specularIntensityMap:ae,transmission:mt,transmissionMap:B,thicknessMap:It,gradientMap:Ht,opaque:y.transparent===!1&&y.blending===Xs&&y.alphaToCoverage===!1,alphaMap:Xt,alphaTest:At,alphaHash:yt,combine:y.combine,mapUv:at&&g(y.map.channel),aoMapUv:V&&g(y.aoMap.channel),lightMapUv:X&&g(y.lightMap.channel),bumpMapUv:W&&g(y.bumpMap.channel),normalMapUv:et&&g(y.normalMap.channel),displacementMapUv:ft&&g(y.displacementMap.channel),emissiveMapUv:ct&&g(y.emissiveMap.channel),metalnessMapUv:dt&&g(y.metalnessMap.channel),roughnessMapUv:Rt&&g(y.roughnessMap.channel),anisotropyMapUv:pt&&g(y.anisotropyMap.channel),clearcoatMapUv:Wt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(y.sheenRoughnessMap.channel),specularMapUv:Qt&&g(y.specularMap.channel),specularColorMapUv:kt&&g(y.specularColorMap.channel),specularIntensityMapUv:ae&&g(y.specularIntensityMap.channel),transmissionMapUv:B&&g(y.transmissionMap.channel),thicknessMapUv:It&&g(y.thicknessMap.channel),alphaMapUv:Xt&&g(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(et||Dt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!I.attributes.uv&&(at||Xt),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:z.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:at&&y.map.isVideoTexture===!0&&Re.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:ct&&y.emissiveMap.isVideoTexture===!0&&Re.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ne,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function m(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(S,y),x(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const S=v[y.type];let A;if(S){const P=ri[S];A=co.clone(P.uniforms)}else A=y.uniforms;return A}function b(y,S){let A;for(let P=0,z=h.length;P<z;P++){const O=h[P];if(O.cacheKey===S){A=O,++A.usedTimes;break}}return A===void 0&&(A=new V1(n,S,y,o),h.push(A)),A}function w(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function E(){c.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function Y1(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function j1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Su(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(f,p,u,v,g,d){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:p,material:u,groupOrder:v,renderOrder:f.renderOrder,z:g,group:d},n[t]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=u,m.groupOrder=v,m.renderOrder=f.renderOrder,m.z=g,m.group=d),t++,m}function a(f,p,u,v,g,d){const m=r(f,p,u,v,g,d);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,p,u,v,g,d){const m=r(f,p,u,v,g,d);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,p){e.length>1&&e.sort(f||j1),i.length>1&&i.sort(p||wu),s.length>1&&s.sort(p||wu)}function h(){for(let f=t,p=n.length;f<p;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function $1(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Su,n.set(i,[r])):s>=o.length?(r=new Su,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function K1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new zt};break;case"SpotLight":e={position:new G,direction:new G,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Z1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let J1=0;function Q1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function tv(n){const t=new K1,e=Z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);const s=new G,o=new Ee,r=new Ee;function a(l){let h=0,f=0,p=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let u=0,v=0,g=0,d=0,m=0,M=0,x=0,_=0,b=0,w=0,T=0;l.sort(Q1);for(let y=0,S=l.length;y<S;y++){const A=l[y],P=A.color,z=A.intensity,O=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*z,f+=P.g*z,p+=P.b*z;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],z);T++}else if(A.isDirectionalLight){const U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const L=A.shadow,F=e.get(A);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,i.directionalShadow[u]=F,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=A.shadow.matrix,M++}i.directional[u]=U,u++}else if(A.isSpotLight){const U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(P).multiplyScalar(z),U.distance=O,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[g]=U;const L=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,L.updateMatrices(A),A.castShadow&&w++),i.spotLightMatrix[g]=L.matrix,A.castShadow){const F=e.get(A);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=I,_++}g++}else if(A.isRectAreaLight){const U=t.get(A);U.color.copy(P).multiplyScalar(z),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[d]=U,d++}else if(A.isPointLight){const U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){const L=A.shadow,F=e.get(A);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,F.shadowCameraNear=L.camera.near,F.shadowCameraFar=L.camera.far,i.pointShadow[v]=F,i.pointShadowMap[v]=I,i.pointShadowMatrix[v]=A.shadow.matrix,x++}i.point[v]=U,v++}else if(A.isHemisphereLight){const U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(z),U.groundColor.copy(A.groundColor).multiplyScalar(z),i.hemi[m]=U,m++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const E=i.hash;(E.directionalLength!==u||E.pointLength!==v||E.spotLength!==g||E.rectAreaLength!==d||E.hemiLength!==m||E.numDirectionalShadows!==M||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==b||E.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=g,i.rectArea.length=d,i.point.length=v,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=u,E.pointLength=v,E.spotLength=g,E.rectAreaLength=d,E.hemiLength=m,E.numDirectionalShadows=M,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=b,E.numLightProbes=T,i.version=J1++)}function c(l,h){let f=0,p=0,u=0,v=0,g=0;const d=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const x=l[m];if(x.isDirectionalLight){const _=i.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(d),f++}else if(x.isSpotLight){const _=i.spot[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(d),u++}else if(x.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(d),r.identity(),o.copy(x.matrixWorld),o.premultiply(d),r.extractRotation(o),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){const _=i.point[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(d),g++}}}return{setup:a,setupView:c,state:i}}function Eu(n){const t=new tv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function ev(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Eu(n),t.set(s,[a])):o>=r.length?(a=new Eu(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sv(n,t,e){let i=new el;const s=new Tt,o=new Tt,r=new Ue,a=new wp({depthPacking:Bf}),c=new Sp,l={},h=e.maxTextureSize,f={[ci]:ln,[ln]:ci,[Ne]:Ne},p=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const v=new Se;v.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Vt(v,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let m=this.type;this.render=function(w,T,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),S=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Gi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const z=m!==wi&&this.type===wi,O=m===wi&&this.type!==wi;for(let I=0,U=w.length;I<U;I++){const L=w[I],F=L.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const H=F.getFrameExtents();if(s.multiply(H),o.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/H.x),s.x=o.x*H.x,F.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/H.y),s.y=o.y*H.y,F.mapSize.y=o.y)),F.map===null||z===!0||O===!0){const K=this.type!==wi?{minFilter:En,magFilter:En}:{};F.map!==null&&F.map.dispose(),F.map=new Ri(s.x,s.y,K),F.map.texture.name=L.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const Y=F.getViewportCount();for(let K=0;K<Y;K++){const ot=F.getViewport(K);r.set(o.x*ot.x,o.y*ot.y,o.x*ot.z,o.y*ot.w),P.viewport(r),F.updateMatrices(L,K),i=F.getFrustum(),_(T,E,F.camera,L,this.type)}F.isPointLightShadow!==!0&&this.type===wi&&M(F,E),F.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(y,S,A)};function M(w,T){const E=t.update(g);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ri(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,E,p,g,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,E,u,g,null)}function x(w,T,E,y){let S=null;const A=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=S.uuid,z=T.uuid;let O=l[P];O===void 0&&(O={},l[P]=O);let I=O[z];I===void 0&&(I=S.clone(),O[z]=I,T.addEventListener("dispose",b)),S=I}if(S.visible=T.visible,S.wireframe=T.wireframe,y===wi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=n.properties.get(S);P.light=E}return S}function _(w,T,E,y,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===wi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const z=t.update(w),O=w.material;if(Array.isArray(O)){const I=z.groups;for(let U=0,L=I.length;U<L;U++){const F=I[U],H=O[F.materialIndex];if(H&&H.visible){const Y=x(w,H,y,S);w.onBeforeShadow(n,w,T,E,z,Y,F),n.renderBufferDirect(E,null,z,Y,w,F),w.onAfterShadow(n,w,T,E,z,Y,F)}}}else if(O.visible){const I=x(w,O,y,S);w.onBeforeShadow(n,w,T,E,z,I,null),n.renderBufferDirect(E,null,z,I,w,null),w.onAfterShadow(n,w,T,E,z,I,null)}}const P=w.children;for(let z=0,O=P.length;z<O;z++)_(P[z],T,E,y,S)}function b(w){w.target.removeEventListener("dispose",b);for(const E in l){const y=l[E],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const ov={[$a]:Ka,[Za]:tc,[Ja]:ec,[js]:Qa,[Ka]:$a,[tc]:Za,[ec]:Ja,[Qa]:js};function rv(n,t){function e(){let B=!1;const It=new Ue;let Ht=null;const Xt=new Ue(0,0,0,0);return{setMask:function(At){Ht!==At&&!B&&(n.colorMask(At,At,At,At),Ht=At)},setLocked:function(At){B=At},setClear:function(At,yt,te,fe,Ce){Ce===!0&&(At*=fe,yt*=fe,te*=fe),It.set(At,yt,te,fe),Xt.equals(It)===!1&&(n.clearColor(At,yt,te,fe),Xt.copy(It))},reset:function(){B=!1,Ht=null,Xt.set(-1,0,0,0)}}}function i(){let B=!1,It=!1,Ht=null,Xt=null,At=null;return{setReversed:function(yt){if(It!==yt){const te=t.get("EXT_clip_control");yt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),It=yt;const fe=At;At=null,this.setClear(fe)}},getReversed:function(){return It},setTest:function(yt){yt?q(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(yt){Ht!==yt&&!B&&(n.depthMask(yt),Ht=yt)},setFunc:function(yt){if(It&&(yt=ov[yt]),Xt!==yt){switch(yt){case $a:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case Qa:n.depthFunc(n.GEQUAL);break;case tc:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Xt=yt}},setLocked:function(yt){B=yt},setClear:function(yt){At!==yt&&(It&&(yt=1-yt),n.clearDepth(yt),At=yt)},reset:function(){B=!1,Ht=null,Xt=null,At=null,It=!1}}}function s(){let B=!1,It=null,Ht=null,Xt=null,At=null,yt=null,te=null,fe=null,Ce=null;return{setTest:function(Me){B||(Me?q(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Me){It!==Me&&!B&&(n.stencilMask(Me),It=Me)},setFunc:function(Me,Cn,Tn){(Ht!==Me||Xt!==Cn||At!==Tn)&&(n.stencilFunc(Me,Cn,Tn),Ht=Me,Xt=Cn,At=Tn)},setOp:function(Me,Cn,Tn){(yt!==Me||te!==Cn||fe!==Tn)&&(n.stencilOp(Me,Cn,Tn),yt=Me,te=Cn,fe=Tn)},setLocked:function(Me){B=Me},setClear:function(Me){Ce!==Me&&(n.clearStencil(Me),Ce=Me)},reset:function(){B=!1,It=null,Ht=null,Xt=null,At=null,yt=null,te=null,fe=null,Ce=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},p=new WeakMap,u=[],v=null,g=!1,d=null,m=null,M=null,x=null,_=null,b=null,w=null,T=new zt(0,0,0),E=0,y=!1,S=null,A=null,P=null,z=null,O=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,L=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=L>=1):F.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=L>=2);let H=null,Y={};const K=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),gt=new Ue().fromArray(K),Mt=new Ue().fromArray(ot);function tt(B,It,Ht,Xt){const At=new Uint8Array(4),yt=n.createTexture();n.bindTexture(B,yt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<Ht;te++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,Xt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(It+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return yt}const k={};k[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),q(n.DEPTH_TEST),r.setFunc(js),W(!1),et(bl),q(n.CULL_FACE),V(Gi);function q(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function $(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Q(B,It){return f[B]!==It?(n.bindFramebuffer(B,It),f[B]=It,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=It),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=It),!0):!1}function J(B,It){let Ht=u,Xt=!1;if(B){Ht=p.get(It),Ht===void 0&&(Ht=[],p.set(It,Ht));const At=B.textures;if(Ht.length!==At.length||Ht[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,te=At.length;yt<te;yt++)Ht[yt]=n.COLOR_ATTACHMENT0+yt;Ht.length=At.length,Xt=!0}}else Ht[0]!==n.BACK&&(Ht[0]=n.BACK,Xt=!0);Xt&&n.drawBuffers(Ht)}function at(B){return v!==B?(n.useProgram(B),v=B,!0):!1}const _t={[us]:n.FUNC_ADD,[ff]:n.FUNC_SUBTRACT,[df]:n.FUNC_REVERSE_SUBTRACT};_t[pf]=n.MIN,_t[mf]=n.MAX;const R={[gf]:n.ZERO,[vf]:n.ONE,[xf]:n.SRC_COLOR,[Ya]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[bf]:n.DST_COLOR,[Mf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[ja]:n.ONE_MINUS_SRC_ALPHA,[wf]:n.ONE_MINUS_DST_COLOR,[yf]:n.ONE_MINUS_DST_ALPHA,[Ef]:n.CONSTANT_COLOR,[Tf]:n.ONE_MINUS_CONSTANT_COLOR,[Af]:n.CONSTANT_ALPHA,[Rf]:n.ONE_MINUS_CONSTANT_ALPHA};function V(B,It,Ht,Xt,At,yt,te,fe,Ce,Me){if(B===Gi){g===!0&&($(n.BLEND),g=!1);return}if(g===!1&&(q(n.BLEND),g=!0),B!==hf){if(B!==d||Me!==y){if((m!==us||_!==us)&&(n.blendEquation(n.FUNC_ADD),m=us,_=us),Me)switch(B){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hr:n.blendFunc(n.ONE,n.ONE);break;case wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,x=null,b=null,w=null,T.set(0,0,0),E=0,d=B,y=Me}return}At=At||It,yt=yt||Ht,te=te||Xt,(It!==m||At!==_)&&(n.blendEquationSeparate(_t[It],_t[At]),m=It,_=At),(Ht!==M||Xt!==x||yt!==b||te!==w)&&(n.blendFuncSeparate(R[Ht],R[Xt],R[yt],R[te]),M=Ht,x=Xt,b=yt,w=te),(fe.equals(T)===!1||Ce!==E)&&(n.blendColor(fe.r,fe.g,fe.b,Ce),T.copy(fe),E=Ce),d=B,y=!1}function X(B,It){B.side===Ne?$(n.CULL_FACE):q(n.CULL_FACE);let Ht=B.side===ln;It&&(Ht=!Ht),W(Ht),B.blending===Xs&&B.transparent===!1?V(Gi):V(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const Xt=B.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ct(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function et(B){B!==cf?(q(n.CULL_FACE),B!==A&&(B===bl?n.cullFace(n.BACK):B===lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),A=B}function ft(B){B!==P&&(U&&n.lineWidth(B),P=B)}function ct(B,It,Ht){B?(q(n.POLYGON_OFFSET_FILL),(z!==It||O!==Ht)&&(n.polygonOffset(It,Ht),z=It,O=Ht)):$(n.POLYGON_OFFSET_FILL)}function dt(B){B?q(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function Rt(B){B===void 0&&(B=n.TEXTURE0+I-1),H!==B&&(n.activeTexture(B),H=B)}function Dt(B,It,Ht){Ht===void 0&&(H===null?Ht=n.TEXTURE0+I-1:Ht=H);let Xt=Y[Ht];Xt===void 0&&(Xt={type:void 0,texture:void 0},Y[Ht]=Xt),(Xt.type!==B||Xt.texture!==It)&&(H!==Ht&&(n.activeTexture(Ht),H=Ht),n.bindTexture(B,It||k[B]),Xt.type=B,Xt.texture=It)}function N(){const B=Y[H];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function jt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Kt(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(B){gt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),gt.copy(B))}function ie(B){Mt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Mt.copy(B))}function Qt(B,It){let Ht=l.get(It);Ht===void 0&&(Ht=new WeakMap,l.set(It,Ht));let Xt=Ht.get(B);Xt===void 0&&(Xt=n.getUniformBlockIndex(It,B.name),Ht.set(B,Xt))}function kt(B,It){const Xt=l.get(It).get(B);c.get(It)!==Xt&&(n.uniformBlockBinding(It,Xt,B.__bindingPointIndex),c.set(It,Xt))}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,Y={},f={},p=new WeakMap,u=[],v=null,g=!1,d=null,m=null,M=null,x=null,_=null,b=null,w=null,T=new zt(0,0,0),E=0,y=!1,S=null,A=null,P=null,z=null,O=null,gt.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:q,disable:$,bindFramebuffer:Q,drawBuffers:J,useProgram:at,setBlending:V,setMaterial:X,setFlipSided:W,setCullFace:et,setLineWidth:ft,setPolygonOffset:ct,setScissorTest:dt,activeTexture:Rt,bindTexture:Dt,unbindTexture:N,compressedTexImage2D:C,compressedTexImage3D:Z,texImage2D:Kt,texImage3D:vt,updateUBOMapping:Qt,uniformBlockBinding:kt,texStorage2D:Ct,texStorage3D:jt,texSubImage2D:st,texSubImage3D:mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Wt,scissor:Bt,viewport:ie,reset:ae}}function av(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tt,h=new WeakMap;let f;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,C){return u?new OffscreenCanvas(N,C):Oo("canvas")}function g(N,C,Z){let st=1;const mt=Dt(N);if((mt.width>Z||mt.height>Z)&&(st=Z/Math.max(mt.width,mt.height)),st<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pt=Math.floor(st*mt.width),Wt=Math.floor(st*mt.height);f===void 0&&(f=v(pt,Wt));const Ct=C?v(pt,Wt):f;return Ct.width=pt,Ct.height=Wt,Ct.getContext("2d").drawImage(N,0,0,pt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+pt+"x"+Wt+")."),Ct}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),N;return N}function d(N){return N.generateMipmaps}function m(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(N,C,Z,st,mt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pt=C;if(C===n.RED&&(Z===n.FLOAT&&(pt=n.R32F),Z===n.HALF_FLOAT&&(pt=n.R16F),Z===n.UNSIGNED_BYTE&&(pt=n.R8)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(pt=n.R8UI),Z===n.UNSIGNED_SHORT&&(pt=n.R16UI),Z===n.UNSIGNED_INT&&(pt=n.R32UI),Z===n.BYTE&&(pt=n.R8I),Z===n.SHORT&&(pt=n.R16I),Z===n.INT&&(pt=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(pt=n.RG32F),Z===n.HALF_FLOAT&&(pt=n.RG16F),Z===n.UNSIGNED_BYTE&&(pt=n.RG8)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(pt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(pt=n.RG16UI),Z===n.UNSIGNED_INT&&(pt=n.RG32UI),Z===n.BYTE&&(pt=n.RG8I),Z===n.SHORT&&(pt=n.RG16I),Z===n.INT&&(pt=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),Z===n.UNSIGNED_INT&&(pt=n.RGB32UI),Z===n.BYTE&&(pt=n.RGB8I),Z===n.SHORT&&(pt=n.RGB16I),Z===n.INT&&(pt=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(pt=n.RGBA32UI),Z===n.BYTE&&(pt=n.RGBA8I),Z===n.SHORT&&(pt=n.RGBA16I),Z===n.INT&&(pt=n.RGBA32I)),C===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),C===n.RGBA){const Wt=mt?Vr:Re.getTransfer(st);Z===n.FLOAT&&(pt=n.RGBA32F),Z===n.HALF_FLOAT&&(pt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(pt=Wt===Ie?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function _(N,C){let Z;return N?C===null||C===vs||C===Uo?Z=n.DEPTH24_STENCIL8:C===Fn?Z=n.DEPTH32F_STENCIL8:C===Io&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===vs||C===Uo?Z=n.DEPTH_COMPONENT24:C===Fn?Z=n.DEPTH_COMPONENT32F:C===Io&&(Z=n.DEPTH_COMPONENT16),Z}function b(N,C){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==En&&N.minFilter!==je?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function w(N){const C=N.target;C.removeEventListener("dispose",w),E(C),C.isVideoTexture&&h.delete(C)}function T(N){const C=N.target;C.removeEventListener("dispose",T),S(C)}function E(N){const C=i.get(N);if(C.__webglInit===void 0)return;const Z=N.source,st=p.get(Z);if(st){const mt=st[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&y(N),Object.keys(st).length===0&&p.delete(Z)}i.remove(N)}function y(N){const C=i.get(N);n.deleteTexture(C.__webglTexture);const Z=N.source,st=p.get(Z);delete st[C.__cacheKey],r.memory.textures--}function S(N){const C=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let mt=0;mt<C.__webglFramebuffer[st].length;mt++)n.deleteFramebuffer(C.__webglFramebuffer[st][mt]);else n.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)n.deleteFramebuffer(C.__webglFramebuffer[st]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Z=N.textures;for(let st=0,mt=Z.length;st<mt;st++){const pt=i.get(Z[st]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),r.memory.textures--),i.remove(Z[st])}i.remove(N)}let A=0;function P(){A=0}function z(){const N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function O(N){const C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function I(N,C){const Z=i.get(N);if(N.isVideoTexture&&dt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const st=N.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Z,N,C);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function U(N,C){const Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){k(Z,N,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function L(N,C){const Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){k(Z,N,C);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function F(N,C){const Z=i.get(N);if(N.version>0&&Z.__version!==N.version){q(Z,N,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}const H={[Gn]:n.REPEAT,[ds]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},Y={[En]:n.NEAREST,[zf]:n.NEAREST_MIPMAP_NEAREST,[Qo]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[aa]:n.LINEAR_MIPMAP_NEAREST,[Wn]:n.LINEAR_MIPMAP_LINEAR},K={[Hf]:n.NEVER,[Yf]:n.ALWAYS,[Vf]:n.LESS,[hh]:n.LEQUAL,[Gf]:n.EQUAL,[qf]:n.GEQUAL,[Wf]:n.GREATER,[Xf]:n.NOTEQUAL};function ot(N,C){if(C.type===Fn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===je||C.magFilter===aa||C.magFilter===Qo||C.magFilter===Wn||C.minFilter===je||C.minFilter===aa||C.minFilter===Qo||C.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,H[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,H[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,H[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Y[C.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Y[C.minFilter]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,K[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===En||C.minFilter!==Qo&&C.minFilter!==Wn||C.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function gt(N,C){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",w));const st=C.source;let mt=p.get(st);mt===void 0&&(mt={},p.set(st,mt));const pt=O(C);if(pt!==N.__cacheKey){mt[pt]===void 0&&(mt[pt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),mt[pt].usedTimes++;const Wt=mt[N.__cacheKey];Wt!==void 0&&(mt[N.__cacheKey].usedTimes--,Wt.usedTimes===0&&y(C)),N.__cacheKey=pt,N.__webglTexture=mt[pt].texture}return Z}function Mt(N,C,Z){return Math.floor(Math.floor(N/Z)/C)}function tt(N,C,Z,st){const pt=N.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Z,st,C.data);else{pt.sort((vt,Bt)=>vt.start-Bt.start);let Wt=0;for(let vt=1;vt<pt.length;vt++){const Bt=pt[Wt],ie=pt[vt],Qt=Bt.start+Bt.count,kt=Mt(ie.start,C.width,4),ae=Mt(Bt.start,C.width,4);ie.start<=Qt+1&&kt===ae&&Mt(ie.start+ie.count-1,C.width,4)===kt?Bt.count=Math.max(Bt.count,ie.start+ie.count-Bt.start):(++Wt,pt[Wt]=ie)}pt.length=Wt+1;const Ct=n.getParameter(n.UNPACK_ROW_LENGTH),jt=n.getParameter(n.UNPACK_SKIP_PIXELS),Kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let vt=0,Bt=pt.length;vt<Bt;vt++){const ie=pt[vt],Qt=Math.floor(ie.start/4),kt=Math.ceil(ie.count/4),ae=Qt%C.width,B=Math.floor(Qt/C.width),It=kt,Ht=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,ae,B,It,Ht,Z,st,C.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Kt)}}function k(N,C,Z){let st=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=n.TEXTURE_3D);const mt=gt(N,C),pt=C.source;e.bindTexture(st,N.__webglTexture,n.TEXTURE0+Z);const Wt=i.get(pt);if(pt.version!==Wt.__version||mt===!0){e.activeTexture(n.TEXTURE0+Z);const Ct=Re.getPrimaries(Re.workingColorSpace),jt=C.colorSpace===Oi?null:Re.getPrimaries(C.colorSpace),Kt=C.colorSpace===Oi||Ct===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let vt=g(C.image,!1,s.maxTextureSize);vt=Rt(C,vt);const Bt=o.convert(C.format,C.colorSpace),ie=o.convert(C.type);let Qt=x(C.internalFormat,Bt,ie,C.colorSpace,C.isVideoTexture);ot(st,C);let kt;const ae=C.mipmaps,B=C.isVideoTexture!==!0,It=Wt.__version===void 0||mt===!0,Ht=pt.dataReady,Xt=b(C,vt);if(C.isDepthTexture)Qt=_(C.format===No,C.type),It&&(B?e.texStorage2D(n.TEXTURE_2D,1,Qt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Qt,vt.width,vt.height,0,Bt,ie,null));else if(C.isDataTexture)if(ae.length>0){B&&It&&e.texStorage2D(n.TEXTURE_2D,Xt,Qt,ae[0].width,ae[0].height);for(let At=0,yt=ae.length;At<yt;At++)kt=ae[At],B?Ht&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,kt.width,kt.height,Bt,ie,kt.data):e.texImage2D(n.TEXTURE_2D,At,Qt,kt.width,kt.height,0,Bt,ie,kt.data);C.generateMipmaps=!1}else B?(It&&e.texStorage2D(n.TEXTURE_2D,Xt,Qt,vt.width,vt.height),Ht&&tt(C,vt,Bt,ie)):e.texImage2D(n.TEXTURE_2D,0,Qt,vt.width,vt.height,0,Bt,ie,vt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){B&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,Qt,ae[0].width,ae[0].height,vt.depth);for(let At=0,yt=ae.length;At<yt;At++)if(kt=ae[At],C.format!==fn)if(Bt!==null)if(B){if(Ht)if(C.layerUpdates.size>0){const te=eu(kt.width,kt.height,C.format,C.type);for(const fe of C.layerUpdates){const Ce=kt.data.subarray(fe*te/kt.data.BYTES_PER_ELEMENT,(fe+1)*te/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,fe,kt.width,kt.height,1,Bt,Ce)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,kt.width,kt.height,vt.depth,Bt,kt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,Qt,kt.width,kt.height,vt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,kt.width,kt.height,vt.depth,Bt,ie,kt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,Qt,kt.width,kt.height,vt.depth,0,Bt,ie,kt.data)}else{B&&It&&e.texStorage2D(n.TEXTURE_2D,Xt,Qt,ae[0].width,ae[0].height);for(let At=0,yt=ae.length;At<yt;At++)kt=ae[At],C.format!==fn?Bt!==null?B?Ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,kt.width,kt.height,Bt,kt.data):e.compressedTexImage2D(n.TEXTURE_2D,At,Qt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Ht&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,kt.width,kt.height,Bt,ie,kt.data):e.texImage2D(n.TEXTURE_2D,At,Qt,kt.width,kt.height,0,Bt,ie,kt.data)}else if(C.isDataArrayTexture)if(B){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,Qt,vt.width,vt.height,vt.depth),Ht)if(C.layerUpdates.size>0){const At=eu(vt.width,vt.height,C.format,C.type);for(const yt of C.layerUpdates){const te=vt.data.subarray(yt*At/vt.data.BYTES_PER_ELEMENT,(yt+1)*At/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,yt,vt.width,vt.height,1,Bt,ie,te)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Bt,ie,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Qt,vt.width,vt.height,vt.depth,0,Bt,ie,vt.data);else if(C.isData3DTexture)B?(It&&e.texStorage3D(n.TEXTURE_3D,Xt,Qt,vt.width,vt.height,vt.depth),Ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Bt,ie,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Qt,vt.width,vt.height,vt.depth,0,Bt,ie,vt.data);else if(C.isFramebufferTexture){if(It)if(B)e.texStorage2D(n.TEXTURE_2D,Xt,Qt,vt.width,vt.height);else{let At=vt.width,yt=vt.height;for(let te=0;te<Xt;te++)e.texImage2D(n.TEXTURE_2D,te,Qt,At,yt,0,Bt,ie,null),At>>=1,yt>>=1}}else if(ae.length>0){if(B&&It){const At=Dt(ae[0]);e.texStorage2D(n.TEXTURE_2D,Xt,Qt,At.width,At.height)}for(let At=0,yt=ae.length;At<yt;At++)kt=ae[At],B?Ht&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Bt,ie,kt):e.texImage2D(n.TEXTURE_2D,At,Qt,Bt,ie,kt);C.generateMipmaps=!1}else if(B){if(It){const At=Dt(vt);e.texStorage2D(n.TEXTURE_2D,Xt,Qt,At.width,At.height)}Ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Bt,ie,vt)}else e.texImage2D(n.TEXTURE_2D,0,Qt,Bt,ie,vt);d(C)&&m(st),Wt.__version=pt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function q(N,C,Z){if(C.image.length!==6)return;const st=gt(N,C),mt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Z);const pt=i.get(mt);if(mt.version!==pt.__version||st===!0){e.activeTexture(n.TEXTURE0+Z);const Wt=Re.getPrimaries(Re.workingColorSpace),Ct=C.colorSpace===Oi?null:Re.getPrimaries(C.colorSpace),jt=C.colorSpace===Oi||Wt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const Kt=C.isCompressedTexture||C.image[0].isCompressedTexture,vt=C.image[0]&&C.image[0].isDataTexture,Bt=[];for(let yt=0;yt<6;yt++)!Kt&&!vt?Bt[yt]=g(C.image[yt],!0,s.maxCubemapSize):Bt[yt]=vt?C.image[yt].image:C.image[yt],Bt[yt]=Rt(C,Bt[yt]);const ie=Bt[0],Qt=o.convert(C.format,C.colorSpace),kt=o.convert(C.type),ae=x(C.internalFormat,Qt,kt,C.colorSpace),B=C.isVideoTexture!==!0,It=pt.__version===void 0||st===!0,Ht=mt.dataReady;let Xt=b(C,ie);ot(n.TEXTURE_CUBE_MAP,C);let At;if(Kt){B&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,ae,ie.width,ie.height);for(let yt=0;yt<6;yt++){At=Bt[yt].mipmaps;for(let te=0;te<At.length;te++){const fe=At[te];C.format!==fn?Qt!==null?B?Ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,0,0,fe.width,fe.height,Qt,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,0,0,fe.width,fe.height,Qt,kt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te,ae,fe.width,fe.height,0,Qt,kt,fe.data)}}}else{if(At=C.mipmaps,B&&It){At.length>0&&Xt++;const yt=Dt(Bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,ae,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(vt){B?Ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Bt[yt].width,Bt[yt].height,Qt,kt,Bt[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ae,Bt[yt].width,Bt[yt].height,0,Qt,kt,Bt[yt].data);for(let te=0;te<At.length;te++){const Ce=At[te].image[yt].image;B?Ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,0,0,Ce.width,Ce.height,Qt,kt,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,ae,Ce.width,Ce.height,0,Qt,kt,Ce.data)}}else{B?Ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Qt,kt,Bt[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ae,Qt,kt,Bt[yt]);for(let te=0;te<At.length;te++){const fe=At[te];B?Ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,0,0,Qt,kt,fe.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,te+1,ae,Qt,kt,fe.image[yt])}}}d(C)&&m(n.TEXTURE_CUBE_MAP),pt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function $(N,C,Z,st,mt,pt){const Wt=o.convert(Z.format,Z.colorSpace),Ct=o.convert(Z.type),jt=x(Z.internalFormat,Wt,Ct,Z.colorSpace),Kt=i.get(C),vt=i.get(Z);if(vt.__renderTarget=C,!Kt.__hasExternalTextures){const Bt=Math.max(1,C.width>>pt),ie=Math.max(1,C.height>>pt);mt===n.TEXTURE_3D||mt===n.TEXTURE_2D_ARRAY?e.texImage3D(mt,pt,jt,Bt,ie,C.depth,0,Wt,Ct,null):e.texImage2D(mt,pt,jt,Bt,ie,0,Wt,Ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),ct(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,mt,vt.__webglTexture,0,ft(C)):(mt===n.TEXTURE_2D||mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,mt,vt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(N,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){const st=C.depthTexture,mt=st&&st.isDepthTexture?st.type:null,pt=_(C.stencilBuffer,mt),Wt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=ft(C);ct(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,pt,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,pt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,pt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,N)}else{const st=C.textures;for(let mt=0;mt<st.length;mt++){const pt=st[mt],Wt=o.convert(pt.format,pt.colorSpace),Ct=o.convert(pt.type),jt=x(pt.internalFormat,Wt,Ct,pt.colorSpace),Kt=ft(C);Z&&ct(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,jt,C.width,C.height):ct(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,jt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,jt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=i.get(C.depthTexture);st.__renderTarget=C,(!st.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),I(C.depthTexture,0);const mt=st.__webglTexture,pt=ft(C);if(C.depthTexture.format===Fo)ct(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,mt,0);else if(C.depthTexture.format===No)ct(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function at(N){const C=i.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){const st=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){const mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",mt)};st.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=st}if(N.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const st=N.texture.mipmaps;st&&st.length>0?J(C.__webglFramebuffer[0],N):J(C.__webglFramebuffer,N)}else if(Z){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=n.createRenderbuffer(),Q(C.__webglDepthbuffer[st],N,!1);else{const mt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=C.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,pt)}}else{const st=N.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Q(C.__webglDepthbuffer,N,!1);else{const mt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(N,C,Z){const st=i.get(N);C!==void 0&&$(st.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&at(N)}function R(N){const C=N.texture,Z=i.get(N),st=i.get(C);N.addEventListener("dispose",T);const mt=N.textures,pt=N.isWebGLCubeRenderTarget===!0,Wt=mt.length>1;if(Wt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=C.version,r.memory.textures++),pt){Z.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[Ct]=[];for(let jt=0;jt<C.mipmaps.length;jt++)Z.__webglFramebuffer[Ct][jt]=n.createFramebuffer()}else Z.__webglFramebuffer[Ct]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)Z.__webglFramebuffer[Ct]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let Ct=0,jt=mt.length;Ct<jt;Ct++){const Kt=i.get(mt[Ct]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),r.memory.textures++)}if(N.samples>0&&ct(N)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ct=0;Ct<mt.length;Ct++){const jt=mt[Ct];Z.__webglColorRenderbuffer[Ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Ct]);const Kt=o.convert(jt.format,jt.colorSpace),vt=o.convert(jt.type),Bt=x(jt.internalFormat,Kt,vt,jt.colorSpace,N.isXRRenderTarget===!0),ie=ft(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Bt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ot(n.TEXTURE_CUBE_MAP,C);for(let Ct=0;Ct<6;Ct++)if(C.mipmaps&&C.mipmaps.length>0)for(let jt=0;jt<C.mipmaps.length;jt++)$(Z.__webglFramebuffer[Ct][jt],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,jt);else $(Z.__webglFramebuffer[Ct],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);d(C)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let Ct=0,jt=mt.length;Ct<jt;Ct++){const Kt=mt[Ct],vt=i.get(Kt);let Bt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Bt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Bt,vt.__webglTexture),ot(Bt,Kt),$(Z.__webglFramebuffer,N,Kt,n.COLOR_ATTACHMENT0+Ct,Bt,0),d(Kt)&&m(Bt)}e.unbindTexture()}else{let Ct=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ct=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,st.__webglTexture),ot(Ct,C),C.mipmaps&&C.mipmaps.length>0)for(let jt=0;jt<C.mipmaps.length;jt++)$(Z.__webglFramebuffer[jt],N,C,n.COLOR_ATTACHMENT0,Ct,jt);else $(Z.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,Ct,0);d(C)&&m(Ct),e.unbindTexture()}N.depthBuffer&&at(N)}function V(N){const C=N.textures;for(let Z=0,st=C.length;Z<st;Z++){const mt=C[Z];if(d(mt)){const pt=M(N),Wt=i.get(mt).__webglTexture;e.bindTexture(pt,Wt),m(pt),e.unbindTexture()}}}const X=[],W=[];function et(N){if(N.samples>0){if(ct(N)===!1){const C=N.textures,Z=N.width,st=N.height;let mt=n.COLOR_BUFFER_BIT;const pt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(N),Ct=C.length>1;if(Ct)for(let Kt=0;Kt<C.length;Kt++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);const jt=N.texture.mipmaps;jt&&jt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Kt=0;Kt<C.length;Kt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(mt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(mt|=n.STENCIL_BUFFER_BIT)),Ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);const vt=i.get(C[Kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,Z,st,0,0,Z,st,mt,n.NEAREST),c===!0&&(X.length=0,W.length=0,X.push(n.COLOR_ATTACHMENT0+Kt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(X.push(pt),W.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct)for(let Kt=0;Kt<C.length;Kt++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);const vt=i.get(C[Kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ft(N){return Math.min(s.maxSamples,N.samples)}function ct(N){const C=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function dt(N){const C=r.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())}function Rt(N,C){const Z=N.colorSpace,st=N.format,mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==Zs&&Z!==Oi&&(Re.getTransfer(Z)===Ie?(st!==fn||mt!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function Dt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=P,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=L,this.setTextureCube=F,this.rebindTextures=_t,this.setupRenderTarget=R,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ct}function cv(n,t){function e(i,s=Oi){let o;const r=Re.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===oh)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===Wc)return n.INT;if(i===vs)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Yn)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===lh)return n.RGB;if(i===fn)return n.RGBA;if(i===Fo)return n.DEPTH_COMPONENT;if(i===No)return n.DEPTH_STENCIL;if(i===bs)return n.RED;if(i===Yc)return n.RED_INTEGER;if(i===jc)return n.RG;if(i===$c)return n.RG_INTEGER;if(i===Kc)return n.RGBA_INTEGER;if(i===Lr||i===Dr||i===Ir||i===Ur)if(r===Ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Lr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Lr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ur)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===rc||i===ac||i===cc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===oc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===uc||i===hc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===lc||i===uc)return r===Ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===hc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===dc||i===pc||i===mc||i===gc||i===vc||i===xc||i===_c||i===Mc||i===yc||i===bc||i===wc||i===Sc||i===Ec)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===fc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return r===Ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tc||i===Ac||i===Rc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Tc)return r===Ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cc||i===Pc||i===Lc||i===Dc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Cc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new bh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ge({vertexShader:lv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fv extends ro{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,v=null;const g=typeof XRWebGLBinding<"u",d=new hv,m={},M=e.getContextAttributes();let x=null,_=null;const b=[],w=[],T=new Tt;let E=null;const y=new In;y.viewport=new Ue;const S=new In;S.viewport=new Ue;const A=[y,S],P=new Ip;let z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let q=b[k];return q===void 0&&(q=new Ra,b[k]=q),q.getTargetRaySpace()},this.getControllerGrip=function(k){let q=b[k];return q===void 0&&(q=new Ra,b[k]=q),q.getGripSpace()},this.getHand=function(k){let q=b[k];return q===void 0&&(q=new Ra,b[k]=q),q.getHandSpace()};function I(k){const q=w.indexOf(k.inputSource);if(q===-1)return;const $=b[q];$!==void 0&&($.update(k.inputSource,k.frame,l||r),$.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",L);for(let k=0;k<b.length;k++){const q=w[k];q!==null&&(w[k]=null,b[k].disconnect(q))}z=null,O=null,d.reset();for(const k in m)delete m[k];t.setRenderTarget(x),u=null,p=null,f=null,s=null,_=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",U),s.addEventListener("inputsourceschange",L),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Q=null,J=null;M.depth&&(J=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=M.stencil?No:Fo,Q=M.stencil?Uo:vs);const at={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(at),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Ri(p.textureWidth,p.textureHeight,{format:fn,type:li,depthTexture:new yh(p.textureWidth,p.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Ri(u.framebufferWidth,u.framebufferHeight,{format:fn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function L(k){for(let q=0;q<k.removed.length;q++){const $=k.removed[q],Q=w.indexOf($);Q>=0&&(w[Q]=null,b[Q].disconnect($))}for(let q=0;q<k.added.length;q++){const $=k.added[q];let Q=w.indexOf($);if(Q===-1){for(let at=0;at<b.length;at++)if(at>=w.length){w.push($),Q=at;break}else if(w[at]===null){w[at]=$,Q=at;break}if(Q===-1)break}const J=b[Q];J&&J.connect($)}}const F=new G,H=new G;function Y(k,q,$){F.setFromMatrixPosition(q.matrixWorld),H.setFromMatrixPosition($.matrixWorld);const Q=F.distanceTo(H),J=q.projectionMatrix.elements,at=$.projectionMatrix.elements,_t=J[14]/(J[10]-1),R=J[14]/(J[10]+1),V=(J[9]+1)/J[5],X=(J[9]-1)/J[5],W=(J[8]-1)/J[0],et=(at[8]+1)/at[0],ft=_t*W,ct=_t*et,dt=Q/(-W+et),Rt=dt*-W;if(q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Rt),k.translateZ(dt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),J[10]===-1)k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Dt=_t+dt,N=R+dt,C=ft-Rt,Z=ct+(Q-Rt),st=V*R/N*Dt,mt=X*R/N*Dt;k.projectionMatrix.makePerspective(C,Z,st,mt,Dt,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function K(k,q){q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let q=k.near,$=k.far;d.texture!==null&&(d.depthNear>0&&(q=d.depthNear),d.depthFar>0&&($=d.depthFar)),P.near=S.near=y.near=q,P.far=S.far=y.far=$,(z!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,O=P.far),P.layers.mask=k.layers.mask|6,y.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;const Q=k.parent,J=P.cameras;K(P,Q);for(let at=0;at<J.length;at++)K(J[at],Q);J.length===2?Y(P,y,S):P.projectionMatrix.copy(y.projectionMatrix),ot(k,P,Q)};function ot(k,q,$){$===null?k.matrix.copy(q.matrixWorld):(k.matrix.copy($.matrixWorld),k.matrix.invert(),k.matrix.multiply(q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=zo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(k){c=k,p!==null&&(p.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(k){return m[k]};let gt=null;function Mt(k,q){if(h=q.getViewerPose(l||r),v=q,h!==null){const $=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Q=!1;$.length!==P.cameras.length&&(P.cameras.length=0,Q=!0);for(let R=0;R<$.length;R++){const V=$[R];let X=null;if(u!==null)X=u.getViewport(V);else{const et=f.getViewSubImage(p,V);X=et.viewport,R===0&&(t.setRenderTargetTextures(_,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(_))}let W=A[R];W===void 0&&(W=new In,W.layers.enable(R),W.viewport=new Ue,A[R]=W),W.matrix.fromArray(V.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(V.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(X.x,X.y,X.width,X.height),R===0&&(P.matrix.copy(W.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Q===!0&&P.cameras.push(W)}const J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();const R=f.getDepthInformation($[0]);R&&R.isValid&&R.texture&&d.init(R,s.renderState)}if(J&&J.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let R=0;R<$.length;R++){const V=$[R].camera;if(V){let X=m[V];X||(X=new bh,m[V]=X);const W=f.getCameraImage(V);X.sourceTexture=W}}}}for(let $=0;$<b.length;$++){const Q=w[$],J=b[$];Q!==null&&J!==void 0&&J.update(Q,q,l||r)}gt&&gt(k,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),v=null}const tt=new Uh;tt.setAnimationLoop(Mt),this.setAnimationLoop=function(k){gt=k},this.dispose=function(){}}}const os=new jn,dv=new Ee;function pv(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,_h(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,M,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(d,m):m.isMeshToonMaterial?(o(d,m),f(d,m)):m.isMeshPhongMaterial?(o(d,m),h(d,m)):m.isMeshStandardMaterial?(o(d,m),p(d,m),m.isMeshPhysicalMaterial&&u(d,m,_)):m.isMeshMatcapMaterial?(o(d,m),v(d,m)):m.isMeshDepthMaterial?o(d,m):m.isMeshDistanceMaterial?(o(d,m),g(d,m)):m.isMeshNormalMaterial?o(d,m):m.isLineBasicMaterial?(r(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,M,x):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===ln&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===ln&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const M=t.get(m),x=M.envMap,_=M.envMapRotation;x&&(d.envMap.value=x,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),d.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(os)),d.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function r(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,M,x){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*M,d.scale.value=x*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function u(d,m,M){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,m){m.matcap&&(d.matcap.value=m.matcap)}function g(d,m){const M=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mv(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;i.uniformBlockBinding(M,_)}function l(M,x){let _=s[M.id];_===void 0&&(v(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",d));const b=x.program;i.updateUBOMapping(M,b);const w=t.render.frame;o[M.id]!==w&&(p(M),o[M.id]=w)}function h(M){const x=f();M.__bindingPointIndex=x;const _=n.createBuffer(),b=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function f(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const x=s[M.id],_=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=_.length;w<T;w++){const E=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,S=E.length;y<S;y++){const A=E[y];if(u(A,w,y,b)===!0){const P=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let O=0;for(let I=0;I<z.length;I++){const U=z[I],L=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,P+O,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,O),O+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,x,_,b){const w=M.value,T=x+"_"+_;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{const E=b[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return b[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function v(M){const x=M.uniforms;let _=0;const b=16;for(let T=0,E=x.length;T<E;T++){const y=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,A=y.length;S<A;S++){const P=y[S],z=Array.isArray(P.value)?P.value:[P.value];for(let O=0,I=z.length;O<I;O++){const U=z[O],L=g(U),F=_%b,H=F%L.boundary,Y=F+H;_+=H,Y!==0&&b-Y<L.storage&&(_+=b-Y),P.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=L.storage}}}const w=_%b;return w>0&&(_+=b-w),M.__size=_,M.__cache={},this}function g(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function d(M){const x=M.target;x.removeEventListener("dispose",d);const _=r.indexOf(x.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class gv{constructor(t={}){const{canvas:e=ud(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const v=new Uint32Array(4),g=new Int32Array(4);let d=null,m=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let b=!1;this._outputColorSpace=Ze;let w=0,T=0,E=null,y=-1,S=null;const A=new Ue,P=new Ue;let z=null;const O=new zt(0);let I=0,U=e.width,L=e.height,F=1,H=null,Y=null;const K=new Ue(0,0,U,L),ot=new Ue(0,0,U,L);let gt=!1;const Mt=new el;let tt=!1,k=!1;const q=new Ee,$=new G,Q=new Ue,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function _t(){return E===null?F:1}let R=i;function V(D,j){return e.getContext(D,j)}try{const D={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",At,!1),R===null){const j="webgl2";if(R=V(j,D),R===null)throw V(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let X,W,et,ft,ct,dt,Rt,Dt,N,C,Z,st,mt,pt,Wt,Ct,jt,Kt,vt,Bt,ie,Qt,kt,ae;function B(){X=new Tg(R),X.init(),Qt=new cv(R,X),W=new _g(R,X,t,Qt),et=new rv(R,X),W.reversedDepthBuffer&&p&&et.buffers.depth.setReversed(!0),ft=new Cg(R),ct=new Y1,dt=new av(R,X,et,ct,W,Qt,ft),Rt=new yg(_),Dt=new Eg(_),N=new Fp(R),kt=new vg(R,N),C=new Ag(R,N,ft,kt),Z=new Lg(R,C,N,ft),vt=new Pg(R,W,dt),Ct=new Mg(ct),st=new q1(_,Rt,Dt,X,W,kt,Ct),mt=new pv(_,ct),pt=new $1,Wt=new ev(X),Kt=new gg(_,Rt,Dt,et,Z,u,c),jt=new sv(_,Z,W),ae=new mv(R,ft,W,et),Bt=new xg(R,X,ft),ie=new Rg(R,X,ft),ft.programs=st.programs,_.capabilities=W,_.extensions=X,_.properties=ct,_.renderLists=pt,_.shadowMap=jt,_.state=et,_.info=ft}B();const It=new fv(_,R);this.xr=It,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const D=X.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=X.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(U,L,!1))},this.getSize=function(D){return D.set(U,L)},this.setSize=function(D,j,rt=!0){if(It.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=D,L=j,e.width=Math.floor(D*F),e.height=Math.floor(j*F),rt===!0&&(e.style.width=D+"px",e.style.height=j+"px"),this.setViewport(0,0,D,j)},this.getDrawingBufferSize=function(D){return D.set(U*F,L*F).floor()},this.setDrawingBufferSize=function(D,j,rt){U=D,L=j,F=rt,e.width=Math.floor(D*rt),e.height=Math.floor(j*rt),this.setViewport(0,0,D,j)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(K)},this.setViewport=function(D,j,rt,lt){D.isVector4?K.set(D.x,D.y,D.z,D.w):K.set(D,j,rt,lt),et.viewport(A.copy(K).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(ot)},this.setScissor=function(D,j,rt,lt){D.isVector4?ot.set(D.x,D.y,D.z,D.w):ot.set(D,j,rt,lt),et.scissor(P.copy(ot).multiplyScalar(F).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(D){et.setScissorTest(gt=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){Y=D},this.getClearColor=function(D){return D.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(D=!0,j=!0,rt=!0){let lt=0;if(D){let nt=!1;if(E!==null){const St=E.texture.format;nt=St===Kc||St===$c||St===Yc}if(nt){const St=E.texture.type,wt=St===li||St===vs||St===Io||St===Uo||St===Xc||St===qc,qt=Kt.getClearColor(),it=Kt.getClearAlpha(),bt=qt.r,Lt=qt.g,Ot=qt.b;wt?(v[0]=bt,v[1]=Lt,v[2]=Ot,v[3]=it,R.clearBufferuiv(R.COLOR,0,v)):(g[0]=bt,g[1]=Lt,g[2]=Ot,g[3]=it,R.clearBufferiv(R.COLOR,0,g))}else lt|=R.COLOR_BUFFER_BIT}j&&(lt|=R.DEPTH_BUFFER_BIT),rt&&(lt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Kt.dispose(),pt.dispose(),Wt.dispose(),ct.dispose(),Rt.dispose(),Dt.dispose(),Z.dispose(),kt.dispose(),ae.dispose(),st.dispose(),It.dispose(),It.removeEventListener("sessionstart",Tn),It.removeEventListener("sessionend",Ci),Ae.stop()};function Ht(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const D=ft.autoReset,j=jt.enabled,rt=jt.autoUpdate,lt=jt.needsUpdate,nt=jt.type;B(),ft.autoReset=D,jt.enabled=j,jt.autoUpdate=rt,jt.needsUpdate=lt,jt.type=nt}function At(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function yt(D){const j=D.target;j.removeEventListener("dispose",yt),te(j)}function te(D){fe(D),ct.remove(D)}function fe(D){const j=ct.get(D).programs;j!==void 0&&(j.forEach(function(rt){st.releaseProgram(rt)}),D.isShaderMaterial&&st.releaseShaderCache(D))}this.renderBufferDirect=function(D,j,rt,lt,nt,St){j===null&&(j=J);const wt=nt.isMesh&&nt.matrixWorld.determinant()<0,qt=ht(D,j,rt,lt,nt);et.setMaterial(lt,wt);let it=rt.index,bt=1;if(lt.wireframe===!0){if(it=C.getWireframeAttribute(rt),it===void 0)return;bt=2}const Lt=rt.drawRange,Ot=rt.attributes.position;let ne=Lt.start*bt,le=(Lt.start+Lt.count)*bt;St!==null&&(ne=Math.max(ne,St.start*bt),le=Math.min(le,(St.start+St.count)*bt)),it!==null?(ne=Math.max(ne,0),le=Math.min(le,it.count)):Ot!=null&&(ne=Math.max(ne,0),le=Math.min(le,Ot.count));const we=le-ne;if(we<0||we===1/0)return;kt.setup(nt,lt,qt,rt,it);let pe,ce=Bt;if(it!==null&&(pe=N.get(it),ce=ie,ce.setIndex(pe)),nt.isMesh)lt.wireframe===!0?(et.setLineWidth(lt.wireframeLinewidth*_t()),ce.setMode(R.LINES)):ce.setMode(R.TRIANGLES);else if(nt.isLine){let se=lt.linewidth;se===void 0&&(se=1),et.setLineWidth(se*_t()),nt.isLineSegments?ce.setMode(R.LINES):nt.isLineLoop?ce.setMode(R.LINE_LOOP):ce.setMode(R.LINE_STRIP)}else nt.isPoints?ce.setMode(R.POINTS):nt.isSprite&&ce.setMode(R.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)Bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))ce.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const se=nt._multiDrawStarts,Fe=nt._multiDrawCounts,Te=nt._multiDrawCount,pn=it?N.get(it).bytesPerElement:1,fi=ct.get(lt).currentProgram.getUniforms();for(let _n=0;_n<Te;_n++)fi.setValue(R,"_gl_DrawID",_n),ce.render(se[_n]/pn,Fe[_n])}else if(nt.isInstancedMesh)ce.renderInstances(ne,we,nt.count);else if(rt.isInstancedBufferGeometry){const se=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Fe=Math.min(rt.instanceCount,se);ce.renderInstances(ne,we,Fe)}else ce.render(ne,we)};function Ce(D,j,rt){D.transparent===!0&&D.side===Ne&&D.forceSinglePass===!1?(D.side=ln,D.needsUpdate=!0,De(D,j,rt),D.side=ci,D.needsUpdate=!0,De(D,j,rt),D.side=Ne):De(D,j,rt)}this.compile=function(D,j,rt=null){rt===null&&(rt=D),m=Wt.get(rt),m.init(j),x.push(m),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),D!==rt&&D.traverseVisible(function(nt){nt.isLight&&nt.layers.test(j.layers)&&(m.pushLight(nt),nt.castShadow&&m.pushShadow(nt))}),m.setupLights();const lt=new Set;return D.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const St=nt.material;if(St)if(Array.isArray(St))for(let wt=0;wt<St.length;wt++){const qt=St[wt];Ce(qt,rt,nt),lt.add(qt)}else Ce(St,rt,nt),lt.add(St)}),m=x.pop(),lt},this.compileAsync=function(D,j,rt=null){const lt=this.compile(D,j,rt);return new Promise(nt=>{function St(){if(lt.forEach(function(wt){ct.get(wt).currentProgram.isReady()&&lt.delete(wt)}),lt.size===0){nt(D);return}setTimeout(St,10)}X.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Me=null;function Cn(D){Me&&Me(D)}function Tn(){Ae.stop()}function Ci(){Ae.start()}const Ae=new Uh;Ae.setAnimationLoop(Cn),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(D){Me=D,It.setAnimationLoop(D),D===null?Ae.stop():Ae.start()},It.addEventListener("sessionstart",Tn),It.addEventListener("sessionend",Ci),this.render=function(D,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera(j),j=It.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,j,E),m=Wt.get(D,x.length),m.init(j),x.push(m),q.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Mt.setFromProjectionMatrix(q,ai,j.reversedDepth),k=this.localClippingEnabled,tt=Ct.init(this.clippingPlanes,k),d=pt.get(D,M.length),d.init(),M.push(d),It.enabled===!0&&It.isPresenting===!0){const St=_.xr.getDepthSensingMesh();St!==null&&Pt(St,j,-1/0,_.sortObjects)}Pt(D,j,0,_.sortObjects),d.finish(),_.sortObjects===!0&&d.sort(H,Y),at=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,at&&Kt.addToRenderList(d,D),this.info.render.frame++,tt===!0&&Ct.beginShadows();const rt=m.state.shadowsArray;jt.render(rt,D,j),tt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=d.opaque,nt=d.transmissive;if(m.setupLights(),j.isArrayCamera){const St=j.cameras;if(nt.length>0)for(let wt=0,qt=St.length;wt<qt;wt++){const it=St[wt];ue(lt,nt,D,it)}at&&Kt.render(D);for(let wt=0,qt=St.length;wt<qt;wt++){const it=St[wt];oe(d,D,it,it.viewport)}}else nt.length>0&&ue(lt,nt,D,j),at&&Kt.render(D),oe(d,D,j);E!==null&&T===0&&(dt.updateMultisampleRenderTarget(E),dt.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(_,D,j),kt.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(m=x[x.length-1],tt===!0&&Ct.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?d=M[M.length-1]:d=null};function Pt(D,j,rt,lt){if(D.visible===!1)return;if(D.layers.test(j.layers)){if(D.isGroup)rt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(j);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Mt.intersectsSprite(D)){lt&&Q.setFromMatrixPosition(D.matrixWorld).applyMatrix4(q);const wt=Z.update(D),qt=D.material;qt.visible&&d.push(D,wt,qt,rt,Q.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Mt.intersectsObject(D))){const wt=Z.update(D),qt=D.material;if(lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Q.copy(D.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Q.copy(wt.boundingSphere.center)),Q.applyMatrix4(D.matrixWorld).applyMatrix4(q)),Array.isArray(qt)){const it=wt.groups;for(let bt=0,Lt=it.length;bt<Lt;bt++){const Ot=it[bt],ne=qt[Ot.materialIndex];ne&&ne.visible&&d.push(D,wt,ne,rt,Q.z,Ot)}}else qt.visible&&d.push(D,wt,qt,rt,Q.z,null)}}const St=D.children;for(let wt=0,qt=St.length;wt<qt;wt++)Pt(St[wt],j,rt,lt)}function oe(D,j,rt,lt){const nt=D.opaque,St=D.transmissive,wt=D.transparent;m.setupLightsView(rt),tt===!0&&Ct.setGlobalState(_.clippingPlanes,rt),lt&&et.viewport(A.copy(lt)),nt.length>0&&de(nt,j,rt),St.length>0&&de(St,j,rt),wt.length>0&&de(wt,j,rt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function ue(D,j,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[lt.id]===void 0&&(m.state.transmissionRenderTarget[lt.id]=new Ri(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Yn:li,minFilter:Wn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));const St=m.state.transmissionRenderTarget[lt.id],wt=lt.viewport||A;St.setSize(wt.z*_.transmissionResolutionScale,wt.w*_.transmissionResolutionScale);const qt=_.getRenderTarget(),it=_.getActiveCubeFace(),bt=_.getActiveMipmapLevel();_.setRenderTarget(St),_.getClearColor(O),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),at&&Kt.render(rt);const Lt=_.toneMapping;_.toneMapping=Wi;const Ot=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),m.setupLightsView(lt),tt===!0&&Ct.setGlobalState(_.clippingPlanes,lt),de(D,rt,lt),dt.updateMultisampleRenderTarget(St),dt.updateRenderTargetMipmap(St),X.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let le=0,we=j.length;le<we;le++){const pe=j[le],ce=pe.object,se=pe.geometry,Fe=pe.material,Te=pe.group;if(Fe.side===Ne&&ce.layers.test(lt.layers)){const pn=Fe.side;Fe.side=ln,Fe.needsUpdate=!0,ge(ce,rt,lt,se,Fe,Te),Fe.side=pn,Fe.needsUpdate=!0,ne=!0}}ne===!0&&(dt.updateMultisampleRenderTarget(St),dt.updateRenderTargetMipmap(St))}_.setRenderTarget(qt,it,bt),_.setClearColor(O,I),Ot!==void 0&&(lt.viewport=Ot),_.toneMapping=Lt}function de(D,j,rt){const lt=j.isScene===!0?j.overrideMaterial:null;for(let nt=0,St=D.length;nt<St;nt++){const wt=D[nt],qt=wt.object,it=wt.geometry,bt=wt.group;let Lt=wt.material;Lt.allowOverride===!0&&lt!==null&&(Lt=lt),qt.layers.test(rt.layers)&&ge(qt,j,rt,it,Lt,bt)}}function ge(D,j,rt,lt,nt,St){D.onBeforeRender(_,j,rt,lt,nt,St),D.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),nt.onBeforeRender(_,j,rt,lt,D,St),nt.transparent===!0&&nt.side===Ne&&nt.forceSinglePass===!1?(nt.side=ln,nt.needsUpdate=!0,_.renderBufferDirect(rt,j,lt,nt,D,St),nt.side=ci,nt.needsUpdate=!0,_.renderBufferDirect(rt,j,lt,nt,D,St),nt.side=Ne):_.renderBufferDirect(rt,j,lt,nt,D,St),D.onAfterRender(_,j,rt,lt,nt,St)}function De(D,j,rt){j.isScene!==!0&&(j=J);const lt=ct.get(D),nt=m.state.lights,St=m.state.shadowsArray,wt=nt.state.version,qt=st.getParameters(D,nt.state,St,j,rt),it=st.getProgramCacheKey(qt);let bt=lt.programs;lt.environment=D.isMeshStandardMaterial?j.environment:null,lt.fog=j.fog,lt.envMap=(D.isMeshStandardMaterial?Dt:Rt).get(D.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&D.envMap===null?j.environmentRotation:D.envMapRotation,bt===void 0&&(D.addEventListener("dispose",yt),bt=new Map,lt.programs=bt);let Lt=bt.get(it);if(Lt!==void 0){if(lt.currentProgram===Lt&&lt.lightsStateVersion===wt)return xt(D,qt),Lt}else qt.uniforms=st.getUniforms(D),D.onBeforeCompile(qt,_),Lt=st.acquireProgram(qt,it),bt.set(it,Lt),lt.uniforms=qt.uniforms;const Ot=lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ot.clippingPlanes=Ct.uniform),xt(D,qt),lt.needsLights=Nt(D),lt.lightsStateVersion=wt,lt.needsLights&&(Ot.ambientLightColor.value=nt.state.ambient,Ot.lightProbe.value=nt.state.probe,Ot.directionalLights.value=nt.state.directional,Ot.directionalLightShadows.value=nt.state.directionalShadow,Ot.spotLights.value=nt.state.spot,Ot.spotLightShadows.value=nt.state.spotShadow,Ot.rectAreaLights.value=nt.state.rectArea,Ot.ltc_1.value=nt.state.rectAreaLTC1,Ot.ltc_2.value=nt.state.rectAreaLTC2,Ot.pointLights.value=nt.state.point,Ot.pointLightShadows.value=nt.state.pointShadow,Ot.hemisphereLights.value=nt.state.hemi,Ot.directionalShadowMap.value=nt.state.directionalShadowMap,Ot.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ot.spotShadowMap.value=nt.state.spotShadowMap,Ot.spotLightMatrix.value=nt.state.spotLightMatrix,Ot.spotLightMap.value=nt.state.spotLightMap,Ot.pointShadowMap.value=nt.state.pointShadowMap,Ot.pointShadowMatrix.value=nt.state.pointShadowMatrix),lt.currentProgram=Lt,lt.uniformsList=null,Lt}function We(D){if(D.uniformsList===null){const j=D.currentProgram.getUniforms();D.uniformsList=Fr.seqWithValue(j.seq,D.uniforms)}return D.uniformsList}function xt(D,j){const rt=ct.get(D);rt.outputColorSpace=j.outputColorSpace,rt.batching=j.batching,rt.batchingColor=j.batchingColor,rt.instancing=j.instancing,rt.instancingColor=j.instancingColor,rt.instancingMorph=j.instancingMorph,rt.skinning=j.skinning,rt.morphTargets=j.morphTargets,rt.morphNormals=j.morphNormals,rt.morphColors=j.morphColors,rt.morphTargetsCount=j.morphTargetsCount,rt.numClippingPlanes=j.numClippingPlanes,rt.numIntersection=j.numClipIntersection,rt.vertexAlphas=j.vertexAlphas,rt.vertexTangents=j.vertexTangents,rt.toneMapping=j.toneMapping}function ht(D,j,rt,lt,nt){j.isScene!==!0&&(j=J),dt.resetTextureUnits();const St=j.fog,wt=lt.isMeshStandardMaterial?j.environment:null,qt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Zs,it=(lt.isMeshStandardMaterial?Dt:Rt).get(lt.envMap||wt),bt=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Lt=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Ot=!!rt.morphAttributes.position,ne=!!rt.morphAttributes.normal,le=!!rt.morphAttributes.color;let we=Wi;lt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(we=_.toneMapping);const pe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ce=pe!==void 0?pe.length:0,se=ct.get(lt),Fe=m.state.lights;if(tt===!0&&(k===!0||D!==S)){const Xe=D===S&&lt.id===y;Ct.setState(lt,D,Xe)}let Te=!1;lt.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Fe.state.version||se.outputColorSpace!==qt||nt.isBatchedMesh&&se.batching===!1||!nt.isBatchedMesh&&se.batching===!0||nt.isBatchedMesh&&se.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&se.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&se.instancing===!1||!nt.isInstancedMesh&&se.instancing===!0||nt.isSkinnedMesh&&se.skinning===!1||!nt.isSkinnedMesh&&se.skinning===!0||nt.isInstancedMesh&&se.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&se.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&se.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&se.instancingMorph===!1&&nt.morphTexture!==null||se.envMap!==it||lt.fog===!0&&se.fog!==St||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Ct.numPlanes||se.numIntersection!==Ct.numIntersection)||se.vertexAlphas!==bt||se.vertexTangents!==Lt||se.morphTargets!==Ot||se.morphNormals!==ne||se.morphColors!==le||se.toneMapping!==we||se.morphTargetsCount!==ce)&&(Te=!0):(Te=!0,se.__version=lt.version);let pn=se.currentProgram;Te===!0&&(pn=De(lt,j,nt));let fi=!1,_n=!1,Ji=!1;const ze=pn.getUniforms(),on=se.uniforms;if(et.useProgram(pn.program)&&(fi=!0,_n=!0,Ji=!0),lt.id!==y&&(y=lt.id,_n=!0),fi||S!==D){et.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),ze.setValue(R,"projectionMatrix",D.projectionMatrix),ze.setValue(R,"viewMatrix",D.matrixWorldInverse);const rn=ze.map.cameraPosition;rn!==void 0&&rn.setValue(R,$.setFromMatrixPosition(D.matrixWorld)),W.logarithmicDepthBuffer&&ze.setValue(R,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ze.setValue(R,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,_n=!0,Ji=!0)}if(nt.isSkinnedMesh){ze.setOptional(R,nt,"bindMatrix"),ze.setOptional(R,nt,"bindMatrixInverse");const Xe=nt.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ze.setValue(R,"boneTexture",Xe.boneTexture,dt))}nt.isBatchedMesh&&(ze.setOptional(R,nt,"batchingTexture"),ze.setValue(R,"batchingTexture",nt._matricesTexture,dt),ze.setOptional(R,nt,"batchingIdTexture"),ze.setValue(R,"batchingIdTexture",nt._indirectTexture,dt),ze.setOptional(R,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ze.setValue(R,"batchingColorTexture",nt._colorsTexture,dt));const hn=rt.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&vt.update(nt,rt,pn),(_n||se.receiveShadow!==nt.receiveShadow)&&(se.receiveShadow=nt.receiveShadow,ze.setValue(R,"receiveShadow",nt.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(on.envMap.value=it,on.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&j.environment!==null&&(on.envMapIntensity.value=j.environmentIntensity),_n&&(ze.setValue(R,"toneMappingExposure",_.toneMappingExposure),se.needsLights&&ut(on,Ji),St&&lt.fog===!0&&mt.refreshFogUniforms(on,St),mt.refreshMaterialUniforms(on,lt,F,L,m.state.transmissionRenderTarget[D.id]),Fr.upload(R,We(se),on,dt)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Fr.upload(R,We(se),on,dt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ze.setValue(R,"center",nt.center),ze.setValue(R,"modelViewMatrix",nt.modelViewMatrix),ze.setValue(R,"normalMatrix",nt.normalMatrix),ze.setValue(R,"modelMatrix",nt.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Xe=lt.uniformsGroups;for(let rn=0,Qi=Xe.length;rn<Qi;rn++){const di=Xe[rn];ae.update(di,pn),ae.bind(di,pn)}}return pn}function ut(D,j){D.ambientLightColor.needsUpdate=j,D.lightProbe.needsUpdate=j,D.directionalLights.needsUpdate=j,D.directionalLightShadows.needsUpdate=j,D.pointLights.needsUpdate=j,D.pointLightShadows.needsUpdate=j,D.spotLights.needsUpdate=j,D.spotLightShadows.needsUpdate=j,D.rectAreaLights.needsUpdate=j,D.hemisphereLights.needsUpdate=j}function Nt(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,j,rt){const lt=ct.get(D);lt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),ct.get(D.texture).__webglTexture=j,ct.get(D.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:rt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,j){const rt=ct.get(D);rt.__webglFramebuffer=j,rt.__useDefaultFramebuffer=j===void 0};const Ft=R.createFramebuffer();this.setRenderTarget=function(D,j=0,rt=0){E=D,w=j,T=rt;let lt=!0,nt=null,St=!1,wt=!1;if(D){const it=ct.get(D);if(it.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(R.FRAMEBUFFER,null),lt=!1;else if(it.__webglFramebuffer===void 0)dt.setupRenderTarget(D);else if(it.__hasExternalTextures)dt.rebindTextures(D,ct.get(D.texture).__webglTexture,ct.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ot=D.depthTexture;if(it.__boundDepthTexture!==Ot){if(Ot!==null&&ct.has(Ot)&&(D.width!==Ot.image.width||D.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(D)}}const bt=D.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(wt=!0);const Lt=ct.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Lt[j])?nt=Lt[j][rt]:nt=Lt[j],St=!0):D.samples>0&&dt.useMultisampledRTT(D)===!1?nt=ct.get(D).__webglMultisampledFramebuffer:Array.isArray(Lt)?nt=Lt[rt]:nt=Lt,A.copy(D.viewport),P.copy(D.scissor),z=D.scissorTest}else A.copy(K).multiplyScalar(F).floor(),P.copy(ot).multiplyScalar(F).floor(),z=gt;if(rt!==0&&(nt=Ft),et.bindFramebuffer(R.FRAMEBUFFER,nt)&&lt&&et.drawBuffers(D,nt),et.viewport(A),et.scissor(P),et.setScissorTest(z),St){const it=ct.get(D.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+j,it.__webglTexture,rt)}else if(wt){const it=j;for(let bt=0;bt<D.textures.length;bt++){const Lt=ct.get(D.textures[bt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+bt,Lt.__webglTexture,rt,it)}}else if(D!==null&&rt!==0){const it=ct.get(D.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,it.__webglTexture,rt)}y=-1},this.readRenderTargetPixels=function(D,j,rt,lt,nt,St,wt,qt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(it=it[wt]),it){et.bindFramebuffer(R.FRAMEBUFFER,it);try{const bt=D.textures[qt],Lt=bt.format,Ot=bt.type;if(!W.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=D.width-lt&&rt>=0&&rt<=D.height-nt&&(D.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+qt),R.readPixels(j,rt,lt,nt,Qt.convert(Lt),Qt.convert(Ot),St))}finally{const bt=E!==null?ct.get(E).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(D,j,rt,lt,nt,St,wt,qt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=ct.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(it=it[wt]),it)if(j>=0&&j<=D.width-lt&&rt>=0&&rt<=D.height-nt){et.bindFramebuffer(R.FRAMEBUFFER,it);const bt=D.textures[qt],Lt=bt.format,Ot=bt.type;if(!W.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.bufferData(R.PIXEL_PACK_BUFFER,St.byteLength,R.STREAM_READ),D.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+qt),R.readPixels(j,rt,lt,nt,Qt.convert(Lt),Qt.convert(Ot),0);const le=E!==null?ct.get(E).__webglFramebuffer:null;et.bindFramebuffer(R.FRAMEBUFFER,le);const we=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await hd(R,we,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,St),R.deleteBuffer(ne),R.deleteSync(we),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,j=null,rt=0){const lt=Math.pow(2,-rt),nt=Math.floor(D.image.width*lt),St=Math.floor(D.image.height*lt),wt=j!==null?j.x:0,qt=j!==null?j.y:0;dt.setTexture2D(D,0),R.copyTexSubImage2D(R.TEXTURE_2D,rt,0,0,wt,qt,nt,St),et.unbindTexture()};const Zt=R.createFramebuffer(),Et=R.createFramebuffer();this.copyTextureToTexture=function(D,j,rt=null,lt=null,nt=0,St=null){St===null&&(nt!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=nt,nt=0):St=0);let wt,qt,it,bt,Lt,Ot,ne,le,we;const pe=D.isCompressedTexture?D.mipmaps[St]:D.image;if(rt!==null)wt=rt.max.x-rt.min.x,qt=rt.max.y-rt.min.y,it=rt.isBox3?rt.max.z-rt.min.z:1,bt=rt.min.x,Lt=rt.min.y,Ot=rt.isBox3?rt.min.z:0;else{const hn=Math.pow(2,-nt);wt=Math.floor(pe.width*hn),qt=Math.floor(pe.height*hn),D.isDataArrayTexture?it=pe.depth:D.isData3DTexture?it=Math.floor(pe.depth*hn):it=1,bt=0,Lt=0,Ot=0}lt!==null?(ne=lt.x,le=lt.y,we=lt.z):(ne=0,le=0,we=0);const ce=Qt.convert(j.format),se=Qt.convert(j.type);let Fe;j.isData3DTexture?(dt.setTexture3D(j,0),Fe=R.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(dt.setTexture2DArray(j,0),Fe=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(j,0),Fe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,j.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,j.unpackAlignment);const Te=R.getParameter(R.UNPACK_ROW_LENGTH),pn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),fi=R.getParameter(R.UNPACK_SKIP_PIXELS),_n=R.getParameter(R.UNPACK_SKIP_ROWS),Ji=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,pe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,bt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Lt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ot);const ze=D.isDataArrayTexture||D.isData3DTexture,on=j.isDataArrayTexture||j.isData3DTexture;if(D.isDepthTexture){const hn=ct.get(D),Xe=ct.get(j),rn=ct.get(hn.__renderTarget),Qi=ct.get(Xe.__renderTarget);et.bindFramebuffer(R.READ_FRAMEBUFFER,rn.__webglFramebuffer),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let di=0;di<it;di++)ze&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(D).__webglTexture,nt,Ot+di),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(j).__webglTexture,St,we+di)),R.blitFramebuffer(bt,Lt,wt,qt,ne,le,wt,qt,R.DEPTH_BUFFER_BIT,R.NEAREST);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(nt!==0||D.isRenderTargetTexture||ct.has(D)){const hn=ct.get(D),Xe=ct.get(j);et.bindFramebuffer(R.READ_FRAMEBUFFER,Zt),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Et);for(let rn=0;rn<it;rn++)ze?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,hn.__webglTexture,nt,Ot+rn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,hn.__webglTexture,nt),on?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xe.__webglTexture,St,we+rn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xe.__webglTexture,St),nt!==0?R.blitFramebuffer(bt,Lt,wt,qt,ne,le,wt,qt,R.COLOR_BUFFER_BIT,R.NEAREST):on?R.copyTexSubImage3D(Fe,St,ne,le,we+rn,bt,Lt,wt,qt):R.copyTexSubImage2D(Fe,St,ne,le,bt,Lt,wt,qt);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?R.texSubImage3D(Fe,St,ne,le,we,wt,qt,it,ce,se,pe.data):j.isCompressedArrayTexture?R.compressedTexSubImage3D(Fe,St,ne,le,we,wt,qt,it,ce,pe.data):R.texSubImage3D(Fe,St,ne,le,we,wt,qt,it,ce,se,pe):D.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,St,ne,le,wt,qt,ce,se,pe.data):D.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,St,ne,le,pe.width,pe.height,ce,pe.data):R.texSubImage2D(R.TEXTURE_2D,St,ne,le,wt,qt,ce,se,pe);R.pixelStorei(R.UNPACK_ROW_LENGTH,Te),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,fi),R.pixelStorei(R.UNPACK_SKIP_ROWS,_n),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ji),St===0&&j.generateMipmaps&&R.generateMipmap(Fe),et.unbindTexture()},this.initRenderTarget=function(D){ct.get(D).__webglFramebuffer===void 0&&dt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?dt.setTextureCube(D,0):D.isData3DTexture?dt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?dt.setTexture2DArray(D,0):dt.setTexture2D(D,0),et.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,et.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}}const Nr=n=>new URL(`data/${n}`,document.baseURI).href;async function vv(n,t,e){const i=await fetch(Nr(n));if(!i.ok)throw Error(`Impossible de charger ${n}`);const s=new Uint16Array(await i.arrayBuffer()),o=new Float32Array(s.length),r=e.heightBase-e.waterLevel;for(let a=0;a<s.length;a++)o[a]=r+s[a]*e.heightScale;return{...t,y:o}}function Ha(n,t,e){const i=(t-n.x0)/n.cell-.5,s=(e-n.z0)/n.cell-.5;if(i<0||s<0||i>n.w-1||s>n.h-1)return null;const o=Math.min(n.w-2,Math.floor(i)),r=Math.min(n.h-2,Math.floor(s)),a=i-o,c=s-r,l=o+r*n.w,h=n.y[l],f=n.y[l+1],p=n.y[l+n.w],u=n.y[l+n.w+1];return(h*(1-a)+f*a)*(1-c)+(p*(1-a)+u*a)*c}async function xv(n){const t=await(await fetch(Nr("lake.json"))).json();n?.(.1,"Relief IGN du lac");const[e,i,s]=await Promise.all(["lake","near","far"].map(c=>vv(`${c}_dem.bin`,t.levels[c],t)));n?.(.2,"Bâtiments de la BD TOPO");const o=await(await fetch(Nr("buildings.json"))).json();return{meta:t,levels:{lake:e,near:i,far:s},buildings:o,heightAt:(c,l)=>Ha(e,c,l)??Ha(i,c,l)??Ha(s,c,l)??40,url:Nr}}const Tu=["lake","near","far"];function _v(n,t,e){const i=Math.floor((n.w-1)/t)+1,s=Math.floor((n.h-1)/t)+1,o=e?2*(i+s):0,r=new Float32Array((i*s+o)*3),a=new Float32Array((i*s+o)*2),c=n.x1-n.x0,l=n.z1-n.z0;let h=0;const f=(d,m,M)=>{const x=n.x0+(d+.5)*n.cell,_=n.z0+(m+.5)*n.cell;return r[h*3]=x,r[h*3+1]=n.y[d+m*n.w]-M,r[h*3+2]=_,a[h*2]=(x-n.x0)/c,a[h*2+1]=1-(_-n.z0)/l,h++};for(let d=0;d<s;d++)for(let m=0;m<i;m++)f(m*t,d*t,0);const p=new Uint32Array((i-1)*(s-1)*6+o*6);let u=0;const v=(...d)=>{for(const m of d)p[u++]=m};for(let d=0;d<s-1;d++)for(let m=0;m<i-1;m++){const M=m+d*i,x=M+1,_=M+i,b=_+1;v(M,_,x,x,_,b)}if(e){const d=M=>{const x=M.map(([b,w])=>b+w*i),_=M.map(([b,w])=>f(b*t,w*t,e));for(let b=0;b<M.length-1;b++)v(x[b],_[b],x[b+1],x[b+1],_[b],_[b+1])},m=M=>Array.from({length:M},(x,_)=>_);d(m(i).map(M=>[M,0])),d(m(i).map(M=>[i-1-M,s-1])),d(m(s).map(M=>[0,s-1-M])),d(m(s).map(M=>[i-1,M]))}const g=new Se;return g.setAttribute("position",new Ve(r.subarray(0,h*3),3)),g.setAttribute("uv",new Ve(a.subarray(0,h*2),2)),g.setIndex(new Ve(p.subarray(0,u),1)),g.computeVertexNormals(),g.computeBoundingSphere(),g}function Mv(n,t){const{w:e,h:i,cell:s}=n,o=new Float32Array(e*i),r=document.createElement("canvas");r.width=e,r.height=i;const a=r.getContext("2d",{willReadFrequently:!0}),c=d=>{a.beginPath(),d.forEach(([m,M],x)=>a[x?"lineTo":"moveTo"]((m-n.x0)/s,(M-n.z0)/s)),a.closePath()};a.fillStyle="#fff",c(t.outline),a.fill(),a.fillStyle="#000";for(const d of t.islands)c(d),a.fill();const l=a.getImageData(0,0,e,i).data;for(let d=0;d<o.length;d++)o[d]=l[d*4]>127?0:1e6;const h=s,f=s*Math.SQRT2;for(let d=0;d<i;d++)for(let m=0;m<e;m++){const M=m+d*e;m>0&&(o[M]=Math.min(o[M],o[M-1]+h)),d>0&&(o[M]=Math.min(o[M],o[M-e]+h),m>0&&(o[M]=Math.min(o[M],o[M-e-1]+f)),m<e-1&&(o[M]=Math.min(o[M],o[M-e+1]+f)))}for(let d=i-1;d>=0;d--)for(let m=e-1;m>=0;m--){const M=m+d*e;m<e-1&&(o[M]=Math.min(o[M],o[M+1]+h)),d<i-1&&(o[M]=Math.min(o[M],o[M+e]+h),m<e-1&&(o[M]=Math.min(o[M],o[M+e+1]+f)),m>0&&(o[M]=Math.min(o[M],o[M+e-1]+f)))}const p=new Float32Array(e*i),u=new Uint16Array(e*i);for(let d=0;d<o.length;d++)p[d]=Math.min(60,o[d]===0?-s/2:o[d]-s/2),u[d]=$o.toHalfFloat(p[d]);const v=new ti(u,e,i,bs,Yn);return v.minFilter=v.magFilter=je,v.needsUpdate=!0,{tex:v,at:(d,m)=>{const M=(d-n.x0)/s-.5,x=(m-n.z0)/s-.5;if(M<0||x<0||M>e-2||x>i-2)return 60;const _=Math.floor(M),b=Math.floor(x),w=M-_,T=x-b,E=_+b*e;return(p[E]*(1-w)+p[E+1]*w)*(1-T)+(p[E+e]*(1-w)+p[E+e+1]*w)*T}}}function yv(n,{low:t,loader:e,anisotropy:i}){const s=n.levels.lake,o=Mv(s,n.meta.lake),r=new Le;r.name="terrain";const a={lakeTint:{value:new zt(1843479)},shoreMap:{value:o.tex},shoreRect:{value:new Ue(s.x0,s.z0,s.x1-s.x0,s.z1-s.z0)}};return Tu.forEach((c,l)=>{const h=n.levels[c],f=l>0?n.levels[Tu[l-1]]:null,u=_v(h,t?2:1,c!=="far"?c==="lake"?4:12:0),v=e.load(n.url(`${c}_ortho${t?"_small":""}.jpg`));v.colorSpace=Ze,v.anisotropy=i;const g=new ye({map:v,roughness:.96,metalness:0,side:Ne}),d=f?new Ue(f.x0+f.cell,f.z0+f.cell,f.x1-f.cell,f.z1-f.cell):new Ue(1,1,-1,-1);g.onBeforeCompile=M=>{M.uniforms.hole={value:d},M.uniforms.gravelBand={value:c==="lake"?1:0},Object.assign(M.uniforms,a),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLand;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vLand=(modelMatrix*vec4(transformed,1.)).xyz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLand;
uniform vec4 hole;
uniform vec3 lakeTint;
uniform float gravelBand;
uniform sampler2D shoreMap;
uniform vec4 shoreRect;
float th(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(th(i),th(i+vec2(1.,0.)),f.x),mix(th(i+vec2(0.,1.)),th(i+vec2(1.,1.)),f.x),f.y);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          if(vLand.x>hole.x&&vLand.x<hole.z&&vLand.z>hole.y&&vLand.z<hole.w)discard;`).replace("#include <map_fragment>",`#include <map_fragment>
          // L'orthophoto est prise d'avion à travers la brume : couleurs ternes. On les ravive.
          float lum0=dot(diffuseColor.rgb,vec3(.3,.59,.11));
          diffuseColor.rgb=max(vec3(0.),mix(vec3(lum0),diffuseColor.rgb,1.45))*1.12;
          // Sous l'eau, l'orthophoto montre la surface du lac : on la remplace par
          // un fond de vase et de sable, plus clair près des rives.
          float under=smoothstep(.02,-.12,vLand.y);
          // Fond de vase sombre dès 15 cm d'eau (eau turbide : on ne voit plus le fond au-delà).
          vec3 bed=mix(diffuseColor.rgb*.75,lakeTint,smoothstep(.0,.3,-vLand.y));
          diffuseColor.rgb=mix(diffuseColor.rgb,bed,under);
          // Détail de près : grève de galets ronds au bord de l'eau, pelouse ailleurs.
          float near=smoothstep(120.,6.,distance(cameraPosition,vLand));
          if(near>0.){
            vec2 q=vLand.xz;
            // Galets : cellules de Voronoï (un galet par cellule de ~4 cm), bombés et ombrés sur les bords.
            vec2 c=q*24.;vec2 ci=floor(c);float d1=9.;float id=0.;
            for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
              vec2 o=vec2(float(a),float(b));vec2 r=ci+o;
              vec2 h=vec2(th(r),th(r+17.));
              float dd=length(o+h-fract(c));if(dd<d1){d1=dd;id=h.x;}
            }
            float stone=smoothstep(.7,.2,d1)*(.75+.5*th(ci*.37));
            // Galets calcaires jaunes (vérificateur : B-R -57, G-R -23), joints sombres, contraste marqué.
            vec3 pebble=mix(vec3(.74,.56,.27),vec3(1.,.86,.5),id)*(.42+.78*stone);
            pebble*=mix(1.,.4,smoothstep(.05,-.12,vLand.y));
            // Bruits lissés : plus de mosaïque de petits carrés sous les brins d'herbe.
            float n1=vn(q*2.3);
            float n2=vn(q*6.1+7.);
            float blot=.5+.5*sin(q.x*.21+sin(q.y*.17)*2.)*sin(q.y*.23);
            // Brins : cellules longues dans l'axe de la visée (x), fines en travers ; 20 % de brins secs.
            vec2 bq=q*vec2(26.,150.);
            float n3=th(floor(bq)+vec2(0.,floor(th(vec2(floor(bq.y),3.))*4.)));
            float dry=step(.8,th(floor(bq*vec2(1.,1.))+19.));
            vec3 lawn=mix(vec3(.07,.11,.022),vec3(.16,.2,.048),n1*.5+blot*.5)*mix(.45,1.5,n3)*mix(.8,1.15,n2);
            lawn=mix(lawn,vec3(.3,.28,.1)*mix(.6,1.3,n3),dry*.85);
            float grassy=smoothstep(.02,.12,diffuseColor.g-diffuseColor.b*.9)*(1.-under);
            vec3 grass=mix(diffuseColor.rgb,lawn,max(grassy,.93)*(1.-under));
            float sd=texture2D(shoreMap,(vLand.xz-shoreRect.xy)/shoreRect.zw).r+.25*(n1-.5);
            float shore=gravelBand*smoothstep(1.3,.95,sd)*smoothstep(-1.6,-1.2,sd);
            // Ligne mouillée au ras de l'eau : galets plus sombres et plus bruns.
            float wet=smoothstep(.45,.1,sd)*smoothstep(-.7,-.35,sd);
            pebble*=mix(vec3(1.),vec3(.55,.5,.45),wet);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,pebble,shore),near);
          }`)};const m=new Vt(u,g);m.name=`terrain-${c}`,m.receiveShadow=!1,r.add(m)}),{group:r,shared:a,shoreAt:o.at}}async function Au(n,t){const e=new Image;e.src=n,await e.decode();const i=document.createElement("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);const{data:o}=s.getImageData(0,0,i.width,i.height);return(r,a,c)=>{const l=(r-t.x0)/(t.x1-t.x0),h=(a-t.z0)/(t.z1-t.z0),f=Math.max(0,Math.min(i.width-1,Math.round(l*i.width))),p=Math.max(0,Math.min(i.height-1,Math.round(h*i.height))),u=4*(f+p*i.width);return c.setRGB(o[u]/255,o[u+1]/255,o[u+2]/255,Ze)}}async function bv(n,t,{skip:e}={}){const i=[],s=[],o=[],r=new zt,a=new zt,c=new zt,l=new zt;let h=7;const f=()=>(h=h*16807%2147483647)/2147483647;for(const g of n.buildings){if(e&&e(g))continue;let d=g.r;if(d.length>3&&d[0][0]===d.at(-1)[0]&&d[0][1]===d.at(-1)[1]&&(d=d.slice(0,-1)),d.length<3)continue;let m=1/0,M=0,x=0;for(const[A,P]of d)m=Math.min(m,n.heightAt(A,P)),M+=A,x+=P;M/=d.length,x/=d.length,m-=.6;const _=m+.6+Math.max(2.5,g.h),b=g.u==="Industriel"||g.u==="Commercial et services"||g.n==="Industriel, agricole ou commercial",w=g.u==="Religieux";w?r.setHSL(.1,.08,.98):b?r.setHSL(.08,.05,.62+.12*f()):r.setHSL(.09+.03*f(),.15+.15*f(),.62+.3*f()),r.convertSRGBToLinear(),w&&r.multiplyScalar(1.6),a.setRGB(0,0,0);const T=[[M,x],...d.slice(0,4).map(([A,P])=>[(A*2+M)/3,(P*2+x)/3])];for(const[A,P]of T)a.add(t(A,P,c));a.multiplyScalar(1/T.length),!b&&!w&&f()<.8&&a.lerp(l.setRGB(.45,.11,.05),.8);for(let A=0;A<d.length;A++){const[P,z]=d[A],[O,I]=d[(A+1)%d.length],U=[[P,m,z],[O,m,I],[O,_,I],[P,m,z],[O,_,I],[P,_,z]],L=Math.hypot(O-P,I-z),F=b||w?2:1,H=f(),Y=[[0,-.6],[L,-.6],[L,_-m-.6],[0,-.6],[L,_-m-.6],[0,_-m-.6]];for(let K=0;K<6;K++)i.push(...U[K]),s.push(r.r,r.g,r.b),o.push(Y[K][0],Y[K][1],F,H)}if(w&&g.h>8){const P=_+.35*g.h,z=[M,P+.5*g.h,x],O=[[M-2.2,x-2.2],[M+2.2,x-2.2],[M+2.2,x+2.2],[M-2.2,x+2.2]];for(let I=0;I<4;I++){const[U,L]=O[I],[F,H]=O[(I+1)%4];for(const Y of[[U,_,L],[F,_,H],[F,P,H],[U,_,L],[F,P,H],[U,P,L]])i.push(...Y),s.push(r.r,r.g,r.b),o.push(0,0,0,0);for(const Y of[[U,P,L],[F,P,H],z])i.push(...Y),s.push(.035,.035,.04),o.push(0,0,0,0)}}let E=0;for(let A=0;A<d.length;A++){const[P,z]=d[A],[O,I]=d[(A+1)%d.length];E+=P*I-O*z}if(E=Math.abs(E)/2,!b&&!w&&E<600&&d.length<=12){const A=Math.min(5,Math.max(1.5,.32*Math.sqrt(E)));for(let P=0;P<d.length;P++){const[z,O]=d[P],[I,U]=d[(P+1)%d.length];for(const L of[[z,_,O],[I,_,U],[M,_+A,x]])i.push(...L),s.push(a.r,a.g,a.b),o.push(0,0,-1,0)}continue}const y=d.map(([A,P])=>new Tt(A,P)),S=Xn.triangulateShape(y,[]);for(const A of S)for(const P of A)i.push(d[P][0],_,d[P][1]),s.push(a.r,a.g,a.b),o.push(0,0,-2,0)}const p=new Se;p.setAttribute("position",new Gt(i,3)),p.setAttribute("color",new Gt(s,3)),p.setAttribute("facade",new Gt(o,4)),p.computeVertexNormals();const u=new ye({vertexColors:!0,roughness:.9,side:Ne});u.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 facade;
varying vec4 vFacade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFacade = facade;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vFacade;
      float hb(float n) { return fract(sin(n * 91.7) * 43758.5); }`).replace("#include <color_fragment>",`#include <color_fragment>
      if (vFacade.z > .5) {
        float u = vFacade.x, v = vFacade.y, sd = vFacade.w;
        // soubassement gris
        diffuseColor.rgb *= mix(.55, 1., step(.45, v));
        bool house = vFacade.z < 1.5;
        float bay = house ? 3.4 : 4.2, fl = house ? 2.7 : 3.4;
        float cell = floor(u / bay), fu = fract(u / bay) * bay;
        float floorI = floor((v - .9) / fl), fv = (v - .9) - floorI * fl;
        float present = step(.25, hb(cell * 7.1 + floorI * 3.3 + sd * 50.));
        float ww = house ? 1.1 : 2.2, wh = house ? 1.35 : 1.6;
        float x0 = (bay - ww) * .5;
        float inW = step(x0, fu) * step(fu, x0 + ww) * step(0., fv) * step(fv, wh) * step(0., v - .9);
        float frame = inW * (1. - step(x0 + .08, fu) * step(fu, x0 + ww - .08) * step(.08, fv) * step(fv, wh - .08));
        float shutter = inW * step(wh * (.55 + .4 * hb(cell + sd * 13.)), fv);
        vec3 glass = vec3(.025, .03, .035) + .05 * vec3(.5, .6, .7) * step(.5, fract(fu * .9 + fv * .4));
        vec3 c = diffuseColor.rgb;
        c = mix(c, glass, inW * present);
        c = mix(c, vec3(.55, .55, .53), shutter * present);
        c = mix(c, vec3(.8), frame * present);
        // une porte pleine au rez-de-chaussée, au milieu d'une travée sur trois
        float door = house ? step(abs(fu - bay * .5), .5) * step(v, 2.1) * step(-.5, v) * step(.66, hb(cell * 2.3 + sd * 31.)) * step(floorI, 0.) : 0.;
        c = mix(c, vec3(.16, .11, .07), door);
        diffuseColor.rgb = c;
      }`)};const v=new Vt(p,u);return v.name="batiments",v}function Xo(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const vn=(n=0,t=0,e=0)=>new G(n,t,e),hl=Math.PI*2,Ru=2.399963;function wv(n){const t=n/2,e=()=>{const y=document.createElement("canvas");return y.width=y.height=n,[y,y.getContext("2d")]},[i,s]=e(),[o,r]=e(),[a,c]=e();s.fillStyle="rgb(115,128,0)",s.fillRect(0,0,n,n),r.fillStyle="#000",r.fillRect(0,0,n,n),c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,n,n);const l=[s,r,c],h=(y,S,A)=>`rgb(${y|0},${S|0},${A|0})`,f=(y,S)=>{const A=Math.sqrt(Math.max(0,1-y*y-S*S));return[128+127*y,128+127*S,128+127*A]},p=[y=>Math.pow(Math.sin(Math.PI*Math.pow(y,.75)),.85)*.55,y=>Math.pow(Math.sin(Math.PI*Math.pow(y,.9)),1.1)*.24,y=>Math.min(1,y*5)*Math.pow(1-y,.85)*.62],u=[26,34,22],v=[.09,.04,.06];function g(y,S,A,P,z,O){const I=z,U=p[y],L=.42+.38*O(),F=O(),H=(O()-.5)*.9,Y=(O()-.5)*.6,K=.25+.3*O(),ot=[],gt=40;for(let Q=0;Q<=gt;Q++){const J=Q/gt,at=1-v[y]*Math.abs(Math.sin(J*u[y]*Math.PI));ot.push([J*z,-U(J)*I*at])}for(let Q=gt;Q>=0;Q--){const J=Q/gt,at=1-v[y]*Math.abs(Math.sin(J*u[y]*Math.PI+.7));ot.push([J*z,U(J)*I*at])}const Mt=Q=>{Q.beginPath(),ot.forEach(([J,at],_t)=>_t?Q.lineTo(J,at):Q.moveTo(J,at)),Q.closePath()},tt=Math.cos(P),k=Math.sin(P);for(const Q of l)Q.setTransform(tt,k,-k,tt,S,A);Mt(r),r.fillStyle="#fff",r.fill();const q=s.createLinearGradient(0,0,z,0);q.addColorStop(0,h(255*(L-.06),255*F,0)),q.addColorStop(1,h(255*(L+.06),255*F,0)),Mt(s),s.fillStyle=q,s.fill(),s.lineWidth=Math.max(1,z*.025),s.strokeStyle=h(255*(L-.14),255*F,0),s.stroke(),s.strokeStyle=h(255*Math.min(1,L+.2),255*F,0),s.lineWidth=Math.max(1,z*.03),s.beginPath(),s.moveTo(0,0),s.lineTo(z*.95,0),s.stroke(),s.lineWidth=Math.max(.6,z*.012),s.strokeStyle=h(255*(L-.07),255*F,0);const $=y===1?9:6;for(let Q=1;Q<$;Q++){const J=Q/$*.9,at=U(Math.min(1,J+.12))*I*.85;for(const _t of[-1,1])s.beginPath(),s.moveTo(J*z,0),s.quadraticCurveTo((J+.06)*z,_t*at*.5,(J+.14)*z,_t*at),s.stroke()}for(const Q of[-1,1]){c.save(),Mt(c),c.clip();const J=H,at=Y+Q*K,_t=J*tt-at*k,R=-(J*k+at*tt);c.fillStyle=h(...f(Math.max(-.9,Math.min(.9,_t)),Math.max(-.9,Math.min(.9,R)))),c.fillRect(0,Q<0?-I:0,z*1.1,I),c.restore()}for(const Q of l)Q.setTransform(1,0,0,1,0,0)}function d(y,S,A,P,z,O,I,U){const L=y,F=6;for(let H=0;H<F;H++){const Y=H/F,K=(H+1)/F;L.lineWidth=O+(I-O)*Y,L.lineCap="round",L.beginPath(),L.moveTo(S+(P-S)*Y,A+(z-A)*Y),L.lineTo(S+(P-S)*K,A+(z-A)*K),L.stroke()}}function m(y,S,A,P,z,O,I){const U=.25+.12*I();r.strokeStyle="#fff",d(r,y,S,A,P,z,O),s.strokeStyle=h(255*U,0,255),d(s,y,S,A,P,z,O),c.strokeStyle="rgb(128,128,255)",d(c,y,S,A,P,z*.6,O*.6)}function M(y,S,A,P){const z=Xo(P),O=[y+t/2,S+t-2],I=[y+t/2+(z()-.5)*t*.12,S+t*.07],U=[],L=t*(A===1?.2:A===2?.17:.16),F=[[O,I,3.2,1.2]],H=A===1?4:5;for(let Y=0;Y<H;Y++){const K=.2+.62*(Y+z()*.5)/H,ot=Y%2?1:-1,gt=[O[0]+(I[0]-O[0])*K,O[1]+(I[1]-O[1])*K],Mt=-Math.PI/2+ot*(.55+.4*z()),tt=t*(.2+.2*(1-K)+.08*z());F.push([gt,[gt[0]+Math.cos(Mt)*tt,gt[1]+Math.sin(Mt)*tt],2,.8])}for(const[Y,K,ot,gt]of F){m(Y[0],Y[1],K[0],K[1],ot,gt,z);const Mt=K[0]-Y[0],tt=K[1]-Y[1],k=Math.hypot(Mt,tt),q=Math.atan2(tt,Mt),$=L*(A===1?.26:.5);let Q=z()<.5?1:-1;for(let J=$*.6;J<k;J+=$*(.8+.4*z())){Q=-Q;const at=J/k,_t=Y[0]+Mt*at,R=Y[1]+tt*at,V=q+Q*(.7+.5*z()),X=L*(A===2?.35:.12),W=_t+Math.cos(V)*X,et=R+Math.sin(V)*X;m(_t,R,W,et,1,.7,z),U.push([W,et,V+Q*(A===1?-.35:-.1)+(z()-.5)*.3,L*(.75+.45*z()*(1-.4*at))])}U.push([K[0],K[1],q+(z()-.5)*.3,L*(.9+.3*z())])}for(let Y=U.length-1;Y>0;Y--){const K=z()*(Y+1)|0;[U[Y],U[K]]=[U[K],U[Y]]}for(const[Y,K,ot,gt]of U)g(A,Y,K,ot,gt,z)}function x(y,S,A){const P=Xo(A),z=(O,I,U,L,F,H)=>{const Y=O+Math.cos(U)*L,K=I+Math.sin(U)*L;if(m(O,I,Y,K,F,F*.6,P),H>=3||F<.7){r.fillStyle="#fff",r.fillRect(Y-1,K-1,2.4,2.4);return}const ot=3+(P()*2|0);for(let gt=0;gt<ot;gt++){const Mt=.3+.6*(gt+P()*.6)/ot,tt=gt%2?1:-1;z(O+(Y-O)*Mt,I+(K-I)*Mt,U+tt*(.45+.35*P()),L*(.45+.2*P())*(1.1-.5*Mt),F*.62,H+1)}z(Y,K,U+(P()-.5)*.4,L*.45,F*.7,H+1)};z(y+t/2,S+t-2,-Math.PI/2+(P()-.5)*.2,t*.5,3.4,0)}M(0,0,0,11),M(t,0,1,23),M(0,t,2,37),x(t,t,51);const _=i.getContext("2d").getImageData(0,0,n,n).data,b=o.getContext("2d").getImageData(0,0,n,n).data,w=new Uint8Array(n*n*4);for(let y=0;y<w.length;y+=4)w[y]=_[y],w[y+1]=_[y+1],w[y+2]=_[y+2],w[y+3]=b[y];const T=new Uint8Array(a.getContext("2d").getImageData(0,0,n,n).data),E=y=>{const S=new ti(y,n,n,fn);return S.flipY=!1,S.generateMipmaps=!0,S.minFilter=Wn,S.magFilter=je,S.anisotropy=4,S.needsUpdate=!0,S};return{albedo:E(w),normal:E(T)}}const Sv=[{name:"rond",fill:.75,H:8,R:3.8,cell:0,crown:.3,nl:[8,6,4],LR:[.62,.55,.5],ANG:[.85,.85,.8],Q:[.5,.5,.55],up:.05,droop:.03,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.05)),.7),sprayL:.8,spacing:.24,bark:[.33,.31,.28],fissure:.55,tint:[1,1,1]},{name:"grand",fill:.6,H:16,R:5.6,cell:0,crown:.32,nl:[9,6,4],LR:[.66,.55,.5],ANG:[.8,.85,.8],Q:[.52,.5,.55],up:.05,droop:.025,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.02)),.6),sprayL:.95,spacing:.24,bark:[.3,.28,.25],fissure:.9,tint:[.95,1,.95]},{name:"aulne",fill:.7,H:12,R:3.6,cell:0,crown:.22,nl:[11,5,4],LR:[.5,.55,.5],ANG:[1.15,.9,.8],Q:[.45,.5,.55],up:.03,droop:.04,shape:n=>.35+1.1*Math.pow(1-n,.7)*Math.min(1,n*4),sprayL:.85,spacing:.24,bark:[.22,.2,.19],fissure:.45,tint:[.82,.9,.8]},{name:"saule",silver:.55,fill:.6,H:12,R:5.2,cell:1,crown:.28,nl:[7,6,5],LR:[.7,.6,.55],ANG:[.75,.7,.75],Q:[.55,.5,.55],up:.08,droop:.07,lean:.25,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.5),sprayL:.95,spacing:.24,bark:[.34,.32,.28],fissure:1,tint:[1.1,1.05,1.1]},{name:"peuplier",fill:.5,H:25,R:3.4,cell:2,crown:.12,nl:[22,4,3],LR:[.32,.55,.5],ANG:[.42,.6,.7],Q:[.4,.5,.55],up:.1,droop:.015,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*.95)),.6),sprayL:.9,spacing:.24,bark:[.4,.39,.35],fissure:.8,tint:[.95,1.02,.9]},{name:"peuplier2",fill:.55,H:25,R:4.2,cell:2,crown:.25,nl:[14,5,3],LR:[.42,.55,.5],ANG:[.6,.7,.75],Q:[.45,.5,.55],up:.08,droop:.02,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.7),sprayL:.95,spacing:.24,bark:[.36,.34,.3],fissure:.9,tint:[.92,.98,.88]},{name:"frene",fill:.55,H:18,R:5,cell:1,crown:.35,nl:[8,5,4],LR:[.6,.55,.5],ANG:[.7,.8,.8],Q:[.5,.5,.55],up:.07,droop:.03,shape:n=>.45+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.8),sprayL:1,spacing:.24,bark:[.36,.36,.33],fissure:.7,tint:[.85,.95,.8]},{name:"negundo",fill:.42,H:10,R:4.6,cell:0,crown:.2,stems:3,nl:[5,6,4],LR:[.7,.55,.5],ANG:[.9,.85,.8],Q:[.5,.5,.55],up:.03,droop:.05,lean:.35,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.6),sprayL:.85,spacing:.24,bark:[.38,.35,.3],fissure:.35,tint:[1.2,1.22,.85]}];function Ev(n,t){const e=Xo(t),i=2.3,s=n.H,o=[],r=[],a=vn(0,1,0),c=vn(),l=vn(),h=[.7,.5,.4,.35],f=.1+s*.016;function p(b,w,T){const E=w.clone();E.y=E.y*.6+(e()-.3)*.5,E.normalize();const y=vn().crossVectors(E,a);y.lengthSq()<1e-4&&y.set(1,0,0),y.normalize().applyAxisAngle(E,(e()-.5)*2.2);const S=vn().crossVectors(y,E).normalize();S.y<0&&(S.negate(),y.negate()),r.push({b:b.clone(),ax:E,n:S,side:y,L:n.sprayL*(.8+.4*e()),ord:T})}function u(b,w,T,E,y,S){const A=Math.max(2,Math.round(T/h[y])),P=T/A,z=[b.clone()],O=[E],I=w.clone(),U=b.clone(),L=y<3?n.nl[y]:0,F=y===0?n.crown:y===1?.25:.3,H=[];for(let Mt=0;Mt<L;Mt++)H.push(F+(.94-F)*(Mt+.25+.5*e())/L);let Y=0,K=E,ot=e()*hl,gt=e()<.5?1:-1;for(let Mt=1;Mt<=A;Mt++){const tt=Mt/A;for(y===0?(I.x+=(e()-.5)*.08+(n.lean||0)*.06*(1-tt),I.z+=(e()-.5)*.08,I.y+=n.up):(I.x+=(e()-.5)*.18,I.z+=(e()-.5)*.18,I.y+=y===1?n.up*(1-tt)-n.droop*tt*1.5:-n.droop*(.5+tt)),I.normalize(),U.addScaledVector(I,P);Y<L&&H[Y]<=tt;){const k=H[Y++],q=Math.max(K*(n.Q[y]+.1*(e()-.5)),.006);if(q>=K*.95)break;K=Math.pow(Math.pow(K,i)-Math.pow(q,i),1/i);let $,Q;const J=n.ANG[y]*(.85+.3*e());if(y===0){ot+=Ru,c.set(Math.cos(ot),0,Math.sin(ot));const R=(k-n.crown)/(1-n.crown),V=J*(1.15-.35*R);$=I.clone().multiplyScalar(Math.cos(V)).addScaledVector(c,Math.sin(V)).normalize(),Q=s*n.LR[0]*n.shape(R)*(.85+.3*e())}else gt=-gt,c.crossVectors(I,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(gt),l.crossVectors(c,I).normalize(),c.addScaledVector(l,(e()-.35)*.7).normalize(),$=I.clone().multiplyScalar(Math.cos(J)).addScaledVector(c,Math.sin(J)).normalize(),Q=T*n.LR[y]*(1.1-.5*k)*(.85+.3*e());const at=(tt-k)*A*P,_t=U.clone().addScaledVector(I,-at);y<3&&u(_t,$,Math.max(Q,.4),q,y+1)}if(z.push(U.clone()),O.push(Math.max(K*(1-.2*tt),.005)),y===3||y===2&&tt>.3||y===1&&tt>.7){const k=z[Mt-1],q=Math.max(1,Math.round(P/n.spacing));for(let $=0;$<q;$++){if(e()>n.fill)continue;const Q=($+.2+.6*e())/q;l.copy(k).lerp(U,Q),c.crossVectors(I,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar($%2?1:-1),p(l,I.clone().multiplyScalar(.6).addScaledVector(c,.8).normalize(),y)}}}y>=2&&p(U,I,y),o.push({pts:z,radii:O,ord:y})}const v=n.stems||1;for(let b=0;b<v;b++){const w=b*Ru+e(),T=v>1?(n.lean||0)*(b?1:.4):n.lean||0,E=vn(Math.cos(w)*T+(e()-.5)*.1,1,Math.sin(w)*T+(e()-.5)*.1).normalize();u(vn(Math.cos(w)*.15*(v>1),-.3,Math.sin(w)*.15*(v>1)),E,s*(n.name.startsWith("peuplier")?.97:.82)*(b?.8:1),f*(v>1?.7:1),0)}const g=r.map(b=>Math.hypot(b.b.x,b.b.z)).sort((b,w)=>b-w),d=Math.max(...r.map(b=>b.b.y))+.4,m=n.R/(g[Math.floor(g.length*.9)]+.3),M=n.H/d,x=Math.sqrt(m*M),_=b=>{b.x*=m,b.z*=m,b.y=(b.y+.3)*M-.3};for(const b of o)b.pts.forEach(_),b.radii=b.radii.map(w=>w*x);for(const b of r)_(b.b);return{axes:o,sprays:r}}function Tv(n,t){const e=[],i=[],s=[],o=[],r=[],a=[9,6,4,3],c=n.slice().sort((g,d)=>g.ord-d.ord),l=[0,0,0,0],h=vn(),f=vn(),p=vn(),u=vn();for(const g of c){const d=a[g.ord],m=g.pts,M=g.radii,x=e.length/3;let _=0;h.subVectors(m[1],m[0]).normalize(),f.set(0,1,0).cross(h),f.lengthSq()<1e-4&&f.set(1,0,0).cross(h),f.normalize();for(let b=0;b<m.length;b++){b>0&&(_+=m[b].distanceTo(m[b-1])),u.subVectors(m[Math.min(b+1,m.length-1)],m[Math.max(b-1,0)]).normalize(),f.addScaledVector(u,-f.dot(u)).normalize(),p.crossVectors(u,f);const w=g.ord===0?1+.6*Math.exp(-(m[b].y+.3)*2.2):1;for(let T=0;T<=d;T++){const E=T/d*hl,y=Math.cos(E),S=Math.sin(E),A=f.x*y+p.x*S,P=f.y*y+p.y*S,z=f.z*y+p.z*S,O=M[b]*w;e.push(m[b].x+A*O,m[b].y+P*O,m[b].z+z*O),i.push(A,P,z),s.push(T/d*Math.max(1,Math.round(M[0]*12)),_),o.push(g.ord,M[b])}}for(let b=0;b<m.length-1;b++)for(let w=0;w<d;w++){const T=x+b*(d+1)+w,E=T+d+1;r.push(T,E,T+1,T+1,E,E+1)}l[g.ord]=r.length}for(let g=1;g<4;g++)l[g]=Math.max(l[g],l[g-1]);const v=new _s;return v.setAttribute("position",new Gt(e,3)),v.setAttribute("normal",new Gt(i,3)),v.setAttribute("uv",new Gt(s,2)),v.setAttribute("wdata",new Gt(o,2)),v.setIndex(r),{geometry:v,counts:l}}function Av(n,t,e){const i=Xo(e*7+1);for(let x=n.length-1;x>0;x--){const _=i()*(x+1)|0;[n[x],n[_]]=[n[_],n[x]]}const s=vn();for(const x of n)s.add(x.b);s.multiplyScalar(1/n.length);let o=0,r=0;for(const x of n)o=Math.max(o,Math.hypot(x.b.x-s.x,x.b.z-s.z)),r=Math.max(r,Math.abs(x.b.y-s.y));const a=[],c=[],l=[],h=[],f=[],p=[],u=[],v=[],g=vn(),d=vn(),m=vn(0,-1,0);n.forEach((x,_)=>{const b=x.L,w=x.L,T=.12+.1*i(),E=.1+.15*i(),y=x.b.clone().addScaledVector(x.ax,w*.5);g.subVectors(y,s),g.x/=o+.5,g.z/=o+.5,g.y/=r+.5;const S=Math.min(1.2,g.length()),A=g.clone().normalize().multiplyScalar(.8).add(vn(0,.35,0)).normalize(),P=(.25+.75*Cu(.2,1,S))*(.75+.25*Cu(-1,1,g.y)),z=i(),O=.85+.3*i(),I=_/n.length,U=a.length/3;for(let L=0;L<=1;L++)for(let F=0;F<=2;F++){const H=F/2,Y=L,K=H-.5;d.copy(x.b).addScaledVector(x.ax,Y*w).addScaledVector(x.side,K*b).addScaledVector(x.n,-Math.abs(K)*b*T).addScaledVector(m,Y*w*E),a.push(d.x,d.y,d.z),c.push(y.x,y.y,y.z),l.push(x.n.x,x.n.y,x.n.z),h.push(x.ax.x,x.ax.y,x.ax.z,Y),f.push(H,Y),p.push(P,z,O,I),u.push(A.x,A.y,A.z)}for(let L=0;L<2;L++){const F=U+L,H=F+1,Y=F+3,K=F+4;v.push(F,H,Y,H,K,Y)}});const M=new _s;return M.setAttribute("position",new Gt(a,3)),M.setAttribute("center",new Gt(c,3)),M.setAttribute("normal",new Gt(l,3)),M.setAttribute("axis",new Gt(h,4)),M.setAttribute("uv",new Gt(f,2)),M.setAttribute("sdata",new Gt(p,4)),M.setAttribute("crown",new Gt(u,3)),M.setIndex(v),{geometry:M,count:n.length,perSpray:12,top:Math.max(...n.map(x=>x.b.y))+.5}}function Cu(n,t,e){const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const Bh=`
  attribute vec4 iPos;     // x, y (pied), z, rotation
  attribute vec4 iSize;    // échelle horizontale, échelle verticale, graine, 0
  attribute vec3 iTint;
  uniform float time, wind, lodScale;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  vec3 place(vec3 p) {
    float c = cos(iPos.w), s = sin(iPos.w);
    p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
    return vec3(p.x * iSize.x, p.y * iSize.y, p.z * iSize.x) + iPos.xyz;
  }
  vec3 turn(vec3 n) {
    float c = cos(iPos.w), s = sin(iPos.w);
    return vec3(c * n.x - s * n.z, n.y, s * n.x + c * n.z);
  }
  // balancement : tout l'arbre (lent), puis chaque rameau (rapide), d'autant plus que l'on est haut et loin du tronc
  vec3 sway(vec3 local, vec3 world) {
    float h = max(0., local.y) / 10.;
    float ph = iSize.z * 6.28;
    float big = sin(time * .7 + ph) * .6 + sin(time * 1.3 + ph * 2.) * .4;
    float small = sin(time * 3.1 + world.x * .7 + world.z * .5) * sin(time * 2.3 + world.y);
    return vec3(1., 0., .6) * (big * .05 * h * h + small * .03 * h) * wind;
  }
`,kh=`
  uniform vec3 sunDir, sunColor, skyLight;
`,Rv=Bh+`
  attribute vec3 center, crown;
  attribute vec4 axis, sdata;
  varying vec2 vUv;
  varying vec3 vN, vT, vCrown, vTint, vWorld;
  varying vec4 vData;
  varying float vSeed, vCell, vBack;
  uniform float leafAmount, cellLeaf;
  void main() {
    // la feuillaison : chaque rameau a son jour ; un rameau sans feuilles montre ses ramilles
    float spread = (fract(iSize.z * 7.13) - .5) * .5 * leafAmount * (1. - leafAmount);
    float leafy = step(fract(sdata.w * 13.37 + iSize.z), clamp(leafAmount + spread, 0., 1.));
    vCell = mix(3., cellLeaf, leafy);
    vec3 local = center + (position - center) * lodScale * mix(1.2, 1., leafy);
    vec3 world = place(local);
    world += sway(local, world);
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    vUv = uv;
    vN = turn(normal);
    vT = turn(axis.xyz);
    vCrown = normalize(turn(crown));
    vTint = iTint;
    vData = sdata;
    vSeed = iSize.z;
    vWorld = world;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,Cv=kh+`
  uniform sampler2D albedo, relief;
  uniform float autumn;
  varying vec2 vUv;
  varying vec3 vN, vT, vCrown, vTint, vWorld;
  varying vec4 vData;
  varying float vSeed, vCell;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    float cell = floor(vCell + .5);
    // la case est dessinée tige en bas (ligne 0 de la texture = haut du canevas)
    vec2 cv = clamp(vUv, .004, .996);
    vec2 uv = (vec2(mod(cell, 2.), floor(cell / 2.)) + vec2(cv.x, 1. - cv.y)) * .5;
    // (techniques reprises de la forêt de Sierra Water, réécrites : biais de mip selon la distance,
    //  plans vus par la tranche effacés, cœur du houppier plus sombre au loin, contre-jour, reflet du ciel)
    float dist = length(cameraPosition - vWorld);
    float fade = smoothstep(33., 120., dist);
    vec4 A = texture2D(albedo, uv, mix(-.4, .2, fade));
    vec2 g = fwidth(uv * 1024.);
    float lod = max(0., log2(max(g.x, g.y)));
    float alpha = A.a * (1. + .35 * lod);
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 panel = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    alpha *= smoothstep(.06, .3, abs(dot(panel, V)));
    if (alpha < .5) discard;
    vec3 Ns = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
    vec3 Tt = normalize(vT - Ns * dot(vT, Ns));
    vec3 Bt = cross(Tt, Ns);
    vec3 r = texture2D(relief, uv).xyz * 2. - 1.;
    // x de la case = côté du rameau, y = sa tige
    vec3 Nl = normalize(-Bt * r.x + Tt * r.y + Ns * max(.2, r.z));
    vec3 N = normalize(mix(vCrown, Nl, .5));
    float ao = vData.x;
    // ombre propre du houppier : le côté tourné vers le soleil est éclairé, l'autre l'est par la lumière qui traverse
    float self = smoothstep(-.55, .45, dot(vCrown, sunDir)) * mix(.35, 1., ao);
    float NL = dot(N, sunDir);
    float diffuse = max(0., NL * .7 + .3);
    float back = pow(max(0., dot(-V, sunDir)), 3.) * (.35 + .65 * (1. - self)) * .55;
    vec3 H = normalize(sunDir + V);
    float spec = pow(max(0., dot(Nl, H)), 40.) * .18 * self;
    vec3 col;
    if (A.b > .5) {
      col = vec3(.13, .115, .1) * (.6 + 1.2 * A.r);
      back = 0.; spec = 0.;
    } else {
      float leafId = A.g;
      vec3 green = vTint * (.55 + .9 * A.r) * vData.z;
      green *= mix(vec3(1.), vec3(1.12, 1.08, .78), step(.82, fract(leafId * 3.7 + vData.y)));
      float pick = fract(vSeed * 13.7 + vData.y * 3.1 + leafId * .4);
      vec3 fall = pick < .3 ? vec3(.36, .25, .06) : pick < .6 ? vec3(.32, .15, .05) : pick < .85 ? vec3(.26, .19, .09) : vec3(.44, .34, .1);
      float turnA = clamp(autumn * (.6 + .8 * fract(vSeed * 7.3)) + (leafId - .5) * .3 * autumn, 0., 1.);
      col = mix(green, fall * (.55 + .9 * A.r), turnA);
    }
    vec3 trans = col * vec3(1.15, 1.25, .6);
    back *= .8 - .5 * fade;
    vec3 light = sunColor * (diffuse * self * .8 * (1. - .3 * fade) + spec) + sunColor * back * trans / max(col, vec3(.02))
               + skyLight * ao * (.55 + .45 * N.y) * 1.25;
    vec3 outC = col * light;
    // la cuticule renvoie la lumière blanche du ciel sur les feuilles les plus éclairées
    float luma = dot(outC, vec3(.21, .72, .07));
    outC = mix(outC, vec3(luma), .04 + .1 * smoothstep(.12, .45, luma));
    gl_FragColor = vec4(outC, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Pv=Bh+`
  attribute vec2 wdata;
  varying vec3 vN, vWorld, vLocal;
  varying vec2 vUv;
  varying float vOrd, vSeed;
  void main() {
    vec3 world = place(position);
    world += sway(position, world) * min(1., wdata.x * .5);
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    vN = turn(normal);
    vUv = uv;
    vOrd = wdata.x;
    vSeed = iSize.z;
    vWorld = world;
    vLocal = position;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,Lv=kh+`
  uniform vec3 barkColor;
  uniform float fissure, snowy;
  varying vec3 vN, vWorld, vLocal;
  varying vec2 vUv;
  varying float vOrd, vSeed;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    #include <logdepthbuf_fragment>
    // fissures verticales de l'écorce, plus marquées sur le tronc
    vec2 q = vec2(vUv.x * 2., vUv.y * .9);
    float ridge = abs(vn(q + vn(q * vec2(1., 3.)) * .8) * 2. - 1.);
    float f = mix(1., .55 + .6 * smoothstep(.05, .5, ridge), fissure * step(vOrd, 1.5));
    float lich = smoothstep(.55, .8, vn(vUv * vec2(3., 1.5) + 7.)) * .35;
    vec3 col = barkColor * .32 * f * (.85 + .3 * vn(vUv * 9.));
    col = mix(col, vec3(.36, .4, .3), lich * step(vOrd, 1.5));
    // mousse au pied, côté nord
    vec3 N = normalize(vN);
    col = mix(col, vec3(.12, .16, .06), smoothstep(1.2, 0., vLocal.y) * smoothstep(.2, -.6, N.z) * .6 * step(vOrd, .5));
    float d = max(0., dot(N, sunDir) * .8 + .2);
    vec3 light = sunColor * d * .7 + skyLight * (.55 + .45 * N.y) * 1.1;
    gl_FragColor = vec4(col * light, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Va=[{d:110,keep:1,wood:3},{d:380,keep:.18,wood:2},{d:1300,keep:.06,wood:1},{d:1e9,keep:.03,wood:0}];function Dv(n){return Sv.map((t,e)=>{const i=Ev(t,100+e*17),s=Tv(i.axes),o=Av(i.sprays,t,100+e);return n&&(o.count=Math.round(o.count*.6)),{sp:t,wood:s,leaves:o,top:o.top}})}async function Iv(n,{low:t,orthoColor:e,list:i}){const s=i||await(await fetch(n.url("trees.json"))).json(),o=new Le;o.name="arbres";const r=wv(t?512:1024),a={sunDir:{value:new G(0,1,0)},sunColor:{value:new zt(1,1,1)},skyLight:{value:new zt(.4,.45,.55)},time:{value:0},wind:{value:.5}},c=co.clone(Yt.fog),l={albedo:{value:r.albedo},relief:{value:r.normal},autumn:{value:0},leafAmount:{value:1}},h=Dv(t),f=Xo(99),p=s.map(([x,_,b,w,T,E])=>{const y=n.heightAt(x,_);let S;if(E!=null)S=E;else if(T===1)S=f()<.6?4:5;else if(y<1.6){const U=f();S=U<.35?3:U<.55?2:U<.75?b>9?6:2:7}else{const U=f();S=b>14?U<.5?1:6:U<.3?6:U<.45?7:0}const A=h[S].sp,P=b/h[S].top,z=Math.min(P*1.5,Math.max(P*.65,w/A.R)),O=new zt;e(x,_,O);const I=O.r*.3+O.g*.59+O.b*.11;return O.lerp(new zt(.085,.155,.055),I<.02?.8:.5).multiplyScalar(.85+.3*f()),O.r*=A.tint[0],O.g*=A.tint[1],O.b*=A.tint[2],A.silver&&O.lerp(new zt(.15,.17,.13),A.silver),{k:S,x,y,z:_,rot:f()*hl,sx:z,sy:P,seed:f(),col:O}}),u=[];h.forEach((x,_)=>{const b=p.filter(E=>E.k===_).length,w={...a,...c,...l,lodScale:{value:1},cellLeaf:{value:x.sp.cell}},T={...a,...c,lodScale:{value:1},barkColor:{value:new zt(...x.sp.bark)},fissure:{value:x.sp.fissure},snowy:{value:0}};Va.forEach((E,y)=>{const S=new Rn(new Float32Array(b*4),4).setUsage(gs),A=new Rn(new Float32Array(b*4),4).setUsage(gs),P=new Rn(new Float32Array(b*3),3).setUsage(gs),z=new _s;for(const Y of["position","center","normal","axis","uv","sdata","crown"])z.setAttribute(Y,x.leaves.geometry.getAttribute(Y));z.setIndex(x.leaves.geometry.getIndex());const O=Math.max(1,Math.round(x.leaves.count*E.keep));z.setDrawRange(0,O*x.leaves.perSpray),z.setAttribute("iPos",S),z.setAttribute("iSize",A),z.setAttribute("iTint",P),z.instanceCount=0,z.boundingSphere=new ii(new G,1e6);const I=new Ge({uniforms:{...w,lodScale:{value:Math.min(5,1/Math.sqrt(O/x.leaves.count))}},vertexShader:Rv,fragmentShader:Cv,fog:!0,side:Ne}),U=new Vt(z,I);U.frustumCulled=!1,o.add(U);const L=new _s;for(const Y of["position","normal","uv","wdata"])L.setAttribute(Y,x.wood.geometry.getAttribute(Y));L.setIndex(x.wood.geometry.getIndex()),L.setDrawRange(0,x.wood.counts[E.wood]),L.setAttribute("iPos",S),L.setAttribute("iSize",A),L.setAttribute("iTint",P),L.instanceCount=0,L.boundingSphere=z.boundingSphere;const F=new Ge({uniforms:T,vertexShader:Pv,fragmentShader:Lv,fog:!0}),H=new Vt(L,F);H.frustumCulled=!1,o.add(H),u.push({k:_,li:y,iPos:S,iSize:A,iTint:P,geos:[z,L]})})});const v=new G(1e9,0,0);function g(x){const _=x.position.x,b=x.position.z;if(Math.hypot(_-v.x,b-v.z)<12&&Math.abs(x.position.y-v.y)<12)return;v.copy(x.position);const w=u.map(()=>0);for(const T of p){const E=Math.hypot(T.x-_,T.z-b,(T.y-x.position.y)*.5);let y=0;for(;E>Va[y].d;)y++;const S=T.k*Va.length+y,A=u[S],P=w[S]++;A.iPos.array.set([T.x,T.y,T.z,T.rot],P*4),A.iSize.array.set([T.sx,T.sy,T.seed,0],P*4),A.iTint.array.set([T.col.r,T.col.g,T.col.b],P*3)}u.forEach((T,E)=>{for(const y of[T.iPos,T.iSize,T.iTint])y.needsUpdate=!0,y.clearUpdateRanges?.();for(const y of T.geos)y.instanceCount=w[E]})}function d(x,_){const b=Math.round((Date.UTC(2001,x,_)-Date.UTC(2001,0,1))/864e5),w=(y,S,A)=>Math.min(1,Math.max(0,(A-y)/(S-y))),T=b<200?w(95,130,b):1-.97*w(282,318,b),E=b<200?0:w(255,300,b);return{leaves:T,autumn:E}}const m=new ll;function M(x,_,b){b&&g(b),a.sunDir.value.copy(x.sunDir),a.sunColor.value.copy(x.sunColor),a.skyLight.value.copy(x.skyLight),a.time.value=m.getElapsedTime(),_.windSpeed!=null&&(a.wind.value=Math.min(2,.2+_.windSpeed/6));const w=d(_.month,_.day);l.leafAmount.value=w.leaves,l.autumn.value=w.autumn}return{group:o,update:M,sort:g,trees:p,species:h}}const zr={x:-693.8,z:-283.4,heading:103.88,pitch:-3.4,fov:34};function Hh(n,t){const e=(zr.heading+(n-.5)*25.83)*Math.PI/180;return[zr.x+Math.sin(e)*t,zr.z-Math.cos(e)*t]}function Uv(n){const t=n.meta.lake.islands[0]||[[120,-300]],e=t.reduce((o,[r,a])=>[o[0]+r/t.length,o[1]+a/t.length],[0,0]),i=n.meta.works.find(o=>o.nature==="Barrage"),s=i?i.line.reduce((o,[r,a])=>[o[0]+r/i.line.length,o[1]+a/i.line.length],[0,0]):[1029,192];return[{id:"photo1",label:"Rive ouest, face à la Motte",mode:"pied",...zr,ambiance:{date:"2026-06-20",h:17.75,sky:"cumulus",wind:2,from:90}},{id:"roseaux",label:"Rive nord-ouest, les roseaux",mode:"pied",x:-697.2,z:-452.3,heading:112,pitch:-.7,fov:28.4,ambiance:{date:"2019-05-30",h:20.27,sky:"voile",wind:0,from:225,exposure:1.35}},{id:"basevoile",label:"Pelouse de la base de voile",mode:"pied",x:-660.5,z:-328.9,heading:150,pitch:.8,fov:70,ambiance:{date:"2025-11-09",h:11.9,sky:"nuageux",wind:1,from:225,exposure:.52,secchi:.45}},{id:"ponton",label:"Ponton de la base de voile",mode:"pied",x:-649,z:-321.5,heading:85,pitch:-2.7,fov:74,ambiance:{date:"2025-11-09",h:12.2,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"cygne",label:"Le cygne dans la brume (novembre)",mode:"pied",x:-732.9,z:-187.8,heading:100,pitch:-6,fov:55,ambiance:{date:"2021-11-12",h:11.75,sky:"brume",wind:1,from:225,secchi:.45}},{id:"roseauxsud",label:"Les roseaux de la rive sud (novembre)",mode:"pied",x:-368.5,z:293,heading:20,pitch:-5,fov:55,ambiance:{date:"2021-11-13",h:11.7,sky:"couvert",wind:1,from:225,secchi:.45}},{id:"chemin",label:"Le chemin du bord du lac",mode:"pied",x:-126.2,z:333.1,heading:79.6,pitch:-8,fov:51,ambiance:{date:"2019-05-31",h:10.3,sky:"cumulus",wind:1,from:225}},{id:"louisette",label:"La Louisette, le petit canot vert",mode:"pied",x:-701.28,z:-259.43,heading:110,pitch:-14,fov:69,ambiance:{date:"2022-05-26",h:14.95,sky:"nuageux",wind:1,from:225}},{id:"pedalo",label:"La base de voile vue d'un pédalo",mode:"eau",x:-680.5,z:-246,heading:352,pitch:-3,fov:69,ambiance:{date:"2022-05-26",h:15.13,sky:"nuageux",wind:1,from:225}},{id:"rue",label:"L'avenue, en face de l'aire de camping-cars",mode:"pied",x:-755.5,z:-246,heading:272,pitch:1,fov:62,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"aire",label:"L'arrêt de bus et l'aire, vers le lac",mode:"pied",x:-748.6,z:-246.5,heading:80,pitch:0,fov:62,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"hauteur",label:"En hauteur, au-dessus de la base de voile",mode:"vol",x:-773.1,z:-252.9,above:7,heading:102.1,pitch:-9,fov:49,ambiance:{date:"2019-05-31",h:11.45,sky:"cumulus",wind:2,from:225}},{id:"amarrage",label:"Le ponton d'amarrage (rive sud)",mode:"pied",x:-556.5,z:256.2,heading:320,pitch:-10,fov:74,ambiance:{date:"2025-11-09",h:11.55,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"nuit",label:"Pleine lune sur la Motte",mode:"pied",x:-693.8,z:-283.4,heading:99.5,pitch:1.5,fov:16,ambiance:{date:"2022-09-11",h:21.17,sky:"beau",wind:0,from:225}},{id:"caravelle",label:"À la barre de la Caravelle",mode:"bateau",x:-560,z:-300,heading:120,pitch:-4,fov:62,ambiance:{date:"2026-06-20",h:15,sky:"cumulus",wind:3,from:225}},{id:"eau",label:"Au milieu du lac",mode:"eau",x:-180,z:40,heading:80,pitch:-3},{id:"ile",label:"Près de l'île aux hérons",mode:"eau",x:e[0]-70,z:e[1]+60,heading:50,pitch:-2},{id:"plage",label:"La plage",mode:"pied",x:790,z:470,heading:300,pitch:-3},{id:"barrage",label:"Le barrage (Durgeon)",mode:"pied",x:s[0]-25,z:s[1]+10,heading:60,pitch:-6},{id:"survol",label:"Survol du lac",mode:"vol",x:-900,z:700,y:180,heading:50,pitch:-16},{id:"motte",label:"Depuis la Motte de Vesoul",mode:"vol",x:2600,z:520,y:175,heading:285,pitch:-6}]}function Fv(n,t,e,i,s){const o=new Set,r={mode:"pied",x:0,z:0,y:2,heading:0,pitch:0,speed:0,roll:0,bob:0,chase:!1},a={forward:0,turn:0};let c=null;addEventListener("keydown",u=>{u.target.closest?.("input,select")||(o.add(u.code),r.mode==="bateau"&&u.code==="KeyV"&&(r.chase=!r.chase),r.mode==="bateau"&&u.code==="KeyR"&&(s.state.auto=!0))}),addEventListener("keyup",u=>o.delete(u.code)),addEventListener("blur",()=>o.clear()),t.addEventListener("pointerdown",u=>{c={x:u.clientX,y:u.clientY,id:u.pointerId},t.setPointerCapture(u.pointerId)}),t.addEventListener("pointermove",u=>{if(!c||c.id!==u.pointerId)return;const v=120/t.clientHeight*(n.fov/60);r.heading-=(u.clientX-c.x)*v*.9,r.pitch=Je.clamp(r.pitch-(u.clientY-c.y)*v*.9,-85,80),c.x=u.clientX,c.y=u.clientY});const l=u=>{c?.id===u.pointerId&&(c=null)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("wheel",u=>{u.preventDefault(),n.fov=Je.clamp(n.fov*Math.exp(u.deltaY*.001),12,75),n.updateProjectionMatrix()},{passive:!1});function h(u){Object.assign(r,{mode:u.mode,x:u.x,z:u.z,heading:u.heading,pitch:u.pitch,speed:0}),u.mode==="bateau"&&(s.launch(u.x,u.z,u.heading),r.heading=0),r.y=u.above!=null?e.heightAt(u.x,u.z)+u.above:u.y??0,n.fov=u.fov??55,n.updateProjectionMatrix()}const f=(u,v)=>e.heightAt(u,v)<-.25;function p(u){const v=A=>o.has(A),g=(v("KeyW")||v("ArrowUp")||v("KeyZ")?1:0)-(v("KeyS")||v("ArrowDown")?1:0)+a.forward,d=(v("KeyD")?1:0)-(v("KeyA")||v("KeyQ")&&r.mode!=="vol"?1:0),m=(v("ArrowRight")?1:0)-(v("ArrowLeft")?1:0)+a.turn;if(r.mode==="bateau"){s.update(u,{rudder:Je.clamp(m+d,-1,1),sheet:-g}),s.eye(n,r,r.chase),Object.assign(r,{x:s.state.x,z:s.state.z});return}s?.update(u),r.heading+=m*u*45;const M=r.mode==="vol"?v("ShiftLeft")?160:45:r.mode==="eau"?2.2:v("ShiftLeft")?5:1.6,x=g*M;r.speed+=(x-r.speed)*Math.min(1,u*(r.mode==="eau"?.8:4));const _=r.heading*Math.PI/180,b=Math.sin(_),w=-Math.cos(_);let T=r.x+(b*r.speed+-w*d*M*.6)*u,E=r.z+(w*r.speed+b*d*M*.6)*u;r.mode==="pied"&&f(T,E)&&(T=r.x,E=r.z,r.speed=0),r.mode==="eau"&&!f(T,E)&&(T=r.x,E=r.z,r.speed=0),r.x=T,r.z=E;const y=e.heightAt(r.x,r.z);let S;if(r.mode==="pied")S=Math.max(y,.2)+1.65;else if(r.mode==="eau"){const A=i.heightAt(r.x,r.z),P=i.heightAt(r.x-w*.8,r.z+b*.8)-i.heightAt(r.x+w*.8,r.z-b*.8);r.bob+=(A-r.bob)*Math.min(1,u*3),r.roll+=(P*.35-r.roll)*Math.min(1,u*2),S=1.05+r.bob}else{const A=(v("KeyE")||v("Space")?1:0)-(v("KeyC")||v("KeyQ")?1:0);r.y=Math.max(y+3,r.y+A*u*M*.6),S=r.y}n.position.set(r.x,S,r.z),n.rotation.set(0,0,0,"YXZ"),n.rotation.order="YXZ",n.rotation.y=-_,n.rotation.x=r.pitch*Math.PI/180,n.rotation.z=r.mode==="eau"?r.roll:0}return{go:h,update:p,state:r,touch:a}}function Nv(n,t,e){const i=new Le;i.position.set(n,0,t);const s=new Ge({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
      varying vec2 vUv; varying vec3 vN;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){ vUv=uv; vN=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      uniform float time; varying vec2 vUv; varying vec3 vN;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        #include <logdepthbuf_fragment>
        float streak=.65+.35*h(floor(vec2(vUv.x*40.,vUv.y*30.-time*14.)));
        float edge=pow(max(0.,abs(normalize(vN).z)),.25);
        float a=edge*streak*smoothstep(1.,.85,vUv.y);
        gl_FragColor=vec4(vec3(.95,.96,.97)*1.8,min(1.,a*.6));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=[];for(let c=0;c<=12;c++){const l=c/12;o.push(new Tt(.3+.6*l*l+.15*Math.sin(l*3),l*e))}o.push(new Tt(0,e*1.02));const r=new Vt(new rl(o,16),s);i.add(r);const a=new Vt(new Qe(3.2,4.5,1.6,20,1,!0).translate(0,.6,0),s);return i.add(a),{group:i,update(c){s.uniforms.time.value=c}}}function zv(n,t){const e=new Le;e.position.set(n,0,t);const i=new ye({color:16773754,emissive:3814672,roughness:.45}),s=new Vt(new Qe(.07,.09,1.1,10).translate(0,.2,0),i);return e.add(s),e}function Ov(n,t){const e=new Le;e.name="elements";const i=Nv(325,139,19);e.add(i.group);const s=zv(...Hh(.778,74));e.add(s);function o(r,a){i.update(a),s.position.y=t.heightAt(s.position.x,s.position.z)-.05}return{group:e,update:o}}const Bv=`
  attribute vec4 blade;   // x, z, y du sol, hauteur
  attribute vec4 shape;   // cap, inclinaison, largeur, graine
  uniform float time, windForce, fadeStart, fadeEnd;
  uniform vec2 windDir;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    float t = position.y;                       // 0 au pied, 1 à la pointe
    vec2 dir = vec2(cos(shape.x), sin(shape.x));
    vec3 side = vec3(-dir.y, 0., dir.x);
    vec3 base = vec3(blade.x, blade.z - .03, blade.y);
    float d = distance(cameraPosition.xz, base.xz);
    float h = blade.w * (1. - smoothstep(fadeStart, fadeEnd, d));
    // Courbure naturelle + vent : la pointe se couche dans le sens du vent, par rafales.
    float gust = .55 + .45 * sin(time * 1.7 + base.x * .35 + base.z * .21 + shape.w * 6.28);
    vec2 bend = dir * shape.y + windDir * windForce * gust * .5;
    float k = t * t;
    vec3 p = base + side * position.x * shape.z * (1. - .85 * t)
           + vec3(bend.x * k * h, t * h * (1. - .25 * dot(bend, bend)), bend.y * k * h);
    vNormal = normalize(vec3(dir.x, .55, dir.y) + vec3(bend.x, 0., bend.y) * .5);
    vWorld = p;
    vT = t;
    vSeed = shape.w;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
    #include <logdepthbuf_vertex>
  }
`,kv=`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dull;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);
    if (dot(N, V) < 0.) N = -N;
    // Teinte : vert sombre au pied (ombre des autres brins), vert-jaune à la pointe, brins secs, pâquerettes.
    float s = vSeed;
    vec3 green = mix(vec3(.06, .095, .01), vec3(.21, .26, .035), fract(s * 7.13));
    vec3 dry = mix(vec3(.2, .19, .05), vec3(.36, .32, .1), fract(s * 3.7));
    vec3 col = mix(green, dry, step(.8, fract(s * 13.7)));
    float daisy = step(.993, fract(s * 29.3)) * smoothstep(.86, .92, vT);
    col = mix(col, vec3(.85, .85, .8), daisy * (1. - dull));
    // Hiver et fin d'automne : herbe plus sombre et olive, moins saturée.
    col = mix(col, col * vec3(.9, .92, .75) * .8, dull);
    float ao = mix(.1, 1., smoothstep(0., .9, vT));
    float NL = max(0., dot(N, sunDir));
    float back = pow(max(0., dot(-V, sunDir)), 3.) * .5;   // lumière à travers le brin
    // Plaques de soleil et d'ombre (relief fin, herbe couchée) : grandes taches douces.
    vec2 q = vWorld.xz * 2.4;
    float sunPatch = .5 + .22 * sin(q.x * 1.3 + sin(q.y * .9) * 1.7) + .18 * sin(q.y * 1.1 - q.x * .4)
                   + .1 * sin(vWorld.x * .4 + vWorld.z * .3);
    vec3 light = sunColor * (NL * .85 + back) * mix(.28, 1.55, smoothstep(.15, .85, sunPatch)) + skyLight * 1.05;
    gl_FragColor = vec4(col * light * ao, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Hv(n,{low:t,shoreAt:e,orthoColor:i}){const s=t?6e4:33e4,o=t?16:26,r=new _s,a=[],c=[];for(let b=0;b<=4;b++){const w=b/4;b<4?a.push(-.5,w,0,.5,w,0):a.push(0,1,0)}for(let b=0;b<4;b++){const w=b*2,T=w+1,E=w+2,y=w+3;b<3?c.push(w,T,E,T,y,E):c.push(w,T,E)}r.setAttribute("position",new Gt(a,3)),r.setIndex(c);const l=new Rn(new Float32Array(s*4),4),h=new Rn(new Float32Array(s*4),4);l.setUsage(gs),h.setUsage(gs),r.setAttribute("blade",l),r.setAttribute("shape",h),r.instanceCount=0,r.boundingSphere=new ii(new G,1e5);const f=new Ge({uniforms:{time:{value:0},windForce:{value:.3},windDir:{value:new Tt(1,0)},fadeStart:{value:o*.7},fadeEnd:{value:o},sunDir:{value:new G(0,1,0)},sunColor:{value:new zt},skyLight:{value:new zt},dull:{value:0}},vertexShader:Bv,fragmentShader:kv,side:Ne}),p=new Vt(r,f);p.name="herbe",p.frustumCulled=!1;const u=new zt;let v=1e9,g=1e9,d=1e9;const m=(b,w,T)=>{let E=(Math.imul(b|0,73856093)^Math.imul(w|0,19349663)^Math.imul(T,83492791))>>>0;return E=Math.imul(E^E>>>13,1274126177)>>>0,((E^E>>>16)>>>0)/4294967296};function M(b,w){const T=n.heightAt(b,w);return T<.12||e(b,w)<1.1+.25*m(b*9,w*9,7)||(i(b,w,u),u.g-Math.max(u.r,u.b)*.92<-.02&&u.r+u.g+u.b>.35)?null:T}function x(b,w,T){v=b,g=w,d=T;const E=l.array,y=h.array;let S=0;const A=.25,P=Math.ceil(o/A),z=Math.sin(T),O=-Math.cos(T);for(let I=-P;I<=P&&S<s;I++)for(let U=-P;U<=P&&S<s;U++){const L=Math.floor(b/A)+U,F=Math.floor(w/A)+I,H=(L+.5)*A,Y=(F+.5)*A,K=H-b,ot=Y-w,gt=Math.hypot(K,ot);if(gt>o||gt<.6||(K*z+ot*O)/gt<Math.cos(Math.PI/3))continue;const Mt=5e3/(1+(gt/4)**2)*A*A;let tt=Math.floor(Mt)+(m(L,F,1)<Mt%1?1:0);if(!tt)continue;const k=M(H,Y);if(k!==null)for(let q=0;q<tt&&S<s;q++){const $=H+(m(L,F,10+q)-.5)*A,Q=Y+(m(L,F,30+q)-.5)*A,J=m(L,F,50+q),at=.06+.09*m(L,F,70+q)**1.5+(J>.993?.03:0);E[S*4]=$,E[S*4+1]=Q,E[S*4+2]=k,E[S*4+3]=at,y[S*4]=m(L,F,90+q)*Math.PI*2,y[S*4+1]=.2+1.1*m(L,F,110+q)**2,y[S*4+2]=.005+.006*m(L,F,130+q)+(J>.993?.012:0),y[S*4+3]=J,S++}}r.instanceCount=S,l.needsUpdate=!0,h.needsUpdate=!0}function _(b,w,T,E,y,S){const A=f.uniforms;if(S){const I=(Date.UTC(2001,S.month,S.day)-Date.UTC(2001,0,1))/864e5;A.dull.value=I>200?Je.smoothstep(I,280,320):1-Je.smoothstep(I,70,110)}A.time.value=T,A.sunDir.value.copy(E.sunDir),A.sunColor.value.copy(E.sunColor),A.skyLight.value.copy(E.skyLight),y&&(A.windDir.value.copy(y.state.dir),A.windForce.value=Math.min(1,.15+y.state.U/8));const P=n.heightAt(b.position.x,b.position.z);if(p.visible=b.position.y-P<12,!p.visible)return;const z=Math.hypot(b.position.x-v,b.position.z-g);let O=Math.abs(w-d)%(Math.PI*2);O>Math.PI&&(O=Math.PI*2-O),(z>3||O>.35)&&x(b.position.x,b.position.z,w)}return{mesh:p,update:_}}const Gs={length:4.6,mass:210,crew:150,sail:12,boom:2.9,ceHeight:2.3},Vv=1.2,Ye=Math.PI/180,Pu=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Vh=Gs.length,fl=n=>n<.4?-.17+.09*((.4-n)/.4)**2:-.17+.47*((n-.4)/.6)**2,ps=n=>n<.45?.51+.05*((.45-n)/.45)**2:.51+.21*((n-.45)/.55)**2,Or=n=>n<.5?.9-.28*((.5-n)/.5)**2:.9-.52*((n-.5)/.5)**2.2,Gh=(n,t)=>(n-.5)*Vh+.1*t*Pu(.9,1,n)-.07*t*(1-Pu(0,.1,n));function qo(n,t){const e=fl(n),i=ps(n),s=Or(n),o=.84*s,r=e+.06+.05*n,a=[0,e],c=[o*.85,e+(r-e)*.85],l=[s+(o-s)*.7,i+(r-i)*.7],h=[s,i],f=1-t,p=f*f*f*a[0]+3*f*f*t*c[0]+3*f*t*t*l[0]+t*t*t*h[0],u=f*f*f*a[1]+3*f*f*t*c[1]+3*f*t*t*l[1]+t*t*t*h[1];return[Gh(n,t),u,p]}function rs(n,t){let e=qo(n,0);if(t<=e[1])return 0;for(let i=1;i<=64;i++){const s=qo(n,i/64);if(s[1]>=t)return e[2]+(s[2]-e[2])*(t-e[1])/Math.max(1e-6,s[1]-e[1]);e=s}return e[2]}const oi=n=>n/Vh+.5;function Gv(){const i=[],s=[],o=[],r=[];for(let l=0;l<=48;l++){const h=l/48,f=ps(h),p=[];for(let u=-18;u<=18;u++){const v=qo(h,Math.abs(u)/18),g=[v[0],v[1],Math.sign(u)*v[2]];p.push(g),i.push(...g),s.push(g[1],f-g[1])}r.push(p)}for(let l=0;l<48;l++)for(let h=0;h<36;h++){const f=l*37+h,p=(l+1)*37+h,u=f+1,v=p+1;o.push(f,p,u,p,v,u)}const a=new Se;a.setAttribute("position",new Gt(i,3)),a.setAttribute("aHull",new Gt(s,2)),a.setIndex(o),a.computeVertexNormals();const c=(l,h,f)=>{const p=[],u=[],v=ps(h),g=l.reduce((x,_)=>x+_[0],0)/l.length,d=(fl(h)+v)/2,m=l.length;for(let x=0;x<m;x++){const _=l[x],b=l[(x+1)%m],w=f?[[g,d,0],b,_]:[[g,d,0],_,b];for(const T of w)p.push(...T),u.push(T[1],v-T[1])}const M=new Se;return M.setAttribute("position",new Gt(p,3)),M.setAttribute("aHull",new Gt(u,2)),M.computeVertexNormals(),M};return{g:a,stern:c(r[0],0,!1),bow:c(r[48],1,!0),ring:r}}function Wh(n,t,e,i){const s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);const o=new Jr(s);return o.colorSpace=Ze,o.anisotropy=4,i&&(o.wrapS=o.wrapT=Gn,o.repeat.set(...i)),o}let Oc=1234;const Bi=()=>(Oc=Oc*16807%2147483647)/2147483647;function Lu(n,t){return Wh(512,256,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<260;o++){const r=Bi()*s,a=.05+.12*Bi();e.strokeStyle=Bi()<.5?`rgba(40,15,5,${a})`:`rgba(255,210,160,${a*.6})`,e.lineWidth=.5+Bi()*1.8,e.beginPath(),e.moveTo(0,r);for(let c=0;c<=i;c+=32)e.lineTo(c,r+Math.sin(c*.02+o)*2.5*Bi());e.stroke()}if(t){e.fillStyle="rgba(20,8,2,.85)";for(let o=1;o<t;o++)e.fillRect(0,o*s/t-1.5,i,3)}},[1,1])}function Ga({main:n,number:t,mirror:e,numberV:i,w:s=512,h:o=1024}){return Wh(s,o,r=>{r.fillStyle="#f2f0e9",r.fillRect(0,0,s,o);for(let c=0;c<2500;c++)r.fillStyle=`rgba(${Bi()<.5?"0,0,0":"255,255,255"},.035)`,r.fillRect(Bi()*s,Bi()*o,2,2);r.lineWidth=2;for(let c=.085;c<.97;c+=.085){const l=(1-c)*o;r.strokeStyle="rgba(120,115,105,.55)",r.beginPath(),r.moveTo(0,l+10),r.lineTo(s,l-6),r.stroke(),r.strokeStyle="rgba(150,145,135,.35)",r.beginPath(),r.moveTo(0,l+16),r.lineTo(s,l),r.stroke()}r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,0,s*.025,o),r.fillStyle="rgba(175,170,160,1)",r.fillRect(s*.985,0,s*.015,o),r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,o*.985,s,o*.015);const a=(c,l,h)=>{for(let f=3;f>=1;f--)r.fillStyle=`rgba(${215-f*8},${210-f*8},${198-f*8},.95)`,r.strokeStyle="rgba(130,125,115,.6)",r.beginPath(),r.ellipse(c,l,h*f/3,h*f/3*.5,0,0,Math.PI*2),r.fill(),r.stroke()};if(a(0,o,s*.13),a(s,o,s*.13),r.fillStyle="rgba(200,195,183,.95)",r.fillRect(0,0,s,o*.06),r.strokeStyle="rgba(130,125,115,.6)",r.strokeRect(0,0,s,o*.06),n)for(const c of[.2,.4,.6,.8]){const l=(1-c)*o;r.fillStyle="rgba(225,221,210,1)",r.fillRect(s*.74,l-9,s*.26,18),r.strokeStyle="rgba(110,105,95,.7)",r.strokeRect(s*.74,l-9,s*.26,18)}else for(const[c,l]of[[.3,"#c0392b"],[.5,"#1e8449"],[.7,"#c0392b"]])r.strokeStyle=l,r.lineWidth=4,r.beginPath(),r.moveTo(s*.14,(1-c)*o),r.lineTo(s*.24,(1-c)*o+6),r.stroke();t&&(r.save(),r.translate(s*.5,(1-i)*o),r.scale(e?-1:1,.5),r.fillStyle="#1b2d66",r.font=`bold ${s*.26}px Arial, Helvetica, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(t,0,0),r.restore())})}function Wa(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        { float bl = max(0., -dot(normal, directionalLights[0].direction));
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * bl * ${t.toFixed(2)}; }
      #endif`)},n}function Du(n,t){const{nu:e,nv:i}=t,s=new Se,o=new Float32Array((e+1)*(i+1)*3),r=new Float32Array((e+1)*(i+1)*2),a=[];let c=0;for(let h=0;h<=i;h++)for(let f=0;f<=e;f++)r[c++]=f/e,r[c++]=h/i;for(let h=0;h<i;h++)for(let f=0;f<e;f++){const p=h*(e+1)+f,u=p+1,v=p+e+1,g=v+1;a.push(p,u,g,p,g,v)}s.setAttribute("position",new Ve(o,3)),s.setAttribute("uv",new Ve(r,2)),s.setIndex(a);const l=new Le;for(const h of n)l.add(new Vt(s,h));return l.userData={...t,geo:s},l}function Iu(n,t,e,i,s,o,r){const{nu:a,nv:c,luff:l,chord:h,elev:f,geo:p}=n.userData,u=p.attributes.position.array,v=Math.cos(f),g=Math.sin(f);let d=0;for(let m=0;m<=c;m++){const M=m/c,x=h(M),_=i*Ye*Math.pow(M,1.2),b=Math.cos(_),w=Math.sin(_),T=e*(1+.25*Math.sin(Math.PI*M))*(1-.35*M);for(let E=0;E<=a;E++){const y=E/a,S=y*x,A=T*x*Math.sin(Math.PI*Math.pow(y,.85)),P=s*.07*x*Math.sin(y*11-r*24+M*6)*Math.sin(Math.PI*y)+o*.012*Math.sin(r*31+M*13)*y**4,z=A+P;u[d++]=-v*b*S+w*z,u[d++]=M*l+g*S,u[d++]=t*(v*w*S+b*z)}}p.attributes.position.needsUpdate=!0,p.computeVertexNormals()}function Wv(n){const t=Math.max(0,n)*Ye,e=n<=0?0:1.45*Math.sin(2*t)*(n<22?1:.8+.2*Math.cos(Math.min(1,(n-22)/40)*Math.PI)),i=.12+1.25*Math.sin(t)**2;return{CL:e,CD:i}}const Xv=`
  varying vec2 vLocal, vWorldXZ;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vLocal = position.xz;
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorldXZ = w.xz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }`,qv=`
  uniform float speed, wl[25];
  uniform vec3 light;
  varying vec2 vLocal, vWorldXZ;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  float h2(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.1 + 7.3; a *= .5; } return s; }
  float halfW(float x) {
    float f = clamp((x + 2.4) / 4.8 * 24., 0., 23.999);
    int i = int(floor(f));
    return mix(wl[i], wl[i + 1], fract(f));
  }
  void main() {
    #include <logdepthbuf_fragment>
    float x = vLocal.x, az = abs(vLocal.y);
    float W = halfW(x);
    if (az < W - .015) discard;                       // pas d'eau dessinée dans le bateau
    float spd = clamp(speed / 2.6, 0., 1.3);
    float n = fbm(vWorldXZ * 3.2), n2 = fbm(vWorldXZ * 9. + 3.);
    // Contact : liseré d'écume et ombre douce le long de la flottaison.
    float ring = W > .01 ? exp(-pow((az - W) / (.035 + .05 * spd), 2.)) : 0.;
    float shade = W > .01 ? exp(-pow((az - W) / .12, 2.)) * .22 : 0.;
    // Moustache d'étrave, plus forte avec la vitesse.
    float bow = ring * smoothstep(.6, 1.7, x) * (.15 + 1.6 * spd);
    // Eau brassée derrière le tableau.
    float xs = -2.35 - x;
    float sw = .55 + .09 * max(xs, 0.);
    float stern = step(0., xs) * smoothstep(sw, sw * .2, az) * exp(-xs / (1.2 + 5. * spd)) * spd * .85;
    // Bras du sillage de Kelvin (19,5°) partis de l'étrave.
    float db = 2.1 - x;
    float arm = step(0., db) * exp(-pow((az - .354 * db - .45) / (.16 + .06 * db), 2.)) * exp(-db / (2. + 8. * spd)) * spd * smoothstep(.35, .7, n);
    float foam = (ring * .25 + bow + stern + arm * .55) * (.35 + 1.3 * n) * (.6 + .6 * n2);
    foam = smoothstep(.15, .9, foam);
    float alpha = clamp(foam * .85 + shade * (1. - foam), 0., .92);
    if (alpha < .01) discard;
    vec3 col = mix(vec3(0.), light * vec3(.93, .95, .96), foam / max(alpha, 1e-3) * .85 + .15 * step(.5, foam));
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Yv(n,t){const e=new Le,i=new Le;e.add(i),Oc=1234;const s=new cs({color:16777215,roughness:.32,clearcoat:1,clearcoatRoughness:.12});s.onBeforeCompile=Pt=>{Pt.vertexShader=Pt.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aHull;
varying vec2 vHull;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHull = aHull;`),Pt.fragmentShader=Pt.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vHull;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 navy = vec3(.025, .05, .14);
        float aa = fwidth(vHull.x) + fwidth(vHull.y);
        float band = smoothstep(.105 + aa, .105 - aa, vHull.y);
        float boot = smoothstep(.025 + aa, .025 - aa, abs(vHull.x - .055));
        vec3 hc = mix(vec3(.93, .93, .91), navy, max(band, boot));
        hc = mix(hc, vec3(.62, .66, .62), smoothstep(.03, .0, vHull.x));
        diffuseColor.rgb = hc;`)};const o=new ye({color:15197663,roughness:.7,side:ln}),r=new ye({color:15658214,roughness:.75,side:Ne}),a=new cs({map:Lu("#6e3417"),roughness:.38,clearcoat:.8,clearcoatRoughness:.2}),c=Lu("#a06a3a",6);c.wrapS=c.wrapT=Gn,c.repeat.set(3,1);const l=new cs({map:c,roughness:.5,clearcoat:.5,clearcoatRoughness:.3,side:Ne}),h=new ye({color:13620442,roughness:.32,metalness:.25}),f=new ye({color:1776671,roughness:.55}),p=new ye({color:9080984,roughness:.3,metalness:.4}),u=new ye({color:15328210,roughness:.9}),v=new ye({color:2772890,roughness:.85}),g=(Pt,oe,ue,de)=>(Array.isArray(oe)?Pt.position.set(...oe):Pt.position.set(oe,ue,de),Pt),{g:d,stern:m,bow:M,ring:x}=Gv();for(const Pt of[d,m,M])i.add(new Vt(Pt,s),new Vt(Pt,o));const _=new Qe(1,1,1,6,1);_.translate(0,.5,0);const b=new G(0,1,0),w=new G,T=new G,E=new G;function y(Pt,oe,ue,de){w.set(...oe),T.set(...ue),E.subVectors(T,w);const ge=E.length();return Pt.position.copy(w),Pt.quaternion.setFromUnitVectors(b,E.normalize()),Pt.scale.set(de,ge,de),Pt}const S=(Pt,oe,ue,de,ge=i)=>{const De=y(new Vt(_,de),Pt,oe,ue);return ge.add(De),De};for(const Pt of[-1,1]){const oe=x.map(ue=>{const de=ue[Pt<0?0:ue.length-1];return new G(de[0],de[1]+.012,de[2]+Pt*.012)});i.add(new Vt(new to(new ui(oe),60,.024,7),a))}for(const Pt of[x[0],x[x.length-1]]){const oe=Pt[0],ue=Pt[Pt.length-1];S([oe[0],oe[1]+.012,oe[2]-.012],[ue[0],ue[1]+.012,ue[2]+.012],.022,a)}const A=.1;{const oe=[],ue=[],de=[];for(let xt=0;xt<=30;xt++){const ht=-2.28+4*xt/30,ut=Math.max(.05,rs(oi(ht),A)-.004);if(oe.push(ht,A,-ut,ht,A,ut),ue.push(ht/1.2,0,ht/1.2,1),xt<30){const Nt=xt*2;de.push(Nt,Nt+1,Nt+2,Nt+1,Nt+3,Nt+2)}}const We=new Se;We.setAttribute("position",new Gt(oe,3)),We.setAttribute("uv",new Gt(ue,2)),We.setIndex(de),We.computeVertexNormals(),i.add(new Vt(We,l))}const P=.4;for(const Pt of[-1,1]){const ue=[],de=[],ge=[],De=[];for(let Nt=0;Nt<=20;Nt++){const Ft=-2.25+2.6*Nt/20,Zt=oi(Ft),Et=rs(Zt,P)-.01,D=Et-.3;if(ue.push(Ft,P,Pt*D,Ft,A,Pt*(D+.02)),ge.push(Ft,P+.012,Pt*D,Ft,P+.012,Pt*Et),Nt<20){const j=Nt*2;Pt>0?de.push(j,j+2,j+1,j+1,j+2,j+3):de.push(j,j+1,j+2,j+1,j+3,j+2),De.push(j,j+2,j+1,j+1,j+2,j+3)}}const ht=new Se;ht.setAttribute("position",new Gt(ue,3)),ht.setIndex(de),ht.computeVertexNormals(),i.add(new Vt(ht,r));const ut=new Se;ut.setAttribute("position",new Gt(ge,3)),ut.setAttribute("uv",new Gt(ge.flatMap((Nt,Ft)=>Ft%3===0?[Nt/1.5,Ft/3%2]:[]),2)),ut.setIndex(De),ut.computeVertexNormals(),i.add(new Vt(ut,new cs({map:a.map,roughness:.4,clearcoat:.7,side:Ne})))}{const oe=rs(oi(-2.12),P)-.01,ue=new Vt(new Oe(.28,P-A,2*oe),r);ue.position.set(-2.12,(P+A)/2,0),i.add(ue)}const z=.95;{const Pt=rs(oi(z),.44)-.005,oe=new Vt(new Oe(.24,.035,2*Pt),a);oe.position.set(z,.44,0),i.add(oe);const ue=new Vt(new Oe(.85,.36-A,.07),a);ue.position.set(.35,(A+.36)/2,0),i.add(ue);const de=new Vt(new Oe(.9,.02,.11),a);de.position.set(.35,.37,0),i.add(de);const ge=new Ho([[0,0],[.68,0],[.62,-.85],[.35,-1],[.08,-.9]].map(xt=>new Tt(...xt))),De=new qr(ge,{depth:.02,bevelEnabled:!1});De.translate(0,0,-.01);const We=new Vt(De,new cs({color:16053231,roughness:.3,clearcoat:.8}));We.position.set(.02,fl(oi(.35))+.02,0),i.add(We)}{const Pt=oi(1.72),oe=10,ue=10,de=[],ge=[];for(let ht=0;ht<=oe;ht++){const ut=Pt+(1-Pt)*ht/oe,Nt=ps(ut),Ft=Or(ut);for(let Zt=0;Zt<=ue;Zt++){const Et=(Zt/ue*2-1)*Ft;de.push(Gh(ut,1),Nt+.006+.04*(1-(Et/Ft)**2),Et)}}for(let ht=0;ht<oe;ht++)for(let ut=0;ut<ue;ut++){const Nt=ht*(ue+1)+ut,Ft=Nt+ue+1;ge.push(Nt,Nt+1,Ft,Nt+1,Ft+1,Ft)}const De=new Se;De.setAttribute("position",new Gt(de,3)),De.setIndex(ge),De.computeVertexNormals(),i.add(new Vt(De,r));const We=ps(Pt),xt=Or(Pt);for(const ht of[-1,1]){const ut=new Vt(new Oe(Math.hypot(.22,xt*.75),.07,.018),a);ut.position.set(1.72+.11,We+.07,ht*xt*.375),ut.rotation.y=-ht*Math.atan2(.22,xt*.75),i.add(ut)}}const I=[qo(1,1)[0]-.02,ps(1)+.05,0];i.add(g(new Vt(new Oe(.08,.04,.05),p),...I));const U=Pt=>{const oe=oi(z-.12);return[z-.12,ps(oe)+.03,Pt*(Or(oe)+.005)]},L=1.42,F=6.55,H=new Qe(.028,.045,F-A,12);H.translate(0,(F-A)/2+A,0);const Y=new Vt(H,h);Y.position.x=z,Y.scale.z=.8,i.add(Y);const K=[z,5.35,0],ot=3.55;for(const Pt of[-1,1]){const oe=[z-.1,ot,Pt*.42];S([z,ot,0],oe,.012,h),S(K,oe,.0035,p),S(oe,U(Pt),.0035,p),i.add(g(new Vt(new Oe(.03,.08,.012),p),...U(Pt)))}S(I,[z,5,0],.0035,p),S([z+.04,.55,.02],[z+.04,F-.05,.02],.003,u);const gt=new Le;gt.position.set(z,F+.02,0),gt.add(g(new Vt(new Oe(.32,.004,.004),f),.08,0,0));const Mt=new Vt(new Oe(.07,.05,.003),new ye({color:13643818,roughness:.6}));Mt.position.set(.22,.02,0),gt.add(Mt),i.add(gt);const tt=new Le;tt.position.set(z-.04,L,0),i.add(tt);const k=Gs.boom,q=new Qe(.032,.032,k,10);q.rotateZ(Math.PI/2),q.translate(-k/2,0,0);const $=new Vt(q,h);$.scale.z=.75,tt.add($),tt.add(g(new Vt(new Oe(.08,.06,.05),f),-.02,0,0));const Q=new qi(.028,8,6),J=new Vt(Q,f);J.position.set(-k+.12,-.06,0),tt.add(J);const at=Wa(new ye({map:Ga({main:!0,number:"F 1953",numberV:.6}),roughness:.8,side:ci}),.45),_t=Wa(new ye({map:Ga({main:!0,number:"F 1953",mirror:!0,numberV:.5}),roughness:.8,side:ln}),.45),R=k*.98,V=Du([at,_t],{nu:14,nv:26,luff:5.08,elev:0,chord:Pt=>R*(1-Pt)+.13*Pt+.46*Math.sin(Math.PI*Math.pow(Pt,.9))*(1-.55*Pt)});V.position.set(-.03,.05,0),tt.add(V);const X=[I[0]-.06,I[1]+.04,0],W=[z+.03,4.95,0],et=new Le;et.position.set(...X);const ft=Math.atan2(X[0]-W[0],W[1]-X[1]);et.rotation.z=ft,i.add(et);const ct=Math.hypot(X[0]-W[0],W[1]-X[1])*.98,dt=Wa(new ye({map:Ga({main:!1,w:256}),roughness:.8,side:Ne}),.45),Rt=Du([dt],{nu:10,nv:20,luff:ct,elev:ft+8*Ye,chord:Pt=>1.3*(1-Pt)+.04*Pt});et.add(Rt);const Dt=[-2.18,P+.04,0];i.add(g(new Vt(Q,f),...Dt)),S([-2.18,P+.02,-.5],[-2.18,P+.02,.5],.008,p);const N=[0,1].map(()=>{const Pt=new Vt(_,u);return i.add(Pt),Pt}),C=new Vt(_,f);i.add(C);const Z=new Vt(_,v);i.add(Z);const st=new Vt(_,v);i.add(st);const mt=new Le,pt=qo(0,1);mt.position.set(pt[0]-.06,0,0),i.add(mt);{const Pt=new Ho([[0,.62],[0,-.62],[-.05,-.74],[-.2,-.78],[-.31,-.66],[-.32,-.25],[-.2,.12],[-.14,.3],[-.12,.62]].map(ge=>new Tt(...ge))),oe=new qr(Pt,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:4});oe.translate(0,0,-.011);const ue=new cs({color:16053231,roughness:.3,clearcoat:.8});mt.add(new Vt(oe,ue));const de=new Vt(new Oe(.16,.34,.075),a);de.position.set(-.04,.5,0),mt.add(de)}const Wt=new Qe(.017,.026,1.12,8);Wt.rotateZ(-Math.PI/2),Wt.translate(.56,0,0);const Ct=new Vt(Wt,a);Ct.position.set(-.02,.6,0),Ct.rotation.z=.07,mt.add(Ct);const jt=new Vt(_,f);i.add(jt);const Kt=new Vt(new qi(.018,8,6),f);i.add(Kt);const vt=[];for(let Pt=0;Pt<=24;Pt++){const oe=-2.4+4.8*Pt/24,ue=oi(oe);vt.push(ue<0||ue>1?0:rs(ue,0))}const Bt=new Ge({uniforms:{speed:{value:0},wl:{value:vt},light:{value:new zt(1,1,1)}},vertexShader:Xv,fragmentShader:qv,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ie=new si(24,18,1,1);ie.rotateX(-Math.PI/2),ie.translate(-9,0,0);const Qt=new Vt(ie,Bt);Qt.renderOrder=2,Qt.frustumCulled=!1,e.add(Qt);let kt=null,ae=null;const B={x:-560,z:-300,heading:120,u:0,v:0,r:0,heel:0,pitch:0,y:0,rudder:0,sheet:.55,auto:!0,boomAngle:0,side:1,jibAngle:0,awa:0,twa:0,aws:0,tws:0,alpha:0,drive:0,luff:0,gust:1},It=(Pt,oe)=>-n.heightAt(Pt,oe);e.visible=!1;function Ht(Pt,oe,ue){e.visible=!0;for(let de=0;de<400;de+=4)for(let ge=0;ge<360;ge+=15){const De=Pt+de*Math.sin(ge*Ye),We=oe-de*Math.cos(ge*Ye);if(It(De,We)>.8){Object.assign(B,{x:De,z:We,heading:ue,u:0,v:0,r:0});return}}}Ht(B.x,B.z,B.heading),e.visible=!1;const Xt=new Tt,At=new Tt,yt=new Tt,te=new Tt,fe=new G,Ce=new Ee;let Me=0;function Cn(Pt,oe){Me+=Pt;const ue=!oe;oe||={rudder:0,sheet:0};const de=B.heading*Ye;Xt.set(Math.sin(de),-Math.cos(de)),At.set(Math.cos(de),Math.sin(de));const ge=t.state,De=1+ge.gustiness*.25*(Math.sin(Me*.19+1.3)*.6+Math.sin(Me*.071+.4)*.4+Math.sin(Me*.43)*.2);B.gust=De,yt.copy(ge.dir).multiplyScalar(ge.U*De),B.tws=ge.U*De;const We=Xt.x*B.u+At.x*B.v,xt=Xt.y*B.u+At.y*B.v;te.set(yt.x-We,yt.y-xt),B.aws=te.length();const ht=-te.x,ut=-te.y;B.awa=Math.atan2(ht*At.x+ut*At.y,ht*Xt.x+ut*Xt.y)/Ye,B.twa=Math.atan2(-yt.x*At.x-yt.y*At.y,-yt.x*Xt.x-yt.y*Xt.y)/Ye;const Nt=B.awa>=0?-1:1;Nt!==B.side&&Math.abs(B.awa)>4&&Math.abs(B.awa)<176&&(B.side=Nt),Math.abs(B.awa)>=176&&Math.random()<Pt*.4&&(B.side=Nt);const Ft=Math.abs(B.awa);oe.sheet&&(B.auto=!1,B.sheet=Je.clamp(B.sheet+oe.sheet*Pt*.35,0,1));const Zt=ue?88:B.auto?Je.clamp(Ft-17,4,85):4+B.sheet*81,Et=Math.min(Ft,88),D=Math.min(Zt,Et);B.boomAngle+=(D-B.boomAngle)*Math.min(1,Pt*2.5),B.alpha=Ft-B.boomAngle,B.luff=Je.clamp(1-B.alpha/6,0,1);const{CL:j,CD:rt}=Wv(B.alpha),lt=Math.cos(B.heel)**2,nt=.5*Vv*B.aws*B.aws*Gs.sail*lt,St=te.clone().normalize(),wt=B.boomAngle*Ye,qt=new Tt(-Xt.x*Math.cos(wt)+At.x*B.side*Math.sin(wt),-Xt.y*Math.cos(wt)+At.y*B.side*Math.sin(wt)),it=new Tt(-qt.y,qt.x);it.dot(St)<0&&it.negate();const bt=new Tt(-St.y,St.x);bt.dot(it)<0&&bt.negate();const Lt=nt*(j*bt.x+rt*St.x),Ot=nt*(j*bt.y+rt*St.y),ne=ue?0:Lt*Xt.x+Ot*Xt.y,le=ue?0:Lt*At.x+Ot*At.y;B.drive=ne;const we=Gs.mass+Gs.crew,pe=B.u,se=Math.sign(pe)*(28*pe*pe+6*Math.abs(pe)+260*Math.max(0,Math.abs(pe)-2.6*.85)**2),Fe=B.v*(260+520*Math.min(Math.abs(pe),3))+120*B.v*Math.abs(B.v);B.u+=(ne-se)/(we*1.1)*Pt,B.v+=(le-Fe)/(we*1.6)*Pt;const Te=Je.clamp(le*Gs.ceHeight/3400,-.55,.55);B.heel+=(Te-B.heel)*Math.min(1,Pt*1.5),B.rudder+=(Je.clamp(oe.rudder,-1,1)-B.rudder)*Math.min(1,Pt*4);const pn=B.rudder*32*Ye,fi=Math.abs(B.u)+.15,_n=Math.sign(B.awa)*Math.abs(B.heel)*.06*Math.min(1,Math.abs(B.u)),Ji=Math.abs(B.awa)<30?-Math.sign(B.awa)*(30-Math.abs(B.awa))/30*.12:0,ze=Math.sign(B.u||1)*fi*Math.tan(pn)/1.9+_n*fi+(ue?0:Ji);B.r+=(ze-B.r)*Math.min(1,Pt*2.2),B.heading=(B.heading+B.r/Ye*Pt+360)%360;const on=B.heading*Ye,hn=Math.sin(on),Xe=-Math.cos(on);let rn=B.x+(hn*B.u+Math.cos(on)*B.v)*Pt,Qi=B.z+(Xe*B.u+Math.sin(on)*B.v)*Pt;It(rn+hn*2.3*Math.sign(B.u||1),Qi+Xe*2.3*Math.sign(B.u||1))<.35&&(rn=B.x,Qi=B.z,B.u*=-.15,B.v*=.3),B.x=rn,B.z=Qi;const di=t.heightAt(B.x,B.z),ef=t.heightAt(B.x+hn*1.8,B.z+Xe*1.8)-t.heightAt(B.x-hn*1.8,B.z-Xe*1.8);B.y+=(di-B.y)*Math.min(1,Pt*3),B.pitch+=(Math.atan2(ef,3.6)-B.pitch)*Math.min(1,Pt*2.5),e.position.set(B.x,B.y,B.z),e.rotation.order="YXZ",e.rotation.set(0,Math.PI/2-on,0),i.rotation.set(B.heel,0,B.pitch),tt.rotation.y=B.side*B.boomAngle*Ye;const nf=Math.max(7,B.boomAngle*.78);Rt.rotation.y=B.side*nf*Ye;const ml=B.luff,gl=Math.min(1,B.aws/4)*(1-B.luff),vl=5+12*B.boomAngle/85;Iu(V,B.side,B.luff>.9?.025:.1,vl,ml,gl,Me),Iu(Rt,B.side,B.luff>.9?.025:.11,vl*.8,ml,gl,Me+.3),mt.rotation.y=pn,gt.rotation.y=Math.PI-B.awa*Ye,i.updateMatrixWorld(!0),Ce.copy(i.matrixWorld).invert();const Jo=(pi,of,rf,af)=>fe.set(of,rf,af).applyMatrix4(pi.matrixWorld).applyMatrix4(Ce).toArray(),xl=Jo(tt,-k+.12,-.08,0);y(N[0],xl,[Dt[0],Dt[1]+.02,-.015],.006),y(N[1],xl,[Dt[0],Dt[1]+.02,.015],.006),y(C,Jo(tt,-.62,-.03,0),[z+.02,.55,0],.007);const sa=Rt.userData.geo.attributes.position.array,oa=Rt.userData.nu,_l=Jo(Rt,sa[oa*3],sa[oa*3+1],sa[oa*3+2]),sf=[.05,P+.03,B.side*(rs(oi(.05),P)-.08)];y(Z,_l,sf,.005);const Ml=[.05,P+.03,-B.side*(rs(oi(.05),P)-.08)];y(st,_l,[Ml[0]-.3,A+.02,Ml[2]*.7],.005);const ra=Jo(Ct,1.1,0,0),yl=[ra[0]-.15,ra[1]+.32,-B.side*.62];if(y(jt,ra,yl,.007),Kt.position.set(...yl),Bt.uniforms.speed.value=Math.hypot(B.u,B.v),Qt.position.y=-B.y+.012,!kt&&e.parent&&e.parent.traverse(pi=>{pi.isDirectionalLight&&(kt=pi),pi.isHemisphereLight&&(ae=pi)}),kt){const pi=Bt.uniforms.light.value;pi.copy(kt.color).multiplyScalar(kt.intensity*.22),ae&&pi.add(Tn.copy(ae.color).multiplyScalar(ae.intensity*.5))}}const Tn=new zt,Ci=new G;function Ae(Pt,oe,ue){if(e.updateMatrixWorld(!0),ue){const ge=(B.heading+oe.heading)*Ye;Pt.position.set(B.x-Math.sin(ge)*11,B.y+3.4,B.z+Math.cos(ge)*11),Pt.rotation.set(0,0,0,"YXZ"),Pt.rotation.y=-ge,Pt.rotation.x=(oe.pitch-9)*Ye;return}const de=-B.side;Ci.set(-1.5,1.12,de*.72),i.localToWorld(Ci),Pt.position.copy(Ci),Pt.rotation.set(0,0,0,"YXZ"),Pt.rotation.y=-(B.heading+oe.heading)*Ye,Pt.rotation.x=(oe.pitch+B.pitch/Ye*.6)*Ye,Pt.rotation.z=-B.heel*.8}return{group:e,update:Cn,eye:Ae,launch:Ht,state:B}}function Br(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,c=new Se;let l=0;for(let h=0;h<n.length;++h){const f=n[h];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const f=[];for(let p=0;p<n.length;++p){const u=n[p].index;for(let v=0;v<u.count;++v)f.push(u.getX(v)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(const h in o){const f=Uu(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in r){const f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){const u=[];for(let g=0;g<r[h].length;++g)u.push(r[h][g][p]);const v=Uu(u);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function Uu(n){let t,e,i,s=-1,o=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Ve(r,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let p=0,u=h.count;p<u;p++)for(let v=0;v<e;v++){const g=h.getComponent(p,v);a.setComponent(p+f,v,g)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const _o=new G;function On(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;_o.copy(t),_o[i]=0,_o.normalize();const l=.5*r/(r+a),h=1-_o.angleTo(n)/c;return Math.sign(_o[e])===1?h*l:a/(r+a)+l+l*(1-h)}class eo extends Oe{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new G,l=new G,h=new G(t,e,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,v=f.length/6,g=new G,d=.5/r;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*o,f[m+1]=h.y*Math.sign(c.y)+l.y*o,f[m+2]=h.z*Math.sign(c.z)+l.z*o,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/v)){case 0:g.set(1,0,0),u[M+0]=On(g,l,"z","y",o,i),u[M+1]=1-On(g,l,"y","z",o,e);break;case 1:g.set(-1,0,0),u[M+0]=1-On(g,l,"z","y",o,i),u[M+1]=1-On(g,l,"y","z",o,e);break;case 2:g.set(0,1,0),u[M+0]=1-On(g,l,"x","z",o,t),u[M+1]=On(g,l,"z","x",o,i);break;case 3:g.set(0,-1,0),u[M+0]=1-On(g,l,"x","z",o,t),u[M+1]=1-On(g,l,"z","x",o,i);break;case 4:g.set(0,0,1),u[M+0]=1-On(g,l,"x","y",o,t),u[M+1]=1-On(g,l,"y","x",o,e);break;case 5:g.set(0,0,-1),u[M+0]=On(g,l,"x","y",o,t),u[M+1]=1-On(g,l,"y","x",o,e);break}}static fromJSON(t){return new eo(t.width,t.height,t.depth,t.segments,t.radius)}}const Ms=Math.PI/180,bn=n=>[Math.sin(n*Ms),-Math.cos(n*Ms)],So=n=>Math.PI/2-n*Ms;function jv(n,t,[[e,i],[s,o]]){const r=s-e,a=o-i,c=Math.max(0,Math.min(1,((n-e)*r+(t-i)*a)/(r*r+a*a)));return Math.hypot(n-e-c*r,t-i-c*a)}function Ko(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function $v(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Tr=(n,t,e)=>Math.min(1,Math.max(0,(e-n)/(t-n)));function Po(n,t,e,i){const s=[],o=[];for(let a=0;a<=e;a++)for(let c=0;c<=t;c++){const l=n(c/t,a/e);s.push(l.x,l.y,l.z)}for(let a=0;a<e;a++)for(let c=0;c<t;c++){const l=a*(t+1)+c,h=l+1,f=l+t+1,p=f+1;o.push(l,h,p,l,p,f)}const r=new Se;if(r.setAttribute("position",new Gt(s,3)),r.setIndex(o),r.computeVertexNormals(),i){const[a,c,l]=i,h=Math.round(c*e)*(t+1)+Math.round(a*t);if(new G().fromBufferAttribute(r.attributes.normal,h).dot(l)<0){for(let p=0;p<o.length;p+=3)[o[p+1],o[p+2]]=[o[p+2],o[p+1]];r.setIndex(o),r.computeVertexNormals()}}return r}const Eo={L:2.5};function Xh(n){return n<.5?.68*(.8+.2*Math.sin(Math.PI*n)):.68*(1-.5*Math.pow((n-.5)/.5,1.8))}const kr=n=>.44+.1*n*n,Kv=n=>.035*(1-n)*(1-n)+.22*Math.pow(Math.max(0,(n-.55)/.45),2);function Mi(n,t,e=new G){const i=Xh(n),s=kr(n),o=Kv(n),r=Math.abs(t);return e.set((n-.5)*Eo.L,o+(s-o)*Math.pow(r,2.4),i*t*(1+.04*(1-r)))}function Zv(n){const t=document.createElement("canvas");t.width=1024,t.height=256;const e=t.getContext("2d");e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font="italic 400 150px 'Segoe Script', 'Brush Script MT', 'Snell Roundhand', 'Apple Chancery', cursive",e.fillText(n,512,132);const i=new Jr(t);return i.colorSpace=Ze,i.anisotropy=4,i}function Jv(){const n=new Le;n.name="Louisette";const t=Po((_,b)=>Mi(_,b*2-1),36,24,[.5,1,new G(0,0,1)]),e=new ye({color:1784362,roughness:.5,side:ci}),i=new ye({color:4940885,roughness:.75,side:ln});n.add(new Vt(t,e),new Vt(t,i));for(const _ of[0,1]){const b=[];for(let y=0;y<=24;y++)b.push(Mi(_,y/12-1));const w=[],T=new G((_-.5)*Eo.L,kr(_),0);for(let y=0;y<24;y++)w.push(...T.toArray(),...b[y].toArray(),...b[y+1].toArray());const E=new Se;E.setAttribute("position",new Gt(w,3)),E.computeVertexNormals(),n.add(new Vt(E,new ye({color:1916204,roughness:.55,side:Ne})))}const s=Po((_,b)=>{const w=Mi(.08+_*.78,(b*2-1)*.5);return w.y+=.025,w},20,6,[.5,.5,new G(0,1,0)]),o=document.createElement("canvas");o.width=64,o.height=256;const r=o.getContext("2d");r.fillStyle="#5d7867",r.fillRect(0,0,64,256),r.fillStyle="#34483b";for(let _=4;_<256;_+=16)r.fillRect(0,_,64,4);const a=new Jr(o);a.colorSpace=Ze,a.wrapS=a.wrapT=Gn,a.repeat.set(1,3);const c=[];for(let _=0;_<=6;_++)for(let b=0;b<=20;b++)c.push(_/6,b/20);s.setAttribute("uv",new Gt(c,2)),n.add(new Vt(s,new ye({color:16777215,map:a,roughness:.8})));const l=new ye({color:5796451,roughness:.7}),h=(_,b,w,T,E)=>{const y=new eo((b-_)*Eo.L,T,w,3,.04),S=new Vt(y,l);S.position.set(((_+b)/2-.5)*Eo.L,E-T/2,0),n.add(S)};h(.02,.2,.84,.09,kr(.1)-.05),h(.4,.55,.44,.17,.26);const f=new ye({color:10254930,roughness:.6}),p=new Vt(new Oe(.2,.03,2*Xh(.68)-.04),f);p.position.set((.68-.5)*Eo.L,kr(.68)-.05,0),n.add(p);const u=[];for(let _=0;_<=40;_++)u.push(Mi(_/40,.86).add(new G(0,0,.022)));for(let _=40;_>=0;_--)u.push(Mi(_/40,-.86).add(new G(0,0,-.022)));const v=new Vt(new to(new ui(u,!0),160,.014,6,!0),new ye({color:2635052,roughness:.9}));n.add(v);const g=[];for(let _=0;_<=40;_++)g.push(Mi(_/40,1));for(let _=40;_>=0;_--)g.push(Mi(_/40,-1));n.add(new Vt(new to(new ui(g,!0),160,.02,6,!0),e));const d=Zv("Louisette"),m=new ye({map:d,emissive:16777215,emissiveMap:d,emissiveIntensity:.22,transparent:!0,alphaTest:.35,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2});for(const _ of[1,-1]){const b=Po((T,E)=>{const y=.1+.42*(_>0?T:1-T),S=_*(.66+.2*E),A=Mi(y,S),P=Mi(y,S*1.01);return A.add(new G(0,0,_*.006)).add(P.sub(A).multiplyScalar(0))},24,4,[.5,.5,new G(0,0,_)]),w=[];for(let T=0;T<=4;T++)for(let E=0;E<=24;E++)w.push(E/24,T/4);b.setAttribute("uv",new Gt(w,2)),n.add(new Vt(b,m))}const M=new ye({color:12041150,roughness:.35,metalness:.7}),x=new ye({color:2106150,roughness:.6});for(const _ of[-.18,.2]){const b=new Le,w=new Vt(new Qe(.018,.018,1.6,8),M);w.rotation.z=Math.PI/2;const T=new Vt(new eo(.5,.012,.14,2,.006),x);T.position.x=1;const E=new Vt(new Qe(.022,.022,.14,8),x);E.rotation.z=Math.PI/2,E.position.x=-.78,b.add(w,T,E),b.position.set(.05,.33,_),b.rotation.y=_*.12,b.rotation.x=_>0?.25:-.2,n.add(b)}return n}function Fu(n){const t=new Le,e=new ye({color:15855852,roughness:.4}),i=new ye({color:n,roughness:.35}),s=new ye({color:2829616,roughness:.7});for(const a of[-.48,.48]){const c=Po((h,f)=>{const p=f*Math.PI*2,u=(h-.5)*2.6,v=h>.7?1-Math.pow((h-.7)/.3,2)*.75:h<.08?.75+.25*Math.sin(h/.08*Math.PI/2):1,g=.2*v,d=.24*v;return new G(u,.03+Math.sin(p)*g+(h>.7?.14*Math.pow((h-.7)/.3,2):0),Math.cos(p)*d)},20,10,[.5,.25,new G(0,1,0)]),l=new Vt(c,e);l.position.z=a,t.add(l)}const o=Po((a,c)=>{const l=(a-.5)*2.25,h=(c-.5)*2,f=.72*(1-.35*Math.pow(Math.max(0,a-.65)/.35,2)),p=Math.pow(Math.abs(h),6);return new G(l,.26+.16*p+.04*Math.pow(Math.abs(a-.5)*2,4),h*f)},16,12,[.5,.5,new G(0,1,0)]);t.add(new Vt(o,new ye({color:n,roughness:.35,side:Ne})));const r=new Vt(new qi(.5,16,7,0,Math.PI*2,0,Math.PI/2),i);r.scale.set(.75,.45,1.35),r.position.set(.75,.27,0),t.add(r);for(const a of[-.32,.32]){const c=new Vt(new eo(.46,.08,.46,2,.035),i);c.position.set(-.3,.42,a);const l=new Vt(new Qe(.27,.25,.4,12,1,!0,Math.PI*.62,Math.PI*.76),new ye({color:n,roughness:.35,side:Ne}));l.position.set(-.3,.64,a),l.rotation.z=.2,t.add(c,l);const h=new Vt(new Oe(.16,.05,.12),s);h.position.set(.3,.36,a),t.add(h)}return t}function Qv(n,t,e,i){const s=new Le,o=new ye({color:10326916,roughness:.85}),r=new ye({color:5129272,roughness:.9}),a=new ye({color:12830665,roughness:.35,metalness:.65}),c=Ko(31),l=[],h=(g,d,m,M)=>{const x=new Oe(M,.035,m);x.translate(g,0,d),l.push(x)};for(let g=0;g<n;g+=.15)h(g+.07,0,t,.14);for(let g=n;g<n+e;g+=.15)h(g+.07,-3.9/2,i,.14);const f=Br(l),p=new Float32Array(f.attributes.position.count*3);for(let g=0,d=f.attributes.position.count;g<d;g+=24){const m=.85+.25*c();for(let M=0;M<24&&g+M<d;M++)p.set([m,m*(.98+.03*c()),m*.97],(g+M)*3)}f.setAttribute("color",new Ve(p,3)),o.vertexColors=!0,s.add(new Vt(f,o));const u=[];for(const g of[-t/2+.08,t/2-.08]){const d=new Oe(n+e,.18,.08);d.translate((n+e)/2,-.11,g),u.push(d)}for(let g=1;g<=n+e;g+=2.5)for(const d of[-t/2-.05,t/2+.05]){const m=new Qe(.09,.1,3,8);m.translate(g,-1.5,d),u.push(m)}for(let g=n+.5;g<n+e;g+=2){const d=new Qe(.09,.1,3,8);d.translate(g,-1.5,-i+t/2-.05),u.push(d)}s.add(new Vt(Br(u),r));const v=[];for(const g of[-t/2,t/2]){for(let d=.05;d<=n+.01;d+=1.5){const m=new Qe(.022,.022,1,8);m.translate(d,.5,g),v.push(m)}for(const d of[.33,.66,.98]){const m=new Qe(.018,.018,n,8);m.rotateZ(Math.PI/2),m.translate(n/2,d,g),v.push(m)}}return s.add(new Vt(Br(v),a)),s}function tx(n,t,e){const i=new Le,s=new eo(.49,.4,.49,1,.05),o=[];for(let p=0;p<Math.round(n/.5);p++)for(let u=0;u<Math.round(t/.5);u++)o.push([p*.5+.25,(u-(t/.5-1)/2)*.5]);const r=Math.round(n/.5)*.5;for(let p=0;p<Math.round(t/.5);p++)for(let u=1;u<=Math.round(e/.5);u++)o.push([r-t+p*.5+.25,t/2+(u-.5)*.5]);const a=new ye({color:1316375,roughness:.55}),c=new ko(s,a,o.length),l=new Ee,h=Ko(5);o.forEach(([p,u],v)=>c.setMatrixAt(v,l.makeTranslation(p,-.02+.015*h(),u))),i.add(c);const f=new ye({color:9277846,roughness:.4,metalness:.5});for(let p=2;p<n;p+=4)for(const u of[-t/2+.15,t/2-.15]){const v=new Vt(new Oe(.22,.06,.06),f);v.position.set(p,.22,u),i.add(v)}return i}function ex(n){const t=new Le,e=new ye({color:11120049,roughness:.35,metalness:.65}),i=[],s=new Qe(.045,.045,n,12);s.rotateZ(Math.PI/2),s.translate(n/2,.32,0),i.push(s);for(const r of[.15,n*.45]){const a=new Qe(.03,.03,.34,8);a.translate(r,.16,0),i.push(a)}const o=new Oe(.25,.02,.25);return o.translate(.15,.01,0),i.push(o),t.add(new Vt(Br(i),e)),t}function nx(){const n=document.createElement("canvas");n.width=256,n.height=64;const t=n.getContext("2d"),e=Ko(77);for(let s=0;s<4;s++){if(t.save(),t.translate(32+s*64,32),t.fillStyle="#e6e6e6",t.beginPath(),s%2===0)for(let o=0;o<=10;o++){const r=-Math.PI/2+o/10*Math.PI*2,a=o%2===0?27:13+4*e();t.lineTo(Math.cos(r)*a,Math.sin(r)*a*.95)}else for(let o=0;o<=24;o++){const r=o/24*Math.PI*2,a=s===1?1+.12*Math.sin(r*7):1;t.lineTo(Math.cos(r)*14*a,Math.sin(r)*27*a)}t.fill(),t.strokeStyle="rgba(90,70,50,.7)",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,26),t.lineTo(0,-24),t.stroke(),t.restore()}const i=new Jr(n);return i.colorSpace=Ze,i}function ix(n,t,e){const i=new si(1,1);i.rotateX(-Math.PI/2);const s=nx(),o=new Le,r=[],a=Ko(123),c=[[.52,.3,.12],[.62,.38,.14],[.45,.27,.14],[.7,.5,.2],[.38,.22,.1],[.58,.26,.1]];for(let l=0;l<4;l++){const h=i.clone(),f=h.attributes.uv;for(let b=0;b<f.count;b++)f.setX(b,(l+f.getX(b))/4);const p=new ye({map:s,alphaTest:.5,side:Ne,roughness:.85}),u=new ko(h,p,Math.ceil(e/4));let v=0;const g=new Ee,d=new Ai,m=new jn,M=new G,x=new G,_=new zt;for(const{x:b,z:w,heading:T,radius:E,spread:y}of t){const S=Math.ceil(e/4/t.length);let A=0;for(let P=0;P<S&&A<S*6;A++){const z=(T+(a()*2-1)*y)*Ms,O=1+Math.pow(a(),.7)*E,I=b+Math.sin(z)*O,U=w-Math.cos(z)*O,L=n.heightAt(I,U);if(L<.12)continue;M.set(I,L+.045+.05*a(),U),m.set((a()-.5)*.6,a()*6.28,(a()-.5)*.6),d.setFromEuler(m);const F=.09+.08*a();x.set(F,1,F*(.8+.4*a())),u.setMatrixAt(v,g.compose(M,d,x));const H=c[Math.floor(a()*c.length)];_.setRGB(H[0],H[1],H[2]).multiplyScalar(.8+.4*a()),u.setColorAt(v,_),v++,P++}}u.count=v,u.userData.total=v,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.computeBoundingSphere(),o.add(u),r.push(u)}return{group:o,meshes:r}}const Nu=40,zu=10,sx=`
  attribute vec4 rp;      // partie (0 tige, 1 feuille, 2 plumet), hauteur d'attache, azimut, longueur
  attribute vec4 reed;    // x, z, y du pied, hauteur
  attribute vec4 rshape;  // azimut de l'inclinaison, inclinaison, graine, épaisseur
  uniform float time, windForce, screenH, plumeAmount, lod, lodDist;
  uniform vec2 windDir;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  vec3 stemAt(float t, vec3 base, float H, vec2 bend) {
    return base + vec3(bend.x * t * t * H, t * H * (1. - .12 * dot(bend, bend)), bend.y * t * t * H);
  }
  void main() {
    vec3 base = vec3(reed.x, reed.z, reed.y);
    float H = reed.w;
    float seed = rshape.z;
    float gust = .6 + .4 * sin(time * 1.3 + base.x * .21 + base.z * .17 + seed * 6.28) * sin(time * .37 + seed * 3.);
    vec2 lean = vec2(cos(rshape.x), sin(rshape.x)) * rshape.y;
    vec2 bend = lean + windDir * windForce * gust * .32;
    vec3 toCam = cameraPosition - base;
    vec3 side = normalize(vec3(toCam.z, 0., -toCam.x) + 1e-4);
    // Taille d'un pixel à cette distance : une tige plus fine qu'un pixel est élargie et rendue partiellement couvrante.
    float pix = 2. * length(toCam) / (projectionMatrix[1][1] * screenH);
    vec3 p;
    float part = rp.x;
    vec3 n = normalize(vec3(toCam.x, 0., toCam.z));
    if (part < .5) {
      float t = position.y;
      float w = rshape.w * (1. - .55 * t), we = max(w, pix);
      vCov = w / we;
      p = stemAt(t, base, H, bend) + side * position.x * we;
      vT = t;
    } else if (part < 1.5) {
      // Feuille rubanée : part de la tige, s'écarte puis retombe ; elle se couche dans le vent.
      float s = position.y;
      vec3 a = stemAt(rp.y, base, H, bend);
      vec2 d = normalize(vec2(cos(rp.z), sin(rp.z)) + windDir * windForce * gust * .6);
      float L = rp.w * H * 1.25;
      // Le limbe vrille : à moitié dressé, il se voit aussi de côté et pas seulement de dessus.
      vec3 across = vec3(-d.y, .4, d.x);
      float w = .034 * (1. - s * .8) * (.6 + .6 * sin(s * 3.14)), we = max(w, pix);
      vCov = w / we;
      p = a + vec3(d.x, 0., d.y) * s * L + vec3(0., (.5 * s - 1.05 * s * s) * L, 0.)
        + normalize(across) * position.x * we;
      n = normalize(vec3(0., 1., 0.) + vec3(d.x, 0., d.y) * (.9 * s - .3));
      vT = rp.y + s * .1;
    } else {
      // Plumet : deux cartes croisées en haut de la tige, penchées comme la tige.
      float t = position.y;
      vec3 top = stemAt(.86 + .2 * t, base, H, bend * 1.15);
      // rp.w = 1 : carte unique tournée vers la caméra (roseaux lointains).
      vec3 o3 = rp.w > .5 ? side : vec3(cos(rp.z), 0., sin(rp.z));
      float w = .09 * H * (.4 + .6 * sin(t * 3.14)), we = max(w, pix);
      vCov = w / we;
      p = top + o3 * position.x * we;
      vT = .9 + .1 * t;
    }
    // Deux niveaux de détail : le maillage complet près de la caméra, une tige et un plumet au-delà de lodDist.
    // Les triangles de l'autre niveau, et les plumets hors saison, sont réduits à un point que la carte ne dessine pas.
    float dc = length(toCam.xz);
    if ((lod < .5 ? dc > lodDist : dc <= lodDist) || (part > 1.5 && plumeAmount < .05)) p = base;
    vU = position.x;
    vPart = part;
    vSeed = seed;
    vWorld = p;
    vNormal = n;
    vec4 mvPosition = viewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,ox=`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dry, plumeAmount;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  void main() {
    #include <logdepthbuf_fragment>
    float s = vSeed;
    // Chaque tige sèche à son rythme ; quelques vieilles tiges sèches restent au printemps.
    float r = fract(s * 7.31);
    float d = clamp(dry + (r - .5) * .3 + step(.9, r) * .6 * (1. - dry), 0., 1.);
    vec3 green = mix(vec3(.07, .15, .045), vec3(.15, .25, .07), fract(s * 3.7));
    vec3 straw = mix(vec3(.42, .34, .2), vec3(.58, .48, .3), fract(s * 5.3));
    vec3 col = mix(green, straw, d) * mix(.55, 1., smoothstep(.0, .5, vT));
    if (vPart > 1.5) {
      // Plumet plumeux : bords effilochés, pourpre-brun en fin d'été, beige grisé en hiver.
      float edge = 1. - abs(vU) * 2.;
      float fluff = h21(floor(vec2(vU * 40., vT * 160.)) + s * 50.);
      if (plumeAmount < .05 || edge * (.6 + .6 * fluff) < .35) discard;
      col = mix(vec3(.24, .16, .15), vec3(.44, .37, .3), d);
    }
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormal);
    if (dot(N, V) < 0.) N = -N;
    float NL = max(0., dot(N, sunDir) * .7 + .3);
    float back = pow(max(0., dot(-V, sunDir)), 3.) * .55;
    float ao = mix(.35, 1., smoothstep(0., .45, vT));
    // Tige ronde et feuille à nervure : bords plus sombres que le milieu.
    float round = vPart > 1.5 ? 1. : 1. - .45 * vU * vU * 4.;
    // Une touffe dense s'ombre elle-même : la lumière du ciel n'arrive qu'en partie.
    vec3 light = sunColor * (NL * .55 + back) + skyLight * .6;
    gl_FragColor = vec4(col * light * ao * round, clamp(vCov, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function rx(n){const t=[],e=[],i=[],s=(r,a,c,l)=>i.push(r,a,l,r,l,c);if(n)t.push(-.5,0,0,.5,0,0,-.5,1,0,.5,1,0),e.push(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),s(0,1,2,3),t.push(-.5,0,0,.5,0,0,-.5,1,0,.5,1,0),e.push(2,0,0,1,2,0,0,1,2,0,0,1,2,0,0,1),s(4,5,6,7);else{for(let r=0;r<=3;r++)t.push(-.5,r/3,0,.5,r/3,0),e.push(0,0,0,0,0,0,0,0);for(let r=0;r<3;r++)s(r*2,r*2+1,r*2+2,r*2+3);for(const[r,a,c]of[[.28,0,.26],[.42,2.4,.25],[.56,4.3,.22],[.7,1.1,.17]]){const l=t.length/3;for(let h=0;h<=2;h++)t.push(-.5,h/2,0,.5,h/2,0),e.push(1,r,a,c,1,r,a,c);for(let h=0;h<2;h++)s(l+h*2,l+h*2+1,l+h*2+2,l+h*2+3)}for(const r of[0,1.5708]){const a=t.length/3;for(let c=0;c<=1;c++)t.push(-.5,c,0,.5,c,0),e.push(2,0,r,0,2,0,r,0);s(a,a+1,a+2,a+3)}}const o=new _s;return o.setAttribute("position",new Gt(t,3)),o.setAttribute("rp",new Gt(e,4)),o.setIndex(i),o}function ax(n,t,e,{clumps:i,avoid:s}){const o=e?6e3:18e3,r=n.meta.lake,a=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],c=(F,H)=>{const Y=Math.sin(F*.061+Math.sin(H*.043)*2.1)*Math.sin(H*.057-F*.019+1.3);return Math.max(0,Y-.25)/.75},l=(F,H)=>{let Y=.02*c(F,H);for(const K of a)Y+=K.w*Math.exp(-((F-K.x)**2+(H-K.z)**2)/(2*K.r*K.r))*(.35+.65*c(F*2.3,H*2.3));return Y},h=(F,H,[Y,K,ot,gt,Mt])=>{const tt=(Math.atan2(F-Y,-(H-K))/Ms+360)%360;return Math.hypot(F-Y,H-K)<Mt&&tt>ot&&tt<gt},f=(F,H,Y)=>s.some(K=>Y&&K.shoreOnly?!1:K.wedge?h(F,H,K.wedge):K.seg?jv(F,H,K.seg)<K.r:Math.hypot(F-K.x,H-K.z)<K.r),p=Ko(2024),u=new Float32Array(o*4),v=new Float32Array(o*4);let g=0;const d=(F,H,Y,K)=>{const ot=Math.max(-1.2,n.heightAt(F,H));K&&ot<0&&(Y-=ot),u.set([F,H,ot-.05,Y],g*4),v.set([p()*6.28,.03+.12*p()*p(),p(),.011+.007*p()],g*4),g++};for(const F of i)for(let H=0;H<F.n&&g<o;H++){const Y=p()*6.283,K=F.r*Math.sqrt(p()),ot=F.x+Math.cos(Y)*K,gt=F.z+Math.sin(Y)*K;f(ot,gt,!0)||d(ot,gt,F.h[0]+(F.h[1]-F.h[0])*p(),!0)}const m=[r.outline,...r.islands||[]],M=[];let x=0;for(const F of m)for(let H=0;H<F.length;H++){const[Y,K]=F[H],[ot,gt]=F[(H+1)%F.length],Mt=Math.hypot(ot-Y,gt-K),tt=Math.max(1,Math.round(Mt/.5));for(let k=0;k<tt;k++){const q=Y+(ot-Y)*k/tt,$=K+(gt-K)*k/tt,Q=l(q,$);M.push([q,$,(ot-Y)/Mt,(gt-K)/Mt,Q]),x+=Q}}const _=(o-g)/x;for(const[F,H,Y,K,ot]of M){let gt=ot*_;gt=Math.floor(gt)+(p()<gt%1?1:0);for(let Mt=0;Mt<gt&&g<o;Mt++){const tt=-3.2+4.2*Math.pow(p(),.8),k=(p()-.5)*.5;let q=-K,$=Y;t(F+q,H+$)<t(F-q,H-$)&&(q=-q,$=-$);const Q=F+q*tt+Y*k,J=H+$*tt+K*k,at=t(Q,J);at<-3.4||at>1.3||f(Q,J)||d(Q,J,1.5+1*p()*(at<0?1:.8))}}const b=co.merge([Yt.fog,{time:{value:0},windForce:{value:.3},windDir:{value:new Tt(1,0)},sunDir:{value:new G(0,1,0)},sunColor:{value:new zt},skyLight:{value:new zt},dry:{value:0},plumeAmount:{value:1},screenH:{value:900},lod:{value:0},lodDist:{value:Nu}}]),w=F=>new Ge({uniforms:{...b,lod:{value:F}},vertexShader:sx,fragmentShader:ox,side:Ne,fog:!0,alphaToCoverage:!0}),T=(F,H,Y,K)=>{const ot=rx(F);ot.setAttribute("reed",new Rn(H,4).setUsage(F?Gr:gs)),ot.setAttribute("rshape",new Rn(Y,4).setUsage(F?Gr:gs)),ot.instanceCount=K,ot.boundingSphere=new ii(new G,1e5);const gt=new Vt(ot,w(F?1:0));return gt.frustumCulled=!1,gt},E=T(!0,u.slice(0,g*4),v.slice(0,g*4),g);E.name="roseaux-loin";const y=new Float32Array(Math.max(4,g*4)),S=new Float32Array(Math.max(4,g*4)),A=T(!1,y,S,0);A.name="roseaux-pres";const P=new Le;P.name="roseaux",P.add(E,A);const z=new G,O=new G(1e9,0,1e9);let I=!1;E.onBeforeRender=(F,H,Y)=>{Y.getWorldPosition(z),I=!0};const U=(Nu+zu)**2;function L(){if(!I||Math.hypot(z.x-O.x,z.z-O.z)<zu*.5)return;O.copy(z);let F=0;for(let Y=0;Y<g;Y++){const K=u[Y*4]-z.x,ot=u[Y*4+1]-z.z;if(!(K*K+ot*ot>U)){for(let gt=0;gt<4;gt++)y[F*4+gt]=u[Y*4+gt],S[F*4+gt]=v[Y*4+gt];F++}}const H=A.geometry;H.attributes.reed.needsUpdate=!0,H.attributes.rshape.needsUpdate=!0,H.instanceCount=F}return{mesh:P,uniforms:b,count:g,select:L,near:A,far:E}}function Ou(n,t,e,i,s){const[o,r]=bn(i);for(let a=0;a<60;a+=.25)if(-n.heightAt(t+o*a,e+r*a)>=s)return[t+o*a,e+r*a,a];return[t,e,0]}function Bu(n,t,e,i,s,o,r,a){const[c,l]=bn(s),[h,f]=bn(s+90),p=(_,b)=>n.heightAt(e+c*_+h*b,i+l*_+f*b),u=p(o,0),v=p(-o,0),g=p(0,r),d=p(0,-r);t.position.set(e,Math.max((u+v+g+d)/4,-.05)+a,i),t.rotation.order="YZX",t.rotation.y=So(s),t.rotation.z=Math.atan2(u-v,2*o),t.rotation.x=-Math.atan2(g-d,2*r);const m=t.position.y-a;t.updateMatrixWorld(!0);const M=new ji().setFromObject(t);t.position.y+=m-.09-M.min.y;const x=cx(o,r);x.position.y=m+.05-t.position.y,t.add(x)}let Hs;function cx(n,t){if(!Hs){const s=new Uint8Array(16384);for(let o=0;o<64;o++)for(let r=0;r<64;r++){const a=(r+.5)/64*2-1,c=(o+.5)/64*2-1,l=Math.hypot(a,c),h=Math.pow(Math.max(0,1-l),1.6);s.set([0,0,0,Math.round(255*h)],(r+o*64)*4)}Hs=new ti(s,64,64),Hs.needsUpdate=!0,Hs.magFilter=Hs.minFilter=je}const e=new Vt(new si(1,1),new jo({map:Hs,transparent:!0,opacity:.85,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-4}));return e.name="ombre-contact",e.rotation.x=-Math.PI/2,e.scale.set(n*2.5,t*2.9,1),e.renderOrder=1,e}function lx(n,t,{low:e,shoreAt:i,orthoColor:s}){const o=new Le;o.name="objets";const r=[],a=[],c=[];{const g=Jv();g.name="Louisette",Bu(n,g,-697.9,-258.2,165,1.05,.6,-.03),o.add(g);const[d,m]=bn(110),M=[-697.9-d*2.5,-258.2-m*2.5];a.push({x:-697.9,z:-258.2,r:2.1},{seg:[M,[-697.9,-258.2]],r:1.5});const[x,_]=bn(70),b=Fu(13115706);b.name="pedalo-greve",Bu(n,b,M[0]+x*4.6,M[1]+_*4.6,30,1.1,.6,.17),o.add(b),a.push({x:b.position.x,z:b.position.z,r:2});const[w,T]=bn(140);c.push({x:M[0]+w*5.6,z:M[1]+T*5.6,r:1.5,n:260,h:[1.4,2.2]})}{const p=[13115706,3116862,15909913,14040106,2781112,15909913,11544639,3116862],[u,v]=bn(38.7);for(let g=0;g<p.length;g++){const d=(g-(p.length-1)/2)*1.7,m=-681+u*d-6*Math.sin(129*Ms),M=-279+v*d+6*Math.cos(129*Ms),[x,_]=Ou(n,m,M,129,.35),b=Fu(p[g]);b.name=`pedalo${g}`,b.position.set(x,0,_),b.rotation.y=So(309+(g%3-1)*3),o.add(b),r.push({obj:b,x,z:_,base:-.05,k:.9,phase:g}),a.push({x,z:_,r:2.2})}}{const p=[-557.4,261.1],u=10,[v,g]=bn(u),[d,m]=bn(u+90),M=7,x=Qv(15,1.6,2.8,5.5);x.name="ponton-amarrage";const _=p[0]+v*M,b=p[1]+g*M;x.position.set(_,.95,b),x.rotation.y=So(u),o.add(x),a.push({seg:[[_,b],[_+v*18,b+g*18]],r:1.4},{seg:[p,[_,b]],r:2}),c.push({x:_+d*2.6+v*3,z:b+m*2.6+g*3,r:1.8,n:320,h:[1.3,2.1]})}{const p=[-649,-321.5],u=112,[v,g]=bn(85),[d,m]=bn(-5),[M,x]=bn(u),_=p[0]+v*1.2+d*1.6,b=p[1]+g*1.2+m*1.6,[w,T,E]=Ou(n,_,b,u,.12),y=tx(20,2.5,8);y.name="ponton-flottant",y.position.set(w,0,T),y.rotation.y=So(u),o.add(y),r.push({obj:y,x:w+M*10,z:T+x*10,base:0,k:.35,phase:0}),a.push({seg:[[w,T],[w+M*21,T+x*21]],r:2},{seg:[p,[w,T]],r:2});const S=ex(Math.max(2.5,E+2.5)),[A,P]=[_-M*1.5+1.1*bn(u+90)[0],b-x*1.5+1.1*bn(u+90)[1]];S.position.set(A,Math.max(.15,n.heightAt(A,P)),P),S.rotation.y=So(u+8),o.add(S)}const l=ix(n,[{x:-557.4,z:261.1,heading:10,radius:8,spread:80},{x:-557.4,z:261.1,heading:10,radius:4,spread:70},{x:-649,z:-321.5,heading:110,radius:4,spread:80}],e?3e3:9e3);o.add(l.group);{const p=[-697.2,-452.3],[u,v]=bn(99);c.push({x:p[0]+u*6,z:p[1]+v*6,r:1.9,n:260,h:[1.1,1.8]}),a.push({wedge:[p[0],p[1],109,140,40],shoreOnly:!0})}const h=ax(n,i,e,{clumps:c,avoid:a});o.add(h.mesh),o.userData.where={};for(const p of o.children)p.name&&(o.userData.where[p.name]=[+p.position.x.toFixed(1),+p.position.z.toFixed(1)]);o.userData.reeds=h.count;function f(p,u,v,g){const d=h.uniforms;h.select(),d.time.value=u,d.screenH.value=innerHeight*Math.min(devicePixelRatio,2),d.sunDir.value.copy(v.sunDir),d.sunColor.value.copy(v.sunColor),d.skyLight.value.copy(v.skyLight),t?.state&&(d.windDir.value.copy(t.state.dir),d.windForce.value=Math.min(1.2,.1+t.state.U/7));const m=$v(g.month,g.day);d.dry.value=m<200?1-Tr(105,150,m)*.85:Tr(235,290,m),d.plumeAmount.value=m>=215||m<100?1:0;const M=m>=200?Tr(285,310,m):1-Tr(0,35,m);for(const x of l.meshes)x.count=Math.round(x.userData.total*M);l.group.visible=M>0;for(const x of r){const _=t.heightAt(x.x,x.z);x.obj.position.y=x.base+_*x.k+.01*Math.sin(u*1.1+x.phase)}}return{group:o,update:f}}const qh={lat:47.635,lon:6.1173},$e=Math.PI/180;function ku(n,t){const e=new Date(Date.UTC(n,t+1,0));return e.getUTCDate()-e.getUTCDay()}function Yh(n,t,e,i){const s=ku(n,2),o=ku(n,9);return t>2&&t<9||t===2&&(e>s||e===s&&i>=2)||t===9&&(e<o||e===o&&i<3)?2:1}function jh(n,t,e,i,{lat:s,lon:o}=qh){const r=i-Yh(n,t,e,i),c=(Date.UTC(n,t,e)/864e5+24405875e-1+r/24-2451545)/36525,l=(280.46646+c*(36000.76983+c*3032e-7))%360,h=357.52911+c*(35999.05029-1537e-7*c),f=.016708634-c*(42037e-9+1267e-10*c),p=Math.sin(h*$e)*(1.914602-c*(.004817+14e-6*c))+Math.sin(2*h*$e)*(.019993-101e-6*c)+Math.sin(3*h*$e)*289e-6,u=l+p-.00569-.00478*Math.sin((125.04-1934.136*c)*$e),v=23+(26+(21.448-c*(46.815+c*(59e-5-c*.001813)))/60)/60+.00256*Math.cos((125.04-1934.136*c)*$e),g=Math.asin(Math.sin(v*$e)*Math.sin(u*$e)),d=Math.tan(v*$e/2)**2,m=4/$e*(d*Math.sin(2*l*$e)-2*f*Math.sin(h*$e)+4*f*d*Math.sin(h*$e)*Math.cos(2*l*$e)-.5*d*d*Math.sin(4*l*$e)-1.25*f*f*Math.sin(2*h*$e)),x=((r*60+m+4*o)/4-180)*$e,_=s*$e,b=Math.sin(_)*Math.sin(g)+Math.cos(_)*Math.cos(g)*Math.cos(x),w=Math.asin(Math.max(-1,Math.min(1,b))),T=Math.atan2(Math.sin(x),Math.cos(x)*Math.sin(_)-Math.tan(g)*Math.cos(_))+Math.PI,E=Math.cos(w);return{elevation:w/$e,azimuth:T/$e,direction:{x:E*Math.sin(T),y:Math.sin(w),z:-E*Math.cos(T)}}}function ux(n,t,e){const i=o=>jh(n,t,e,o).elevation+.833,s=(o,r)=>{for(let a=0;a<40;a++){const c=(o+r)/2;i(o)<0==i(c)<0?o=c:r=c}return(o+r)/2};return{sunrise:s(2,13),sunset:s(13,23.5)}}const Jt=Math.PI/180,Bn=n=>(n%360+360)%360;function hx(n,t,e,i,{lat:s,lon:o}=qh){const r=i-Yh(n,t,e,i),a=Date.UTC(n,t,e)/864e5-Date.UTC(1999,11,31)/864e5+r/24,c=Bn(125.1228-.0529538083*a),l=5.1454,h=Bn(318.0634+.1643573223*a),f=60.2666,p=.0549,u=Bn(115.3654+13.0649929509*a),v=Bn(282.9404+470935e-10*a),g=Bn(356.047+.9856002585*a);let d=u+p/Jt*Math.sin(u*Jt)*(1+p*Math.cos(u*Jt));for(let R=0;R<5;R++)d=d-(d-p/Jt*Math.sin(d*Jt)-u)/(1-p*Math.cos(d*Jt));const m=f*(Math.cos(d*Jt)-p),M=f*Math.sqrt(1-p*p)*Math.sin(d*Jt),x=Math.atan2(M,m)/Jt,_=Math.hypot(m,M),b=_*(Math.cos(c*Jt)*Math.cos((x+h)*Jt)-Math.sin(c*Jt)*Math.sin((x+h)*Jt)*Math.cos(l*Jt)),w=_*(Math.sin(c*Jt)*Math.cos((x+h)*Jt)+Math.cos(c*Jt)*Math.sin((x+h)*Jt)*Math.cos(l*Jt)),T=_*Math.sin((x+h)*Jt)*Math.sin(l*Jt);let E=Math.atan2(w,b)/Jt,y=Math.atan2(T,Math.hypot(b,w))/Jt;const S=Bn(g+v),A=Bn(u+h+c),P=Bn(A-S),z=Bn(A-c);E+=-1.274*Math.sin((u-2*P)*Jt)+.658*Math.sin(2*P*Jt)-.186*Math.sin(g*Jt)-.059*Math.sin((2*u-2*P)*Jt)-.057*Math.sin((u-2*P+g)*Jt)+.053*Math.sin((u+2*P)*Jt)+.046*Math.sin((2*P-g)*Jt)+.041*Math.sin((u-g)*Jt)-.035*Math.sin(P*Jt),y+=-.173*Math.sin((z-2*P)*Jt)-.055*Math.sin((u-z-2*P)*Jt)-.046*Math.sin((u+z-2*P)*Jt);const O=23.4393-3563e-10*a,I=Math.cos(E*Jt)*Math.cos(y*Jt),U=Math.sin(E*Jt)*Math.cos(y*Jt)*Math.cos(O*Jt)-Math.sin(y*Jt)*Math.sin(O*Jt),L=Math.sin(E*Jt)*Math.cos(y*Jt)*Math.sin(O*Jt)+Math.sin(y*Jt)*Math.cos(O*Jt),F=Math.atan2(U,I)/Jt,H=Math.atan2(L,Math.hypot(I,U))/Jt,K=Bn(S+180)/15+r+o/15,ot=Bn(K*15-F),gt=Math.cos(ot*Jt)*Math.cos(H*Jt),Mt=Math.sin(ot*Jt)*Math.cos(H*Jt),tt=Math.sin(H*Jt),k=gt*Math.sin(s*Jt)-tt*Math.cos(s*Jt),q=gt*Math.cos(s*Jt)+tt*Math.sin(s*Jt);let $=Math.asin(q)/Jt;$-=Math.asin(1/_)/Jt*Math.cos($*Jt);const Q=Bn(Math.atan2(Mt,k)/Jt+180),J=Math.acos(Math.cos((E-S)*Jt)*Math.cos(y*Jt))/Jt,at=(1-Math.cos(J*Jt))/2,_t=Math.cos($*Jt);return{elevation:$,azimuth:Q,phase:at,direction:{x:_t*Math.sin(Q*Jt),y:Math.sin($*Jt),z:-_t*Math.cos(Q*Jt)}}}const fx=`
  attribute vec4 lamp;   // couleur (0 orangé, 1 blanc), taille, graine, 0
  uniform float night, pixelRatio;
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * mv;
    // Taille apparente : un halo de quelques pixels qui ne disparaît pas au loin.
    gl_PointSize = night < .02 ? 0. : clamp(lamp.y * 1100. / -mv.z, 2.2, 9.) * pixelRatio;
    vKind = lamp.x;
    vNight = night * (.65 + .35 * lamp.z);
    #include <logdepthbuf_vertex>
  }
`,dx=`
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 c = gl_PointCoord - .5;
    float r = length(c) * 2.;
    float a = exp(-r * r * 5.) + .6 * exp(-r * r * 40.);
    if (a < .02) discard;
    vec3 col = vKind > .5 ? vec3(1., .95, .85) : vec3(1., .62, .26);
    gl_FragColor = vec4(col * a * 6. * vNight, a * vNight);
  }
`,px=`
  uniform float night;
  varying vec2 vUv;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vUv * 2. - 1.;              // x de -1 à 1, y de -1 (pied) à 1 (pointe)
    float tower = step(abs(p.x), .32) * step(p.y, .25);
    float spire = step(abs(p.x), .32 * (1. - (p.y - .25) / .75)) * step(.25, p.y);
    float nave = step(abs(p.x), .95) * step(p.y, -.45);
    float shape = max(max(tower, spire), nave);
    float glow = exp(-dot(p * vec2(1.4, .7), p * vec2(1.4, .7)) * 2.) * .35;
    float a = max(shape, glow) * night;
    if (a < .01) discard;
    vec3 col = mix(vec3(.75, .85, 1.), vec3(1.), shape);
    gl_FragColor = vec4(col * (shape * 2.6 + glow), a);
  }
`;async function mx(n,{low:t}){const e=new Le;e.name="nuit";const i=await(await fetch(n.url("buildings.json"))).json(),s=Array.isArray(i)?i:i.buildings||[];let o=4242;const r=()=>(o=o*16807%2147483647)/2147483647,a=[],c=[];let l=null;for(const v of s){const g=v.r||[];if(!g.length)continue;const d=g.reduce((x,_)=>x+_[0],0)/g.length,m=g.reduce((x,_)=>x+_[1],0)/g.length;v.u==="Religieux"&&Math.hypot(d-2657,m-525)<30&&(l={x:d,z:m,h:v.h||12});const M=r()<.55?1+(r()<.2?1:0):0;for(let x=0;x<M;x++){const _=g[Math.floor(r()*g.length)],b=d+(_[0]-d)*(.8+.5*r()),w=m+(_[1]-m)*(.8+.5*r());a.push(b,n.heightAt(b,w)+3+5*r(),w),c.push(r()<.7?0:1,.9+.9*r(),r(),0)}}const h=new Se;h.setAttribute("position",new Gt(a,3)),h.setAttribute("lamp",new Gt(c,4));const f={night:{value:0},pixelRatio:{value:Math.min(devicePixelRatio,2)}},p=new Wd(h,new Ge({uniforms:f,vertexShader:fx,fragmentShader:dx,transparent:!0,depthWrite:!1,blending:Hr}));if(p.frustumCulled=!1,e.add(p),l){const v=l.h*2.4,g=new si(l.h*1.1,v),d=new Ge({uniforms:f,transparent:!0,depthWrite:!1,blending:Hr,vertexShader:`varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:px}),m=new Vt(g,d);m.position.set(l.x,n.heightAt(l.x,l.z)+v/2-1,l.z),m.onBeforeRender=(M,x,_)=>{m.rotation.y=Math.atan2(_.position.x-m.position.x,_.position.z-m.position.z)},e.add(m)}function u(v){f.night.value=v,e.visible=v>.01}return{group:e,update:u}}const $i=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),$t=(n,t,e)=>{const i=$i((e-n)/(t-n));return i*i*(3-2*i)},xn=(n,t,e)=>n+(t-n)*e,gx=n=>{const t=new zt(n);return[t.r,t.g,t.b]},Ut=n=>gx(n),ve=(n,t,e)=>[xn(n[0],t[0],e),xn(n[1],t[1],e),xn(n[2],t[2],e)];function be(n,t,{rz:e=0,ry:i=0,mirror:s=!1}={}){const o=Math.cos(e),r=Math.sin(e),a=Math.cos(i),c=Math.sin(i);return(l,h,f)=>{s&&(f=Math.abs(f));let p=l-n[0],u=h-n[1],v=f-n[2];const g=p*a+v*c,d=-p*c+v*a,m=g*o+u*r,M=-g*r+u*o,x=m/t[0],_=M/t[1],b=d/t[2],w=Math.sqrt(x*x+_*_+b*b),T=m/(t[0]*t[0]),E=M/(t[1]*t[1]),y=d/(t[2]*t[2]),S=Math.sqrt(T*T+E*E+y*y)||1e-9;return w*(w-1)/S}}function no(n,t,e,i,{mirror:s=!1}={}){const o=t[0]-n[0],r=t[1]-n[1],a=t[2]-n[2],c=o*o+r*r+a*a,l=e-i,h=c-l*l,f=1/c;return(p,u,v)=>{s&&(v=Math.abs(v));const g=p-n[0],d=u-n[1],m=v-n[2],M=g*o+d*r+m*a,x=M-c,_=g*c-o*M,b=d*c-r*M,w=m*c-a*M,T=_*_+b*b+w*w,E=M*M*c,y=x*x*c,S=Math.sign(l)*l*l*T;return Math.sign(x)*h*y>S?Math.sqrt(T+y)*f-i:Math.sign(M)*h*E<S?Math.sqrt(T+E)*f-e:(Math.sqrt(T*h*f)+M*l)*f-e}}function $h(n,t=0,e=28){const i=new ui(n.map(l=>new G(l[0],l[1],l[2])),!1,"centripetal"),s=l=>{const h=l*(n.length-1),f=Math.min(n.length-2,Math.floor(h)),p=h-f,u=p*p*(3-2*p);return n[f][3]+(n[f+1][3]-n[f][3])*u},o=Array.from({length:e+1},(l,h)=>{const f=h/e,p=i.getPoint(f);return[p.x,p.y,p.z,s(f)]}),r=[];for(let l=0;l<e;l++)r.push(no(o[l],o[l+1],o[l][3],o[l+1][3]));let a=[1e9,1e9,1e9],c=[-1e9,-1e9,-1e9];for(const l of o)for(let h=0;h<3;h++)a[h]=Math.min(a[h],l[h]-l[3]),c[h]=Math.max(c[h],l[h]+l[3]);return(l,h,f)=>{const p=Math.max(a[0]-l,0,l-c[0]),u=Math.max(a[1]-h,0,h-c[1]),v=Math.max(a[2]-f,0,f-c[2]),g=Math.hypot(p,u,v);if(g>.05)return g;let d=r[0](l,h,f);for(let m=1;m<e;m++)d=Bc(d,r[m](l,h,f),t);return d}}function Bc(n,t,e){if(e<=0)return Math.min(n,t);const i=$i(.5+.5*(t-n)/e);return xn(t,n,i)-e*i*(1-i)}class Ki{constructor(t=1){this.parts=[],this.k=t}add(t,e,i=0){return this.parts.push({name:t,f:e,k:i}),this}sub(t,e,i=0){return this.parts.push({name:t,f:e,k:i,sub:!0}),this}d(t,e,i){const s=this.k;t/=s,e/=s,i/=s;let o=1e9;for(const r of this.parts){const a=r.f(t,e,i);r.sub?o=-Bc(-o,a,r.k):o=Bc(o,a,r.k)}return o*s}only(t){const e=new Ki(this.k);return e.parts=this.parts.filter(i=>t.includes(i.name)),(i,s,o)=>e.d(i,s,o)}nearest2(t,e,i){t/=this.k,e/=this.k,i/=this.k;let s=null,o=1e9,r=null,a=1e9;for(const c of this.parts){if(c.sub)continue;const l=c.f(t,e,i);l<o?(r=s,a=o,s=c.name,o=l):l<a&&(r=c.name,a=l)}return[s,o,r,a]}nearest(t,e,i){t/=this.k,e/=this.k,i/=this.k;let s=null,o=1e9;for(const r of this.parts){if(r.sub)continue;const a=r.f(t,e,i);a<o&&(o=a,s=r.name)}return s}}const Xa=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],vx=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function Kh(n,t,e,{clipY:i=-1e9}={}){const[s,o,r,a,c,l]=t,h=Math.ceil((a-s)/e)+1,f=Math.ceil((c-o)/e)+1,p=Math.ceil((l-r)/e)+1,u=new Float32Array(h*f*p),v=(E,y,S)=>E+h*(y+f*S);for(let E=0;E<p;E++)for(let y=0;y<f;y++)for(let S=0;S<h;S++)u[v(S,y,E)]=n(s+S*e,o+y*e,r+E*e);const g=new Int32Array((h-1)*(f-1)*(p-1)).fill(-1),d=(E,y,S)=>E+(h-1)*(y+(f-1)*S),m=[],M=new Float32Array(8);for(let E=0;E<p-1;E++)for(let y=0;y<f-1;y++)for(let S=0;S<h-1;S++){let A=0;for(let U=0;U<8;U++){const[L,F,H]=Xa[U];M[U]=u[v(S+L,y+F,E+H)],M[U]<0&&(A|=1<<U)}if(A===0||A===255)continue;let P=0,z=0,O=0,I=0;for(const[U,L]of vx){if(M[U]<0==M[L]<0)continue;const F=M[U]/(M[U]-M[L]),H=Xa[U],Y=Xa[L];P+=H[0]+(Y[0]-H[0])*F,z+=H[1]+(Y[1]-H[1])*F,O+=H[2]+(Y[2]-H[2])*F,I++}g[d(S,y,E)]=m.length/3,m.push(s+(S+P/I)*e,o+(y+z/I)*e,r+(E+O/I)*e)}const x=e*.25,_=(E,y,S)=>{const A=n(E+x,y,S)-n(E-x,y,S),P=n(E,y+x,S)-n(E,y-x,S),z=n(E,y,S+x)-n(E,y,S-x),O=Math.hypot(A,P,z)||1;return[A/O,P/O,z/O]},b=new Float32Array(m.length);for(let E=0;E<m.length;E+=3){let y=m[E],S=m[E+1],A=m[E+2];for(let z=0;z<3;z++){const O=n(y,S,A),I=_(y,S,A),U=$i(O,-e,e);y-=I[0]*U,S-=I[1]*U,A-=I[2]*U}m[E]=y,m[E+1]=S,m[E+2]=A;const P=_(y,S,A);b[E]=P[0],b[E+1]=P[1],b[E+2]=P[2]}const w=[],T=(E,y,S,A,P)=>{E<0||y<0||S<0||A<0||m[E*3+1]<i&&m[y*3+1]<i&&m[S*3+1]<i&&m[A*3+1]<i||(P?w.push(E,S,y,E,A,S):w.push(E,y,S,E,S,A))};for(let E=1;E<p-1;E++)for(let y=1;y<f-1;y++)for(let S=0;S<h-1;S++){const A=u[v(S,y,E)]<0,P=u[v(S+1,y,E)]<0;A!==P&&T(g[d(S,y-1,E-1)],g[d(S,y,E-1)],g[d(S,y,E)],g[d(S,y-1,E)],!A)}for(let E=1;E<p-1;E++)for(let y=0;y<f-1;y++)for(let S=1;S<h-1;S++){const A=u[v(S,y,E)]<0,P=u[v(S,y+1,E)]<0;A!==P&&T(g[d(S-1,y,E-1)],g[d(S-1,y,E)],g[d(S,y,E)],g[d(S,y,E-1)],!A)}for(let E=0;E<p-1;E++)for(let y=1;y<f-1;y++)for(let S=1;S<h-1;S++){const A=u[v(S,y,E)]<0,P=u[v(S,y,E+1)]<0;A!==P&&T(g[d(S-1,y-1,E)],g[d(S,y-1,E)],g[d(S,y,E)],g[d(S-1,y,E)],!A)}for(let E=0;E<w.length;E+=3){const y=w[E]*3,S=w[E+1]*3,A=w[E+2]*3,P=m[S]-m[y],z=m[S+1]-m[y+1],O=m[S+2]-m[y+2],I=m[A]-m[y],U=m[A+1]-m[y+1],L=m[A+2]-m[y+2],F=z*L-O*U,H=O*I-P*L,Y=P*U-z*I;if(F*(b[y]+b[S]+b[A])+H*(b[y+1]+b[S+1]+b[A+1])+Y*(b[y+2]+b[S+2]+b[A+2])<0){const K=w[E+1];w[E+1]=w[E+2],w[E+2]=K}}return{pos:m,nrm:Array.from(b),idx:w}}function Zh(n,t,e,i,s,o,r=.85){let a=0,c=1;for(let l=1;l<=5;l++){const h=l*o;a+=c*Math.max(0,h-n(t+s[0]*h,e+s[1]*h,i+s[2]*h))/h,c*=.6}return $i(1-r*a,.25,1)}const Ni=(n,t,e)=>{let i=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function Hu(n,t,e){const i=Math.floor(n),s=Math.floor(t),o=Math.floor(e),r=n-i,a=t-s,c=e-o,l=r*r*(3-2*r),h=a*a*(3-2*a),f=c*c*(3-2*c),p=(u,v,g)=>u+(v-u)*g;return p(p(p(Ni(i,s,o),Ni(i+1,s,o),l),p(Ni(i,s+1,o),Ni(i+1,s+1,o),l),h),p(p(Ni(i,s,o+1),Ni(i+1,s,o+1),l),p(Ni(i,s+1,o+1),Ni(i+1,s+1,o+1),l),h),f)}function xx(n,t,{w:e,e:i=.0012,lift:s=()=>.001,n:o=18,nA:r=10,tilt:a=0,yMax:c=3}){const l=new ui(t.map(g=>new G(g[0],0,g[1]))),h=[];let f=null,p=0;for(let g=0;g<=o;g++){const d=l.getPointAt(g/o),m=Zo(n,[d.x,c,d.z],[0,-1,0],c+1);let M=m[1];const x=n(m[0],m[1],m[2])<.002&&M>-1,_=t[t.length-1];!x&&_.length>2&&f?M=xn(f[1],_[2],$i(1/Math.max(o-g,1))):!x&&f&&(M=f[1]+p*Math.hypot(d.x-f[0],d.z-f[2])),x&&f&&(p=(M-f[1])/(Math.hypot(d.x-f[0],d.z-f[2])||1)),f=[d.x,M,d.z],h.push([d.x,M+s(g/o),d.z])}const u=new ui(h.map(g=>new G(...g))),v=.0015;return dl(g=>{const d=u.getPointAt(g),m=u.getTangentAt(g),M=n(d.x+v,d.y,d.z)-n(d.x-v,d.y,d.z),x=n(d.x,d.y+v,d.z)-n(d.x,d.y-v,d.z),_=n(d.x,d.y,d.z+v)-n(d.x,d.y,d.z-v);let b=new G(M,x,_);(b.lengthSq()<1e-12||n(d.x,d.y,d.z)>.02)&&b.set(0,1,0),b.normalize();const w=new G().crossVectors(m,b).normalize(),T=new G().crossVectors(w,m).normalize(),E=Math.cos(a),y=Math.sin(a),S=w.clone().multiplyScalar(E).addScaledVector(T,y),A=T.clone().multiplyScalar(E).addScaledVector(w,-y),P=e(g);return{c:[d.x+A.x*i,d.y+A.y*i,d.z+A.z*i],X:S.toArray(),Y:A.toArray(),w:P,hu:i,hd:i*.6,ew:.6,eh:1}},o*2,r)}function dl(n,t,e,{ts:i=null,capStart:s=!0,capEnd:o=!0}={}){const r=[],a=[],c=[],l=[],h=i||Array.from({length:t+1},(d,m)=>m/t);for(const d of h){const m=n(d);for(let M=0;M<e;M++){const x=M/e*Math.PI*2,_=Math.cos(x),b=Math.sin(x),w=b<0?m.w*(m.wl??1):m.w,T=Math.sign(_)*Math.pow(Math.abs(_),m.ew??1)*w,E=Math.sign(b)*Math.pow(Math.abs(b),m.eh??1)*(b>0?m.hu:m.hd),y=m.disp?m.disp(x,d):0,S=Math.hypot(_/Math.max(w,1e-6),b/Math.max(b>0?m.hu:m.hd,1e-6))||1,A=_/Math.max(w,1e-6)/S*y,P=b/Math.max(b>0?m.hu:m.hd,1e-6)/S*y,z=T+A,O=E+P;r.push(m.c[0]+m.X[0]*z+m.Y[0]*O,m.c[1]+m.X[1]*z+m.Y[1]*O,m.c[2]+m.X[2]*z+m.Y[2]*O),c.push(d,x),l.push(...m.c)}}const f=h.length;for(let d=0;d+1<f;d++)for(let m=0;m<e;m++){const M=d*e+m,x=d*e+(m+1)%e,_=M+e,b=x+e;a.push(M,_,x,x,_,b)}const p=(d,m)=>{const M=[0,0,0];for(let _=0;_<e;_++)for(let b=0;b<3;b++)M[b]+=r[(d*e+_)*3+b]/e;const x=r.length/3;r.push(...M),c.push(d?1:0,0),l.push(...M);for(let _=0;_<e;_++){const b=d*e+_,w=d*e+(_+1)%e;m?a.push(x,b,w):a.push(x,w,b)}};s&&p(0,!1),o&&p(f-1,!0);const u=new Se;u.setAttribute("position",new Gt(r,3)),u.setIndex(a),u.computeVertexNormals();const v=u.attributes.normal.array;let g=0;for(let d=0;d<f*e;d++)g+=v[d*3]*(r[d*3]-l[d*3])+v[d*3+1]*(r[d*3+1]-l[d*3+1])+v[d*3+2]*(r[d*3+2]-l[d*3+2]);if(g<0){for(let d=0;d<a.length;d+=3){const m=a[d+1];a[d+1]=a[d+2],a[d+2]=m}u.setIndex(a),u.computeVertexNormals()}return{g:u,par:c}}function ki(n,t,e=12,i=8,s={}){const o=new ui(n.map(a=>new G(...a))),r=o.computeFrenetFrames(e,!1);return dl(a=>{const c=Math.round(a*e),l=o.getPointAt(a),h=r.normals[c],f=r.binormals[c],p=t(a);return{c:[l.x,l.y,l.z],X:[f.x,f.y,f.z],Y:[h.x,h.y,h.z],w:p*(s.flat||1),hu:p,hd:p}},e,i,s)}class Zi{constructor(){this.P=[],this.N=[],this.C=[],this.F=[],this.R=[],this.V=[],this.W=[],this.I=[],this.tris=0}push(t,e,i,s,o=null){const r=this.P.length/3;for(let a=0;a<t.length/3;a++){const c=t[a*3],l=t[a*3+1],h=t[a*3+2],f=[e[a*3],e[a*3+1],e[a*3+2]],p=s(c,l,h,f,o?o(a):null),u=p.ao??1;this.P.push(c,l,h),this.N.push(...f),this.C.push(p.c[0]*u,p.c[1]*u,p.c[2]*u);const v=p.f||[0,0,0,0];this.F.push(v[0],v[1],v[2],v[3]);const g=p.rig||[0,0];this.R.push(g[0],g[1],p.dens??120,p.wet??0);const d=p.piv||[0,0,0];this.V.push(d[0],d[1],d[2]),this.W.push(p.flap||0)}for(const a of i)this.I.push(a+r);return this.tris+=i.length/3,this}pushGeo(t,e,i){const s=t.attributes.position.array,o=t.attributes.normal.array,r=t.index?Array.from(t.index.array):Array.from({length:s.length/3},(a,c)=>c);return this.push(Array.from(s),Array.from(o),r,e,i)}geometry(){const t=new Se;return t.setAttribute("position",new Gt(this.P,3)),t.setAttribute("normal",new Gt(this.N,3)),t.setAttribute("color",new Gt(this.C,3)),t.setAttribute("aFeat",new Gt(this.F,4)),t.setAttribute("aRig",new Gt(this.R,4)),t.setAttribute("aPiv",new Gt(this.V,3)),t.setAttribute("aFlap",new Gt(this.W,1)),t.setIndex(this.I),t.computeBoundingSphere(),t}}function Zo(n,t,e,i=.5){const s=a=>n(t[0]+e[0]*a,t[1]+e[1]*a,t[2]+e[2]*a);let o=0,r=0;if(s(0)<0){let a=0;for(;s(o)<0&&o<i&&a++<2e3;)r=o,o+=Math.max(-s(o)*.8,1e-4);let c=r,l=o;for(let h=0;h<30;h++){const f=(c+l)/2;s(f)<0?c=f:l=f}return o=(c+l)/2,[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o]}for(let a=0;a<400&&o<i;a++){const c=s(o);if(Math.abs(c)<1e-5)break;if(c<0){let l=r,h=o;for(let f=0;f<30;f++){const p=(l+h)/2;s(p)>0?l=p:h=p}o=(l+h)/2;break}r=o,o+=Math.max(c*.8,1e-4)}return[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o]}const Sn=Math.PI,Be=(n,t,e)=>n?t:e;function _x(n,t){const e=[Math.cos(n.dir),Math.sin(n.dir),0],i=[-Math.sin(n.dir),Math.cos(n.dir),0],s=[0,0,1],o=n.ts<1?t>n.ts?Math.sqrt($i(1-((t-n.ts)/(1-n.ts))**2)):1:Math.max(1-t,0)**(n.pointe||1),r=Math.max(o,.015),a=(n.wF?n.wF(t):n.ts<1?xn(n.w0,n.w1,t):n.w0)*r,c=n.ts<1?.35+.65*r:r,l=n.huF?n.huF(t):n.ts<1?xn(n.hu0,n.hu1,t):n.hu0,h=l*c,f=(n.hdF?n.hdF(t):n.ts<1?xn(n.hd0,n.hd1,t):n.hd0)*c;let p=n.profil?n.profil(t):0;n.huF&&n.droit&&(p+=n.huF(0)-l);const u=n.L*t;return{c:[n.base[0]+e[0]*u+i[0]*p,n.base[1]+e[1]*u+i[1]*p,n.base[2]||0],X:s,Y:i,w:a,hu:h,hd:f,ew:n.ew??.75,eh:n.eh??.9,wl:n.wl??.92,disp:n.disp?(g,d)=>n.disp(d,g):null}}function uo(n,t){const e=Be(t,64,14),i=Be(t,40,12),s=Array.from({length:e+1},(o,r)=>{const a=r/e;return 1-(1-a)*(1-a)*.35-(1-a)*.65});return dl(o=>_x(n,o),e,i,{ts:s})}function ta(n,t,e){return new qi(t,Be(e,18,8),Be(e,12,6)).translate(n[0],n[1],n[2])}function ea(n,t,e=.55,i=[0,0,1]){return(s,o,r)=>{const a=[s-n[0],o-n[1],Math.abs(r)-Math.abs(n[2])],c=Math.hypot(...a)||1,h=(a[0]*i[0]+a[1]*i[1]+a[2]*i[2])/c>1-e*.5;return{c:Ut(h?"#050403":t),f:[0,0,1,0]}}}function ho(n,t,e,i,s,{clipY:o=-1e9,aoStep:r=.012,jit:a=0,jitScale:c=80,calme:l=[],couture:h=["aile",.3]}={}){const f=(g,d,m)=>t.d(g,d,m),p=Kh(f,e,i,{clipY:o});if(a)for(let g=0;g<p.pos.length;g+=3){const d=p.pos[g],m=p.pos[g+1],M=p.pos[g+2];if(l.includes(t.nearest(d,m,M)))continue;const x=Hu(d*c,m*c,M*c)-.5+.5*(Hu(d*c*2.7+7,m*c*2.7,M*c*2.7)-.5),_=a*x*2;p.pos[g]+=p.nrm[g]*_,p.pos[g+1]+=p.nrm[g+1]*_,p.pos[g+2]+=p.nrm[g+2]*_}const u=t.k,v=1.5*i/u;return n.push(p.pos,p.nrm,p.idx,(g,d,m,M)=>{const[x,_,b,w]=t.nearest2(g,d,m),T=s(g/u,d/u,m/u,M,x),E=b?.5*(1-$t(0,v,w-_)):0;if(E>.01){const y=s(g/u,d/u,m/u,M,b);T.c=ve(T.c,y.c,E),T.f=(T.f||[0,0,0,0]).map((S,A)=>xn(S,(y.f||[0,0,0,0])[A],E)),T.dens=xn(T.dens??120,y.dens??120,E),T.rig&&y.rig&&T.piv===y.piv&&(T.rig=T.rig.map((S,A)=>xn(S,y.rig[A],E)))}return T.ao=Zh(f,g,d,m,M,r),h&&b&&x===h[0]!=(b===h[0])&&(T.ao*=1-h[1]*(1-$t(0,v*.8,w-_))*$t(.6,-.2,M[1])),T}),f}function Mx(n,t,e,i,s,o,{off:r=6e-4,aoStep:a=.012}={}){const c=Kh(t,e,i),l=c.pos.length/3,h=new Float32Array(l);for(let u=0;u<l;u++)h[u]=s(c.pos[u*3],c.pos[u*3+1],c.pos[u*3+2],[c.nrm[u*3],c.nrm[u*3+1],c.nrm[u*3+2]]).w;const f=[];for(let u=0;u<c.idx.length;u+=3)h[c.idx[u]]>.02&&h[c.idx[u+1]]>.02&&h[c.idx[u+2]]>.02&&f.push(c.idx[u],c.idx[u+1],c.idx[u+2]);const p=Array.from(c.pos);for(let u=0;u<l;u++)for(let v=0;v<3;v++)p[u*3+v]+=c.nrm[u*3+v]*r;n.push(p,Array.from(c.nrm),f,(u,v,g,d)=>({...s(u,v,g,d),ao:Zh(o,u,v,g,d,a)}))}const io=(n,t=.5)=>e=>n*Math.sqrt($t(0,.12,e))*(1-t*e*e);function na(n,t,e,i,s={}){for(const o of e)for(const r of[1,-1]){const a=xx(t,o.path.map(([c,l,...h])=>[c,l*r,...h]),{w:o.w,e:o.e??.0012,lift:o.lift??(()=>.0015),tilt:(o.tilt??0)*r,n:Be(i,16,3),nA:Be(i,10,4),yMax:o.yMax??3});n.pushGeo(a.g,(c,l,h,f,p)=>{const[u,v]=p,g=Math.cos(v);let d=Ut(o.c);o.bord&&(d=ve(d,Ut(o.bord),$t(.55,.9,Math.abs(g))*$t(.1,.3,u))),o.tige&&(d=ve(d,Ut(o.tige),.7*$t(.09,.03,Math.abs(g))*$t(.05,.15,u)));const m=Math.sin(v)<0?.55:1-.25*$t(.6,.95,Math.abs(g))*(1-$t(.7,1,u));return{c:d,f:[0,0,o.gloss??.12,o.irid??0],ao:m,...s}},c=>a.par.slice(c*2,c*2+2))}}function Ar(n,t=1){const i=new Ki(.82).add("corps",be([0,.022,0],[.19,.086,.112])).add("poitrine",be([.11,.025,0],[.1,.078,.098]),.05).add("poupe",be([-.15,.045,0],[.1,.055,.075],{rz:-.3}),.04).add("queue",be([-.245,.08,0],[.055,.013,.042],{rz:-.4}),.02).add("aile",be([-.07,.084,.046],[.175,.03,.046],{rz:.04,ry:.1,mirror:!0}),.02).add("cou",no([.12,.06,0],[.172,.16,0],.056,.042),.035).add("tete",be([.19,.2,0],[.047,.036,.033],{rz:-.14}),.028).add("joue",be([.198,.19,.01],[.033,.027,.021],{mirror:!0}),.015).add("front",no([.2,.228,0],[.233,.206,0],.024,.0142),.018),s=new Zi,o=[.12*.82,.07*.82,0],r=[.12,.06],a=[.172,.16],c=(a[0]-r[0])**2+(a[1]-r[1])**2,l=(x,_)=>((x-r[0])*(a[0]-r[0])+(_-r[1])*(a[1]-r[1]))/c,h=Zo((x,_,b)=>i.d(x,_,b),[.207*.82,.207*.82,0],[0,0,1]),f=.0048,p=[h[0],h[1],h[2]-f*.45],u=p.map(x=>x/.82),v=n?{head:Ut("#163c22"),ring:Ut("#e8e5dc"),breast:Ut("#5c2c1b"),flank:Ut("#aaa79f"),back:Ut("#6c5d4b"),wing:Ut("#878075"),prim:Ut("#3c3834"),spec:Ut("#1b2766"),black:Ut("#0d0e10"),tail:Ut("#d7d4cc"),belly:Ut("#c9c6be")}:{head:Ut("#9a7a56"),crown:Ut("#4a3825"),brown:Ut("#7a5a3b"),breast:Ut("#8c6a47"),wing:Ut("#6c5136"),prim:Ut("#3e3022"),spec:Ut("#1b2766"),tail:Ut("#b09878"),belly:Ut("#a68a66")},g={rig:[1,0],piv:o};ho(s,i,[-.28,-.06,-.105,.22,.22,.105],Be(t,.005,.02),(x,_,b,w,T)=>{const E=l(x,_);let y,S=[.3,0,0,0],A=[0,0],P=140;const z=T==="tete"||T==="joue"||T==="front"||T==="cou"&&E>.58;(T==="cou"||z)&&(A=[T==="cou"?$t(.05,.7,E):1,0]);const O=T==="aile"?$t(-.002,.006,Math.min(x+.148,-.1-x))*$t(.003,-.003,_-.076)*$t(-.003,.003,_-.068)*$t(.85,.6,w[1]):0,I=T==="aile"?$t(.012,.006,Math.min(x+.15,-.085-x)):0;if(n)if(z)y=v.head,S=[.04,0,.45,1],P=320;else if(T==="cou")y=ve(v.back,v.breast,$t(-.6,-.2,w[0])),y=ve(y,v.head,$t(.53,.6,E)),y=ve(y,v.ring,$t(.075,.03,Math.abs(E-.49))*$t(-.75,-.45,w[0])),S=[.25,0,.1,$t(.53,.6,E)],E>.55&&(P=260);else if(T==="aile"){if(y=ve(v.wing,v.prim,$t(-.165,-.19,x)),S=[.3,0,.1,0],P=70,O>0){const U=ve(v.spec,I>.5?Ut("#f2f0ea"):v.spec,I);y=ve(y,U,O),S=[.3*(1-O),0,.4*O,.5*O]}}else if(T==="queue")y=ve(v.tail,v.black,$t(.5,.85,w[1])*$t(.025,.012,Math.abs(b))*$t(-.29,-.25,x)),S=[.3,0,.1,0],P=70;else{y=ve(v.flank,v.back,$t(.078,.094,_)),y=ve(y,v.belly,$t(-.005,-.02,_)),y=ve(y,v.breast,$t(-.008,.008,x-(.095-.4*_)));const U=$t(-.158,-.172,x);y=ve(y,v.belly,$t(-.13,-.15,x)*(1-U)*$t(.07,.05,_)),y=ve(y,v.black,U),S=[.06+.25*$t(.078,.094,_),(1-U)*$t(.01,-.01,x-(.095-.4*_)),.3*U,0],P=150}else if(z){const U=$t(.0065,.0035,Math.abs(_-(u[1]+(x-u[0])*.15)))*$t(.15,.17,x)*$t(u[0]+.018,u[0]+.01,x),L=Math.max($t(-.004,.004,_-(.222-(x-.19)*.3)),T==="cou"?$t(-.4,-.6,w[0])*$t(.55,.65,E):0);y=ve(v.head,v.crown,Math.max(U,L)),S=[.1,.7,0,0],P=300}else if(T==="cou")y=ve(v.breast,v.head,$t(.45,.6,E)),S=[1.5,.3,0,0],P=150;else if(T==="aile"){if(y=ve(v.wing,v.prim,$t(-.165,-.19,x)),S=[1.6,0,0,0],P=55,O>0){const U=ve(v.spec,Ut("#efe9df"),I);y=ve(y,U,O),S=[1.6-1.6*O,0,.4*O,.5*O]}}else T==="queue"?(y=v.tail,S=[1.5,0,0,0],P=60):(y=ve(v.brown,v.breast,$t(.02,.08,x)),y=ve(y,v.belly,$t(-.005,-.02,_)),S=[1.75,0,0,0],P=70);return{c:y,f:S,rig:A,piv:o,dens:P,wet:1}},{clipY:-.05,aoStep:.012,jit:.0011,jitScale:90,calme:["tete","joue","front"]});const d={base:[.226*.82,.2015*.82,0],dir:-.17,L:.074,ts:.8,droit:!0,wF:x=>xn(.0108,.0121,x),huF:x=>xn(.0116,.0043,$t(.12,.7,x)),hdF:x=>xn(.0092,.0029,$t(.12,.75,x)),profil:x=>-.0012*Math.sin(Sn*x)+.0012*$t(.8,1,x),disp:(x,_)=>{let b=0;for(const w of[1,-1]){const T=Sn/2-w*.78,E=(x-.2)/.045,y=(_-T)/.2;E*E+y*y<1&&(b-=.0011*(1-E*E-y*y))}return x>.86&&Math.abs(_-Sn/2)<.85&&(b+=7e-4*$t(.86,.92,x)*(1-Math.abs(_-Sn/2)/.85)),Math.abs(Math.sin(_))<.07&&(b-=4e-4),b}},m=uo(d,t);s.pushGeo(m.g,(x,_,b,w,T)=>{const[E,y]=T,S=Math.sin(y)>0,A=Math.abs(Math.sin(y));let P;const z=[1,-1].some(I=>{const U=(E-.2)/.045,L=(y-(Sn/2-I*.78))/.2;return U*U+L*L<.7});if(n)P=S?ve(Ut("#a8a83c"),Ut("#d0c043"),$t(.1,.7,E)):Ut("#c89c3c");else{const I=S&&E>.1&&E<.8&&A>.55+.15*Math.sin(E*40+y*7)*.5;P=Ut(I?"#3b2a1c":S?"#cf7a2c":"#d88a36")}S&&E>.89&&Math.abs(y-Sn/2)<.95&&(P=Ut("#111010")),z&&(P=ve(P,Ut("#1a140c"),.85)),A<.08&&(P=ve(P,Ut("#2a2014"),.7));const O=S&&A<.3&&E<.85?-1:0;return{c:P,f:[0,O,.55,0],rig:[1,0],piv:o}},x=>m.par.slice(x*2,x*2+2));for(const x of[1,-1]){const _=[p[0],p[1],p[2]*x];s.pushGeo(ta(_,f,t),(b,w,T)=>({...ea(_,"#2a1a0e",.7)(b,w,T),...g}))}if(n)for(const x of[.0032,-.0032]){const _=ki([[-.238,.088,x],[-.239,.104,x],[-.232,.1135,x*1.2],[-.223,.1145,x*1.4]].map(b=>b.map(w=>w*.82)),b=>.0028*(1-.6*b),Be(t,16,6),Be(t,8,4),{flat:2.6});s.pushGeo(_.g,()=>({c:Ut("#0d0e10"),f:[0,0,.5,.5]}))}{const x=(w,T,E)=>i.d(w,T,E),_=[0,1,2,3].map(w=>({path:[[-.06-w*.008,.052-w*.004],[-.17,.034-w*.003],[-.262+w*.008,-.006+w*.0015]].map(([T,E])=>[T*.82,E*.82]),w:io(.00861),e:.0011,lift:T=>.0012+w*7e-4+.002*T,c:n?"#3e3833":"#3a2e22",tige:"#6a625a",bord:n?"#4a443e":"#6a5440",tilt:.12})),b=[0,1,2].map(w=>({path:[[-.005-w*.02,.05-w*.007],[-.1-w*.02,.046-w*.006],[-.185-w*.01,.03-w*.005]].map(([T,E])=>[T*.82,E*.82]),w:io(.0135*.82,.45),e:.0012,lift:T=>.0045+w*.0012+.0015*T,tilt:.18,c:n?w===2?"#8a7c6c":"#8f877c":"#5c432c",bord:n?w===2?"#5c3422":"#a29a8e":"#b39272",tige:n?"#6c6258":"#3a2a1a"}));na(s,x,[..._,...b],t)}const M=s.geometry();return M.userData={tris:s.tris,name:n?"colvert":"cane",spine:[[-.29*.82,.1*.82],[.12*.82,.06*.82],[.19*.82,.2*.82],[d.base[0]+Math.cos(d.dir)*d.L,d.base[1]+Math.sin(d.dir)*d.L]],bill:{tip:[d.base[0]+Math.cos(d.dir)*d.L,d.base[1]+Math.sin(d.dir)*d.L],dir:d.dir,o:d},expect:{len:[.5,.65],bill:[.05,.06],ratio:[.4,.55],neckHead:[.8,1.6]},foot:[.22,.125],sdf:(x,_,b)=>i.d(x,_,b),body:{sdf:i.only(["corps","poitrine","poupe","aile"]),c:[0,.02*.82],ang:0},neck:{a:[r[0]*.82,r[1]*.82],b:[a[0]*.82,a[1]*.82],head:[.19*.82,.2*.82]}},M}function Vu(n=1){const t=[[.28,.14,0,.088],[.38,.26,0,.062],[.4,.38,0,.047],[.36,.48,0,.04],[.37,.58,0,.036],[.42,.64,0,.034]],e=new Ki().add("corps",be([0,.1,0],[.4,.17,.21])).add("poitrine",be([.2,.09,0],[.17,.155,.17]),.1).add("poupe",be([-.3,.17,0],[.16,.11,.14],{rz:-.45}),.08).add("queue",be([-.43,.285,0],[.07,.024,.062],{rz:-.8}),.04).add("aile",be([-.06,.215,.1],[.36,.09,.11],{rz:-.14,ry:.07,mirror:!0}),.06).add("voute",be([-.2,.285,.05],[.24,.075,.075],{rz:-.3,ry:.04,mirror:!0}),.07).add("cou",$h(t),.06).add("tete",be([.47,.655,0],[.075,.042,.036],{rz:-.45}),.03).add("tubercule",be([.521,.667,0],[.024,.018,.014],{rz:-.6}),.008),i=new Zi,s=[.3,.16,0],o={base:[.508,.633,0],dir:-.7,L:.128,w0:.017,w1:.0135,hu0:.016,hu1:.005,hd0:.012,hd1:.0035,ts:.82,profil:u=>-.003*Math.sin(Sn*u),ew:.8,eh:.9,wl:.9,disp:(u,v)=>{let g=0;for(const d of[1,-1]){const m=(u-.3)/.05,M=(v-(Sn/2-d*.8))/.2;m*m+M*M<1&&(g-=.0014*(1-m*m-M*M))}return u>.88&&Math.abs(v-Sn/2)<.9&&(g+=9e-4),g}},r=Zo((u,v,g)=>e.d(u,v,g),[.49,.648,0],[0,0,1]),a=.0065,c=[r[0],r[1],r[2]-a*.5],l=Ut("#f0eee6");ho(i,e,[-.56,-.1,-.3,.6,.72,.3],Be(n,.011,.04),(u,v,g,d,m)=>{let M=l,x=[.2,0,0,0],_=[0,0],b=80;return m==="cou"&&(_=[$t(.2,.55,v),0],x=[.15,.2,0,0],b=220,v>.5&&(M=ve(l,Ut("#e6dac4"),.3*$t(.5,.64,v)))),(m==="tete"||m==="tubercule")&&(_=[1,0],x=[.1,.2,0,0],b=300,M=ve(l,Ut("#e2d2b6"),.4),m==="tubercule"&&(M=Ut("#0b0b0c"),x=[0,0,.45,0])),(m==="aile"||m==="voute")&&(x=[.35,0,.05,0],b=45,u<-.32&&(x=[.45,0,0,0],b=30)),m==="queue"&&(x=[.5,0,0,0],b=50),{c:M,f:x,rig:_,piv:s,dens:b,wet:1}},{clipY:-.06,aoStep:.022,jit:.0022,jitScale:45,calme:["tete","tubercule"]});{const u=e.only(["tete","tubercule"]),v=(g,d,m)=>e.d(g,d,m);Mx(i,u,[c[0]-.03,c[1]-.035,-.05,.56,c[1]+.03,.05],.0016,(g,d,m)=>{const M=(g-c[0])/(.52-c[0]),x=.0055+.009*$i(M),_=$t(-.3,-.14,M)*$t(1.4,1.2,M)*$t(x+.0025,x,Math.abs(d-(c[1]-.002-M*.011)))*$t(.003,.007,Math.abs(m));return{w:_,c:ve(ve(l,Ut("#e2d2b6"),.4),Ut("#0b0b0c"),$t(.15,.6,_)),f:[0,0,.4*_,0],rig:[1,0],piv:s,dens:300}},v)}na(i,(u,v,g)=>e.d(u,v,g),[0,1,2].map(u=>({path:[[-.06-u*.07,.1-u*.014],[-.2-u*.05,.088-u*.014],[-.36-u*.03,.06-u*.012]],w:io(.05,.5),e:.0045,lift:v=>.0025+u*.002+.012*v*v,tilt:.18,c:"#f1efe8",bord:"#e6e2d8",tige:"#dcd8cc"})),n,{dens:45});const h=uo(o,n);i.pushGeo(h.g,(u,v,g,d,m)=>{const[M,x]=m,_=Math.sin(x)>0,b=Math.abs(Math.sin(x));let w=Ut(_?"#d4561e":"#c84e1c");return M<.1&&(w=Ut("#0b0b0c")),_&&M>.87&&Math.abs(x-Sn/2)<1&&(w=Ut("#151313")),b<.1&&(w=ve(w,Ut("#121010"),.85)),[1,-1].some(E=>{const y=(M-.3)/.05,S=(x-(Sn/2-E*.8))/.2;return y*y+S*S<.7})&&(w=Ut("#1a0e08")),{c:w,f:[0,0,.5,0],rig:[1,0],piv:s}},u=>h.par.slice(u*2,u*2+2));for(const u of[1,-1]){const v=[c[0],c[1],c[2]*u];i.pushGeo(ta(v,a,n),(g,d,m)=>({...ea(v,"#241810",.7)(g,d,m),rig:[1,0],piv:s}))}const f=i.geometry(),p=[o.base[0]+Math.cos(o.dir)*o.L,o.base[1]+Math.sin(o.dir)*o.L];return f.userData={tris:i.tris,name:"cygne",spine:[[-.49,.33],...t.map(u=>[u[0],u[1]]),[.47,.655],p],bill:{tip:p,dir:o.dir,o},expect:{len:[1.4,1.6],bill:[.07,.11],ratio:[.33,.5],neckBase:[2.2,3]},foot:[.6,.26],sdf:(u,v,g)=>e.d(u,v,g),body:{sdf:e.only(["corps","poitrine","poupe","aile","voute"]),c:[0,.1],ang:0},neckR:[t[0][3],t[t.length-1][3]]},f}function Gu(n=1){const t=new Ki().add("corps",be([0,.034,0],[.102,.057,.058])).add("poitrine",be([.052,.033,0],[.062,.053,.053]),.03).add("poupe",be([-.064,.057,0],[.062,.041,.045],{rz:-.5}),.03).add("queue",be([-.112,.095,0],[.043,.011,.027],{rz:-.85}),.015).add("souscaudale",be([-.103,.083,.014],[.03,.019,.014],{rz:-.8,mirror:!0}),.01).add("aile",be([-.018,.07,.033],[.08,.022,.026],{rz:-.06,ry:.12,mirror:!0}),.008).add("cou",no([.06,.058,0],[.085,.095,0],.026,.0165),.017).add("tete",be([.097,.111,0],[.024,.0205,.0168]),.012).add("plaque",be([.116,.119,0],[.011,.013,.0065],{rz:-.9}),.006),e=new Zi,i=[.067,.065,0],s=[-.062,.065,0],o=Zo((p,u,v)=>t.d(p,u,v),[.106,.115,0],[0,0,1]),r=.0034,a=[o[0],o[1],o[2]-r*.45];ho(e,t,[-.18,-.04,-.08,.16,.175,.08],Be(n,.0035,.015),(p,u,v,g,d)=>{let m=Ut("#2a2c35"),M=[.3,0,.05,0],x=[0,0],_=220,b=i;d==="cou"&&(x=[$t(.065,.1,u),0]),d==="tete"&&(x=[1,0]),d==="plaque"&&(m=Ut("#b8231a"),M=[0,0,.6,0],x=[1,0]);const w=Ut("#4a4230");if(d==="aile"?(m=w,M=[.45,0,.05,0],_=110):(d==="corps"||d==="poupe")&&(m=ve(m,w,$t(.07,.084,u))),d==="corps"||d==="aile"||d==="poupe"){const T=$t(.004,.0015,Math.abs(u-(.06+(p+.02)*.12)))*$t(.03,.04,Math.abs(v))*$t(-.075,-.06,p)*$t(.045,.03,p)*$t(-.95,-.75,Math.sin(p*210+1));m=ve(m,Ut("#ecebe6"),T),M=[M[0]*(1-T),0,M[2],0]}if(d==="souscaudale"||d==="poupe"||d==="queue"){const T=d==="souscaudale"?1:d==="poupe"?$t(-.085,-.108,p)*$t(.055,.078,u):0;m=ve(m,ve(Ut("#121214"),Ut("#f2f1ed"),$t(.004,.009,Math.abs(v))),T),x=[0,d==="queue"?1:Math.max(T,d==="poupe"?$t(-.08,-.108,p):0)],b=s,d==="queue"&&(m=Ut("#17181c"),_=90)}return{c:m,f:M,rig:x,piv:b,dens:_,wet:1}},{clipY:-.03,aoStep:.008,jit:7e-4,jitScale:160,calme:["tete","plaque"]}),na(e,(p,u,v)=>t.d(p,u,v),[0,1,2].map(p=>({path:[[-.005-p*.006,.032-p*.003],[-.05,.025-p*.002],[-.09+p*.005,.008-p*.001]],w:io(.0072),e:8e-4,lift:u=>.001+p*5e-4+.0012*u,tilt:.15,c:"#2c2820",bord:"#3d3729",tige:"#4a4436"})),n);const c={base:[.111,.109,0],dir:-.22,L:.036,w0:.0058,w1:.002,hu0:.0068,hu1:.0012,hd0:.0058,hd1:.001,ts:1,pointe:.7,ew:.9,eh:.95},l=uo(c,n);e.pushGeo(l.g,(p,u,v,g,d)=>({c:d[0]>.58?Ut("#e2c128"):ve(Ut("#b8231a"),Ut("#c83a1a"),d[0]),f:[0,0,.6,0],rig:[1,0],piv:i}),p=>l.par.slice(p*2,p*2+2));for(const p of[1,-1]){const u=[a[0],a[1],a[2]*p];e.pushGeo(ta(u,r,n),(v,g,d)=>({...ea(u,"#a0160e",.5)(v,g,d),rig:[1,0],piv:i}))}const h=e.geometry(),f=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return h.userData={tris:e.tris,name:"poule-d-eau",spine:[[-.143,.128],[-.06,.09],[.06,.075],[.097,.111],f],bill:{tip:f,dir:c.dir,o:c,plaque:!0},expect:{len:[.3,.38],bill:[.02,.028],ratio:[.45,.6]},foot:[.13,.07],sdf:(p,u,v)=>t.d(p,u,v),body:{sdf:t.only(["corps","poitrine","poupe","aile"]),c:[0,.034],ang:0}},h}function Wu(n=1){const t=[[.1,.7,0,.045],[.165,.785,0,.03],[.135,.87,0,.022],[.16,.945,0,.019],[.2,.985,0,.0185]],e=new Ki().add("corps",be([0,.62,0],[.19,.078,.075],{rz:.55})).add("poitrine",be([.085,.655,0],[.08,.088,.072],{rz:.3}),.05).add("aile",be([-.04,.655,.05],[.225,.08,.048],{rz:.5,ry:.05,mirror:!0}),.02).add("queue",be([-.21,.5,0],[.055,.014,.048],{rz:.75}),.02).add("plumes",be([.11,.63,0],[.035,.1,.035],{rz:.1}),.03).add("cou",$h(t),.04).add("tete",be([.223,.992,0],[.046,.028,.026],{rz:-.05}),.015),i=new Zi,s=[.1,.7,0],o=Zo((u,v,g)=>e.d(u,v,g),[.244,.996,0],[0,0,1]),r=.0055,a=[o[0],o[1],o[2]-r*.45];ho(i,e,[-.32,.42,-.12,.3,1.04,.12],Be(n,.006,.021),(u,v,g,d,m)=>{let M=Ut("#8b929b"),x=[.35,0,0,0],_=[0,0],b=120;if(m==="corps"&&d[1]<-.2&&(M=Ut("#b9bcbe")),m==="aile"&&(M=ve(Ut("#9aa1aa"),Ut("#4a4e55"),$t(-.17,-.23,u)),x=[.26,0,.03,0],b=80,M=ve(M,Ut("#23252a"),$t(.085,.115,u)*$t(.7,.4,d[1]))),m==="queue"&&(M=Ut("#5a6068"),b=60),(m==="plumes"||m==="poitrine")&&(M=Ut("#dcdbd6"),x=[.1,.5,0,0],b=260,d[0]>.2&&Math.abs(g)<.02&&Math.sin(g*700)>.2&&(M=Ut("#3a3b3f"))),m==="cou"&&(_=[$t(.7,.93,v),0],M=Ut("#d9d8d3"),x=[.1,.4,0,0],b=300,d[0]>.35&&Math.abs(g)<.009&&Math.sin(v*260)>-.2&&(M=Ut("#24252a"))),m==="tete"){_=[1,0],M=Ut("#efeee9"),x=[.05,.2,0,0],b=400;const w=v-(a[1]-.001+(a[0]-u)*.12),T=$t(a[0]+.012,a[0]+.002,u)*$t(-.001,.003,w)*(1-$t(.0075,.0035,Math.abs(g))*$t(a[0]-.03,a[0]-.005,u));M=ve(M,Ut("#16171b"),T)}return{c:M,f:x,rig:_,piv:s,dens:b,wet:0}},{aoStep:.016,jit:.0016,jitScale:70,calme:["tete"]});{const u=(d,m,M)=>e.d(d,m,M),v=[0,1,2].map(d=>({path:[[.08-d*.03,.045-d*.004],[-.06-d*.03,.05-d*.004],[-.2-d*.02,.033-d*.003,.53-d*.01]],w:io(.02,.5),e:.0018,lift:m=>.0015+d*.001+.0015*m,tilt:.15,c:"#a2a9b2",bord:"#bcc2c9",tige:"#8a9199",yMax:1.5})),g=[0,1,2,3].map(d=>({path:[[-0-d*.01,.056-d*.004],[-.14,.046-d*.004],[-.275+d*.01,.008+d*.002,.468+d*.004]],w:io(.016),e:.0016,lift:m=>.0015+d*.001+.003*m,tilt:.12,c:"#2a2c31",bord:"#3b3e44",tige:"#585b61",yMax:1.5}));na(i,u,[...g,...v],n,{dens:60});for(let d=0;d<9;d++){const m=(d-4)*.0055,M=1-.5*Math.abs(m)/.022,x=ki([[.12,.72,m*.7],[.152,.655,m],[.162,.6-.02*M,m*1.1],[.152,.62-.1*M,m*1.15]],_=>.0048*(1-.8*_),Be(n,14,5),Be(n,6,3),{flat:2.6});i.pushGeo(x.g,(_,b)=>({c:ve(Ut("#e0dfda"),Ut("#c9c9c6"),$t(.62,.52,b)),f:[0,.35,.05,0],dens:260}))}}const c={base:[.25,.992,0],dir:-.09,L:.136,w0:.0085,w1:5e-4,hu0:.0095,hu1:5e-4,hd0:.0085,hd1:5e-4,ts:1,pointe:1,ew:.95,eh:.9,wl:.95,profil:u=>-.001*Math.sin(Sn*u)},l=uo(c,n);i.pushGeo(l.g,(u,v,g,d,m)=>{const[M,x]=m;let b=Math.sin(x)>0?ve(Ut("#9a8a48"),Ut("#d8a63a"),$t(0,.4,M)):Ut("#d9ad42");return Math.abs(Math.sin(x))<.08&&(b=ve(b,Ut("#4a3a1a"),.6)),{c:b,f:[0,0,.55,0],rig:[1,0],piv:s}},u=>l.par.slice(u*2,u*2+2));for(const u of[1,-1]){const v=[a[0],a[1],a[2]*u];i.pushGeo(ta(v,r,n),(d,m,M)=>({...ea(v,"#e2c62a",.45)(d,m,M),rig:[1,0],piv:s}));const g=ki([[.205,1.007,.004*u],[.15,1.008,.006*u],[.08,.994,.008*u],[.035,.975,.01*u]],d=>.0032*(1-.8*d),Be(n,14,5),Be(n,6,3),{flat:1.6});i.pushGeo(g.g,()=>({c:Ut("#141519"),f:[0,0,.3,0],rig:[1,0],piv:s}))}const h=Ut("#a08a4c");for(const u of[1,-1]){const v=ki([[.005,.6,.036*u],[.012,.48,.04*u],[.02,.36,.042*u]],d=>xn(.013,.0088,d),Be(n,12,3),Be(n,12,6));i.pushGeo(v.g,(d,m)=>({c:m>.5?Ut("#878e96"):h,f:[m>.5?.3:0,0,.2,0]}));const g=ki([[.02,.36,.042*u],[.012,.2,.045*u],[.002,.025,.047*u]],d=>xn(.0086,.0072,d),Be(n,12,3),Be(n,12,6));i.pushGeo(g.g,()=>({c:h,f:[0,0,.25,0]}));for(const[d,m]of[[-.45,.1],[0,.11],[.45,.095],[Sn,.05]]){const M=Math.cos(d),x=Math.sin(d)*u,_=ki([[.002,.022,.047*u],[.002+M*m*.5,.008,.047*u+x*m*.5],[.002+M*m,.004,.047*u+x*m]],b=>.0042*(1-.6*b),Be(n,6,2),Be(n,6,4));i.pushGeo(_.g,()=>({c:h,f:[0,0,.25,0]}))}}const f=i.geometry(),p=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return f.userData={tris:i.tris,name:"heron",spine:[[-.25,.462],[-.08,.565],[.1,.7],...t.slice(1).map(u=>[u[0],u[1]]),[.223,.992],p],bill:{tip:p,dir:c.dir,o:c},expect:{len:[.9,.98],bill:[.11,.13],height:[.85,1.05],ratio:[.4,.5],bodyLen:[.34,.46]},sdf:(u,v,g)=>e.d(u,v,g),body:{sdf:e.only(["corps","poitrine","aile"]),c:[0,.62],ang:.55}},f}function Yo(n,t,e,i,{camber:s=.01,droop:o=0,levels:r=2,dens:a=40,scallop:c=.4}={}){const l=Math.max(...t.map(g=>g[1])),h=t.map(g=>new Tt(g[0],g[1])),f=Xn.triangulateShape(h,[]);let p=t.map(g=>[g[0],g[1]]),u=f.flat();for(let g=0;g<r;g++){const d=new Map,m=[],M=(x,_)=>{const b=x<_?x+","+_:_+","+x;return d.has(b)||(d.set(b,p.length),p.push([(p[x][0]+p[_][0])/2,(p[x][1]+p[_][1])/2])),d.get(b)};for(let x=0;x<u.length;x+=3){const _=u[x],b=u[x+1],w=u[x+2],T=M(_,b),E=M(b,w),y=M(w,_);m.push(_,T,y,T,b,E,y,E,w,T,E,y)}u=m}const v=g=>{let d=1e9,m=-1e9;for(let M=0;M<t.length;M++){const x=t[M],_=t[(M+1)%t.length];if((x[1]-g)*(_[1]-g)<=0&&x[1]!==_[1]){const b=x[0]+(_[0]-x[0])*(g-x[1])/(_[1]-x[1]);d=Math.min(d,b),m=Math.max(m,b)}}return d>m?[0,0]:[d,m]};for(const g of[1,-1]){const d=[],m=[],M=[];for(const[_,b]of p){const[w,T]=v(Math.min(b,l-1e-4)),E=T>w?(T-_)/(T-w):0,y=b/l,S=e+s*Math.sin(Sn*$i(E))*(1-.6*y)+o*y*y;d.push(_,S,b*g),m.push(0,1,0),M.push(y,E)}const x=g>0?u:u.map((_,b)=>u[b-b%3+[0,2,1][b%3]]);n.push(d,m,x,(_,b,w,T,E)=>({c:i(E[0],E[1]),f:[c,0,0,0],dens:a,flap:Math.min(1,E[0])}),_=>M.slice(_*2,_*2+2))}}function pl(n,t,{top:e,under:i,head:s,bill:o="#1a1a1a",billL:r=.07,neck:a=0,legs:c=0,legCol:l="#8c7846",tail:h=0,tailCol:f=null,q:p=0}){const u=new Ki().add("corps",be([0,0,0],[t*.3,t*.085,t*.095])).add("poitrine",be([t*.14,-.005*t,0],[t*.14,t*.085,t*.088]),t*.04).add("tete",be([t*(.31+a),t*.025,0],[t*.075,t*.06,t*.055]),t*.05);a&&u.add("cou",no([t*.2,0,0],[t*(.31+a),t*.02,0],t*.06,t*.045),t*.03),h&&u.add("queue",be([-t*(.3+h*.5),0,0],[t*h*.6,t*.01,t*.07]),t*.03);const v=t/(p>0?70:p===0?34:22);ho(n,u,[-t*(.4+h),-t*.12,-t*.14,t*(.42+a),t*.12,t*.14],v,(m,M,x,_,b)=>({c:b==="tete"||b==="cou"?Ut(s||e):_[1]>-.1?Ut(e):Ut(i),f:[.3,0,b==="tete"?.2:0,0],dens:400/t}),{aoStep:t*.03});const g=t*(.38+a),d=uo({base:[g-t*.02,t*.02,0],dir:-.05,L:r,w0:t*.022,w1:5e-4,hu0:t*.022,hu1:5e-4,hd0:t*.018,hd1:5e-4,ts:1,pointe:1},0);if(n.pushGeo(d.g,()=>({c:Ut(o),f:[0,0,.5,0]})),c)for(const m of[1,-1]){const M=ki([[-t*.15,-t*.03,.025*m],[-t*.15-c*.5,-t*.045,.028*m],[-t*.15-c,-t*.05,.028*m]],x=>.007*(1-.3*x),6,5);n.pushGeo(M.g,()=>({c:Ut(l),f:[0,0,.2,0]}))}return u}function yx(n=0){const t=new Zi;pl(t,.62,{top:"#8f969f",under:"#a9adb1",head:"#e4e3de",bill:"#d8a63a",billL:.12,neck:-.04,legs:.38,q:n});const e=.9,i=.5,s=[[.11,.02],[.14,i*.6],[.12,i],[.07,.7],[.02,.82],[-.03,.88],[-.07,.9],[-.09,.84],[-.1,.87],[-.12,.8],[-.13,.82],[-.15,.74],[-.16,.7],[-.17,.6],[-.2,.45],[-.2,.2],[-.15,.02]];Yo(t,s,.01,(r,a)=>r>.55?Ut(a<.25?"#3a3d44":"#1c1e23"):a>.55?Ut(r<.5&&a<.7&&r>.4?"#23252a":"#a0a7b0"):Ut("#4e545c"),{camber:.025,droop:-.05,dens:25});const o=t.geometry();return o.userData={tris:t.tris,name:"heron-vol",span:e*2},o}function bx(n=0){const t=new Zi;pl(t,.55,{top:"#4c3422",under:"#5a3e28",head:"#9a8c7c",bill:"#2a2a2a",billL:.04,tail:.5,q:n}),Yo(t,[[.1,.03],[.13,.38],[.09,.55],[.03,.72],[-.02,.76],[-.05,.7],[-.07,.74],[-.09,.66],[-.1,.68],[-.12,.58],[-.14,.4],[-.13,.03]],.01,(o,r)=>Ut(o>.7?"#1e1610":r>.6?"#6a4a30":o>.5&&r<.4?"#8a7a68":"#4a3424"),{camber:.02,droop:.04,dens:30,scallop:.6}),Yo(t,[[-.2,0],[-.2,.05],[-.5,.1],[-.47,.03],[-.5,0]],0,()=>Ut("#5a3c26"),{camber:0,levels:1,dens:30});const s=t.geometry();return s.userData={tris:t.tris,name:"milan",span:1.5},s}function ms({len:n,span:t,body:e,under:i,wingCol:s,wingTip:o=null,tailFork:r=!1,sickle:a=!1,head:c,bill:l="#151515",billL:h,cover:f=null,q:p=-1}){const u=new Zi;pl(u,n,{top:e,under:i,head:c||e,bill:l,billL:h??n*.12,q:p});const v=t/2,g=a?[[n*.08,0],[n*.12,v*.25],[n*.05,v*.6],[-n*.15,v],[-n*.14,v*.82],[-n*.1,v*.4],[-n*.1,0]]:[[n*.1,0],[n*.12,v*.4],[n*.02,v*.8],[-n*.08,v],[-n*.16,v*.9],[-n*.14,v*.5],[-n*.12,0]];Yo(u,g,n*.03,(x,_)=>Ut(o&&x>.55?o:f&&_>.55&&x<.5?f:s),{camber:n*.05,levels:2,dens:300/n,scallop:.3});const d=n*(r?.62:.32),m=r?[[-n*.22,0],[-n*.22,n*.07],[-n*.22-d,n*.16],[-n*.22-d*.55,n*.05],[-n*.22-d*.45,0]]:[[-n*.22,0],[-n*.22,n*.06],[-n*.22-d,n*.09],[-n*.22-d,0]];Yo(u,m,0,()=>Ut(s),{camber:0,levels:1,dens:300/n});const M=u.geometry();return M.userData={tris:u.tris},M}function wx(n=0,t="#121316"){const e=new Zi,i=new Ki().add("corps",be([0,.2,0],[.15,.082,.078],{rz:.25})).add("poitrine",be([.07,.2,0],[.075,.08,.07]),.03).add("queue",be([-.2,.15,0],[.11,.012,.045],{rz:.18}),.02).add("aile",be([-.05,.22,.05],[.16,.045,.03],{rz:.2,mirror:!0}),.01).add("cou",no([.1,.22,0],[.15,.27,0],.05,.04),.02).add("tete",be([.165,.285,0],[.055,.045,.042]),.02);ho(e,i,[-.33,.08,-.1,.24,.35,.1],Be(n,.006,.017),(r,a,c,l,h)=>({c:Ut(t),f:[.3,0,.35,.15],dens:140}),{aoStep:.012});const s=uo({base:[.2,.28,0],dir:-.12,L:.068,w0:.011,w1:.001,hu0:.013,hu1:.0015,hd0:.01,hd1:.001,ts:1,pointe:.8,profil:r=>.004*Math.sin(Sn*r*.8)-.004*r*r},0);e.pushGeo(s.g,()=>({c:Ut("#151515"),f:[0,0,.6,0]}));for(const r of[1,-1]){const a=ki([[0,.14,.03*r],[.01,.07,.032*r],[.02,0,.034*r]],c=>.007*(1-.25*c),6,5);e.pushGeo(a.g,()=>({c:Ut("#1a1a1a"),f:[0,0,.3,0]}))}const o=e.geometry();return o.userData={tris:e.tris,name:"corneille"},o}function Sx(n){const t=new cs({vertexColors:!0,roughness:.85,metalness:0,side:Ne,sheen:.55,sheenRoughness:.55,sheenColor:new zt("#fff1e0")});return t.onBeforeCompile=e=>{e.uniforms.time=n,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute float aFlap; attribute vec4 iAnim; attribute vec4 iPose;
        attribute vec4 aFeat; attribute vec4 aRig; attribute vec3 aPiv;
        uniform float time;
        varying vec3 vObj; varying vec4 vFeat; varying vec4 vRigF;
        mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        vec3 rigPos = position;
        {
          float w = aRig.x > 0. ? aRig.x : aRig.y;
          if (w > 0.) {
            float pitch = aRig.x > 0. ? -iPose.y * w : iPose.z * w;
            float yaw = aRig.x > 0. ? iPose.x * w : 0.;
            vec3 q = rigPos - aPiv;
            q.xy = rot2(pitch) * q.xy; objectNormal.xy = rot2(pitch) * objectNormal.xy;
            q.xz = rot2(-yaw) * q.xz; objectNormal.xz = rot2(-yaw) * objectNormal.xz;
            rigPos = aPiv + q;
          }
        }`).replace("#include <begin_vertex>",`vec3 transformed = rigPos;
        vObj = position; vFeat = aFeat; vRigF = aRig;
        if (aFlap > 0.) {
          float a = iAnim.w + iAnim.y * sin(time * iAnim.x + iAnim.z) * (.75 + .25 * aFlap)
                  + .35 * iAnim.y * aFlap * sin(time * iAnim.x + iAnim.z - .9);
          float az = abs(transformed.z);
          transformed.y += az * sin(a);
          transformed.z *= cos(a);
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vObj; varying vec4 vFeat; varying vec4 vRigF;
        float gH = 0.;           // relief des plumes (en mètres), lu par la normale
        float gLum = 0.;         // clarté du plumage, pour le voile
        vec3 fhash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
        // plumes : (F1 distance au centre, F2 - F1 distance au bord, teinte propre de la plume, position le long)
        vec4 plume(vec3 p) {
          vec3 i = floor(p), f = fract(p); float d1 = 9., d2 = 9., h = 0., lx = 0.;
          for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec3 g = vec3(x, y, z), o = fhash(i + g), r = g + o * .8 + .1 - f;
            float d = length(r) + .35 * r.x;            // les plumes se recouvrent vers l'arrière
            if (d < d1) { d2 = d1; d1 = d; h = o.x; lx = r.x; } else if (d < d2) d2 = d;
          }
          return vec4(d1, d2 - d1, h, lx);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          float dens = vRigF.z;
          vec3 pp = vObj * vec3(.75, 1.6, 1.6) * dens;       // plumes plus longues que larges, couchées vers l'arrière
          float px = length(fwidth(pp));                 // taille d'un pixel en plumes
          float vis = 1. - smoothstep(.3, .7, px);
          float sc = vFeat.x;
          if (sc > 0. && vis > 0.) {
            vec4 pl = plume(pp);
            float edge = 1. - smoothstep(0., .1 + px, pl.y);       // liseré entre deux plumes
            float k;
            if (sc > 1.) {                                // centre sombre, liseré clair (cane, jeunes)
              float e = smoothstep(.32, .72, pl.x - .2 * pl.w);
              k = mix(.52, 1.3, e) * (1. + .1 * (pl.z - .5));
              k = mix(1., k, (sc - 1.) * vis);
            } else {
              // chaque plume : sa teinte, l'ombre de la plume qui la recouvre à l'avant, un fin liseré à l'arrière
              float rear = smoothstep(-.15, .35, pl.w);
              k = 1. + sc * vis * (.22 * (pl.z - .5) - .16 * edge * rear - .1 * smoothstep(.0, -.5, pl.w));
            }
            diffuseColor.rgb *= k;
            // relief : la plume bombée vers sa pointe, une marche à son bord ; en mètres (une plume = 1 / dens)
            // la plume est couchée : sa base glisse sous la plume de devant, sa pointe (vers la queue) se soulève sur
            // celle de derrière ; le relief monte donc d'avant en arrière dans la plume et retombe à son bord arrière
            float hp = clamp(.5 + .7 * pl.w, 0., 1.) + .2 * (pl.z - .5);
            gH = vis * min(abs(sc), 1.) * hp * .09 / max(dens, 1.);
          }
          if (vFeat.y > 0.) {                             // vermiculures
            float K = dens * 14.;
            float wv = sin(vObj.y * K + 2.6 * sin(vObj.x * K * .21 + 1.7 * sin(vObj.z * K * .13)) + 1.3 * sin(vObj.z * K * .31));
            float br = smoothstep(-.2, .6, sin(vObj.x * K * .11 + vObj.y * K * .07));      // lignes interrompues
            float fv = 1. - smoothstep(.25, .6, length(fwidth(vObj * K)) / 6.283);
            diffuseColor.rgb *= 1. - vFeat.y * (.2 * fv * br * smoothstep(.55, .95, wv) + .06 * (1. - fv));
          } else if (vFeat.y < 0.) {                      // lamelles du bec
            float K = 2600.;
            float fl = 1. - smoothstep(.4, .9, length(fwidth(vObj * K)));
            diffuseColor.rgb *= 1. - .14 * fl * smoothstep(.5, .95, sin(vObj.x * K));
          }
          // ligne de flottaison : plumes mouillées
          diffuseColor.rgb *= mix(1., .72 + .28 * smoothstep(-.004, .02, vObj.y), vRigF.w);
          // les blancs ne sont pas des blancs de peinture : un peu chauds dans la masse
          gLum = dot(diffuseColor.rgb, vec3(.3, .55, .15));
          diffuseColor.rgb *= mix(vec3(1.), vec3(1., .968, .925), smoothstep(.45, .8, gLum) * (1. - vFeat.z));
        }`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        // le voile : les plumes claires seulement (pas les becs ni les yeux, brillants)
        material.sheenColor *= smoothstep(.25, .7, gLum) * (1. - vFeat.z) * step(.5, vRigF.z);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, .26, vFeat.z);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // relief des plumes (bump de Mikkelsen sur gH)
          vec3 sp = -vViewPosition;
          vec3 dpx = dFdx(sp), dpy = dFdy(sp);
          vec3 R1 = cross(dpy, normal), R2 = cross(normal, dpx);
          float det = dot(dpx, R1) * faceDirection;
          vec2 dH = vec2(dFdx(gH), dFdy(gH));
          vec3 grad = sign(det) * (dH.x * R1 + dH.y * R2);
          if (abs(det) > 1e-12) normal = normalize(abs(det) * normal - grad);
        }
        {
          float ndv = clamp(abs(dot(normal, normalize(vViewPosition))), 0., 1.);
          // irisation : vert franc de face, bleu violacé en rasant
          vec3 rasant = vec3(dot(diffuseColor.rgb, vec3(.3, .4, .3))) * vec3(.9, .45, 2.2);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(rasant, diffuseColor.rgb * 1.45, smoothstep(.15, .85, ndv)), vFeat.w);
          // velouté des plumes au bord de la silhouette
          diffuseColor.rgb *= 1. + .35 * pow(1. - ndv, 3.) * (1. - vFeat.z);
        }`)},t.customProgramCacheKey=()=>"oiseau-4",t}function Ex(n){const t=new jo({color:16777215,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return t.onBeforeCompile=e=>{e.uniforms.time=n,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iWake;
varying vec4 vWake;
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWake = iWake; vQ = position.xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float time;
varying vec4 vWake;
varying vec2 vQ;`).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`
        // vQ : en longueurs d'oiseau (x vers l'avant) ; le corps occupe |q| < .5 en long, .28 en large
        vec2 q = vQ;
        float body = length(q / vec2(.5, .3));
        float v = vWake.x;
        float contact = exp(-pow(max(body - .92, 0.) / .1, 2.)) * smoothstep(.75, .95, body);
        float rings = 0.;
        for (int i = 0; i < 3; i++) {
          float ph = fract(time * .32 + vWake.y + float(i) / 3.);
          float rr = .95 + ph * 1.6;
          // en nageant, les rides s'écartent derrière en V
          vec2 qq = q - vec2(-ph * v * 1.6, 0.);
          float bd = length(qq / vec2(.5, .3));
          rings += (1. - ph) * (1. - ph) * exp(-pow((bd - rr) / .07, 2.)) * (.7 + .3 * sin(atan(qq.y, qq.x) * 7. + vWake.y));
        }
        // sillage de Kelvin : deux bras à 19,5° derrière l'oiseau, faits de courtes vaguelettes qui s'estompent
        float behind = -q.x;
        float arm = abs(abs(q.y) - behind * .354 - .25) ;
        float crest = .5 + .5 * sin(behind * 22. - time * 5. + vWake.y);
        float vee = v > .02 ? smoothstep(.0, .3, behind) * exp(-pow(arm / .09, 2.)) * crest * exp(-behind * .9) * min(1., v * 4.) : 0.;
        float a = (.3 * contact + .12 * rings + .22 * vee) * vWake.w;
        vec3 c = mix(vec3(.02, .03, .03), vec3(.8, .85, .9), clamp((rings + vee) / (contact * 1.5 + rings + vee + 1e-3), 0., 1.));
        vec4 diffuseColor = vec4(c, a * smoothstep(2.6, 2., length(q)));`)},t.customProgramCacheKey=()=>"remous-1",t}function kc(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const kn=Math.PI*2,Tx=(n,t,e)=>n+(t-n)*e,Ax=n=>new zt(n);class Jh{constructor(t=1){this.pos=[],this.nrm=[],this.col=[],this.flap=[],this.r=kc(t)}add(t,e,{mottle:i=.08,flap:s=null}={}){t.attributes.normal||t.computeVertexNormals();const o=t.index?t.toNonIndexed():t,r=o.attributes.position,a=o.attributes.normal,c=e instanceof zt?e:Ax(e);for(let l=0;l<r.count;l++){this.pos.push(r.getX(l),r.getY(l),r.getZ(l)),this.nrm.push(a.getX(l),a.getY(l),a.getZ(l));const h=1+(this.r()-.5)*2*i;this.col.push(c.r*h,c.g*h,c.b*h),this.flap.push(s?s(r.getX(l),r.getY(l),r.getZ(l)):0)}return this}ell(t,e,i,s,o,r,a,c={}){const l=new qi(1,c.seg||10,c.seg2||7).scale(t,e,i);return c.rz&&l.rotateZ(c.rz),c.ry&&l.rotateY(c.ry),l.translate(s,o,r),this.add(l,a,c)}cyl(t,e,i,s,o,r={}){const a=new G(...t),c=new G(...e),l=c.clone().sub(a),h=l.length(),f=new Qe(s,i,h,r.seg||6,1,!1).translate(0,h/2,0);return f.applyQuaternion(new Ai().setFromUnitVectors(new G(0,1,0),l.normalize())),f.translate(a.x,a.y,a.z),this.add(f,o,r)}tube(t,e,i,s={}){const o=new ui(t.map(a=>new G(...a))),r=new to(o,s.n||10,e,s.seg||6);if(s.taper){const a=r.attributes.position,c=(s.seg||6)+1;for(let l=0;l<a.count;l++){const h=Math.floor(l/c)/(s.n||10),f=o.getPointAt(Math.min(1,h)),p=s.taper(h);a.setXYZ(l,f.x+(a.getX(l)-f.x)*p,f.y+(a.getY(l)-f.y)*p,f.z+(a.getZ(l)-f.z)*p)}}return this.add(r,i,s)}wing(t,e,i,s={}){const o=Math.max(...t.map(r=>r[1]));for(const r of[1,-1]){const a=[],c=t.reduce((h,f)=>[h[0]+f[0]/t.length,h[1]+f[1]/t.length],[0,0]);for(let h=0;h<t.length;h++){const f=t[h],p=t[(h+1)%t.length];a.push(c[0],e,c[1]*r,f[0],e+(s.droop||0)*f[1]/o,f[1]*r,p[0],e+(s.droop||0)*p[1]/o,p[1]*r)}const l=new Se;l.setAttribute("position",new Gt(a,3)),this.add(l,i,{mottle:s.mottle??.05,flap:(h,f,p)=>Math.min(1,Math.abs(p)/o)*(s.flapScale??1)})}return this}geometry(){const t=new Se;t.setAttribute("position",new Gt(this.pos,3)),t.setAttribute("color",new Gt(this.col,3)),t.setAttribute("aFlap",new Gt(this.flap,1)),t.setAttribute("normal",new Gt(this.nrm,3));const e=this.flap.length;return t.setAttribute("aFeat",new Gt(new Float32Array(e*4),4)),t.setAttribute("aRig",new Gt(new Float32Array(e*4).map((i,s)=>s%4===2?100:0),4)),t.setAttribute("aPiv",new Gt(new Float32Array(e*3),3)),t}}const Rx=()=>ms({len:.34,span:.8,body:"#e8eaec",under:"#f4f4f2",wingCol:"#c6ccd4",wingTip:"#8a9098",tailFork:!0,head:"#141414",bill:"#c8281c",billL:.035}),Cx=()=>ms({len:.16,span:.25,body:"#1c8ac8",under:"#d8701c",wingCol:"#0e5a8a",head:"#1270a8",billL:.04}),Px=()=>ms({len:.4,span:.75,body:"#7a8090",under:"#9a8a90",wingCol:"#7a8090",wingTip:"#30343c",cover:"#f0f0f0",head:"#7a8090",bill:"#d8b0a0",billL:.02});function Xu(n,t,e){const i=new Jh(e);i.cyl([0,0,0],[-t*.75,0,0],t*.025,t*.02,n,{seg:4,mottle:.1}),i.ell(t*.12,t*.05,t*.05,t*.1,0,0,n),i.ell(t*.04,t*.05,t*.08,t*.22,0,0,"#1a2a3a");const s=[[t*.06,0],[t*.07,t*.45],[t*.02,t*.5],[-t*.02,t*.45],[-t*.01,0]];return i.wing(s,t*.04,"#c8d4dc",{mottle:.02}),i.wing(s.map(([o,r])=>[o-t*.1,r]),t*.04,"#c8d4dc",{mottle:.02}),i.geometry()}function Lx(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Mo=(n,t,e)=>n>=t&&n<=e;async function Dx(n,t,{low:e,shoreAt:i}={}){const s=new Le;s.name="faune";const o={value:0},r=Sx(o),a=kc(2008),c=n.levels.lake,l=4,h=Math.ceil((c.x1-c.x0)/l),f=Math.ceil((c.z1-c.z0)/l),p=new Float32Array(h*f);for(let xt=0;xt<f;xt++)for(let ht=0;ht<h;ht++){const ut=c.x0+(ht+.5)*l,Nt=c.z0+(xt+.5)*l;p[ht+xt*h]=n.heightAt(ut,Nt)<-.15?1e6:0}const u=l,v=l*Math.SQRT2;for(let xt=0;xt<f;xt++)for(let ht=0;ht<h;ht++){const ut=ht+xt*h;p[ut]&&(ht>0&&(p[ut]=Math.min(p[ut],p[ut-1]+u)),xt>0&&(p[ut]=Math.min(p[ut],p[ut-h]+u),ht>0&&(p[ut]=Math.min(p[ut],p[ut-h-1]+v)),ht<h-1&&(p[ut]=Math.min(p[ut],p[ut-h+1]+v))))}for(let xt=f-1;xt>=0;xt--)for(let ht=h-1;ht>=0;ht--){const ut=ht+xt*h;p[ut]&&(ht<h-1&&(p[ut]=Math.min(p[ut],p[ut+1]+u)),xt<f-1&&(p[ut]=Math.min(p[ut],p[ut+h]+u),ht<h-1&&(p[ut]=Math.min(p[ut],p[ut+h+1]+v)),ht>0&&(p[ut]=Math.min(p[ut],p[ut+h-1]+v))))}const g=(xt,ht)=>{const ut=Math.floor((xt-c.x0)/l),Nt=Math.floor((ht-c.z0)/l);return ut<0||Nt<0||ut>=h||Nt>=f?0:p[ut+Nt*h]},d=(xt,ht)=>{const ut=[];for(let Nt=0;Nt<p.length;Nt++)p[Nt]>=xt&&p[Nt]<=ht&&ut.push(Nt);return ut},m=xt=>[c.x0+(xt%h+.5)*l,c.z0+(Math.floor(xt/h)+.5)*l],M=d(4,16),x=d(40,1e5),_=d(3,6),b=d(8,200),w=(xt,ht=a)=>m(xt[Math.floor(ht()*xt.length)]),T=(xt,ht)=>t?t.heightAt(xt,ht):0,E=new Ee,y=new Ai,S=new Ai,A=new G,P=new G,z=new G(0,1,0);new G(1,0,0);const O=new Ee().makeScale(0,0,0),I=new G(1e9,0,0);function U(xt,ht,ut){const Nt=xt.clone(),Ft=new Rn(new Float32Array(ht*4),4),Zt=new Rn(new Float32Array(ht*4),4);Nt.setAttribute("iAnim",Ft),Nt.setAttribute("iPose",Zt);const Et=new ko(Nt,r,ht);Et.name=ut,Et.frustumCulled=!1;for(let D=0;D<ht;D++)Et.setMatrixAt(D,O);return s.add(Et),{mesh:Et,anim:Ft,pose:Zt}}function L(xt,ht,ut,Nt=null,{lod:Ft=40,cap:Zt=6}={}){const Et=U(xt,ht,ut),D=Nt?U(Nt,Math.min(Zt,ht),ut+"-pres"):null,j=new Float32Array(ht*16),rt=new Uint8Array(ht),lt=new Float32Array(ht*4),nt=new Float32Array(ht*4),St=new Ee;return{n:ht,set(wt,qt,it,bt,Lt,Ot=0,ne=0,le=1){y.setFromAxisAngle(z,Lt),(Ot||ne)&&y.multiply(S.setFromEuler(new jn(ne,0,Ot,"ZXY"))),E.compose(A.set(qt,it,bt),y,P.set(le,le,le)).toArray(j,wt*16),rt[wt]=1},hide(wt){rt[wt]=0},flap(wt,qt,it,bt,Lt){lt[wt*4]=qt,lt[wt*4+1]=it,lt[wt*4+2]=bt,lt[wt*4+3]=Lt},pose(wt,qt=0,it=0,bt=0){nt[wt*4]=qt,nt[wt*4+1]=it,nt[wt*4+2]=bt},done(){let wt=0;const qt=Ft*Ft;for(let it=0;it<ht;it++){if(Et.anim.array.set(lt.subarray(it*4,it*4+4),it*4),Et.pose.array.set(nt.subarray(it*4,it*4+4),it*4),!rt[it]){Et.mesh.setMatrixAt(it,O);continue}St.fromArray(j,it*16);const bt=j[it*16+12]-I.x,Lt=j[it*16+13]-I.y,Ot=j[it*16+14]-I.z;D&&wt<D.mesh.instanceMatrix.count&&bt*bt+Lt*Lt+Ot*Ot<qt?(D.mesh.setMatrixAt(wt,St),D.anim.array.set(lt.subarray(it*4,it*4+4),wt*4),D.pose.array.set(nt.subarray(it*4,it*4+4),wt*4),Et.mesh.setMatrixAt(it,O),wt++):Et.mesh.setMatrixAt(it,St)}Et.mesh.instanceMatrix.needsUpdate=!0,Et.anim.needsUpdate=!0,Et.pose.needsUpdate=!0,D&&(D.mesh.count=wt,D.mesh.instanceMatrix.needsUpdate=!0,D.anim.needsUpdate=!0,D.pose.needsUpdate=!0)}}}const F=96,H=new si(6,6).rotateX(-Math.PI/2),Y=new Rn(new Float32Array(F*4),4);H.setAttribute("iWake",Y);const K=new ko(H,Ex(o),F);K.name="remous",K.frustumCulled=!1,K.renderOrder=2,K.count=0,s.add(K);function ot(xt,ht,ut,Nt,Ft,Zt,Et){const D=K.count;D>=F||(xt-I.x)**2+(ut-I.z)**2>14400||(y.setFromAxisAngle(z,Nt),K.setMatrixAt(D,E.compose(A.set(xt,ht+.004,ut),y,P.set(Ft,1,Ft))),Y.setXYZW(D,Zt,Et,Ft,1),K.count=D+1)}const gt=(xt,ht)=>Math.atan2(-ht,xt);function Mt(xt,ht,ut,Nt,Ft={}){for(const Zt of xt)Zt.a=a()*kn,Zt.v=Nt*(.6+.8*a()),Zt.ph=a()*100;return Zt=>{xt.forEach((Et,D)=>{const j=g(Et.x,Et.z),rt=g(Et.x+6,Et.z)-g(Et.x-6,Et.z),lt=g(Et.x,Et.z+6)-g(Et.x,Et.z-6),nt=j<ut[0]?Math.atan2(lt,rt):j>ut[1]?Math.atan2(-lt,-rt):null;if(nt!==null&&(rt||lt)){let ce=nt-Et.a;ce=Math.atan2(Math.sin(ce),Math.cos(ce)),Et.a+=Math.sign(ce)*Math.min(Math.abs(ce),Zt*.8)}else Et.a+=Math.sin(o.value*.07+Et.ph)*Zt*.25;const St=Ft.jerky?.55+.45*Math.sin(o.value*9+Et.ph):1,wt=Ft.pause&&Math.sin(o.value*.05+Et.ph)>.3?.05:1,qt=Et.x+Math.cos(Et.a)*Et.v*Zt*St*wt,it=Et.z+Math.sin(Et.a)*Et.v*Zt*St*wt;g(qt,it)>.5?(Et.x=qt,Et.z=it):Et.a+=Math.PI*.6;let bt=0;const Lt=o.value;if(Ft.dabble){const ce=Math.sin(Lt*.21+Et.ph*3);ce>.93&&(bt=-1.1*Math.min(1,(ce-.93)*25))}let Ot=.35*Math.sin(Lt*.23+Et.ph)+.25*Math.sin(Lt*.61+Et.ph*2.3),ne=0,le=0;if(Ft.kind==="canard"&&!bt){const ce=Math.sin(Lt*.11+Et.ph*5);if(ce>.9){const se=Math.min(1,(ce-.9)*30);Ot=Tx(Ot,2.5*Math.sign(Math.sin(Et.ph))+.15*Math.sin(Lt*7),se),ne=.55*se}}if(Ft.kind==="cygne"){const ce=Math.sin(Lt*.08+Et.ph*4);ce>.88&&(ne=1.25*Math.min(1,(ce-.88)*20))}if(Ft.kind==="poule"){const ce=St*wt;ne=.22*Math.max(0,Math.sin(Lt*9+Et.ph))*(wt>.5?1:0),le=.35*Math.pow(Math.max(0,Math.sin(Lt*4.5+Et.ph*2)),6)*(ce>.1?1:.4),Ot*=.6}const we=gt(Math.cos(Et.a),Math.sin(Et.a)),pe=T(Et.x,Et.z);ht.set(D,Et.x,pe-(Ft.sink||0),Et.z,we,bt,0,Et.s||1),ht.pose(D,Ot,ne,le),ot(Et.x,pe,Et.z,we,Ft.len||.45,Et.v*St*wt,Et.ph)}),ht.done()}}const tt=[];for(const[xt,ht]of[[.12,2],[.2,3],[.29,2],[.38,3],[.46,2],[.53,2]]){const[ut,Nt]=Hh(xt,700+a()*150);for(let Ft=0;Ft<ht;Ft++)tt.push({x:ut+(a()-.5)*8,z:Nt+(a()-.5)*8})}{const xt=100*Math.PI/180;tt.push({x:-732.9+Math.sin(xt)*62,z:-187.8-Math.cos(xt)*62})}for(let xt=0;xt<3;xt++){const[ht,ut]=w(M);tt.push({x:ht,z:ut},{x:ht+3,z:ut+2})}const k=L(Vu(0),tt.length,"cygnes",e?null:Vu(1),{cap:4}),q=Mt(tt,k,[6,400],.12,{kind:"cygne",len:1.05}),$=[],Q=[];for(let xt=0;xt<(e?8:16);xt++){const[ht,ut]=w(M),Nt=2+Math.floor(a()*4);for(let Ft=0;Ft<Nt;Ft++)(Ft%2?Q:$).push({x:ht+(a()-.5)*6,z:ut+(a()-.5)*6})}const J=L(Ar(!0,0),$.length,"colverts",e?null:Ar(!0,1)),at=L(Ar(!1,0),Q.length,"canes",e?null:Ar(!1,1)),_t=Mt($,J,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),R=Mt(Q,at,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),V=[];for(let xt=0;xt<(e?8:18);xt++){const[ht,ut]=w(_);V.push({x:ht,z:ut})}const X=L(Gu(0),V.length,"poules-d-eau",e?null:Gu(1),{cap:4}),W=Mt(V,X,[3,9],.3,{jerky:!0,pause:!0,kind:"poule",len:.27}),et=n.meta.lake.islands[0]||[],ft=(xt,ht,ut)=>{let Nt=!1;for(let Ft=0,Zt=ut.length-1;Ft<ut.length;Zt=Ft++){const[Et,D]=ut[Ft],[j,rt]=ut[Zt];D>ht!=rt>ht&&xt<(j-Et)*(ht-D)/(rt-D)+Et&&(Nt=!Nt)}return Nt},ct=et.reduce((xt,[ht,ut])=>[xt[0]+ht/et.length,xt[1]+ut/et.length],[0,0]),dt=[];try{const xt=await(await fetch(n.url("trees.json"))).json();for(const[ht,ut,Nt,Ft]of xt)if(et.length&&ft(ht,ut,et)){const Zt=a()*kn,Et=n.heightAt(ht,ut);dt.push({x:ht+Math.cos(Zt)*Ft*.45,y:Et+Nt*.9,z:ut+Math.sin(Zt)*Ft*.45})}}catch{}if(!dt.length&&et.length)for(let xt=0;xt<6;xt++)dt.push({x:ct[0]+(a()-.5)*30,y:6,z:ct[1]+(a()-.5)*10});const Rt=new Jh(21).add(new Qe(.45,.3,.22,9).translate(0,-.1,0),"#3a2c1e",{mottle:.3}).geometry(),Dt=L(Rt,Math.min(dt.length,14),"nids");dt.slice(0,14).forEach((xt,ht)=>Dt.set(ht,xt.x,xt.y-.15,xt.z,a()*kn)),Dt.done();const N=[];for(let xt=0;xt<40;xt++){const[ht,ut]=w(_);N.push({x:ht,z:ut})}const C=[],Z=e?10:18;for(let xt=0;xt<Z;xt++){const ht=xt<Math.min(8,dt.length),ut=ht?dt[xt]:N[xt%N.length];C.push({mode:"stand",at:{...ut,y:ht?ut.y:null},yaw:a()*kn,wait:10+a()*120,perched:ht,ph:a()*100})}const st=L(Wu(0),Z,"herons",e?null:Wu(1),{cap:3}),mt=L(yx(),Z,"herons-en-vol");function pt(xt,ht){C.forEach((ut,Nt)=>{if(ut.mode==="stand"){ut.wait-=xt;const Ft=ut.at.y??T(ut.at.x,ut.at.z)-.25,Zt=Math.sin(o.value*.3+ut.ph),Et=Zt>.97?Math.min(1,(Zt-.97)*60):0;if(st.set(Nt,ut.at.x,Ft,ut.at.z,ut.yaw),st.pose(Nt,.3*Math.sin(o.value*.09+ut.ph),.15+1*Et,0),mt.hide(Nt),ut.wait<0&&ht){const D=ut.perched?N[Math.floor(a()*N.length)]:dt.length?dt[Math.floor(a()*dt.length)]:N[0],j={x:ut.at.x,y:Ft,z:ut.at.z},rt=D.y??T(D.x,D.z)-.25,lt=Math.hypot(D.x-j.x,D.z-j.z);ut.mode="fly",ut.from=j,ut.to={x:D.x,y:rt,z:D.z},ut.t=0,ut.dur=Math.max(6,lt/8.5),ut.top=Math.min(35,8+lt*.06),ut.perched=D.y!=null,mt.flap(Nt,13.5,.55,ut.ph,.05)}else ut.wait<0&&(ut.wait=30)}else{ut.t+=xt/ut.dur;const Ft=Math.min(1,ut.t),Zt=ut.from,Et=ut.to,D=Zt.x+(Et.x-Zt.x)*Ft,j=Zt.z+(Et.z-Zt.z)*Ft,rt=Zt.y+(Et.y-Zt.y)*Ft+ut.top*4*Ft*(1-Ft)+1.2,lt=gt(Et.x-Zt.x,Et.z-Zt.z);mt.set(Nt,D,rt,j,lt,(1-2*Ft)*.12),st.hide(Nt),Ft>=1&&(ut.mode="stand",ut.at=Et,ut.yaw=lt,ut.wait=60+a()*240)}}),st.done(),mt.done()}const Wt=ms({len:.18,span:.33,body:"#101a3a",under:"#e2d2b8",wingCol:"#0c1228",tailFork:!0,head:"#6a2a1a"}),Ct=ms({len:.17,span:.42,body:"#1c1814",under:"#2a241e",wingCol:"#16120e",tailFork:!1,sickle:!0}),jt=ms({len:.2,span:.38,body:"#16181a",under:"#202224",wingCol:"#1a1c20",tailFork:!1}),Kt=ms({len:.46,span:.95,body:"#121316",under:"#16171a",wingCol:"#101114",tailFork:!1}),vt=e?12:26,Bt=e?10:22,ie=e?20:50,Qt=L(Wt,vt,"hirondelles"),kt=L(Ct,Bt,"martinets"),ae=L(bx(),2,"milans"),B=L(Rx(),3,"sternes"),It=L(Cx(),1,"martin-pecheur"),Ht=L(wx(),6,"corneilles"),Xt=L(Kt,3,"corneilles-en-vol"),At=L(Px(),3,"pigeons"),yt=L(jt,ie,"etourneaux"),te=[L(Xu("#2a6ad8",.035,41),10,"agrions"),L(Xu("#8a6a3a",.07,42),4,"aeschnes")],fe=(xt,ht)=>Array.from({length:xt},()=>({p:[a()*kn,a()*kn,a()*kn,a()*kn],w:ht*(.7+.6*a()),k:a()})),Ce=fe(vt,.35),Me=fe(Bt,.25),Cn=fe(ie,1),Tn=[{c:[0,0],R:90,w:.05,ph:0,h:110},{c:[0,0],R:70,w:-.065,ph:2,h:150}],Ci=[0,1,2].map(xt=>({ph:a()*kn,c:w(x),R:40+30*a()})),Ae={swallow:null,crow:[],last:new G(1e9,0,0)},Pt=new Map;function oe(xt,ht,ut){let Nt=null,Ft=1e12;for(let Zt=0;Zt<500;Zt++){const[Et,D]=m(ut[Math.floor(a()*ut.length)]),j=(Et-xt)**2+(D-ht)**2;j<Ft&&(Ft=j,Nt=[Et,D])}return Nt}function ue(xt){Ae.last.copy(xt.position),Ae.swallow=oe(xt.position.x,xt.position.z,b.length?b:x),Ae.crow=[];for(let ht=0;ht<200&&Ae.crow.length<6;ht++){const ut=a()*kn,Nt=25+a()*95,Ft=xt.position.x+Math.cos(ut)*Nt,Zt=xt.position.z+Math.sin(ut)*Nt,Et=n.heightAt(Ft,Zt);Et>.5&&Et<8&&(!i||i(Ft,Zt)>8)&&Ae.crow.push({x:Ft,y:Et,z:Zt,yaw:a()*kn,ph:a()*50})}Ae.edge=oe(xt.position.x,xt.position.z,_)}function de(xt,ht,ut,Nt,Ft){const[Zt,Et,D,j]=xt.p,rt=xt.w;return[ut*(Math.sin(rt*ht+Zt)*.7+.3*Math.sin(2.3*rt*ht+Et)),Nt+Ft*(.5+.5*Math.sin(1.7*rt*ht+D)),ut*(Math.cos(rt*ht+Zt)*.7+.3*Math.sin(1.9*rt*ht+j))]}function ge(xt,ht,ut,Nt,Ft,Zt,Et=0){const D=Pt.get(ut);if(D){const j=Nt-D[0],rt=Zt-D[2],lt=Ft-D[1],nt=Math.hypot(j,rt),St=nt>1e-5?gt(j,rt):D[3];let wt=St-D[3];wt=Math.atan2(Math.sin(wt),Math.cos(wt));const qt=Math.max(-.9,Math.min(.9,wt*25))+Et;xt.set(ht,Nt,Ft,Zt,St,Math.atan2(lt,nt+1e-4)*.8,-qt),Pt.set(ut,[Nt,Ft,Zt,St])}else Pt.set(ut,[Nt,Ft,Zt,0]),xt.set(ht,Nt,Ft,Zt,0)}function De(xt,ht,ut,Nt,Ft){ut&&ut.position.distanceTo(Ae.last)>150&&ue(ut);const Zt=ut?ut.position.x:0,Et=ut?ut.position.z:0,D=Ft&&Mo(Nt,100,265)&&Ae.swallow;for(let it=0;it<vt;it++){if(!D){Qt.hide(it);continue}const bt=Ce[it],[Lt,Ot,ne]=de(bt,ht,70+40*bt.k,.6,3);ge(Qt,it,"sw"+it,Ae.swallow[0]+Lt,T(Ae.swallow[0]+Lt,Ae.swallow[1]+ne)+Ot,Ae.swallow[1]+ne),Qt.flap(it,55,.75*(Math.sin(ht*1.3+bt.p[0])>-.3?1:.05),bt.p[1],0)}Qt.done();const j=Ft&&Mo(Nt,120,218);for(let it=0;it<Bt;it++){if(!j){kt.hide(it);continue}const bt=Me[it],[Lt,Ot,ne]=de(bt,ht,160,25,60);ge(kt,it,"sf"+it,Zt+Lt,Ot+5,Et+ne),kt.flap(it,48,.55*(Math.sin(ht*.9+bt.p[2])>0?1:.05),bt.p[1],0)}kt.done();const rt=Ft&&Mo(Nt,70,232);Tn.forEach((it,bt)=>{if(!rt){ae.hide(bt);return}const Lt=it.ph+it.w*ht,Ot=150+Math.cos(Lt)*it.R+200*Math.sin(ht*.004+bt),ne=-100+Math.sin(Lt)*it.R;ge(ae,bt,"k"+bt,Ot,it.h+10*Math.sin(ht*.03+bt),ne,0),ae.flap(bt,3,.04+(Math.sin(ht*.07+bt*3)>.97?.4:0),bt,-.06)}),ae.done();const lt=Ft&&Mo(Nt,122,228);Ci.forEach((it,bt)=>{if(!lt){B.hide(bt);return}const Lt=(ht*.05+it.ph)%1,Ot=it.ph+ht*.12,ne=it.c[0]+Math.cos(Ot)*it.R,le=it.c[1]+Math.sin(Ot*1.3)*it.R;let we=7+2*Math.sin(ht*.5+bt),pe=.6;if(Lt>.8&&Lt<.9&&(pe=.8),Lt>=.9){const ce=(Lt-.9)/.1;we=7*(1-Math.sin(ce*Math.PI))+.1,pe=.1}ge(B,bt,"t"+bt,ne,T(ne,le)+we,le),B.flap(bt,20,pe,it.ph,.1)}),B.done();const nt=ht%97/97;if(Ft&&Ae.edge&&nt<.06){const it=nt/.06,bt=1.1,Lt=Ae.edge[0]+Math.cos(bt)*(it-.5)*80,Ot=Ae.edge[1]+Math.sin(bt)*(it-.5)*80;ge(It,0,"kf",Lt,T(Lt,Ot)+.9,Ot),It.flap(0,70,.7,0,0)}else It.hide(0);It.done();for(let it=0;it<6;it++){const bt=Ae.crow[it];if(!Ft||!bt){Ht.hide(it);continue}bt.x+=Math.cos(bt.yaw)*.15*xt*(Math.sin(ht*.4+bt.ph)>.5?1:0),bt.z+=Math.sin(bt.yaw)*.15*xt*(Math.sin(ht*.4+bt.ph)>.5?1:0),bt.yaw+=Math.sin(ht*.2+bt.ph)*xt*.4,Ht.set(it,bt.x,n.heightAt(bt.x,bt.z),bt.z,gt(Math.cos(bt.yaw),Math.sin(bt.yaw)),Math.sin(ht*2.1+bt.ph)>.6?-.6:0)}Ht.done();for(let it=0;it<3;it++){if(!Ft){Xt.hide(it),At.hide(it);continue}const bt={p:[it,it*2,it*3,it*4],w:.02+.01*it},[Lt,Ot,ne]=de(bt,ht,260,18,25);ge(Xt,it,"cf"+it,Zt+Lt,n.heightAt(Zt+Lt,Et+ne)+Ot,Et+ne),Xt.flap(it,18,.5,it,0);const[le,we,pe]=de({p:[it+5,it,it+1,it+2],w:.03+.01*it},ht,220,14,20);ge(At,it,"pg"+it,Zt-le,n.heightAt(Zt-le,Et+pe)+we,Et+pe),At.flap(it,24,.6*(Math.sin(ht*.8+it)>-.5?1:.05),it,.05)}Xt.done(),At.done();const St=Ft&&(Nt>250||Nt<80),wt=ht%180/180;for(let it=0;it<ie;it++){if(!St||wt>.3){yt.hide(it);continue}const bt=wt/.3,Lt=Cn[it],Ot=Zt-400+800*bt,ne=Et-150+60*Math.sin(bt*6),le=40+10*Math.sin(bt*9),we=Ot+14*Math.sin(Lt.p[0]+ht*.9)+6*Math.sin(Lt.p[1]+ht*2.1),pe=le+6*Math.sin(Lt.p[2]+ht*1.3),ce=ne+14*Math.cos(Lt.p[3]+ht*.8);ge(yt,it,"st"+it,we,pe,ce),yt.flap(it,40,.6,Lt.p[0],0)}yt.done();const qt=Ft&&Mo(Nt,125,265)&&Ae.edge&&ut;te.forEach((it,bt)=>{for(let Lt=0;Lt<it.n;Lt++){if(!qt){it.hide(Lt);continue}const Ot=Lt*7.1+bt*3.3,ne=Math.floor(ht/(1.5+Lt%3)+Ot),le=kc(ne*31+Lt),we=Zt+(Ae.edge[0]-Zt)*Math.min(1,18/Math.max(1,Math.hypot(Ae.edge[0]-Zt,Ae.edge[1]-Et))),pe=Et+(Ae.edge[1]-Et)*Math.min(1,18/Math.max(1,Math.hypot(Ae.edge[0]-Zt,Ae.edge[1]-Et))),ce=we+(le()-.5)*14+.05*Math.sin(ht*7+Ot),se=pe+(le()-.5)*14+.05*Math.cos(ht*6+Ot),Fe=Math.max(T(ce,se),n.heightAt(ce,se));it.set(Lt,ce,Fe+.3+le()*.7+.03*Math.sin(ht*5+Ot),se,le()*kn,0,0,bt?1.4:1),it.flap(Lt,120,.5,Ot,0)}it.done()})}function We(xt,ht,ut,Nt,Ft){o.value=ht,Ft&&I.copy(Ft.position),K.count=0;const Zt=Lx(Nt.month??5,Nt.day??20),Et=(Nt.night||0)<.5&&(ut?.sunDir?ut.sunDir.y>-.05:!0);q(xt),_t(xt),R(xt),W(xt),pt(xt,Et),De(xt,ht,Ft,Zt,Et),K.instanceMatrix.needsUpdate=!0,Y.needsUpdate=!0}return{group:s,update:We}}function Hc(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Hi=Math.PI*2,Lo=[{name:"butome",h:1.2,w:.7,grow:[130,290],bloom:[160,230]},{name:"salicaire",h:1.2,w:.6,grow:[120,300],bloom:[185,245]},{name:"reine-des-prés",h:1.3,w:.7,grow:[110,300],bloom:[170,230]},{name:"laîche",h:1,w:.9,grow:[0,366],bloom:[120,170],dry:!0},{name:"tulipe sauvage",h:.4,w:.22,grow:[70,150],bloom:[95,125]},{name:"renoncule",h:.55,w:.35,grow:[80,260],bloom:[125,190],meadow:!0},{name:"marguerite",h:.5,w:.3,grow:[60,300],bloom:[125,200],meadow:!0},{name:"trèfle",h:.25,w:.25,grow:[90,280],bloom:[140,220],meadow:!0},{name:"cardamine",h:.35,w:.22,grow:[70,160],bloom:[95,135],meadow:!0},{name:"lychnis",h:.55,w:.3,grow:[100,220],bloom:[135,185],meadow:!0}],Yi=Lo.length;function Ix(){const e=128*Yi,i=256*2,s=()=>{const _=document.createElement("canvas");return _.width=e,_.height=i,[_,_.getContext("2d")]},[o,r]=s(),[a,c]=s();r.fillStyle="#4a5a2a",r.fillRect(0,0,e,i),c.fillStyle="#000",c.fillRect(0,0,e,i);const l=_=>{_(r,!1),_(c,!0)},h=_=>_?"#fff":null,f=(_,b,w)=>l((T,E)=>{T.strokeStyle=h(E)||w,T.lineWidth=b,T.lineCap="round",T.beginPath(),_.forEach(([y,S],A)=>A?T.lineTo(y,S):T.moveTo(y,S)),T.stroke()}),p=(_,b,w,T,E,y,S=0)=>l((A,P)=>{const z=(_+w)/2+S,O=(b+T)/2,I=-(T-b),U=w-_,L=Math.hypot(I,U)||1;A.fillStyle=h(P)||y,A.beginPath(),A.moveTo(_-I/L*E,b-U/L*E),A.quadraticCurveTo(z-I/L*E*.8,O-U/L*E*.8,w,T),A.quadraticCurveTo(z+I/L*E*.8,O+U/L*E*.8,_+I/L*E,b+U/L*E),A.fill()}),u=(_,b,w,T)=>l((E,y)=>{E.fillStyle=h(y)||T,E.beginPath(),E.arc(_,b,w,0,Hi),E.fill()}),v=(_,b,w,T,E,y)=>{l((S,A)=>{S.fillStyle=h(A)||E,S.beginPath();for(let P=0;P<T*2;P++){const z=P/(T*2)*Hi,O=P%2?w*.45:w;S.lineTo(_+Math.cos(z)*O,b+Math.sin(z)*O)}S.fill()}),y&&u(_,b,w*.3,y)},g=["#3f5a22","#4d6a2a","#5a7430","#36501e","#62803a"];for(let _=0;_<Yi;_++)for(let b=0;b<2;b++){const w=Hc(_*17+b*5+3),T=_*128,E=b*256,y=b===0,S=T+128/2,A=E+256-2,P=()=>g[Math.floor(w()*g.length)],z=Lo[_].name;if(z==="butome"){for(let O=0;O<11;O++){const I=(w()-.5)*.5;p(S+(w()-.5)*16,A,S+Math.sin(I)*120,A-150-w()*70,2.2,P(),(w()-.5)*20)}if(y)for(let O=0;O<3;O++){const I=S+(w()-.5)*50,U=E+18+w()*25;f([[S+(w()-.5)*6,A],[I,U]],2,"#4a6a2a");for(let L=0;L<14;L++){const F=-Math.PI/2+(w()-.5)*2.6,H=10+w()*14,Y=I+Math.cos(F)*H,K=U+Math.sin(F)*H*.8;f([[I,U],[Y,K]],1,"#5a7a3a"),v(Y,K,4.5,3,w()<.5?"#e7a6bf":"#d88aa8","#8a2a4a")}}}else if(z==="salicaire"||z==="reine-des-prés"){const O=4+Math.floor(w()*3);for(let I=0;I<O;I++){const U=S+(w()-.5)*30,L=E+15+w()*40,F=U+(w()-.5)*30;f([[U,A],[F,L]],2.2,z==="salicaire"?"#5a4a2a":"#6a3a2a");for(let H=A-20;H>L+50;H-=14){const Y=(A-H)/(A-L),K=U+(F-U)*Y;p(K,H,K-22-w()*8,H-8-w()*10,3.5,P(),3),p(K,H,K+22+w()*8,H-8-w()*10,3.5,P(),-3)}if(y&&z==="salicaire")for(let H=L;H<L+70;H+=3){const Y=(A-H)/(A-L),K=U+(F-U)*Y,ot=3+5*(H-L)/70;u(K+(w()-.5)*ot*2,H,2.4+w(),w()<.5?"#a02c86":"#b8489c")}if(y&&z==="reine-des-prés")for(let H=0;H<5;H++){const Y=F+(w()-.5)*34,K=L+4+w()*22;f([[F,L+30],[Y,K]],1.2,"#5a4a2a");for(let ot=0;ot<26;ot++){const gt=w()*Hi,Mt=Math.sqrt(w())*9;u(Y+Math.cos(gt)*Mt*1.3,K+Math.sin(gt)*Mt*.6,1.2+w()*1.1,w()<.6?"#efe6c2":w()<.7?"#e2d6a6":"#f6f0da")}}}}else if(z==="laîche"){for(let O=0;O<34;O++){const I=(w()-.5)*1.6,U=140+w()*100,L=w()<.15;p(S+(w()-.5)*20,A,S+Math.sin(I)*U*.7,A-Math.cos(I)*U,2,L?"#8a7a4a":w()<.5?"#4f6a3a":"#5d7a44",I*40)}if(y)for(let O=0;O<6;O++){const I=S+(w()-.5)*40,U=E+20+w()*40;f([[S,A],[I,U]],1.5,"#5a6a3a");for(let L=0;L<3;L++)p(I,U+L*14,I+(w()-.5)*6,U+L*14-12,2.6,"#3a2a1a")}}else if(z==="tulipe sauvage"){for(let O=0;O<3;O++)p(S+(w()-.5)*10,A,S+(w()-.5)*70,A-90-w()*50,4,"#6a8a6a",(w()-.5)*16);if(y){const O=S+(w()-.5)*20,I=E+40;f([[S,A],[O+8,I-6],[O+14,I+6]],2,"#6a8a5a");for(let U=0;U<6;U++){const L=Math.PI/2+(U-2.5)*.35;p(O+14,I+4,O+14+Math.cos(L)*26,I+4+Math.sin(L)*30,5,U%2?"#f2d21e":"#e8c414")}}}else{for(let I=0;I<9;I++){const U=(w()-.5)*2.2;p(S,A,S+Math.sin(U)*40,A-12-w()*30,4,P(),U*10)}const O=y?3+Math.floor(w()*4):0;for(let I=0;I<O;I++){const U=S+(w()-.5)*70,L=E+20+w()*60;if(f([[S+(w()-.5)*8,A],[U,L]],1.6,"#4a6a2a"),z==="renoncule")u(U,L,8,"#f5d200"),u(U,L,3,"#d8a800");else if(z==="marguerite"){for(let F=0;F<16;F++){const H=F/16*Hi;p(U,L,U+Math.cos(H)*13,L+Math.sin(H)*9,2.2,"#f8f8f2")}u(U,L,4,"#e8b800")}else if(z==="trèfle")for(let F=0;F<24;F++)u(U+(w()-.5)*11,L+(w()-.5)*11,2.2,w()<.5?"#c85a8a":"#d880a8");else if(z==="cardamine")for(let F=0;F<6;F++)v(U+(w()-.5)*14,L+(w()-.5)*10,5,4,"#e2d0ee","#c0a0d0");else if(z==="lychnis")for(let F=0;F<3;F++)v(U+(w()-.5)*12,L+(w()-.5)*10,7,5,"#e0709e","#a03060")}}}const d=o.getContext("2d").getImageData(0,0,e,i).data,m=a.getContext("2d").getImageData(0,0,e,i).data,M=new Uint8Array(e*i*4);for(let _=0;_<M.length;_+=4)M[_]=d[_],M[_+1]=d[_+1],M[_+2]=d[_+2],M[_+3]=m[_];const x=new ti(M,e,i,fn);return x.flipY=!1,x.generateMipmaps=!0,x.minFilter=Wn,x.magFilter=je,x.anisotropy=4,x.needsUpdate=!0,x}const Ux=`
  attribute vec4 iPos;    // x, y, z, rotation
  attribute vec4 iData;   // espèce, hauteur, largeur, graine
  uniform float grow[${Yi}], bloom[${Yi}], time, wind, maxDist;
  varying vec2 vUv;
  varying float vType, vFlower, vSeed, vDry;
  varying vec3 vWorld, vN;
  uniform float dry;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    int t = int(iData.x + .5);
    float g = grow[t];
    float d = distance(iPos.xyz, cameraPosition);
    if (g <= .01 || d > maxDist) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float c = cos(iPos.w), s = sin(iPos.w);
    vec3 p = vec3(position.x * iData.z, position.y * iData.y * g, position.z * iData.z);
    p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
    float sway = position.y * position.y * iData.y * (.04 + .06 * wind);
    p.x += sway * sin(time * 1.7 + iData.w * 6.3 + iPos.x * .3);
    p.z += sway * .6 * sin(time * 1.3 + iData.w * 4.1 + iPos.z * .3);
    vec3 world = iPos.xyz + p;
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    vUv = uv;
    vType = iData.x;
    vFlower = step(fract(iData.w * 7.77), bloom[t]);
    vSeed = iData.w;
    vWorld = world;
    vN = normalize(vec3(c * normal.x - s * normal.z, normal.y, s * normal.x + c * normal.z));
    vDry = dry * step(2.5, iData.x) * step(iData.x, 3.5);
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,Fx=`
  uniform sampler2D map;
  uniform vec3 sunDir, sunColor, skyLight;
  varying vec2 vUv;
  varying float vType, vFlower, vSeed, vDry;
  varying vec3 vWorld, vN;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    float row = 1. - vFlower;
    vec2 uv = vec2((vType + clamp(vUv.x, .01, .99)) / ${Yi}., (row + 1. - clamp(vUv.y, .005, .995)) * .5);
    vec4 A = texture2D(map, uv);
    vec2 g = fwidth(uv * vec2(${128*Yi}., 512.));
    float lod = max(0., log2(max(g.x, g.y)));
    if (A.a * (1. + .3 * lod) < .5) discard;
    vec3 col = pow(A.rgb, vec3(2.2)) * (.85 + .3 * fract(vSeed * 13.1));
    col = mix(col, vec3(.32, .26, .14) * (.6 + .5 * fract(vSeed * 5.3)), vDry);
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(mix(vN * sign(dot(vN, V) + 1e-4), vec3(0., 1., 0.), .55));
    float diff = max(0., dot(N, sunDir)) * .7 + .3;
    float trans = pow(max(0., dot(-V, sunDir)), 3.) * .35;
    float ao = .55 + .45 * smoothstep(0., .6, vUv.y);
    vec3 light = sunColor * (diff + trans) * .55 * ao + skyLight * (.6 + .4 * ao);
    gl_FragColor = vec4(col * light, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Nx(){const n=[],t=[],e=[],i=[];for(const[o,r,a,c]of[[1,0,0,1],[0,1,1,0]]){const l=n.length/3;for(const[h,f]of[[0,0],[1,0],[1,1],[0,1]])n.push((h-.5)*o,f,(h-.5)*r),t.push(a,0,c),e.push(h,f);i.push(l,l+1,l+2,l,l+2,l+3)}const s=new _s;return s.setAttribute("position",new Gt(n,3)),s.setAttribute("normal",new Gt(t,3)),s.setAttribute("uv",new Gt(e,2)),s.setIndex(i),s}async function zx(n,{low:t,shoreAt:e,orthoColor:i}={}){const s=new Le;s.name="flore";const o=Hc(1992),r=n.meta.lake,a=(k,q)=>n.heightAt(k,q),c=(k,q)=>a(k,q)<-.15,l=n.meta.pois||{},h=l["base de voile"]||[-678.7,-289.2],f=l["le marais"]||[-391,-585],p=(k,q)=>Math.hypot(k-h[0],q-h[1])<150;let u=[];try{u=await(await fetch(n.url("trees.json"))).json()}catch{}const v=new Map,g=20;for(const k of u){const q=Math.floor(k[0]/g)+","+Math.floor(k[1]/g);(v.get(q)||v.set(q,[]).get(q)).push(k)}const d=(k,q,$)=>{const Q=Math.floor(k/g),J=Math.floor(q/g);for(let at=Q-1;at<=Q+1;at++)for(let _t=J-1;_t<=J+1;_t++)for(const R of v.get(at+","+_t)||[])if(Math.hypot(R[0]-k,R[1]-q)<$+R[3])return!0;return!1},m=[],M=(k,q,$,Q=1)=>{const J=Lo[k],at=Math.max(a(q,$),k===0?0:-10);m.push([q,k===0?Math.max(at,-.6):at,$,o()*Hi,k,J.h*Q*(.75+.5*o()),J.w*Q*(.8+.4*o()),o()])};function x(k,q,$){for(let Q=0;Q<k.length-1;Q++){const[J,at]=k[Q],[_t,R]=k[Q+1],V=Math.hypot(_t-J,R-at);if(!V)continue;const X=-(R-at)/V,W=(_t-J)/V;for(let et=0;et<V;et+=q)$(J+(_t-J)*et/V,at+(R-at)*et/V,X,W)}}const _=[r.outline,...r.islands||[]].map(k=>[...k,k[0]]),b=[];for(const k of _)x(k,6,(q,$,Q,J)=>{for(const at of[1,-1]){const _t=1+o()*2,R=q+Q*_t*at,V=$+J*_t*at,X=a(R,V);X<-.1&&X>-.6&&b.push([R,V])}});for(let k=0;k<(t?8:16)&&b.length;k++){const[q,$]=b[Math.floor(o()*b.length)];for(let Q=0;Q<8+o()*8;Q++)M(0,q+(o()-.5)*2.5,$+(o()-.5)*2.5)}const w=(k,q)=>{if(c(k,q)||p(k,q))return;const $=a(k,q);if($<.05||$>2.5)return;const Q=10+Math.floor(o()*12),J=o(),at=J<.45?2:J<.75?1:3;for(let _t=0;_t<Q;_t++){const R=o()*Hi,V=Math.sqrt(o())*2.2,X=k+Math.cos(R)*V*1.4,W=q+Math.sin(R)*V;if(c(X,W))continue;const et=o();M(et<.7?at:et<.85?2:et<.95?1:3,X,W,1-V*.08)}};for(const k of _)x(k,3,(q,$,Q,J)=>{if(!(o()>.45))for(const at of[1,-1]){const _t=1.5+o()*3.5,R=q+Q*_t*at,V=$+J*_t*at;!c(R,V)&&d(R,V,10)&&w(R,V)}});const T=([k,q])=>k>-1200&&k<1300&&q>-900&&q<900,E=(n.meta.rivers||[]).filter(k=>k.name&&k.name.includes("Durgeon")&&k.line.some(T)).map(k=>k.line);for(const k of E)x(k,4,(q,$,Q,J)=>{if(!(o()>.5))for(const at of[1,-1])w(q+Q*(2+o()*4)*at,$+J*(2+o()*4)*at)});for(let k=0;k<(t?250:600);k++){const q=o()*Hi,$=Math.sqrt(o())*320,Q=f[0]+Math.cos(q)*$,J=f[1]+Math.sin(q)*$,at=a(Q,J);at>.05&&at<1.2&&!c(Q,J)&&!p(Q,J)&&M(3,Q,J)}const y=[];for(const k of E)x(k,10,(q,$,Q,J)=>{T([q,$])&&y.push([q,$,Q,J])});for(let k=0;k<5&&y.length;k++){const[q,$,Q,J]=y[Math.floor((k+.5)/5*y.length)],at=q+Q*7,_t=$+J*7;for(let R=0;R<(t?80:220);R++){const V=at+(o()+o()+o()-1.5)*8,X=_t+(o()+o()+o()-1.5)*8;!c(V,X)&&a(V,X)>.1&&M(4,V,X)}}const S=Ix(),A={...co.clone(Yt.fog),map:{value:S},grow:{value:new Array(Yi).fill(1)},bloom:{value:new Array(Yi).fill(0)},time:{value:0},wind:{value:.5},maxDist:{value:400},dry:{value:0},sunDir:{value:new G(0,1,0)},sunColor:{value:new zt(1,1,1)},skyLight:{value:new zt(.4,.45,.55)}},P=new Ge({uniforms:A,vertexShader:Ux,fragmentShader:Fx,fog:!0,side:Ne});function z(k){const q=Nx(),$=new Rn(new Float32Array(k*4),4),Q=new Rn(new Float32Array(k*4),4);q.setAttribute("iPos",$),q.setAttribute("iData",Q),q.instanceCount=0,q.boundingSphere=new ii(new G,1e6);const J=new Vt(q,P);return J.frustumCulled=!1,s.add(J),{g:q,iPos:$,iData:Q,fill(at){at.forEach((_t,R)=>{$.setXYZW(R,_t[0],_t[1],_t[2],_t[3]),Q.setXYZW(R,_t[4],_t[5],_t[6],_t[7])}),q.instanceCount=at.length,$.needsUpdate=Q.needsUpdate=!0}}}z(m.length).fill(m);const I=t?2500:7e3,U=5,L=70,F=z(I),H=new zt,Y=new G(1e9,0,0);function K(k){if(k.position.distanceTo(Y)<10)return;Y.copy(k.position);const q=[],$=Math.floor((k.position.x-L)/U),Q=Math.floor((k.position.x+L)/U),J=Math.floor((k.position.z-L)/U),at=Math.floor((k.position.z+L)/U);for(let _t=$;_t<=Q&&q.length<I;_t++)for(let R=J;R<=at&&q.length<I;R++){const V=Hc(_t*73856093^R*19349663),X=(_t+.5)*U,W=(R+.5)*U;if(Math.hypot(X-k.position.x,W-k.position.z)>L||p(X,W)||c(X,W))continue;const et=a(X,W);if(et<.2||et>10||e&&e(X,W)<10||i&&(i(X,W,H),H.g-Math.max(H.r,H.b)<.005)||d(X,W,2))continue;const ft=5+Math.floor(V()*5),ct=Math.floor(V()*V()*14);for(let dt=0;dt<ct;dt++){const Rt=V()<.65?ft:5+Math.floor(V()*5),Dt=X+(V()-.5)*U,N=W+(V()-.5)*U,C=Lo[Rt];q.push([Dt,a(Dt,N),N,V()*Hi,Rt,C.h*(.7+.5*V()),C.w*(.8+.4*V()),V()])}}F.fill(q)}const ot=(k,q)=>Math.round((Date.UTC(2001,k,q)-Date.UTC(2001,0,1))/864e5),gt=(k,q,$)=>Math.min(1,Math.max(0,($-k)/(q-k))),Mt=new ll;function tt(k,q,$){$&&K($);const Q=ot(q.month??5,q.day??20);Lo.forEach((J,at)=>{let _t=J.grow[0]===0?1:Math.min(gt(J.grow[0],J.grow[0]+25,Q),1-gt(J.grow[1]-10,J.grow[1]+10,Q));J.meadow&&Q>178&&(_t*=Q<200?.08:.3),A.grow.value[at]=_t,A.bloom.value[at]=Math.min(gt(J.bloom[0],J.bloom[0]+12,Q),1-gt(J.bloom[1]-12,J.bloom[1],Q))*.85}),A.dry.value=Q>300||Q<90?1:gt(260,300,Q),A.time.value=Mt.getElapsedTime(),q.windSpeed!=null&&(A.wind.value=Math.min(2,q.windSpeed/5)),k&&(A.sunDir.value.copy(k.sunDir),A.sunColor.value.copy(k.sunColor),A.skyLight.value.copy(k.skyLight))}return{group:s,update:tt,count:m.length}}class Ox{constructor(){this.pos=[],this.nrm=[],this.col=[],this.pat=[],this.uv=[]}tri(t,e,i,s,o,r,a,c,l){const h=new G().subVectors(e,t),f=new G().subVectors(i,t),p=h.cross(f).normalize();[[t,r],[e,a],[i,c]].forEach(([u,v],g)=>{const d=l?l[g]:p;this.pos.push(u.x,u.y,u.z),this.nrm.push(d.x,d.y,d.z),this.col.push(s.r,s.g,s.b),this.pat.push(o),this.uv.push(v[0],v[1])})}quad(t,e,i,s,o,r=0,a){if(!a){const c=t.distanceTo(e),l=t.distanceTo(s);a=[[0,0],[c,0],[c,l],[0,l]]}this.tri(t,e,i,o,r,a[0],a[1],a[2]),this.tri(t,i,s,o,r,a[0],a[2],a[3])}box(t,e,i,s,o,r,a,c,l=0,h=!0){const f=Math.cos(a),p=Math.sin(a),u=(m,M,x)=>new G(t+m*f-x*p,e+M,i+m*p+x*f),v=s/2,g=r/2,d=[u(-v,0,-g),u(v,0,-g),u(v,0,g),u(-v,0,g),u(-v,o,-g),u(v,o,-g),u(v,o,g),u(-v,o,g)];this.quad(d[0],d[1],d[5],d[4],c,l),this.quad(d[1],d[2],d[6],d[5],c,l),this.quad(d[2],d[3],d[7],d[6],c,l),this.quad(d[3],d[0],d[4],d[7],c,l),h&&this.quad(d[4],d[5],d[6],d[7],c,l)}blob(t,e,i,s,o,r,a,c,l=9,h=1){const f=kx(h),p=[],u=[],v=new Map;for(let g=0;g<f.count;g++){const d=`${f.getX(g).toFixed(3)},${f.getY(g).toFixed(3)},${f.getZ(g).toFixed(3)}`;v.has(d)||v.set(d,.9+.2*c());const m=v.get(d),M=Math.max(f.getY(g),-.35);p.push(new G(t+f.getX(g)*s*m,e+M*o*m,i+f.getZ(g)*r*m)),u.push(new G(f.getX(g)/s,Math.max(M,0)/o+.15/o,f.getZ(g)/r).normalize())}for(let g=0;g<p.length;g+=3){const d=.9+.2*c(),m=a.clone().multiplyScalar(d*(.7+.35*Math.max(0,(p[g].y-e)/o)));this.tri(p[g],p[g+1],p[g+2],m,l,[p[g].x,p[g].y+p[g].z],[p[g+1].x,p[g+1].y+p[g+1].z],[p[g+2].x,p[g+2].y+p[g+2].z],[u[g],u[g+1],u[g+2]])}}tuft(t,e,i,s,o,r,a,c=26){for(let l=0;l<c;l++){const h=a()*Math.PI*2,f=.25+.6*a(),p=s*(.6+.5*a()),u=.006+.007*a(),v=Math.cos(h),g=Math.sin(h),d=He(t+v*o*a()*.4-g*u,e,i+g*o*a()*.4+v*u),m=He(d.x+g*2*u,e,d.z-v*2*u),M=He(t+v*p*f*.5,e+p*.7,i+g*p*f*.5),x=He(t+v*p*f,e+p*(.95-.3*f),i+g*p*f),_=r.clone().multiplyScalar(.75+.5*a()),b=He(v*.3,1,g*.3).normalize();this.tri(d,m,M,_.clone().multiplyScalar(.7),0,[0,0],[1,0],[0,1],[b,b,b]),this.tri(d,M,x,_,0,[0,0],[0,1],[0,2],[b,b,b])}}cyl(t,e,i,s,o,r,a,c=0,l=8){for(let h=0;h<l;h++){const f=h/l*Math.PI*2,p=(h+1)/l*Math.PI*2,u=(v,g,d)=>new G(t+Math.cos(v)*g,d,i+Math.sin(v)*g);this.quad(u(f,s,e),u(p,s,e),u(p,o,e+r),u(f,o,e+r),a,c,[[f*s,0],[p*s,0],[p*s,r],[f*s,r]])}}dome(t,e,i,s,o,r=7){for(let l=0;l<10;l++)for(let h=0;h<4;h++){const f=l/10*Math.PI*2,p=(l+1)/10*Math.PI*2,u=h/4*Math.PI/2,v=(h+1)/4*Math.PI/2,g=(d,m)=>new G(t+Math.cos(d)*Math.cos(m)*s,e+Math.sin(m)*s,i+Math.sin(d)*Math.cos(m)*s);this.quad(g(f,u),g(p,u),g(p,v),g(f,v),o,r,[[f*4,u*4],[p*4,u*4],[p*4,v*4],[f*4,v*4]])}}geometry(){const t=new Se;return t.setAttribute("position",new Gt(this.pos,3)),t.setAttribute("normal",new Gt(this.nrm,3)),t.setAttribute("color",new Gt(this.col,3)),t.setAttribute("pat",new Gt(this.pat,1)),t.setAttribute("puv",new Gt(this.uv,2)),t.computeBoundingSphere(),t}}const Bx=[],kx=n=>Bx[n]??=new ol(1,n).getAttribute("position"),ee=(n,t,e)=>new zt().setRGB(n,t,e,Ze),He=(n,t,e)=>new G(n,t,e);function Hx(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float pat;
attribute vec2 puv;
varying float vPat;
varying vec2 vPuv;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPat = pat; vPuv = puv; vWp = (modelMatrix * vec4(position, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vPat;
varying vec2 vPuv;
varying vec3 vWp;
float sh1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float sn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(sh1(i), sh1(i + vec2(1, 0)), f.x), mix(sh1(i + vec2(0, 1)), sh1(i + vec2(1, 1)), f.x), f.y); }
float sfbm(vec2 p) { return .5 * sn(p) + .25 * sn(p * 2.03 + 7.) + .125 * sn(p * 4.1 + 3.) + .125 * sn(p * 8.3 + 11.); }`).replace("#include <color_fragment>",`#include <color_fragment>
  float pt = floor(vPat + .5);
  float roughAdd = 0.;
  if (pt == 1.) {
    // enrobé : granulats clairs et sombres, plaques plus usées, traces de pneus
    float g = sh1(floor(vWp.xz * 40.));
    float plaque = sfbm(vWp.xz * .35);
    diffuseColor.rgb *= .82 + .22 * g + .25 * (plaque - .5);
    diffuseColor.rgb *= 1. + .5 * step(.985, sh1(floor(vWp.xz * 90.) + 3.));
  } else if (pt == 2.) {
    // tuiles mécaniques : rangs de 34 cm, ondes de 22 cm, bord bas de chaque rang dans l'ombre
    vec2 u = vPuv / vec2(.22, .34);
    float row = floor(u.y);
    float x = u.x + .5 * mod(row, 2.);
    float wave = .5 + .5 * cos(fract(x) * 6.2832);
    float edge = smoothstep(.0, .14, fract(u.y));
    float id = sh1(vec2(floor(x), row));
    diffuseColor.rgb *= (.72 + .28 * wave) * mix(.45, 1., edge) * (.86 + .26 * id);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07, .075, .05), .35 * smoothstep(.55, .8, sfbm(vPuv * 1.5)));
  } else if (pt == 3.) {
    // enduit : grain fin, salissures en pied de mur et sous les appuis
    float n = sfbm(vPuv * 7.) - .5;
    diffuseColor.rgb *= 1. + .08 * n + .04 * (sh1(floor(vPuv * 120.)) - .5);
    diffuseColor.rgb *= mix(.82, 1., smoothstep(.0, .6, vPuv.y));
  } else if (pt == 4.) {
    float grain = sn(vec2(vPuv.x * 30., vPuv.y * 2.5));
    diffuseColor.rgb *= .75 + .4 * grain;
  } else if (pt == 5.) {
    // panneau solaire : cellules sombres bleutées, fins cadres alu
    vec2 c = fract(vPuv / vec2(.166, .166));
    vec2 f = fract(vPuv / vec2(1.0, 1.7));
    float line = max(step(.94, max(c.x, c.y)) * .4, step(.97, max(f.x, f.y)));
    diffuseColor.rgb = mix(vec3(.025, .03, .05), vec3(.55, .57, .6), line);
    roughAdd = -.6;
  } else if (pt == 6.) {
    // vitre : reflet du ciel en haut, sombre en bas
    diffuseColor.rgb = mix(vec3(.02, .025, .03), vec3(.16, .2, .26), smoothstep(.0, 1.2, vPuv.y));
    roughAdd = -.8;
  } else if (pt == 7.) {
    float g = sh1(floor(vPuv * 60.));
    diffuseColor.rgb *= .85 + .25 * g + .15 * (sfbm(vPuv * 2.) - .5);
  } else if (pt == 8.) {
    vec2 u = vPuv / vec2(.22, .075);
    float row = floor(u.y);
    vec2 f = fract(vec2(u.x + .5 * mod(row, 2.), u.y));
    float joint = step(.9, f.y) + step(.95, f.x);
    diffuseColor.rgb *= mix(.8 + .35 * sh1(vec2(floor(u.x + .5 * mod(row, 2.)), row)), 1.6, min(1., joint));
  } else if (pt == 9.) {
    // feuillage taillé : touffes claires et trous sombres
    float n = sn(vPuv * 9.) * .6 + sn(vPuv * 23.) * .4;
    diffuseColor.rgb *= .55 + .8 * n;
  } else if (pt == 10.) {
    float wear = sfbm(vWp.xz * 3.);
    diffuseColor.rgb *= .8 + .25 * wear;
  }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = clamp(roughnessFactor + roughAdd, .08, 1.);`)},n}function Vx(n,t,e,i){const{cx:s,cz:o,ang:r,L:a,W:c}=e,l=Math.cos(r),h=Math.sin(r),f=(I,U,L)=>He(s+I*l-L*h,U,o+I*h+L*l);let p=1/0,u=-1/0;for(const[I,U]of[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]]){const L=f(I,0,U),F=t.heightAt(L.x,L.z);p=Math.min(p,F),u=Math.max(u,F)}const v=p-.4,g=u+.25,d=g+e.eave,m=Math.tan(e.pitch)*c/2,M=d+m,x=e.wall,_=ee(.55,.54,.5),b=ee(.93,.93,.9),w=[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]];for(let I=0;I<4;I++){const[U,L]=w[I],[F,H]=w[(I+1)%4],Y=Math.hypot(F-U,H-L);n.quad(f(U,v,L),f(F,v,H),f(F,g,H),f(U,g,L),_,7,[[0,0],[Y,0],[Y,g-v],[0,g-v]]),n.quad(f(U,g,L),f(F,g,H),f(F,d,H),f(U,d,L),x,3,[[0,0],[Y,0],[Y,d-g],[0,d-g]])}for(const I of[-1,1]){const U=f(I*a/2,d,-c/2),L=f(I*a/2,d,c/2),F=f(I*a/2,M,0);n.tri(U,L,F,x,3,[0,e.eave],[c,e.eave],[c/2,e.eave+m])}const T=.45,E=.35,y=.18,S=Math.hypot(c/2+T,(c/2+T)*Math.tan(e.pitch));for(const I of[-1,1]){const U=d-T*Math.tan(e.pitch),L=f(-a/2-E,U,I*(c/2+T)),F=f(a/2+E,U,I*(c/2+T)),H=f(a/2+E,M,0),Y=f(-a/2-E,M,0),K=He(0,y,0),ot=[L,F,H,Y].map(gt=>gt.clone().add(K));n.quad(ot[0],ot[1],ot[2],ot[3],e.roof,2,[[0,S],[a+2*E,S],[a+2*E,0],[0,0]]),n.quad(L,F,H,Y,ee(.42,.38,.33),4),n.quad(L,F,ot[1],ot[0],b,0);for(const gt of[0,1]){const Mt=gt?F:L,tt=gt?H:Y;n.quad(Mt,tt,tt.clone().add(K).add(He(0,.05,0)),Mt.clone().add(K).add(He(0,.05,0)),b,0)}}n.box(...[f(0,M+y-.02,0)].map(I=>[I.x,I.y,I.z])[0],a+2*E,.14,.26,r,e.roof.clone().multiplyScalar(.8),0);const A=(I,U,L,F,H,Y)=>{const K=[[0,-1],[0,1],[-1,0],[1,0]][I],ot=(k,q,$)=>I<2?f(k,q,K[1]*(c/2+$)):f(K[0]*(a/2+$),q,k),gt=ee(.1,.12,.14);n.quad(ot(U-F/2,L,.02),ot(U+F/2,L,.02),ot(U+F/2,L+H,.02),ot(U-F/2,L+H,.02),gt,6,[[0,0],[F,0],[F,H],[0,H]]);const Mt=.07;n.quad(ot(U-F/2-Mt,L-Mt,.05),ot(U+F/2+Mt,L-Mt,.05),ot(U+F/2+Mt,L,.05),ot(U-F/2-Mt,L,.05),b),n.quad(ot(U-F/2-Mt,L+H,.05),ot(U+F/2+Mt,L+H,.05),ot(U+F/2+Mt,L+H+Mt,.05),ot(U-F/2-Mt,L+H+Mt,.05),b),n.quad(ot(U-F/2-Mt,L,.05),ot(U-F/2,L,.05),ot(U-F/2,L+H,.05),ot(U-F/2-Mt,L+H,.05),b),n.quad(ot(U+F/2,L,.05),ot(U+F/2+Mt,L,.05),ot(U+F/2+Mt,L+H,.05),ot(U+F/2,L+H,.05),b),H>1&&n.quad(ot(U-F/2,L+H/2-.03,.04),ot(U+F/2,L+H/2-.03,.04),ot(U+F/2,L+H/2+.03,.04),ot(U-F/2,L+H/2+.03,.04),b);const tt=ot(U,L-Mt-.06,.08);if(n.box(tt.x,tt.y,tt.z,F+.3,.06,.16,r+(I<2?0:Math.PI/2),ee(.8,.78,.74),7),Y>0){const k=H*Y;n.quad(ot(U-F/2,L+H-k,.06),ot(U+F/2,L+H-k,.06),ot(U+F/2,L+H,.06),ot(U-F/2,L+H,.06),ee(.92,.92,.9),4,[[0,0],[F*.02,0],[F*.02,k*18],[0,k*18]])}},P=1.05,z=1.25,O=e.storeys;for(const I of[0,1,2,3]){const U=I<2?a:c,L=Math.max(1,Math.floor((U-1.6)/(I<2?3.2:3.4)));for(let F=0;F<O;F++){const H=g+.95+F*2.75;for(let Y=0;Y<L;Y++){const K=-U/2+U*(Y+.5)/L;F===0&&Y===(e.doorAt??-1)&&I===e.doorFace||A(I,K,H,P,z,e.shut??(i()<.4?1:i()*.6))}}I>=2&&(O===2||e.attic)&&A(I,0,d+.45,.8,.9,e.shut??.7)}if(e.doorFace!=null){const I=e.doorFace<2?a:c,U=Math.max(1,Math.floor((I-1.6)/(e.doorFace<2?3.2:3.4))),L=-I/2+I*((e.doorAt??0)+.5)/U,F=[[0,-1],[0,1],[-1,0],[1,0]][e.doorFace],H=(Y,K,ot)=>e.doorFace<2?f(Y,K,F[1]*(c/2+ot)):f(F[0]*(a/2+ot),K,Y);n.quad(H(L-.5,g,.03),H(L+.5,g,.03),H(L+.5,g+2.15,.03),H(L-.5,g+2.15,.03),e.door??ee(.36,.24,.16),4,[[0,0],[1,0],[1,2.15],[0,2.15]])}for(const[I,U]of e.chimneys??[[a*.3,c*.12]]){const L=f(I,0,U),F=d+(c/2-Math.abs(U))*Math.tan(e.pitch)-.3;n.box(L.x,F,L.z,.5,M-F+.9,.5,r,ee(.55,.27,.18),8),n.box(L.x,M+.9,L.z,.62,.1,.62,r,ee(.5,.5,.48),7),n.cyl(L.x,M+1,L.z,.09,.08,.35,ee(.45,.3,.25),0,6)}if(e.solar){const{side:I,u0:U,u1:L,rows:F}=e.solar,H=Math.tan(e.pitch),Y=c/2-.6,K=Y-F*1.7*Math.cos(e.pitch),ot=(gt,Mt)=>f(gt,d+(c/2-Mt)*H+.32,I*Mt);n.quad(ot(U,Y),ot(L,Y),ot(L,K),ot(U,K),ee(.05,.06,.08),5,[[0,0],[L-U,0],[L-U,F*1.7],[0,F*1.7]])}if(e.dish){const I=f(e.dish[0],0,e.dish[1]),U=d+(c/2-Math.abs(e.dish[1]))*Math.tan(e.pitch)+.7;n.cyl(I.x,U-.6,I.z,.025,.025,.7,ee(.6,.6,.6),0,5),n.blob(I.x,U+.1,I.z,.32,.32,.06,ee(.85,.85,.83),()=>.5,0,1)}return{eave:d,ridge:M,floor:g}}function Gx(n){let t=null;for(let e=0;e<n.length;e++){const[i,s]=n[e],[o,r]=n[(e+1)%n.length],a=Math.atan2(r-s,o-i),c=Math.cos(a),l=Math.sin(a);let h=1/0,f=-1/0,p=1/0,u=-1/0;for(const[g,d]of n){const m=g*c+d*l,M=-g*l+d*c;h=Math.min(h,m),f=Math.max(f,m),p=Math.min(p,M),u=Math.max(u,M)}const v=(f-h)*(u-p);if(!t||v<t.area){const g=(h+f)/2,d=(p+u)/2;t={area:v,cx:g*c-d*l,cz:g*l+d*c,ang:a,L:f-h,W:u-p}}}return t.W>t.L&&([t.L,t.W]=[t.W,t.L],t.ang+=Math.PI/2),Math.cos(t.ang)<0&&(t.ang+=Math.PI),t}const Wx=[[-762.5,-352],[-761.5,-338],[-757.5,-328.5],[-751.8,-320],[-747.6,-310],[-746,-298],[-745.7,-285],[-746.6,-270],[-747.6,-258],[-748.8,-246],[-750.2,-233],[-751.6,-220],[-753.2,-205],[-754.6,-190]],Pe=3.7;function Xx(n,{low:t}={}){const e=new Le;e.name="avenue";let i=4242;const s=()=>(i=i*16807%2147483647)/2147483647,o=new Ox,r=(R,V)=>n.heightAt(R,V),a=new ui(Wx.map(([R,V])=>He(R,0,V)),!1,"centripetal"),c=a.getLength(),l=Math.ceil(c/.5),h=[];for(let R=0;R<=l;R++){const V=R/l,X=a.getPointAt(V),W=a.getTangentAt(V);h.push({s:V*c,x:X.x,z:X.z,nx:W.z,nz:-W.x})}const f=R=>{let V=0;for(let X=0;X<h.length;X++)Math.abs(h[X].z-R)<Math.abs(h[V].z-R)&&(V=X);return V},p=(R,V)=>[h[R].x+h[R].nx*V,h[R].z+h[R].nz*V],u=h.map((R,V)=>{let X=0;for(const W of[-Pe,0,Pe])X+=r(...p(V,W));return X/3});for(let R=0;R<3;R++)for(let V=1;V<h.length-1;V++)u[V]=(u[V-1]+2*u[V]+u[V+1])/4;const v=(R,V,X,W,et,ft,ct)=>{const dt=typeof X=="function"?X:()=>X,Rt=typeof W=="function"?W:()=>W,Dt=typeof et=="function"?et:()=>et;for(let N=R;N<V;N++){const C=p(N,dt(N)),Z=p(N,Rt(N)),st=p(N+1,Rt(N+1)),mt=p(N+1,dt(N+1));o.quad(He(C[0],Dt(N,dt(N)),C[1]),He(Z[0],Dt(N,Rt(N)),Z[1]),He(st[0],Dt(N+1,Rt(N+1)),st[1]),He(mt[0],Dt(N+1,dt(N+1)),mt[1]),ft,ct,[[C[0],C[1]],[Z[0],Z[1]],[st[0],st[1]],[mt[0],mt[1]]])}},g=ee(.38,.38,.37),d=ee(.27,.27,.265),m=ee(.62,.61,.58),M=ee(.92,.92,.88),x=ee(.95,.78,.1),_=h.length-1;v(0,_,-Pe,Pe,(R,V)=>u[R]+.06,g,1);const b=f(-300);for(let R=0;R<_;R++){const V=h[R].s;(R<b||V%8<3)&&v(R,R+1,-.065,.065,X=>u[X]+.075,M,10)}const w=(R,V,X)=>{const W=f(R),et=W-2,ft=W+3;for(let ct=V+.25;ct+.5<=X;ct+=1)v(et,ft,ct,ct+.5,dt=>u[dt]+.078,M,10)};w(-246,-Pe,Pe),w(-221,-Pe,Pe);{const R=f(-262),V=f(-238),X=8;for(let W=R;W<V;W++){const et=(W-R)%X,ft=Math.floor((W-R)/X)%2,ct=et/X,dt=(et+1)/X,Rt=ft?1.6+1.9*ct:3.5-1.9*ct,Dt=ft?1.6+1.9*dt:3.5-1.9*dt;v(W,W+1,N=>(N===W?Rt:Dt)-.08,N=>(N===W?Rt:Dt)+.08,N=>u[N]+.078,x,10)}v(R,V,Pe-.45,Pe-.33,W=>u[W]+.078,x,10)}for(const R of[-1,1]){const V=R*Pe,X=R*(Pe+.16);v(0,_,V,X,W=>u[W]+.2,m,7);for(let W=0;W<_;W++){const et=p(W,V),ft=p(W+1,V);o.quad(He(et[0],u[W]+.06,et[1]),He(ft[0],u[W+1]+.06,ft[1]),He(ft[0],u[W+1]+.2,ft[1]),He(et[0],u[W]+.2,et[1]),m,7)}v(0,_,R*(Pe-.3),R*Pe,W=>u[W]+.065,ee(.5,.49,.46),7)}const T=R=>R>-251?-764.8+(R+251)*.012:-757.2+(R+251)*.02,E=f(-279),y=f(-200),S=R=>(T(h[R].z)-h[R].x)/Math.max(.5,h[R].nx);v(E,y,R=>S(R),-3.8600000000000003,R=>u[R]+.2,d,1),v(0,E,-5.7,-3.8600000000000003,R=>u[R]+.2,ee(.42,.41,.4),1),v(y,_,-5.7,-3.8600000000000003,R=>u[R]+.2,ee(.42,.41,.4),1);const A=f(-266),P=f(-205);v(0,_,Pe+.16,Pe+2.6,R=>u[R]+.2,ee(.44,.43,.41),1),v(A,P,Pe+2.6,Pe+2.75,R=>u[R]+.28,m,7),v(A,P,Pe+2.75,Pe+6.2,R=>u[R]+.24,ee(.18,.16,.11),0),v(A,P,Pe+6.2,Pe+6.35,R=>u[R]+.28,m,7);for(let R=A+2;R<P-2;R+=2){const[V,X]=p(R,Pe+4.4+(s()-.5)*1.2),W=u[R]+.24;s()<.6?o.blob(V,W,X,.9+.4*s(),.55+.35*s(),.9+.4*s(),ee(.19,.3,.09).multiplyScalar(.8+.4*s()),s,9,2):o.tuft(V,W,X,1.1+.5*s(),.5,ee(.5,.52,.22),s,90)}v(A,P,Pe+6.35,Pe+21,(R,V)=>Math.max(u[R],r(...p(R,V)))+.1,ee(.4,.4,.39),1);for(let R=A+6;R<P;R+=9)v(R,R+1,Pe+8,Pe+15,(V,X)=>Math.max(u[V],r(...p(V,X)))+.12,M,10);const z=ee(.6,.58,.55);for(const R of[-249.5,-253.5,-266,-270,-275.5,-240,-236]){const V=f(R),[X,W]=p(V,-4.45);o.dome(X,u[V]+.2,W,.27,z.clone().multiplyScalar(.9+.2*s()))}const O=(R,V,X)=>{const W=Math.max(r(R,V),u[f(V)]+.2);o.box(R,W,V,1.2,.7,1.2,X,ee(.4,.25,.15),4),o.box(R,W+.7,V,1.28,.06,1.28,X,ee(.36,.22,.13),4);for(let et=0;et<5;et++){const ft=s()*6.28,ct=s()*.35,dt=s()<.3?ee(.3,.12,.2):ee(.24,.38,.12);et<2?o.blob(R+Math.cos(ft)*ct,W+.7,V+Math.sin(ft)*ct,.25+.1*s(),.35+.2*s(),.25+.1*s(),dt,s,9,1):o.tuft(R+Math.cos(ft)*ct,W+.72,V+Math.sin(ft)*ct,.7+.3*s(),.2,dt,s,40)}};O(-760.5,-243.5,.2),O(-756.5,-261.5,.15),O(-741.3,-284,0);const I=[],U=ee(.24,.28,.27),L=(R,V,X)=>{const W=r(R,V)+.15,et=8.5;o.cyl(R,W,V,.11,.07,et,U,0,8),o.cyl(R,W,V,.14,.14,.5,U,0,8);const ft=R+X[0]*1.3,ct=V+X[1]*1.3,dt=He(R,W+et-.05,V),Rt=He(R+X[0]*.6,W+et+.2,V+X[1]*.6),Dt=He(ft,W+et+.25,ct);for(const[N,C]of[[dt,Rt],[Rt,Dt]]){const Z=N.clone().add(C).multiplyScalar(.5),st=N.distanceTo(C);o.box(Z.x,Z.y-.04,Z.z,st,.08,.08,Math.atan2(C.z-N.z,C.x-N.x),U,0)}o.box(ft,W+et+.12,ct,.65,.16,.3,Math.atan2(X[1],X[0]),U,0),I.push(He(ft,W+et+.08,ct))};for(const R of[-257.5,-291,-228,-205]){const V=f(R),[X,W]=p(V,-4.3);L(X,W,[h[V].nx,h[V].nz])}for(const R of[-275,-240]){const V=f(R),[X,W]=p(V,Pe+1.2);L(X,W,[-h[V].nx,-h[V].nz])}{const R=f(-249.5),[V,X]=p(R,Pe+.55),W=u[R]+.2;o.cyl(V,W,X,.045,.045,2.6,x,0,6),o.box(V,W+2.05,X,.06,.55,.45,Math.atan2(h[R].nz,h[R].nx),ee(.95,.85,.2),0),o.box(V,W+1.55,X,.07,.4,.3,Math.atan2(h[R].nz,h[R].nx),ee(.9,.9,.88),0)}const F=(R,V,X,W)=>{const et=Math.max(r(R,V),u[f(V)])+.1,ft=Math.cos(X),ct=Math.sin(X),dt=(C,Z)=>[R+C*ft-Z*ct,V+C*ct+Z*ft],Rt=(C,Z,st,mt,pt,Wt,Ct,jt=0)=>{const[Kt,vt]=dt(C,st);o.box(Kt,et+Z,vt,mt,pt,Wt,X,Ct,jt)};Rt(-1,.45,0,5,2.55,2.3,W),Rt(1.75,2.2,0,1.1,.75,2.2,W.clone().multiplyScalar(.97)),Rt(2.35,.45,0,1.6,1.15,2.1,ee(.9,.9,.9)),Rt(2.15,1.6,0,1.2,.62,2.04,ee(.08,.09,.1),6),Rt(3.1,.5,0,.2,.45,2,ee(.15,.15,.16)),Rt(-1,.4,0,5.2,.12,2.34,ee(.6,.62,.65)),Rt(-1,1.5,0,5.04,.1,2.34,ee(.55,.58,.62));for(const[C,Z]of[[-2,1],[2.3,1],[-2,-1],[2.3,-1]]){const[st,mt]=dt(C,Z);o.box(st,et+.02,mt,.72,.66,.28,X,ee(.04,.04,.04),0)}for(const[C,Z,st]of[[-1.8,1.16,1.2],[.2,1.16,.7],[-1.8,-1.16,1.2],[-3.52,0,1]]){const[mt,pt]=dt(C,Z);o.box(mt,et+1.75,pt,Z?st:.03,.55,Z?.03:st,X,ee(.09,.1,.11),6)}const[Dt,N]=dt(-.4,1.16);o.box(Dt,et+.55,N,.6,1.85,.03,X,ee(.85,.85,.85),0)};F(-726.5,-237,1.45,ee(.92,.92,.9)),F(-728.5,-228,1.5,ee(.94,.93,.9)),F(-731.5,-218.5,1.55,ee(.9,.9,.88));const H=new Set,Y=new Set,K={"-786,-248":{storeys:2,eave:5.6,pitch:.7,wall:new zt(.47,.62,.78),roof:ee(.38,.17,.12),shut:1,doorFace:0,doorAt:1,chimneys:[[-3,-1.2],[-4.3,-1.2]],attic:!0},"-776,-265":{storeys:1,eave:3,pitch:.66,wall:ee(.95,.94,.9),roof:ee(.6,.27,.16),doorFace:1,doorAt:1,chimneys:[[1.2,-.9]],solar:{side:1,u0:-5.5,u1:-1.2,rows:2},dish:[4.2,-2.6],attic:!0},"-774,-296":{storeys:1,eave:3.1,pitch:.7,wall:ee(.93,.9,.82),roof:ee(.58,.25,.17),doorFace:1,doorAt:0,chimneys:[[-2,.8]]}};for(let R=0;R<n.buildings.length;R++){const V=n.buildings[R];let X=V.r;X.length>3&&X[0][0]===X.at(-1)[0]&&X[0][1]===X.at(-1)[1]&&(X=X.slice(0,-1));let W=0,et=0;for(const[Rt,Dt]of X)W+=Rt,et+=Dt;if(W/=X.length,et/=X.length,!(W>-836&&W<-758&&et>-350&&et<-195)||V.u!=="Résidentiel"||X.length>9)continue;const ft=Gx(X);if(ft.L*ft.W>260||ft.W<6)continue;const ct=`${Math.round(W)},${Math.round(et)}`,dt=K[ct]||{storeys:V.h>6.2?2:1,eave:V.h>6.2?5.4:3,pitch:.62+.12*s(),attic:V.h>5,wall:ee(.9,.87,.8).multiplyScalar(.92+.1*s()),roof:ee(.55,.25,.16).multiplyScalar(.75+.35*s()),doorFace:s()<.5?0:1,doorAt:0,chimneys:[[ft.L*(s()-.5)*.5,ft.W*.1]]};Vx(o,n,{...ft,...dt},s),H.add(R),Y.add(V)}const ot=(R,V)=>r(R,V),gt=(R,V=[])=>{const X=ee(.92,.92,.89),W=ee(.24,.15,.1);for(let et=0;et<R.length-1;et++){const[ft,ct]=R[et],[dt,Rt]=R[et+1],Dt=Math.hypot(dt-ft,Rt-ct),N=Math.atan2(Rt-ct,dt-ft),C=Math.max(1,Math.round(Dt/1));for(let Z=0;Z<C;Z++){const st=Z/C,mt=(Z+1)/C,pt=(st+mt)/2,Wt=ft+(dt-ft)*pt,Ct=ct+(Rt-ct)*pt;if(V.some(([vt,Bt,ie])=>Math.hypot(vt-Wt,Bt-Ct)<ie/2))continue;const jt=Math.max(ot(Wt,Ct),u[f(Ct)]+.2)-.15;o.box(Wt,jt,Ct,Dt/C+.01,.62,.22,N,X,3),o.box(Wt,jt+.62,Ct,Dt/C+.02,.05,.26,N,ee(.85,.85,.82),7);const Kt=Math.round(Dt/C/.13);for(let vt=0;vt<Kt;vt++){const Bt=st+(mt-st)*(vt+.5)/Kt;o.box(ft+(dt-ft)*Bt,jt+.67,ct+(Rt-ct)*Bt,.075,.72+.03*s(),.022,N,W.clone().multiplyScalar(.85+.3*s()),4,!0)}o.box(Wt,jt+.82,Ct,Dt/C,.07,.03,N,W,4),o.box(Wt,jt+1.22,Ct,Dt/C,.07,.03,N,W,4)}}for(const[et,ft,ct,dt]of V){const Rt=Math.cos(dt),Dt=Math.sin(dt),N=Math.max(ot(et,ft),u[f(ft)]+.2)-.15;for(const C of[-1,1]){const Z=et+Rt*C*(ct/2+.2),st=ft+Dt*C*(ct/2+.2);o.box(Z,N,st,.4,1.55,.4,dt,ee(.94,.94,.91),3),o.box(Z,N+1.55,st,.48,.08,.48,dt,ee(.86,.86,.83),7)}ct<1.6&&o.box(et,N+.1,ft,ct,1.25,.05,dt,ee(.45,.32,.22),4)}},Mt=R=>[T(R),R];gt([[-764.7,-251],[-764.4,-226.5],[-766.5,-224.8],[-778,-224.5]]),gt([[-764.7,-251],[-757.4,-251.3],Mt(-278.5)],[[-761.3,-251.15,1.1,0],[-757.2,-262.5,3,Math.PI/2]]);for(const[R,V,X,W]of[[-757.3,-279,-754.3,-297]]){const et=Math.round(Math.hypot(X-R,W-V)/1.2),ft=Math.atan2(W-V,X-R);for(let ct=0;ct<et;ct++){const dt=(ct+.5)/et,Rt=R+(X-R)*dt,Dt=V+(W-V)*dt,N=r(Rt,Dt)-.1;o.box(Rt,N,Dt,Math.hypot(X-R,W-V)/et+.01,.55,.25,ft,ee(.92,.92,.89),3)}for(const ct of[0,.45,1]){const dt=R+(X-R)*ct,Rt=V+(W-V)*ct,Dt=r(dt,Rt)-.1;o.box(dt,Dt,Rt,.45,1.1,.45,ft,ee(.9,.89,.85),3),o.box(dt,Dt+1.1,Rt,.55,.12,.55,ft,ee(.55,.3,.2),8)}}const tt=(R,V,X,W)=>{for(let et=0;et<R.length-1;et++){const[ft,ct]=R[et],[dt,Rt]=R[et+1],Dt=Math.hypot(dt-ft,Rt-ct),N=Math.max(1,Math.round(Dt/.9));for(let C=0;C<=N;C++){const Z=C/N,st=ft+(dt-ft)*Z,mt=ct+(Rt-ct)*Z;o.blob(st,r(st,mt)-.1,mt,X*(.85+.3*s()),V*(.92+.1*s()),X*(.85+.3*s()),W.clone().multiplyScalar(.85+.3*s()),s,9,1)}}},k=ee(.12,.2,.08),q=ee(.2,.32,.1);tt([[-778.5,-253.2],[-766,-252.6]],2.4,.9,k),tt([[-765.5,-250],[-765.6,-244]],1.1,.7,q),tt([[-765.4,-233],[-765.6,-228]],1.2,.8,q),tt([[-758.3,-264.5],[-758.3,-276]],1.4,.8,q),tt([[-768,-258.5],[-768,-253.8]],1.2,.7,q);for(const[R,V,X,W]of[[-770,-245.5,1.1,1.1],[-768.5,-232,1.3,1.4],[-772.5,-236,.9,1],[-760.5,-270,1.4,1.2],[-762,-275.5,1,1]])o.blob(R,r(R,V)-.1,V,X,W,X,ee(.2,.33,.1).multiplyScalar(.85+.3*s()),s,9,1);{const X=r(-775.6,-248.6);o.cyl(-775.6,X-.1,-248.6,.07,.06,1.2,ee(.3,.25,.2),4,6),o.blob(-775.6,X+.9,-248.6,1.6,1.15,1.45,ee(.27,.45,.1),s,9,2)}const $=Hx(new ye({vertexColors:!0,roughness:.9,metalness:0,side:Ne})),Q=new Vt(o.geometry(),$);Q.name="avenue-maisons",e.add(Q);const J=new jo({color:new zt(1,.78,.45),toneMapped:!1}),at=new ko(new Oe(.5,.04,.2),J,I.length);I.forEach((R,V)=>at.setMatrixAt(V,new Ee().makeTranslation(R.x,R.y,R.z))),e.add(at);function _t(R,V={}){const X=V.night||0;J.color.setRGB(.25+3.5*X,.24+2.6*X,.22+1.4*X)}return{group:e,update:_t,replaced:H,skip:R=>Y.has(R),lamps:I,triangles:o.pos.length/9}}class ia extends Vt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new In;const i=this,s=e.color!==void 0?new zt(e.color):new zt(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||ia.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new zi,f=new G,p=new G,u=new G,v=new Ee,g=new G(0,0,-1),d=new Ue,m=new G,M=new G,x=new Ue,_=new Ee,b=this.camera,w=new Ri(o,r,{samples:l,type:Yn}),T=new Ge({name:c.name!==void 0?c.name:"unspecified",uniforms:co.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(E,y,S){if(p.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(S.matrixWorld),v.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(v),m.subVectors(p,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(p),v.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(v),g.add(u),M.subVectors(p,g),M.reflect(f).negate(),M.add(p),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(v),b.up.reflect(f),b.lookAt(M),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(b.projectionMatrix),_.multiply(b.matrixWorldInverse),_.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,p),h.applyMatrix4(b.matrixWorldInverse),d.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const P=b.projectionMatrix;x.x=(Math.sign(d.x)+P.elements[8])/P.elements[0],x.y=(Math.sign(d.y)+P.elements[9])/P.elements[5],x.z=-1,x.w=(1+P.elements[10])/P.elements[14],d.multiplyScalar(2/d.dot(x)),P.elements[2]=d.x,P.elements[6]=d.y,P.elements[10]=d.z+1-a,P.elements[14]=d.w,i.visible=!1;const z=E.getRenderTarget(),O=E.xr.enabled,I=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(w),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(y,b),E.xr.enabled=O,E.shadowMap.autoUpdate=I,E.setRenderTarget(z);const U=S.viewport;U!==void 0&&E.state.viewport(U),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}}ia.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const qu=new WeakMap;function Yu(n,t,e,i){const s=new Ri(t,e,i),o=n?.domElement;if(!o?.addEventListener)return s;let r=qu.get(o);return r||(r=new Set,qu.set(o,r),o.addEventListener("webglcontextlost",()=>{for(const a of r)a.dispose()})),r.add(s),s}const Dn=(n,t,e)=>Math.max(t,Math.min(n,e));function Ke(n,t,e){const i=Dn((e-n)/(t-n),0,1);return i*i*(3-2*i)}function so(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const qx=so(35881),Rr=Float32Array.from({length:65536},()=>qx()*2-1);function yi(n,t){let e=Math.floor(n),i=Math.floor(t);n-=e,t-=i,n=n*n*(3-2*n),t=t*t*(3-2*t);const s=e&255,o=e+1&255,r=(i&255)<<8,a=(i+1&255)<<8;return(Rr[s+r]*(1-n)+Rr[o+r]*n)*(1-t)+(Rr[s+a]*(1-n)+Rr[o+a]*n)*t}const cn=[26.4,5.82],Ss=[{length:cn[0],peak:4.6,heading:.48,spread:3.9,rms:.081},{length:cn[1],peak:.96,heading:.26,spread:2.25,rms:.051}],Un=2*Math.PI,Vc=.45,ys=n=>Math.sqrt(9.81*n+74e-6*n**3),ei=(n,t)=>n<t/2?n:n-t,Qh=Un/Ss[0].peak,Yx=ys(Qh),jx=Ss.map(({spread:n})=>{const t=Math.PI/1024;let e=0;for(let i=0;i<512;i++)e+=Math.cos((i+.5)*t)**n;return e*t/Math.sqrt(Un)});function $x(n,t,e){const{spread:i}=Ss[e];let s=Math.max(0,n)**i;const o=Ke(1.15,2.75,t/Qh);if(o>0){const r=Yx/ys(t),a=Math.min(Math.PI/4,2*Math.exp(-2.12*r)),c=.43-.145/3*(4*r*r-r**8),l=Math.acos(Math.min(1,Math.max(-1,n))),h=(l-a)/c,f=(l+a)/c,p=(l+a-Un)/c,u=(Math.exp(-.5*h*h)+Math.exp(-.5*f*f)+Math.exp(-.5*p*p))*jx[e]/c;s+=o*(u-s)}return .012+.96*s+.08*Math.max(0,-n)**(i*.53)}function Yr(n,t=!1){const e=new Float32Array(4*n*n),i=so(3847103),s=t?-1:1;return Ss.forEach(({length:o,peak:r,heading:a,rms:c},l)=>{const h=o/n,f=Un/o,p=Un/r;let u=0;for(let g=0;g<n;g++)for(let d=0;d<n;d++){const m=ei(d,n),M=ei(g,n),x=Math.hypot(m,M);if(!x||x>=n*Vc)continue;const _=f*x,b=s*(Math.cos(a)*M+Math.sin(a)*m)/x,w=$x(b,_,l),T=1-Ke(.24,Vc,x/n),E=w*T*T*Math.exp(-1.28*(p/_)**2)/_**4,y=Math.sqrt(-2*Math.log(Math.max(1e-7,i()))*E),S=Un*i(),A=4*(d+g*n)+2*l;e[A]=y*Math.cos(S),e[A+1]=y*Math.sin(S);const P=Math.sin(Un*m/n)/h,z=Math.sin(Un*M/n)/h;u+=.5*y*y*(P*P+z*z)}const v=c/Math.sqrt(u);for(let g=l*2;g<e.length;g+=4)e[g]*=v,e[g+1]*=v}),e}function tf(n,t,e,i){let s=0,o=0,r=0;const a=Float64Array.from({length:e},(c,l)=>Math.sin(Un*ei(l,e)/e)**2);for(let c=0;c<e;c++)for(let l=0;l<e;l++){const h=4*(l+c*e)+2*i,f=a[l]+a[c];s+=f*(n[h]*n[h]+n[h+1]*n[h+1]),o+=f*(n[h]*t[h]+n[h+1]*t[h+1]),r+=f*(t[h]*t[h]+t[h+1]*t[h+1])}return o/Math.sqrt(s*r)}const Vi=(n,t)=>1/Math.sqrt(1-2*n*(1-n)*(1-t));function jr(n,t){const e=Array.from({length:t*t},(m,M)=>M*4).sort((m,M)=>n[M]**2+n[M+1]**2-n[m]**2-n[m+1]**2).slice(0,896),i=new Map;for(const m of e){const M=ei(m/4%t,t),x=ei(Math.floor(m/4/t),t),_=x<0||x===0&&M<0?-1:1,b=_*M,w=_*x,T=w*(t+1)+b;let E=i.get(T);E||(E={x:b,z:w,r:b*b+w*w,a:0,b:0,c:0,d:0},i.set(T,E)),E.a+=n[m],E.b+=n[m+1],E.c+=_*n[m+1],E.d-=_*n[m]}const s=[...i.values()].sort((m,M)=>m.r-M.r),o=[],r=new Float64Array(s.length*4),a=new Float64Array(s.length*2),c=new Uint16Array(a.length),l=Math.max(...s.map(({x:m,z:M})=>Math.max(Math.abs(m),Math.abs(M))));for(const[m,{x:M,z:x,a:_,b,c:w,d:T,r:E}]of s.entries())E!==o.at(-1)?.r&&o.push({r:E,omega:ys(Math.sqrt(E)*Un/cn[0])}),o.at(-1).end=2*m+2,r[4*m]=_,r[4*m+1]=b,r[4*m+2]=w,r[4*m+3]=T,c[2*m]=2*(M+l),c[2*m+1]=2*(x+l);const h=new Float64Array(4*l+2),f=new Float64Array(h.length),p=new Float64Array(l+1),u=new Float64Array(h.length);for(let m=1;m<=l;m++){const M=Math.PI*m/t,x=Math.sin(2*M)*t/cn[0];p[m]=(Math.sin(M)/M)**2,u[2*(l+m)]=x,u[2*(l-m)]=-x}function v(m,M,x){const _=Un*(M/cn[0]-.5/t),b=Math.cos(_),w=Math.sin(_),T=2*l;let E=1,y=0;m[T]=1;for(let S=2;S<=T;S+=2){const A=E*b-y*w;y=E*w+y*b,E=A;const P=x?p[S>>1]:1;m[T+S]=m[T-S]=E*P,m[T+S+1]=y*P,m[T-S+1]=-y*P}}function g(m,M){if(!M)return;const x=Math.PI*M/cn[0],_=2*Math.cos(x),b=2*l;let w=0,T=Math.sin(x);for(let E=1;E<=l;E++){const y=(T/(E*x))**2,S=E*2;m[b+S]*=y,m[b-S]*=y,m[b+S+1]*=y,m[b-S+1]*=y;const A=_*T-w;w=T,T=A}}let d=NaN;return(m,M,x,_,b)=>{if(d!==x){d=x;let T=0;for(const E of o){const y=Math.cos(E.omega*x),S=Math.sin(E.omega*x);for(;T<E.end;T+=2)a[T]=r[2*T]*y+r[2*T+1]*S,a[T+1]=r[2*T+2]*y+r[2*T+3]*S}}v(h,m,_),v(f,M,_);let w=0;if(_){b&&(g(h,b[0]),g(f,b[1]));let T=0,E=0;for(let y=0;y<a.length;y+=2){const S=c[y],A=c[y+1],P=h[S],z=h[S+1],O=f[A],I=f[A+1],U=P*O-z*I,L=P*I+z*O;w+=a[y]*U-a[y+1]*L;const F=-a[y]*L-a[y+1]*U;T+=F*u[S],E+=F*u[A]}return _[0]=T,_[1]=E,w}for(let T=0;T<a.length;T+=2){const E=c[T],y=c[T+1],S=h[E],A=h[E+1],P=f[y],z=f[y+1];w+=a[T]*(S*P-A*z)-a[T+1]*(S*z+A*P)}return w}}function Kx(n,t){const e=t?64:128,i=Yr(e),s=Yr(e,!0),o=Ss.map((O,I)=>tf(i,s,e,I)),r=jr(i,e),a=jr(s,e),c=new ti(i,e,e,fn,Fn),l=new ti(s,e,e,fn,Fn);c.needsUpdate=l.needsUpdate=!0;const h=(O=Fn)=>Yu(n,e,e,{depthBuffer:!1,type:O,format:jc,minFilter:En,magFilter:En,wrapS:Gn,wrapT:Gn}),f=h(Yn),p=h(),u=h();f.texture.magFilter=je,f.texture.minFilter=je;const v=Yu(n,e,e,{depthBuffer:!1,type:Yn,wrapS:Gn,wrapT:Gn,minFilter:Wn,generateMipmaps:!0});v.texture.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const g=new Qc,d=new si(2,2),m={seed:{value:c},lake:{value:l},blend:{value:new G(0,1,1)},clock:{value:0},inputMap:{value:null},vertical:{value:!1},lengthPair:{value:new Tt(...cn)},subsize:{value:2}};function M(O){const I=new Ge({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`const int n=${e};
        const float tau=6.283185307179586;
        uniform highp sampler2D seed, inputMap;
        uniform float clock;
        uniform vec2 lengthPair;
        uniform int subsize;
        uniform bool vertical;
        ${O}`}),U=new Vt(d,I);return U.frustumCulled=!1,U}const x=M(`
    uniform highp sampler2D lake;
    uniform vec3 blend;
    vec4 amplitude(ivec2 k){
      vec4 a=texelFetch(seed,k,0);
      if(blend.x>0.)a=mix(a,texelFetch(lake,k,0),blend.x)*blend.yyzz;
      return a;
    }
    void main(){
      ivec2 uv0=ivec2(gl_FragCoord.xy);
      vec2 modes=vec2((uv0+ivec2(n/2))%n-ivec2(n/2));
      // The same circular support as waveSeeds. Skip the seed
      // lookups and phase rotation where both amplitudes are zero.
      if(dot(modes,modes)>=${(e*Vc)**2}){
        gl_FragColor=vec4(0.,0.,0.,1.);
        return;
      }
      vec2 k=(tau*length(modes))/lengthPair;
      vec2 omega=sqrt(9.81*k+.000074*k*k*k);
      // For each band H(k)=.5*(A(k,t)+conj(A(-k,t))). Each pair
      // shares a dispersion rate but the two directions keep independent
      // seeds. Packing after projection preserves both real wave fields.
      vec4 a=amplitude(uv0),b=amplitude((ivec2(n)-uv0)%n);
      vec2 c=cos(omega*clock),s=sin(omega*clock);
      vec2 re=.5*((a.xz+b.xz)*c+(a.yw+b.yw)*s);
      vec2 im=.5*((a.yw-b.yw)*c-(a.xz-b.xz)*s);
      gl_FragColor=vec4(re.x-im.y,im.x+re.y,0.,1.);
    }`),_=M(`
    vec2 turn(vec2 x, vec2 w){
      return x*w.x+vec2(-x.y,x.x)*w.y;
    }
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy);
      int i=vertical?p.y:p.x;
      ivec2 axis=vertical?ivec2(0,1):ivec2(1,0);
      if(subsize==2){
        // One initial pair for an odd number of log2 stages.
        ivec2 a=vertical?ivec2(p.x,i/2):ivec2(i/2,p.y);
        vec2 x=texelFetch(inputMap,a,0).rg;
        vec2 y=texelFetch(inputMap,a+axis*(n/2),0).rg;
        gl_FragColor=vec4((i%2==0)?x+y:x-y,0.,1.);
        return;
      }
      // Every Stockham span is a power of two. Removing the two
      // quadrant bits leaves the index of the first fetch.
      int mask=(subsize>>2)-1;
      int j=((i>>2)&~mask)|(i&mask);
      ivec2 a=vertical?ivec2(p.x,j):ivec2(j,p.y);
      ivec2 d=axis*(n/4);
      float phase=tau*float(i&(subsize-1))/float(subsize);
      vec2 w=vec2(cos(phase),sin(phase));
      vec2 w2=vec2(w.x*w.x-w.y*w.y,2.*w.x*w.y);
      vec2 even=texelFetch(inputMap,a,0).rg+turn(texelFetch(inputMap,a+2*d,0).rg,w2);
      vec2 odd=texelFetch(inputMap,a+d,0).rg+turn(texelFetch(inputMap,a+3*d,0).rg,w2);
      gl_FragColor=vec4(even+turn(odd,w),0.,1.);
    }`),b=M(`
    vec2 h(ivec2 q){return texelFetch(inputMap,(q+ivec2(n))%n,0).rg;}
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy),d=ivec2(1,0);
      vec2 dx=h(p-d)-h(p+d);
      vec2 dz=h(p-d.yx)-h(p+d.yx);
      vec2 k=1.1*float(n)/lengthPair;
      gl_FragColor=.5+vec4(dx.x,dz.x,dx.y,dz.y)*k.xxyy;
    }`),w=(O,I)=>{n.setRenderTarget(I),n.render(O,g)};let T=-1,E=0,y=!1;function S(O,I=0){if(!y&&I===E&&O-T<.006&&O>=T)return;y=!1,T=O,E=I;const U=n.getRenderTarget();m.clock.value=O,m.seed.value=I===1?l:c,m.blend.value.set(I===1?0:I,Vi(I,o[0]),Vi(I,o[1])),w(x,p);let L=p;for(let F=0;F<2;F++){m.vertical.value=F!==0;for(let H=e===128?2:4;H<=e;H*=4){m.subsize.value=H,m.inputMap.value=L.texture;const Y=H===e&&F===1?f:L===p?u:p;w(_,Y),L=Y}}m.inputMap.value=f.texture,w(b,v),n.setRenderTarget(U)}function A(){const O=n.getRenderTarget(),I=n.getContext(),U=new Float32Array(e*e*4);n.setRenderTarget(f),I.readPixels(0,0,e,e,I.RGBA,I.FLOAT,U),n.setRenderTarget(O);const L=[],F=[];for(let ot=0;ot<2;ot++){let gt=0,Mt=0;for(let tt=ot;tt<U.length;tt+=4)Mt+=U[tt]**2;F.push(Math.sqrt(Mt)/e);for(const[tt,k]of[[0,0],[13,7],[e-5,e-1],[28,32],[26,5]]){let q=0;for(let $=0;$<e;$++)for(let Q=0;Q<e;Q++){const J=ei(Q,e),at=ei($,e),_t=Un*Math.hypot(J,at)/cn[ot],R=Un*(J*tt+at*k)/e-ys(_t)*T,V=4*(Q+$*e)+2*ot,X=(1-E)*i[V]+E*s[V],W=(1-E)*i[V+1]+E*s[V+1];q+=X*Math.cos(R)-W*Math.sin(R)}q*=Vi(E,o[ot]),gt=Math.max(gt,Math.abs(q-U[4*(tt+k*e)+ot]))}L.push(gt)}let H=0,Y=0,K=0;for(let ot=0;ot<e;ot+=5)for(let gt=0;gt<e;gt+=5){const Mt=(gt+.5)*cn[0]/e,tt=(ot+.5)*cn[0]/e,k=z(Mt,tt)-U[4*(gt+ot*e)];H+=k*k,Y++,K=Math.max(K,Math.abs(k))}return{errors:L,rms:F,size:e,buoyancy:{rmse:Math.sqrt(H/Y),max:K},glError:I.getError()}}const P=[0,0];function z(O,I,U=0,L=T,F=E,H,Y){const K=Math.max(0,L+U);if(F===0)return r(O,I,K,H,Y);if(F===1)return a(O,I,K,H,Y);const ot=r(O,I,K,H,Y),gt=a(O,I,K,H&&P,Y),Mt=Vi(F,o[0]);if(H)for(let tt=0;tt<2;tt++)H[tt]=Mt*((1-F)*H[tt]+F*P[tt]);return Mt*((1-F)*ot+F*gt)}return{texture:v.texture,height:f.texture,update:S,inspect:A,heightAt:z,invalidate(){y=!0}}}const he=64,fs=he*he,Ei=he-1,$r=2*Math.PI,Cr=n=>(n&3)<<4|n&12|n>>4&3;function Zx(){const n=new Float64Array(he/4*6);for(let t=0;t<he/4;t++)for(let e=1;e<=3;e++){const i=$r*t*e/he,s=6*t+2*(e-1);n[s]=Math.cos(i),n[s+1]=Math.sin(i)}return n}const An=Zx();function ju(n,t,e){for(let i=0;i<he;i++){const s=i*e,o=s+he*t;for(let r=1;r<he;r*=4){const a=r*t,c=An.length/r;for(let l=s;l<o;l+=4*a)for(let h=0,f=l;h<An.length;h+=c,f+=t){const p=f+a,u=p+a,v=u+a,g=n[p]*An[h]-n[p+1]*An[h+1],d=n[p]*An[h+1]+n[p+1]*An[h],m=n[u]*An[h+2]-n[u+1]*An[h+3],M=n[u]*An[h+3]+n[u+1]*An[h+2],x=n[v]*An[h+4]-n[v+1]*An[h+5],_=n[v]*An[h+5]+n[v+1]*An[h+4],b=n[f]+m,w=n[f+1]+M,T=n[f]-m,E=n[f+1]-M,y=g+x,S=d+_,A=g-x,P=d-_;n[f]=b+y,n[f+1]=w+S,n[u]=b-y,n[u+1]=w-S,n[p]=T-P,n[p+1]=E+A,n[v]=T+P,n[v+1]=E-A}}}}function Jx(n,t,e){const i=[];for(let l=0;l<he;l++)for(let h=0;h<he;h++){const f=h+l*he;if((-h&Ei)+(-l&Ei)*he<=f||!(n[4*f]||n[4*f+1]))continue;const u=ei(h,he)**2+ei(l,he)**2;(i[u]??=[]).push(f)}const s=[],o=[],r=[];for(let l=1;l<i.length;l++){if(!i[l])continue;for(const f of i[l]){const p=f&Ei,u=Math.floor(f/he);o.push(2*(Cr(p)+he*Cr(u)),2*(Cr(-p)+he*Cr(-u)));const v=4*f,g=4*((-p&Ei)+he*(-u&Ei));for(const d of[n,t])for(let m=0;m<4;m+=2){const M=v+m,x=g+m;r.push(.5*(d[M]+d[x]),.5*(d[M+1]+d[x+1]),.5*(d[M+1]-d[x+1]),.5*(d[x]-d[M]))}}const h=$r*Math.sqrt(l);s.push({end:o.length,long:ys(h/cn[0]),short:ys(h/cn[1])})}const a=new Uint16Array(o),c=new Float64Array(r);return function(h,f,p){h.fill(0);const u=Vi(p,e[0]),v=Vi(p,e[1]);let g=0,d=0;for(let m=0;m<s.length;m++){const{end:M,long:x,short:_}=s[m],b=Math.cos(f*x)*u,w=Math.sin(f*x)*u,T=Math.cos(f*_)*v,E=Math.sin(f*_)*v;for(;g<M;d+=16){const y=a[g++],S=a[g++],A=b*c[d]+w*c[d+1],P=b*c[d+2]+w*c[d+3],z=T*c[d+4]+E*c[d+5],O=T*c[d+6]+E*c[d+7],I=A+p*(b*c[d+8]+w*c[d+9]-A),U=P+p*(b*c[d+10]+w*c[d+11]-P),L=z+p*(T*c[d+12]+E*c[d+13]-z),F=O+p*(T*c[d+14]+E*c[d+15]-O);h[y]=I-F,h[y+1]=U+L,h[S]=I+F,h[S+1]=L-U}}}}function $u(n,t){const e=t===bs?1:4,i=new ti(new Uint16Array(n*n*e),n,n,t,Yn);return i.wrapS=i.wrapT=Gn,i.minFilter=i.magFilter=je,i}function Ku(n){if(typeof Float16Array<"u"){const t=new Float16Array(n.buffer);return e=>t.set(e)}return t=>{for(let e=0;e<t.length;e++)n[e]=$o.toHalfFloat(t[e])}}function Qx(n,t){const e=new Uint16Array(2*fs),i=Ku(e),s=typeof Float16Array>"u"?null:new Float16Array(e.buffer),o=new Float32Array(4*fs),r=[];for(let l=he;l>=1;l>>=1){const h=l===he?t.image.data:new Uint16Array(l*l*4);t.mipmaps.push({width:l,height:l,data:h}),r.push({width:l,values:l===he?o:new Float32Array(h.length),write:Ku(h)})}t.minFilter=Wn;const a=1.1*he/cn[0],c=1.1*he/cn[1];return l=>{if(i(l),s)l.set(s);else for(let f=0;f<l.length;f++)l[f]=$o.fromHalfFloat(e[f]);const h=n.image.data;for(let f=0;f<fs;f++){const p=f&Ei,u=f*2,v=p===0?u+2*Ei:u-2,g=p===Ei?u-2*Ei:u+2,d=u-2*he&2*fs-1,m=u+2*he&2*fs-1;h[f]=e[u],o[2*u]=.5+a*(l[v]-l[g]),o[2*u+1]=.5+a*(l[d]-l[m]),o[2*u+2]=.5+c*(l[v+1]-l[g+1]),o[2*u+3]=.5+c*(l[d+1]-l[m+1])}r[0].write(o);for(let f=1;f<r.length;f++){const p=r[f-1].values,{width:u,values:v,write:g}=r[f],d=8*u;let m=0;for(let M=0;M<u;M++)for(let x=0;x<u;x++){const _=2*M*d+8*x;for(let b=_;b<_+4;b++)v[m++]=.25*(p[b]+p[b+4]+p[b+d]+p[b+d+4])}g(v)}n.needsUpdate=t.needsUpdate=!0}}function t2(n){const t=Yr(he),e=Yr(he,!0),i=cn.map((m,M)=>tf(t,e,he,M)),s=Jx(t,e,i),o=jr(t,he),r=jr(e,he),a=new Float64Array(fs*2),c=$u(he,bs),l=$u(he,fn);l.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const h=Qx(c,l);let f=-1,p=0,u=!0;function v(m,M=0){!u&&M===p&&m-f<.006&&m>=f||(u=!1,f=m,p=M,s(a,m,M),ju(a,2,2*he),ju(a,2*he,2),h(a))}function g(m,M,x=0,_=f,b=p){const w=Math.max(0,_+x);return b===0?o(m,M,w):b===1?r(m,M,w):((1-b)*o(m,M,w)+b*r(m,M,w))*Vi(b,i[0])}function d(){const m=[0,0],M=[0,0];for(let w=0;w<2;w++){for(let T=w;T<a.length;T+=2)M[w]+=a[T]*a[T];M[w]=Math.sqrt(M[w]/fs);for(const[T,E]of[[0,0],[13,7],[he-5,he-1],[28,32],[26,5]]){let y=0;for(let A=0;A<he;A++)for(let P=0;P<he;P++){const z=ei(P,he),O=ei(A,he),I=$r*Math.hypot(z,O)/cn[w],U=$r*(z*T+O*E)/he-ys(I)*f,L=4*(P+he*A)+2*w,F=(1-p)*t[L]+p*e[L],H=(1-p)*t[L+1]+p*e[L+1];y+=F*Math.cos(U)-H*Math.sin(U)}const S=y*Vi(p,i[w])-a[2*(T+E*he)+w];m[w]=Math.max(m[w],Math.abs(S))}}let x=0,_=0,b=0;for(let w=0;w<he;w+=5)for(let T=0;T<he;T+=5){const E=g((T+.5)*cn[0]/he,(w+.5)*cn[0]/he)-a[2*(T+w*he)];x+=E*E,_++,b=Math.max(b,Math.abs(E))}return{errors:m,rms:M,size:he,buoyancy:{rmse:Math.sqrt(x/_),max:b},glError:n.getContext?.().getError(),portable:!0}}return{texture:l,height:c,update:v,heightAt:g,inspect:d,invalidate(){u=!0}}}function e2(n,t,e){return n.setRenderTarget?n.extensions.has("EXT_color_buffer_float")&&(!t||!0)?Kx(n,t):t2(n):{texture:null,update(){}}}const Pr=9.81,n2=Ss[0].heading;function i2(n,t){const e=Math.max(.5,n),i=Pr*t/(e*e),o=1/(3.5*(Pr/e)*Math.pow(i,-.33)),r=Pr*o*o/(2*Math.PI),a=.0016*e*e/Pr*Math.sqrt(i);return{Tp:o,Lp:r,Hs:a}}function Zu(n,t){const i=Xn.isClockWise(n)?-1:1;return n.map((s,o)=>{const r=n[(o+n.length-1)%n.length],a=n[(o+1)%n.length],c=new Tt(a.x-r.x,a.y-r.y).normalize();return new Tt(s.x+i*c.y*t,s.y-i*c.x*t)})}function s2(n){const t=new Uint16Array(n.w*n.h);for(let i=0;i<t.length;i++)t[i]=$o.toHalfFloat(Math.max(-2,Math.min(4,-n.y[i])));const e=new ti(t,n.w,n.h,bs,Yn);return e.minFilter=e.magFilter=je,e.flipY=!1,e.needsUpdate=!0,e}const o2=`
  uniform mat4 textureMatrix;
  varying vec4 vMirror;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.);
    vWorld = world.xyz;
    vMirror = textureMatrix * vec4(position, 1.);
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`,r2=`
  uniform sampler2D tDiffuse, windMap, bedMap;
  uniform vec3 color;
  uniform vec4 bedRect;
  uniform float time, waveScale, windForce, gustiness, kd, roughness2, projScale, glintScale;
  uniform vec2 windDir, windRot;
  uniform vec3 sunDir, sunColor, skyLight, bodyColor, sandColor, mudColor;
  varying vec4 vMirror;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>

  float depthAt(vec2 p) { return texture2D(bedMap, (p - bedRect.xy) / bedRect.zw).r; }

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vWorld.xz;
    vec3 toEye = cameraPosition - vWorld;
    float dist = length(toEye);
    vec3 V = toEye / dist;

    // Fetch local : distance parcourue sur l'eau par le vent avant d'arriver ici.
    // Marche vers l'amont ; le passage à la terre est interpolé entre deux pas (pas de paliers).
    float fetch = 400.;
    float dPrev = 0., hPrev = max(.01, depthAt(p));
    for (int i = 1; i <= 14; i++) {
      float d = 2.2 * float(i * i);
      float h = depthAt(p - windDir * d);
      if (h <= 0. && fetch >= 400.) fetch = mix(dPrev, d, hPrev / max(1e-3, hPrev - h));
      dPrev = d; hPrev = h;
    }
    float shelter = smoothstep(4., 160., fetch);
    // Risées : plaques de vent plus fort qui dérivent avec le vent.
    vec2 g = p - windDir * time * 4.2;
    float gust = .62 * vnoise(g / 95.) + .38 * vnoise(g / 37. + 11.);
    float strength = windForce * shelter * mix(1., .35 + 1.3 * gust, gustiness);

    // Pentes des deux bandes du spectre Sierra, tournées dans le vent et mises à l'échelle.
    mat2 R = mat2(windRot.x, windRot.y, -windRot.y, windRot.x);
    vec2 q = R * p / waveScale;
    vec2 s0 = texture2D(windMap, q / 26.4).rg - .5;
    vec2 s1 = texture2D(windMap, q / 5.82).ba - .5;
    vec2 s2 = texture2D(windMap, mat2(.8, .6, -.6, .8) * q / 1.93).ba - .5;
    // Vaguelettes de près (vérificateur : l'eau proche doit casser les reflets des nuages).
    vec2 s3 = texture2D(windMap, mat2(.6, -.8, .8, .6) * q / .71).rg - .5;
    vec2 slope = (s0 * .22 + s1 * .1 + (s2 * .055 + s3 * .03) * smoothstep(70., 4., dist)) * strength;
    slope = slope * R; // retour au repère du monde (transposée)
    vec3 N = normalize(vec3(-slope.x, 1., -slope.y));

    // Reflet : rendu miroir de la scène. Une surface ridée renvoie, pour chaque pixel, la lumière
    // d'un éventail de directions : les facettes inclinées vers l'observateur montrent le ciel
    // au-dessus des arbres (Cox et Munk : écart-type des pentes ~ sqrt(0,003 + 0,00512 U)).
    // On moyenne le miroir sur cet éventail, surtout vers le ciel (vers le bas de l'image miroir).
    float cosV = max(.0001, dot(N, V));
    vec2 uv0 = vMirror.xy / vMirror.w;
    float sigma = .32 * sqrt(roughness2 * 2.) * strength / max(.05, windForce); // pente rms locale (rad)
    float spread = 2. * sigma * projScale;          // angle doublé à la réflexion, en fraction d'image
    vec2 jitter = slope * vec2(.5, 1.8) / (1. + .01 * dist);
    float phase = fract(dot(slope, vec2(23., 41.)) * 6. + .5);
    vec3 reflected = vec3(0.);
    float wsum = 0.;
    for (int k = 0; k < 8; k++) {
      float t = (float(k) + phase) / 8.;          // 0 -> 1 : de la réflexion directe vers le ciel
      float off = spread * (t * 3. - .8);
      float w = exp(-.5 * pow(t * 3. - 1., 2.));
      vec2 uv = uv0 + jitter + vec2(0., -off);
      uv = clamp(uv, vec2(.002), vec2(.998));
      reflected += texture2D(tDiffuse, uv).rgb * w;
      wsum += w;
    }
    reflected /= wsum;
    // Sur une eau ridée, une part des facettes regarde l'observateur : le Fresnel moyen reste
    // loin de 1 même au ras de l'eau (angle effectif ~ deux écarts-types de pente).
    float cosE = sqrt(cosV * cosV + 14. * sigma * sigma);
    float F = .02 + .98 * pow(1. - min(1., cosE), 5.);

    // Colonne d'eau turbide : on voit le fond seulement là où il y a peu d'eau.
    // (+12 cm : la carte du fond lisse la pente de la grève ; sans cela l'eau paraît claire sur des mètres)
    float depth = max(0., depthAt(p)) + .12;
    float cosT = sqrt(1. - (1. - cosV * cosV) / 1.777);
    float Tr = exp(-kd * (depth + depth / cosT));
    vec3 light = sunColor * max(0., sunDir.y) + skyLight;
    vec3 body = bodyColor * light;

    // Scintillement du soleil : rugosité non résolue (Cox et Munk).
    vec3 H = normalize(sunDir + V);
    float NH = max(0., dot(N, H));
    float a2 = roughness2 * (1. + .00035 * dist);
    float t2 = (1. - NH * NH) / max(1e-4, NH * NH);
    float D = exp(-t2 / a2) / (3.14159 * a2 * pow(max(NH, 1e-3), 4.));
    float NL = max(0., dot(N, sunDir));
    float Fs = .02 + .98 * pow(1. - max(0., dot(H, V)), 5.);
    vec3 glint = sunColor * Fs * D * NL / max(.05, 4. * cosV * max(NL, .05)) * smoothstep(-.02, .06, sunDir.y) * glintScale;

    vec3 colorOut = F * reflected + (1. - F) * body + glint;
    float alpha = F + (1. - F) * (1. - Tr);
    // Le fond (rendu par le terrain) apparaît à travers l'eau peu profonde.
    gl_FragColor = vec4(colorOut / max(alpha, 1e-3), clamp(alpha, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function a2(n,t,{low:e}){const{lake:i}=n.meta,s=([b,w])=>new Tt(b,-w),o=new Ho(Zu(i.outline.map(s),1.5));for(const b of i.islands)o.holes.push(new Uc(Zu(b.map(s),-1)));const r=new al(o),a={name:"Lac de Vesoul-Vaivre",uniforms:co.merge([Yt.fog,{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},windMap:{value:null},bedMap:{value:null},bedRect:{value:new Ue},time:{value:0},waveScale:{value:1},windForce:{value:.5},gustiness:{value:.6},kd:{value:2},glintScale:{value:1},roughness2:{value:.02},projScale:{value:1},windDir:{value:new Tt(1,0)},windRot:{value:new Tt(1,0)},sunDir:{value:new G(0,1,0)},sunColor:{value:new zt(3,3,3)},skyLight:{value:new zt(.5,.6,.8)},bodyColor:{value:new zt},sandColor:{value:new zt},mudColor:{value:new zt}}]),vertexShader:o2,fragmentShader:r2},c=new Tt;t.getDrawingBufferSize(c);const l=e?.4:.75,h=new ia(r,{textureWidth:Math.round(c.x*l),textureHeight:Math.round(c.y*l),clipBias:.002,shader:a,multisample:e?0:4});h.rotation.x=-Math.PI/2,h.name="lac";const f=h.material;f.fog=!0,f.transparent=!0,f.uniforms.color.value=new zt(1,1,1);const p=s2(n.levels.lake),u=n.levels.lake;f.uniforms.bedMap.value=p,f.uniforms.bedRect.value.set(u.x0,u.z0,u.x1-u.x0,u.z1-u.z0);const v=e2(t,e);f.uniforms.windMap.value=v.texture;const g={U:4,from:225,gustiness:.6,secchi:.8,clock:0,scale:1,force:.5,dir:new Tt,rot:new Tt};function d(b,w,T=1100){g.U=b,g.from=w;const E=(w+180)*Math.PI/180;g.dir.set(Math.sin(E),-Math.cos(E));const S=Math.atan2(g.dir.x,g.dir.y)-n2;g.rot.set(Math.cos(S),Math.sin(S));const A=i2(b,T);g.sea=A,g.scale=Je.clamp(A.Lp/Ss[0].peak,.18,1.6),g.force=Math.pow(Je.clamp((b-.2)/9,0,1.2),.9),f.uniforms.roughness2.value=6e-4+.5*(.003+.00512*b)*Math.min(1,b/2)}function m(b){g.secchi=b,f.uniforms.kd.value=1.7/b;const w=1-Je.smoothstep(b,.3,1.2);f.uniforms.bodyColor.value.setRGB(.068+.004*w,.072+.012*w,.064-.01*w)}d(4,225),m(.8);function M(b,w){const{rot:T,scale:E,force:y}=g,S=(T.x*b-T.y*w)/E,A=(T.y*b+T.x*w)/E;return v.heightAt?v.heightAt(S,A,0,g.clock)*E*y*.8:0}function x(b,w,T,E){E&&(f.uniforms.projScale.value=.5/Math.tan(E.fov*Math.PI/360)),g.clock+=b/Math.sqrt(g.scale),v.update(g.clock,0);const y=f.uniforms;y.time.value=w,y.waveScale.value=g.scale,y.windForce.value=g.force,y.gustiness.value=g.gustiness,y.windDir.value.copy(g.dir),y.windRot.value.copy(g.rot),y.sunDir.value.copy(T.sunDir),y.sunColor.value.copy(T.sunColor),y.skyLight.value.copy(T.skyLight)}function _(b,w){h.getRenderTarget().setSize(Math.round(b*l),Math.round(w*l))}return{mesh:h,update:x,setWind:d,setSecchi:m,heightAt:M,resize:_,state:g}}const c2=525,l2=.9635,u2=.137,h2=.148/c2,f2=`
  vec2 base=horizontal*.148+wind+vec2(${l2},${u2})+
    (cameraPosition.xz-cameraPosition.y*horizontal)*${h2};
`,Ju=.2157;function d2(n){const t=n?96:192,e=n?14:24,i=6360,s=i+Ju,o=i+86,r=new Float32Array(t*e*6),a=new Float32Array(t*e*3);let c=0,l=0;for(let b=0;b<t;b++){const w=(b/(t-1))**2,T=Math.sqrt(o**2-s**2+(s*w)**2)-s*w;let E=0,y=0,S=0;for(let A=0;A<e;A++){const P=T*(A/e)**2,z=T*((A+1)/e)**2,O=.5*(P+z),I=Math.sqrt(s*s+O*O+2*O*s*w)-i,U=Math.exp(-I/8),L=Math.exp(-(I-Ju)/1.35),F=Math.max(0,1-Math.abs(I-25)/15)/15,H=(z-P)*U,Y=(z-P)*L,K=(z-P)*F;r[c++]=E+.5*H,r[c++]=y+.5*Y,r[c++]=S+.5*K,r[c++]=H,r[c++]=Y,r[c++]=O/i,a[l++]=8*U,a[l++]=1.35*L,a[l++]=I<25?1-.5*Math.max(0,(I-10)/15)**2:.5*Math.max(0,(40-I)/15)**2,E+=H,y+=Y,S+=K}}const h=new Uint16Array(t*8),f=new ti(h,t,2,fn,Yn);f.minFilter=f.magFilter=je;const p=[.005802,.013558,.0331],u=[.012,.031,.0014],v=$o.toHalfFloat,g=new G;let d,m,M,x;function _(b,w,T,E){if(d===b&&m===w&&M===T&&x===E)return;d=b,m=w,M=T,x=E;const y=Math.max(.008,b*(1-.56*w)),S=.009+.009*E+.027*T+.015*w,A=16.8*(1-.23*T);for(let P=0;P<3;P++){let z=0,O=0;const I=p[P],U=S*(1.08-.08*P),L=u[P],F=6.31*I+1.35*U+L;g.setComponent(P,Math.exp(-F/Math.sqrt(y*y+.0013)));for(let H=0;H<t;H++){let Y=0,K=0;for(let ot=0;ot<e;ot++){const gt=r[z]*I+r[z+1]*U+r[z+2]*L,Mt=y+r[z+5]*.45,tt=(a[O]*I+a[O+1]*U+a[O+2]*L)/Math.sqrt(Mt*Mt+.0013),k=Math.exp(-gt-tt);Y+=r[z+3]*k,K+=r[z+4]*k,z+=6,O+=3}h[4*H+P]=v(A*I*Y),h[4*(t+H)+P]=v(A*U*.92*K)}}f.needsUpdate=!0}return{update:_,lookup:f,direct:g}}function p2(n){const t=so(320839),e=Float32Array.from({length:256*256},()=>t()-.5),i=new Uint8Array(n*n*4);function s(c,l,h,f){c*=h,l*=h;const p=Math.floor(c),u=Math.floor(l),v=h-1,g=(p&v)+f,d=(p+1&v)+f,m=(u&v)<<8,M=(u+1&v)<<8;return c-=p,l-=u,c=c*c*(3-2*c),l=l*l*(3-2*l),(e[g+m]*(1-c)+e[d+m]*c)*(1-l)+(e[g+M]*(1-c)+e[d+M]*c)*l}function o(c,l,h){c*=h,l*=h;const f=Math.floor(c),p=Math.floor(l),u=h-1;let v=2;for(let g=p-1;g<=p+1;g++)for(let d=f-1;d<=f+1;d++){const m=(d&u)+((g&u)<<8),M=d+.5+.92*e[m]-c,x=g+.5+.92*e[m+128]-l;v=Math.min(v,M*M+x*x)}return .43-Math.sqrt(v)}const r=c=>Math.max(0,Math.min(255,Math.round(255*(.5+c))));for(let c=0;c<n;c++)for(let l=0;l<n;l++){const h=4*(l+n*c),f=l/n,p=c/n,u=f+.046*s(f,p,4,2)+.012*s(f,p,16,44),v=p+.046*s(f,p,4,15)+.012*s(f,p,16,98),g=s(u,v,4,22),d=s(u,v,8,58),m=s(u,v,32,64),M=s(u,v,64,128),x=o(u,v,16),_=o(u,v,32),b=.62*s(u,v,16,21)+.44*m+.34*M+.19*s(u,v,128,0);i[h]=r(.44*g+.37*d+.31*x+.18*_+.12*b),i[h+1]=r(b),i[h+2]=r(.56*s(u,v,8,42)+.38*s(u,v,16,0)+.28*m+.22*M),i[h+3]=r(.86*_+.37*M+.28*b)}const a=new ti(i,n,n);return a.wrapS=a.wrapT=Gn,a.minFilter=Wn,a.magFilter=je,a.generateMipmaps=!0,a.needsUpdate=!0,a}const m2=`
  varying vec3 rd;
  uniform vec3 lightDir,solar;
  uniform float clock,warm,storm,haze,gain,cirrusAmount,puff,cover,cloudScale,desat,night;
  uniform vec3 moonDir,moonColor;
  uniform sampler2D weather,scattering;

  // Henyey-Greenstein phase density per steradian.
  float phase(float mu,float g) {
    float t=1.+g*g-2.*g*mu;
    return .07957747*(1.-g*g)*inversesqrt(t*t*t);
  }

  void main() {
    vec3 d=normalize(rd);
    float h=max(0.,d.y);
    float mu=clamp(dot(d,lightDir),-1.,1.);
    float face=max(0.,mu);
    float height=sqrt(h);
    vec3 air=texture2D(scattering,vec2(height,.25)).rgb;
    vec3 aerosol=texture2D(scattering,vec2(height,.75)).rgb;
    float rayleigh=.059683*(1.+mu*mu);
    float mie=phase(mu,.855-.107*storm);
    float highSun=smoothstep(.62,.80,lightDir.y);
    float visibility=clamp(haze,0.,2.);
    // Ozone and air above the aerosol layer stay blue even in slant
    // sunlight. A small diffuse return fills the opposite hemisphere.
    vec3 diffuse=air*rayleigh*mix(vec3(.80,.94,1.06),vec3(.78,.975,1.16),warm);
    // At low sun, use the air column's transmitted colour for the
    // forward glow. Light outside that arc still comes from blue sky.
    float broad=pow(face,4.);
    float arc=pow(face,19.);
    vec3 chroma=solar/max(.035,solar.r);
    vec3 tint=mix(vec3(1.),mix(vec3(1.),chroma,.78),warm);
    vec3 afterglow=mix(vec3(.452,.563,.783),vec3(1.13,.515,.24),broad);
    vec3 horizon=mix(vec3(.66,.79,.91),afterglow,warm);
    horizon=mix(horizon,vec3(.355,.435,.495),storm);
    horizon*=mix(vec3(1.),vec3(.76,.86,1.),1.-cirrusAmount);
    // Above the mountain haze the molecular component is less diluted.
    float crown=smoothstep(.08,.60,h)*(1.-.54*warm);
    vec3 sky=diffuse*mix(vec3(1.),vec3(.70,.81,1.03),crown)+mie*aerosol;
    vec3 bounce=mix(vec3(.024,.044,.088),mix(vec3(.042,.066,.159),vec3(.118,.068,.047),broad),warm*(1.-h*h));
    sky+=bounce*(.63+.92*(1.-h))*(.80+.20*visibility);
    sky+=tint*(.022*broad+(.107+.082*warm)*arc);
    // A denser, cold veil under the rain mass closes the bright solar
    // opening even on clear patches of the lower cloud layer.
    vec3 overcast=mix(horizon,vec3(.125,.163,.223),smoothstep(.04,.75,h));
    sky=mix(sky,overcast*(1.+.53*pow(face,5.)),.96*storm);
    sky=mix(horizon,sky,smoothstep(-.036,.145+.025*visibility,h));

    float range=1.97/(h+sqrt(h*h+.0032));
    vec2 horizontal=d.xz*range;
    vec2 wind=vec2(.00054,.00008)*clock;
    ${f2}
    base=(base-.5)*cloudScale+.5; // taille des nuages (Le lac de mon père)
    // Shear the thin high veil across the slower lower layer.
    vec4 eddies=texture2D(weather,base*3.51-wind*.67);
    vec2 cirrus=horizontal*vec2(.095,.268)+wind*1.87+.026*(eddies.xy-.5);
    cirrus.y+=.45*cirrus.x;
    vec4 ice=texture2D(weather,cirrus);
    float veil=smoothstep(.515,.82,ice.b+.14*(ice.a-.5));
    sky+=cirrusAmount*veil*(.058+.088*face)*mix(vec3(.96,1.,1.08),vec3(1.38,.76,.52),warm)
         *smoothstep(.08,.42,h)*(1.-.85*storm);

    // Convective tops grow in stronger heating. Keep the deck thin
    // close to the horizon so the marching steps remain unresolved.
    float trans=1.,lit=0.;
    float thickness=puff*(.017+.013*highSun+.015*storm)*(.51+.49*smoothstep(.08,.34,h));
    vec2 ray=horizontal*thickness;
    vec2 toSun=lightDir.xz*thickness/max(.31,lightDir.y+.09);
    base+=.013*(eddies.ga-.5);
    float threshold=.589-cover-.194*storm-.016*warm-.023*highSun-.080*(eddies.b-.5)-.056*(eddies.a-.5);
    float extinction=(1.49+1.26*storm)/(float(LAYERS)*(.24+.53*h));
    // Integrate a footprint at least one third of a ray step across.
    // A long grazing ray can cover several texels between two strata.
    vec2 ax=dFdx(base),ay=dFdy(base);
    float footprint=max(max(dot(ax,ax),dot(ay,ay)),.11*dot(ray,ray)/float(LAYERS*LAYERS));
    float size=float(textureSize(weather,0).x);
    float lod=.5*log2(max(1.,footprint*size*size));
    for(int i=0;i<LAYERS;i++) {
      float level=(float(i)+.5)/float(LAYERS);
      vec2 p=base+ray*level;
      vec4 w=textureLod(weather,p,lod);
      float extent=w.r+.077*(w.g-.5)+(.041+.048*level)*(w.a-.5)-threshold;
      float eroded=extent-.045*level-.143*level*level;
      float depth=smoothstep(-.021,.065,eroded);
      float weight=trans*(1.-exp(-depth*extinction));
      // Estimate the optical thickness sunward within the same two
      // texture reads per layer as the view march.
      vec4 block=textureLod(weather,p+toSun*(.64-.51*level),lod);
      float shadow=smoothstep(-.025,.15,block.r+.044*(block.a-.5)-threshold-.188*level);
      shadow=max(shadow,.66*smoothstep(.04,.22,eroded));
      float direct=.09+.91/(1.+9.1*shadow*shadow*(1.-.72*level));
      lit+=weight*direct*(.67+.54*level+.45*(w.a-.5));
      trans-=weight;
    }
    float coverage=1.-trans;
    vec3 ambient=mix(vec3(.186,.246,.344),vec3(.105,.141,.249),warm);
    ambient*=1.-.66*storm;
    vec3 sunbeam=solar+mix(vec3(.26,.245,.27),.586*chroma+vec3(.035,.042,.048),warm);
    vec3 cloud=coverage*ambient+sunbeam*lit*(1.29+.60*phase(mu,.68))*(1.-.68*storm);
    // Forward scattering brightens thin, backlit edges most strongly.
    cloud+=tint*(.54+.90*trans)*coverage*arc*(1.-.80*storm);
    float aerial=smoothstep(.057,.244+.026*visibility,h);
    sky=mix(sky,sky*trans+cloud,aerial);
    float glow=(1.-.72*coverage)*(1.-.968*storm);
    float disk=smoothstep(.999967,.999993,mu);
    // Forward sky behind a low inversion. A slant ray crosses more of
    // the illuminated mist before it reaches the clear blue sky above.
    float morning=(1.-smoothstep(.27,.45,lightDir.y))*(1.-.82*warm)*(1.-storm);
    float dry=morning*(1.-smoothstep(.82,.972,face))*min(1.,visibility);
    float optical=visibility*.34/max(.042,h);
    float airlight=morning*smoothstep(.145,.60,face)*(1.-exp(-optical));
    float hazeBase=1.-smoothstep(.185,.399,h);
    sky=mix(sky,vec3(1.09,1.2,1.24),airlight*hazeBase*.86);
    sky*=1.-dry*(1.-hazeBase)*.43;
    sky+=solar*glow*(.91*pow(face,151.)+23.*disk*(1.-storm));
    vec3 outc=gain*mix(horizon,sky,smoothstep(-.015,.035,d.y));
    // Désaturation (lac de Vesoul) : le bleu des photos est moins vif que le ciel physique ; la luminance est conservée.
    float lum=dot(outc,vec3(.2126,.7152,.0722));
    outc=mix(outc,vec3(lum),desat*smoothstep(.0,.5,d.y)*.9)*(1.+desat*.35*smoothstep(.05,.6,d.y));
    // Nuit (lac de Vesoul) : ciel sombre, halo orangé des villes à l'horizon, disque et halo de la Lune.
    if(night>0.){
      vec3 nsky=mix(vec3(.016,.012,.008),vec3(.0015,.002,.004),smoothstep(-.02,.35,d.y));
      float mm=dot(normalize(d),moonDir);
      float ang=acos(clamp(mm,-1.,1.));
      nsky+=moonColor*(smoothstep(.999984,.999992,mm)*12.+exp(-ang*60.)*.15+exp(-ang*8.)*.005);
      outc=mix(outc,nsky,night);
    }
    gl_FragColor=vec4(outc,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function g2(n,t=!1){const e=d2(t),i={lightDir:{value:n},clock:{value:0},gain:{value:1},desat:{value:0},night:{value:0},moonDir:{value:new G(0,1,0)},moonColor:{value:new zt(0,0,0)},cirrusAmount:{value:1},puff:{value:1},cover:{value:0},cloudScale:{value:1},warm:{value:0},storm:{value:0},haze:{value:1},weather:{value:p2(t?256:512)},scattering:{value:e.lookup},solar:{value:e.direct}},s=new Ge({name:"Sierra atmosphere",uniforms:i,side:ln,depthWrite:!1,defines:{LAYERS:t?4:7},vertexShader:`
      varying vec3 rd;
      void main() {
        rd=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w*.999999;
      }
    `,fragmentShader:m2}),o=new Vt(new qi(1100,24,16),s);return o.frustumCulled=!1,o.renderOrder=90,o.onBeforeRender=()=>e.update(i.lightDir.value.y,i.warm.value,i.storm.value,i.haze.value),o}const v2=`
  attribute vec3 aCenter;
  attribute vec3 aSize;   // largeur, hauteur, graine
  attribute float aRank;  // rang du nuage : il n'apparaît que si rang < couverture
  uniform float coverage, sizeScale, tallness;
  varying vec2 vUv;
  varying float vSeed, vDist, vRank;
  varying vec3 vWorld, vSide, vFwd;
  varying float vAspect;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec3 toCam = cameraPosition - aCenter;
    vec3 side = normalize(vec3(toCam.z, 0., -toCam.x));
    vec2 sz = aSize.xy * sizeScale * vec2(1., tallness);
    vec3 world = aCenter + side * position.x * sz.x + vec3(0., 1., 0.) * position.y * sz.y;
    vRank = aRank;
    vUv = position.xy;
    vSeed = aSize.z;
    vDist = length(toCam);
    vWorld = world;
    vSide = side;
    vFwd = normalize(vec3(toCam.x, 0., toCam.z));
    vAspect = sz.x / sz.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
    #include <logdepthbuf_vertex>
  }
`,x2=`
  uniform vec3 sunDir, sunColor, ambient, horizon;
  uniform float visibility, amount, coverage, grey;
  varying vec2 vUv;
  varying float vSeed, vDist, vAspect, vRank;
  varying vec3 vWorld, vSide, vFwd;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  // Hachage sans sinus (Hoskins) : stable en flottants 32 bits, pas de grain parasite.
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * .1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0., a = .5;
    for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= .5; }
    return s;
  }
  void main() {
    #include <logdepthbuf_fragment>
    if (vRank > coverage) discard;
    // Graine entière : l'interpolation des varyings la fait varier d'un pixel à l'autre.
    float seed = floor(vSeed + .5);
    // Repère du nuage en unités de sa hauteur : x de -aspect à +aspect, y de 0 (base) à 1.
    vec2 p = vec2(vUv.x * vAspect, vUv.y);
    p += .05 * (vec2(fbm(p * 4. + seed), fbm(p * 4. + seed + 9.)) - .5);
    // Le nuage est une grappe de bourgeons, plus hauts au centre, sur une base plate.
    // Corps du nuage : une ellipse large et basse, sur laquelle poussent les bourgeons.
    vec2 b0 = vec2(p.x / (vAspect * .86), (p.y - .1) / .42);
    float best = (1. - dot(b0, b0)) * .7;
    // Normales mêlées en douceur entre bourgeons voisins (pas de coutures de « ballons »).
    float w0 = exp(8. * best);
    vec3 nsum = normalize(vec3(b0.x * .5, b0.y, 1.)) * w0; float wsum = w0;
    for (int i = 0; i < 22; i++) {
      float fi = float(i);
      float hx = hash(vec2(seed, fi)), hy = hash(vec2(fi, seed + 3.)), hr = hash(vec2(seed + 7., fi + 1.));
      float cx = (hx * 2. - 1.) * vAspect * .8;
      float central = 1. - abs(cx) / max(.1, vAspect);
      float r = (.09 + .15 * hr) * (.55 + .75 * central);
      float cy = min(1. - r, .18 + .5 * central * hy);
      vec2 d = (p - vec2(cx, cy)) / (r * vec2(1.7, 1.));
      float k = 1. - dot(d, d);
      best = max(best, k);
      if (k > -.3) { float w = exp(8. * k); nsum += vec3(d, sqrt(max(0., k)) + .15) * w; wsum += w; }
    }
    vec3 n = normalize(nsum / wsum);
    // Bords déchiquetés et relief fin : deux octaves de bruit, la plus fine compte surtout de près.
    float wisp = .6 * fbm(p * 9. + seed) + .4 * fbm(p * 26. + seed * 1.7);
    float a = smoothstep(.0, .32, best + .45 * (wisp - .5)) * smoothstep(0., .08, p.y);
    n.xy += (vec2(fbm(p * 7. + seed), fbm(p * 7. + seed + 5.)) - .5) * 1.1;
    n = normalize(n);
    if (a * amount < .01) discard;
    // Normale du bourgeon dans le monde, puis éclairage du soleil et du ciel ; base grise.
    vec3 N = normalize(vSide * n.x + vec3(0., 1., 0.) * n.y + vFwd * n.z);
    float sun = max(0., dot(N, sunDir)) * smoothstep(-.05, .1, sunDir.y);
    float wrap = .5 + .5 * dot(N, sunDir);
    float shade = .78 + .5 * (fbm(p * 6. + seed * 2.) - .5) + .25 * (fbm(p * 18. + seed) - .5);
    // Base plate et grise (ombre propre du nuage), sommets blancs au soleil.
    // Dessous gris neutre (ombre propre, lumière diffuse du sol et du ciel), assombri par ciel chargé.
    float base = smoothstep(.02, .6, p.y);
    vec3 under = vec3(dot(ambient, vec3(.3, .4, .3))) * mix(vec3(1.), vec3(.95, 1., 1.08), .5);
    vec3 col = under * (.42 + .5 * base) * (1. - .45 * grey)
             + sunColor * (.62 * sun + .14 * wrap) * shade * base * base * (1. - .7 * grey);
    // Perspective aérienne : les nuages lointains se fondent dans le bleu pâle de l'horizon.
    float haze = 1. - exp(-vDist / (visibility * 1000.) * 1.2);
    col = mix(col, horizon, haze);
    gl_FragColor = vec4(col, a * amount * (1. - .5 * haze));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,_2=`
  varying vec3 vWorld;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }
`,M2=`
  uniform vec3 top, bottom, horizon;
  uniform float cover, time, visibility, texture_;
  varying vec3 vWorld;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  float h2(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.07 + 9.3; a *= .5; } return s; }
  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vWorld.xz / 2200. + vec2(time * .004, time * .0015);
    float f = fbm(p), g = fbm(p * 3.1 + 4.);
    // Rouleaux de stratocumulus : bandes allongées, plus ou moins marquées (texture_).
    float rolls = .5 + .5 * sin(vWorld.x / 900. + vWorld.z / 2600. + f * 5.);
    float dens = cover * 1.25 - .25 + (f - .5) * .9 + (rolls - .5) * .35 * texture_;
    float a = smoothstep(.0, .35, dens);
    if (a < .01) discard;
    // Dessous plus sombre là où la couche est épaisse, plus clair dans les amincissements.
    float thick = clamp(dens, 0., 1.);
    vec3 col = mix(top, bottom, thick * (.55 + .45 * g * texture_ + .45 * (1. - texture_)));
    float d = length(vWorld - cameraPosition);
    col = mix(col, horizon, 1. - exp(-d / (visibility * 1000.) * 1.6));
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function y2(){const n=new si(9e4,9e4,1,1).rotateX(Math.PI/2),t=new Ge({uniforms:{top:{value:new zt},bottom:{value:new zt},horizon:{value:new zt},cover:{value:0},time:{value:0},visibility:{value:30},texture_:{value:.5}},vertexShader:_2,fragmentShader:M2,transparent:!0,depthWrite:!1,side:Ne}),e=new Vt(n,t);e.name="stratus",e.frustumCulled=!1,e.renderOrder=-2,e.visible=!1;function i(s,o,r,a){const c=t.uniforms;if(c.cover.value=o.stratus||0,e.visible=c.cover.value>0,!e.visible)return;r&&e.position.set(r.position.x,o.stratusBase??900,r.position.z),c.time.value=a||0;const l=s.sunColor.r*.3+s.sunColor.g*.55+s.sunColor.b*.15,h=(o.stratusBright??1)*(.25+.2*l);c.top.value.setRGB(1,1,1.02).multiplyScalar(h*1.1),c.bottom.value.setRGB(.86,.87,.9).multiplyScalar(h*(1-.45*(o.stratusDark??.3))),c.horizon.value.copy(s.horizon),c.visibility.value=o.visibility,c.texture_.value=o.stratusTexture??.5}return{mesh:e,update:i}}function b2(){const t=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]],e=new Float32Array(2700),i=new Float32Array(2700),s=new Float32Array(2700),o=new Float32Array(900);let r=4242;const a=()=>(r=r*16807%2147483647)/2147483647,c=[];for(let u=0;u<150;u++){const v=a()*Math.PI*2,g=2500+Math.pow(a(),.7)*22e3,d=1300+Math.pow(a(),2.2)*6500,m=d*(.24+.16*a());c.push({c:[Math.cos(v)*g,1100+a()*400,Math.sin(v)*g],r:g,w:d,h:m,id:Math.floor(a()*997),rank:a()})}c.sort((u,v)=>v.r-u.r),c.forEach(({c:u,w:v,h:g,id:d,rank:m},M)=>{for(let x=0;x<6;x++){const _=(M*6+x)*3;e.set([t[x][0],t[x][1],0],_),i.set(u,_),s.set([v,g,d],_),o[M*6+x]=m}});const l=new Se;l.setAttribute("position",new Ve(e,3)),l.setAttribute("aCenter",new Ve(i,3)),l.setAttribute("aSize",new Ve(s,3)),l.setAttribute("aRank",new Ve(o,1)),l.boundingSphere=new ii(new G(0,1400,0),3e4);const h=new Ge({uniforms:{sunDir:{value:new G(0,1,0)},sunColor:{value:new zt},ambient:{value:new zt},horizon:{value:new zt},visibility:{value:30},amount:{value:0},coverage:{value:.5},sizeScale:{value:1},tallness:{value:1},grey:{value:0}},vertexShader:v2,fragmentShader:x2,transparent:!0,depthWrite:!1,side:Ne}),f=new Vt(l,h);f.name="cumulus",f.frustumCulled=!1,f.renderOrder=-1,f.visible=!1;function p(u,v){const g=h.uniforms;g.amount.value=v.cumulus||0,f.visible=g.amount.value>0,g.sunDir.value.copy(u.sunDir),g.sunColor.value.copy(u.sunColor),g.ambient.value.copy(u.skyLight).multiplyScalar(1.15),g.horizon.value.copy(u.horizon),g.visibility.value=v.visibility,g.coverage.value=v.cumCover??.5,g.sizeScale.value=v.cumSize??1,g.tallness.value=v.cumTall??1,g.grey.value=v.cumGrey??0}return{mesh:f,update:p}}me.fog_fragment=me.fog_fragment.replace("fogDensity * fogDensity * vFogDepth * vFogDepth","fogDensity * vFogDepth");const w2=[.2,.9,2.5,4.4,6.7,9.3,12.3],S2=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],oo={beau:{label:"Grand beau",storm:0,haze:.7,visibility:45,clouds:0},cumulus:{label:"Beau, cumulus",storm:.08,haze:.25,visibility:35,clouds:.4,cirrus:.1,puff:1,cover:-.13,gain:.78,cumulus:1,cumCover:.78,cumSize:1.2},bourgeonnant:{label:"Gros cumulus",storm:.2,haze:.6,visibility:30,clouds:.5,cirrus:.2,puff:1,cover:-.05,gain:.7,cumulus:1,cumCover:.85,cumSize:1.35,cumTall:1.5,cumGrey:.25,desat:.5},voile:{label:"Voilé",storm:.12,haze:1.3,visibility:22,clouds:.25,stratus:.9,stratusTexture:1,stratusBright:1.15,stratusDark:.35},couvert:{label:"Couvert",storm:.3,haze:1.2,visibility:12,clouds:.2,stratus:1,stratusTexture:.15,stratusBright:1.05,stratusDark:.15},nuageux:{label:"Nuageux",storm:.38,haze:1.1,visibility:18,clouds:.6,stratus:.75,stratusTexture:.8,stratusBright:.8,stratusDark:.8,cumulus:1,cumCover:1,cumSize:1.7,cumTall:.8,cumGrey:.6},brume:{label:"Brume",storm:.3,haze:2,visibility:7,clouds:.2,stratus:1,stratusTexture:.05,stratusBright:1,stratusDark:.1,stratusBase:300},orage:{label:"Orageux",storm:.85,haze:1.2,visibility:9,clouds:1}};function E2(n){const t=new G(0,1,0),e=g2(t,!1);e.name="ciel",n.add(e);const i=b2();n.add(i.mesh);const s=y2();n.add(s.mesh);const o=new Dp(16777215,3),r=new Cp(10467544,4868666,1);n.add(o,o.target,r),n.fog=new tl(12110040,0);const a={year:2026,month:5,day:20,hours:17,sky:"beau",solar:null},c={sunDir:new G(0,1,0),sunColor:new zt,skyLight:new zt,horizon:new zt},l=e.material.uniforms;function h(){const g=jh(a.year,a.month,a.day,a.hours);a.solar=g;const d=g.direction;t.set(d.x,Math.max(-.02,d.y),d.z).normalize();const m=oo[a.sky],M=g.elevation,x=1-Je.smoothstep(M,3,22);l.warm.value=x,l.storm.value=m.storm,l.haze.value=m.haze,l.gain.value=m.gain??.8,l.desat.value=m.desat??.35,l.cirrusAmount.value=m.cirrus??1,l.puff.value=m.puff??1,l.cover.value=m.cover??0,l.cloudScale.value=m.scale??1;const _=m.stratus||0,b=c.horizon.setRGB(.66,.79,.91).lerp(new zt(1,.62,.38),x*.8*(1-_)).lerp(new zt(.355,.435,.495),m.storm).lerp(new zt(.74,.76,.78),_*.85),w=Je.smoothstep(M,-3,6);b.multiplyScalar(.15+.85*w);const T=1-Je.smoothstep(M,-9,-2);a.night=T;const E=hx(a.year,a.month,a.day,a.hours);a.moon=E;const y=E.direction,S=Je.smoothstep(E.elevation,-1,3),A=new zt(1,.55,.26).lerp(new zt(.92,.94,1),Je.smoothstep(E.elevation,2,25)).multiplyScalar(E.phase*S);l.night.value=T,l.moonDir.value.set(y.x,y.y,y.z),l.moonColor.value.copy(A),b.lerp(new zt(.014,.011,.008),T),n.fog.color.copy(b).multiplyScalar(.95),n.fog.density=3.912/(m.visibility*1e3);const P=l.solar.value,z=(1-.8*m.storm)*(1-.88*_*_);c.sunColor.setRGB(P.x,P.y,P.z).multiplyScalar(3.2*z*Je.smoothstep(M,-1,4));const O=1-_*_*(1-.6*(m.stratusTexture??0));a.sunGlint=Math.pow(Math.max(0,O),1.5)*(1-.8*m.storm),o.color.copy(c.sunColor).multiplyScalar(1/3.2),o.intensity=3.2,c.sunDir.copy(t),T>0&&(c.sunColor.lerp(A.clone().multiplyScalar(.05),T),T>.5&&E.elevation>-1&&c.sunDir.set(y.x,Math.max(.02,y.y),y.z).normalize(),o.color.copy(c.sunColor).multiplyScalar(1/3.2)),o.position.copy(c.sunDir).multiplyScalar(1e3),c.skyLight.setRGB(.32,.42,.6).lerp(new zt(.42,.42,.44),m.storm).lerp(new zt(.52,.53,.55),_).multiplyScalar((.25+.75*w)*(1+.3*m.storm+.5*_)),c.skyLight.multiplyScalar(1-.97*T).add(new zt(.006,.0045,.003).multiplyScalar(T)),r.color.copy(c.skyLight).multiplyScalar(1.6),r.groundColor.setRGB(.25,.24,.17).multiplyScalar(.2+.8*w),r.intensity=1.25,i.update(c,m),s.update(c,m,f,p)}let f=null,p=0;function u(g){Object.assign(a,g),h()}function v(g,d,m){f=m||f,p=d,l.clock.value=d,h()}return h(),{sky:e,sun:o,hemi:r,env:c,state:a,set:u,update:v}}const $n=2*Math.PI;function sn(n,t,e,i=n.sampleRate,s=!1){const o=n.createBuffer(1,Math.round(i*t),i),r=o.getChannelData(0);e(r,i);let a=0,c=0;for(let h=0;h<r.length;h++)a+=r[h]*r[h],c=Math.max(c,Math.abs(r[h]));const l=s?1/Math.max(1e-4,c):Math.sqrt(r.length/Math.max(a,1e-6));for(let h=0;h<r.length;h++)r[h]*=l;return o}function ni(n,t,e,i,s,o,r=!1){const a=$n*i/t,c=Math.exp(-1/(s*t)),l=2*Math.cos(a);let h=-Math.sin(a),f=0;const p=Math.min(Math.ceil(5*s*t),r?n.length:n.length-e);for(let u=0;u<p;u++){const v=e+u;n[v>=n.length?v-n.length:v]+=o*f;const g=l*f-h;h=f,f=g,o*=c}}function T2(n,t,e){const i=e==="drops",s=e==="lap",o=i?.41:s?.79:.48;return sn(n,o,(r,a)=>{if(!i){let l=0,h=0;const f=s?.081:.008;for(let p=0;p<r.length;p++){const u=p/a,v=Math.min(1,u/f)*(1-u/o)**4;l+=(t()*2-1-l)*(s?.29:.48),h+=(l-h)*.04,r[p]=v*(.88*l+2.7*h)}ni(r,a,Math.floor(a*f),132+101*t(),.018,.27)}const c=i?11:s?74:52;for(let l=0;l<c;l++){const h=t()**2,f=Math.floor(h*a*o*.76),p=(i?970:370)*4.7**t(),u=(.16+.62*t())*(1-.67*h);ni(r,a,f,p,.0012+t()*.0034,u*(i?.88:.6))}for(let l=0;l<.003*a;l++)r[l]*=l/(.003*a),r[r.length-1-l]*=l/(.003*a)},Math.min(n.sampleRate,24e3),!0)}function A2(n,t){return sn(n,5.71,(e,i)=>{for(let s=0;s<4180;s++){const o=Math.floor(t()*e.length),r=850+3900*t(),a=.12+t()**4,c=Math.ceil(i*(.0013+t()*.007));let l=0;for(let h=0;h<c;h++)l+=(t()*2-1-l)*.62,e[(o+h)%e.length]+=a*l*(1-h/c)**2;s%3===0&&ni(e,i,o,r,.0024,a*.29,!0)}},Math.min(n.sampleRate,24e3))}function yo(n,t,e,i,s=0){return sn(n,4.15,(o,r)=>{const a=1-Math.exp(-$n*e/r),c=1-Math.exp(-$n*i/r);let l=0,h=0;for(let f=0;f<o.length;f++)o[f]=t()*2-1;for(let f=-Math.floor(r*.07);f<o.length;f++){const p=o[f<0?f+o.length:f]+s*(h-l);l+=(p-l)*a,h+=(p-h)*c,f>=0&&(o[f]=h-l)}},Math.min(n.sampleRate,24e3))}function R2(n,t){return sn(n,5.21,(e,i)=>{const s=new Float32Array(Math.ceil(e.length/8));for(let g=0;g<820;g++){const d=Math.floor(t()*e.length),m=.65*Math.pow(15,t()),M=(65e-5+84e-5*t())*Math.sqrt(m),x=t()**2.5;ni(e,i,d,3260/m,M,.36*x,!0),s[d>>3]+=x*m}const o=Math.round(i*.21),r=Math.exp(-1/(i*.021)),a=1-Math.exp(-$n*65/i),c=1-Math.exp(-$n*300/i);let l=so(81933),h=0,f=0,p=0,u=0,v=0;for(let g=-o;g<e.length;g++){g===e.length-o&&(l=so(81933));const d=g<0?g+e.length:g;h*=r,d&7||(h+=s[d>>3]),f+=(h-f)*.019,p+=(l()*2-1-p)*c,u+=(p-u)*a,v+=(p-u-v)*.092,g>=0&&(e[g]+=v*f)}},Math.min(n.sampleRate,22050))}const Kr=2*Math.PI;function C2(n,t,e,i,s,o){const r=Math.floor(e*t),a=Math.min(t*.35,3260/i),c=Math.min(3.25/a,(65e-5+48e-5*o())*Math.sqrt(i)),l=Math.min(n.length,r+Math.ceil(c*5*t)),h=Math.exp(-1/(c*t)),f=.031+.084*o(),p=Kr*a/t;let u=1,v=0,g=0;const d=1-Math.exp(-1/(t*23e-5));for(let m=r;m<l;m++)v+=p*(1+f*(1-u)),n[m]+=s*Math.sin(v)*u*g,g+=(1-g)*d,u*=h}function P2(n,t,e,i,s,o,r,a){for(let c=0;c<a;c++){const l=e()**1.36,h=o*(.81-.28*l)*Math.exp(2.42*e()),f=r*(1-.6*l)*(.24+.76*e()**2);C2(n,t,i+l*s,h,f,e)}}function L2(n,t,e,i,s,o,r,a){const c=Math.round(e*t),l=c+Math.round(i*t),h=l+Math.round(s*t),f=Math.min(h,n[0].length);for(let p=c;p<f;p++){const u=p<l?(p-c)/(l-c):(h-p)/(h-l),v=u*u*(3-2*u);n[0][p]+=o*v,n[1][p]+=r*v,n[2][p]+=a*v}}function D2(n,t,e,i){const s=M=>1-Math.exp(-Kr*M/e),o=s(51),r=s(330),a=s(1290),c=s(6100),l=s(27);let h=0,f=0,p=0,u=0,v=0,g=0,d=0,m=0;for(let M=0;M<n.length;M++){const x=i()*2-1;u+=(x-u)*o,v+=(x-v)*r,g+=(x-g)*a,d+=(x-d)*c,m+=(i()*2-1-m)*l;const _=1+Math.min(.77,Math.max(-.72,8*m));h+=(v-u-h)*r,f+=(g-v-f)*a,p+=(d-g-p)*c,n[M]+=_*(.49*h*t[0][M]+.38*f*t[1][M]+.44*p*t[2][M])}}function I2(n,t,e){const i=Math.min(n.sampleRate,32e3),s=e==="catch"?.255+.071*t():e==="pull"?.324+.062*t():.452+.108*t(),o=n.createBuffer(1,Math.ceil(i*s),i),r=o.getChannelData(0),a=Array.from({length:3},()=>new Float32Array(r.length)),c=(...M)=>L2(a,i,...M),l=(...M)=>P2(r,i,t,...M),h=.81+.42*t();if(e==="catch"){const M=.012+.019*t(),x=.74+.43*t();c(0,M,.099,.52,.48,.151),c(M,.035*x,.169,.72*h,.44*x,.095),c(.041,.073*x,.13,.34,.285,.056),l(.008,.114*h,.82,.192,71),l(M+.028*x,.141,1.27*h,.217,103),l(.109+t()*.043,.131,1.18*h,.154,68)}else if(e==="pull"){c(0,.115,s-.115,1.22,.47,.061);for(let M=0;M<5;M++){const x=.007+(.64*M+t()*.43)*s/4;c(x,.016+t()*.025,.082,.36+t()*.38,.194,.016),l(x+.006,.077,1.32*h,.102+t()*.072,26)}}else{c(0,.045,.214,.44,.54,.146),l(.013,.142,.83,.219,97);const M=.033+.07*t();c(M,.041,.151,.32,.23,.097),l(M,.165,1.28,.195,53);for(let x=0;x<12;x++){const _=(x+t())/12,b=.104+(s-.139)*_,w=(.38+.62*t())*(1-.61*_);c(b,.002,.014+.018*t(),.257*w,.192*w,.103*w),l(b,.028,.82+.54*t(),.149*w,10)}}D2(r,a,i,t);const f=1-Math.exp(-Kr*(e==="pull"?83:125)/i);let p=0,u=1e-8,v=0,g=0;const d=1-Math.exp(-Kr*(e==="pull"?2150:6350)/i);for(let M=0;M<r.length;M++){v+=(r[M]-v)*d,g+=(v-g)*d,p+=(g-p)*f;const x=Math.min(1,M/(.0016*i),(r.length-1-M)/(.016*i));r[M]=(g-p)*x*x*(3-2*x),u=Math.max(u,Math.abs(r[M]))}const m=.75/u;for(let M=0;M<r.length;M++)r[M]*=m;return o}function U2(n,t=Math.random){const e=i=>Array.from({length:6},()=>I2(n,t,i));return{catch:e("catch"),pull:e("pull"),release:e("release")}}const Nn=n=>Math.min(n.sampleRate,32e3),Xi=n=>Math.sin(Math.PI*n)**2;function tn(n,t,e,i,s,o,r=[1],a=null){const c=Math.floor(e*t),l=Math.floor(i*t);let h=0;for(let f=0;f<l&&c+f<n.length;f++){const p=f/l,u=s(p);h+=$n*u/t;let v=0;for(let g=0;g<r.length&&!((g+1)*u>t*.45);g++)v+=r[g]*Math.sin((g+1)*h);n[c+f]+=o(p)*v*(a?a(f/t):1)}}const qn=(n,t)=>e=>n*Math.pow(t/n,e),Ys=(n,t=1.5)=>e=>Math.min(1,e/n)*(1-e)**t;function F2(n,t){const e=t()<.3;return sn(n,e?.3:.42,(i,s)=>{if(e){for(const a of[0,.13])tn(i,s,.01+a,.05,qn(1550,1250),Ys(.08,1.2),[1,.5,.25]);return}const o=880+180*t(),r=45+20*t();tn(i,s,.01,.2,a=>o*(1+.12*Math.sin(Math.PI*a)-.05*a),Ys(.05,.6),[1,.8,.6,.45,.3,.2],a=>.3+.7*Math.abs(Math.sin(Math.PI*r*a))**3),tn(i,s,.25,.1,qn(o*1.05,o*.85),Ys(.1,1.5),[1,.6,.3])},Nn(n),!0)}function N2(n,t){const e=3+Math.floor(t()*4),i=.26+.06*t(),s=230+40*t(),o=a=>Math.exp(-(((a-1100)/380)**2))+.6*Math.exp(-(((a-2400)/520)**2))+.08,r=Array.from({length:18},(a,c)=>o((c+1)*s)/Math.sqrt(c+1));return sn(n,e*i+.25,(a,c)=>{for(let l=0;l<e;l++){const h=1-.55*l/e,f=.16+.05*t()-.015*l;tn(a,c,.01+l*i,f,p=>s*(1+.08*Math.min(1,p/.2)-.14*Math.max(0,p-.2))*(1-.03*l),p=>h*Math.min(1,p/.06)*(1-p)**.8,r,p=>1+.25*Math.sin($n*31*p))}},Nn(n),!0)}function z2(n,t){if(t()<.3){const s=12+Math.floor(t()*9),o=11+3*t();return sn(n,s/o+.1,(r,a)=>{for(let c=0;c<s;c++){const l=Math.floor((c/o+.004*t())*a),h=Math.sin(Math.PI*(c+.5)/s)**.7;ni(r,a,l,1700+500*t(),.006,h),ni(r,a,l,620+80*t(),.011,.6*h)}},Nn(n),!0)}const e=.42+.2*t(),i=280+60*t();return sn(n,e+.05,(s,o)=>{const r=Math.floor(e*o);let a=0,c=0,l=0;for(let h=0;h<r;h++){const f=h/r;c+=(t()*2-1-c)*.002;const p=i*(1+.1*Math.sin(Math.PI*f)-.12*f)*(1+1.6*c);a+=$n*p/o;let u=0;for(let g=1;g<=14&&g*p<o*.45;g++){const d=g*p;u+=Math.sin(g*a)*(Math.exp(-(((d-900)/420)**2))+.7*Math.exp(-(((d-2e3)/600)**2))+.1)/Math.sqrt(g)}l+=(t()*2-1-l)*.5;const v=Math.min(1,f/.07)*(1-f)**.7;s[h]=v*(u*(.65+.35*Math.sin(a/2))+.5*l*(.5+.5*Math.sin(a)))}},Nn(n),!0)}function O2(n,t){return sn(n,2.4,(e,i)=>{let s=.02;const o=4+Math.floor(t()*3),r=3+Math.floor(t()*3);for(let a=0;a<o;a++,s+=.115){const c=6e3-1100*a/o;tn(e,i,s,.06,qn(c,c*.78),Xi,[1,.12])}for(let a=0;a<r;a++,s+=.075){const c=4300-500*a/r;tn(e,i,s,.05,qn(c,c*.85),Xi,[1,.1])}tn(e,i,s+.02,.2,qn(5600,2500),a=>Math.min(1,a/.1)*(1-a)**.5,[1,.15]),tn(e,i,s+.24,.09,a=>2800+800*Math.sin(Math.PI*a),Xi,[1,.1])},Nn(n),!0)}function B2(n,t){return sn(n,2.6,(e,i)=>{let s=.02;const o=14+Math.floor(t()*7);for(let c=0;c<o;c++){const l=.03+.04*t(),h=2500+3500*t();tn(e,i,s,l,qn(h,h*(.7+.7*t())),f=>.35*Xi(f),[1,.1]),s+=l+.01+.02*t()}const r=[2400,3e3,2700,3400,2900,3200],a=4+Math.floor(t()*3);for(let c=0;c<a;c++,s+=.16){const l=r[(c+Math.floor(t()*3))%r.length];tn(e,i,s,.12,h=>l*(1+.06*h)*(1+.03*Math.sin($n*3*h)),Xi,[1,.08])}},Nn(n),!0)}function k2(n,t){return sn(n,2.4,(e,i)=>{let s=.02;const o=3+Math.floor(t()*3);for(let a=0;a<o;a++){const c=.2+.15*t(),l=1700+1e3*t(),h=1700+1e3*t();tn(e,i,s,c,f=>(l+(h-l)*f)*(1+.1*Math.sin(Math.PI*f))*(1+.015*Math.sin($n*6*f)),f=>Math.min(1,f/.15)*(1-f)**.6,[1,.15,.05]),s+=c+.04+.05*t()}const r=4+Math.floor(t()*5);for(let a=0;a<r;a++,s+=.045){const c=5e3+2500*t();tn(e,i,s,.03,qn(c,c*.8),l=>.3*Xi(l),[1])}},Nn(n),!0)}function H2(n,t){return sn(n,2.6,(e,i)=>{let s=.02;const o=[0,1,2].sort(()=>t()-.5).slice(0,2);for(const r of o){if(r===0)for(let a=0;a<4+Math.floor(t()*3);a++,s+=.11)ni(e,i,Math.floor(s*i),2200+200*t(),.004,.7),tn(e,i,s+.004,.03,qn(1500,1200),Ys(.1,2),[1,.3]);else if(r===1){const a=5+Math.floor(t()*4),c=1400+300*t();for(let l=0;l<a;l++,s+=.19)tn(e,i,s,.12,qn(c,c*.93),h=>(.2+.8*l/a)*Xi(h),[1,.05])}else{const a=3300+500*t(),c=a*.8;for(let l=0;l<10;l++,s+=.04)tn(e,i,s,.03,l%2?qn(c,c*.9):qn(a,a*.9),Xi,[1,.1])}s+=.12}},Nn(n),!0)}function V2(n,t){const e=.5+.4*t(),i=2100+500*t(),s=45+20*t();return sn(n,e+.03,(o,r)=>{tn(o,r,.01,e,a=>i*(1-.1*a),a=>Math.min(1,a/.08)*(1-a)**.6,[.3,1,.8,.45],a=>.35+.65*(Math.sin($n*s*a)>0?1:.2))},Nn(n),!0)}function G2(n,t){if(t()<.35){const o=3+Math.floor(t()*2),r=600+120*t();return sn(n,o*.5,(a,c)=>{for(let l=0;l<o;l++)tn(a,c,.01+l*.5,.11,qn(r,r*.92),Ys(.15,1),[1,.35,.1],h=>.6+.4*Math.sin($n*38*h))},Nn(n),!0)}const e=.7+.7*t(),i=20+15*t(),s=1100+500*t();return sn(n,e+.05,(o,r)=>{let a=.01;for(;a<e;){const c=a/e,l=Math.sin(Math.PI*c)**.7;tn(o,r,a,.01,()=>s,Ys(.2,2),[1,.6,.4].map(h=>h*l)),ni(o,r,Math.floor(a*r),420,.004,.5*l),a+=1/(i*(1+.3*c))}},Nn(n),!0)}function W2(n,t){const e=4400+400*t(),i=.3+.15*t();return sn(n,4.3,(s,o)=>{for(let r=.05;r<4.2;r+=i*(.92+.16*t())){const a=3+(t()<.5?1:0);for(let c=0;c<a;c++)tn(s,o,r+c*.033,.018,()=>e,l=>Math.sin(Math.PI*l)**.5,[1,.05])}},Nn(n))}function X2(n,t){const e=900+500*t();return sn(n,.9,(i,s)=>{const o=[1,2.756,5.404,8.933],r=[1,.6,.35,.2],a=[.32,.17,.085,.045];for(let l=0;l<4;l++)e*o[l]<s*.45&&ni(i,s,0,e*o[l],a[l]*(.8+.4*t()),r[l]);ni(i,s,0,3800+800*t(),9e-4,.5);let c=0;for(let l=0;l<.012*s;l++)c+=(t()*2-1-c)*.2,i[l]+=.6*c*(1-l/(.012*s))},Nn(n),!0)}function q2(n,t){return sn(n,3.3,(e,i)=>{for(let s=.01;s<3.2;s+=.07+.14*t()){const o=Math.floor(s*i),r=Math.floor((.025+.045*t())*i),a=.4+.6*t();let c=0;for(let l=0;l<r&&o+l<e.length;l++)c+=(t()*2-1-c)*.28,e[o+l]+=a*c*(1-l/r)**2;ni(e,i,o,140+80*t(),.02,.5*a)}},Math.min(n.sampleRate,24e3))}function Y2(n,t){return sn(n,4.2,(e,i)=>{for(let s=0;s<7e3;s++){const o=Math.floor(t()*e.length),r=Math.ceil(i*(.002+.006*t())),a=.1+t()**3;let c=0,l=0;for(let h=0;h<r;h++)c+=(t()*2-1-c)*.9,l+=(c-l)*.25,e[(o+h)%e.length]+=a*(c-l)*(1-h/r)**2}},Math.min(n.sampleRate,24e3))}const j2=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],as={x:-662,z:-322,r:13},Vn=(n,t,e)=>Ke(t-.4,t+.4,n)*(1-Ke(e-.4,e+.4,n)),Do=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),$2=[{id:"gallinule",make:F2,habitat:"reeds",every:16,level:.07,act:n=>(.7+.3*Vn(n.m,2.5,7))*(.8-.2*n.night)},{id:"colvert",make:N2,habitat:"water",every:22,level:.06,act:n=>1-.6*n.night},{id:"heron",make:z2,habitat:"island",every:26,level:.06,ref:20,act:n=>(.45+.55*Vn(n.m,1.5,6))*(.3+.6*(n.dawn+n.dusk)+.3*n.night)},{id:"pinson",make:O2,habitat:"trees",every:9,level:.055,perch:!0,act:n=>Vn(n.m,1.6,6.5)*n.day*(.6+.6*n.dawn)},{id:"fauvette",make:B2,habitat:"trees",every:11,level:.055,perch:!0,act:n=>Vn(n.m,3.2,7)*n.day*(.6+.6*n.dawn)},{id:"merle",make:k2,habitat:"trees",every:13,level:.055,perch:!0,act:n=>Vn(n.m,2,6.8)*(.25*n.day+.9*(n.dawn+n.dusk))},{id:"rossignol",make:H2,habitat:"shrubs",every:6,level:.05,perch:!0,act:n=>Vn(n.m,3.5,5.8)*(.25*n.day+n.night)},{id:"martinet",make:V2,habitat:"sky",every:7,level:.03,group:[3,6],act:n=>Vn(n.m,4,7.2)*(Do(n.h,20.3,1.5)+.35*Do(n.h,8,1.5))*(1-n.night)},{id:"grenouille",make:G2,habitat:"reeds",every:4,level:.03,act:n=>Vn(n.m,2.2,7)*(n.night+.5*n.dusk+.15*n.day*Vn(n.m,4.5,7))}];function K2(n){const t=n.meta.lake,e=t.islands||[],i=[t.outline,...e],s=[];for(const u of i)for(let v=0;v<u.length;v++){const[g,d]=u[v],[m,M]=u[(v+1)%u.length],x=Math.max(1,Math.round(Math.hypot(m-g,M-d)/4));for(let _=0;_<x;_++)s.push(g+(m-g)*_/x,d+(M-d)*_/x)}const o=(u,v,g)=>{let d=!1;for(let m=0,M=g.length-1;m<g.length;M=m++){const[x,_]=g[m],[b,w]=g[M];_>v!=w>v&&u<(b-x)*(v-_)/(w-_)+x&&(d=!d)}return d},r=e[0]?e[0].reduce((u,[v,g])=>[u[0]+v/e[0].length,u[1]+g/e[0].length],[0,0]):null,a=(u,v)=>{let g=0;for(const d of j2)g+=d.w*Math.exp(-((u-d.x)**2+(v-d.z)**2)/(2*d.r*d.r));return g},c=25,l=new Map;let h=!1;function f(u){for(const[v,g,d,,m]of u){const M=Math.floor(v/c)+","+Math.floor(g/c);l.has(M)||l.set(M,[]),l.get(M).push([v,g,d,m===1])}h=!0}function p(u,v,g,d){const m=Math.floor((u-g)/c),M=Math.floor((u+g)/c),x=Math.floor((v-g)/c),_=Math.floor((v+g)/c);for(let b=m;b<=M;b++)for(let w=x;w<=_;w++){const T=l.get(b+","+w);if(T)for(const E of T){const y=Math.hypot(E[0]-u,E[1]-v);y<g&&d(E,y)}}}return{island:r,addTrees:f,get treesReady(){return h},onWater:(u,v)=>o(u,v,t.outline)&&!e.some(g=>o(u,v,g)),reeds:a,shore(u,v){let g=1/0,d=0,m=0;for(let M=0;M<s.length;M+=2){const x=(s[M]-u)**2+(s[M+1]-v)**2;x<g&&(g=x,d=s[M],m=s[M+1])}return{d:Math.sqrt(g),x:d,z:m}},pickShore(u,v,g,d,m=()=>1){let M=0,x=null,_=null;for(let b=0;b<s.length;b+=2){const w=Math.hypot(s[b]-u,s[b+1]-v);if(w>g)continue;const T=m(s[b],s[b+1])/(1+w/40);T<=0||(M+=T,d()*M<T&&(x=s[b],_=s[b+1]))}return x===null?null:[x,_]},canopy(u,v){let g=0,d=0;return p(u,v,60,(m,M)=>{const x=Math.min(1,m[2]/15)/(1+(M/14)**2);g+=x,m[3]&&(d+=x)}),{all:Math.min(1.5,g/3),poplar:Math.min(1.5,d/2)}},pickTree(u,v,g,d){let m=0,M=null;return p(u,v,g,(x,_)=>{const b=1/(1+_/30);m+=b,d()*m<b&&(M=x)}),M}}}function Z2(n,t={}){const e=t.solo?new Set(t.solo):null,i=so(496239),s=K2(n);let o,r,a,c=!1,l=!0,h=-1,f,p=0,u=0,v=0,g=0,d=0,m=-1;const M={},x={},_=$2.map(tt=>({...tt,next:0,pos:null,until:0})),b={shore:{d:1e3,x:0,z:0},onWater:!1,reeds:0,canopy:{all:0,poplar:0}},w={};t.trees?s.addTrees(t.trees):n.url&&fetch(n.url("trees.json")).then(tt=>tt.json()).then(s.addTrees).catch(()=>{});function T(tt,k,q=.13){tt.setTargetAtTime(k,o.currentTime,q)}function E(){r=o.createGain(),a=o.createGain(),a.gain.value=0;const tt=o.createWaveShaper(),k=new Float32Array(4097);for(let $=0;$<k.length;$++){const Q=($-2048)/2048,J=Math.abs(Q)-.26;k[$]=J<=0?Q:Math.sign(Q)*(.26+.147*Math.tanh(J/.147))}tt.curve=k;const q=o.createGain();q.gain.value=2.2,r.connect(a),a.connect(q).connect(tt).connect(o.destination);for(const $ of[-1,1]){const Q=o.createDelay(.5),J=o.createBiquadFilter(),at=o.createGain(),_t=o.createStereoPanner();Q.delayTime.value=$<0?.19:.31,J.type="lowpass",J.frequency.value=$<0?2050:1510,J.Q.value=-3,at.gain.value=$<0?.05:.035,_t.pan.value=.66*$,r.connect(Q).connect(J).connect(at).connect(_t).connect(a)}}function y(tt,k,q){return{group:tt,buffer:k,cutoff:q,rate:.88+.22*i(),startOffset:i()*k.duration,phase:i()*6.283,silent:!0}}function S(tt){const k=o.createBufferSource(),q=o.createGain(),$=o.createStereoPanner(),Q=o.createBiquadFilter();Q.type="lowpass",Q.Q.value=-2.8,Q.frequency.value=tt.cutoff,k.buffer=tt.buffer,k.loop=!0,k.playbackRate.value=tt.rate,q.gain.value=0,k.connect(Q).connect(q).connect($).connect(r),k.onended=()=>{k.disconnect(),Q.disconnect(),q.disconnect(),$.disconnect()},k.start(0,tt.startOffset),Object.assign(tt,{source:k,gain:q,filter:Q,pan:$})}function A(tt,k,q,$=tt.cutoff,Q=tt.rate,J=.11){e&&!e.has(tt.group)&&(k=0),Number.isFinite(k)||(k=0),w[tt.group]=Math.max(w[tt.group]||0,k);const at=k<1e-5;if(at&&tt.silent){tt.source&&o.currentTime>tt.rest&&(tt.source.stop(),tt.source=tt.gain=tt.pan=tt.filter=null);return}if(tt.source||S(tt),T(tt.gain.gain,at?0:k,J),at)tt.rest=o.currentTime+Math.max(1.5,9*J);else{T(tt.pan.pan,Dn(q,-.96,.96),Math.min(.075,J)),T(tt.filter.frequency,Dn($,120,o.sampleRate*.48),J);const _t=o.currentTime;Q*=1+.027*yi(.67*_t,31*tt.phase)+.014*yi(1.79*_t,91*tt.phase),T(tt.source.playbackRate,Q,tt.silent?.009:J)}tt.silent=at}let P=null;function z(tt,k,q){const $=P.position,Q=P.matrixWorld.elements,J=tt-$.x,at=k-$.y,_t=q-$.z,R=Math.hypot(J,at,_t),V=(J*Q[0]+at*Q[1]+_t*Q[2])/(R+.35),X=Math.max(0,(J*Q[8]+at*Q[9]+_t*Q[10])/(R+1));return{distance:R,pan:V,rear:X}}function O(tt,k,q,$,Q,J,at={}){if(e&&!e.has(tt))return;const{distance:_t,pan:R,rear:V}=z(q,$,Q),X=J/Math.hypot(1,_t/(at.ref??12));if(!(X>3e-4))return;const W=o.createBufferSource(),et=o.createGain(),ft=o.createStereoPanner(),ct=o.createBiquadFilter();W.buffer=k,W.playbackRate.value=(at.rate??1)*(at.exact?1:.94+.12*i()),ct.type="lowpass",ct.frequency.value=Dn(2e4*(1-.35*V)/(1+_t/120),900,o.sampleRate*.48),et.gain.value=X;const dt=o.currentTime+Math.min(.6,_t/343)+(at.delay||0);ft.pan.value=Dn(R*.9,-.96,.96),at.panTo!==void 0&&ft.pan.linearRampToValueAtTime(Dn(at.panTo,-.96,.96),dt+k.duration),W.connect(ct).connect(et).connect(ft).connect(r),W.onended=()=>{W.disconnect(),ct.disconnect(),et.disconnect(),ft.disconnect()},W.start(dt),w[tt]=Math.max(w[tt]||0,X)}const I=tt=>tt[Math.floor(i()*tt.length)];function U(){const tt=window.AudioContext||window.webkitAudioContext;if(!t.context&&!tt)return!1;o=t.context||new tt,E();const k=yo(o,i,108,1140),q=yo(o,i,900,3300,.75),$=R2(o,i),Q=yo(o,i,270,750),J=yo(o,i,900,3800),at=yo(o,i,30,260),_t=A2(o,i),R=Y2(o,i);for(const W of["drops","lap","splash"])M[W]=Array.from({length:4},()=>T2(o,i,W));const V=U2(o,i);M.slap=[...V.catch,...V.pull],M.halyard=Array.from({length:5},()=>X2(o,i));for(const W of[-1,1])x["rive"+W]=y("rive",k,1400),x["feuilles"+W]=y("feuilles",Q,2e3),x["peupliers"+W]=y("peupliers",J,4200),x["roseaux"+W]=y("roseaux",R,6500),x["pluie"+W]=y("pluie",_t,8800),x["etrave"+W]=y("etrave",q,4e3),x["grillons"+W]=y("grillons",W2(o,i),9e3);x.vent=y("vent",at,700),x.bulles=y("bulles",$,4100),x.voile=y("voile",q2(o,i),2600);const X=o.currentTime;for(const W of _)W.next=X+1+6*i();return!0}function L(tt){M[tt.id]||(M[tt.id]=[]);const k=M[tt.id];return k.length<(t.low?2:4)&&k.push(tt.make(o,i)),I(k)}function F(tt,k){if(tt.habitat==="island"&&s.island&&i()<.75)return[s.island[0]+(i()-.5)*30,6+8*i(),s.island[1]+(i()-.5)*30];if(tt.habitat==="reeds"||tt.habitat==="island"){const J=s.pickShore(k.x,k.z,260,i,(at,_t)=>.05+s.reeds(at,_t));return J&&[J[0]+(i()-.5)*6,.5,J[1]+(i()-.5)*6]}if(tt.habitat==="water"){const J=s.pickShore(k.x,k.z,260,i);return J&&[J[0]+(i()-.5)*14,.2,J[1]+(i()-.5)*14]}if(tt.habitat==="trees"){const J=s.pickTree(k.x,k.z,140,i);return J&&[J[0],J[2]*(.6+.3*i()),J[1]]}if(tt.habitat==="shrubs"){const J=s.pickShore(k.x,k.z,200,i,(at,_t)=>.3+s.reeds(at,_t));return J&&[J[0]+(i()-.5)*20,1.5,J[1]+(i()-.5)*20]}const $=i()*6.283,Q=20+60*i();return[k.x+Math.cos($)*Q,k.y+15+30*i(),k.z+Math.sin($)*Q]}function H(tt,k,q){for(const $ of _){if(tt<$.next)continue;const Q=Dn($.act(k),0,1.5)*k.quiet;if(Q<.03){$.next=tt+4+4*i();continue}$.next=tt+$.every*(.35+1.3*i())/Math.max(.25,Q),(!$.perch||!$.pos||tt>$.until)&&($.pos=F($,q),$.until=tt+30+60*i());const J=$.pos;if(J)if($.group){const at=$.group[0]+Math.floor(i()*($.group[1]-$.group[0]+1)),_t=i()<.5?-1:1;for(let R=0;R<at;R++)O($.id,L($),J[0]+(i()-.5)*20,J[1],J[2]+(i()-.5)*20,$.level*(.5+.5*i()),{delay:R*(.12+.25*i()),panTo:_t*(.4+.5*i())})}else O($.id,L($),J[0],J[1],J[2],$.level*(.6+.4*i()),{ref:$.ref}),($.id==="colvert"||$.id==="gallinule"||$.id==="grenouille")&&i()<.35&&O($.id,L($),J[0]+15*(i()-.5),J[1],J[2]+15*(i()-.5),$.level*.5,{delay:.4+i()})}}function Y(tt,k,q,$,Q,J){const at=Math.abs(k.u||0),_t=(k.heading||0)*Math.PI/180,R=Math.sin(_t),V=-Math.cos(_t),X=z(k.x+R*2.2,(k.y||0)+.2,k.z+V*2.2),W=Ke(.2,3.2,at),et=k.heel||0;for(const Rt of[-1,1]){const Dt=1+.6*Rt*Math.sign(et)*Ke(.05,.35,Math.abs(et));A(x["etrave"+Rt],.024*W*(.7+4*$)*Dt,X.pan+.45*Rt,1200+1100*at,.85+.08*at)}A(x.bulles,.012*Ke(.3,2.5,at),X.pan*.5,3e3+600*at);const ft=Dn(k.luff||0,0,1),ct=k.aws??q,dt=z(k.x,(k.y||0)+3,k.z);if(A(x.voile,.03*ft*Ke(1,6,ct)*J,dt.pan,1400+260*ct,.8+.06*ct,.06),tt>=d&&$>.01){const Rt=i()<.5?-1:1,Dt=k.x-R*(.5-i())*3+V*Rt*.9,N=k.z-V*(.5-i())*3-R*Rt*.9;O("clapot",I(M.slap),Dt,k.y||0,N,(.04+.12*i())*Ke(.01,.15,$)*(.6+.4*W),{ref:3,rate:.8+.3*i()}),d=tt+Q*(.4+.9*i())/(1+.4*at)}}function K(tt,k,q,$,Q,J){if(!c||!k)return;P=k;const at=o.currentTime;if(at-h<.027)return;h=at;const _t=k.position,R=Q?.U??3,V=Q?.sea?.Hs??.05,X=Q?.sea?.Tp??1.2,W=Q?.gustiness??.6,et=oo[$?.sky]||{},ft=Dn(et.storm??0,0,1),ct=Ke(.6,.85,ft);at-m>.25&&(m=at,b.shore=s.shore(_t.x,_t.z),b.onWater=s.onWater(_t.x,_t.z),b.reeds=Math.min(1.2,s.reeds(_t.x,_t.z)+.15*Ke(30,5,b.shore.d)*s.reeds(b.shore.x,b.shore.z)),b.canopy=s.canopy(_t.x,_t.z));const dt=($?.month??5)+(($?.day??15)-1)/31,Rt=$?.hours??12,Dt=Dn($?.night??0,0,1),N={m:dt,h:Rt,night:Dt,day:1-Dt,dawn:Do(Rt,6,1.6)*(1-.5*Dt),dusk:Do(Rt,20.5,1.4),quiet:(1-.85*ct)*(1-.6*Ke(8,14,R))},C=Math.max(.3,1+W*(.45*yi(at*.23,7.1)+.25*yi(at*.71,13.3)));if(at>=p){p=at+.064;const Z=Vn(dt,3.2,10.6),st=Vn(dt,9.3,11),mt=Math.max(0,_t.y),pt=Dn(.25+9*V,.25,2),Wt=z(b.shore.x,0,b.shore.z),Ct=b.onWater?Math.max(b.shore.d,2):b.shore.d,jt=1/Math.hypot(1,Ct/9)/Math.hypot(1,mt/6);for(const vt of[-1,1]){const Bt=.93+.17*yi(at*.61,vt*19)+.075*yi(at*2.23,vt*55);A(x["rive"+vt],.016*pt*jt*Bt,Wt.pan*.7+.3*vt,(700+700*pt)*(1-.4*Wt.rear),.9)}const Kt=(b.onWater?1:.55)*(1+mt/30);A(x.vent,.012*Ke(1.5,12,R)**1.3*C*Kt,.3*yi(at*.1,3),300+40*R,1);for(const vt of[-1,1]){const Bt=(.74+.32*Math.sin(at*.42+vt)+.16*Math.sin(at*1.25+vt*3))*(1+ft*1.68),ie=(.12+.88*Ke(.5,9,R))*C;A(x["feuilles"+vt],.02*b.canopy.all*(.15+.85*Z)*(1-.4*st)*ie*Bt,.7*vt,2e3+1400*st,1,.155);const Qt=.65+.35*yi(at*7.3,vt*41);A(x["peupliers"+vt],.014*b.canopy.poplar*Z*Ke(.3,4,R)*C*Qt,.8*vt,4200,1,.05);const kt=.7+.3*yi(at*4.1,vt*23);A(x["roseaux"+vt],.016*b.reeds*(.08+.92*Ke(.5,9,R))*C*kt,.75*vt,5200+1500*(1-Z),1,.07);const ae=Vn(dt,4.5,8.5)*(.25*(1-Dt)+.9*Math.max(Dt,Do(Rt,21.5,1.5)))*(1-ct)*(1-.7*Ke(6,12,R));A(x["grillons"+vt],.004*ae*(b.onWater?Ke(80,10,b.shore.d):1),.8*vt,9e3,1,.4),A(x["pluie"+vt],.02*ct*C,vt*.76)}if(J)Y(at,J,R,V,X,C);else for(const vt of["etrave-1","etrave1","bulles","voile"])A(x[vt],0,0);H(at,N,_t)}if(at>=u){const Z=Math.abs(_t.y),st=Dn(.25+9*V,.25,2),mt=(.021+.035*Dn(R/4,0,2.5)+.014*ft)/Math.hypot(1,Z/4),pt=i()*6.283,Wt=3+8*i(),Ct=b.shore.x+Math.cos(pt)*Wt,jt=b.shore.z+Math.sin(pt)*Wt,Kt=st>1.2&&i()<.3?"splash":i()<.3?"drops":"lap";O("clapotis",I(M[Kt]),Ct,0,jt,1.3*mt*Math.min(1,st),{ref:6,rate:.72+.28*i()}),u=at+(.31+.77*i())/(.6+.5*st)}if(ct>.05&&at>=v&&(O("pluie",I(M.drops),_t.x+(i()-.5)*8,0,_t.z+(i()-.5)*8,ct*(.014+.043*i()),{ref:3}),v=at+(.056+i()*.43)/ct),at>=g){const Z=Math.hypot(_t.x-as.x,_t.z-as.z),st=4.5*Ke(1.2,8,R)*C;if(Z<300&&st>.05){const mt=i()*6.283,pt=as.r*Math.sqrt(i());O("drisses",I(M.halyard),as.x+Math.cos(mt)*pt,4+3*i(),as.z+Math.sin(mt)*pt,.05*(.3+.7*i()),{ref:10,rate:.97+.06*i()}),i()<.35&&O("drisses",I(M.halyard),as.x,5,as.z,.02,{ref:10,delay:.12+.1*i()}),g=at-Math.log(1-i()*.98)/st}else g=at+.5}}function ot(tt){return l=!!tt,tt&&!o&&!U()||(c=!!tt,!o)?!1:(clearTimeout(f),tt?(o.resume&&o.resume().catch(()=>{}),h=-1,p=0):t.context||(f=setTimeout(()=>{!c&&o.state==="running"&&o.suspend().catch(()=>{})},600)),T(a.gain,tt?.86:0,tt?.9:.055),Mt.onchange&&Mt.onchange(c),c)}function gt(){return o?c&&o.state!=="running"&&o.resume().catch(()=>{}):ot(l),c}typeof document<"u"&&!t.context&&document.addEventListener("visibilitychange",()=>{!o||!c||(document.hidden?o.suspend().catch(()=>{}):o.resume().catch(()=>{}))});const Mt={start:gt,update:K,setEnabled:ot,onchange:null,toggle(){return ot(!c)},get enabled(){return c},get context(){return o},debug:{levels:w,geo:b,places:s,calls:_}};return Mt}const wn=new URLSearchParams(location.search),Hn=wn.has("low")||!wn.has("high")&&matchMedia("(max-width: 700px), (pointer: coarse)").matches,re=n=>document.getElementById(n),bi=(n,t)=>{re("progress").style.width=`${Math.round(n*100)}%`,re("status").textContent=t};async function J2(){const n=re("scene"),t=new gv({canvas:n,antialias:!Hn,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,Hn?1.5:2)),t.setSize(innerWidth,innerHeight,!1),t.toneMapping=nh,t.toneMappingExposure=1;const e=new Od,i=new In(55,innerWidth/innerHeight,.3,6e4);bi(.05,"Chargement des données IGN");const s=await xv(bi),o=new Rp,r=o.manager,a=Math.min(8,t.capabilities.getMaxAnisotropy());bi(.3,"Le relief et les rives");const c=yv(s,{low:Hn,loader:o,anisotropy:a});e.add(c.group),bi(.4,"Couleurs de l'orthophoto");const[l,h]=await Promise.all([Au(s.url("lake_ortho_small.jpg"),s.levels.lake),Au(s.url("near_ortho_small.jpg"),s.levels.near)]),f=s.levels.lake,p=(L,F,H)=>(L>f.x0&&L<f.x1&&F>f.z0&&F<f.z1?l:h)(L,F,H);bi(.45,"Les maisons de Vaivre-et-Montoille");const u=Xx(s,{low:Hn});e.add(await bv(s,h,{skip:u.skip})),e.add(u.group),bi(.52,"Les arbres, à leur hauteur mesurée par le LiDAR");const v=await Iv(s,{low:Hn,orthoColor:p});e.add(v.group),bi(.6,"Le ciel de Haute-Saône");const g=E2(e);bi(.7,"L'eau du lac");const d=a2(s,t,{low:Hn});e.add(d.mesh);const m=Ov(s,d);e.add(m.group);const M=Hv(s,{low:Hn,shoreAt:c.shoreAt,orthoColor:p});e.add(M.mesh);const x=Yv(s,d),_=lx(s,d,{low:Hn,shoreAt:c.shoreAt,orthoColor:p});e.add(_.group);const b=await Dx(s,d,{low:Hn,shoreAt:c.shoreAt});e.add(b.group);const w=await zx(s,{low:Hn,shoreAt:c.shoreAt,orthoColor:p});e.add(w.group);const T=await mx(s,{low:Hn});e.add(T.group),e.add(x.group),await new Promise(L=>{if(!r.isLoading)return L();r.onLoad=L,setTimeout(L,2e4)}),bi(.9,"Premiers reflets");const E=Uv(s),y=Fv(i,n,s,d,x),S=Z2(s,{low:Hn});addEventListener("pointerdown",()=>S.start()),addEventListener("keydown",L=>{L.key.toLowerCase()==="m"&&!L.repeat?S.toggle():S.start()});const A=E.find(L=>L.id===wn.get("view"))||E[0],P={value:1};e_({views:E,controls:y,weather:g,water:d,first:A,renderer:t,baseExposure:P,audio:S}),y.go(A),re("view").value=A.id;const z=new ll;let O=0,I=0;function U(){const L=Math.min(.1,z.getDelta());O+=L,y.update(L),g.update(L,O,i),d.update(L,O,g.env,i),m.update(L,O),v.update(g.env,g.state,i),_.update(L,O,g.env,g.state),b.update(L,O,g.env,g.state,i),w.update(g.env,g.state,i),T.update(g.state.night||0),u.update(g.env,g.state),d.mesh.material.uniforms.glintScale.value=(1-.85*(g.state.night||0))*(g.state.sunGlint??1),t.toneMappingExposure=P.value*(1+2*(g.state.night||0)),M.update(i,y.state.heading*Math.PI/180,O,g.env,d,g.state),S.update(L,i,g.env,g.state,d.state,y.state.mode==="bateau"?x.state:null),(I+=L)>.25&&(I=0,t_(y.state,x.state)),t.render(e,i)}t.setAnimationLoop(U),addEventListener("resize",()=>{i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight,!1);const L=new Tt;t.getDrawingBufferSize(L),d.resize(L.x,L.y)}),re("loading").classList.add("done"),re("panel").hidden=!1,matchMedia("(pointer: coarse)").matches&&(re("pad").hidden=!1),window.lac={scene:e,camera:i,renderer:t,data:s,weather:g,water:d,controls:y,boat:x,audio:S,ready:!0}}const Q2=["bâbord","tribord"];function t_(n,t){const e=re("hud"),i=n.mode==="bateau";if(e.hidden===i&&(e.hidden=!i),!i)return;const s=t.u*1.9438,o=Math.abs(t.awa),r=Math.abs(t.twa),a=r<35?"face au vent":r<60?"au près":r<80?"au bon plein":r<105?"vent de travers":r<160?"au largue":"vent arrière",c=Q2[t.awa>=0?1:0];re("hudSpeed").textContent=`${s.toFixed(1).replace(".",",")} nœuds`,re("hudCap").textContent=`cap ${Math.round(t.heading)}°`,re("hudAllure").textContent=`${a}, amures à ${c}`,re("hudWind").textContent=`vent apparent ${Math.round(t.aws*3.6)} km/h, ${Math.round(o)}°`,re("hudSheet").textContent=t.luff>.5?"la voile faseye : border":t.auto?"écoute réglée seule (R)":`écoute ${Math.round(t.sheet*100)} % choquée`,re("hudHeel").textContent=`gîte ${Math.round(Math.abs(t.heel)*57.3)}°`}function e_({views:n,controls:t,weather:e,water:i,first:s,renderer:o,baseExposure:r,audio:a}){const c=re("view");for(const u of n)c.add(new Option(u.label,u.id));const l=u=>{r.value=u.ambiance?.exposure??1};c.onchange=()=>{const u=n.find(v=>v.id===c.value);t.go(u),l(u)},l(s);for(const[u,v]of Object.entries(oo))re("sky").add(new Option(v.label,u));for(const[u,v]of S2)re("windFrom").add(new Option(u,v));re("windFrom").value="225";const h=s.ambiance||{};h.date&&(re("date").value=h.date),h.h!=null&&(re("hour").value=h.h),h.sky&&(re("sky").value=h.sky),h.wind!=null&&(re("wind").value=h.wind),h.from!=null&&(re("windFrom").value=h.from),h.secchi!=null&&(re("secchi").value=h.secchi),wn.get("date")&&(re("date").value=wn.get("date")),wn.get("h")&&(re("hour").value=wn.get("h")),wn.get("sky")in oo&&(re("sky").value=wn.get("sky")),wn.get("wind")&&(re("wind").value=wn.get("wind")),wn.get("from")&&(re("windFrom").value=wn.get("from")),wn.get("secchi")&&(re("secchi").value=wn.get("secchi"));const f=u=>`${Math.floor(u)} h ${String(Math.round(u%1*60)%60).padStart(2,"0")}`;function p(){const[u,v,g]=re("date").value.split("-").map(Number),{sunrise:d,sunset:m}=ux(u,v-1,g),M=re("hour");M.min=0,M.max=23.95;const x=Math.min(+M.max,Math.max(+M.min,+M.value));re("hourText").textContent=f(x),e.set({year:u,month:v-1,day:g,hours:x,sky:re("sky").value});const _=e.state.solar;re("sunText").textContent=`Soleil : ${_.elevation.toFixed(1)}° au-dessus de l'horizon, azimut ${_.azimuth.toFixed(0)}°. Lever ${f(d)}, coucher ${f(m)}.`;const b=+re("wind").value,w=w2[b];i.setWind(w,+re("windFrom").value),e.state.windSpeed=w,i.state.gustiness=b>=2?.65:.3,re("windText").textContent=`force ${b} (${Math.round(w*3.6)} km/h), vagues ~${Math.round(i.state.sea.Hs*100)} cm`;const T=+re("secchi").value;i.setSecchi(T),re("secchiText").textContent=`${T.toFixed(2).replace(".",",")} m`}for(const u of["date","hour","sky","wind","windFrom","secchi"])re(u).addEventListener("input",p);p(),re("fold").onclick=()=>re("panel").classList.toggle("folded"),n_(p,a);for(const u of document.querySelectorAll("#pad button")){const v=()=>{t.touch.forward=+(u.dataset.forward||0),t.touch.turn=+(u.dataset.turn||0)},g=()=>{t.touch.forward=0,t.touch.turn=0};u.addEventListener("pointerdown",v),u.addEventListener("pointerup",g),u.addEventListener("pointerleave",g)}}const qa=[{nom:"Printemps",mois:[3,4,5],date:"-04-25"},{nom:"Été",mois:[6,7,8],date:"-06-20"},{nom:"Automne",mois:[9,10,11],date:"-10-18"},{nom:"Hiver",mois:[12,1,2],date:"-01-20"}],Qu=[{nom:"Matin",h:8},{nom:"Midi",h:13},{nom:"Soir",h:19.5},{nom:"Nuit",h:23}];function n_(n,t){re("haut").hidden=!1;let e;const i=r=>{const a=re("toast");a.textContent=r,a.classList.add("vu"),clearTimeout(e),e=setTimeout(()=>a.classList.remove("vu"),1600)},s=(r,a)=>{re(r).value=a,n()};re("bSaison").onclick=()=>{const[r,a]=re("date").value.split("-").map(Number),c=qa.findIndex(h=>h.mois.includes(a)),l=qa[(c+1)%qa.length];s("date",r+l.date),i(l.nom)},re("bMeteo").onclick=()=>{const r=Object.keys(oo),a=r[(r.indexOf(re("sky").value)+1)%r.length];s("sky",a),i(oo[a].label)},re("bHeure").onclick=()=>{const r=+re("hour").value,a=Qu.find(c=>c.h>r+.25)||Qu[0];s("hour",a.h),i(a.nom)};const o=r=>{re("bSon").classList.toggle("coupe",!r),re("sound")&&(re("sound").checked=r)};if(t){re("bSon").onclick=a=>{a.stopPropagation(),t.start?.(),o(t.toggle()),i(t.enabled?"Sons du lac":"Silence")};const r=t.onchange;t.onchange=a=>{r?.(a),o(a)}}else re("bSon").hidden=!0}J2().catch(n=>{console.error(n),re("status").textContent=`Erreur : ${n.message}`});
