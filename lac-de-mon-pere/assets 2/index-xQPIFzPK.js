(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Pl="180",rd=0,fu=1,ad=2,Xh=1,jh=2,Bi=3,Ei=0,vn=1,ze=2,rs=0,mo=1,Ma=2,du=3,pu=4,cd=5,Ps=100,ld=101,ud=102,hd=103,fd=104,dd=200,pd=201,md=202,gd=203,Dc=204,Ic=205,vd=206,xd=207,Md=208,_d=209,yd=210,bd=211,wd=212,Sd=213,Ed=214,zc=0,Uc=1,Fc=2,Mo=3,Nc=4,Oc=5,kc=6,Bc=7,Yh=0,Ad=1,Td=2,as=0,Cd=1,Rd=2,Pd=3,$h=4,Ld=5,Dd=6,Id=7,Zh=300,_o=301,yo=302,_a=303,Vc=304,Pa=306,_n=1e3,zs=1001,Hc=1002,Rn=1003,zd=1004,Er=1005,He=1006,Ha=1007,Gn=1008,Ai=1009,Kh=1010,Jh=1011,or=1012,Ll=1013,us=1014,ti=1015,Nn=1016,Dl=1017,Il=1018,rr=1020,Qh=35902,tf=35899,ef=1021,nf=1022,an=1023,ar=1026,cr=1027,ps=1028,zl=1029,La=1030,Ul=1031,Fl=1033,aa=33776,ca=33777,la=33778,ua=33779,Gc=35840,Wc=35841,qc=35842,Xc=35843,jc=36196,Yc=37492,$c=37496,Zc=37808,Kc=37809,Jc=37810,Qc=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,ol=37817,rl=37818,al=37819,cl=37820,ll=37821,ul=36492,hl=36494,fl=36495,dl=36283,pl=36284,ml=36285,gl=36286,Ud=3200,sf=3201,of=0,Fd=1,es="",Ke="srgb",bo="srgb-linear",ya="linear",Oe="srgb",qs=7680,mu=519,Nd=512,Od=513,kd=514,rf=515,Bd=516,Vd=517,Hd=518,Gd=519,vl=35044,go=35048,gu="300 es",wi=2e3,ba=2001;class Lo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vu=1234567;const Jo=Math.PI/180,lr=180/Math.PI;function Bs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Nl(n,t){return(n%t+t)%t}function Wd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qd(n,t,e){return n!==t?(e-n)/(t-n):0}function Qo(n,t,e){return(1-e)*n+e*t}function Xd(n,t,e,i){return Qo(n,t,1-Math.exp(-e*i))}function jd(n,t=1){return t-Math.abs(Nl(n,t*2)-t)}function Yd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $d(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Kd(n,t){return n+Math.random()*(t-n)}function Jd(n){return n*(.5-Math.random())}function Qd(n){n!==void 0&&(vu=n);let t=vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function t0(n){return n*Jo}function e0(n){return n*lr}function n0(n){return(n&n-1)===0&&n!==0}function i0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function s0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function o0(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+i)/2),u=r((t+i)/2),h=o((t-i)/2),d=r((t-i)/2),f=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Fe={DEG2RAD:Jo,RAD2DEG:lr,generateUUID:Bs,clamp:_e,euclideanModulo:Nl,mapLinear:Wd,inverseLerp:qd,lerp:Qo,damp:Xd,pingpong:jd,smoothstep:Yd,smootherstep:$d,randInt:Zd,randFloat:Kd,randFloatSpread:Jd,seededRandom:Qd,degToRad:t0,radToDeg:e0,isPowerOfTwo:n0,ceilPowerOfTwo:i0,floorPowerOfTwo:s0,setQuaternionFromProperEuler:o0,normalize:zn,denormalize:uo};class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ei{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let p=1-a;const m=c*d+l*f+u*g+h*v,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const b=Math.sqrt(M),S=Math.atan2(b,m*x);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}const _=a*x;if(c=c*p+d*_,l=l*p+f*_,u=u*p+g*_,h=h*p+v*_,p===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(o/2),d=c(i/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-i*l,this._z=o*u+r*l+i*c-s*a,this._w=r*u-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=r*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=o*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),u=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+c*l+r*h-a*u,this.y=i+c*u+a*l-o*h,this.z=s+c*h+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new q,xu=new ei;class xe{constructor(t,e,i,s,o,r,a,c,l){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=i,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],x=s[1],M=s[4],_=s[7],b=s[2],S=s[5],A=s[8];return o[0]=r*v+a*x+c*b,o[3]=r*p+a*M+c*S,o[6]=r*m+a*_+c*A,o[1]=l*v+u*x+h*b,o[4]=l*p+u*M+h*S,o[7]=l*m+u*_+h*A,o[2]=d*v+f*x+g*b,o[5]=d*p+f*M+g*S,o[8]=d*m+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-i*o*u+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,d=a*c-u*o,f=l*o-r*c,g=e*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*r)*v,t[3]=d*v,t[4]=(u*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wa=new xe;function af(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r0(){const n=ur("canvas");return n.style.display="block",n}const Mu={};function hr(n){n in Mu||(Mu[n]=!0,console.warn(n))}function a0(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const _u=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){const n={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Oe&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Oe&&(s.r=vo(s.r),s.g=vo(s.g),s.b=vo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bo]:{primaries:t,whitePoint:i,transfer:ya,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}const Ie=c0();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xs;class l0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=ur("canvas")),Xs.width=t.width,Xs.height=t.height;const s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ur("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Wi(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let u0=0;class Ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(qa(s[r].image)):o.push(qa(s[r]))}else o=qa(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?l0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let h0=0;const Xa=new q;class yn extends Lo{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,i=zs,s=zs,o=He,r=Gn,a=an,c=Ai,l=yn.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Bs(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x=t.x-Math.floor(t.x);break;case zs:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y=t.y-Math.floor(t.y);break;case zs:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Zh;yn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,i=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(f+1)/2,b=(m+1)/2,S=(u+d)/4,A=(h+v)/4,E=(g+p)/4;return M>_&&M>b?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=S/i,o=A/i):_>b?_<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),i=S/s,o=E/s):b<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(b),i=A/o,s=E/o),this.set(i,s,o,e),this}let x=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class f0 extends Lo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:i.depth},o=new yn(s);this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ol(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends f0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class cf extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lf extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vs{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,di):di.fromBufferAttribute(o,r),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oo),Tr.subVectors(this.max,Oo),js.subVectors(t.a,Oo),Ys.subVectors(t.b,Oo),$s.subVectors(t.c,Oo),Xi.subVectors(Ys,js),ji.subVectors($s,Ys),_s.subVectors(js,$s);let e=[0,-Xi.z,Xi.y,0,-ji.z,ji.y,0,-_s.z,_s.y,Xi.z,0,-Xi.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-Xi.y,Xi.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];return!ja(e,js,Ys,$s,Tr)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,js,Ys,$s,Tr))?!1:(Cr.crossVectors(Xi,ji),e=[Cr.x,Cr.y,Cr.z],ja(e,js,Ys,$s,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ii=[new q,new q,new q,new q,new q,new q,new q,new q],di=new q,Ar=new Vs,js=new q,Ys=new q,$s=new q,Xi=new q,ji=new q,_s=new q,Oo=new q,Tr=new q,Cr=new q,ys=new q;function ja(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ys.fromArray(n,o);const a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),u=i.dot(ys);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const d0=new Vs,ko=new q,Ya=new q;class Ti{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):d0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ko.subVectors(t,this.center);const e=ko.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ko,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ko.copy(t.center).add(Ya)),this.expandByPoint(ko.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const zi=new q,$a=new q,Rr=new q,Yi=new q,Za=new q,Pr=new q,Ka=new q;class uf{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){$a.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub($a);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Rr),a=Yi.dot(this.direction),c=-Yi.dot(Rr),l=Yi.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*c-a,d=r*a-c,g=o*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+r*d+2*a)+d*(r*h+d+2*c)+l}else d=o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d=-o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-r*o+a)),d=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(h=Math.max(0,-(r*o+a)),d=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+d*(d+2*c)+l);else d=r>0?-o:o,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($a).addScaledVector(Rr,d),f}intersectSphere(t,e){zi.subVectors(t.center,this.origin);const i=zi.dot(this.direction),s=zi.dot(zi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(o=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(o=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,i,s,o){Za.subVectors(e,t),Pr.subVectors(i,t),Ka.crossVectors(Za,Pr);let r=this.direction.dot(Ka),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Yi.subVectors(this.origin,t);const c=a*this.direction.dot(Pr.crossVectors(Yi,Pr));if(c<0)return null;const l=a*this.direction.dot(Za.cross(Yi));if(l<0||c+l>r)return null;const u=-a*Yi.dot(Ka);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,i,s,o,r,a,c,l,u,h,d,f,g,v,p){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,u,h,d,f,g,v,p)}set(t,e,i,s,o,r,a,c,l,u,h,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),o=1/Zs.setFromMatrixColumn(t,1).length(),r=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const d=r*u,f=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d-v*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*u,f=r*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p0,t,m0)}lookAt(t,e,i){const s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),$i.crossVectors(i,$n),$i.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),$i.crossVectors(i,$n)),$i.normalize(),Lr.crossVectors($n,$i),s[0]=$i.x,s[4]=Lr.x,s[8]=$n.x,s[1]=$i.y,s[5]=Lr.y,s[9]=$n.y,s[2]=$i.z,s[6]=Lr.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],x=i[3],M=i[7],_=i[11],b=i[15],S=s[0],A=s[4],E=s[8],y=s[12],w=s[1],T=s[5],R=s[9],I=s[13],F=s[2],P=s[6],z=s[10],L=s[14],U=s[3],O=s[7],j=s[11],Y=s[15];return o[0]=r*S+a*w+c*F+l*U,o[4]=r*A+a*T+c*P+l*O,o[8]=r*E+a*R+c*z+l*j,o[12]=r*y+a*I+c*L+l*Y,o[1]=u*S+h*w+d*F+f*U,o[5]=u*A+h*T+d*P+f*O,o[9]=u*E+h*R+d*z+f*j,o[13]=u*y+h*I+d*L+f*Y,o[2]=g*S+v*w+p*F+m*U,o[6]=g*A+v*T+p*P+m*O,o[10]=g*E+v*R+p*z+m*j,o[14]=g*y+v*I+p*L+m*Y,o[3]=x*S+M*w+_*F+b*U,o[7]=x*A+M*T+_*P+b*O,o[11]=x*E+M*R+_*z+b*j,o[15]=x*y+M*I+_*L+b*Y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*c*h-s*l*h-o*a*d+i*l*d+s*a*f-i*c*f)+v*(+e*c*f-e*l*d+o*r*d-s*r*f+s*l*u-o*c*u)+p*(+e*l*h-e*a*f-o*r*h+i*r*f+o*a*u-i*l*u)+m*(-s*a*u-e*c*h+e*a*d+s*r*h-i*r*d+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=h*p*l-v*d*l+v*c*f-a*p*f-h*c*m+a*d*m,M=g*d*l-u*p*l-g*c*f+r*p*f+u*c*m-r*d*m,_=u*v*l-g*h*l+g*a*f-r*v*f-u*a*m+r*h*m,b=g*h*c-u*v*c-g*a*d+r*v*d+u*a*p-r*h*p,S=e*x+i*M+s*_+o*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=x*A,t[1]=(v*d*o-h*p*o-v*s*f+i*p*f+h*s*m-i*d*m)*A,t[2]=(a*p*o-v*c*o+v*s*l-i*p*l-a*s*m+i*c*m)*A,t[3]=(h*c*o-a*d*o-h*s*l+i*d*l+a*s*f-i*c*f)*A,t[4]=M*A,t[5]=(u*p*o-g*d*o+g*s*f-e*p*f-u*s*m+e*d*m)*A,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*A,t[7]=(r*d*o-u*c*o+u*s*l-e*d*l-r*s*f+e*c*f)*A,t[8]=_*A,t[9]=(g*h*o-u*v*o-g*i*f+e*v*f+u*i*m-e*h*m)*A,t[10]=(r*v*o-g*a*o+g*i*l-e*v*l-r*i*m+e*a*m)*A,t[11]=(u*a*o-r*h*o-u*i*l+e*h*l+r*i*f-e*a*f)*A,t[12]=b*A,t[13]=(u*v*s-g*h*s+g*i*d-e*v*d-u*i*p+e*h*p)*A,t[14]=(g*a*s-r*v*s-g*i*c+e*v*c+r*i*p-e*a*p)*A,t[15]=(r*h*s-u*a*s+u*i*c-e*h*c-r*i*d+e*a*d)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,h=a+a,d=o*l,f=o*u,g=o*h,v=r*u,p=r*h,m=a*h,x=c*l,M=c*u,_=c*h,b=i.x,S=i.y,A=i.z;return s[0]=(1-(v+m))*b,s[1]=(f+_)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+M)*A,s[9]=(p-x)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Zs.set(s[0],s[1],s[2]).length();const r=Zs.set(s[4],s[5],s[6]).length(),a=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);const l=1/o,u=1/r,h=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,e.setFromRotationMatrix(pi),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=wi,c=!1){const l=this.elements,u=2*o/(e-t),h=2*o/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s);let g,v;if(c)g=o/(r-o),v=r*o/(r-o);else if(a===wi)g=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===ba)g=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=wi,c=!1){const l=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,v;if(c)g=1/(r-o),v=r/(r-o);else if(a===wi)g=-2/(r-o),v=-(r+o)/(r-o);else if(a===ba)g=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Zs=new q,pi=new Ae,p0=new q(0,0,0),m0=new q(1,1,1),$i=new q,Lr=new q,$n=new q,bu=new Ae,wu=new ei;class Xn{constructor(t=0,e=0,i=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class hf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let g0=0;const Su=new q,Ks=new ei,Ui=new Ae,Dr=new q,Bo=new q,v0=new q,x0=new ei,Eu=new q(1,0,0),Au=new q(0,1,0),Tu=new q(0,0,1),Cu={type:"added"},M0={type:"removed"},Js={type:"childadded",child:null},Ja={type:"childremoved",child:null};class nn extends Lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const t=new q,e=new Xn,i=new ei,s=new q(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new xe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dr.copy(t):Dr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Bo,Dr,this.up):Ui.lookAt(Dr,Bo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),Js.child=t,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,t,v0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,x0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}nn.DEFAULT_UP=new q(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new q,Fi=new q,Qa=new q,Ni=new q,Qs=new q,to=new q,Ru=new q,tc=new q,ec=new q,nc=new q,ic=new ye,sc=new ye,oc=new ye;class vi{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){mi.subVectors(s,e),Fi.subVectors(i,e),Qa.subVectors(t,e);const r=mi.dot(mi),a=mi.dot(Fi),c=mi.dot(Qa),l=Fi.dot(Fi),u=Fi.dot(Qa),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(r*u-a*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ni.x),c.addScaledVector(r,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return ic.setScalar(0),sc.setScalar(0),oc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,i),oc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ic,o.x),r.addScaledVector(sc,o.y),r.addScaledVector(oc,o.z),r}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),Fi.subVectors(t,e),mi.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),mi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return vi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Qs.subVectors(s,i),to.subVectors(o,i),tc.subVectors(t,i);const c=Qs.dot(tc),l=to.dot(tc);if(c<=0&&l<=0)return e.copy(i);ec.subVectors(t,s);const u=Qs.dot(ec),h=to.dot(ec);if(u>=0&&h<=u)return e.copy(s);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(i).addScaledVector(Qs,r);nc.subVectors(t,o);const f=Qs.dot(nc),g=to.dot(nc);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(to,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Ru.subVectors(o,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Ru,a);const m=1/(p+v+d);return r=v*m,a=d*m,e.copy(i).addScaledVector(Qs,r).addScaledVector(to,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function rc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=Nl(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=rc(r,o,t+1/3),this.g=rc(r,o,t),this.b=rc(r,o,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const i=ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Ie.workingToColorSpace(Sn.copy(this),t),Math.round(_e(Sn.r*255,0,255))*65536+Math.round(_e(Sn.g*255,0,255))*256+Math.round(_e(Sn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Sn.copy(this),e);const i=Sn.r,s=Sn.g,o=Sn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case i:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-i)/h+2;break;case o:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Ke){Ie.workingToColorSpace(Sn.copy(this),t);const e=Sn.r,i=Sn.g,s=Sn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(Ir);const i=Qo(Zi.h,Ir.h,e),s=Qo(Zi.s,Ir.s,e),o=Qo(Zi.l,Ir.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Bt;Bt.NAMES=ff;let _0=0;class Do extends Lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=mo,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Ic,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Da extends Do{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Vi=y0();function y0(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,o[c]=l|u}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function b0(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=_e(n,-65504,65504),Vi.floatView[0]=n;const t=Vi.uint32View[0],e=t>>23&511;return Vi.baseTable[e]+((t&8388607)>>Vi.shiftTable[e])}function w0(n){const t=n>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[t]+(n&1023)]+Vi.exponentTable[t],Vi.floatView[0]}class Io{static toHalfFloat(t){return b0(t)}static fromHalfFloat(t){return w0(t)}}const Qe=new q,zr=new Dt;let S0=0;class ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=uo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=zn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=uo(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=uo(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=uo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=uo(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),i=zn(i,this.array),s=zn(s,this.array),o=zn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}}class df extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class pf extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xt extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let E0=0;const ii=new Ae,ac=new nn,eo=new q,Zn=new Vs,Vo=new Vs,mn=new q;class we extends Lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?pf:df)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new xe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Zn.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Zn.min,Vo.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,Vo.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(Vo.min),Zn.expandByPoint(Vo.max))}Zn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)mn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)mn.fromBufferAttribute(a,l),c&&(eo.fromBufferAttribute(t,l),mn.add(eo)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new q,c[E]=new q;const l=new q,u=new q,h=new q,d=new Dt,f=new Dt,g=new Dt,v=new q,p=new q;function m(E,y,w){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,w),d.fromBufferAttribute(o,E),f.fromBufferAttribute(o,y),g.fromBufferAttribute(o,w),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[E].add(v),a[y].add(v),a[w].add(v),c[E].add(p),c[y].add(p),c[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,y=x.length;E<y;++E){const w=x[E],T=w.start,R=w.count;for(let I=T,F=T+R;I<F;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new q,_=new q,b=new q,S=new q;function A(E){b.fromBufferAttribute(s,E),S.copy(b);const y=a[E];M.copy(y),M.sub(b.multiplyScalar(b.dot(y))).normalize(),_.crossVectors(S,y);const T=_.dot(c[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,T)}for(let E=0,y=x.length;E<y;++E){const w=x[E],T=w.start,R=w.count;for(let I=T,F=T+R;I<F;I+=3)A(t.getX(I+0)),A(t.getX(I+1)),A(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new q,o=new q,r=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let m=0;m<u;m++)d[g++]=l[f++]}return new ln(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const o=t.morphAttributes;for(const l in o){const u=[],h=o[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pu=new Ae,bs=new uf,Ur=new Ti,Lu=new q,Fr=new q,Nr=new q,Or=new q,cc=new q,kr=new q,Du=new q,Br=new q;class Tt extends nn{constructor(t=new we,e=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){kr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],h=o[c];u!==0&&(cc.fromBufferAttribute(h,t),r?kr.addScaledVector(cc,u):kr.addScaledVector(cc.sub(e),u))}e.add(kr)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(o),bs.copy(t.ray).recast(t.near),!(Ur.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ur,Lu)===null||bs.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Pu.copy(o).invert(),bs.copy(t.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,b=M;_<b;_+=3){const S=a.getX(_),A=a.getX(_+1),E=a.getX(_+2);s=Vr(this,m,t,i,l,u,h,S,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);s=Vr(this,r,t,i,l,u,h,x,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,b=M;_<b;_+=3){const S=_,A=_+1,E=_+2;s=Vr(this,m,t,i,l,u,h,S,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,M=p+1,_=p+2;s=Vr(this,r,t,i,l,u,h,x,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function A0(n,t,e,i,s,o,r,a){let c;if(t.side===vn?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===Ei,a),c===null)return null;Br.copy(a),Br.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Br);return l<e.near||l>e.far?null:{distance:l,point:Br.clone(),object:n}}function Vr(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,Fr),n.getVertexPosition(c,Nr),n.getVertexPosition(l,Or);const u=A0(n,t,e,i,Fr,Nr,Or,Du);if(u){const h=new q;vi.getBarycoord(Du,Fr,Nr,Or,h),s&&(u.uv=vi.getInterpolatedAttribute(s,a,c,l,h,new Dt)),o&&(u.uv1=vi.getInterpolatedAttribute(o,a,c,l,h,new Dt)),r&&(u.normal=vi.getInterpolatedAttribute(r,a,c,l,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new q,materialIndex:0};vi.getNormal(Fr,Nr,Or,d.normal),u.face=d,u.barycoord=h}return u}class Ce extends we{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function g(v,p,m,x,M,_,b,S,A,E,y){const w=_/A,T=b/E,R=_/2,I=b/2,F=S/2,P=A+1,z=E+1;let L=0,U=0;const O=new q;for(let j=0;j<z;j++){const Y=j*T-I;for(let ot=0;ot<P;ot++){const ft=ot*w-R;O[v]=ft*x,O[p]=Y*M,O[m]=F,l.push(O.x,O.y,O.z),O[v]=0,O[p]=0,O[m]=S>0?1:-1,u.push(O.x,O.y,O.z),h.push(ot/A),h.push(1-j/E),L+=1}}for(let j=0;j<E;j++)for(let Y=0;Y<A;Y++){const ot=d+Y+P*j,ft=d+Y+P*(j+1),Mt=d+(Y+1)+P*(j+1),nt=d+(Y+1)+P*j;c.push(ot,ft,nt),c.push(ft,Mt,nt),U+=6}a.addGroup(f,U,y),f+=U,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Un(n){const t={};for(let e=0;e<n.length;e++){const i=wo(n[e]);for(const s in i)t[s]=i[s]}return t}function T0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const Hs={clone:wo,merge:Un};var C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ge extends Do{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wo(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class kl extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new q,Iu=new Dt,zu=new Dt;class Vn extends kl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,zu),e.subVectors(zu,Iu)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const no=-90,io=1;class P0 extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(no,io,t,e);s.layers=this.layers,this.add(s);const o=new Vn(no,io,t,e);o.layers=this.layers,this.add(o);const r=new Vn(no,io,t,e);r.layers=this.layers,this.add(r);const a=new Vn(no,io,t,e);a.layers=this.layers,this.add(a);const c=new Vn(no,io,t,e);c.layers=this.layers,this.add(c);const l=new Vn(no,io,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class gf extends yn{constructor(t=[],e=_o,i,s,o,r,a,c,l,u){super(t,e,i,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class L0 extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new gf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),o=new Ge({name:"CubemapFromEquirect",uniforms:wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:rs});o.uniforms.tEquirect.value=e;const r=new Tt(s,o),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=He),new P0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class Re extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const D0={type:"move"};class lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new Bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class I0 extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jn extends yn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=Rn,u=Rn,h,d){super(null,r,a,c,l,u,s,o,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const so=new Ae,Uu=new Ae,Hr=[],Fu=new Vs,z0=new Ae,Ho=new Tt,Go=new Ti;class Si extends Tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,z0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,so),Fu.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(Fu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,so),Go.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(Go)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(i),t.ray.intersectsSphere(Go)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,so),Uu.multiplyMatrices(i,so),Ho.matrixWorld=Uu,Ho.raycast(t,Hr);for(let r=0,a=Hr.length;r<a;r++){const c=Hr[r];c.instanceId=o,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,ps,ti));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const uc=new q,U0=new q,F0=new xe;class Qi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=uc.subVectors(i,e).cross(U0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||F0.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ws=new Ti,N0=new Dt(.5,.5),Gr=new q;class Vl{constructor(t=new Qi,e=new Qi,i=new Qi,s=new Qi,o=new Qi,r=new Qi){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],u=o[4],h=o[5],d=o[6],f=o[7],g=o[8],v=o[9],p=o[10],m=o[11],x=o[12],M=o[13],_=o[14],b=o[15];if(s[0].setComponents(l-r,f-u,m-g,b-x).normalize(),s[1].setComponents(l+r,f+u,m+g,b+x).normalize(),s[2].setComponents(l+a,f+h,m+v,b+M).normalize(),s[3].setComponents(l-a,f-h,m-v,b-M).normalize(),i)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,f-d,m-p,b-_).normalize();else if(s[4].setComponents(l-c,f-d,m-p,b-_).normalize(),e===wi)s[5].setComponents(l+c,f+d,m+p,b+_).normalize();else if(e===ba)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);const e=N0.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class O0 extends Do{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Nu=new Ae,xl=new uf,Wr=new Ti,qr=new q;class k0 extends nn{constructor(t=new we,e=new O0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wr.copy(i.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=o,t.ray.intersectsSphere(Wr)===!1)return;Nu.copy(s).invert(),xl.copy(t.ray).applyMatrix4(Nu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){const d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const p=l.getX(g);qr.fromBufferAttribute(h,p),Ou(qr,p,c,s,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=d,v=f;g<v;g++)qr.fromBufferAttribute(h,g),Ou(qr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ou(n,t,e,i,s,o,r){const a=xl.distanceSqToPoint(n);if(a<e){const c=new q;xl.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Gs extends yn{constructor(t,e,i,s,o,r,a,c,l){super(t,e,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hl extends yn{constructor(t,e,i=us,s,o,r,a=Rn,c=Rn,l,u=ar,h=1){if(u!==ar&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,o,r,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ol(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vf extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gl extends we{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,g=i*2+o,v=s+1,p=new q,m=new q;for(let x=0;x<=g;x++){let M=0,_=0,b=0,S=0;if(x<=i){const y=x/i,w=y*Math.PI/2;_=-u-t*Math.cos(w),b=t*Math.sin(w),S=-t*Math.cos(w),M=y*h}else if(x<=i+o){const y=(x-i)/o;_=-u+y*e,b=t,S=0,M=h+y*d}else{const y=(x-i-o)/i,w=y*Math.PI/2;_=u+t*Math.sin(w),b=t*Math.cos(w),S=t*Math.sin(w),M=h+d+y*h}const A=Math.max(0,Math.min(1,M/f));let E=0;x===0?E=.5/s:x===g&&(E=-.5/s);for(let y=0;y<=s;y++){const w=y/s,T=w*Math.PI*2,R=Math.sin(T),I=Math.cos(T);m.x=-b*I,m.y=_,m.z=b*R,a.push(m.x,m.y,m.z),p.set(-b*I,S,b*R),p.normalize(),c.push(p.x,p.y,p.z),l.push(w+E,A)}if(x>0){const y=(x-1)*v;for(let w=0;w<s;w++){const T=y+w,R=y+w+1,I=x*v+w,F=x*v+w+1;r.push(T,R,I),r.push(R,F,I)}}}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class $e extends we{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],d=[],f=[];let g=0;const v=[],p=i/2;let m=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function x(){const _=new q,b=new q;let S=0;const A=(e-t)/i;for(let E=0;E<=o;E++){const y=[],w=E/o,T=w*(e-t)+t;for(let R=0;R<=s;R++){const I=R/s,F=I*c+a,P=Math.sin(F),z=Math.cos(F);b.x=T*P,b.y=-w*i+p,b.z=T*z,h.push(b.x,b.y,b.z),_.set(P,A,z).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-w),y.push(g++)}v.push(y)}for(let E=0;E<s;E++)for(let y=0;y<o;y++){const w=v[y][E],T=v[y+1][E],R=v[y+1][E+1],I=v[y][E+1];(t>0||y!==0)&&(u.push(w,T,I),S+=3),(e>0||y!==o-1)&&(u.push(T,R,I),S+=3)}l.addGroup(m,S,0),m+=S}function M(_){const b=g,S=new Dt,A=new q;let E=0;const y=_===!0?t:e,w=_===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;const T=g;for(let R=0;R<=s;R++){const F=R/s*c+a,P=Math.cos(F),z=Math.sin(F);A.x=y*z,A.y=p*w,A.z=y*P,h.push(A.x,A.y,A.z),d.push(0,w,0),S.x=P*.5+.5,S.y=z*.5*w+.5,f.push(S.x,S.y),g++}for(let R=0;R<s;R++){const I=b+R,F=T+R;_===!0?u.push(F,F+1,I):u.push(F+1,F,I),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wl extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),u(),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(o.slice(),3)),this.setAttribute("uv",new Xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new q,_=new q,b=new q;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],_),f(e[S+2],b),c(M,_,b,x)}function c(x,M,_,b){const S=b+1,A=[];for(let E=0;E<=S;E++){A[E]=[];const y=x.clone().lerp(_,E/S),w=M.clone().lerp(_,E/S),T=S-E;for(let R=0;R<=T;R++)R===0&&E===S?A[E][R]=y:A[E][R]=y.clone().lerp(w,R/T)}for(let E=0;E<S;E++)for(let y=0;y<2*(S-E)-1;y++){const w=Math.floor(y/2);y%2===0?(d(A[E][w+1]),d(A[E+1][w]),d(A[E][w])):(d(A[E][w+1]),d(A[E+1][w+1]),d(A[E+1][w]))}}function l(x){const M=new q;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(x),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function u(){const x=new q;for(let M=0;M<o.length;M+=3){x.x=o[M+0],x.y=o[M+1],x.z=o[M+2];const _=p(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;r.push(_,1-b)}g(),h()}function h(){for(let x=0;x<r.length;x+=6){const M=r[x+0],_=r[x+2],b=r[x+4],S=Math.max(M,_,b),A=Math.min(M,_,b);S>.9&&A<.1&&(M<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),b<.2&&(r[x+4]+=1))}}function d(x){o.push(x.x,x.y,x.z)}function f(x,M){const _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const x=new q,M=new q,_=new q,b=new q,S=new Dt,A=new Dt,E=new Dt;for(let y=0,w=0;y<o.length;y+=9,w+=6){x.set(o[y+0],o[y+1],o[y+2]),M.set(o[y+3],o[y+4],o[y+5]),_.set(o[y+6],o[y+7],o[y+8]),S.set(r[w+0],r[w+1]),A.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),b.copy(x).add(M).add(_).divideScalar(3);const T=p(b);v(S,w+0,x,T),v(A,w+2,M,T),v(E,w+4,_,T)}}function v(x,M,_,b){b<0&&x.x===1&&(r[M]=x.x-1),_.x===0&&_.z===0&&(r[M]=b/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.vertices,t.indices,t.radius,t.details)}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const u=i[s],d=i[s+1]-u,f=(r-u)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Dt:new q);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],o=[],r=[],a=new q,c=new Ae;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new q)}o[0]=new q,r[0]=new q;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_e(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(_e(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ql extends Ci{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class B0 extends ql{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Xl(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,u,h){let d=(r-o)/l-(a-o)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;d*=u,f*=u,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Xr=new q,hc=new Xl,fc=new Xl,dc=new Xl;class xi extends Ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%o]:(Xr.subVectors(s[0],s[1]).add(s[0]),l=Xr);const h=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(Xr.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),hc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,p),fc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,p),dc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),fc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),dc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(hc.calc(c),fc.calc(c),dc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ku(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function V0(n,t){const e=1-n;return e*e*t}function H0(n,t){return 2*(1-n)*n*t}function G0(n,t){return n*n*t}function tr(n,t,e,i){return V0(n,t)+H0(n,e)+G0(n,i)}function W0(n,t){const e=1-n;return e*e*e*t}function q0(n,t){const e=1-n;return 3*e*e*n*t}function X0(n,t){return 3*(1-n)*n*n*t}function j0(n,t){return n*n*n*t}function er(n,t,e,i,s){return W0(n,t)+q0(n,e)+X0(n,i)+j0(n,s)}class xf extends Ci{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(er(t,s.x,o.x,r.x,a.x),er(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Y0 extends Ci{constructor(t=new q,e=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new q){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(er(t,s.x,o.x,r.x,a.x),er(t,s.y,o.y,r.y,a.y),er(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mf extends Ci{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $0 extends Ci{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends Ci{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(tr(t,s.x,o.x,r.x),tr(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends Ci{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(tr(t,s.x,o.x,r.x),tr(t,s.y,o.y,r.y),tr(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(ku(a,c.x,l.x,u.x,h.x),ku(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}}var wa=Object.freeze({__proto__:null,ArcCurve:B0,CatmullRomCurve3:xi,CubicBezierCurve:xf,CubicBezierCurve3:Y0,EllipseCurve:ql,LineCurve:Mf,LineCurve3:$0,QuadraticBezierCurve:_f,QuadraticBezierCurve3:yf,SplineCurve:bf});class Z0 extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wa[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new wa[s.type]().fromJSON(s))}return this}}class Ml extends Z0{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Mf(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new _f(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new xf(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s),new Dt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new bf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new ql(t,e,i,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let fr=class extends Ml{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Ml().fromJSON(s))}return this}};function K0(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=wf(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(i&&(o=np(n,t,o,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){const f=n[d],g=n[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return dr(o,r,e,a,c,l,0),r}function wf(n,t,e,i,s){let o;if(s===dp(n,t,e,i)>0)for(let r=t;r<e;r+=i)o=Bu(r/i|0,n[r],n[r+1],o);else for(let r=e-i;r>=t;r-=i)o=Bu(r/i|0,n[r],n[r+1],o);return o&&So(o,o.next)&&(mr(o),o=o.next),o}function Os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(So(e,e.next)||Xe(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function dr(n,t,e,i,s,o,r){if(!n)return;!r&&o&&ap(n,i,s,o);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(o?Q0(n,i,s,o):J0(n)){t.push(c.i,n.i,l.i),mr(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=tp(Os(n),t),dr(n,t,e,i,s,o,2)):r===2&&ep(n,t,e,i,s,o):dr(Os(n),t,e,i,s,o,1);break}}}function J0(n){const t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,o,r),h=Math.min(a,c,l),d=Math.max(s,o,r),f=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Zo(s,a,o,c,r,l,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Q0(n,t,e,i){const s=n.prev,o=n,r=n.next;if(Xe(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,u=s.y,h=o.y,d=r.y,f=Math.min(a,c,l),g=Math.min(u,h,d),v=Math.max(a,c,l),p=Math.max(u,h,d),m=_l(f,g,t,e,i),x=_l(v,p,t,e,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=m&&_&&_.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&Zo(a,u,c,h,l,d,M.x,M.y)&&Xe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&Zo(a,u,c,h,l,d,_.x,_.y)&&Xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&Zo(a,u,c,h,l,d,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==r&&Zo(a,u,c,h,l,d,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tp(n,t){let e=n;do{const i=e.prev,s=e.next.next;!So(i,s)&&Ef(i,e,e.next,s)&&pr(i,s)&&pr(s,i)&&(t.push(i.i,e.i,s.i),mr(e),mr(e.next),e=n=s),e=e.next}while(e!==n);return Os(e)}function ep(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&up(r,a)){let c=Af(r,a);r=Os(r,r.next),c=Os(c,c.next),dr(r,t,e,i,s,o,0),dr(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function np(n,t,e,i){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=wf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(lp(l))}s.sort(ip);for(let o=0;o<s.length;o++)e=sp(s[o],e);return e}function ip(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function sp(n,t){const e=op(n,t);if(!e)return t;const i=Af(e,n);return Os(i,i.next),Os(e,e.next)}function op(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,r;if(So(n,e))return e;do{if(So(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>o&&(o=h,r=e.x<e.next.x?e:e.next,h===i))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0;e=r;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Sf(s<l?i:o,s,c,l,s<l?o:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);pr(e,n)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&rp(r,e)))&&(r=e,u=h)}e=e.next}while(e!==a);return r}function rp(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function ap(n,t,e,i){let s=n;do s.z===0&&(s.z=_l(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,cp(s)}function cp(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let r=i,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,e*=2}while(t>1);return n}function _l(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function lp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sf(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function Zo(n,t,e,i,s,o,r,a){return!(n===r&&t===a)&&Sf(n,t,e,i,s,o,r,a)}function up(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!hp(n,t)&&(pr(n,t)&&pr(t,n)&&fp(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||So(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function So(n,t){return n.x===t.x&&n.y===t.y}function Ef(n,t,e,i){const s=Yr(Xe(n,t,e)),o=Yr(Xe(n,t,i)),r=Yr(Xe(e,i,n)),a=Yr(Xe(e,i,t));return!!(s!==o&&r!==a||s===0&&jr(n,e,t)||o===0&&jr(n,i,t)||r===0&&jr(e,n,i)||a===0&&jr(e,t,i))}function jr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Yr(n){return n>0?1:n<0?-1:0}function hp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function pr(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function fp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Af(n,t){const e=yl(n.i,n.x,n.y),i=yl(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Bu(n,t,e,i){const s=yl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function mr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dp(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class pp{static triangulate(t,e,i=2){return K0(t,e,i)}}class Wn{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Wn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Vu(t),Hu(i,t);let r=t.length;e.forEach(Vu);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,Hu(i,e[c]);const a=pp.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Vu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Sa extends we{constructor(t=new fr([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:mp;let M,_=!1,b,S,A,E;m&&(M=m.getSpacedPoints(u),_=!0,d=!1,b=m.computeFrenetFrames(u,!1),S=new q,A=new q,E=new q),d||(p=0,f=0,g=0,v=0);const y=a.extractPoints(l);let w=y.shape;const T=y.holes;if(!Wn.isClockWise(w)){w=w.reverse();for(let tt=0,at=T.length;tt<at;tt++){const it=T[tt];Wn.isClockWise(it)&&(T[tt]=it.reverse())}}function I(tt){const it=10000000000000001e-36;let ut=tt[0];for(let Rt=1;Rt<=tt.length;Rt++){const Et=Rt%tt.length,Pt=tt[Et],zt=Pt.x-ut.x,Ht=Pt.y-ut.y,G=zt*zt+Ht*Ht,C=Math.max(Math.abs(Pt.x),Math.abs(Pt.y),Math.abs(ut.x),Math.abs(ut.y)),V=it*C*C;if(G<=V){tt.splice(Et,1),Rt--;continue}ut=Pt}}I(w),T.forEach(I);const F=T.length,P=w;for(let tt=0;tt<F;tt++){const at=T[tt];w=w.concat(at)}function z(tt,at,it){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(at,it)}const L=w.length;function U(tt,at,it){let ut,Rt,Et;const Pt=tt.x-at.x,zt=tt.y-at.y,Ht=it.x-tt.x,G=it.y-tt.y,C=Pt*Pt+zt*zt,V=Pt*G-zt*Ht;if(Math.abs(V)>Number.EPSILON){const X=Math.sqrt(C),J=Math.sqrt(Ht*Ht+G*G),Q=at.x-zt/X,dt=at.y+Pt/X,rt=it.x-G/J,vt=it.y+Ht/J,wt=((rt-Q)*G-(vt-dt)*Ht)/(Pt*G-zt*Ht);ut=Q+Pt*wt-tt.x,Rt=dt+zt*wt-tt.y;const ct=ut*ut+Rt*Rt;if(ct<=2)return new Dt(ut,Rt);Et=Math.sqrt(ct/2)}else{let X=!1;Pt>Number.EPSILON?Ht>Number.EPSILON&&(X=!0):Pt<-Number.EPSILON?Ht<-Number.EPSILON&&(X=!0):Math.sign(zt)===Math.sign(G)&&(X=!0),X?(ut=-zt,Rt=Pt,Et=Math.sqrt(C)):(ut=Pt,Rt=zt,Et=Math.sqrt(C/2))}return new Dt(ut/Et,Rt/Et)}const O=[];for(let tt=0,at=P.length,it=at-1,ut=tt+1;tt<at;tt++,it++,ut++)it===at&&(it=0),ut===at&&(ut=0),O[tt]=U(P[tt],P[it],P[ut]);const j=[];let Y,ot=O.concat();for(let tt=0,at=F;tt<at;tt++){const it=T[tt];Y=[];for(let ut=0,Rt=it.length,Et=Rt-1,Pt=ut+1;ut<Rt;ut++,Et++,Pt++)Et===Rt&&(Et=0),Pt===Rt&&(Pt=0),Y[ut]=U(it[ut],it[Et],it[Pt]);j.push(Y),ot=ot.concat(Y)}let ft;if(p===0)ft=Wn.triangulateShape(P,T);else{const tt=[],at=[];for(let it=0;it<p;it++){const ut=it/p,Rt=f*Math.cos(ut*Math.PI/2),Et=g*Math.sin(ut*Math.PI/2)+v;for(let Pt=0,zt=P.length;Pt<zt;Pt++){const Ht=z(P[Pt],O[Pt],Et);$(Ht.x,Ht.y,-Rt),ut===0&&tt.push(Ht)}for(let Pt=0,zt=F;Pt<zt;Pt++){const Ht=T[Pt];Y=j[Pt];const G=[];for(let C=0,V=Ht.length;C<V;C++){const X=z(Ht[C],Y[C],Et);$(X.x,X.y,-Rt),ut===0&&G.push(X)}ut===0&&at.push(G)}}ft=Wn.triangulateShape(tt,at)}const Mt=ft.length,nt=g+v;for(let tt=0;tt<L;tt++){const at=d?z(w[tt],ot[tt],nt):w[tt];_?(A.copy(b.normals[0]).multiplyScalar(at.x),S.copy(b.binormals[0]).multiplyScalar(at.y),E.copy(M[0]).add(A).add(S),$(E.x,E.y,E.z)):$(at.x,at.y,0)}for(let tt=1;tt<=u;tt++)for(let at=0;at<L;at++){const it=d?z(w[at],ot[at],nt):w[at];_?(A.copy(b.normals[tt]).multiplyScalar(it.x),S.copy(b.binormals[tt]).multiplyScalar(it.y),E.copy(M[tt]).add(A).add(S),$(E.x,E.y,E.z)):$(it.x,it.y,h/u*tt)}for(let tt=p-1;tt>=0;tt--){const at=tt/p,it=f*Math.cos(at*Math.PI/2),ut=g*Math.sin(at*Math.PI/2)+v;for(let Rt=0,Et=P.length;Rt<Et;Rt++){const Pt=z(P[Rt],O[Rt],ut);$(Pt.x,Pt.y,h+it)}for(let Rt=0,Et=T.length;Rt<Et;Rt++){const Pt=T[Rt];Y=j[Rt];for(let zt=0,Ht=Pt.length;zt<Ht;zt++){const G=z(Pt[zt],Y[zt],ut);_?$(G.x,G.y+M[u-1].y,M[u-1].x+it):$(G.x,G.y,h+it)}}}D(),k();function D(){const tt=s.length/3;if(d){let at=0,it=L*at;for(let ut=0;ut<Mt;ut++){const Rt=ft[ut];Z(Rt[2]+it,Rt[1]+it,Rt[0]+it)}at=u+p*2,it=L*at;for(let ut=0;ut<Mt;ut++){const Rt=ft[ut];Z(Rt[0]+it,Rt[1]+it,Rt[2]+it)}}else{for(let at=0;at<Mt;at++){const it=ft[at];Z(it[2],it[1],it[0])}for(let at=0;at<Mt;at++){const it=ft[at];Z(it[0]+L*u,it[1]+L*u,it[2]+L*u)}}i.addGroup(tt,s.length/3-tt,0)}function k(){const tt=s.length/3;let at=0;W(P,at),at+=P.length;for(let it=0,ut=T.length;it<ut;it++){const Rt=T[it];W(Rt,at),at+=Rt.length}i.addGroup(tt,s.length/3-tt,1)}function W(tt,at){let it=tt.length;for(;--it>=0;){const ut=it;let Rt=it-1;Rt<0&&(Rt=tt.length-1);for(let Et=0,Pt=u+p*2;Et<Pt;Et++){const zt=L*Et,Ht=L*(Et+1),G=at+ut+zt,C=at+Rt+zt,V=at+Rt+Ht,X=at+ut+Ht;et(G,C,V,X)}}}function $(tt,at,it){c.push(tt),c.push(at),c.push(it)}function Z(tt,at,it){lt(tt),lt(at),lt(it);const ut=s.length/3,Rt=x.generateTopUV(i,s,ut-3,ut-2,ut-1);N(Rt[0]),N(Rt[1]),N(Rt[2])}function et(tt,at,it,ut){lt(tt),lt(at),lt(ut),lt(at),lt(it),lt(ut);const Rt=s.length/3,Et=x.generateSideWallUV(i,s,Rt-6,Rt-3,Rt-2,Rt-1);N(Et[0]),N(Et[1]),N(Et[3]),N(Et[1]),N(Et[2]),N(Et[3])}function lt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function N(tt){o.push(tt.x),o.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return gp(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wa[s.type]().fromJSON(s)),new Sa(i,t.options)}}const mp={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new Dt(o,r),new Dt(a,c),new Dt(l,u)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new Dt(r,1-c),new Dt(l,1-h),new Dt(d,1-g),new Dt(v,1-m)]:[new Dt(a,1-c),new Dt(u,1-h),new Dt(f,1-g),new Dt(p,1-m)]}};function gp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yr extends Wl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yr(t.radius,t.detail)}}class jl extends we{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],u=1/e,h=new q,d=new Dt,f=new q,g=new q,v=new q;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const M=i+x*u*s,_=Math.sin(M),b=Math.cos(M);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*_,h.y=t[S].y,h.z=t[S].x*b,r.push(h.x,h.y,h.z),d.x=x/e,d.y=S/(t.length-1),a.push(d.x,d.y);const A=c[3*S+0]*_,E=c[3*S+1],y=c[3*S+0]*b;l.push(A,E,y)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const _=M+x*t.length,b=_,S=_+t.length,A=_+t.length+1,E=_+1;o.push(b,S,E),o.push(A,E,S)}this.setIndex(o),this.setAttribute("position",new Xt(r,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jl(t.points,t.segments,t.phiStart,t.phiLength)}}class Yn extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const x=m*d-r;for(let M=0;M<l;M++){const _=M*h-o;g.push(_,-x,0),v.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const M=x+l*m,_=x+l*(m+1),b=x+1+l*(m+1),S=x+1+l*m;f.push(M,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yl extends we{constructor(t=new fr([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(r,2));function l(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;Wn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];Wn.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=Wn.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){const x=f[p];s.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],M=x[0]+h,_=x[1]+h,b=x[2]+h;i.push(M,_,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return vp(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new Yl(i,t.curveSegments)}}function vp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class hs extends we{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const u=[],h=new q,d=new q,f=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const x=[],M=m/i;let _=0;m===0&&r===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const S=b/e;h.x=-t*Math.cos(s+S*o)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(s+S*o)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(S+_,1-M),x.push(l++)}u.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const M=u[m][x+1],_=u[m][x],b=u[m+1][x],S=u[m+1][x+1];(m!==0||r>0)&&f.push(M,_,S),(m!==i-1||c<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zo extends we{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new q,h=new q,d=new q;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*o,p=f/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class br extends we{constructor(t=new yf(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new q,c=new q,l=new Dt;let u=new q;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function v(){for(let M=0;M<e;M++)p(M);p(o===!1?e:0),x(),m()}function p(M){u=t.getPointAt(M/e,u);const _=r.normals[M],b=r.binormals[M];for(let S=0;S<=s;S++){const A=S/s*Math.PI*2,E=Math.sin(A),y=-Math.cos(A);c.x=y*_.x+E*b.x,c.y=y*_.y+E*b.y,c.z=y*_.z+E*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){const b=(s+1)*(M-1)+(_-1),S=(s+1)*M+(_-1),A=(s+1)*M+_,E=(s+1)*(M-1)+_;g.push(b,S,E),g.push(S,A,E)}}function x(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)l.x=M/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new br(new wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class oe extends Do{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cs extends oe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Tf extends Do{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xp extends Do{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const pc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Mp{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const _p=new Mp;class $l{constructor(t){this.manager=t!==void 0?t:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}$l.DEFAULT_MATERIAL_NAME="__DEFAULT";const oo=new WeakMap;class yp extends $l{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=pc.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=oo.get(r);h===void 0&&(h=[],oo.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=ur("img");function c(){u(),e&&e(this);const h=oo.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}oo.delete(this),o.manager.itemEnd(t)}function l(h){u(),s&&s(h),pc.remove(`image:${t}`);const d=oo.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}oo.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pc.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class bp extends $l{constructor(t){super(t)}load(t,e,i,s){const o=new yn,r=new yp(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Zl extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wp extends Zl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const mc=new Ae,Gu=new q,Wu=new q;class Cf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vl,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const qu=new Ae,Wo=new q,gc=new q;class Sp extends Cf{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Wo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Wo),gc.copy(i.position),gc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(gc),i.updateMatrixWorld(),s.makeTranslation(-Wo.x,-Wo.y,-Wo.z),qu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qu,i.coordinateSystem,i.reversedDepth)}}class Ep extends Zl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ia extends kl{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ap extends Cf{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends Zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Ap}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fs extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Cp extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Kl{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xu(n,t,e,i){const s=Rp(i);switch(e){case ef:return n*t;case ps:return n*t/s.components*s.byteLength;case zl:return n*t/s.components*s.byteLength;case La:return n*t*2/s.components*s.byteLength;case Ul:return n*t*2/s.components*s.byteLength;case nf:return n*t*3/s.components*s.byteLength;case an:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case aa:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case la:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:case Xc:return Math.max(n,16)*Math.max(t,8)/4;case Gc:case qc:return Math.max(n,8)*Math.max(t,8)/2;case jc:case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ul:case hl:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rp(n){switch(n){case Ai:case Kh:return{byteLength:1,components:1};case or:case Jh:case Nn:return{byteLength:2,components:1};case Dl:case Il:return{byteLength:2,components:4};case us:case Ll:case ti:return{byteLength:4,components:1};case Qh:case tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);function Rf(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Pp(n){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Rm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,N1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,Q1=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Ip,alphamap_pars_fragment:zp,alphatest_fragment:Up,alphatest_pars_fragment:Fp,aomap_fragment:Np,aomap_pars_fragment:Op,batching_pars_vertex:kp,batching_vertex:Bp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Wp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:$p,color_fragment:Zp,color_pars_fragment:Kp,color_pars_vertex:Jp,color_vertex:Qp,common:tm,cube_uv_reflection_fragment:em,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:om,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:cm,envmap_fragment:lm,envmap_common_pars_fragment:um,envmap_pars_fragment:hm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:wm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:vm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:Mm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:ym,lights_pars_begin:bm,lights_toon_fragment:Sm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Tm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Rm,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Fm,map_fragment:Nm,map_pars_fragment:Om,map_particle_fragment:km,map_particle_pars_fragment:Bm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Gm,morphcolor_vertex:Wm,morphnormal_vertex:qm,morphtarget_pars_vertex:Xm,morphtarget_vertex:jm,normal_fragment_begin:Ym,normal_fragment_maps:$m,normal_pars_fragment:Zm,normal_pars_vertex:Km,normal_vertex:Jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:s1,packing:o1,premultiplied_alpha_fragment:r1,project_vertex:a1,dithering_fragment:c1,dithering_pars_fragment:l1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:d1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:v1,skinning_vertex:x1,skinnormal_vertex:M1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:b1,tonemapping_pars_fragment:w1,transmission_fragment:S1,transmission_pars_fragment:E1,uv_pars_fragment:A1,uv_pars_vertex:T1,uv_vertex:C1,worldpos_vertex:R1,background_vert:P1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:I1,cube_vert:z1,cube_frag:U1,depth_vert:F1,depth_frag:N1,distanceRGBA_vert:O1,distanceRGBA_frag:k1,equirect_vert:B1,equirect_frag:V1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:W1,meshbasic_frag:q1,meshlambert_vert:X1,meshlambert_frag:j1,meshmatcap_vert:Y1,meshmatcap_frag:$1,meshnormal_vert:Z1,meshnormal_frag:K1,meshphong_vert:J1,meshphong_frag:Q1,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:og,shadow_vert:rg,shadow_frag:ag,sprite_vert:cg,sprite_frag:lg},Kt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},bi={basic:{uniforms:Un([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Un([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Un([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Un([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Un([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Un([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Un([Kt.points,Kt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Un([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Un([Kt.common,Kt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Un([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Un([Kt.sprite,Kt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Un([Kt.common,Kt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Un([Kt.lights,Kt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};bi.physical={uniforms:Un([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const $r={r:0,b:0,g:0},Ss=new Xn,ug=new Ae;function hg(n,t,e,i,s,o,r){const a=new Bt(0);let c=o===!0?0:1,l,u,h=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const b=g(M);b===null?m(a,c):b&&b.isColor&&(m(b,1),_=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,_){const b=g(_);b&&(b.isCubeTexture||b.mapping===Pa)?(u===void 0&&(u=new Tt(new Ce(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:wo(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ss.copy(_.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Ss)),u.material.toneMapped=Ie.getTransfer(b.colorSpace)!==Oe,(h!==b||d!==b.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Tt(new Yn(2,2),new Ge({name:"BackgroundMaterial",uniforms:wo(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(b.colorSpace)!==Oe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB($r,mf(n)),i.buffers.color.setClear($r.r,$r.g,$r.b,_,r)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:v,addToRenderList:p,dispose:x}}function fg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let o=s,r=!1;function a(w,T,R,I,F){let P=!1;const z=h(I,R,T);o!==z&&(o=z,l(o.object)),P=f(w,I,R,F),P&&g(w,I,R,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(P||r)&&(r=!1,_(w,T,R,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,T,R){const I=R.wireframe===!0;let F=i[w.id];F===void 0&&(F={},i[w.id]=F);let P=F[T.id];P===void 0&&(P={},F[T.id]=P);let z=P[I];return z===void 0&&(z=d(c()),P[I]=z),z}function d(w){const T=[],R=[],I=[];for(let F=0;F<e;F++)T[F]=0,R[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:I,object:w,attributes:{},index:null}}function f(w,T,R,I){const F=o.attributes,P=T.attributes;let z=0;const L=R.getAttributes();for(const U in L)if(L[U].location>=0){const j=F[U];let Y=P[U];if(Y===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),j===void 0||j.attribute!==Y||Y&&j.data!==Y.data)return!0;z++}return o.attributesNum!==z||o.index!==I}function g(w,T,R,I){const F={},P=T.attributes;let z=0;const L=R.getAttributes();for(const U in L)if(L[U].location>=0){let j=P[U];j===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const Y={};Y.attribute=j,j&&j.data&&(Y.data=j.data),F[U]=Y,z++}o.attributes=F,o.attributesNum=z,o.index=I}function v(){const w=o.newAttributes;for(let T=0,R=w.length;T<R;T++)w[T]=0}function p(w){m(w,0)}function m(w,T){const R=o.newAttributes,I=o.enabledAttributes,F=o.attributeDivisors;R[w]=1,I[w]===0&&(n.enableVertexAttribArray(w),I[w]=1),F[w]!==T&&(n.vertexAttribDivisor(w,T),F[w]=T)}function x(){const w=o.newAttributes,T=o.enabledAttributes;for(let R=0,I=T.length;R<I;R++)T[R]!==w[R]&&(n.disableVertexAttribArray(R),T[R]=0)}function M(w,T,R,I,F,P,z){z===!0?n.vertexAttribIPointer(w,T,R,F,P):n.vertexAttribPointer(w,T,R,I,F,P)}function _(w,T,R,I){v();const F=I.attributes,P=R.getAttributes(),z=T.defaultAttributeValues;for(const L in P){const U=P[L];if(U.location>=0){let O=F[L];if(O===void 0&&(L==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),L==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){const j=O.normalized,Y=O.itemSize,ot=t.get(O);if(ot===void 0)continue;const ft=ot.buffer,Mt=ot.type,nt=ot.bytesPerElement,D=Mt===n.INT||Mt===n.UNSIGNED_INT||O.gpuType===Ll;if(O.isInterleavedBufferAttribute){const k=O.data,W=k.stride,$=O.offset;if(k.isInstancedInterleavedBuffer){for(let Z=0;Z<U.locationSize;Z++)m(U.location+Z,k.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Z=0;Z<U.locationSize;Z++)p(U.location+Z);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Z=0;Z<U.locationSize;Z++)M(U.location+Z,Y/U.locationSize,Mt,j,W*nt,($+Y/U.locationSize*Z)*nt,D)}else{if(O.isInstancedBufferAttribute){for(let k=0;k<U.locationSize;k++)m(U.location+k,O.meshPerAttribute);w.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let k=0;k<U.locationSize;k++)p(U.location+k);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let k=0;k<U.locationSize;k++)M(U.location+k,Y/U.locationSize,Mt,j,Y*nt,Y/U.locationSize*k*nt,D)}}else if(z!==void 0){const j=z[L];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(U.location,j);break;case 3:n.vertexAttrib3fv(U.location,j);break;case 4:n.vertexAttrib4fv(U.location,j);break;default:n.vertexAttrib1fv(U.location,j)}}}}x()}function b(){E();for(const w in i){const T=i[w];for(const R in T){const I=T[R];for(const F in I)u(I[F].object),delete I[F];delete T[R]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;const T=i[w.id];for(const R in T){const I=T[R];for(const F in I)u(I[F].object),delete I[F];delete T[R]}delete i[w.id]}function A(w){for(const T in i){const R=i[T];if(R[w.id]===void 0)continue;const I=R[w.id];for(const F in I)u(I[F].object),delete I[F];delete R[w.id]}}function E(){y(),r=!0,o!==s&&(o=s,l(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function dg(n,t,e){let i;function s(l){i=l}function o(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function r(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,i,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pg(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==an&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const E=A===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ti&&!E)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:S}}function mg(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Qi,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||o&&!p)o?u(null):l();else{const x=o?0:i,M=x*4;let _=m.clippingState||null;c.value=_,_=u(g,d,M,f);for(let b=0;b!==M;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==v;++M,_+=4)r.copy(h[M]).applyMatrix4(x,a),r.normal.toArray(p,_),p[_+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function gg(n){let t=new WeakMap;function e(r,a){return a===_a?r.mapping=_o:a===Vc&&(r.mapping=yo),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===_a||a===Vc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new L0(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const po=4,ju=[.125,.215,.35,.446,.526,.582],Ls=20,vc=new Ia,Yu=new Bt;let xc=null,Mc=0,_c=0,yc=!1;const Rs=(1+Math.sqrt(5))/2,ro=1/Rs,$u=[new q(-Rs,ro,0),new q(Rs,ro,0),new q(-ro,0,Rs),new q(ro,0,Rs),new q(0,Rs,-ro),new q(0,Rs,ro),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],vg=new q;class Zu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=vg}=o;xc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,Mc,_c),this._renderer.xr.enabled=yc,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_o||t.mapping===yo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),Mc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:He,minFilter:He,generateMipmaps:!1,type:Nn,format:an,colorSpace:bo,depthBuffer:!1},s=Ku(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(o)),this._blurMaterial=Mg(o,t,e)}return s}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,vc)}_sceneToCubeUV(t,e,i,s,o){const c=new Vn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Yu),h.toneMapping=as,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new Da({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),p=new Tt(new Ce,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(Yu),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[M],o.y,o.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[M],o.z)):(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[M]));const b=this._cubeSize;Zr(s,_*b,M>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(p,c),h.render(t,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===_o||t.mapping===yo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Tt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Zr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,vc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=$u[(s-o-1)%$u.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Tt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ls-1),v=o/g,p=isFinite(o)?1+Math.floor(u*v):Ls;p>Ls&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ls}`);const m=[];let x=0;for(let A=0;A<Ls;++A){const E=A/v,y=Math.exp(-E*E/2);m.push(y),A===0?x+=y:A<p&&(x+=2*y)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;const _=this._sizeLods[s],b=3*_*(s>M-po?s-M+po:0),S=4*(this._cubeSize-_);Zr(e,b,S,3*_,2*_),c.setRenderTarget(e),c.render(h,vc)}}function xg(n){const t=[],e=[],i=[];let s=n;const o=n-po+1+ju.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-po?c=ju[r-n+po-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let S=0;S<f;S++){const A=S%3*2/3-1,E=S>2?0:-1,y=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];x.set(y,v*g*S),M.set(d,p*g*S);const w=[S,S,S,S,S,S];_.set(w,m*g*S)}const b=new we;b.setAttribute("position",new ln(x,v)),b.setAttribute("uv",new ln(M,p)),b.setAttribute("faceIndex",new ln(_,m)),t.push(b),s>po&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ku(n,t,e){const i=new hi(n,t,e);return i.texture.mapping=Pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mg(n,t,e){const i=new Float32Array(Ls),s=new q(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Ju(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Qu(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function _g(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===_a||c===Vc,u=c===_o||c===yo;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Zu(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Zu(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function yg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bg(n,t,e,i){const s={},o=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],n.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let M=0,_=x.length;M<_;M+=3){const b=x[M+0],S=x[M+1],A=x[M+2];d.push(b,S,S,A,A,b)}}else if(g!==void 0){const x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const b=M+0,S=M+1,A=M+2;d.push(b,S,S,A,A,b)}}else return;const p=new(af(d)?pf:df)(d,1);p.version=v;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function u(h){const d=o.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function wg(n,t,e){let i;function s(d){i=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,f){n.drawElements(i,f,o,d*r),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,o,d*r,g),e.update(f,i,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,i,1)}function h(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,o,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*v[x];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Eg(n,t,e){const i=new WeakMap,s=new ye;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let w=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let b=a.attributes.position.count*_,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const A=new Float32Array(b*S*4*h),E=new cf(A,b,S,h);E.type=ti,E.needsUpdate=!0;const y=_*4;for(let T=0;T<h;T++){const R=m[T],I=x[T],F=M[T],P=b*S*4*T;for(let z=0;z<R.count;z++){const L=z*y;g===!0&&(s.fromBufferAttribute(R,z),A[P+L+0]=s.x,A[P+L+1]=s.y,A[P+L+2]=s.z,A[P+L+3]=0),v===!0&&(s.fromBufferAttribute(I,z),A[P+L+4]=s.x,A[P+L+5]=s.y,A[P+L+6]=s.z,A[P+L+7]=0),p===!0&&(s.fromBufferAttribute(F,z),A[P+L+8]=s.x,A[P+L+9]=s.y,A[P+L+10]=s.z,A[P+L+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new Dt(b,S)},i.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function Ag(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Pf=new yn,th=new Hl(1,1),Lf=new cf,Df=new lf,If=new gf,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),oh=new Float32Array(4);function Uo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=eh[s];if(o===void 0&&(o=new Float32Array(s),eh[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function za(n,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function Pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function Lg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(un(e,i))return;oh.set(i),n.uniformMatrix2fv(this.addr,!1,oh),hn(e,i)}}function Dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(un(e,i))return;sh.set(i),n.uniformMatrix3fv(this.addr,!1,sh),hn(e,i)}}function Ig(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(un(e,i))return;ih.set(i),n.uniformMatrix4fv(this.addr,!1,ih),hn(e,i)}}function zg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function Ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function Og(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function Hg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(th.compareFunction=rf,o=th):o=Pf,e.setTexture2D(t||o,s)}function Gg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Df,s)}function Wg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||If,s)}function qg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lf,s)}function Xg(n){switch(n){case 5126:return Tg;case 35664:return Cg;case 35665:return Rg;case 35666:return Pg;case 35674:return Lg;case 35675:return Dg;case 35676:return Ig;case 5124:case 35670:return zg;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Ng;case 5125:return Og;case 36294:return kg;case 36295:return Bg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return qg}}function jg(n,t){n.uniform1fv(this.addr,t)}function Yg(n,t){const e=Uo(t,this.size,2);n.uniform2fv(this.addr,e)}function $g(n,t){const e=Uo(t,this.size,3);n.uniform3fv(this.addr,e)}function Zg(n,t){const e=Uo(t,this.size,4);n.uniform4fv(this.addr,e)}function Kg(n,t){const e=Uo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jg(n,t){const e=Uo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Qg(n,t){const e=Uo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function t2(n,t){n.uniform1iv(this.addr,t)}function e2(n,t){n.uniform2iv(this.addr,t)}function n2(n,t){n.uniform3iv(this.addr,t)}function i2(n,t){n.uniform4iv(this.addr,t)}function s2(n,t){n.uniform1uiv(this.addr,t)}function o2(n,t){n.uniform2uiv(this.addr,t)}function r2(n,t){n.uniform3uiv(this.addr,t)}function a2(n,t){n.uniform4uiv(this.addr,t)}function c2(n,t,e){const i=this.cache,s=t.length,o=za(e,s);un(i,o)||(n.uniform1iv(this.addr,o),hn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Pf,o[r])}function l2(n,t,e){const i=this.cache,s=t.length,o=za(e,s);un(i,o)||(n.uniform1iv(this.addr,o),hn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Df,o[r])}function u2(n,t,e){const i=this.cache,s=t.length,o=za(e,s);un(i,o)||(n.uniform1iv(this.addr,o),hn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||If,o[r])}function h2(n,t,e){const i=this.cache,s=t.length,o=za(e,s);un(i,o)||(n.uniform1iv(this.addr,o),hn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Lf,o[r])}function f2(n){switch(n){case 5126:return jg;case 35664:return Yg;case 35665:return $g;case 35666:return Zg;case 35674:return Kg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return t2;case 35667:case 35671:return e2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return o2;case 36295:return r2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return l2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return h2}}class d2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}}class p2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f2(e.type)}}class m2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const bc=/(\w+)(\])?(\[|\.)?/g;function rh(n,t){n.seq.push(t),n.map[t.id]=t}function g2(n,t,e){const i=n.name,s=i.length;for(bc.lastIndex=0;;){const o=bc.exec(i),r=bc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){rh(e,l===void 0?new d2(a,n,t):new p2(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new m2(a),rh(e,h)),e=h}}}class ha{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);g2(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function ah(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const v2=37297;let x2=0;function M2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const ch=new xe;function _2(n){Ie._getMatrix(ch,Ie.workingColorSpace,n);const t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case ya:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function lh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+M2(n.getShaderSource(t),a)}else return o}function y2(n,t){const e=_2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b2(n,t){let e;switch(t){case Cd:e="Linear";break;case Rd:e="Reinhard";break;case Pd:e="Cineon";break;case $h:e="ACESFilmic";break;case Dd:e="AgX";break;case Id:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new q;function w2(){Ie.getLuminanceCoefficients(Kr);const n=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function E2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function A2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ko(n){return n!==""}function uh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const T2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(T2,R2)}const C2=new Map;function R2(n,t){let e=ge[t];if(e===void 0){const i=C2.get(t);if(i!==void 0)e=ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}const P2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(n){return n.replace(P2,L2)}function L2(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function dh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function D2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function I2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _o:case yo:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===yo&&(t="ENVMAP_MODE_REFRACTION"),t}function U2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Td:t="ENVMAP_BLENDING_ADD";break}return t}function F2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function N2(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=D2(e),l=I2(e),u=z2(e),h=U2(e),d=F2(e),f=S2(e),g=E2(o),v=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ko).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ko).join(`
`),m.length>0&&(m+=`
`)):(p=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),m=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?ge.tonemapping_pars_fragment:"",e.toneMapping!==as?b2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,y2("linearToOutputTexel",e.outputColorSpace),w2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),r=bl(r),r=uh(r,e),r=hh(r,e),a=bl(a),a=uh(a,e),a=hh(a,e),r=fh(r),a=fh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+p+r,_=x+m+a,b=ah(s,s.VERTEX_SHADER,M),S=ah(s,s.FRAGMENT_SHADER,_);s.attachShader(v,b),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(T){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(S)||"",P=R.trim(),z=I.trim(),L=F.trim();let U=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,S);else{const j=lh(s,b,"vertex"),Y=lh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+P+`
`+j+`
`+Y)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(z===""||L==="")&&(O=!1);O&&(T.diagnostics={runnable:U,programLog:P,vertexShader:{log:z,prefix:p},fragmentShader:{log:L,prefix:m}})}s.deleteShader(b),s.deleteShader(S),E=new ha(s,v),y=A2(s,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,v2)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}let O2=0;class k2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new B2(t),e.set(t,i)),i}}class B2{constructor(t){this.id=O2++,this.code=t,this.usedTimes=0}}function V2(n,t,e,i,s,o,r){const a=new hf,c=new k2,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,T,R,I){const F=R.fog,P=I.geometry,z=y.isMeshStandardMaterial?R.environment:null,L=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),U=L&&L.mapping===Pa?L.image.height:null,O=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=j!==void 0?j.length:0;let ot=0;P.morphAttributes.position!==void 0&&(ot=1),P.morphAttributes.normal!==void 0&&(ot=2),P.morphAttributes.color!==void 0&&(ot=3);let ft,Mt,nt,D;if(O){const re=bi[O];ft=re.vertexShader,Mt=re.fragmentShader}else ft=y.vertexShader,Mt=y.fragmentShader,c.update(y),nt=c.getVertexShaderID(y),D=c.getFragmentShaderID(y);const k=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),$=I.isInstancedMesh===!0,Z=I.isBatchedMesh===!0,et=!!y.map,lt=!!y.matcap,N=!!L,tt=!!y.aoMap,at=!!y.lightMap,it=!!y.bumpMap,ut=!!y.normalMap,Rt=!!y.displacementMap,Et=!!y.emissiveMap,Pt=!!y.metalnessMap,zt=!!y.roughnessMap,Ht=y.anisotropy>0,G=y.clearcoat>0,C=y.dispersion>0,V=y.iridescence>0,X=y.sheen>0,J=y.transmission>0,Q=Ht&&!!y.anisotropyMap,dt=G&&!!y.clearcoatMap,rt=G&&!!y.clearcoatNormalMap,vt=G&&!!y.clearcoatRoughnessMap,wt=V&&!!y.iridescenceMap,ct=V&&!!y.iridescenceThicknessMap,_t=X&&!!y.sheenColorMap,kt=X&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,It=!!y.specularColorMap,se=!!y.specularIntensityMap,H=J&&!!y.transmissionMap,Nt=J&&!!y.thicknessMap,Gt=!!y.gradientMap,Yt=!!y.alphaMap,Ut=y.alphaTest>0,Ct=!!y.alphaHash,te=!!y.extensions;let me=as;y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(me=n.toneMapping);const Ue={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:ft,fragmentShader:Mt,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:D,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Z,batchingColor:Z&&I._colorsTexture!==null,instancing:$,instancingColor:$&&I.instanceColor!==null,instancingMorph:$&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:bo,alphaToCoverage:!!y.alphaToCoverage,map:et,matcap:lt,envMap:N,envMapMode:N&&L.mapping,envMapCubeUVHeight:U,aoMap:tt,lightMap:at,bumpMap:it,normalMap:ut,displacementMap:d&&Rt,emissiveMap:Et,normalMapObjectSpace:ut&&y.normalMapType===Fd,normalMapTangentSpace:ut&&y.normalMapType===of,metalnessMap:Pt,roughnessMap:zt,anisotropy:Ht,anisotropyMap:Q,clearcoat:G,clearcoatMap:dt,clearcoatNormalMap:rt,clearcoatRoughnessMap:vt,dispersion:C,iridescence:V,iridescenceMap:wt,iridescenceThicknessMap:ct,sheen:X,sheenColorMap:_t,sheenRoughnessMap:kt,specularMap:Ft,specularColorMap:It,specularIntensityMap:se,transmission:J,transmissionMap:H,thicknessMap:Nt,gradientMap:Gt,opaque:y.transparent===!1&&y.blending===mo&&y.alphaToCoverage===!1,alphaMap:Yt,alphaTest:Ut,alphaHash:Ct,combine:y.combine,mapUv:et&&v(y.map.channel),aoMapUv:tt&&v(y.aoMap.channel),lightMapUv:at&&v(y.lightMap.channel),bumpMapUv:it&&v(y.bumpMap.channel),normalMapUv:ut&&v(y.normalMap.channel),displacementMapUv:Rt&&v(y.displacementMap.channel),emissiveMapUv:Et&&v(y.emissiveMap.channel),metalnessMapUv:Pt&&v(y.metalnessMap.channel),roughnessMapUv:zt&&v(y.roughnessMap.channel),anisotropyMapUv:Q&&v(y.anisotropyMap.channel),clearcoatMapUv:dt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(y.sheenRoughnessMap.channel),specularMapUv:Ft&&v(y.specularMap.channel),specularColorMapUv:It&&v(y.specularColorMap.channel),specularIntensityMapUv:se&&v(y.specularIntensityMap.channel),transmissionMapUv:H&&v(y.transmissionMap.channel),thicknessMapUv:Nt&&v(y.thicknessMap.channel),alphaMapUv:Yt&&v(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||Ht),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(et||Yt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:W,skinning:I.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ot,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:et&&y.map.isVideoTexture===!0&&Ie.getTransfer(y.map.colorSpace)===Oe,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(y.emissiveMap.colorSpace)===Oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function m(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const T in y.defines)w.push(T),w.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(x(w,y),M(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const w=g[y.type];let T;if(w){const R=bi[w];T=Hs.clone(R.uniforms)}else T=y.uniforms;return T}function b(y,w){let T;for(let R=0,I=u.length;R<I;R++){const F=u[R];if(F.cacheKey===w){T=F,++T.usedTimes;break}}return T===void 0&&(T=new N2(n,w,y,o),u.push(T)),T}function S(y){if(--y.usedTimes===0){const w=u.indexOf(y);u[w]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:E}}function H2(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function G2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ph(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mh(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h,d,f,g,v,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,d,f,g,v,p){const m=r(h,d,f,g,v,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,d,f,g,v,p){const m=r(h,d,f,g,v,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,d){e.length>1&&e.sort(h||G2),i.length>1&&i.sort(d||ph),s.length>1&&s.sort(d||ph)}function u(){for(let h=t,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function W2(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new mh,n.set(i,[r])):s>=o.length?(r=new mh,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function q2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Bt};break;case"SpotLight":e={position:new q,direction:new q,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function X2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let j2=0;function Y2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $2(n){const t=new q2,e=X2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);const s=new q,o=new Ae,r=new Ae;function a(l){let u=0,h=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,M=0,_=0,b=0,S=0,A=0;l.sort(Y2);for(let y=0,w=l.length;y<w;y++){const T=l[y],R=T.color,I=T.intensity,F=T.distance,P=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=R.r*I,h+=R.g*I,d+=R.b*I;else if(T.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(T.sh.coefficients[z],I);A++}else if(T.isDirectionalLight){const z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const L=T.shadow,U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[f]=U,i.directionalShadowMap[f]=P,i.directionalShadowMatrix[f]=T.shadow.matrix,x++}i.directional[f]=z,f++}else if(T.isSpotLight){const z=t.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(R).multiplyScalar(I),z.distance=F,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,i.spot[v]=z;const L=T.shadow;if(T.map&&(i.spotLightMap[b]=T.map,b++,L.updateMatrices(T),T.castShadow&&S++),i.spotLightMatrix[v]=L.matrix,T.castShadow){const U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=P,_++}v++}else if(T.isRectAreaLight){const z=t.get(T);z.color.copy(R).multiplyScalar(I),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),i.rectArea[p]=z,p++}else if(T.isPointLight){const z=t.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){const L=T.shadow,U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=T.shadow.matrix,M++}i.point[g]=z,g++}else if(T.isHemisphereLight){const z=t.get(T);z.skyColor.copy(T.color).multiplyScalar(I),z.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[m]=z,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Kt.LTC_FLOAT_1,i.rectAreaLTC2=Kt.LTC_FLOAT_2):(i.rectAreaLTC1=Kt.LTC_HALF_1,i.rectAreaLTC2=Kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const E=i.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==x||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==b||E.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,E.directionalLength=f,E.pointLength=g,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=x,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=b,E.numLightProbes=A,i.version=j2++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const M=l[m];if(M.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(M.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function gh(n){const t=new $2(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function o(u){e.push(u)}function r(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Z2(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new gh(n),t.set(s,[a])):o>=r.length?(a=new gh(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const K2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`;function Q2(n,t,e){let i=new Vl;const s=new Dt,o=new Dt,r=new ye,a=new Tf({depthPacking:sf}),c=new xp,l={},u=e.maxTextureSize,h={[Ei]:vn,[vn]:Ei,[ze]:ze},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:K2,fragmentShader:J2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let m=this.type;this.render=function(S,A,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const y=n.getRenderTarget(),w=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(rs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=m!==Bi&&this.type===Bi,F=m===Bi&&this.type!==Bi;for(let P=0,z=S.length;P<z;P++){const L=S[P],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const O=U.getFrameExtents();if(s.multiply(O),o.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/O.x),s.x=o.x*O.x,U.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/O.y),s.y=o.y*O.y,U.mapSize.y=o.y)),U.map===null||I===!0||F===!0){const Y=this.type!==Bi?{minFilter:Rn,magFilter:Rn}:{};U.map!==null&&U.map.dispose(),U.map=new hi(s.x,s.y,Y),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const j=U.getViewportCount();for(let Y=0;Y<j;Y++){const ot=U.getViewport(Y);r.set(o.x*ot.x,o.y*ot.y,o.x*ot.z,o.y*ot.w),R.viewport(r),U.updateMatrices(L,Y),i=U.getFrustum(),_(A,E,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===Bi&&x(U,E),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,w,T)};function x(S,A){const E=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hi(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,E,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,E,f,v,null)}function M(S,A,E,y){let w=null;const T=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)w=T;else if(w=E.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const R=w.uuid,I=A.uuid;let F=l[R];F===void 0&&(F={},l[R]=F);let P=F[I];P===void 0&&(P=w.clone(),F[I]=P,A.addEventListener("dispose",b)),w=P}if(w.visible=A.visible,w.wireframe=A.wireframe,y===Bi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const R=n.properties.get(w);R.light=E}return w}function _(S,A,E,y,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Bi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);const I=t.update(S),F=S.material;if(Array.isArray(F)){const P=I.groups;for(let z=0,L=P.length;z<L;z++){const U=P[z],O=F[U.materialIndex];if(O&&O.visible){const j=M(S,O,y,w);S.onBeforeShadow(n,S,A,E,I,j,U),n.renderBufferDirect(E,null,I,j,S,U),S.onAfterShadow(n,S,A,E,I,j,U)}}}else if(F.visible){const P=M(S,F,y,w);S.onBeforeShadow(n,S,A,E,I,P,null),n.renderBufferDirect(E,null,I,P,S,null),S.onAfterShadow(n,S,A,E,I,P,null)}}const R=S.children;for(let I=0,F=R.length;I<F;I++)_(R[I],A,E,y,w)}function b(S){S.target.removeEventListener("dispose",b);for(const E in l){const y=l[E],w=S.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const tv={[zc]:Uc,[Fc]:kc,[Nc]:Bc,[Mo]:Oc,[Uc]:zc,[kc]:Fc,[Bc]:Nc,[Oc]:Mo};function ev(n,t){function e(){let H=!1;const Nt=new ye;let Gt=null;const Yt=new ye(0,0,0,0);return{setMask:function(Ut){Gt!==Ut&&!H&&(n.colorMask(Ut,Ut,Ut,Ut),Gt=Ut)},setLocked:function(Ut){H=Ut},setClear:function(Ut,Ct,te,me,Ue){Ue===!0&&(Ut*=me,Ct*=me,te*=me),Nt.set(Ut,Ct,te,me),Yt.equals(Nt)===!1&&(n.clearColor(Ut,Ct,te,me),Yt.copy(Nt))},reset:function(){H=!1,Gt=null,Yt.set(-1,0,0,0)}}}function i(){let H=!1,Nt=!1,Gt=null,Yt=null,Ut=null;return{setReversed:function(Ct){if(Nt!==Ct){const te=t.get("EXT_clip_control");Ct?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Nt=Ct;const me=Ut;Ut=null,this.setClear(me)}},getReversed:function(){return Nt},setTest:function(Ct){Ct?k(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(Ct){Gt!==Ct&&!H&&(n.depthMask(Ct),Gt=Ct)},setFunc:function(Ct){if(Nt&&(Ct=tv[Ct]),Yt!==Ct){switch(Ct){case zc:n.depthFunc(n.NEVER);break;case Uc:n.depthFunc(n.ALWAYS);break;case Fc:n.depthFunc(n.LESS);break;case Mo:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case Oc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Yt=Ct}},setLocked:function(Ct){H=Ct},setClear:function(Ct){Ut!==Ct&&(Nt&&(Ct=1-Ct),n.clearDepth(Ct),Ut=Ct)},reset:function(){H=!1,Gt=null,Yt=null,Ut=null,Nt=!1}}}function s(){let H=!1,Nt=null,Gt=null,Yt=null,Ut=null,Ct=null,te=null,me=null,Ue=null;return{setTest:function(re){H||(re?k(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(re){Nt!==re&&!H&&(n.stencilMask(re),Nt=re)},setFunc:function(re,Ln,Dn){(Gt!==re||Yt!==Ln||Ut!==Dn)&&(n.stencilFunc(re,Ln,Dn),Gt=re,Yt=Ln,Ut=Dn)},setOp:function(re,Ln,Dn){(Ct!==re||te!==Ln||me!==Dn)&&(n.stencilOp(re,Ln,Dn),Ct=re,te=Ln,me=Dn)},setLocked:function(re){H=re},setClear:function(re){Ue!==re&&(n.clearStencil(re),Ue=re)},reset:function(){H=!1,Nt=null,Gt=null,Yt=null,Ut=null,Ct=null,te=null,me=null,Ue=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,M=null,_=null,b=null,S=null,A=new Bt(0,0,0),E=0,y=!1,w=null,T=null,R=null,I=null,F=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,L=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=L>=2);let O=null,j={};const Y=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),ft=new ye().fromArray(Y),Mt=new ye().fromArray(ot);function nt(H,Nt,Gt,Yt){const Ut=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(H,Ct),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<Gt;te++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,Yt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(Nt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return Ct}const D={};D[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),k(n.DEPTH_TEST),r.setFunc(Mo),it(!1),ut(fu),k(n.CULL_FACE),tt(rs);function k(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function W(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function $(H,Nt){return h[H]!==Nt?(n.bindFramebuffer(H,Nt),h[H]=Nt,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Nt),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Z(H,Nt){let Gt=f,Yt=!1;if(H){Gt=d.get(Nt),Gt===void 0&&(Gt=[],d.set(Nt,Gt));const Ut=H.textures;if(Gt.length!==Ut.length||Gt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,te=Ut.length;Ct<te;Ct++)Gt[Ct]=n.COLOR_ATTACHMENT0+Ct;Gt.length=Ut.length,Yt=!0}}else Gt[0]!==n.BACK&&(Gt[0]=n.BACK,Yt=!0);Yt&&n.drawBuffers(Gt)}function et(H){return g!==H?(n.useProgram(H),g=H,!0):!1}const lt={[Ps]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[ud]:n.FUNC_REVERSE_SUBTRACT};lt[hd]=n.MIN,lt[fd]=n.MAX;const N={[dd]:n.ZERO,[pd]:n.ONE,[md]:n.SRC_COLOR,[Dc]:n.SRC_ALPHA,[yd]:n.SRC_ALPHA_SATURATE,[Md]:n.DST_COLOR,[vd]:n.DST_ALPHA,[gd]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[_d]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[bd]:n.CONSTANT_COLOR,[wd]:n.ONE_MINUS_CONSTANT_COLOR,[Sd]:n.CONSTANT_ALPHA,[Ed]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(H,Nt,Gt,Yt,Ut,Ct,te,me,Ue,re){if(H===rs){v===!0&&(W(n.BLEND),v=!1);return}if(v===!1&&(k(n.BLEND),v=!0),H!==cd){if(H!==p||re!==y){if((m!==Ps||_!==Ps)&&(n.blendEquation(n.FUNC_ADD),m=Ps,_=Ps),re)switch(H){case mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ma:n.blendFunc(n.ONE,n.ONE);break;case du:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ma:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case du:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,M=null,b=null,S=null,A.set(0,0,0),E=0,p=H,y=re}return}Ut=Ut||Nt,Ct=Ct||Gt,te=te||Yt,(Nt!==m||Ut!==_)&&(n.blendEquationSeparate(lt[Nt],lt[Ut]),m=Nt,_=Ut),(Gt!==x||Yt!==M||Ct!==b||te!==S)&&(n.blendFuncSeparate(N[Gt],N[Yt],N[Ct],N[te]),x=Gt,M=Yt,b=Ct,S=te),(me.equals(A)===!1||Ue!==E)&&(n.blendColor(me.r,me.g,me.b,Ue),A.copy(me),E=Ue),p=H,y=!1}function at(H,Nt){H.side===ze?W(n.CULL_FACE):k(n.CULL_FACE);let Gt=H.side===vn;Nt&&(Gt=!Gt),it(Gt),H.blending===mo&&H.transparent===!1?tt(rs):tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);const Yt=H.stencilWrite;a.setTest(Yt),Yt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Et(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(H){w!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),w=H)}function ut(H){H!==rd?(k(n.CULL_FACE),H!==T&&(H===fu?n.cullFace(n.BACK):H===ad?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),T=H}function Rt(H){H!==R&&(z&&n.lineWidth(H),R=H)}function Et(H,Nt,Gt){H?(k(n.POLYGON_OFFSET_FILL),(I!==Nt||F!==Gt)&&(n.polygonOffset(Nt,Gt),I=Nt,F=Gt)):W(n.POLYGON_OFFSET_FILL)}function Pt(H){H?k(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function zt(H){H===void 0&&(H=n.TEXTURE0+P-1),O!==H&&(n.activeTexture(H),O=H)}function Ht(H,Nt,Gt){Gt===void 0&&(O===null?Gt=n.TEXTURE0+P-1:Gt=O);let Yt=j[Gt];Yt===void 0&&(Yt={type:void 0,texture:void 0},j[Gt]=Yt),(Yt.type!==H||Yt.texture!==Nt)&&(O!==Gt&&(n.activeTexture(Gt),O=Gt),n.bindTexture(H,Nt||D[H]),Yt.type=H,Yt.texture=Nt)}function G(){const H=j[O];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(H){ft.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ft.copy(H))}function kt(H){Mt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Mt.copy(H))}function Ft(H,Nt){let Gt=l.get(Nt);Gt===void 0&&(Gt=new WeakMap,l.set(Nt,Gt));let Yt=Gt.get(H);Yt===void 0&&(Yt=n.getUniformBlockIndex(Nt,H.name),Gt.set(H,Yt))}function It(H,Nt){const Yt=l.get(Nt).get(H);c.get(Nt)!==Yt&&(n.uniformBlockBinding(Nt,Yt,H.__bindingPointIndex),c.set(Nt,Yt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},O=null,j={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,M=null,_=null,b=null,S=null,A=new Bt(0,0,0),E=0,y=!1,w=null,T=null,R=null,I=null,F=null,ft.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:k,disable:W,bindFramebuffer:$,drawBuffers:Z,useProgram:et,setBlending:tt,setMaterial:at,setFlipSided:it,setCullFace:ut,setLineWidth:Rt,setPolygonOffset:Et,setScissorTest:Pt,activeTexture:zt,bindTexture:Ht,unbindTexture:G,compressedTexImage2D:C,compressedTexImage3D:V,texImage2D:wt,texImage3D:ct,updateUBOMapping:Ft,uniformBlockBinding:It,texStorage2D:rt,texStorage3D:vt,texSubImage2D:X,texSubImage3D:J,compressedTexSubImage2D:Q,compressedTexSubImage3D:dt,scissor:_t,viewport:kt,reset:se}}function nv(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(G,C){return f?new OffscreenCanvas(G,C):ur("canvas")}function v(G,C,V){let X=1;const J=Ht(G);if((J.width>V||J.height>V)&&(X=V/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const Q=Math.floor(X*J.width),dt=Math.floor(X*J.height);h===void 0&&(h=g(Q,dt));const rt=C?g(Q,dt):h;return rt.width=Q,rt.height=dt,rt.getContext("2d").drawImage(G,0,0,Q,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Q+"x"+dt+")."),rt}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),G;return G}function p(G){return G.generateMipmaps}function m(G){n.generateMipmap(G)}function x(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(G,C,V,X,J=!1){if(G!==null){if(n[G]!==void 0)return n[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Q=C;if(C===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),C===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),C===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),C===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),C===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),C===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),C===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),C===n.RGBA){const dt=J?ya:Ie.getTransfer(X);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=dt===Oe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(G,C){let V;return G?C===null||C===us||C===rr?V=n.DEPTH24_STENCIL8:C===ti?V=n.DEPTH32F_STENCIL8:C===or&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===us||C===rr?V=n.DEPTH_COMPONENT24:C===ti?V=n.DEPTH_COMPONENT32F:C===or&&(V=n.DEPTH_COMPONENT16),V}function b(G,C){return p(G)===!0||G.isFramebufferTexture&&G.minFilter!==Rn&&G.minFilter!==He?Math.log2(Math.max(C.width,C.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?C.mipmaps.length:1}function S(G){const C=G.target;C.removeEventListener("dispose",S),E(C),C.isVideoTexture&&u.delete(C)}function A(G){const C=G.target;C.removeEventListener("dispose",A),w(C)}function E(G){const C=i.get(G);if(C.__webglInit===void 0)return;const V=G.source,X=d.get(V);if(X){const J=X[C.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(G),Object.keys(X).length===0&&d.delete(V)}i.remove(G)}function y(G){const C=i.get(G);n.deleteTexture(C.__webglTexture);const V=G.source,X=d.get(V);delete X[C.__cacheKey],r.memory.textures--}function w(G){const C=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(C.__webglFramebuffer[X]))for(let J=0;J<C.__webglFramebuffer[X].length;J++)n.deleteFramebuffer(C.__webglFramebuffer[X][J]);else n.deleteFramebuffer(C.__webglFramebuffer[X]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[X])}else{if(Array.isArray(C.__webglFramebuffer))for(let X=0;X<C.__webglFramebuffer.length;X++)n.deleteFramebuffer(C.__webglFramebuffer[X]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let X=0;X<C.__webglColorRenderbuffer.length;X++)C.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[X]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const V=G.textures;for(let X=0,J=V.length;X<J;X++){const Q=i.get(V[X]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(V[X])}i.remove(G)}let T=0;function R(){T=0}function I(){const G=T;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),T+=1,G}function F(G){const C=[];return C.push(G.wrapS),C.push(G.wrapT),C.push(G.wrapR||0),C.push(G.magFilter),C.push(G.minFilter),C.push(G.anisotropy),C.push(G.internalFormat),C.push(G.format),C.push(G.type),C.push(G.generateMipmaps),C.push(G.premultiplyAlpha),C.push(G.flipY),C.push(G.unpackAlignment),C.push(G.colorSpace),C.join()}function P(G,C){const V=i.get(G);if(G.isVideoTexture&&Pt(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&V.__version!==G.version){const X=G.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(V,G,C);return}}else G.isExternalTexture&&(V.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+C)}function z(G,C){const V=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&V.__version!==G.version){D(V,G,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+C)}function L(G,C){const V=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&V.__version!==G.version){D(V,G,C);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+C)}function U(G,C){const V=i.get(G);if(G.version>0&&V.__version!==G.version){k(V,G,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+C)}const O={[_n]:n.REPEAT,[zs]:n.CLAMP_TO_EDGE,[Hc]:n.MIRRORED_REPEAT},j={[Rn]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[He]:n.LINEAR,[Ha]:n.LINEAR_MIPMAP_NEAREST,[Gn]:n.LINEAR_MIPMAP_LINEAR},Y={[Nd]:n.NEVER,[Gd]:n.ALWAYS,[Od]:n.LESS,[rf]:n.LEQUAL,[kd]:n.EQUAL,[Hd]:n.GEQUAL,[Bd]:n.GREATER,[Vd]:n.NOTEQUAL};function ot(G,C){if(C.type===ti&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===He||C.magFilter===Ha||C.magFilter===Er||C.magFilter===Gn||C.minFilter===He||C.minFilter===Ha||C.minFilter===Er||C.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,O[C.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,O[C.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,O[C.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,j[C.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,j[C.minFilter]),C.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Rn||C.minFilter!==Er&&C.minFilter!==Gn||C.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ft(G,C){let V=!1;G.__webglInit===void 0&&(G.__webglInit=!0,C.addEventListener("dispose",S));const X=C.source;let J=d.get(X);J===void 0&&(J={},d.set(X,J));const Q=F(C);if(Q!==G.__cacheKey){J[Q]===void 0&&(J[Q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,V=!0),J[Q].usedTimes++;const dt=J[G.__cacheKey];dt!==void 0&&(J[G.__cacheKey].usedTimes--,dt.usedTimes===0&&y(C)),G.__cacheKey=Q,G.__webglTexture=J[Q].texture}return V}function Mt(G,C,V){return Math.floor(Math.floor(G/V)/C)}function nt(G,C,V,X){const Q=G.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,V,X,C.data);else{Q.sort((ct,_t)=>ct.start-_t.start);let dt=0;for(let ct=1;ct<Q.length;ct++){const _t=Q[dt],kt=Q[ct],Ft=_t.start+_t.count,It=Mt(kt.start,C.width,4),se=Mt(_t.start,C.width,4);kt.start<=Ft+1&&It===se&&Mt(kt.start+kt.count-1,C.width,4)===It?_t.count=Math.max(_t.count,kt.start+kt.count-_t.start):(++dt,Q[dt]=kt)}Q.length=dt+1;const rt=n.getParameter(n.UNPACK_ROW_LENGTH),vt=n.getParameter(n.UNPACK_SKIP_PIXELS),wt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ct=0,_t=Q.length;ct<_t;ct++){const kt=Q[ct],Ft=Math.floor(kt.start/4),It=Math.ceil(kt.count/4),se=Ft%C.width,H=Math.floor(Ft/C.width),Nt=It,Gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,se),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,se,H,Nt,Gt,V,X,C.data)}G.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function D(G,C,V){let X=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(X=n.TEXTURE_3D);const J=ft(G,C),Q=C.source;e.bindTexture(X,G.__webglTexture,n.TEXTURE0+V);const dt=i.get(Q);if(Q.version!==dt.__version||J===!0){e.activeTexture(n.TEXTURE0+V);const rt=Ie.getPrimaries(Ie.workingColorSpace),vt=C.colorSpace===es?null:Ie.getPrimaries(C.colorSpace),wt=C.colorSpace===es||rt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ct=v(C.image,!1,s.maxTextureSize);ct=zt(C,ct);const _t=o.convert(C.format,C.colorSpace),kt=o.convert(C.type);let Ft=M(C.internalFormat,_t,kt,C.colorSpace,C.isVideoTexture);ot(X,C);let It;const se=C.mipmaps,H=C.isVideoTexture!==!0,Nt=dt.__version===void 0||J===!0,Gt=Q.dataReady,Yt=b(C,ct);if(C.isDepthTexture)Ft=_(C.format===cr,C.type),Nt&&(H?e.texStorage2D(n.TEXTURE_2D,1,Ft,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Ft,ct.width,ct.height,0,_t,kt,null));else if(C.isDataTexture)if(se.length>0){H&&Nt&&e.texStorage2D(n.TEXTURE_2D,Yt,Ft,se[0].width,se[0].height);for(let Ut=0,Ct=se.length;Ut<Ct;Ut++)It=se[Ut],H?Gt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,It.width,It.height,_t,kt,It.data):e.texImage2D(n.TEXTURE_2D,Ut,Ft,It.width,It.height,0,_t,kt,It.data);C.generateMipmaps=!1}else H?(Nt&&e.texStorage2D(n.TEXTURE_2D,Yt,Ft,ct.width,ct.height),Gt&&nt(C,ct,_t,kt)):e.texImage2D(n.TEXTURE_2D,0,Ft,ct.width,ct.height,0,_t,kt,ct.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){H&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,Ft,se[0].width,se[0].height,ct.depth);for(let Ut=0,Ct=se.length;Ut<Ct;Ut++)if(It=se[Ut],C.format!==an)if(_t!==null)if(H){if(Gt)if(C.layerUpdates.size>0){const te=Xu(It.width,It.height,C.format,C.type);for(const me of C.layerUpdates){const Ue=It.data.subarray(me*te/It.data.BYTES_PER_ELEMENT,(me+1)*te/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,me,It.width,It.height,1,_t,Ue)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,It.width,It.height,ct.depth,_t,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ut,Ft,It.width,It.height,ct.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ut,0,0,0,It.width,It.height,ct.depth,_t,kt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ut,Ft,It.width,It.height,ct.depth,0,_t,kt,It.data)}else{H&&Nt&&e.texStorage2D(n.TEXTURE_2D,Yt,Ft,se[0].width,se[0].height);for(let Ut=0,Ct=se.length;Ut<Ct;Ut++)It=se[Ut],C.format!==an?_t!==null?H?Gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ut,0,0,It.width,It.height,_t,It.data):e.compressedTexImage2D(n.TEXTURE_2D,Ut,Ft,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Gt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,It.width,It.height,_t,kt,It.data):e.texImage2D(n.TEXTURE_2D,Ut,Ft,It.width,It.height,0,_t,kt,It.data)}else if(C.isDataArrayTexture)if(H){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,Ft,ct.width,ct.height,ct.depth),Gt)if(C.layerUpdates.size>0){const Ut=Xu(ct.width,ct.height,C.format,C.type);for(const Ct of C.layerUpdates){const te=ct.data.subarray(Ct*Ut/ct.data.BYTES_PER_ELEMENT,(Ct+1)*Ut/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,ct.width,ct.height,1,_t,kt,te)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,_t,kt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,ct.width,ct.height,ct.depth,0,_t,kt,ct.data);else if(C.isData3DTexture)H?(Nt&&e.texStorage3D(n.TEXTURE_3D,Yt,Ft,ct.width,ct.height,ct.depth),Gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,_t,kt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,ct.width,ct.height,ct.depth,0,_t,kt,ct.data);else if(C.isFramebufferTexture){if(Nt)if(H)e.texStorage2D(n.TEXTURE_2D,Yt,Ft,ct.width,ct.height);else{let Ut=ct.width,Ct=ct.height;for(let te=0;te<Yt;te++)e.texImage2D(n.TEXTURE_2D,te,Ft,Ut,Ct,0,_t,kt,null),Ut>>=1,Ct>>=1}}else if(se.length>0){if(H&&Nt){const Ut=Ht(se[0]);e.texStorage2D(n.TEXTURE_2D,Yt,Ft,Ut.width,Ut.height)}for(let Ut=0,Ct=se.length;Ut<Ct;Ut++)It=se[Ut],H?Gt&&e.texSubImage2D(n.TEXTURE_2D,Ut,0,0,_t,kt,It):e.texImage2D(n.TEXTURE_2D,Ut,Ft,_t,kt,It);C.generateMipmaps=!1}else if(H){if(Nt){const Ut=Ht(ct);e.texStorage2D(n.TEXTURE_2D,Yt,Ft,Ut.width,Ut.height)}Gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,kt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Ft,_t,kt,ct);p(C)&&m(X),dt.__version=Q.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function k(G,C,V){if(C.image.length!==6)return;const X=ft(G,C),J=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+V);const Q=i.get(J);if(J.version!==Q.__version||X===!0){e.activeTexture(n.TEXTURE0+V);const dt=Ie.getPrimaries(Ie.workingColorSpace),rt=C.colorSpace===es?null:Ie.getPrimaries(C.colorSpace),vt=C.colorSpace===es||dt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const wt=C.isCompressedTexture||C.image[0].isCompressedTexture,ct=C.image[0]&&C.image[0].isDataTexture,_t=[];for(let Ct=0;Ct<6;Ct++)!wt&&!ct?_t[Ct]=v(C.image[Ct],!0,s.maxCubemapSize):_t[Ct]=ct?C.image[Ct].image:C.image[Ct],_t[Ct]=zt(C,_t[Ct]);const kt=_t[0],Ft=o.convert(C.format,C.colorSpace),It=o.convert(C.type),se=M(C.internalFormat,Ft,It,C.colorSpace),H=C.isVideoTexture!==!0,Nt=Q.__version===void 0||X===!0,Gt=J.dataReady;let Yt=b(C,kt);ot(n.TEXTURE_CUBE_MAP,C);let Ut;if(wt){H&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,se,kt.width,kt.height);for(let Ct=0;Ct<6;Ct++){Ut=_t[Ct].mipmaps;for(let te=0;te<Ut.length;te++){const me=Ut[te];C.format!==an?Ft!==null?H?Gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,0,0,me.width,me.height,Ft,me.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,se,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,0,0,me.width,me.height,Ft,It,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te,se,me.width,me.height,0,Ft,It,me.data)}}}else{if(Ut=C.mipmaps,H&&Nt){Ut.length>0&&Yt++;const Ct=Ht(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,se,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(ct){H?Gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,_t[Ct].width,_t[Ct].height,Ft,It,_t[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,se,_t[Ct].width,_t[Ct].height,0,Ft,It,_t[Ct].data);for(let te=0;te<Ut.length;te++){const Ue=Ut[te].image[Ct].image;H?Gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,0,0,Ue.width,Ue.height,Ft,It,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,se,Ue.width,Ue.height,0,Ft,It,Ue.data)}}else{H?Gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Ft,It,_t[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,se,Ft,It,_t[Ct]);for(let te=0;te<Ut.length;te++){const me=Ut[te];H?Gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,0,0,Ft,It,me.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,te+1,se,Ft,It,me.image[Ct])}}}p(C)&&m(n.TEXTURE_CUBE_MAP),Q.__version=J.version,C.onUpdate&&C.onUpdate(C)}G.__version=C.version}function W(G,C,V,X,J,Q){const dt=o.convert(V.format,V.colorSpace),rt=o.convert(V.type),vt=M(V.internalFormat,dt,rt,V.colorSpace),wt=i.get(C),ct=i.get(V);if(ct.__renderTarget=C,!wt.__hasExternalTextures){const _t=Math.max(1,C.width>>Q),kt=Math.max(1,C.height>>Q);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,Q,vt,_t,kt,C.depth,0,dt,rt,null):e.texImage2D(J,Q,vt,_t,kt,0,dt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Et(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,J,ct.__webglTexture,0,Rt(C)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,J,ct.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(G,C,V){if(n.bindRenderbuffer(n.RENDERBUFFER,G),C.depthBuffer){const X=C.depthTexture,J=X&&X.isDepthTexture?X.type:null,Q=_(C.stencilBuffer,J),dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=Rt(C);Et(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,Q,C.width,C.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,Q,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Q,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,G)}else{const X=C.textures;for(let J=0;J<X.length;J++){const Q=X[J],dt=o.convert(Q.format,Q.colorSpace),rt=o.convert(Q.type),vt=M(Q.internalFormat,dt,rt,Q.colorSpace),wt=Rt(C);V&&Et(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,vt,C.width,C.height):Et(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,vt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,vt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(G,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(C.depthTexture);X.__renderTarget=C,(!X.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),P(C.depthTexture,0);const J=X.__webglTexture,Q=Rt(C);if(C.depthTexture.format===ar)Et(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(C.depthTexture.format===cr)Et(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function et(G){const C=i.get(G),V=G.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==G.depthTexture){const X=G.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),X){const J=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),C.__depthDisposeCallback=J}C.__boundDepthTexture=X}if(G.depthTexture&&!C.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const X=G.texture.mipmaps;X&&X.length>0?Z(C.__webglFramebuffer[0],G):Z(C.__webglFramebuffer,G)}else if(V){C.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[X]),C.__webglDepthbuffer[X]===void 0)C.__webglDepthbuffer[X]=n.createRenderbuffer(),$(C.__webglDepthbuffer[X],G,!1);else{const J=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}}else{const X=G.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),$(C.__webglDepthbuffer,G,!1);else{const J=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(G,C,V){const X=i.get(G);C!==void 0&&W(X.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&et(G)}function N(G){const C=G.texture,V=i.get(G),X=i.get(C);G.addEventListener("dispose",A);const J=G.textures,Q=G.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=C.version,r.memory.textures++),Q){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(C.mipmaps&&C.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let vt=0;vt<C.mipmaps.length;vt++)V.__webglFramebuffer[rt][vt]=n.createFramebuffer()}else V.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<C.mipmaps.length;rt++)V.__webglFramebuffer[rt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(dt)for(let rt=0,vt=J.length;rt<vt;rt++){const wt=i.get(J[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),r.memory.textures++)}if(G.samples>0&&Et(G)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){const vt=J[rt];V.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[rt]);const wt=o.convert(vt.format,vt.colorSpace),ct=o.convert(vt.type),_t=M(vt.internalFormat,wt,ct,vt.colorSpace,G.isXRRenderTarget===!0),kt=Rt(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,_t,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,V.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),$(V.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),ot(n.TEXTURE_CUBE_MAP,C);for(let rt=0;rt<6;rt++)if(C.mipmaps&&C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)W(V.__webglFramebuffer[rt][vt],G,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt);else W(V.__webglFramebuffer[rt],G,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);p(C)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let rt=0,vt=J.length;rt<vt;rt++){const wt=J[rt],ct=i.get(wt);let _t=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(_t=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,ct.__webglTexture),ot(_t,wt),W(V.__webglFramebuffer,G,wt,n.COLOR_ATTACHMENT0+rt,_t,0),p(wt)&&m(_t)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(rt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,X.__webglTexture),ot(rt,C),C.mipmaps&&C.mipmaps.length>0)for(let vt=0;vt<C.mipmaps.length;vt++)W(V.__webglFramebuffer[vt],G,C,n.COLOR_ATTACHMENT0,rt,vt);else W(V.__webglFramebuffer,G,C,n.COLOR_ATTACHMENT0,rt,0);p(C)&&m(rt),e.unbindTexture()}G.depthBuffer&&et(G)}function tt(G){const C=G.textures;for(let V=0,X=C.length;V<X;V++){const J=C[V];if(p(J)){const Q=x(G),dt=i.get(J).__webglTexture;e.bindTexture(Q,dt),m(Q),e.unbindTexture()}}}const at=[],it=[];function ut(G){if(G.samples>0){if(Et(G)===!1){const C=G.textures,V=G.width,X=G.height;let J=n.COLOR_BUFFER_BIT;const Q=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(G),rt=C.length>1;if(rt)for(let wt=0;wt<C.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);const vt=G.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let wt=0;wt<C.length;wt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[wt]);const ct=i.get(C[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,V,X,0,0,V,X,J,n.NEAREST),c===!0&&(at.length=0,it.length=0,at.push(n.COLOR_ATTACHMENT0+wt),G.depthBuffer&&G.resolveDepthBuffer===!1&&(at.push(Q),it.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,it)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<C.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,dt.__webglColorRenderbuffer[wt]);const ct=i.get(C[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){const C=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Rt(G){return Math.min(s.maxSamples,G.samples)}function Et(G){const C=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Pt(G){const C=r.render.frame;u.get(G)!==C&&(u.set(G,C),G.update())}function zt(G,C){const V=G.colorSpace,X=G.format,J=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||V!==bo&&V!==es&&(Ie.getTransfer(V)===Oe?(X!==an||J!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),C}function Ht(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=lt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Et}function iv(n,t){function e(i,s=es){let o;const r=Ie.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===Dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===Ll)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===ef)return n.ALPHA;if(i===nf)return n.RGB;if(i===an)return n.RGBA;if(i===ar)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===ps)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===La)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===aa||i===ca||i===la||i===ua)if(r===Oe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===aa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===aa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===Wc||i===qc||i===Xc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Gc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jc||i===Yc||i===$c)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===jc||i===Yc)return r===Oe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===$c)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===Kc||i===Jc||i===Qc||i===tl||i===el||i===nl||i===il||i===sl||i===ol||i===rl||i===al||i===cl||i===ll)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Zc)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rl)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===al)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ll)return r===Oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===hl||i===fl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ul)return r===Oe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dl||i===pl||i===ml||i===gl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===dl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`;class rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new vf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ge({vertexShader:sv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class av extends Lo{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new rv,m={},x=e.getContextAttributes();let M=null,_=null;const b=[],S=[],A=new Dt;let E=null;const y=new Vn;y.viewport=new ye;const w=new Vn;w.viewport=new ye;const T=[y,w],R=new Cp;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let k=b[D];return k===void 0&&(k=new lc,b[D]=k),k.getTargetRaySpace()},this.getControllerGrip=function(D){let k=b[D];return k===void 0&&(k=new lc,b[D]=k),k.getGripSpace()},this.getHand=function(D){let k=b[D];return k===void 0&&(k=new lc,b[D]=k),k.getHandSpace()};function P(D){const k=S.indexOf(D.inputSource);if(k===-1)return;const W=b[k];W!==void 0&&(W.update(D.inputSource,D.frame,l||r),W.dispatchEvent({type:D.type,data:D.inputSource}))}function z(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",L);for(let D=0;D<b.length;D++){const k=S[D];k!==null&&(S[D]=null,b[D].disconnect(k))}I=null,F=null,p.reset();for(const D in m)delete m[D];t.setRenderTarget(M),f=null,d=null,h=null,s=null,_=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",z),s.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,$=null,Z=null;x.depth&&(Z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=x.stencil?cr:ar,$=x.stencil?rr:us);const et={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:o};h=this.getBinding(),d=h.createProjectionLayer(et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new hi(d.textureWidth,d.textureHeight,{format:an,type:Ai,depthTexture:new Hl(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const W={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new hi(f.framebufferWidth,f.framebufferHeight,{format:an,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function L(D){for(let k=0;k<D.removed.length;k++){const W=D.removed[k],$=S.indexOf(W);$>=0&&(S[$]=null,b[$].disconnect(W))}for(let k=0;k<D.added.length;k++){const W=D.added[k];let $=S.indexOf(W);if($===-1){for(let et=0;et<b.length;et++)if(et>=S.length){S.push(W),$=et;break}else if(S[et]===null){S[et]=W,$=et;break}if($===-1)break}const Z=b[$];Z&&Z.connect(W)}}const U=new q,O=new q;function j(D,k,W){U.setFromMatrixPosition(k.matrixWorld),O.setFromMatrixPosition(W.matrixWorld);const $=U.distanceTo(O),Z=k.projectionMatrix.elements,et=W.projectionMatrix.elements,lt=Z[14]/(Z[10]-1),N=Z[14]/(Z[10]+1),tt=(Z[9]+1)/Z[5],at=(Z[9]-1)/Z[5],it=(Z[8]-1)/Z[0],ut=(et[8]+1)/et[0],Rt=lt*it,Et=lt*ut,Pt=$/(-it+ut),zt=Pt*-it;if(k.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(zt),D.translateZ(Pt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Z[10]===-1)D.projectionMatrix.copy(k.projectionMatrix),D.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Ht=lt+Pt,G=N+Pt,C=Rt-zt,V=Et+($-zt),X=tt*N/G*Ht,J=at*N/G*Ht;D.projectionMatrix.makePerspective(C,V,X,J,Ht,G),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function Y(D,k){k===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(k.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let k=D.near,W=D.far;p.texture!==null&&(p.depthNear>0&&(k=p.depthNear),p.depthFar>0&&(W=p.depthFar)),R.near=w.near=y.near=k,R.far=w.far=y.far=W,(I!==R.near||F!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,F=R.far),R.layers.mask=D.layers.mask|6,y.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;const $=D.parent,Z=R.cameras;Y(R,$);for(let et=0;et<Z.length;et++)Y(Z[et],$);Z.length===2?j(R,y,w):R.projectionMatrix.copy(y.projectionMatrix),ot(D,R,$)};function ot(D,k,W){W===null?D.matrix.copy(k.matrixWorld):(D.matrix.copy(W.matrixWorld),D.matrix.invert(),D.matrix.multiply(k.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(k.projectionMatrix),D.projectionMatrixInverse.copy(k.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=lr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(D){c=D,d!==null&&(d.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(D){return m[D]};let ft=null;function Mt(D,k){if(u=k.getViewerPose(l||r),g=k,u!==null){const W=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let $=!1;W.length!==R.cameras.length&&(R.cameras.length=0,$=!0);for(let N=0;N<W.length;N++){const tt=W[N];let at=null;if(f!==null)at=f.getViewport(tt);else{const ut=h.getViewSubImage(d,tt);at=ut.viewport,N===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let it=T[N];it===void 0&&(it=new Vn,it.layers.enable(N),it.viewport=new ye,T[N]=it),it.matrix.fromArray(tt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(tt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(at.x,at.y,at.width,at.height),N===0&&(R.matrix.copy(it.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),$===!0&&R.cameras.push(it)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const N=h.getDepthInformation(W[0]);N&&N.isValid&&N.texture&&p.init(N,s.renderState)}if(Z&&Z.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<W.length;N++){const tt=W[N].camera;if(tt){let at=m[tt];at||(at=new vf,m[tt]=at);const it=h.getCameraImage(tt);at.sourceTexture=it}}}}for(let W=0;W<b.length;W++){const $=S[W],Z=b[W];$!==null&&Z!==void 0&&Z.update($,k,l||r)}ft&&ft(D,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}const nt=new Rf;nt.setAnimationLoop(Mt),this.setAnimationLoop=function(D){ft=D},this.dispose=function(){}}}const Es=new Xn,cv=new Ae;function lv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,mf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),u(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),M=x.envMap,_=x.envMapRotation;M&&(p.envMap.value=M,Es.copy(_),Es.x*=-1,Es.y*=-1,Es.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),p.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(Es)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uv(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const _=M.program;i.uniformBlockBinding(x,_)}function l(x,M){let _=s[x.id];_===void 0&&(g(x),_=u(x),s[x.id]=_,x.addEventListener("dispose",p));const b=M.program;i.updateUBOMapping(x,b);const S=t.render.frame;o[x.id]!==S&&(d(x),o[x.id]=S)}function u(x){const M=h();x.__bindingPointIndex=M;const _=n.createBuffer(),b=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function h(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=s[x.id],_=x.uniforms,b=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,A=_.length;S<A;S++){const E=Array.isArray(_[S])?_[S]:[_[S]];for(let y=0,w=E.length;y<w;y++){const T=E[y];if(f(T,S,y,b)===!0){const R=T.__offset,I=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let P=0;P<I.length;P++){const z=I[P],L=v(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,R+F,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,F),F+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,M,_,b){const S=x.value,A=M+"_"+_;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:b[A]=S.clone(),!0;{const E=b[A];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return b[A]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(x){const M=x.uniforms;let _=0;const b=16;for(let A=0,E=M.length;A<E;A++){const y=Array.isArray(M[A])?M[A]:[M[A]];for(let w=0,T=y.length;w<T;w++){const R=y[w],I=Array.isArray(R.value)?R.value:[R.value];for(let F=0,P=I.length;F<P;F++){const z=I[F],L=v(z),U=_%b,O=U%L.boundary,j=U+O;_+=O,j!==0&&b-j<L.storage&&(_+=b-j),R.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=L.storage}}}const S=_%b;return S>0&&(_+=b-S),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){const M=x.target;M.removeEventListener("dispose",p);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const x in s)n.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class hv{constructor(t={}){const{canvas:e=r0(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let b=!1;this._outputColorSpace=Ke;let S=0,A=0,E=null,y=-1,w=null;const T=new ye,R=new ye;let I=null;const F=new Bt(0);let P=0,z=e.width,L=e.height,U=1,O=null,j=null;const Y=new ye(0,0,z,L),ot=new ye(0,0,z,L);let ft=!1;const Mt=new Vl;let nt=!1,D=!1;const k=new Ae,W=new q,$=new ye,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function lt(){return E===null?U:1}let N=i;function tt(B,st){return e.getContext(B,st)}try{const B={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pl}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),N===null){const st="webgl2";if(N=tt(st,B),N===null)throw tt(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let at,it,ut,Rt,Et,Pt,zt,Ht,G,C,V,X,J,Q,dt,rt,vt,wt,ct,_t,kt,Ft,It,se;function H(){at=new yg(N),at.init(),Ft=new iv(N,at),it=new pg(N,at,t,Ft),ut=new ev(N,at),it.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),Rt=new Sg(N),Et=new H2,Pt=new nv(N,at,ut,Et,it,Ft,Rt),zt=new gg(_),Ht=new _g(_),G=new Pp(N),It=new fg(N,G),C=new bg(N,G,Rt,It),V=new Ag(N,C,G,Rt),ct=new Eg(N,it,Pt),rt=new mg(Et),X=new V2(_,zt,Ht,at,it,It,rt),J=new lv(_,Et),Q=new W2,dt=new Z2(at),wt=new hg(_,zt,Ht,ut,V,f,c),vt=new Q2(_,V,it),se=new uv(N,Rt,it,ut),_t=new dg(N,at,Rt),kt=new wg(N,at,Rt),Rt.programs=X.programs,_.capabilities=it,_.extensions=at,_.properties=Et,_.renderLists=Q,_.shadowMap=vt,_.state=ut,_.info=Rt}H();const Nt=new av(_,N);this.xr=Nt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const B=at.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=at.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(B){B!==void 0&&(U=B,this.setSize(z,L,!1))},this.getSize=function(B){return B.set(z,L)},this.setSize=function(B,st,pt=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=B,L=st,e.width=Math.floor(B*U),e.height=Math.floor(st*U),pt===!0&&(e.style.width=B+"px",e.style.height=st+"px"),this.setViewport(0,0,B,st)},this.getDrawingBufferSize=function(B){return B.set(z*U,L*U).floor()},this.setDrawingBufferSize=function(B,st,pt){z=B,L=st,U=pt,e.width=Math.floor(B*pt),e.height=Math.floor(st*pt),this.setViewport(0,0,B,st)},this.getCurrentViewport=function(B){return B.copy(T)},this.getViewport=function(B){return B.copy(Y)},this.setViewport=function(B,st,pt,ht){B.isVector4?Y.set(B.x,B.y,B.z,B.w):Y.set(B,st,pt,ht),ut.viewport(T.copy(Y).multiplyScalar(U).round())},this.getScissor=function(B){return B.copy(ot)},this.setScissor=function(B,st,pt,ht){B.isVector4?ot.set(B.x,B.y,B.z,B.w):ot.set(B,st,pt,ht),ut.scissor(R.copy(ot).multiplyScalar(U).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(B){ut.setScissorTest(ft=B)},this.setOpaqueSort=function(B){O=B},this.setTransparentSort=function(B){j=B},this.getClearColor=function(B){return B.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(B=!0,st=!0,pt=!0){let ht=0;if(B){let K=!1;if(E!==null){const mt=E.texture.format;K=mt===Fl||mt===Ul||mt===zl}if(K){const mt=E.texture.type,St=mt===Ai||mt===us||mt===or||mt===rr||mt===Dl||mt===Il,Vt=wt.getClearColor(),At=wt.getClearAlpha(),Wt=Vt.r,ne=Vt.g,ee=Vt.b;St?(g[0]=Wt,g[1]=ne,g[2]=ee,g[3]=At,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Wt,v[1]=ne,v[2]=ee,v[3]=At,N.clearBufferiv(N.COLOR,0,v))}else ht|=N.COLOR_BUFFER_BIT}st&&(ht|=N.DEPTH_BUFFER_BIT),pt&&(ht|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),wt.dispose(),Q.dispose(),dt.dispose(),Et.dispose(),zt.dispose(),Ht.dispose(),V.dispose(),It.dispose(),se.dispose(),X.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Dn),Nt.removeEventListener("sessionend",qi),On.stop()};function Gt(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Yt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const B=Rt.autoReset,st=vt.enabled,pt=vt.autoUpdate,ht=vt.needsUpdate,K=vt.type;H(),Rt.autoReset=B,vt.enabled=st,vt.autoUpdate=pt,vt.needsUpdate=ht,vt.type=K}function Ut(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ct(B){const st=B.target;st.removeEventListener("dispose",Ct),te(st)}function te(B){me(B),Et.remove(B)}function me(B){const st=Et.get(B).programs;st!==void 0&&(st.forEach(function(pt){X.releaseProgram(pt)}),B.isShaderMaterial&&X.releaseShaderCache(B))}this.renderBufferDirect=function(B,st,pt,ht,K,mt){st===null&&(st=Z);const St=K.isMesh&&K.matrixWorld.determinant()<0,Vt=jt(B,st,pt,ht,K);ut.setMaterial(ht,St);let At=pt.index,Wt=1;if(ht.wireframe===!0){if(At=C.getWireframeAttribute(pt),At===void 0)return;Wt=2}const ne=pt.drawRange,ee=pt.attributes.position;let de=ne.start*Wt,Se=(ne.start+ne.count)*Wt;mt!==null&&(de=Math.max(de,mt.start*Wt),Se=Math.min(Se,(mt.start+mt.count)*Wt)),At!==null?(de=Math.max(de,0),Se=Math.min(Se,At.count)):ee!=null&&(de=Math.max(de,0),Se=Math.min(Se,ee.count));const Le=Se-de;if(Le<0||Le===1/0)return;It.setup(K,ht,Vt,pt,At);let De,Ne=_t;if(At!==null&&(De=G.get(At),Ne=kt,Ne.setIndex(De)),K.isMesh)ht.wireframe===!0?(ut.setLineWidth(ht.wireframeLinewidth*lt()),Ne.setMode(N.LINES)):Ne.setMode(N.TRIANGLES);else if(K.isLine){let ue=ht.linewidth;ue===void 0&&(ue=1),ut.setLineWidth(ue*lt()),K.isLineSegments?Ne.setMode(N.LINES):K.isLineLoop?Ne.setMode(N.LINE_LOOP):Ne.setMode(N.LINE_STRIP)}else K.isPoints?Ne.setMode(N.POINTS):K.isSprite&&Ne.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Ne.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const ue=K._multiDrawStarts,Be=K._multiDrawCounts,Pe=K._multiDrawCount,bn=At?G.get(At).bytesPerElement:1,Pi=Et.get(ht).currentProgram.getUniforms();for(let In=0;In<Pe;In++)Pi.setValue(N,"_gl_DrawID",In),Ne.render(ue[In]/bn,Be[In])}else if(K.isInstancedMesh)Ne.renderInstances(de,Le,K.count);else if(pt.isInstancedBufferGeometry){const ue=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Be=Math.min(pt.instanceCount,ue);Ne.renderInstances(de,Le,Be)}else Ne.render(de,Le)};function Ue(B,st,pt){B.transparent===!0&&B.side===ze&&B.forceSinglePass===!1?(B.side=vn,B.needsUpdate=!0,xt(B,st,pt),B.side=Ei,B.needsUpdate=!0,xt(B,st,pt),B.side=ze):xt(B,st,pt)}this.compile=function(B,st,pt=null){pt===null&&(pt=B),m=dt.get(pt),m.init(st),M.push(m),pt.traverseVisible(function(K){K.isLight&&K.layers.test(st.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),B!==pt&&B.traverseVisible(function(K){K.isLight&&K.layers.test(st.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();const ht=new Set;return B.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const mt=K.material;if(mt)if(Array.isArray(mt))for(let St=0;St<mt.length;St++){const Vt=mt[St];Ue(Vt,pt,K),ht.add(Vt)}else Ue(mt,pt,K),ht.add(mt)}),m=M.pop(),ht},this.compileAsync=function(B,st,pt=null){const ht=this.compile(B,st,pt);return new Promise(K=>{function mt(){if(ht.forEach(function(St){Et.get(St).currentProgram.isReady()&&ht.delete(St)}),ht.size===0){K(B);return}setTimeout(mt,10)}at.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let re=null;function Ln(B){re&&re(B)}function Dn(){On.stop()}function qi(){On.start()}const On=new Rf;On.setAnimationLoop(Ln),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(B){re=B,Nt.setAnimationLoop(B),B===null?On.stop():On.start()},Nt.addEventListener("sessionstart",Dn),Nt.addEventListener("sessionend",qi),this.render=function(B,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(st),st=Nt.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,st,E),m=dt.get(B,M.length),m.init(st),M.push(m),k.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Mt.setFromProjectionMatrix(k,wi,st.reversedDepth),D=this.localClippingEnabled,nt=rt.init(this.clippingPlanes,D),p=Q.get(B,x.length),p.init(),x.push(p),Nt.enabled===!0&&Nt.isPresenting===!0){const mt=_.xr.getDepthSensingMesh();mt!==null&&Ot(mt,st,-1/0,_.sortObjects)}Ot(B,st,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(O,j),et=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,et&&wt.addToRenderList(p,B),this.info.render.frame++,nt===!0&&rt.beginShadows();const pt=m.state.shadowsArray;vt.render(pt,B,st),nt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=p.opaque,K=p.transmissive;if(m.setupLights(),st.isArrayCamera){const mt=st.cameras;if(K.length>0)for(let St=0,Vt=mt.length;St<Vt;St++){const At=mt[St];fe(ht,K,B,At)}et&&wt.render(B);for(let St=0,Vt=mt.length;St<Vt;St++){const At=mt[St];ae(p,B,At,At.viewport)}}else K.length>0&&fe(ht,K,B,st),et&&wt.render(B),ae(p,B,st);E!==null&&A===0&&(Pt.updateMultisampleRenderTarget(E),Pt.updateRenderTargetMipmap(E)),B.isScene===!0&&B.onAfterRender(_,B,st),It.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(m=M[M.length-1],nt===!0&&rt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Ot(B,st,pt,ht){if(B.visible===!1)return;if(B.layers.test(st.layers)){if(B.isGroup)pt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(st);else if(B.isLight)m.pushLight(B),B.castShadow&&m.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||Mt.intersectsSprite(B)){ht&&$.setFromMatrixPosition(B.matrixWorld).applyMatrix4(k);const St=V.update(B),Vt=B.material;Vt.visible&&p.push(B,St,Vt,pt,$.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||Mt.intersectsObject(B))){const St=V.update(B),Vt=B.material;if(ht&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),$.copy(B.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),$.copy(St.boundingSphere.center)),$.applyMatrix4(B.matrixWorld).applyMatrix4(k)),Array.isArray(Vt)){const At=St.groups;for(let Wt=0,ne=At.length;Wt<ne;Wt++){const ee=At[Wt],de=Vt[ee.materialIndex];de&&de.visible&&p.push(B,St,de,pt,$.z,ee)}}else Vt.visible&&p.push(B,St,Vt,pt,$.z,null)}}const mt=B.children;for(let St=0,Vt=mt.length;St<Vt;St++)Ot(mt[St],st,pt,ht)}function ae(B,st,pt,ht){const K=B.opaque,mt=B.transmissive,St=B.transparent;m.setupLightsView(pt),nt===!0&&rt.setGlobalState(_.clippingPlanes,pt),ht&&ut.viewport(T.copy(ht)),K.length>0&&yt(K,st,pt),mt.length>0&&yt(mt,st,pt),St.length>0&&yt(St,st,pt),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function fe(B,st,pt,ht){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ht.id]===void 0&&(m.state.transmissionRenderTarget[ht.id]=new hi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Nn:Ai,minFilter:Gn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const mt=m.state.transmissionRenderTarget[ht.id],St=ht.viewport||T;mt.setSize(St.z*_.transmissionResolutionScale,St.w*_.transmissionResolutionScale);const Vt=_.getRenderTarget(),At=_.getActiveCubeFace(),Wt=_.getActiveMipmapLevel();_.setRenderTarget(mt),_.getClearColor(F),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),et&&wt.render(pt);const ne=_.toneMapping;_.toneMapping=as;const ee=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),m.setupLightsView(ht),nt===!0&&rt.setGlobalState(_.clippingPlanes,ht),yt(B,pt,ht),Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt),at.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Se=0,Le=st.length;Se<Le;Se++){const De=st[Se],Ne=De.object,ue=De.geometry,Be=De.material,Pe=De.group;if(Be.side===ze&&Ne.layers.test(ht.layers)){const bn=Be.side;Be.side=vn,Be.needsUpdate=!0,gt(Ne,pt,ht,ue,Be,Pe),Be.side=bn,Be.needsUpdate=!0,de=!0}}de===!0&&(Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt))}_.setRenderTarget(Vt,At,Wt),_.setClearColor(F,P),ee!==void 0&&(ht.viewport=ee),_.toneMapping=ne}function yt(B,st,pt){const ht=st.isScene===!0?st.overrideMaterial:null;for(let K=0,mt=B.length;K<mt;K++){const St=B[K],Vt=St.object,At=St.geometry,Wt=St.group;let ne=St.material;ne.allowOverride===!0&&ht!==null&&(ne=ht),Vt.layers.test(pt.layers)&&gt(Vt,st,pt,At,ne,Wt)}}function gt(B,st,pt,ht,K,mt){B.onBeforeRender(_,st,pt,ht,K,mt),B.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),K.onBeforeRender(_,st,pt,ht,B,mt),K.transparent===!0&&K.side===ze&&K.forceSinglePass===!1?(K.side=vn,K.needsUpdate=!0,_.renderBufferDirect(pt,st,ht,K,B,mt),K.side=Ei,K.needsUpdate=!0,_.renderBufferDirect(pt,st,ht,K,B,mt),K.side=ze):_.renderBufferDirect(pt,st,ht,K,B,mt),B.onAfterRender(_,st,pt,ht,K,mt)}function xt(B,st,pt){st.isScene!==!0&&(st=Z);const ht=Et.get(B),K=m.state.lights,mt=m.state.shadowsArray,St=K.state.version,Vt=X.getParameters(B,K.state,mt,st,pt),At=X.getProgramCacheKey(Vt);let Wt=ht.programs;ht.environment=B.isMeshStandardMaterial?st.environment:null,ht.fog=st.fog,ht.envMap=(B.isMeshStandardMaterial?Ht:zt).get(B.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&B.envMap===null?st.environmentRotation:B.envMapRotation,Wt===void 0&&(B.addEventListener("dispose",Ct),Wt=new Map,ht.programs=Wt);let ne=Wt.get(At);if(ne!==void 0){if(ht.currentProgram===ne&&ht.lightsStateVersion===St)return $t(B,Vt),ne}else Vt.uniforms=X.getUniforms(B),B.onBeforeCompile(Vt,_),ne=X.acquireProgram(Vt,At),Wt.set(At,ne),ht.uniforms=Vt.uniforms;const ee=ht.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(ee.clippingPlanes=rt.uniform),$t(B,Vt),ht.needsLights=Jt(B),ht.lightsStateVersion=St,ht.needsLights&&(ee.ambientLightColor.value=K.state.ambient,ee.lightProbe.value=K.state.probe,ee.directionalLights.value=K.state.directional,ee.directionalLightShadows.value=K.state.directionalShadow,ee.spotLights.value=K.state.spot,ee.spotLightShadows.value=K.state.spotShadow,ee.rectAreaLights.value=K.state.rectArea,ee.ltc_1.value=K.state.rectAreaLTC1,ee.ltc_2.value=K.state.rectAreaLTC2,ee.pointLights.value=K.state.point,ee.pointLightShadows.value=K.state.pointShadow,ee.hemisphereLights.value=K.state.hemi,ee.directionalShadowMap.value=K.state.directionalShadowMap,ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ee.spotShadowMap.value=K.state.spotShadowMap,ee.spotLightMatrix.value=K.state.spotLightMatrix,ee.spotLightMap.value=K.state.spotLightMap,ee.pointShadowMap.value=K.state.pointShadowMap,ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ht.currentProgram=ne,ht.uniformsList=null,ne}function Zt(B){if(B.uniformsList===null){const st=B.currentProgram.getUniforms();B.uniformsList=ha.seqWithValue(st.seq,B.uniforms)}return B.uniformsList}function $t(B,st){const pt=Et.get(B);pt.outputColorSpace=st.outputColorSpace,pt.batching=st.batching,pt.batchingColor=st.batchingColor,pt.instancing=st.instancing,pt.instancingColor=st.instancingColor,pt.instancingMorph=st.instancingMorph,pt.skinning=st.skinning,pt.morphTargets=st.morphTargets,pt.morphNormals=st.morphNormals,pt.morphColors=st.morphColors,pt.morphTargetsCount=st.morphTargetsCount,pt.numClippingPlanes=st.numClippingPlanes,pt.numIntersection=st.numClipIntersection,pt.vertexAlphas=st.vertexAlphas,pt.vertexTangents=st.vertexTangents,pt.toneMapping=st.toneMapping}function jt(B,st,pt,ht,K){st.isScene!==!0&&(st=Z),Pt.resetTextureUnits();const mt=st.fog,St=ht.isMeshStandardMaterial?st.environment:null,Vt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:bo,At=(ht.isMeshStandardMaterial?Ht:zt).get(ht.envMap||St),Wt=ht.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,ne=!!pt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ee=!!pt.morphAttributes.position,de=!!pt.morphAttributes.normal,Se=!!pt.morphAttributes.color;let Le=as;ht.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Le=_.toneMapping);const De=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Ne=De!==void 0?De.length:0,ue=Et.get(ht),Be=m.state.lights;if(nt===!0&&(D===!0||B!==w)){const Je=B===w&&ht.id===y;rt.setState(ht,B,Je)}let Pe=!1;ht.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==Be.state.version||ue.outputColorSpace!==Vt||K.isBatchedMesh&&ue.batching===!1||!K.isBatchedMesh&&ue.batching===!0||K.isBatchedMesh&&ue.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&ue.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&ue.instancing===!1||!K.isInstancedMesh&&ue.instancing===!0||K.isSkinnedMesh&&ue.skinning===!1||!K.isSkinnedMesh&&ue.skinning===!0||K.isInstancedMesh&&ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ue.instancingMorph===!1&&K.morphTexture!==null||ue.envMap!==At||ht.fog===!0&&ue.fog!==mt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==rt.numPlanes||ue.numIntersection!==rt.numIntersection)||ue.vertexAlphas!==Wt||ue.vertexTangents!==ne||ue.morphTargets!==ee||ue.morphNormals!==de||ue.morphColors!==Se||ue.toneMapping!==Le||ue.morphTargetsCount!==Ne)&&(Pe=!0):(Pe=!0,ue.__version=ht.version);let bn=ue.currentProgram;Pe===!0&&(bn=xt(ht,st,K));let Pi=!1,In=!1,xs=!1;const Ve=bn.getUniforms(),dn=ue.uniforms;if(ut.useProgram(bn.program)&&(Pi=!0,In=!0,xs=!0),ht.id!==y&&(y=ht.id,In=!0),Pi||w!==B){ut.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Ve.setValue(N,"projectionMatrix",B.projectionMatrix),Ve.setValue(N,"viewMatrix",B.matrixWorldInverse);const pn=Ve.map.cameraPosition;pn!==void 0&&pn.setValue(N,W.setFromMatrixPosition(B.matrixWorld)),it.logarithmicDepthBuffer&&Ve.setValue(N,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ve.setValue(N,"isOrthographic",B.isOrthographicCamera===!0),w!==B&&(w=B,In=!0,xs=!0)}if(K.isSkinnedMesh){Ve.setOptional(N,K,"bindMatrix"),Ve.setOptional(N,K,"bindMatrixInverse");const Je=K.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ve.setValue(N,"boneTexture",Je.boneTexture,Pt))}K.isBatchedMesh&&(Ve.setOptional(N,K,"batchingTexture"),Ve.setValue(N,"batchingTexture",K._matricesTexture,Pt),Ve.setOptional(N,K,"batchingIdTexture"),Ve.setValue(N,"batchingIdTexture",K._indirectTexture,Pt),Ve.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&Ve.setValue(N,"batchingColorTexture",K._colorsTexture,Pt));const xn=pt.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ct.update(K,pt,bn),(In||ue.receiveShadow!==K.receiveShadow)&&(ue.receiveShadow=K.receiveShadow,Ve.setValue(N,"receiveShadow",K.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(dn.envMap.value=At,dn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&st.environment!==null&&(dn.envMapIntensity.value=st.environmentIntensity),In&&(Ve.setValue(N,"toneMappingExposure",_.toneMappingExposure),ue.needsLights&&bt(dn,xs),mt&&ht.fog===!0&&J.refreshFogUniforms(dn,mt),J.refreshMaterialUniforms(dn,ht,U,L,m.state.transmissionRenderTarget[B.id]),ha.upload(N,Zt(ue),dn,Pt)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(ha.upload(N,Zt(ue),dn,Pt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ve.setValue(N,"center",K.center),Ve.setValue(N,"modelViewMatrix",K.modelViewMatrix),Ve.setValue(N,"normalMatrix",K.normalMatrix),Ve.setValue(N,"modelMatrix",K.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const Je=ht.uniformsGroups;for(let pn=0,Ms=Je.length;pn<Ms;pn++){const Li=Je[pn];se.update(Li,bn),se.bind(Li,bn)}}return bn}function bt(B,st){B.ambientLightColor.needsUpdate=st,B.lightProbe.needsUpdate=st,B.directionalLights.needsUpdate=st,B.directionalLightShadows.needsUpdate=st,B.pointLights.needsUpdate=st,B.pointLightShadows.needsUpdate=st,B.spotLights.needsUpdate=st,B.spotLightShadows.needsUpdate=st,B.rectAreaLights.needsUpdate=st,B.hemisphereLights.needsUpdate=st}function Jt(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(B,st,pt){const ht=Et.get(B);ht.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Et.get(B.texture).__webglTexture=st,Et.get(B.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:pt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,st){const pt=Et.get(B);pt.__webglFramebuffer=st,pt.__useDefaultFramebuffer=st===void 0};const ce=N.createFramebuffer();this.setRenderTarget=function(B,st=0,pt=0){E=B,S=st,A=pt;let ht=!0,K=null,mt=!1,St=!1;if(B){const At=Et.get(B);if(At.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(N.FRAMEBUFFER,null),ht=!1;else if(At.__webglFramebuffer===void 0)Pt.setupRenderTarget(B);else if(At.__hasExternalTextures)Pt.rebindTextures(B,Et.get(B.texture).__webglTexture,Et.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const ee=B.depthTexture;if(At.__boundDepthTexture!==ee){if(ee!==null&&Et.has(ee)&&(B.width!==ee.image.width||B.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(B)}}const Wt=B.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(St=!0);const ne=Et.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(ne[st])?K=ne[st][pt]:K=ne[st],mt=!0):B.samples>0&&Pt.useMultisampledRTT(B)===!1?K=Et.get(B).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[pt]:K=ne,T.copy(B.viewport),R.copy(B.scissor),I=B.scissorTest}else T.copy(Y).multiplyScalar(U).floor(),R.copy(ot).multiplyScalar(U).floor(),I=ft;if(pt!==0&&(K=ce),ut.bindFramebuffer(N.FRAMEBUFFER,K)&&ht&&ut.drawBuffers(B,K),ut.viewport(T),ut.scissor(R),ut.setScissorTest(I),mt){const At=Et.get(B.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+st,At.__webglTexture,pt)}else if(St){const At=st;for(let Wt=0;Wt<B.textures.length;Wt++){const ne=Et.get(B.textures[Wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Wt,ne.__webglTexture,pt,At)}}else if(B!==null&&pt!==0){const At=Et.get(B.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,pt)}y=-1},this.readRenderTargetPixels=function(B,st,pt,ht,K,mt,St,Vt=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Et.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){ut.bindFramebuffer(N.FRAMEBUFFER,At);try{const Wt=B.textures[Vt],ne=Wt.format,ee=Wt.type;if(!it.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=B.width-ht&&pt>=0&&pt<=B.height-K&&(B.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Vt),N.readPixels(st,pt,ht,K,Ft.convert(ne),Ft.convert(ee),mt))}finally{const Wt=E!==null?Et.get(E).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(B,st,pt,ht,K,mt,St,Vt=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Et.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At)if(st>=0&&st<=B.width-ht&&pt>=0&&pt<=B.height-K){ut.bindFramebuffer(N.FRAMEBUFFER,At);const Wt=B.textures[Vt],ne=Wt.format,ee=Wt.type;if(!it.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,de),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),B.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Vt),N.readPixels(st,pt,ht,K,Ft.convert(ne),Ft.convert(ee),0);const Se=E!==null?Et.get(E).__webglFramebuffer:null;ut.bindFramebuffer(N.FRAMEBUFFER,Se);const Le=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await a0(N,Le,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,de),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.deleteBuffer(de),N.deleteSync(Le),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,st=null,pt=0){const ht=Math.pow(2,-pt),K=Math.floor(B.image.width*ht),mt=Math.floor(B.image.height*ht),St=st!==null?st.x:0,Vt=st!==null?st.y:0;Pt.setTexture2D(B,0),N.copyTexSubImage2D(N.TEXTURE_2D,pt,0,0,St,Vt,K,mt),ut.unbindTexture()};const be=N.createFramebuffer(),ke=N.createFramebuffer();this.copyTextureToTexture=function(B,st,pt=null,ht=null,K=0,mt=null){mt===null&&(K!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=K,K=0):mt=0);let St,Vt,At,Wt,ne,ee,de,Se,Le;const De=B.isCompressedTexture?B.mipmaps[mt]:B.image;if(pt!==null)St=pt.max.x-pt.min.x,Vt=pt.max.y-pt.min.y,At=pt.isBox3?pt.max.z-pt.min.z:1,Wt=pt.min.x,ne=pt.min.y,ee=pt.isBox3?pt.min.z:0;else{const xn=Math.pow(2,-K);St=Math.floor(De.width*xn),Vt=Math.floor(De.height*xn),B.isDataArrayTexture?At=De.depth:B.isData3DTexture?At=Math.floor(De.depth*xn):At=1,Wt=0,ne=0,ee=0}ht!==null?(de=ht.x,Se=ht.y,Le=ht.z):(de=0,Se=0,Le=0);const Ne=Ft.convert(st.format),ue=Ft.convert(st.type);let Be;st.isData3DTexture?(Pt.setTexture3D(st,0),Be=N.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(Pt.setTexture2DArray(st,0),Be=N.TEXTURE_2D_ARRAY):(Pt.setTexture2D(st,0),Be=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,st.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,st.unpackAlignment);const Pe=N.getParameter(N.UNPACK_ROW_LENGTH),bn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Pi=N.getParameter(N.UNPACK_SKIP_PIXELS),In=N.getParameter(N.UNPACK_SKIP_ROWS),xs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,De.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,De.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ee);const Ve=B.isDataArrayTexture||B.isData3DTexture,dn=st.isDataArrayTexture||st.isData3DTexture;if(B.isDepthTexture){const xn=Et.get(B),Je=Et.get(st),pn=Et.get(xn.__renderTarget),Ms=Et.get(Je.__renderTarget);ut.bindFramebuffer(N.READ_FRAMEBUFFER,pn.__webglFramebuffer),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let Li=0;Li<At;Li++)Ve&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,K,ee+Li),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.get(st).__webglTexture,mt,Le+Li)),N.blitFramebuffer(Wt,ne,St,Vt,de,Se,St,Vt,N.DEPTH_BUFFER_BIT,N.NEAREST);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||B.isRenderTargetTexture||Et.has(B)){const xn=Et.get(B),Je=Et.get(st);ut.bindFramebuffer(N.READ_FRAMEBUFFER,be),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,ke);for(let pn=0;pn<At;pn++)Ve?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xn.__webglTexture,K,ee+pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xn.__webglTexture,K),dn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,mt,Le+pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Je.__webglTexture,mt),K!==0?N.blitFramebuffer(Wt,ne,St,Vt,de,Se,St,Vt,N.COLOR_BUFFER_BIT,N.NEAREST):dn?N.copyTexSubImage3D(Be,mt,de,Se,Le+pn,Wt,ne,St,Vt):N.copyTexSubImage2D(Be,mt,de,Se,Wt,ne,St,Vt);ut.bindFramebuffer(N.READ_FRAMEBUFFER,null),ut.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else dn?B.isDataTexture||B.isData3DTexture?N.texSubImage3D(Be,mt,de,Se,Le,St,Vt,At,Ne,ue,De.data):st.isCompressedArrayTexture?N.compressedTexSubImage3D(Be,mt,de,Se,Le,St,Vt,At,Ne,De.data):N.texSubImage3D(Be,mt,de,Se,Le,St,Vt,At,Ne,ue,De):B.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,de,Se,St,Vt,Ne,ue,De.data):B.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,de,Se,De.width,De.height,Ne,De.data):N.texSubImage2D(N.TEXTURE_2D,mt,de,Se,St,Vt,Ne,ue,De);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Pi),N.pixelStorei(N.UNPACK_SKIP_ROWS,In),N.pixelStorei(N.UNPACK_SKIP_IMAGES,xs),mt===0&&st.generateMipmaps&&N.generateMipmap(Be),ut.unbindTexture()},this.initRenderTarget=function(B){Et.get(B).__webglFramebuffer===void 0&&Pt.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Pt.setTextureCube(B,0):B.isData3DTexture?Pt.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Pt.setTexture2DArray(B,0):Pt.setTexture2D(B,0),ut.unbindTexture()},this.resetState=function(){S=0,A=0,E=null,ut.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}const qo=new q;function si(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;qo.copy(t),qo[i]=0,qo.normalize();const l=.5*r/(r+a),u=1-qo.angleTo(n)/c;return Math.sign(qo[e])===1?u*l:a/(r+a)+l+l*(1-u)}class li extends Ce{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new q,l=new q,u=new q(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,v=new q,p=.5/r;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*o,h[m+1]=u.y*Math.sign(c.y)+l.y*o,h[m+2]=u.z*Math.sign(c.z)+l.z*o,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[x+0]=si(v,l,"z","y",o,i),f[x+1]=1-si(v,l,"y","z",o,e);break;case 1:v.set(-1,0,0),f[x+0]=1-si(v,l,"z","y",o,i),f[x+1]=1-si(v,l,"y","z",o,e);break;case 2:v.set(0,1,0),f[x+0]=1-si(v,l,"x","z",o,t),f[x+1]=si(v,l,"z","x",o,i);break;case 3:v.set(0,-1,0),f[x+0]=1-si(v,l,"x","z",o,t),f[x+1]=1-si(v,l,"z","x",o,i);break;case 4:v.set(0,0,1),f[x+0]=1-si(v,l,"x","y",o,t),f[x+1]=1-si(v,l,"y","x",o,e);break;case 5:v.set(0,0,-1),f[x+0]=si(v,l,"x","y",o,t),f[x+1]=1-si(v,l,"y","x",o,e);break}}static fromJSON(t){return new li(t.width,t.height,t.depth,t.segments,t.radius)}}function Ql(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,c=new we;let l=0;for(let u=0;u<n.length;++u){const h=n[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(h)}for(const u in o){const h=vh(o[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<r[u].length;++v)f.push(r[u][v][d]);const g=vh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function vh(n){let t,e,i,s=-1,o=0;for(let l=0;l<n.length;++l){const u=n[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const r=new t(o),a=new ln(r,e,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const v=u.getComponent(d,g);a.setComponent(d+h,g,v)}}else r.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const gr=Math.PI/180,en=n=>[Math.sin(n*gr),-Math.cos(n*gr)],fa=n=>Math.PI/2-n*gr;function fv(n,t,[[e,i],[s,o]]){const r=s-e,a=o-i,c=Math.max(0,Math.min(1,((n-e)*r+(t-i)*a)/(r*r+a*a)));return Math.hypot(n-e-c*r,t-i-c*a)}function Ri(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function dv(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const ao=(n,t,e)=>Math.min(1,Math.max(0,(e-n)/(t-n)));function Eo(n,t,e,i,s=!1){const o=[],r=[],a=[];for(let l=0;l<=e;l++)for(let u=0;u<=t;u++){const h=n(u/t,l/e);o.push(h.x,h.y,h.z),a.push(u/t,l/e)}for(let l=0;l<e;l++)for(let u=0;u<t;u++){const h=l*(t+1)+u,d=h+1,f=h+t+1,g=f+1;r.push(h,d,g,h,g,f)}const c=new we;if(c.setAttribute("position",new Xt(o,3)),s&&c.setAttribute("uv",new Xt(a,2)),c.setIndex(r),c.computeVertexNormals(),i){const[l,u,h]=i,d=Math.round(u*e)*(t+1)+Math.round(l*t);if(new q().fromBufferAttribute(c.attributes.normal,d).dot(h)<0){for(let g=0;g<r.length;g+=3)[r[g+1],r[g+2]]=[r[g+2],r[g+1]];c.setIndex(r),c.computeVertexNormals()}}return c}function tu(n,t,e=6,i=!1,s=4){const o=new xi(n,i,"centripetal");return new br(o,Math.max(2,n.length*s),t,e,i)}function rn(n,t,e,i=8){const s=new q().subVectors(t,n),o=new $e(e,e,s.length(),i);return o.translate(0,s.length()/2,0),o.applyQuaternion(new ei().setFromUnitVectors(new q(0,1,0),s.normalize())),o.translate(n.x,n.y,n.z),o}function pv(n){let t=0;return n.traverse(e=>{if(!e.isMesh||!e.geometry)return;const i=e.geometry,s=(i.index?i.index.count:i.attributes.position.count)/3;t+=s*(e.isInstancedMesh?e.count:i.isInstancedBufferGeometry?i.instanceCount:1)}),Math.round(t)}const Ye=(n,t,e)=>new q(n,t,e),Jr=n=>n.isVector3?n:Ye(...n);function mv(){const e=new Uint16Array(524288),i=Ri(1083),s=Io.toHalfFloat,o=new Bt;for(let a=0;a<512;a++){const c=2*Math.PI*a/512,l=.072+.068*Math.cos(c*18)+.032*Math.sin(41*c)+.017*Math.cos(23*c)+.018*i();for(let u=0;u<256;u++){const h=Math.sin(Math.PI*(u/256-.5));if(h>l+.019*i()){const f=1-Fe.smoothstep(h,.07,.9),g=Math.max(0,Math.sin(17*h+1.36*Math.cos(c*11))+.49*Math.sin(c*19-h*23)-.4);o.setRGB(.42+.94*f+g,.66+.85*f+g,1+.68*f+g)}else if(h<-.06)o.setRGB(.135,.12,.104).multiplyScalar(.73+.33*-h);else{const f=Math.cos(c*57)>.3&&h>.007&&h<.046;o.setRGB(.06,.069,.055).multiplyScalar(f?5:.41+.68*i())}const d=4*(a+u*512);e[d]=s(o.r),e[d+1]=s(o.g),e[d+2]=s(o.b),e[d+3]=s(1)}}const r=new jn(e,512,256,an,Nn);return r.mapping=_a,r.magFilter=r.minFilter=He,r.needsUpdate=!0,r}let gv;function vv(n,t){const e=new Set;return n.traverse(i=>{const s=i.material;!s?.isMeshStandardMaterial||s.roughness>.58||e.has(s)||t&&s.roughness>.24||(s.envMap=gv??=mv(),e.add(s))}),i=>{const s=Math.min(1,.32*i.sunColor.g+.55*i.skyLight.g);for(const o of e)o.envMapIntensity=(o.userData.gloss??.44)*s}}const xv={body:[.246,.19,.68],lens:[.12,.36,.78],chrome:[.23,.76,.76],rubber:[.74,.04,0],trim:[.41,.135,.34],glass:[.083,.32,1.02]},wc=new Map;function Mv(n){if(!wc.has(n)){const[t,e,i]=xv[n],s=new oe({roughness:t,metalness:e,vertexColors:!0,side:ze});s.userData.gloss=i,wc.set(n,s)}return wc.get(n)}function vr(){const n=new Map;function t(a,c,l="trim",u,h){if(h&&a.applyMatrix4(new Ae().makeRotationFromEuler(new Xn(...h))),u&&a.translate(...u),!a.index){const v=a.attributes.position.count;a.setIndex(Array.from({length:v},(p,m)=>m))}a.deleteAttribute("uv"),a.clearGroups();const d=a.attributes.position.count,f=new Bt(c),g=new Float32Array(3*d);for(let v=0;v<d;v++)f.toArray(g,3*v);return a.setAttribute("color",new ln(g,3)),n.has(l)||n.set(l,[]),n.get(l).push(a),a}function e(a,c,l,u,h=0,d){const f=h>0?new li(...c,2,h):new Ce(...c);return t(f,l,u,a,d)}function i(a,c,l,u,h,d=12){a=Jr(a),c=Jr(c);const f=c.clone().sub(a),g=new $e(l,l,f.length(),d);return g.applyQuaternion(new ei().setFromUnitVectors(Ye(0,1,0),f.normalize())),t(g,u,h,a.clone().lerp(c,.5).toArray())}function s(a,c,l,u,h=5,d=!1){return t(tu(a.map(Jr),c,h,d,2),l,u)}function o(a,c,l,u,h,d){return t(Eo(a,c,l,[.5,.5,Jr(u)]),h,d)}function r(a){const c=new Re;c.name=a;for(const[l,u]of n){const h=new Tt(Ql(u),Mv(l));h.name=l,c.add(h)}return n.clear(),c}return{add:t,box:e,cylinder:i,line:s,grid:o,finish:r}}const _v=new Ia(-1,1,1,-1,0,1);class yv extends we{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const bv=new yv;class wv{constructor(t){this._mesh=new Tt(bv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_v)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const Sv=`
  varying vec2 coord;
  void main() {
    coord = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }`,zf=`
  varying vec2 coord;
  uniform sampler2D distanceMap, sceneMap;
  uniform vec2 angle, pixel;
  uniform float farLog;
  float eyeZ(vec2 uv) {return exp2(texture2D(distanceMap, uv).r * farLog) - 1.;}
  vec3 positionAt(vec2 uv) {
    // Centrer les trois relevés sur les texels de pleine résolution. Entre deux
    // texels, les arrondis opposés créeraient un faux relief sur l'eau calme.
    uv = (floor(uv / pixel) + .5) * pixel;
    return vec3((uv - .5) * angle, -1.) * eyeZ(uv);
  }
`,Ev=zf+`
  vec3 gradient(vec3 p, vec2 delta) {
    vec2 center = (floor(coord / pixel) + .5) * pixel;
    vec3 a = positionAt(center + delta) - p;
    vec3 b = p - positionAt(center - delta);
    return abs(a.z) < abs(b.z) ? a : b;
  }
  float occlusion(vec3 p) {
    float z = -p.z;
    if(z > 65. || z < .1) return 0.;
    vec3 N = normalize(cross(gradient(p, vec2(pixel.x,0.)), gradient(p,vec2(0.,pixel.y))));
    float radius = min(.91, .29 + z * .024);
    float phi = 6.283185 * fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))));
    vec2 ray = vec2(cos(phi), sin(phi));
    float sum = 0.;
    for(int k = 0; k < 18; k++) {
      float t = (float(k) + .8) / 18.;
      vec2 uv = coord + ray * max(vec2(1.7)*pixel, radius * t * t / (z * angle));
      vec3 v = positionAt(uv) - p;
      float r2 = dot(v,v);
      float horizon = dot(N,v) * inversesqrt(.000012 + r2);
      sum += max(0., horizon - .108) * max(0., 1. - r2 / (radius*radius));
      ray = mat2(-.73737,.67549,-.67549,-.73737) * ray;
    }
    return min(.69, sum * (3.15/18.)) * (1.-smoothstep(27.,65.,z));
  }
  void main() {
    vec3 p = positionAt(coord);
    gl_FragColor = vec4(occlusion(p), -p.z, 0., 1.);
  }`,Av=`
  varying vec2 coord;
  uniform sampler2D source;
  uniform float gain;
  uniform vec2 stepUV;
  vec3 sampleLight(vec2 uv) {
    vec3 c = max(vec3(0.),texture2D(source,uv).rgb);
    if (gain == 0.) return c;
    float peak = max(c.r,max(c.g,c.b)) * gain;
    return min(c,vec3(16.)) * smoothstep(.83,2.4,peak);
  }
  void main() {
    vec3 c = .227027 * sampleLight(coord);
    for(int k = -1; k <= 1; k+=2) {
      c += .316216 * sampleLight(coord + stepUV*(1.384615*float(k)));
      c += .070270 * sampleLight(coord + stepUV*(3.230769*float(k)));
    }
    gl_FragColor = vec4(c,1.);
  }`,Tv=zf+`
  uniform sampler2D contacts, glowMap;
  uniform vec2 smallPixel;
  float filterAO() {
    float z = eyeZ(coord);
    if(z > 65.) return 0.;
    vec2 base = floor(coord / smallPixel - .5) + .5;
    float value = 0., total = .00001;
    for(int i = -1; i <= 2; i++) for(int j = -1; j <= 2; j++) {
      vec2 q = (base + vec2(float(i),float(j))) * smallPixel;
      vec2 a = texture2D(contacts,q).rg;
      vec2 d = (coord - q) / smallPixel;
      float dz = (a.g - z) / (.041 + .011 * z);
      float weight = exp2(-dot(d,d)*.58 - dz*dz);
      total += weight;
      value += a.r * weight;
    }
    return value / total;
  }
  void main() {
    vec3 c = texture2D(sceneMap,coord).rgb;
    float ao = filterAO();
    c *= 1. - vec3(1.,.98,.92) * ao;
    c += texture2D(glowMap,coord).rgb * .044;
    vec2 lens = (coord - .5);
    c *= 1. - .27 * dot(lens,lens);
    gl_FragColor = vec4(max(c,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Cv(n,t,e){if(e||!n.extensions.has("EXT_color_buffer_float"))return{render:p=>n.render(p,t),resize(){}};const i=new hi(1,1,{type:Nn,samples:4,depthTexture:new Hl(1,1,us)}),s=(p=an,m=He)=>new hi(1,1,{type:Nn,format:p,depthBuffer:!1,minFilter:m,magFilter:m}),o=s(La,Rn),r=s(),a=s(),c={distanceMap:{value:i.depthTexture},sceneMap:{value:i.texture},contacts:{value:o.texture},glowMap:{value:a.texture},pixel:{value:new Dt},smallPixel:{value:new Dt},angle:{value:new Dt},farLog:{value:Math.log2(t.far+1)},source:{value:i.texture},stepUV:{value:new Dt},gain:{value:1}},l=p=>new wv(new Ge({uniforms:c,vertexShader:Sv,fragmentShader:p,depthTest:!1,depthWrite:!1})),u=l(Ev),h=l(Av),d=l(Tv);function f(p,m){i.setSize(p,m),o.setSize(Math.ceil(p/2),Math.ceil(m/2)),r.setSize(Math.ceil(p/4),Math.ceil(m/4)),a.setSize(r.width,r.height),c.pixel.value.set(1/p,1/m),c.smallPixel.value.set(1/o.width,1/o.height)}const g=n.getDrawingBufferSize(new Dt);f(g.x,g.y);function v(p){const m=t.projectionMatrix.elements;c.angle.value.set(2/m[0],2/m[5]),n.setRenderTarget(i),n.render(p,t),n.setRenderTarget(o),u.render(n),c.source.value=i.texture,c.gain.value=n.toneMappingExposure,c.stepUV.value.set(1/r.width,0),n.setRenderTarget(r),h.render(n),c.source.value=r.texture,c.gain.value=0,c.stepUV.value.set(0,1/r.height),n.setRenderTarget(a),h.render(n),n.setRenderTarget(null),d.render(n)}return{render:v,resize:f}}const da=n=>new URL(`data/${n}`,document.baseURI).href;async function Rv(n,t,e){const i=await fetch(da(n));if(!i.ok)throw Error(`Impossible de charger ${n}`);const s=new Uint16Array(await i.arrayBuffer()),o=new Float32Array(s.length),r=e.heightBase-e.waterLevel;for(let a=0;a<s.length;a++)o[a]=r+s[a]*e.heightScale;return{...t,y:o}}function Qr(n,t,e,i=!1){const s=(t-n.x0)/n.cell-.5,o=(e-n.z0)/n.cell-.5;if(s<0||o<0||s>n.w-1||o>n.h-1)return null;const r=Math.min(n.w-2,Math.floor(s)),a=Math.min(n.h-2,Math.floor(o)),c=s-r,l=o-a,u=r+a*n.w,h=n.y[u],d=n.y[u+1],f=n.y[u+n.w],g=n.y[u+n.w+1];return i?c+l<=1?h+(d-h)*c+(f-h)*l:g+(f-g)*(1-c)+(d-g)*(1-l):(h*(1-c)+d*c)*(1-l)+(f*(1-c)+g*c)*l}async function Pv(n){const t=await(await fetch(da("lake.json"))).json();n?.(.1,"Relief IGN du lac");const[e,i,s]=await Promise.all(["lake","near","far"].map(l=>Rv(`${l}_dem.bin`,t.levels[l],t)));n?.(.2,"Bâtiments de la BD TOPO");const o=await(await fetch(da("buildings.json"))).json(),r={lake:e,near:i,far:s},a=(l,u)=>Qr(e,l,u)??Qr(i,l,u)??Qr(s,l,u)??40;return{meta:t,levels:r,buildings:o,heightAt:a,groundAt:(l,u)=>Qr(e,l,u,!0)??a(l,u),url:da}}function Lv(n){const t=n?512:1024,e=Ri(5722),i=new Float32Array(t*t*4);for(let r=8,a=.235;r<=t;r*=2,a*=.817){const c=Float32Array.from({length:2*r*r},()=>2*e()-1),l=r-1;for(let u=0;u<t;u++){const h=u*r/t,d=Math.floor(h),f=h-d,g=f*f*(3-2*f);for(let v=0;v<t;v++){const p=v*r/t,m=Math.floor(p),x=p-m,M=x*x*(3-2*x),_=4*(v+u*t),b=2*m,S=2*(m+1&l),A=2*d*r,E=2*(d+1&l)*r;for(let y=0;y<2;y++){const w=c[A+b+y]*(1-M)+c[A+S+y]*M,T=c[E+b+y]*(1-M)+c[E+S+y]*M,R=w*(1-g)+T*g;i[_+y]+=a*R,r>32&&(i[_+2]+=a*(.442-Math.abs(R)))}}}}const s=new Uint8ClampedArray(i.length);for(let r=0;r<s.length;r+=4){const a=e();s[r]=127.5+i[r]*243,s[r+1]=127.5+i[r+1]*263,s[r+2]=122+i[r+2]*470+97*(a-.5),s[r+3]=e()<.061?255*a:0}const o=new jn(new Uint8Array(s.buffer),t,t);return o.wrapS=o.wrapT=_n,o.generateMipmaps=!0,o.magFilter=He,o.minFilter=Gn,o.anisotropy=4,o.needsUpdate=!0,o}const Dv=`
  uniform sampler2D soilMap;
  // Distance aux cassures d'une cellule, grain et galbe d'une pierre.
  vec3 clasts(vec2 p, vec3 grain) {
    vec2 uv=vec2(1.13,.834)*p+grain.gb*.321;
    vec2 cell=floor(uv), f=fract(uv);
    float closest=9., nextDist=10., tint=0.;
    for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
      vec2 o=vec2(float(i),float(j)), id=cell+o;
      vec2 c=vec2(th(id),th(id+17.))*.932+.034+o-f;
      float d=dot(c,c)*(.75+.34*th(id+5.));
      if(d<closest){
        nextDist=closest; closest=d; tint=th(id+3.1);
      }else nextDist=min(nextDist,d);
    }
    float joint = sqrt(nextDist)-sqrt(closest);
    float silhouette = smoothstep(.015,.103,joint-.041*grain.g);
    float height = (.63+.51*tint)*(.48+.48*sqrt(max(0.,1.-closest*1.6)))*silhouette;
    return vec3(silhouette,tint,height);
  }
  vec3 surfaceBump(vec3 N, vec3 P, float h){
    vec3 a=dFdx(P), b=dFdy(P);
    vec3 r1=cross(b,N),r2=cross(N,a);
    float det=dot(a,r1);
    vec3 grad=dFdx(h)*r1+dFdy(h)*r2;
    return normalize(max(abs(det),.00000000001)*N-sign(det)*grad);
  }
`;function Sc(n){const t=new yr(1,0),e=t.attributes.position,i=[];for(let s=0;s<e.count;s++){const o=e.getX(s),r=e.getY(s),a=e.getZ(s),c=1+.205*Math.sin(47*o+97*r+67*a+n);e.setXYZ(s,c*o,(.79+.21*c)*r,c*a);const l=.52+.56*r+.12*c;i.push(l,l,l*.95)}return t.setAttribute("color",new Xt(i,3)),t.computeVertexNormals(),t}function Iv(n,t,e){const i=Ri(885),s=n.groundAt??n.heightAt,o=new Re;o.name="grèves";const r=[Sc(1),Sc(93),Sc(117)],a=new oe({roughness:.86,vertexColors:!0}),c=new oe({roughness:.91,vertexColors:!0,side:ze}),l=new Ae,u=new Xn,h=new ei,d=new q,f=new q,g=[9402212,9733231,11836288,6841440,7891029,11774364,8878962,8616052,6116681,12627356].map(m=>new Bt(m)),v=new Bt;function p(m,x,M,_,b,S,A,E=1){const y=[[],[],[]],w=[],T=[];for(let F=0;F<Math.round(b*(t?.37:1));F++){const P=2*Math.PI*i(),z=Math.sqrt(i()),L=m+Math.cos(P)*z*M,U=x+Math.sin(P)*z*_,O=s(L,U);if(O<-.048||!A(L,U,O,z))continue;const j=i(),Y=E*(.009+.044*j**3)*(.56+i()*.91),ot=Y*(.45+i()*.54),ft=ot*(.5+.55*i()),Mt=g[Math.floor(i()*g.length)],nt=.46+.54*Fe.smoothstep(O,0,.224);v.copy(Mt).multiplyScalar((.57+.94*i())*nt),u.set((i()-.5)*.8,i()*Math.PI,(i()-.5)*.8,"YXZ"),d.set(L,O+.12*ft,U),f.set(Y,ft,ot),l.compose(d,h.setFromEuler(u),f),y[F%3].push([l.clone(),v.clone()])}y.forEach((F,P)=>{if(!F.length)return;const z=new Si(r[P],a,F.length);F.forEach(([L,U],O)=>{z.setMatrixAt(O,L),z.setColorAt(O,U)}),z.receiveShadow=!0,z.userData.noCast=!0,o.add(z)});for(let F=0;F<S*(t?.42:1);F++){const P=i()*2*Math.PI,z=Math.sqrt(i()),L=m+M*z*Math.cos(P),U=x+_*z*Math.sin(P);if(s(L,U)<.016)continue;const j=i()<.17,Y=(j?.334:.175)*(.141+i()**1.79),ot=j?.0054:.0027,ft=i()*Math.PI+1.6*Math.sin(L*3+U),Mt=Math.cos(ft),nt=Math.sin(ft),D=(i()-.5)*Y*.159;v.set(j?5849387:i()<.56?11770214:9467207).multiplyScalar(.38+i());const k=(W,$)=>{const Z=L+Y*W*Mt+(D*Math.sin(W*Math.PI)+ot*$)*nt,et=U+Y*W*nt-(D*Math.sin(W*Math.PI)+ot*$)*Mt;w.push(Z,s(Z,et)+.004+.007*Math.sin(W*Math.PI),et),T.push(v.r,v.g,v.b)};for(let W=0;W<3;W++){const $=W/3,Z=(W+1)/3;k($,1),k(Z,1),k($,-1),k($,-1),k(Z,1),k(Z,-1)}}if(!w.length)return;const R=new we;R.setAttribute("position",new Xt(w,3)),R.setAttribute("color",new Xt(T,3)),R.computeVertexNormals();const I=new Tt(R,c);I.userData.noCast=!0,o.add(I)}return p(-699.58,-259.92,2.38,1.94,12500,1790,(m,x,M,_)=>i()>_**3*.83),p(-697.7,-257.86,3.669,3.73,1734,3704,()=>!0,.652),p(-367.39,293.03,4.52,4.144,3641,1932,()=>!0,.711),p(-556.5,254.4,4.28,3.54,1046,1174,()=>!0,.757),p(-653.6,-348.52,5.417,4.79,3634,1815,(m,x)=>e(m,x)<2.79),p(-689.84,-267.44,6.51,9.52,11733,0,(m,x)=>e(m,x)<1.17+.28*i(),1.183),o}const xh=["lake","near","far"],pa=[{x:-698.6,z:-258.6,r:6.5,p:1},{x:-367.6,z:297.2,r:7,p:0},{x:-699.4,z:-259.9,r:1.9,p:2},{x:-556.3,z:254.1,r:2.45,p:1.38}];function zv(n,t,e=0){for(const i of pa)if(Math.hypot(n-i.x,t-i.z)<i.r*.82+e)return!0;return!1}const ho=[[-680,-307,-693,-261.4,3.5],[-694,-293,-701,-263,9.47],[-666,-335,-654,-315,6.7]];function Uv(n,t){for(const[e,i,s,o,r]of ho){const a=s-e,c=o-i,l=Math.max(0,Math.min(1,((n-e)*a+(t-i)*c)/(a*a+c*c)));if(Math.hypot(n-e-l*a,t-i-l*c)<r)return!0}return!1}function Fv(n,t){const e=(i,s,o)=>{const r=Math.min(1,Math.max(0,(o-i)/(s-i)));return r*r*(3-2*r)};return Math.min(1,e(-590,-620,n)+e(180,140,Math.hypot(n-790,t-470)))}function Nv(n,t,e,i){const s=Math.floor((n.w-1)/t)+1,o=Math.floor((n.h-1)/t)+1,r=e?2*(s+o):0,a=new Float32Array((s*o+r)*3),c=new Float32Array((s*o+r)*2),l=n.x1-n.x0,u=n.z1-n.z0;let h=0;const d=(m,x,M)=>{const _=n.x0+(m+.5)*n.cell,b=n.z0+(x+.5)*n.cell;return a[h*3]=_,a[h*3+1]=n.y[m+x*n.w]-M,a[h*3+2]=b,c[h*2]=(_-n.x0)/l,c[h*2+1]=1-(b-n.z0)/u,h++};for(let m=0;m<o;m++)for(let x=0;x<s;x++)d(x*t,m*t,0);const f=new Uint32Array((s-1)*(o-1)*6+r*6);let g=0;const v=(...m)=>{for(const x of m)f[g++]=x};for(let m=0;m<o-1;m++)for(let x=0;x<s-1;x++){const M=x+m*s,_=M+1,b=M+s,S=b+1;i&&a[M*3]>i.x0+i.cell&&a[S*3]<i.x1-i.cell&&a[M*3+2]>i.z0+i.cell&&a[S*3+2]<i.z1-i.cell||v(M,b,_,_,b,S)}if(e){const m=M=>{const _=M.map(([S,A])=>S+A*s),b=M.map(([S,A])=>d(S*t,A*t,e));for(let S=0;S<M.length-1;S++)v(_[S],b[S],_[S+1],_[S+1],b[S],b[S+1])},x=M=>Array.from({length:M},(_,b)=>b);m(x(s).map(M=>[M,0])),m(x(s).map(M=>[s-1-M,o-1])),m(x(o).map(M=>[0,o-1-M])),m(x(o).map(M=>[s-1,M]))}const p=new we;return p.setAttribute("position",new ln(a.subarray(0,h*3),3)),p.setAttribute("uv",new ln(c.subarray(0,h*2),2)),p.setIndex(new ln(f.subarray(0,g),1)),p.computeVertexNormals(),p.computeBoundingSphere(),p}function Ov(n,t){const{w:e,h:i,cell:s}=n,o=new Float32Array(e*i),r=document.createElement("canvas");r.width=e,r.height=i;const a=r.getContext("2d",{willReadFrequently:!0}),c=p=>{a.beginPath(),p.forEach(([m,x],M)=>a[M?"lineTo":"moveTo"]((m-n.x0)/s,(x-n.z0)/s)),a.closePath()};a.fillStyle="#fff",c(t.outline),a.fill(),a.fillStyle="#000";for(const p of t.islands)c(p),a.fill();const l=a.getImageData(0,0,e,i).data;for(let p=0;p<o.length;p++)o[p]=l[p*4]>127?0:1e6;const u=s,h=s*Math.SQRT2;for(let p=0;p<i;p++)for(let m=0;m<e;m++){const x=m+p*e;m>0&&(o[x]=Math.min(o[x],o[x-1]+u)),p>0&&(o[x]=Math.min(o[x],o[x-e]+u),m>0&&(o[x]=Math.min(o[x],o[x-e-1]+h)),m<e-1&&(o[x]=Math.min(o[x],o[x-e+1]+h)))}for(let p=i-1;p>=0;p--)for(let m=e-1;m>=0;m--){const x=m+p*e;m<e-1&&(o[x]=Math.min(o[x],o[x+1]+u)),p<i-1&&(o[x]=Math.min(o[x],o[x+e]+u),m<e-1&&(o[x]=Math.min(o[x],o[x+e+1]+h)),m>0&&(o[x]=Math.min(o[x],o[x+e-1]+h)))}const d=new Float32Array(e*i),f=new Uint16Array(e*i);for(let p=0;p<o.length;p++)d[p]=Math.min(60,o[p]===0?-s/2:o[p]-s/2),f[p]=Io.toHalfFloat(d[p]);const g=new jn(f,e,i,ps,Nn);return g.minFilter=g.magFilter=He,g.needsUpdate=!0,{tex:g,at:(p,m)=>{const x=(p-n.x0)/s-.5,M=(m-n.z0)/s-.5;if(x<0||M<0||x>e-2||M>i-2)return 60;const _=Math.floor(x),b=Math.floor(M),S=x-_,A=M-b,E=_+b*e;return(d[E]*(1-S)+d[E+1]*S)*(1-A)+(d[E+e]*(1-S)+d[E+e+1]*S)*A}}}function kv(n,{low:t,loader:e,anisotropy:i}){const s=n.levels.lake,o=Ov(s,n.meta.lake),r=new Re;r.name="terrain";const a={lakeTint:{value:new Bt(1843479)},soilMap:{value:Lv(t)},shoreMap:{value:o.tex},shoreRect:{value:new ye(s.x0,s.z0,s.x1-s.x0,s.z1-s.z0)}};return xh.forEach((c,l)=>{const u=n.levels[c],h=l>0?n.levels[xh[l-1]]:null,f=Nv(u,c==="far"?t?5:3:c==="near"?t?3:2:1,c!=="far"?c==="lake"?4:12:0,h),g=e.load(n.url(`${c}_ortho${t?"_small":""}.jpg`));g.colorSpace=Ke,g.anisotropy=i;const v=new oe({map:g,roughness:.96,metalness:0,side:ze}),p=h?new ye(h.x0+h.cell,h.z0+h.cell,h.x1-h.cell,h.z1-h.cell):new ye(1,1,-1,-1);v.onBeforeCompile=x=>{x.uniforms.hole={value:p},x.uniforms.gravelBand={value:c==="lake"?1:0},x.uniforms.greves={value:pa.map(M=>new ye(M.x,M.z,M.r,M.p))},x.uniforms.nopave={value:ho.map(([M,_,b,S])=>new ye(M,_,b,S))},x.uniforms.nopaveR={value:ho.map(M=>M[4])},Object.assign(x.uniforms,a),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLand;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vLand=(modelMatrix*vec4(transformed,1.)).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLand;
uniform vec4 hole;
uniform vec3 lakeTint;
uniform float gravelBand;
uniform sampler2D shoreMap;
uniform vec4 shoreRect;
uniform vec4 greves[`+pa.length+`];
uniform vec4 nopave[`+ho.length+`];
uniform float nopaveR[`+ho.length+`];
float th(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(th(i),th(i+vec2(1.,0.)),f.x),mix(th(i+vec2(0.,1.)),th(i+vec2(1.,1.)),f.x),f.y);}`+Dv).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          if(vLand.x>hole.x&&vLand.x<hole.z&&vLand.z>hole.y&&vLand.z<hole.w)discard;`).replace("#include <map_fragment>",`#include <map_fragment>
          // L'orthophoto est prise d'avion à travers la brume : couleurs ternes. On les ravive.
          float groundRelief=0.;
          float lum0=dot(diffuseColor.rgb,vec3(.3,.59,.11));
          vec3 raw=diffuseColor.rgb;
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
            // Deux échelles de terre et de gravillon. Hauteur et couleur sont corrélées.
            vec4 earth=texture2D(soilMap, q*.34);
            vec4 grain=texture2D(soilMap,mat2(.8,.6,-.6,.8)*q*.925);
            float crumbs=.36+.38*earth.b+.33*grain.g+.36*grain.b+.48*grain.a;
            vec3 stones=clasts(q*22.,earth.rgb);
            vec3 pebble=mix(vec3(.24,.18,.092),vec3(.54,.447,.29),stones.y)*(.24+.78*stones.z)*crumbs;
            pebble*=mix(1.,.4,smoothstep(.05,-.12,vLand.y));
            // Bruits lissés : plus de mosaïque de petits carrés sous les brins d'herbe.
            float n1=vn(q*2.3);
            float n2=vn(q*6.1+7.);
            float blot=.5+.5*sin(q.x*.21+sin(q.y*.17)*2.)*sin(q.y*.23);
            // Brins : bruit lisse étiré, filtré selon la taille du pixel au sol (fwidth) : plus de carrés
            // pixelisés de près ni de moiré de loin (vérificateur, vue de la Louisette).
            float fw=length(fwidth(q));
            float fine=1.-smoothstep(.006,.03,fw);
            float mid=1.-smoothstep(.03,.12,fw);
            float n3=mix(.5,.55*vn(q*vec2(11.,47.))+.45*vn(q*vec2(29.,113.)+3.),fine);
            float n4=mix(.5,vn(q*vec2(3.1,9.)+5.),mid);
            float dry=smoothstep(.74,.86,vn(q*vec2(7.,29.)+19.))*fine+(1.-fine)*.08;
            vec3 lawn=mix(vec3(.07,.11,.022),vec3(.16,.2,.048),n1*.5+blot*.5)*mix(.62,1.32,n3)*mix(.85,1.12,n4)*mix(.85,1.12,n2);
            lawn=mix(lawn,vec3(.3,.28,.1)*mix(.7,1.2,n3),dry*.75);
            float grassy=smoothstep(.02,.12,diffuseColor.g-diffuseColor.b*.9)*(1.-under);
            // Enrobé et béton (chemin du bord, allées, parkings) : gris clair peu saturé sur l'orthophoto. On les garde,
            // avec un grain fin de gravillons, au lieu de les couvrir de pelouse (vérificateur, vue du chemin).
            float mx=max(raw.r,max(raw.g,raw.b)),mn=min(raw.r,min(raw.g,raw.b));
            float paved=smoothstep(.2,.1,(mx-mn)/max(mx,1e-3))*smoothstep(.3,.45,lum0)*(1.-under);
            for(int k=0;k<${ho.length};k++){
              vec2 a=nopave[k].xy,ab=nopave[k].zw-a;
              float t=clamp(dot(vLand.xz-a,ab)/dot(ab,ab),0.,1.);
              paved*=smoothstep(nopaveR[k]*.8,nopaveR[k],length(vLand.xz-a-t*ab));
            }
            float grit=mix(.5,.6*vn(q*90.)+.4*th(floor(q*140.)),fine);
            // L'orthophoto surexpose l'enrobé : teintes d'après IMG_1673 (enrobé sRGB 90 à 135 au soleil), un peu plus claires
            // là où l'orthophoto l'est ; les pixels de bord, mêlés d'herbe, restent de la pelouse (pas de liseré sombre).
            vec3 asphalt=mix(vec3(.08,.08,.082),vec3(.17,.166,.158),smoothstep(.45,.95,lum0))*mix(.82,1.12,grit)*mix(.92,1.06,n2);
            vec3 grass=mix(diffuseColor.rgb,lawn,max(grassy,.93)*(1.-under));
            grass=mix(grass,asphalt,paved)*mix(.74,1.26,earth.g)*crumbs;
            float sd=texture2D(shoreMap,(vLand.xz-shoreRect.xy)/shoreRect.zw).r+.25*(n1-.5);
            float gw=min(1.,smoothstep(-590.,-620.,vLand.x)+smoothstep(180.,140.,distance(vLand.xz,vec2(790.,470.))));
            float shore=gravelBand*smoothstep(mix(.45,1.3,gw),mix(.2,.95,gw),sd)*smoothstep(-1.6,-1.2,sd);
            // Eau turbide : sous 25 cm d'eau, plus de galets visibles, seulement la vase (vérificateur, vue colvert).
            shore*=smoothstep(-.25,-.05,vLand.y);
            // Hors des grèves de galets (gravelAt) : berge de terre humide et de vase, étroite, au ras de l'eau.
            vec3 bankMud=mix(vec3(.1,.085,.058),vec3(.17,.145,.1),vn(q*2.9))*mix(.8,1.15,n2);
            // terre mêlée d'herbe rase vers le haut de la berge
            bankMud=mix(bankMud,lawn*.85,smoothstep(.1,.45,sd+.3*(vn(q*1.7)-.5))*(1.-gw));
            pebble=mix(bankMud,pebble,gw);
            // Ligne mouillée au ras de l'eau : galets plus sombres et plus bruns.
            float wet=1.-smoothstep(.0,.194,vLand.y+.05*(earth.g-.5));
            pebble*=mix(vec3(1.),vec3(.55,.5,.45),wet);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,pebble,shore),near);
            float relief=.00195*grain.b+.0026*earth.b+.0052*earth.g+.003*earth.r;
            groundRelief=near*(relief+.007*stones.z*shore*gw);
            // Grèves de terre (IMG_6501) : terre sombre, paille couchée, galets calcaires rose-gris.
            for(int k=0;k<${pa.length};k++){
              float gd=distance(vLand.xz,greves[k].xy)/greves[k].z+.18*(n1-.5)+.12*(n2-.5);
              float gm=smoothstep(1.,.78,gd)*(1.-under);
              if(gm>0.){
                vec3 mud=mix(vec3(.06,.052,.035),vec3(.12,.105,.062),vn(q*3.7))*mix(.8,1.15,n2);
                // Berge sans galets (IMG_3092) : terre tassée sèche, brun gris clair (sRGB 125 à 150, 110 à 128, 88 à 100).
                mud=mix(mix(vec3(.17,.14,.1),vec3(.26,.21,.15),vn(q*3.7))*mix(.85,1.1,n2),mud,min(greves[k].w,1.));
                // Paille : brins fins couchés dans tous les sens (deux réseaux croisés).
                float st1=smoothstep(.93,.99,vn(q*vec2(3.,60.)+vec2(0.,vn(q*1.3)*8.)));
                float st2=smoothstep(.93,.99,vn(mat2(.6,.8,-.8,.6)*q*vec2(3.,55.)+11.));
                mud=mix(mud,vec3(.36,.29,.15)*mix(.7,1.1,n3),max(st1,st2)*fine*.9);
                mud*=(.355+.46*earth.g+.29*grain.r+.31*earth.r)*crumbs;
                vec3 peb=mix(vec3(.132,.12,.099),vec3(.32,.273,.245),stones.y);
                peb*=mix(vec3(1.),vec3(1.14,.91,.93),step(.7,fract(stones.y*7.)));
                peb*=(.45+.73*stones.z)*crumbs*(.55+.81*earth.g);
                float blend=vn(q*.7+31.)*.44+vn(q*2.3+7.)*.2+.2*earth.g+.16*grain.g;
                float plaque=clamp(smoothstep(.51,.68,blend)*min(greves[k].w,1.)+max(0.,greves[k].w-1.),0.,1.);
                vec3 bank=mix(mud,mix(mud*.62,peb,stones.x),plaque)*mix(1.,.52,wet);
                groundRelief=mix(groundRelief,near*(relief+.0015*grain.r+.0069*stones.z*plaque),gm);
                diffuseColor.rgb=mix(diffuseColor.rgb,bank,gm*near);
              }
            }
          }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          normal=surfaceBump(normal, -vViewPosition, groundRelief);`)};const m=new Tt(f,v);m.name=`terrain-${c}`,m.receiveShadow=!1,r.add(m)}),r.add(Iv(n,t,o.at)),{group:r,shared:a,shoreAt:o.at}}async function Mh(n,t){const e=new Image;e.src=n,await e.decode();const i=document.createElement("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);const{data:o}=s.getImageData(0,0,i.width,i.height);return(r,a,c)=>{const l=(r-t.x0)/(t.x1-t.x0),u=(a-t.z0)/(t.z1-t.z0),h=Math.max(0,Math.min(i.width-1,Math.round(l*i.width))),d=Math.max(0,Math.min(i.height-1,Math.round(u*i.height))),f=4*(h+d*i.width);return c.setRGB(o[f]/255,o[f+1]/255,o[f+2]/255,Ke)}}async function Bv(n,t,{skip:e}={}){const i=[],s=[],o=[],r=new Bt,a=new Bt,c=new Bt,l=new Bt;let u=7;const h=()=>(u=u*16807%2147483647)/2147483647;for(const v of n.buildings){if(e&&e(v))continue;let p=v.r;if(p.length>3&&p[0][0]===p.at(-1)[0]&&p[0][1]===p.at(-1)[1]&&(p=p.slice(0,-1)),p.length<3)continue;let m=1/0,x=0,M=0;for(const[T,R]of p)m=Math.min(m,n.heightAt(T,R)),x+=T,M+=R;x/=p.length,M/=p.length,m-=.6;const _=m+.6+Math.max(2.5,v.h),b=v.u==="Industriel"||v.u==="Commercial et services"||v.n==="Industriel, agricole ou commercial",S=v.u==="Religieux";S?r.setHSL(.1,.08,.98):b?r.setHSL(.08,.05,.62+.12*h()):r.setHSL(.09+.03*h(),.15+.15*h(),.62+.3*h()),r.convertSRGBToLinear(),S&&r.multiplyScalar(1.6),a.setRGB(0,0,0);const A=[[x,M],...p.slice(0,4).map(([T,R])=>[(T*2+x)/3,(R*2+M)/3])];for(const[T,R]of A)a.add(t(T,R,c));a.multiplyScalar(1/A.length),!b&&!S&&h()<.8&&a.lerp(l.setRGB(.285,.121,.076),.54);for(let T=0;T<p.length;T++){const[R,I]=p[T],[F,P]=p[(T+1)%p.length],z=[[R,m,I],[F,m,P],[F,_,P],[R,m,I],[F,_,P],[R,_,I]],L=Math.hypot(F-R,P-I),U=(b||S?2:1)+Math.min(.49,(_-m-.6)/100),O=h(),j=[[0,-.6],[L,-.6],[L,_-m-.6],[0,-.6],[L,_-m-.6],[0,_-m-.6]];for(let Y=0;Y<6;Y++)i.push(...z[Y]),s.push(r.r,r.g,r.b),o.push(j[Y][0],j[Y][1],U,O)}if(S&&v.h>8){const R=_+.35*v.h,I=[x,R+.5*v.h,M],F=[[x-2.2,M-2.2],[x+2.2,M-2.2],[x+2.2,M+2.2],[x-2.2,M+2.2]];for(let P=0;P<4;P++){const[z,L]=F[P],[U,O]=F[(P+1)%4];for(const j of[[z,_,L],[U,_,O],[U,R,O],[z,_,L],[U,R,O],[z,R,L]])i.push(...j),s.push(r.r,r.g,r.b),o.push(0,0,0,0);for(const j of[[z,R,L],[U,R,O],I])i.push(...j),s.push(.035,.035,.04),o.push(0,0,0,0)}}let E=0;for(let T=0;T<p.length;T++){const[R,I]=p[T],[F,P]=p[(T+1)%p.length];E+=R*P-F*I}if(E=Math.abs(E)/2,!b&&!S&&E<600&&p.length<=12){const T=Math.min(5,Math.max(1.5,.32*Math.sqrt(E))),R=p.map(([I,F])=>{const P=I-x,z=F-M,L=Math.hypot(P,z)||1,U=.45;return[I+P/L*U,_-T*U/L,F+z/L*U]});for(let I=0;I<p.length;I++){const F=(I+1)%p.length;for(const j of[R[I],R[F],[x,_+T,M]])i.push(...j),s.push(a.r,a.g,a.b),o.push(0,0,-1,0);const[P,z]=p[I],[L,U]=p[F],O=[[P,_,z],R[F],R[I],[P,_,z],[L,_,U],R[F]];for(const j of O)i.push(...j),s.push(r.r*.45,r.g*.45,r.b*.45),o.push(0,0,-3,0)}continue}const y=p.map(([T,R])=>new Dt(T,R)),w=Wn.triangulateShape(y,[]);for(const T of w)for(const R of T)i.push(p[R][0],_,p[R][1]),s.push(a.r,a.g,a.b),o.push(0,0,-2,0)}const d=new we;d.setAttribute("position",new Xt(i,3)),d.setAttribute("color",new Xt(s,3)),d.setAttribute("facade",new Xt(o,4)),d.computeVertexNormals();const f=new oe({vertexColors:!0,roughness:.9,side:ze});f.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 facade;
varying vec4 vFacade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFacade = facade;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vFacade;
      float hb(float n) { return fract(sin(n * 91.7) * 43758.5); }`).replace("#include <color_fragment>",`#include <color_fragment>
      if (vFacade.z > .5) {
        float u = vFacade.x, v = vFacade.y, sd = vFacade.w;
        bool house = vFacade.z < 1.5;
        float H = fract(vFacade.z) * 100.;
        // Lissage des bords à la taille du pixel (plus de crénelage ni de grésillement au bord des fenêtres) ;
        // au loin, quand un pixel couvre plus de 12 cm de mur, les détails se fondent dans leur teinte moyenne.
        float px = max(fwidth(u), fwidth(v));
        #define S(e, x) smoothstep((e) - px * .7, (e) + px * .7, (x))
        #define BOX(x0, x1, y0, y1) (S(x0, fu) * (1. - S(x1, fu)) * S(y0, fv) * (1. - S(y1, fv)))
        float detail = 1. - smoothstep(.06, .16, px);
        vec3 wallC = diffuseColor.rgb;
        vec3 c = wallC;
        // soubassement gris, un peu en retrait (ligne d'ombre au-dessus)
        float plinth = 1. - S(.45, v);
        c = mix(c, wallC * .55 + vec3(.02), plinth);
        c *= 1. - .25 * (S(.45, v) * (1. - S(.52, v)));
        // débord du toit : ombre portée sous l'égout et gouttière (zinc) en haut du mur
        c *= mix(1., .62, S(H - .55, v));
        float gut = S(H - .16, v);
        c = mix(c, vec3(.42, .43, .42), gut * (house ? 1. : .5));
        float bay = house ? 3.4 : 4.2, fl = house ? 2.7 : 3.4;
        float cell = floor(u / bay), fu = fract(u / bay) * bay;
        float floorI = floor((v - .9) / fl), fv = (v - .9) - floorI * fl;
        float hs = hb(sd * 71.3);
        float present = step(.2, hb(cell * 7.1 + floorI * 3.3 + sd * 50.)) * step(0., v - .9) * step(v, H - .7);
        float ww = house ? 1.1 : 2.2, wh = house ? 1.35 : 1.6;
        float x0 = (bay - ww) * .5, x1 = x0 + ww;
        float inW = BOX(x0, x1, 0., wh);
        // embrasure : ombre de 8 cm en haut et à gauche (le mur a 30 cm d'épaisseur)
        float reveal = inW * (1. - S(x0 + .1, fu) * (1. - S(wh - .12, fv)));
        // vitre : reflet du ciel plus clair en haut, voilage derrière, croisillon central et traverse
        vec3 glass = mix(vec3(.03, .035, .045), vec3(.16, .19, .24), smoothstep(0., wh, fv));
        glass = mix(glass, vec3(.32, .31, .29), .35 * step(.45, hb(cell * 5.7 + floorI + sd * 9.)) * S(.15, fv) * (1. - S(wh - .25, fv)));
        float sash = BOX(x0, x1, 0., wh) * (1. - BOX(x0 + .07, x1 - .07, .07, wh - .07));
        float mull = BOX((x0 + x1) * .5 - .035, (x0 + x1) * .5 + .035, 0., wh);
        vec3 frameC = vec3(.86, .86, .84);
        // volets : roulants (baissés en partie), battants ouverts de part et d'autre, ou aucun, selon la maison
        float kindS = house ? floor(hs * 3.) : 0.;
        float roll = inW * (kindS < .5 ? 1. : 0.) * S(wh * (.45 + .55 * hb(cell + floorI * 1.7 + sd * 13.)), fv);
        vec3 shutC = vec3(.62, .62, .6);
        float leaves = (kindS > .5 && kindS < 1.5) ? (BOX(x0 - ww * .5 - .04, x0 - .04, 0., wh) + BOX(x1 + .04, x1 + ww * .5 + .04, 0., wh)) : 0.;
        vec3 leafC = hb(sd * 3.1) < .33 ? vec3(.33, .42, .45) : hb(sd * 3.1) < .66 ? vec3(.36, .44, .3) : vec3(.72, .7, .64);
        float slats = .85 + .15 * step(.5, fract(fv * 9.));
        // appui en pierre claire sous la fenêtre, plus large, avec son ombre
        float sill = BOX(x0 - .1, x1 + .1, -.1, -.02);
        float sillSh = BOX(x0 - .1, x1 + .1, -.2, -.1);
        vec3 w = c;
        w = mix(w, glass, inW);
        w = mix(w, w * .55, reveal);
        w = mix(w, frameC, max(sash, mull) * inW);
        w = mix(w, shutC * (.9 + .1 * step(.5, fract(fv * 14.))), roll);
        w = mix(w, leafC * slats, min(1., leaves));
        w = mix(w, w * .7, sillSh);
        w = mix(w, vec3(.78, .76, .72), sill);
        c = mix(c, w, present);
        // porte au rez-de-chaussée (une travée sur trois) : encadrement, panneau, seuil
        if (house) {
          float isDoor = step(.66, hb(cell * 2.3 + sd * 31.)) * step(floorI, 0.);
          float dx = abs(fu - bay * .5);
          float doorF = isDoor * (1. - S(.55, dx)) * (1. - S(2.25, v)) * S(.25, v);
          float doorIn = isDoor * (1. - S(.47, dx)) * (1. - S(2.17, v)) * S(.3, v);
          vec3 doorC = hb(sd * 17.) < .5 ? vec3(.2, .13, .08) : vec3(.32, .36, .38);
          c = mix(c, frameC, doorF);
          c = mix(c, doorC * (.85 + .15 * S(.9, v) * (1. - S(1.95, v))), doorIn);
          c = mix(c, c * .35, doorIn * (1. - S(.4, v)) * .5);
        }
        // descente d'eau pluviale près d'un angle (une façade sur deux)
        float pipe = step(.5, hb(sd * 23.)) * (1. - S(.5, abs(u - .35) * 20.)) * (1. - gut);
        c = mix(c, vec3(.5, .5, .49), pipe * step(.0, v) * (1. - S(H - .1, v)));
        c = mix(wallC * mix(1., .78, plinth) * (1. - .12 * step(.9, v) * step(v, H)), c, detail);
        diffuseColor.rgb = c;
        #undef S
        #undef BOX
      }`)};const g=new Tt(d,f);return g.name="batiments",g}function Vv(n){const t=document.createElement("canvas");t.width=t.height=4*n;const e=t.getContext("2d",{willReadFrequently:!0});for(let o=0;o<16;o++){let h=function(M,_,b,S,A,E,y){const w=b-M,T=S-_,R=M+w*.5+T*(a()-.5)*.19,I=_+T*.5+w*(a()-.5)*.16;if(e.lineWidth=A,e.beginPath(),e.moveTo(M,_),e.lineTo(R,I),e.lineTo(b,S),e.stroke(),E===0){u.push([b,S,y]);return}for(let F=-1;F<=1;F++){const P=F?.44+a()*.5:1,z=F*(.5+.55*a())+(a()-.5)*.48,L=M+w*P,U=_+T*P,O=.35+a()*.32,j=(w*Math.cos(z)-T*Math.sin(z))*O,Y=(T*Math.cos(z)+w*Math.sin(z))*O;h(L,U,L+j*.85,U+Y*.7-Math.abs(j)*.19,Math.max(.43,A*.57),E-1,y+(a()-.5)*.26)}};var s=h;let r=8093+o*751;const a=()=>(r=r*16807%2147483647)/2147483647,c=o>=8&&o<12,l=o>=12,u=[];e.save(),e.translate(o%4*n,(o>>2)*n),e.scale(n/256,n/256),e.beginPath(),e.rect(1,1,254,254),e.clip(),e.strokeStyle="#0000ff",e.lineCap="round";const d=c?225+8*a():185+a()*43,f=(a()-.5)*(c?9:26);for(let M=0;M<20;M++){const _=M/20;h(128+f*_,254-_*215,128+f*(_+.05),254-(_+.05)*215,(c?10:7)*(1-_),0,.25)}for(let M=0;M<58;M++){const _=M/58,b=M*2.4,S=Math.sin(b),A=Math.sqrt(Math.max(0,1-(2*_-1)**2)),E=d-_*(d-49),w=(.91+.13*Math.cos(b*4+o)+.093*Math.sin(16*_+o+S*4.2))*(c?17+A*39:17+A*(o%2?54:47)),T=128+f*(254-E)/215,R=E-(c?43:29)*(1-_)-5-a()*18;h(T,E,T+S*w*(.66+.35*a()),R,(c?3.5:2.8)*(1-.63*_),4,.39+.27*a()+.15*Math.cos(b))}if(l)for(let M=0;M<250;M++){const _=128+(a()-.5)*169,b=60+a()*49+.53*Math.abs(_-128),S=(_-128)*.14,A=(228-b)*(.4+a()*.6);e.beginPath(),e.moveTo(_,b),e.quadraticCurveTo(_+S,b+A*.3,_+S,b+A),e.lineWidth=.63,e.stroke();const E=.22+a()*.49;for(let y=0;y<1;y+=.12)u.push([_+S*y*(2-y),b+A*y,E])}const g=n*(o%4),v=n*(o>>2),p=e.getImageData(g,v,n,n).data;e.clearRect(0,0,256,256);for(const[M,_,b]of u){const S=.115*Math.sin(M*.091+_*.138)+.11*Math.cos(_*.18-M*.083),A=Math.min(1,Math.max(.07,b+.21-_*.0016+S));e.fillStyle="rgba("+Math.round(255*A)+",255,0,0.58)";for(let E=0;E<4;E++){const y=a()*6.28,w=a()*9;e.fillRect(M-1+Math.cos(y)*w,_-1+Math.sin(y)*w,1.2+a()*2.6,1.6+a()*2.1)}}e.restore();const m=e.getImageData(g,v,n,n),x=m.data;for(let M=0;M<x.length;M+=4)x[M]=x[M]*x[M+3]/255,x[M+1]=x[M+3],x[M+2]=p[M+3],x[M+3]=255;e.putImageData(m,g,v)}const i=new Gs(t);return i.anisotropy=2,i.flipY=!1,i}function Hv(n,t,e){const i=new fs,s=new Yn(1,1);i.setAttribute("position",s.attributes.position),i.setIndex(s.index);const o=(h,d)=>{const f=new qn(new Float32Array(n.length*d),d);return i.setAttribute(h,f),f},r=o("origin",4),a=o("shade",4),c=o("shape",2);n.forEach(({x:h,y:d,z:f,h:g,rad:v,k:p,seed:m,col:x,willow:M},_)=>{const b=M?12:p===4||p===5?8:p%2*4;r.setXYZW(_,h,d-.12,f,g*(1.002+m*.094)),a.setXYZW(_,x.r,x.g,x.b,m),c.setXY(_,v*(b===8?2.49:3.08),b+Math.floor(m*4))});const l=new Ge({uniforms:{...t,crowns:{value:Vv(e?128:256)},limit:{value:0}},side:ze,fog:!0,alphaToCoverage:!e,vertexShader:`
      attribute vec4 origin, shade;
      attribute vec2 shape;
      varying vec2 patchUV;
      varying vec4 pigment;
      varying vec3 right;
      varying float rangeFade;
      uniform float limit;
      #include <common>
      #include <fog_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      void main(){
        vec3 dir = cameraPosition - origin.xyz;
        float d = length(dir);
        right = normalize(vec3(dir.z, 0., -dir.x));
        patchUV = vec2(.5 + position.x, .5 - position.y);
        vec3 world = origin.xyz + right * shape.x * position.x;
        world.y += origin.w * (.5 + position.y);
        vec4 mvPosition = viewMatrix * vec4(world, 1.);
        rangeFade = smoothstep(limit - 19., limit, d);
        gl_Position = rangeFade > 0. ? projectionMatrix * mvPosition : vec4(2.,2.,2.,1.);
        pigment = vec4(shade.rgb, shape.y + shade.w * .9);
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform sampler2D crowns;
      uniform vec3 sunColor, skyLight, sunDir;
      uniform float leafAmount, autumn;
      varying vec2 patchUV;
      varying vec4 pigment;
      varying vec3 right;
      varying float rangeFade;
      #include <common>
      #include <fog_pars_fragment>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        float cell = floor(pigment.a);
        float seed = fract(pigment.a);
        vec2 st = vec2(seed < .45 ? patchUV.x : 1. - patchUV.x, patchUV.y);
        vec2 uv = (vec2(mod(cell,4.),floor(cell*.25)) + clamp(st,.014,.986))*.25;
        vec3 a = texture2D(crowns,uv,-.35).rgb;
        float leaf = smoothstep(.015,.84,leafAmount + .38 * (seed-.45));
        float bare = a.b * (1.52+.56*(1.-leaf));
        float canopy = a.g * leaf;
        float cover = smoothstep(.085,.67,max(bare,canopy) * rangeFade);
        if(cover < .08) discard;
        vec3 bark = vec3(.069,.055,.046) * (.72 + seed * .5);
        vec3 fall = mix(vec3(.18,.083,.026),vec3(.31,.22,.07),seed);
        vec3 base = mix(pigment.rgb,fall,autumn);
        float mid = patchUV.x * 2. - 1.;
        float top = 1. - patchUV.y;
        vec3 N = normalize(right * mid * 1.7 + vec3(0.,top*2.-.75,0.) - cross(right,vec3(0.,1.,0.))*.65);
        float lobe = smoothstep(-.4,.95,dot(N,sunDir));
        float detail = (.26+1.07*a.r/max(.32,a.g))*(.45+.73*top);
        detail = mix(.84,detail,leaf);
        vec3 col = mix(bark,base,smoothstep(.02,.62,canopy));
        vec3 lit = skyLight*(.23+.46*top) + sunColor*(.031+.37*lobe)*(.23+.77*top);
        gl_FragColor = vec4(col * lit * detail, cover);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),u=new Tt(i,l);return u.name="ramures-lointaines",u.frustumCulled=!1,u}function Ao(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Cn=(n=0,t=0,e=0)=>new q(n,t,e),Ea=Math.PI*2,_h=2.399963;function Gv(n){const t=n/2,e=()=>{const y=document.createElement("canvas");return y.width=y.height=n,[y,y.getContext("2d")]},[i,s]=e(),[o,r]=e(),[a,c]=e();s.fillStyle="rgb(115,128,0)",s.fillRect(0,0,n,n),r.fillStyle="#000",r.fillRect(0,0,n,n),c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,n,n);const l=[s,r,c],u=(y,w,T)=>`rgb(${y|0},${w|0},${T|0})`,h=(y,w)=>{const T=Math.sqrt(Math.max(0,1-y*y-w*w));return[128+127*y,128+127*w,128+127*T]},d=[y=>Math.pow(Math.sin(Math.PI*Math.pow(y,.75)),.85)*.55,y=>Math.pow(Math.sin(Math.PI*Math.pow(y,.9)),1.1)*.24,y=>Math.min(1,y*5)*Math.pow(1-y,.85)*.62],f=[26,34,22],g=[.09,.04,.06];function v(y,w,T,R,I,F){const P=I,z=d[y],L=.42+.38*F(),U=F(),O=(F()-.5)*.9,j=(F()-.5)*.6,Y=.25+.3*F(),ot=[],ft=40;for(let $=0;$<=ft;$++){const Z=$/ft,et=1-g[y]*Math.abs(Math.sin(Z*f[y]*Math.PI));ot.push([Z*I,-z(Z)*P*et])}for(let $=ft;$>=0;$--){const Z=$/ft,et=1-g[y]*Math.abs(Math.sin(Z*f[y]*Math.PI+.7));ot.push([Z*I,z(Z)*P*et])}const Mt=$=>{$.beginPath(),ot.forEach(([Z,et],lt)=>lt?$.lineTo(Z,et):$.moveTo(Z,et)),$.closePath()},nt=Math.cos(R),D=Math.sin(R);for(const $ of l)$.setTransform(nt,D,-D,nt,w,T);Mt(r),r.fillStyle="#fff",r.fill();const k=s.createLinearGradient(0,0,I,0);k.addColorStop(0,u(255*(L-.06),255*U,0)),k.addColorStop(1,u(255*(L+.06),255*U,0)),Mt(s),s.fillStyle=k,s.fill(),s.lineWidth=Math.max(1,I*.025),s.strokeStyle=u(255*(L-.14),255*U,0),s.stroke(),s.strokeStyle=u(255*Math.min(1,L+.2),255*U,0),s.lineWidth=Math.max(1,I*.03),s.beginPath(),s.moveTo(0,0),s.lineTo(I*.95,0),s.stroke(),s.lineWidth=Math.max(.6,I*.012),s.strokeStyle=u(255*(L-.07),255*U,0);const W=y===1?9:6;for(let $=1;$<W;$++){const Z=$/W*.9,et=z(Math.min(1,Z+.12))*P*.85;for(const lt of[-1,1])s.beginPath(),s.moveTo(Z*I,0),s.quadraticCurveTo((Z+.06)*I,lt*et*.5,(Z+.14)*I,lt*et),s.stroke()}for(const $ of[-1,1]){c.save(),Mt(c),c.clip();const Z=O,et=j+$*Y,lt=Z*nt-et*D,N=-(Z*D+et*nt);c.fillStyle=u(...h(Math.max(-.9,Math.min(.9,lt)),Math.max(-.9,Math.min(.9,N)))),c.fillRect(0,$<0?-P:0,I*1.1,P),c.restore()}for(const $ of l)$.setTransform(1,0,0,1,0,0)}function p(y,w,T,R,I,F,P,z){const L=y,U=6;for(let O=0;O<U;O++){const j=O/U,Y=(O+1)/U;L.lineWidth=F+(P-F)*j,L.lineCap="round",L.beginPath(),L.moveTo(w+(R-w)*j,T+(I-T)*j),L.lineTo(w+(R-w)*Y,T+(I-T)*Y),L.stroke()}}function m(y,w,T,R,I,F,P){const z=.25+.12*P();r.strokeStyle="#fff",p(r,y,w,T,R,I,F),s.strokeStyle=u(255*z,0,255),p(s,y,w,T,R,I,F),c.strokeStyle="rgb(128,128,255)",p(c,y,w,T,R,I*.6,F*.6)}function x(y,w,T,R){const I=Ao(R),F=[y+t/2,w+t-2],P=[y+t/2+(I()-.5)*t*.12,w+t*.07],z=[],L=t*(T===1?.2:T===2?.17:.16),U=[[F,P,3.2,1.2]],O=T===1?4:5;for(let j=0;j<O;j++){const Y=.2+.62*(j+I()*.5)/O,ot=j%2?1:-1,ft=[F[0]+(P[0]-F[0])*Y,F[1]+(P[1]-F[1])*Y],Mt=-Math.PI/2+ot*(.55+.4*I()),nt=t*(.2+.2*(1-Y)+.08*I());U.push([ft,[ft[0]+Math.cos(Mt)*nt,ft[1]+Math.sin(Mt)*nt],2,.8])}for(const[j,Y,ot,ft]of U){m(j[0],j[1],Y[0],Y[1],ot,ft,I);const Mt=Y[0]-j[0],nt=Y[1]-j[1],D=Math.hypot(Mt,nt),k=Math.atan2(nt,Mt),W=L*(T===1?.26:.5);let $=I()<.5?1:-1;for(let Z=W*.6;Z<D;Z+=W*(.8+.4*I())){$=-$;const et=Z/D,lt=j[0]+Mt*et,N=j[1]+nt*et,tt=k+$*(.7+.5*I()),at=L*(T===2?.35:.12),it=lt+Math.cos(tt)*at,ut=N+Math.sin(tt)*at;m(lt,N,it,ut,1,.7,I),z.push([it,ut,tt+$*(T===1?-.35:-.1)+(I()-.5)*.3,L*(.75+.45*I()*(1-.4*et))])}z.push([Y[0],Y[1],k+(I()-.5)*.3,L*(.9+.3*I())])}for(let j=z.length-1;j>0;j--){const Y=I()*(j+1)|0;[z[j],z[Y]]=[z[Y],z[j]]}for(const[j,Y,ot,ft]of z)v(T,j,Y,ot,ft,I)}function M(y,w,T){const R=Ao(T),I=(F,P,z,L,U,O)=>{const j=F+Math.cos(z)*L,Y=P+Math.sin(z)*L;if(m(F,P,j,Y,U,U*.6,R),O>=3||U<.7){r.fillStyle="#fff",r.fillRect(j-1,Y-1,2.4,2.4);return}const ot=3+(R()*2|0);for(let ft=0;ft<ot;ft++){const Mt=.3+.6*(ft+R()*.6)/ot,nt=ft%2?1:-1;I(F+(j-F)*Mt,P+(Y-P)*Mt,z+nt*(.45+.35*R()),L*(.45+.2*R())*(1.1-.5*Mt),U*.62,O+1)}I(j,Y,z+(R()-.5)*.4,L*.45,U*.7,O+1)};I(y+t/2,w+t-2,-Math.PI/2+(R()-.5)*.2,t*.5,3.4,0)}x(0,0,0,11),x(t,0,1,23),x(0,t,2,37),M(t,t,51);const _=i.getContext("2d").getImageData(0,0,n,n).data,b=o.getContext("2d").getImageData(0,0,n,n).data,S=new Uint8Array(n*n*4);for(let y=0;y<S.length;y+=4)S[y]=_[y],S[y+1]=_[y+1],S[y+2]=_[y+2],S[y+3]=b[y];const A=new Uint8Array(a.getContext("2d").getImageData(0,0,n,n).data),E=y=>{const w=new jn(y,n,n,an);return w.flipY=!1,w.generateMipmaps=!0,w.minFilter=Gn,w.magFilter=He,w.anisotropy=4,w.needsUpdate=!0,w};return{albedo:E(S),normal:E(A)}}const Wv=[{name:"rond",fill:.75,H:8,R:3.8,cell:0,crown:.3,nl:[8,6,4],LR:[.62,.55,.5],ANG:[.85,.85,.8],Q:[.5,.5,.55],up:.05,droop:.03,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.05)),.7),sprayL:.8,spacing:.24,bark:[.33,.31,.28],fissure:.55,tint:[1,1,1]},{name:"grand",fill:.6,H:16,R:5.6,cell:0,crown:.32,nl:[9,6,4],LR:[.66,.55,.5],ANG:[.8,.85,.8],Q:[.52,.5,.55],up:.05,droop:.025,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.02)),.6),sprayL:.95,spacing:.24,bark:[.3,.28,.25],fissure:.9,tint:[.95,1,.95]},{name:"aulne",fill:.7,H:12,R:3.6,cell:0,crown:.22,nl:[11,5,4],LR:[.5,.55,.5],ANG:[1.15,.9,.8],Q:[.45,.5,.55],up:.03,droop:.04,shape:n=>.35+1.1*Math.pow(1-n,.7)*Math.min(1,n*4),sprayL:.85,spacing:.24,bark:[.22,.2,.19],fissure:.45,tint:[.82,.9,.8]},{name:"saule",silver:.55,fill:.6,H:12,R:5.2,cell:1,crown:.28,nl:[7,6,5],LR:[.7,.6,.55],ANG:[.75,.7,.75],Q:[.55,.5,.55],up:.08,droop:.07,lean:.25,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.5),sprayL:.95,spacing:.24,bark:[.34,.32,.28],fissure:1,tint:[1.1,1.05,1.1]},{name:"peuplier",fill:.5,H:25,R:3.4,cell:2,crown:.12,nl:[22,4,3],LR:[.32,.55,.5],ANG:[.42,.6,.7],Q:[.4,.5,.55],up:.1,droop:.015,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*.95)),.6),sprayL:.9,spacing:.24,bark:[.4,.39,.35],fissure:.8,tint:[.95,1.02,.9]},{name:"peuplier2",fill:.55,H:25,R:4.2,cell:2,crown:.25,nl:[14,5,3],LR:[.42,.55,.5],ANG:[.6,.7,.75],Q:[.45,.5,.55],up:.08,droop:.02,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.7),sprayL:.95,spacing:.24,bark:[.36,.34,.3],fissure:.9,tint:[.92,.98,.88]},{name:"frene",fill:.55,H:18,R:5,cell:1,crown:.35,nl:[8,5,4],LR:[.6,.55,.5],ANG:[.7,.8,.8],Q:[.5,.5,.55],up:.07,droop:.03,shape:n=>.45+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.8),sprayL:1,spacing:.24,bark:[.36,.36,.33],fissure:.7,tint:[.85,.95,.8]},{name:"negundo",fill:.42,H:10,R:4.6,cell:0,crown:.2,stems:3,nl:[5,6,4],LR:[.7,.55,.5],ANG:[.9,.85,.8],Q:[.5,.5,.55],up:.03,droop:.05,lean:.35,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.6),sprayL:.85,spacing:.24,bark:[.38,.35,.3],fissure:.35,tint:[1.2,1.22,.85]}];function qv(n,t){const e=Ao(t),i=2.3,s=n.H,o=[],r=[],a=Cn(0,1,0),c=Cn(),l=Cn(),u=[.7,.5,.4,.35],h=.1+s*.016;function d(b,S,A){const E=S.clone();E.y=E.y*.6+(e()-.3)*.5,E.normalize();const y=Cn().crossVectors(E,a);y.lengthSq()<1e-4&&y.set(1,0,0),y.normalize().applyAxisAngle(E,(e()-.5)*2.2);const w=Cn().crossVectors(y,E).normalize();w.y<0&&(w.negate(),y.negate()),r.push({b:b.clone(),ax:E,n:w,side:y,L:n.sprayL*(.8+.4*e()),ord:A})}function f(b,S,A,E,y,w){const T=Math.max(2,Math.round(A/u[y])),R=A/T,I=[b.clone()],F=[E],P=S.clone(),z=b.clone(),L=y<3?n.nl[y]:0,U=y===0?n.crown:y===1?.25:.3,O=[];for(let Mt=0;Mt<L;Mt++)O.push(U+(.94-U)*(Mt+.25+.5*e())/L);let j=0,Y=E,ot=e()*Ea,ft=e()<.5?1:-1;for(let Mt=1;Mt<=T;Mt++){const nt=Mt/T;for(y===0?(P.x+=(e()-.5)*.08+(n.lean||0)*.06*(1-nt),P.z+=(e()-.5)*.08,P.y+=n.up):(P.x+=(e()-.5)*.18,P.z+=(e()-.5)*.18,P.y+=y===1?n.up*(1-nt)-n.droop*nt*1.5:-n.droop*(.5+nt)),P.normalize(),z.addScaledVector(P,R);j<L&&O[j]<=nt;){const D=O[j++],k=Math.max(Y*(n.Q[y]+.1*(e()-.5)),.006);if(k>=Y*.95)break;Y=Math.pow(Math.pow(Y,i)-Math.pow(k,i),1/i);let W,$;const Z=n.ANG[y]*(.85+.3*e());if(y===0){ot+=_h,c.set(Math.cos(ot),0,Math.sin(ot));const N=(D-n.crown)/(1-n.crown),tt=Z*(1.15-.35*N);W=P.clone().multiplyScalar(Math.cos(tt)).addScaledVector(c,Math.sin(tt)).normalize(),$=s*n.LR[0]*n.shape(N)*(.85+.3*e())}else ft=-ft,c.crossVectors(P,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(ft),l.crossVectors(c,P).normalize(),c.addScaledVector(l,(e()-.35)*.7).normalize(),W=P.clone().multiplyScalar(Math.cos(Z)).addScaledVector(c,Math.sin(Z)).normalize(),$=A*n.LR[y]*(1.1-.5*D)*(.85+.3*e());const et=(nt-D)*T*R,lt=z.clone().addScaledVector(P,-et);y<3&&f(lt,W,Math.max($,.4),k,y+1)}if(I.push(z.clone()),F.push(Math.max(Y*(1-.2*nt),.005)),y===3||y===2&&nt>.3||y===1&&nt>.7){const D=I[Mt-1],k=Math.max(1,Math.round(R/n.spacing));for(let W=0;W<k;W++){if(e()>n.fill)continue;const $=(W+.2+.6*e())/k;l.copy(D).lerp(z,$),c.crossVectors(P,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(W%2?1:-1),d(l,P.clone().multiplyScalar(.6).addScaledVector(c,.8).normalize(),y)}}}y>=2&&d(z,P,y),o.push({pts:I,radii:F,ord:y})}const g=n.stems||1;for(let b=0;b<g;b++){const S=b*_h+e(),A=g>1?(n.lean||0)*(b?1:.4):n.lean||0,E=Cn(Math.cos(S)*A+(e()-.5)*.1,1,Math.sin(S)*A+(e()-.5)*.1).normalize();f(Cn(Math.cos(S)*.15*(g>1),-.3,Math.sin(S)*.15*(g>1)),E,s*(n.name.startsWith("peuplier")?.97:.82)*(b?.8:1),h*(g>1?.7:1),0)}const v=r.map(b=>Math.hypot(b.b.x,b.b.z)).sort((b,S)=>b-S),p=Math.max(...r.map(b=>b.b.y))+.4,m=n.R/(v[Math.floor(v.length*.9)]+.3),x=n.H/p,M=Math.sqrt(m*x),_=b=>{b.x*=m,b.z*=m,b.y=(b.y+.3)*x-.3};for(const b of o)b.pts.forEach(_),b.radii=b.radii.map(S=>S*M);for(const b of r)_(b.b);return{axes:o,sprays:r}}function Xv(n,t){const e=[],i=[],s=[],o=[],r=[],a=[9,6,4,3],c=n.slice().sort((v,p)=>v.ord-p.ord),l=[0,0,0,0],u=Cn(),h=Cn(),d=Cn(),f=Cn();for(const v of c){const p=a[v.ord],m=v.pts,x=v.radii,M=e.length/3;let _=0;u.subVectors(m[1],m[0]).normalize(),h.set(0,1,0).cross(u),h.lengthSq()<1e-4&&h.set(1,0,0).cross(u),h.normalize();for(let b=0;b<m.length;b++){b>0&&(_+=m[b].distanceTo(m[b-1])),f.subVectors(m[Math.min(b+1,m.length-1)],m[Math.max(b-1,0)]).normalize(),h.addScaledVector(f,-h.dot(f)).normalize(),d.crossVectors(f,h);const S=v.ord===0?1+.6*Math.exp(-(m[b].y+.3)*2.2):1;for(let A=0;A<=p;A++){const E=A/p*Ea,y=Math.cos(E),w=Math.sin(E),T=h.x*y+d.x*w,R=h.y*y+d.y*w,I=h.z*y+d.z*w,F=x[b]*S;e.push(m[b].x+T*F,m[b].y+R*F,m[b].z+I*F),i.push(T,R,I),s.push(A/p*Math.max(1,Math.round(x[0]*12)),_),o.push(v.ord,x[b])}}for(let b=0;b<m.length-1;b++)for(let S=0;S<p;S++){const A=M+b*(p+1)+S,E=A+p+1;r.push(A,E,A+1,A+1,E,E+1)}l[v.ord]=r.length}for(let v=1;v<4;v++)l[v]=Math.max(l[v],l[v-1]);const g=new fs;return g.setAttribute("position",new Xt(e,3)),g.setAttribute("normal",new Xt(i,3)),g.setAttribute("uv",new Xt(s,2)),g.setAttribute("wdata",new Xt(o,2)),g.setIndex(r),{geometry:g,counts:l}}function jv(n,t,e){const i=Ao(e*7+1);for(let M=n.length-1;M>0;M--){const _=i()*(M+1)|0;[n[M],n[_]]=[n[_],n[M]]}const s=Cn();for(const M of n)s.add(M.b);s.multiplyScalar(1/n.length);let o=0,r=0;for(const M of n)o=Math.max(o,Math.hypot(M.b.x-s.x,M.b.z-s.z)),r=Math.max(r,Math.abs(M.b.y-s.y));const a=[],c=[],l=[],u=[],h=[],d=[],f=[],g=[],v=Cn(),p=Cn(),m=Cn(0,-1,0);n.forEach((M,_)=>{const b=M.L,S=M.L,A=.12+.1*i(),E=.1+.15*i(),y=M.b.clone().addScaledVector(M.ax,S*.5);v.subVectors(y,s),v.x/=o+.5,v.z/=o+.5,v.y/=r+.5;const w=Math.min(1.2,v.length()),T=v.clone().normalize().multiplyScalar(.8).add(Cn(0,.35,0)).normalize(),R=(.25+.75*yh(.2,1,w))*(.75+.25*yh(-1,1,v.y)),I=i(),F=.85+.3*i(),P=_/n.length,z=a.length/3;for(let L=0;L<=1;L++)for(let U=0;U<=2;U++){const O=U/2,j=L,Y=O-.5;p.copy(M.b).addScaledVector(M.ax,j*S).addScaledVector(M.side,Y*b).addScaledVector(M.n,-Math.abs(Y)*b*A).addScaledVector(m,j*S*E),a.push(p.x,p.y,p.z),c.push(y.x,y.y,y.z),l.push(M.n.x,M.n.y,M.n.z),u.push(M.ax.x,M.ax.y,M.ax.z,j),h.push(O,j),d.push(R,I,F,P),f.push(T.x,T.y,T.z)}for(let L=0;L<2;L++){const U=z+L,O=U+1,j=U+3,Y=U+4;g.push(U,O,j,O,Y,j)}});const x=new fs;return x.setAttribute("position",new Xt(a,3)),x.setAttribute("center",new Xt(c,3)),x.setAttribute("normal",new Xt(l,3)),x.setAttribute("axis",new Xt(u,4)),x.setAttribute("uv",new Xt(h,2)),x.setAttribute("sdata",new Xt(d,4)),x.setAttribute("crown",new Xt(f,3)),x.setIndex(g),{geometry:x,count:n.length,perSpray:12,top:Math.max(...n.map(M=>M.b.y))+.5}}function yh(n,t,e){const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const Uf=`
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
`,Ff=`
  uniform vec3 sunDir, sunColor, skyLight;
`,Yv=Uf+`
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
`,$v=Ff+`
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
    float alpha = A.a * (1. + .07 * lod);
    // Ramilles nues : au loin, le lacis de brindilles plus fines qu'un pixel fait une masse grise continue (IMG_3019 :
    // rideau d'arbres nus sombre dans la brume), pas quelques traits isolés.
    if (cell > 2.5) alpha *= 1. + .9 * lod;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 panel = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    alpha *= smoothstep(.06, .3, abs(dot(panel, V)));
    if (alpha < .24) discard;
    vec3 Ns = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
    vec3 Tt = normalize(vT - Ns * dot(vT, Ns));
    vec3 Bt = cross(Tt, Ns);
    vec3 r = texture2D(relief, uv).xyz * 2. - 1.;
    // x de la case = côté du rameau, y = sa tige
    vec3 Nl = normalize(-Bt * r.x + Tt * r.y + Ns * max(.2, r.z));
    vec3 N = normalize(mix(vCrown, Nl, .5));
    float ao = vData.x;
    float pockets = sin(vWorld.x*3.1+sin(vWorld.z*5.)) * sin(vWorld.y*3.9+vSeed);
    ao *= .78 + .22 * pockets;
    // ombre propre du houppier : le côté tourné vers le soleil est éclairé, l'autre l'est par la lumière qui traverse
    float self = smoothstep(-.55, .45, dot(vCrown, sunDir)) * mix(.14, .74, ao);
    float NL = dot(N, sunDir);
    float diffuse = max(0., NL * .7 + .3);
    float back = pow(max(0., dot(-V, sunDir)), 3.) * (.35 + .65 * (1. - self)) * .55;
    vec3 H = normalize(sunDir + V);
    float spec = pow(max(0., dot(Nl, H)), 40.) * .085 * self;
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
               + skyLight * (.18 + .82 * ao) * (.68 + .32 * N.y);
    vec3 outC = col * light;
    // la cuticule renvoie la lumière blanche du ciel sur les feuilles les plus éclairées
    float luma = dot(outC, vec3(.21, .72, .07));
    outC = mix(outC, vec3(luma), .04 + .1 * smoothstep(.12, .45, luma));
    gl_FragColor = vec4(outC, smoothstep(.2,.82,alpha));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Zv=Uf+`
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
`,Kv=Ff+`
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
`;function bh(n,t){const{uniforms:e,vertexShader:i}=n.material,s=`
    #include <packing>
    uniform sampler2D albedo;
    varying vec2 vUv;
    varying float vCell;
    void main() {
      #ifdef LEAVES
        vec2 st = clamp(vUv,.004,.996);
        float cell = floor(vCell+.5);
        vec2 uv = (vec2(mod(cell,2.),floor(cell*.5)) + vec2(st.x,1.-st.y))*.5;
        float opacity = texture2D(albedo,uv).a;
        if(opacity < (cell > 2.5 ? .075 : .36)) discard;
      #endif
      gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
    }`;n.customDepthMaterial=new Ge({uniforms:e,vertexShader:i,fragmentShader:s,defines:t?{LEAVES:1}:{}}),n.castShadow=!0}const ta=[{d:37,keep:1,wood:3},{d:79,keep:.36,wood:2},{d:145,keep:.155,wood:1}];function Jv(n){return Wv.map((t,e)=>{const i=qv(t,100+e*17),s=Xv(i.axes),o=jv(i.sprays,t,100+e);return n&&(o.count=Math.round(o.count*.6)),{sp:t,wood:s,leaves:o,top:o.top}})}async function Qv(n,{low:t,orthoColor:e,list:i}){const s=i||(await(await fetch(n.url("trees.json"))).json()).filter(([b,S])=>!(b===-783&&S===-247||b===-779&&S===-267||b===-731&&S===-311)),o=new Re;o.name="arbres";const r=Gv(t?512:1024),a={sunDir:{value:new q(0,1,0)},sunColor:{value:new Bt(1,1,1)},skyLight:{value:new Bt(.4,.45,.55)},time:{value:0},wind:{value:.5}},c=Hs.clone(Kt.fog),l={albedo:{value:r.albedo},relief:{value:r.normal},autumn:{value:0},leafAmount:{value:1}},u=Jv(t),h=Ao(99);if(!i){const b=Ao(826),S=new Bt,A=[];for(const[E,y,w,T]of s)if(!(w<8||E<-640||E>730||y<-590||y>480||n.heightAt(E,y)>5))for(let R=0;R<4;R++){const I=b()*Ea,F=T*(.68+b()),P=E+F*Math.cos(I),z=y+F*Math.sin(I);if(n.heightAt(P,z)<.12||(e(P,z,S),S.g<S.r||S.g<S.b||S.r>.19))continue;const L=3+b()*Math.min(9,w*.61);A.push([P,z,L,L*(.35+b()*.23),0,b()>.5?2:7])}s.push(...A,[-762,-318.21,6.8,3.44,0,0],[-773,-322.7,12,5,0,7],[-748.04,-323.8,4.2,2.1,0,1],[-741.61,-320.6,6.6,3.6,0,1],[-736.5,-301,7.9,3.27,0,7],[-732.5,-298,7,3.68,0,2],[-756.83,-284.04,8,4.31,0,3,!0],[-756.39,-280.61,8.7,3.65,0,3,!0],[-738.73,-278.79,7.59,4.37,0,2],[-697.35,-337,11,4,0,1],[-682.34,-337,8.74,4.38,0,2],[-687,-339.2,7.64,4,0,0],[-772,-236,6.2,3.6,0,0],[-782,-237,4,2,0,0],[-792,-241,4.2,2,0,2],[-800,-232,9,4,0,6],[-780,-275,13,5.9,0,3,!0],[-771,-272,11,4.4,0,3,!0],[-759,-283,8,4,0,7],[-773,-287,13,5,0,1],[-738,-303,9,4,0,6],[-727,-277,8,4.5,0,0],[-724,-280,9.3,4,0,0],[-721,-277,8,4,0,0],[-713,-251,6,3.8,0,7],[-723,-254,4.4,2.4,0,2]),s.push([-588,-455,14,7.8,0,3,!0],[-493,-438,16,8,0,3,!0],[-459,-435,15,7,0,3,!0],[-46,79,13,6.4,0,3,!0])}const d=s.map(([b,S,A,E,y,w,T])=>{const R=n.heightAt(b,S);let I;if(w!=null)I=w;else if(y===1)I=h()<.6?4:5;else if(R<1.6){const O=h();I=O<.35?3:O<.55?2:O<.75?A>9?6:2:7}else{const O=h();I=A>14?O<.5?1:6:O<.3?6:O<.45?7:0}const F=u[I].sp,P=A/u[I].top,z=Math.min(P*1.5,Math.max(P*.65,E/F.R)),L=new Bt;e(b,S,L);const U=L.r*.3+L.g*.59+L.b*.11;return L.lerp(new Bt(.085,.155,.055),U<.02?.8:.5).multiplyScalar(.85+.3*h()),L.r*=F.tint[0],L.g*=F.tint[1],L.b*=F.tint[2],F.silver&&L.lerp(new Bt(.15,.17,.13),F.silver),L.lerp(new Bt(.053,.098,.025),.48),L.multiplyScalar(Math.min(1,.147/L.g)),{k:I,x:b,y:R,z:S,h:A,rad:E,willow:T,rot:h()*Ea,sx:z,sy:P,seed:h(),col:L}}),f=Hv(d,{...a,...c,...l},t);o.add(f);const g=[];u.forEach((b,S)=>{const A=d.filter(w=>w.k===S).length,E={...a,...c,...l,lodScale:{value:1},cellLeaf:{value:b.sp.cell}},y={...a,...c,lodScale:{value:1},barkColor:{value:new Bt(...b.sp.bark)},fissure:{value:b.sp.fissure},snowy:{value:0}};ta.forEach((w,T)=>{const R=new qn(new Float32Array(A*4),4).setUsage(go),I=new qn(new Float32Array(A*4),4).setUsage(go),F=new qn(new Float32Array(A*3),3).setUsage(go),P=new fs;for(const ot of["position","center","normal","axis","uv","sdata","crown"])P.setAttribute(ot,b.leaves.geometry.getAttribute(ot));P.setIndex(b.leaves.geometry.getIndex());const z=Math.max(1,Math.round(b.leaves.count*w.keep));P.setDrawRange(0,z*b.leaves.perSpray),P.setAttribute("iPos",R),P.setAttribute("iSize",I),P.setAttribute("iTint",F),P.instanceCount=0,P.boundingSphere=new Ti(new q,1e6);const L=new Ge({uniforms:{...E,lodScale:{value:Math.min(5,1/Math.sqrt(z/b.leaves.count))}},alphaToCoverage:!t,vertexShader:Yv,fragmentShader:$v,fog:!0,side:ze}),U=new Tt(P,L);U.frustumCulled=!1,o.add(U);const O=new fs;for(const ot of["position","normal","uv","wdata"])O.setAttribute(ot,b.wood.geometry.getAttribute(ot));O.setIndex(b.wood.geometry.getIndex()),O.setDrawRange(0,b.wood.counts[w.wood]),O.setAttribute("iPos",R),O.setAttribute("iSize",I),O.setAttribute("iTint",F),O.instanceCount=0,O.boundingSphere=P.boundingSphere;const j=new Ge({uniforms:y,vertexShader:Zv,fragmentShader:Kv,fog:!0}),Y=new Tt(O,j);Y.frustumCulled=!1,o.add(Y),(T===0||T===1&&!t)&&(bh(Y,!1),bh(U,!0)),g.push({k:S,li:T,iPos:R,iSize:I,iTint:F,geos:[P,O]})})});const v=new q(1e9,0,0);let p=0;function m(b){const S=b.position.x,A=b.position.z,E=t?75:Fe.clamp(5200/b.fov,96,145);if(Math.hypot(S-v.x,A-v.z)<3&&Math.abs(b.position.y-v.y)<3&&Math.abs(E-p)<1)return;p=E,f.material.uniforms.limit.value=E,v.copy(b.position);const y=g.map(()=>0);for(const w of d){const T=Math.hypot(w.x-S,w.z-A,w.y-b.position.y);if(T>E+4)continue;let R=0;for(;R<ta.length-1&&T>ta[R].d;)R++;const I=w.k*ta.length+R,F=g[I],P=y[I]++;F.iPos.array.set([w.x,w.y,w.z,w.rot],P*4),F.iSize.array.set([w.sx,w.sy,w.seed,0],P*4),F.iTint.array.set([w.col.r,w.col.g,w.col.b],P*3)}g.forEach((w,T)=>{for(const R of[w.iPos,w.iSize,w.iTint])R.needsUpdate=!0,R.clearUpdateRanges?.();for(const R of w.geos)R.instanceCount=y[T]})}function x(b,S){const A=Math.round((Date.UTC(2001,b,S)-Date.UTC(2001,0,1))/864e5),E=(T,R,I)=>Math.min(1,Math.max(0,(I-T)/(R-T))),y=A<200?E(95,130,A):1-.98*E(275,310,A),w=A<200?0:E(255,300,A);return{leaves:y,autumn:w}}const M=new Kl;function _(b,S,A){A&&m(A),a.sunDir.value.copy(b.sunDir),a.sunColor.value.copy(b.sunColor),a.skyLight.value.copy(b.skyLight),a.time.value=M.getElapsedTime(),S.windSpeed!=null&&(a.wind.value=Math.min(2,.2+S.windSpeed/6));const E=x(S.month,S.day);l.leafAmount.value=E.leaves,l.autumn.value=E.autumn}return{group:o,update:_,sort:m,trees:d,species:u}}const ma={x:-701.64,z:-270.91,heading:103.67,pitch:-3.4,fov:34};function Nf(n,t){const e=(ma.heading+(n-.5)*25.83)*Math.PI/180;return[ma.x+Math.sin(e)*t,ma.z-Math.cos(e)*t]}function tx(n){const t=n.meta.lake.islands[0]||[[120,-300]],e=t.reduce((o,[r,a])=>[o[0]+r/t.length,o[1]+a/t.length],[0,0]),i=n.meta.works.find(o=>o.nature==="Barrage"),s=i?i.line.reduce((o,[r,a])=>[o[0]+r/i.line.length,o[1]+a/i.line.length],[0,0]):[1029,192];return[{id:"photo1",label:"Rive ouest, face à la Motte",mode:"pied",...ma,ambiance:{date:"2026-06-20",h:17.75,sky:"cumulus",wind:2,from:90}},{id:"roseaux",label:"Rive nord-ouest, les roseaux",mode:"pied",x:-697.2,z:-452.3,heading:112,pitch:-.7,fov:28.4,ambiance:{date:"2019-05-30",h:20.27,sky:"voile",wind:0,from:225,exposure:1.35}},{id:"basevoile",label:"Pelouse de la base de voile",mode:"pied",x:-664.58,z:-334.97,heading:141.86,pitch:.8,fov:70,ambiance:{date:"2025-11-09",h:11.9,sky:"nuageux",wind:1,from:225,exposure:.52,secchi:.45}},{id:"ponton",label:"Ponton de la base de voile",mode:"pied",x:-657,z:-348.5,heading:88,pitch:-2.4,fov:69.4,ambiance:{date:"2025-11-09",h:12.2,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"cygne",label:"Le cygne dans la brume (novembre)",mode:"pied",x:-732.9,z:-187.8,eye:1.53,heading:104,pitch:-4.72,fov:18.8,ambiance:{date:"2021-11-12",h:11.75,sky:"brume",wind:1,from:225,secchi:.45,exposure:1.25}},{id:"roseauxsud",label:"Les roseaux de la rive sud (novembre)",mode:"pied",x:-368.5,z:294.8,heading:39.7,pitch:-13,fov:54.9,ambiance:{date:"2021-11-13",h:11.7,sky:"couvert",wind:1,from:225,secchi:.45}},{id:"chemin",label:"Le chemin du bord du lac",mode:"pied",x:-131,z:287.5,heading:57,pitch:-7,fov:51.4,ambiance:{date:"2019-05-31",h:10.3,sky:"beau",wind:1,from:225}},{id:"louisette",label:"La Louisette, le petit canot vert",mode:"pied",x:-700.68,z:-259.286,heading:110.7,pitch:-17.32,fov:69.4,ambiance:{date:"2022-05-26",h:14.95,sky:"nuageux",wind:1,from:225,exposure:1.16}},{id:"pedalo",label:"La base de voile vue d'un pédalo",mode:"eau",x:-651,z:-272,eye:1.36,heading:309,pitch:.6,fov:69.4,ambiance:{date:"2022-05-26",h:15.13,sky:"sombre",wind:3,from:135}},{id:"maison",label:"Le jardin de la maison bleue",mode:"pied",x:-756.59,z:-240,eye:2.46,heading:300,pitch:-8.2,fov:76.6,ambiance:{date:"2025-06-21",h:8.52,exposure:1.34,sky:"beau",wind:1,from:225}},{id:"rue",label:"L'avenue, en face de l'aire de camping-cars",mode:"pied",x:-743.2,z:-232,heading:287,pitch:0,fov:50,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"avenue",label:"L’avenue vers le virage",mode:"pied",x:-750.9,z:-248.5,eye:2.41,heading:340,pitch:-5.7,fov:47.8,ambiance:{date:"2025-06-21",h:10.5,exposure:1.18,sky:"beau",wind:1,from:225}},{id:"virage",label:"Le virage",mode:"pied",x:-745.7,z:-289.97,eye:2.44,heading:351,pitch:-6.1,fov:56.9,ambiance:{date:"2025-06-21",h:12.46,exposure:1.18,sky:"beau",wind:1,from:225}},{id:"entree",label:"Base de voile, côté rue",mode:"pied",x:-731.2,z:-289.29,eye:2.42,heading:84.4,pitch:-2.2,fov:49.8,ambiance:{date:"2025-07-12",h:10.7,exposure:1.28,sky:"beau",wind:1,from:225}},{id:"approche",label:"Le carrefour vers la base de voile",mode:"pied",x:-742.75,z:-289.42,eye:2.45,heading:90.5,pitch:-5.35,fov:53,ambiance:{date:"2025-07-12",h:10.7,exposure:1.27,sky:"beau",wind:1,from:225}},{id:"parking",label:"Base de voile, les ateliers",mode:"pied",x:-709.6,z:-319.2,eye:2.42,heading:69.2,pitch:-5.3,fov:47,ambiance:{date:"2025-07-12",h:10.55,exposure:1.16,sky:"beau",wind:1,from:225}},{id:"aire-haut",label:"L’aire de camping-cars vue du ciel",mode:"vol",x:-760,z:-209,above:45,heading:40,pitch:-50,fov:68,ambiance:{date:"2025-06-21",h:14.2,sky:"beau",wind:1,from:225}},{id:"aire",label:"L’aire de camping-cars, vers le lac",mode:"pied",x:-742.38,z:-252.97,heading:126,pitch:-5.5,fov:59,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"hauteur",label:"En hauteur, depuis une fenêtre de l'étage",mode:"vol",x:-778.75,z:-246.4,above:6,heading:93,pitch:-10,fov:49,ambiance:{date:"2019-05-31",h:11.45,exposure:1.07,sky:"epars",wind:2,from:225}},{id:"amarrage",label:"Le ponton d'amarrage (rive sud)",mode:"pied",x:-556.65,z:256.47,heading:8.6,pitch:-6.4,fov:65.2,ambiance:{date:"2025-11-09",h:11.55,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"nuit",label:"Clair de lune sur la Motte",mode:"vol",x:-778.75,z:-246.4,above:6.37,heading:99.87,pitch:.47,fov:12.27,ambiance:{date:"2025-08-11",h:22.277,sky:"beau",wind:0,from:225}},{id:"colvert",label:"Un couple de colverts, tout près",mode:"pied",x:-730,z:-200.4,eye:.8,heading:101,pitch:-10,fov:38,ambiance:{date:"2026-04-18",h:10.5,sky:"cumulus",wind:1,from:225}},{id:"cygne-pres",label:"Un cygne, de près",mode:"pied",x:-732,z:-177,heading:98,pitch:-8.5,fov:21,ambiance:{date:"2026-05-10",h:17,sky:"voile",wind:0,from:225}},{id:"caravelle",label:"À la barre de la Caravelle",mode:"bateau",x:-560,z:-300,heading:120,pitch:-4,fov:62,ambiance:{date:"2026-06-20",h:15,sky:"cumulus",wind:3,from:225}},{id:"eau",label:"Au milieu du lac",mode:"eau",x:-180,z:40,heading:80,pitch:-3},{id:"ile",label:"Près de l'île aux hérons",mode:"eau",x:e[0]-70,z:e[1]+60,heading:50,pitch:-2},{id:"plage",label:"La plage",mode:"pied",x:790,z:470,heading:300,pitch:-3},{id:"barrage",label:"Le barrage (Durgeon)",mode:"pied",x:s[0]-25,z:s[1]+10,heading:60,pitch:-6},{id:"survol",label:"Survol du lac",mode:"vol",x:-900,z:700,y:180,heading:50,pitch:-16},{id:"motte",label:"Depuis la Motte de Vesoul",mode:"vol",x:2600,z:520,y:175,heading:285,pitch:-6}]}function ex(n,t,e,i,s){const o=new Set,r={mode:"pied",x:0,z:0,y:2,heading:0,pitch:0,speed:0,roll:0,bob:0,chase:!1,eye:1.65,eyeEau:1.05},a={forward:0,turn:0};let c=null;addEventListener("keydown",f=>{f.target.closest?.("input,select,textarea")||f.metaKey||f.ctrlKey||f.altKey||(o.add(f.code),r.mode==="bateau"&&f.code==="KeyV"&&(r.chase=!r.chase),r.mode==="bateau"&&f.code==="KeyR"&&(s.state.auto=!0))}),addEventListener("keyup",f=>o.delete(f.code)),addEventListener("blur",()=>o.clear()),t.addEventListener("pointerdown",f=>{c={x:f.clientX,y:f.clientY,id:f.pointerId},t.setPointerCapture(f.pointerId)}),t.addEventListener("pointermove",f=>{if(!c||c.id!==f.pointerId)return;const g=120/t.clientHeight*(n.fov/60);r.heading-=(f.clientX-c.x)*g*.9,r.pitch=Fe.clamp(r.pitch-(f.clientY-c.y)*g*.9,-85,80),c.x=f.clientX,c.y=f.clientY});const l=f=>{c?.id===f.pointerId&&(c=null)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("wheel",f=>{f.preventDefault(),n.fov=Fe.clamp(n.fov*Math.exp(f.deltaY*.001),12,75),n.updateProjectionMatrix()},{passive:!1});function u(f){Object.assign(r,{mode:f.mode,x:f.x,z:f.z,heading:f.heading,pitch:f.pitch,speed:0,eye:f.eye??1.65,eyeEau:f.eye??1.05}),f.mode==="bateau"&&(s.launch(f.x,f.z,f.heading),r.heading=0),r.y=f.above!=null?e.heightAt(f.x,f.z)+f.above:f.y??0,n.fov=f.fov??55,n.updateProjectionMatrix()}const h=(f,g)=>e.heightAt(f,g)<-.25;function d(f){const g=R=>o.has(R),v=(g("KeyW")||g("ArrowUp")||g("KeyZ")?1:0)-(g("KeyS")||g("ArrowDown")?1:0)+a.forward,p=(g("KeyD")?1:0)-(g("KeyA")||g("KeyQ")&&r.mode!=="vol"?1:0),m=(g("ArrowRight")?1:0)-(g("ArrowLeft")?1:0)+a.turn;if(r.mode==="bateau"){s.update(f,{rudder:Fe.clamp(m+p,-1,1),sheet:-v}),s.eye(n,r,r.chase),Object.assign(r,{x:s.state.x,z:s.state.z});return}s?.update(f),r.heading+=m*f*45;const x=g("ShiftLeft")||g("ShiftRight"),M=r.mode==="vol"?x?160:45:r.mode==="eau"?2.2:x?8.6:3.6,_=v*M;r.speed+=(_-r.speed)*Math.min(1,f*(r.mode==="eau"?.8:9));const b=r.heading*Math.PI/180,S=Math.sin(b),A=-Math.cos(b);let E=r.x+(S*r.speed+-A*p*M*.84)*f,y=r.z+(A*r.speed+S*p*M*.84)*f;r.mode==="pied"&&h(E,y)&&(E=r.x,y=r.z,r.speed=0),r.mode==="eau"&&!h(E,y)&&(E=r.x,y=r.z,r.speed=0),r.x=E,r.z=y;const w=e.heightAt(r.x,r.z);let T;if(r.mode==="pied")T=Math.max(w,.2)+r.eye;else if(r.mode==="eau"){const R=i.heightAt(r.x,r.z),I=i.heightAt(r.x-A*.8,r.z+S*.8)-i.heightAt(r.x+A*.8,r.z-S*.8);r.bob+=(R-r.bob)*Math.min(1,f*3),r.roll+=(I*.35-r.roll)*Math.min(1,f*2),T=r.eyeEau+r.bob}else{const R=(g("KeyE")||g("Space")?1:0)-(g("KeyC")||g("KeyQ")?1:0);r.y=Math.max(w+3,r.y+R*f*M*.6),T=r.y}n.position.set(r.x,T,r.z),n.rotation.set(0,0,0,"YXZ"),n.rotation.order="YXZ",n.rotation.y=-b,n.rotation.x=r.pitch*Math.PI/180,n.rotation.z=r.mode==="eau"?r.roll:0}return{go:u,update:d,state:r,touch:a}}function nx(n,t,e){const i=new Re;i.position.set(n,0,t);const s=new Ge({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),o=[];for(let c=0;c<=12;c++){const l=c/12;o.push(new Dt(.3+.6*l*l+.15*Math.sin(l*3),l*e))}o.push(new Dt(0,e*1.02));const r=new Tt(new jl(o,16),s);i.add(r);const a=new Tt(new $e(3.2,4.5,1.6,20,1,!0).translate(0,.6,0),s);return i.add(a),{group:i,update(c){s.uniforms.time.value=c}}}function ix(n,t){const e=new Re;e.position.set(n,0,t);const i=new oe({color:16773754,emissive:3814672,roughness:.45}),s=new Tt(new $e(.07,.09,1.1,10).translate(0,.2,0),i);return e.add(s),e}function sx(n,t){const e=new Re;e.name="elements";const i=nx(325,139,19);e.add(i.group);const s=ix(...Nf(.778,74));e.add(s);function o(r,a,c=0,l=0){i.update(a),i.group.visible=c<.3&&!l,s.position.y=t.heightAt(s.position.x,s.position.z)-.05}return{group:e,update:o}}const ox=`
  attribute vec4 blade;   // x, z, y du sol, hauteur
  attribute vec4 shape;   // cap, inclinaison, largeur, graine
  uniform float time, windForce, fadeStart, fadeEnd;
  uniform vec2 windDir;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  #include <shadowmap_pars_vertex>
  void main() {
    float t = position.y;                       // 0 au pied, 1 à la pointe
    vec2 dir = vec2(cos(shape.x), sin(shape.x));
    vec3 side = vec3(-dir.y, 0., dir.x);
    vec3 base = vec3(blade.x, blade.z - .012, blade.y);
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
    vec4 worldPosition = vec4(p, 1.);
    vec3 transformedNormal = mat3(viewMatrix) * vNormal;
    #include <shadowmap_vertex>
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
    #include <logdepthbuf_vertex>
  }
`,rx=`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dull;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  #include <packing>
  uniform bool receiveShadow;
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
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
    // Hiver et fin d'automne : herbe plus sombre, olive et nettement moins saturée.
    float lum = dot(col, vec3(.3, .59, .11));
    col = mix(col, mix(vec3(lum), col, .45) * vec3(1., .97, .8) * .85, dull);
    float ao = mix(.1, 1., smoothstep(0., .9, vT));
    float NL = max(0., dot(N, sunDir));
    float back = pow(max(0., dot(-V, sunDir)), 3.) * .5;   // lumière à travers le brin
    // Plaques de soleil et d'ombre (relief fin, herbe couchée) : grandes taches douces.
    vec2 q = vWorld.xz * 2.4;
    float sunPatch = .5 + .22 * sin(q.x * 1.3 + sin(q.y * .9) * 1.7) + .18 * sin(q.y * 1.1 - q.x * .4)
                   + .1 * sin(vWorld.x * .4 + vWorld.z * .3);
    float direct = getShadowMask();
    vec3 light = direct * sunColor * (.13 + NL * .75 + back) * mix(.66, 1.36, smoothstep(.15, .85, sunPatch)) + skyLight * .84;
    gl_FragColor = vec4(col * light * ao, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ax(n){const e=[];let i=1e9,s=1e9,o=-1e9,r=-1e9;const a=new q,c=new q,l=new q,u=new q,h=new q;for(const v of n)v.updateMatrixWorld(!0),v.traverse(p=>{if(!p.isMesh||!p.geometry?.attributes.position||p.isInstancedMesh)return;const m=p.geometry.attributes.position,x=p.geometry.index,M=x?x.count:m.count;for(let _=0;_+2<M;_+=3){const b=x?x.getX(_):_,S=x?x.getX(_+1):_+1,A=x?x.getX(_+2):_+2;a.fromBufferAttribute(m,b).applyMatrix4(p.matrixWorld),c.fromBufferAttribute(m,S).applyMatrix4(p.matrixWorld),l.fromBufferAttribute(m,A).applyMatrix4(p.matrixWorld),u.subVectors(c,a),h.subVectors(l,a),u.cross(h);const E=u.length();E<1e-6||Math.abs(u.y)/E<.6||(e.push(a.x,a.z,c.x,c.z,l.x,l.z),i=Math.min(i,a.x,c.x,l.x),o=Math.max(o,a.x,c.x,l.x),s=Math.min(s,a.z,c.z,l.z),r=Math.max(r,a.z,c.z,l.z))}});if(!e.length)return()=>!1;const d=Math.ceil((o-i)/.2)+1,f=Math.ceil((r-s)/.2)+1;if(d*f>4e7)return()=>!1;const g=new Uint8Array(d*f);for(let v=0;v<e.length;v+=6){const[p,m,x,M,_,b]=e.slice(v,v+6),S=Math.floor((Math.min(p,x,_)-i)/.2),A=Math.ceil((Math.max(p,x,_)-i)/.2),E=Math.floor((Math.min(m,M,b)-s)/.2),y=Math.ceil((Math.max(m,M,b)-s)/.2),w=(M-b)*(p-_)+(_-x)*(m-b);if(!(Math.abs(w)<1e-9))for(let T=E;T<=y;T++)for(let R=S;R<=A;R++){const I=i+(R+.5)*.2,F=s+(T+.5)*.2,P=((M-b)*(I-_)+(_-x)*(F-b))/w,z=((b-m)*(I-_)+(p-_)*(F-b))/w;P>-.08&&z>-.08&&P+z<1.08&&(g[R+T*d]=1)}}return(v,p)=>{const m=Math.floor((v-i)/.2),x=Math.floor((p-s)/.2);return m>=0&&x>=0&&m<d&&x<f&&g[m+x*d]===1}}function cx(n,{low:t,shoreAt:e,orthoColor:i,covers:s=[]}){const o=ax(s),r=t?6e4:38e4,a=t?16:26,c=new fs,l=[-.5,0,0,.5,0,0,-.5,.58,0,.5,.58,0,0,1,0],u=[0,1,2,1,3,2,2,3,4];c.setAttribute("position",new Xt(l,3)),c.setIndex(u);const h=new qn(new Float32Array(r*4),4),d=new qn(new Float32Array(r*4),4);h.setUsage(go),d.setUsage(go),c.setAttribute("blade",h),c.setAttribute("shape",d),c.instanceCount=0,c.boundingSphere=new Ti(new q,1e5);const f=new Ge({lights:!0,uniforms:{...Hs.clone(Kt.lights),time:{value:0},windForce:{value:.3},windDir:{value:new Dt(1,0)},fadeStart:{value:a*.7},fadeEnd:{value:a},sunDir:{value:new q(0,1,0)},sunColor:{value:new Bt},skyLight:{value:new Bt},dull:{value:0}},vertexShader:ox,fragmentShader:rx,side:ze}),g=new Tt(c,f);g.name="herbe",g.receiveShadow=!0,g.frustumCulled=!1;const v=new Bt;let p=1e9,m=1e9,x=1e9;const M=(y,w,T)=>{let R=(Math.imul(y|0,73856093)^Math.imul(w|0,19349663)^Math.imul(T,83492791))>>>0;return R=Math.imul(R^R>>>13,1274126177)>>>0,((R^R>>>16)>>>0)/4294967296};function _(y,w){const T=n.groundAt(y,w);if(T<.12||e(y,w)<(Fv(y,w)>.5?1.1:.4)+.25*M(y*9,w*9,7)||o(y,w)||zv(y,w,.3*M(y*7,w*7,3)))return null;if(!S(y,w))return T;if(b)return null;let R=0;for(const[I,F]of[[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]])R+=S(y+I,w+F);return R>=3?null:T}let b=!1;function S(y,w){i(y+.8*(M(y*31,w*31,11)-.5),w+.8*(M(y*37,w*37,13)-.5),v);const T=Math.max(v.r,v.g,v.b),R=Math.min(v.r,v.g,v.b);return b=(T-R)/Math.max(T,.001)<.15&&v.r*.3+v.g*.59+v.b*.11>.3,b&&Uv(y,w)&&(b=!1),b||v.g-Math.max(v.r,v.b)*.92<-.02&&v.r+v.g+v.b>.35?1:0}function A(y,w,T){p=y,m=w,x=T;const R=h.array,I=d.array;let F=0;const P=.25,z=Math.ceil(a/P),L=Math.sin(T),U=-Math.cos(T),j=5e3*(2*Math.PI*.47)*8*Math.log((1+(a/4)**2)/(1+(.6/4)**2)),Y=Math.min(1,r*.92/j);for(let ot=-z;ot<=z&&F<r;ot++)for(let ft=-z;ft<=z&&F<r;ft++){const Mt=Math.floor(y/P)+ft,nt=Math.floor(w/P)+ot,D=(Mt+.5)*P,k=(nt+.5)*P,W=D-y,$=k-w,Z=Math.hypot(W,$);if(Z>a||Z<.6||(W*L+$*U)/Z<Math.cos(Math.PI*.47))continue;const et=5e3/(1+(Z/4)**2)*P*P*(Z<4?1:Y);let lt=Math.floor(et)+(M(Mt,nt,1)<et%1?1:0);if(!(!lt||_(D,k)===null))for(let tt=0;tt<lt&&F<r;tt++){const at=D+(M(Mt,nt,10+tt)-.5)*P,it=k+(M(Mt,nt,30+tt)-.5)*P,ut=M(Mt,nt,50+tt),Rt=.06+.09*M(Mt,nt,70+tt)**1.5+(ut>.993?.03:0);R[F*4]=at,R[F*4+1]=it,R[F*4+2]=n.groundAt(at,it),R[F*4+3]=Rt,I[F*4]=M(Mt,nt,90+tt)*Math.PI*2,I[F*4+1]=.2+1.1*M(Mt,nt,110+tt)**2,I[F*4+2]=.005+.006*M(Mt,nt,130+tt)+(ut>.993?.012:0),I[F*4+3]=ut,F++}}c.instanceCount=F,h.needsUpdate=!0,d.needsUpdate=!0}function E(y,w,T,R,I,F){const P=f.uniforms;if(F){const O=(Date.UTC(2001,F.month,F.day)-Date.UTC(2001,0,1))/864e5;P.dull.value=O>200?Fe.smoothstep(O,280,320):1-Fe.smoothstep(O,70,110)}P.time.value=T,P.sunDir.value.copy(R.sunDir),P.sunColor.value.copy(R.sunColor),P.skyLight.value.copy(R.skyLight),I&&(P.windDir.value.copy(I.state.dir),P.windForce.value=Math.min(1,.15+I.state.U/8));const z=n.heightAt(y.position.x,y.position.z);if(g.visible=y.position.y-z<12,!g.visible)return;const L=Math.hypot(y.position.x-p,y.position.z-m);let U=Math.abs(w-x)%(Math.PI*2);U>Math.PI&&(U=Math.PI*2-U),(L>3||U>.35)&&A(y.position.x,y.position.z,w)}return{mesh:g,update:E}}const fo={length:4.6,mass:210,crew:150,sail:12,boom:2.9,ceHeight:2.3},lx=1.2,tn=Math.PI/180,wh=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Of=fo.length,eu=n=>n<.4?-.17+.09*((.4-n)/.4)**2:-.17+.47*((n-.4)/.6)**2,Us=n=>n<.45?.51+.05*((.45-n)/.45)**2:.51+.21*((n-.45)/.55)**2,ga=n=>n<.5?.9-.28*((.5-n)/.5)**2:.9-.52*((n-.5)/.5)**2.2,kf=(n,t)=>(n-.5)*Of+.1*t*wh(.9,1,n)-.07*t*(1-wh(0,.1,n));function xr(n,t){const e=eu(n),i=Us(n),s=ga(n),o=.84*s,r=e+.06+.05*n,a=[0,e],c=[o*.85,e+(r-e)*.85],l=[s+(o-s)*.7,i+(r-i)*.7],u=[s,i],h=1-t,d=h*h*h*a[0]+3*h*h*t*c[0]+3*h*t*t*l[0]+t*t*t*u[0],f=h*h*h*a[1]+3*h*h*t*c[1]+3*h*t*t*l[1]+t*t*t*u[1];return[kf(n,t),f,d]}function As(n,t){let e=xr(n,0);if(t<=e[1])return 0;for(let i=1;i<=64;i++){const s=xr(n,i/64);if(s[1]>=t)return e[2]+(s[2]-e[2])*(t-e[1])/Math.max(1e-6,s[1]-e[1]);e=s}return e[2]}const yi=n=>n/Of+.5;function ux(){const i=[],s=[],o=[],r=[];for(let l=0;l<=48;l++){const u=l/48,h=Us(u),d=[];for(let f=-18;f<=18;f++){const g=xr(u,Math.abs(f)/18),v=[g[0],g[1],Math.sign(f)*g[2]];d.push(v),i.push(...v),s.push(v[1],h-v[1])}r.push(d)}for(let l=0;l<48;l++)for(let u=0;u<36;u++){const h=l*37+u,d=(l+1)*37+u,f=h+1,g=d+1;o.push(h,d,f,d,g,f)}const a=new we;a.setAttribute("position",new Xt(i,3)),a.setAttribute("aHull",new Xt(s,2)),a.setIndex(o),a.computeVertexNormals();const c=(l,u,h)=>{const d=[],f=[],g=Us(u),v=l.reduce((M,_)=>M+_[0],0)/l.length,p=(eu(u)+g)/2,m=l.length;for(let M=0;M<m;M++){const _=l[M],b=l[(M+1)%m],S=h?[[v,p,0],b,_]:[[v,p,0],_,b];for(const A of S)d.push(...A),f.push(A[1],g-A[1])}const x=new we;return x.setAttribute("position",new Xt(d,3)),x.setAttribute("aHull",new Xt(f,2)),x.computeVertexNormals(),x};return{g:a,stern:c(r[0],0,!1),bow:c(r[48],1,!0),ring:r}}function Bf(n,t,e,i){const s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);const o=new Gs(s);return o.colorSpace=Ke,o.anisotropy=4,i&&(o.wrapS=o.wrapT=_n,o.repeat.set(...i)),o}let wl=1234;const ns=()=>(wl=wl*16807%2147483647)/2147483647;function Sh(n,t){return Bf(512,256,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<260;o++){const r=ns()*s,a=.05+.12*ns();e.strokeStyle=ns()<.5?`rgba(40,15,5,${a})`:`rgba(255,210,160,${a*.6})`,e.lineWidth=.5+ns()*1.8,e.beginPath(),e.moveTo(0,r);for(let c=0;c<=i;c+=32)e.lineTo(c,r+Math.sin(c*.02+o)*2.5*ns());e.stroke()}if(t){e.fillStyle="rgba(20,8,2,.85)";for(let o=1;o<t;o++)e.fillRect(0,o*s/t-1.5,i,3)}},[1,1])}function Ec({main:n,number:t,mirror:e,numberV:i,w:s=512,h:o=1024}){return Bf(s,o,r=>{r.fillStyle="#f2f0e9",r.fillRect(0,0,s,o);for(let c=0;c<2500;c++)r.fillStyle=`rgba(${ns()<.5?"0,0,0":"255,255,255"},.035)`,r.fillRect(ns()*s,ns()*o,2,2);r.lineWidth=2;for(let c=.085;c<.97;c+=.085){const l=(1-c)*o;r.strokeStyle="rgba(120,115,105,.55)",r.beginPath(),r.moveTo(0,l+10),r.lineTo(s,l-6),r.stroke(),r.strokeStyle="rgba(150,145,135,.35)",r.beginPath(),r.moveTo(0,l+16),r.lineTo(s,l),r.stroke()}r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,0,s*.025,o),r.fillStyle="rgba(175,170,160,1)",r.fillRect(s*.985,0,s*.015,o),r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,o*.985,s,o*.015);const a=(c,l,u)=>{for(let h=3;h>=1;h--)r.fillStyle=`rgba(${215-h*8},${210-h*8},${198-h*8},.95)`,r.strokeStyle="rgba(130,125,115,.6)",r.beginPath(),r.ellipse(c,l,u*h/3,u*h/3*.5,0,0,Math.PI*2),r.fill(),r.stroke()};if(a(0,o,s*.13),a(s,o,s*.13),r.fillStyle="rgba(200,195,183,.95)",r.fillRect(0,0,s,o*.06),r.strokeStyle="rgba(130,125,115,.6)",r.strokeRect(0,0,s,o*.06),n)for(const c of[.2,.4,.6,.8]){const l=(1-c)*o;r.fillStyle="rgba(225,221,210,1)",r.fillRect(s*.74,l-9,s*.26,18),r.strokeStyle="rgba(110,105,95,.7)",r.strokeRect(s*.74,l-9,s*.26,18)}else for(const[c,l]of[[.3,"#c0392b"],[.5,"#1e8449"],[.7,"#c0392b"]])r.strokeStyle=l,r.lineWidth=4,r.beginPath(),r.moveTo(s*.14,(1-c)*o),r.lineTo(s*.24,(1-c)*o+6),r.stroke();t&&(r.save(),r.translate(s*.5,(1-i)*o),r.scale(e?-1:1,.5),r.fillStyle="#1b2d66",r.font=`bold ${s*.26}px Arial, Helvetica, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(t,0,0),r.restore())})}function Ac(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        { float bl = max(0., -dot(normal, directionalLights[0].direction));
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * bl * ${t.toFixed(2)}; }
      #endif`)},n}function Eh(n,t){const{nu:e,nv:i}=t,s=new we,o=new Float32Array((e+1)*(i+1)*3),r=new Float32Array((e+1)*(i+1)*2),a=[];let c=0;for(let u=0;u<=i;u++)for(let h=0;h<=e;h++)r[c++]=h/e,r[c++]=u/i;for(let u=0;u<i;u++)for(let h=0;h<e;h++){const d=u*(e+1)+h,f=d+1,g=d+e+1,v=g+1;a.push(d,f,v,d,v,g)}s.setAttribute("position",new ln(o,3)),s.setAttribute("uv",new ln(r,2)),s.setIndex(a);const l=new Re;for(const u of n)l.add(new Tt(s,u));return l.userData={...t,geo:s},l}function Ah(n,t,e,i,s,o,r){const{nu:a,nv:c,luff:l,chord:u,elev:h,geo:d}=n.userData,f=d.attributes.position.array,g=Math.cos(h),v=Math.sin(h);let p=0;for(let m=0;m<=c;m++){const x=m/c,M=u(x),_=i*tn*Math.pow(x,1.2),b=Math.cos(_),S=Math.sin(_),A=e*(1+.25*Math.sin(Math.PI*x))*(1-.35*x);for(let E=0;E<=a;E++){const y=E/a,w=y*M,T=A*M*Math.sin(Math.PI*Math.pow(y,.85)),R=s*.07*M*Math.sin(y*11-r*24+x*6)*Math.sin(Math.PI*y)+o*.012*Math.sin(r*31+x*13)*y**4,I=T+R;f[p++]=-g*b*w+S*I,f[p++]=x*l+v*w,f[p++]=t*(g*S*w+b*I)}}d.attributes.position.needsUpdate=!0,d.computeVertexNormals()}function hx(n){const t=Math.max(0,n)*tn,e=n<=0?0:1.45*Math.sin(2*t)*(n<22?1:.8+.2*Math.cos(Math.min(1,(n-22)/40)*Math.PI)),i=.12+1.25*Math.sin(t)**2;return{CL:e,CD:i}}const fx=`
  varying vec2 vLocal, vWorldXZ;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vLocal = position.xz;
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorldXZ = w.xz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }`,dx=`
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
  }`;function px(n,t){const e=new Re,i=new Re;e.add(i),wl=1234;const s=new Cs({color:16777215,roughness:.32,clearcoat:1,clearcoatRoughness:.12});s.onBeforeCompile=Ot=>{Ot.vertexShader=Ot.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aHull;
varying vec2 vHull;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHull = aHull;`),Ot.fragmentShader=Ot.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vHull;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 navy = vec3(.025, .05, .14);
        float aa = fwidth(vHull.x) + fwidth(vHull.y);
        float band = smoothstep(.105 + aa, .105 - aa, vHull.y);
        float boot = smoothstep(.025 + aa, .025 - aa, abs(vHull.x - .055));
        vec3 hc = mix(vec3(.93, .93, .91), navy, max(band, boot));
        hc = mix(hc, vec3(.62, .66, .62), smoothstep(.03, .0, vHull.x));
        diffuseColor.rgb = hc;`)};const o=new oe({color:15197663,roughness:.7,side:vn}),r=new oe({color:15658214,roughness:.75,side:ze}),a=new Cs({map:Sh("#6e3417"),roughness:.38,clearcoat:.8,clearcoatRoughness:.2}),c=Sh("#a06a3a",6);c.wrapS=c.wrapT=_n,c.repeat.set(3,1);const l=new Cs({map:c,roughness:.5,clearcoat:.5,clearcoatRoughness:.3,side:ze}),u=new oe({color:13620442,roughness:.32,metalness:.25}),h=new oe({color:1776671,roughness:.55}),d=new oe({color:9080984,roughness:.3,metalness:.4}),f=new oe({color:15328210,roughness:.9}),g=new oe({color:2772890,roughness:.85}),v=(Ot,ae,fe,yt)=>(Array.isArray(ae)?Ot.position.set(...ae):Ot.position.set(ae,fe,yt),Ot),{g:p,stern:m,bow:x,ring:M}=ux();for(const Ot of[p,m,x])i.add(new Tt(Ot,s),new Tt(Ot,o));const _=new $e(1,1,1,6,1);_.translate(0,.5,0);const b=new q(0,1,0),S=new q,A=new q,E=new q;function y(Ot,ae,fe,yt){S.set(...ae),A.set(...fe),E.subVectors(A,S);const gt=E.length();return Ot.position.copy(S),Ot.quaternion.setFromUnitVectors(b,E.normalize()),Ot.scale.set(yt,gt,yt),Ot}const w=(Ot,ae,fe,yt,gt=i)=>{const xt=y(new Tt(_,yt),Ot,ae,fe);return gt.add(xt),xt};for(const Ot of[-1,1]){const ae=M.map(fe=>{const yt=fe[Ot<0?0:fe.length-1];return new q(yt[0],yt[1]+.012,yt[2]+Ot*.012)});i.add(new Tt(new br(new xi(ae),60,.024,7),a))}for(const Ot of[M[0],M[M.length-1]]){const ae=Ot[0],fe=Ot[Ot.length-1];w([ae[0],ae[1]+.012,ae[2]-.012],[fe[0],fe[1]+.012,fe[2]+.012],.022,a)}const T=.1;{const ae=[],fe=[],yt=[];for(let $t=0;$t<=30;$t++){const jt=-2.28+4*$t/30,bt=Math.max(.05,As(yi(jt),T)-.004);if(ae.push(jt,T,-bt,jt,T,bt),fe.push(jt/1.2,0,jt/1.2,1),$t<30){const Jt=$t*2;yt.push(Jt,Jt+1,Jt+2,Jt+1,Jt+3,Jt+2)}}const Zt=new we;Zt.setAttribute("position",new Xt(ae,3)),Zt.setAttribute("uv",new Xt(fe,2)),Zt.setIndex(yt),Zt.computeVertexNormals(),i.add(new Tt(Zt,l))}const R=.4;for(const Ot of[-1,1]){const fe=[],yt=[],gt=[],xt=[];for(let Jt=0;Jt<=20;Jt++){const ce=-2.25+2.6*Jt/20,be=yi(ce),ke=As(be,R)-.01,B=ke-.3;if(fe.push(ce,R,Ot*B,ce,T,Ot*(B+.02)),gt.push(ce,R+.012,Ot*B,ce,R+.012,Ot*ke),Jt<20){const st=Jt*2;Ot>0?yt.push(st,st+2,st+1,st+1,st+2,st+3):yt.push(st,st+1,st+2,st+1,st+3,st+2),xt.push(st,st+2,st+1,st+1,st+2,st+3)}}const jt=new we;jt.setAttribute("position",new Xt(fe,3)),jt.setIndex(yt),jt.computeVertexNormals(),i.add(new Tt(jt,r));const bt=new we;bt.setAttribute("position",new Xt(gt,3)),bt.setAttribute("uv",new Xt(gt.flatMap((Jt,ce)=>ce%3===0?[Jt/1.5,ce/3%2]:[]),2)),bt.setIndex(xt),bt.computeVertexNormals(),i.add(new Tt(bt,new Cs({map:a.map,roughness:.4,clearcoat:.7,side:ze})))}{const ae=As(yi(-2.12),R)-.01,fe=new Tt(new Ce(.28,R-T,2*ae),r);fe.position.set(-2.12,(R+T)/2,0),i.add(fe)}const I=.95;{const Ot=As(yi(I),.44)-.005,ae=new Tt(new Ce(.24,.035,2*Ot),a);ae.position.set(I,.44,0),i.add(ae);const fe=new Tt(new Ce(.85,.36-T,.07),a);fe.position.set(.35,(T+.36)/2,0),i.add(fe);const yt=new Tt(new Ce(.9,.02,.11),a);yt.position.set(.35,.37,0),i.add(yt);const gt=new fr([[0,0],[.68,0],[.62,-.85],[.35,-1],[.08,-.9]].map($t=>new Dt(...$t))),xt=new Sa(gt,{depth:.02,bevelEnabled:!1});xt.translate(0,0,-.01);const Zt=new Tt(xt,new Cs({color:16053231,roughness:.3,clearcoat:.8}));Zt.position.set(.02,eu(yi(.35))+.02,0),i.add(Zt)}{const Ot=yi(1.72),ae=10,fe=10,yt=[],gt=[];for(let jt=0;jt<=ae;jt++){const bt=Ot+(1-Ot)*jt/ae,Jt=Us(bt),ce=ga(bt);for(let be=0;be<=fe;be++){const ke=(be/fe*2-1)*ce;yt.push(kf(bt,1),Jt+.006+.04*(1-(ke/ce)**2),ke)}}for(let jt=0;jt<ae;jt++)for(let bt=0;bt<fe;bt++){const Jt=jt*(fe+1)+bt,ce=Jt+fe+1;gt.push(Jt,Jt+1,ce,Jt+1,ce+1,ce)}const xt=new we;xt.setAttribute("position",new Xt(yt,3)),xt.setIndex(gt),xt.computeVertexNormals(),i.add(new Tt(xt,r));const Zt=Us(Ot),$t=ga(Ot);for(const jt of[-1,1]){const bt=new Tt(new Ce(Math.hypot(.22,$t*.75),.07,.018),a);bt.position.set(1.72+.11,Zt+.07,jt*$t*.375),bt.rotation.y=-jt*Math.atan2(.22,$t*.75),i.add(bt)}}const P=[xr(1,1)[0]-.02,Us(1)+.05,0];i.add(v(new Tt(new Ce(.08,.04,.05),d),...P));const z=Ot=>{const ae=yi(I-.12);return[I-.12,Us(ae)+.03,Ot*(ga(ae)+.005)]},L=1.42,U=6.55,O=new $e(.028,.045,U-T,12);O.translate(0,(U-T)/2+T,0);const j=new Tt(O,u);j.position.x=I,j.scale.z=.8,i.add(j);const Y=[I,5.35,0],ot=3.55;for(const Ot of[-1,1]){const ae=[I-.1,ot,Ot*.42];w([I,ot,0],ae,.012,u),w(Y,ae,.0035,d),w(ae,z(Ot),.0035,d),i.add(v(new Tt(new Ce(.03,.08,.012),d),...z(Ot)))}w(P,[I,5,0],.0035,d),w([I+.04,.55,.02],[I+.04,U-.05,.02],.003,f);const ft=new Re;ft.position.set(I,U+.02,0),ft.add(v(new Tt(new Ce(.32,.004,.004),h),.08,0,0));const Mt=new Tt(new Ce(.07,.05,.003),new oe({color:13643818,roughness:.6}));Mt.position.set(.22,.02,0),ft.add(Mt),i.add(ft);const nt=new Re;nt.position.set(I-.04,L,0),i.add(nt);const D=fo.boom,k=new $e(.032,.032,D,10);k.rotateZ(Math.PI/2),k.translate(-D/2,0,0);const W=new Tt(k,u);W.scale.z=.75,nt.add(W),nt.add(v(new Tt(new Ce(.08,.06,.05),h),-.02,0,0));const $=new hs(.028,8,6),Z=new Tt($,h);Z.position.set(-D+.12,-.06,0),nt.add(Z);const et=Ac(new oe({map:Ec({main:!0,number:"F 1953",numberV:.6}),roughness:.8,side:Ei}),.45),lt=Ac(new oe({map:Ec({main:!0,number:"F 1953",mirror:!0,numberV:.5}),roughness:.8,side:vn}),.45),N=D*.98,tt=Eh([et,lt],{nu:14,nv:26,luff:5.08,elev:0,chord:Ot=>N*(1-Ot)+.13*Ot+.46*Math.sin(Math.PI*Math.pow(Ot,.9))*(1-.55*Ot)});tt.position.set(-.03,.05,0),nt.add(tt);const at=[P[0]-.06,P[1]+.04,0],it=[I+.03,4.95,0],ut=new Re;ut.position.set(...at);const Rt=Math.atan2(at[0]-it[0],it[1]-at[1]);ut.rotation.z=Rt,i.add(ut);const Et=Math.hypot(at[0]-it[0],it[1]-at[1])*.98,Pt=Ac(new oe({map:Ec({main:!1,w:256}),roughness:.8,side:ze}),.45),zt=Eh([Pt],{nu:10,nv:20,luff:Et,elev:Rt+8*tn,chord:Ot=>1.3*(1-Ot)+.04*Ot});ut.add(zt);const Ht=[-2.18,R+.04,0];i.add(v(new Tt($,h),...Ht)),w([-2.18,R+.02,-.5],[-2.18,R+.02,.5],.008,d);const G=[0,1].map(()=>{const Ot=new Tt(_,f);return i.add(Ot),Ot}),C=new Tt(_,h);i.add(C);const V=new Tt(_,g);i.add(V);const X=new Tt(_,g);i.add(X);const J=new Re,Q=xr(0,1);J.position.set(Q[0]-.06,0,0),i.add(J);{const Ot=new fr([[0,.62],[0,-.62],[-.05,-.74],[-.2,-.78],[-.31,-.66],[-.32,-.25],[-.2,.12],[-.14,.3],[-.12,.62]].map(gt=>new Dt(...gt))),ae=new Sa(Ot,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:4});ae.translate(0,0,-.011);const fe=new Cs({color:16053231,roughness:.3,clearcoat:.8});J.add(new Tt(ae,fe));const yt=new Tt(new Ce(.16,.34,.075),a);yt.position.set(-.04,.5,0),J.add(yt)}const dt=new $e(.017,.026,1.12,8);dt.rotateZ(-Math.PI/2),dt.translate(.56,0,0);const rt=new Tt(dt,a);rt.position.set(-.02,.6,0),rt.rotation.z=.07,J.add(rt);const vt=new Tt(_,h);i.add(vt);const wt=new Tt(new hs(.018,8,6),h);i.add(wt);const ct=[];for(let Ot=0;Ot<=24;Ot++){const ae=-2.4+4.8*Ot/24,fe=yi(ae);ct.push(fe<0||fe>1?0:As(fe,0))}const _t=new Ge({uniforms:{speed:{value:0},wl:{value:ct},light:{value:new Bt(1,1,1)}},vertexShader:fx,fragmentShader:dx,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),kt=new Yn(24,18,1,1);kt.rotateX(-Math.PI/2),kt.translate(-9,0,0);const Ft=new Tt(kt,_t);Ft.renderOrder=2,Ft.frustumCulled=!1,e.add(Ft);let It=null,se=null;const H={x:-560,z:-300,heading:120,u:0,v:0,r:0,heel:0,pitch:0,y:0,rudder:0,sheet:.55,auto:!0,boomAngle:0,side:1,jibAngle:0,awa:0,twa:0,aws:0,tws:0,alpha:0,drive:0,luff:0,gust:1},Nt=(Ot,ae)=>-n.heightAt(Ot,ae);e.visible=!1;function Gt(Ot,ae,fe){e.visible=!0;for(let yt=0;yt<400;yt+=4)for(let gt=0;gt<360;gt+=15){const xt=Ot+yt*Math.sin(gt*tn),Zt=ae-yt*Math.cos(gt*tn);if(Nt(xt,Zt)>.8){Object.assign(H,{x:xt,z:Zt,heading:fe,u:0,v:0,r:0});return}}}Gt(H.x,H.z,H.heading),e.visible=!1;const Yt=new Dt,Ut=new Dt,Ct=new Dt,te=new Dt,me=new q,Ue=new Ae;let re=0;function Ln(Ot,ae){re+=Ot;const fe=!ae;ae||={rudder:0,sheet:0};const yt=H.heading*tn;Yt.set(Math.sin(yt),-Math.cos(yt)),Ut.set(Math.cos(yt),Math.sin(yt));const gt=t.state,xt=1+gt.gustiness*.25*(Math.sin(re*.19+1.3)*.6+Math.sin(re*.071+.4)*.4+Math.sin(re*.43)*.2);H.gust=xt,Ct.copy(gt.dir).multiplyScalar(gt.U*xt),H.tws=gt.U*xt;const Zt=Yt.x*H.u+Ut.x*H.v,$t=Yt.y*H.u+Ut.y*H.v;te.set(Ct.x-Zt,Ct.y-$t),H.aws=te.length();const jt=-te.x,bt=-te.y;H.awa=Math.atan2(jt*Ut.x+bt*Ut.y,jt*Yt.x+bt*Yt.y)/tn,H.twa=Math.atan2(-Ct.x*Ut.x-Ct.y*Ut.y,-Ct.x*Yt.x-Ct.y*Yt.y)/tn;const Jt=H.awa>=0?-1:1;Jt!==H.side&&Math.abs(H.awa)>4&&Math.abs(H.awa)<176&&(H.side=Jt),Math.abs(H.awa)>=176&&Math.random()<Ot*.4&&(H.side=Jt);const ce=Math.abs(H.awa);ae.sheet&&(H.auto=!1,H.sheet=Fe.clamp(H.sheet+ae.sheet*Ot*.35,0,1));const be=fe?88:H.auto?Fe.clamp(ce-17,4,85):4+H.sheet*81,ke=Math.min(ce,88),B=Math.min(be,ke);H.boomAngle+=(B-H.boomAngle)*Math.min(1,Ot*2.5),H.alpha=ce-H.boomAngle,H.luff=Fe.clamp(1-H.alpha/6,0,1);const{CL:st,CD:pt}=hx(H.alpha),ht=Math.cos(H.heel)**2,K=.5*lx*H.aws*H.aws*fo.sail*ht,mt=te.clone().normalize(),St=H.boomAngle*tn,Vt=new Dt(-Yt.x*Math.cos(St)+Ut.x*H.side*Math.sin(St),-Yt.y*Math.cos(St)+Ut.y*H.side*Math.sin(St)),At=new Dt(-Vt.y,Vt.x);At.dot(mt)<0&&At.negate();const Wt=new Dt(-mt.y,mt.x);Wt.dot(At)<0&&Wt.negate();const ne=K*(st*Wt.x+pt*mt.x),ee=K*(st*Wt.y+pt*mt.y),de=fe?0:ne*Yt.x+ee*Yt.y,Se=fe?0:ne*Ut.x+ee*Ut.y;H.drive=de;const Le=fo.mass+fo.crew,De=H.u,ue=Math.sign(De)*(28*De*De+6*Math.abs(De)+260*Math.max(0,Math.abs(De)-2.6*.85)**2),Be=H.v*(260+520*Math.min(Math.abs(De),3))+120*H.v*Math.abs(H.v);H.u+=(de-ue)/(Le*1.1)*Ot,H.v+=(Se-Be)/(Le*1.6)*Ot;const Pe=Fe.clamp(Se*fo.ceHeight/3400,-.55,.55);H.heel+=(Pe-H.heel)*Math.min(1,Ot*1.5),H.rudder+=(Fe.clamp(ae.rudder,-1,1)-H.rudder)*Math.min(1,Ot*4);const bn=H.rudder*32*tn,Pi=Math.abs(H.u)+.15,In=Math.sign(H.awa)*Math.abs(H.heel)*.06*Math.min(1,Math.abs(H.u)),xs=Math.abs(H.awa)<30?-Math.sign(H.awa)*(30-Math.abs(H.awa))/30*.12:0,Ve=Math.sign(H.u||1)*Pi*Math.tan(bn)/1.9+In*Pi+(fe?0:xs);H.r+=(Ve-H.r)*Math.min(1,Ot*2.2),H.heading=(H.heading+H.r/tn*Ot+360)%360;const dn=H.heading*tn,xn=Math.sin(dn),Je=-Math.cos(dn);let pn=H.x+(xn*H.u+Math.cos(dn)*H.v)*Ot,Ms=H.z+(Je*H.u+Math.sin(dn)*H.v)*Ot;Nt(pn+xn*2.3*Math.sign(H.u||1),Ms+Je*2.3*Math.sign(H.u||1))<.35&&(pn=H.x,Ms=H.z,H.u*=-.15,H.v*=.3),H.x=pn,H.z=Ms;const Li=t.heightAt(H.x,H.z),td=t.heightAt(H.x+xn*1.8,H.z+Je*1.8)-t.heightAt(H.x-xn*1.8,H.z-Je*1.8);H.y+=(Li-H.y)*Math.min(1,Ot*3),H.pitch+=(Math.atan2(td,3.6)-H.pitch)*Math.min(1,Ot*2.5),e.position.set(H.x,H.y,H.z),e.rotation.order="YXZ",e.rotation.set(0,Math.PI/2-dn,0),i.rotation.set(H.heel,0,H.pitch),nt.rotation.y=H.side*H.boomAngle*tn;const ed=Math.max(7,H.boomAngle*.78);zt.rotation.y=H.side*ed*tn;const ou=H.luff,ru=Math.min(1,H.aws/4)*(1-H.luff),au=5+12*H.boomAngle/85;Ah(tt,H.side,H.luff>.9?.025:.1,au,ou,ru,re),Ah(zt,H.side,H.luff>.9?.025:.11,au*.8,ou,ru,re+.3),J.rotation.y=bn,ft.rotation.y=Math.PI-H.awa*tn,i.updateMatrixWorld(!0),Ue.copy(i.matrixWorld).invert();const Sr=(Di,id,sd,od)=>me.set(id,sd,od).applyMatrix4(Di.matrixWorld).applyMatrix4(Ue).toArray(),cu=Sr(nt,-D+.12,-.08,0);y(G[0],cu,[Ht[0],Ht[1]+.02,-.015],.006),y(G[1],cu,[Ht[0],Ht[1]+.02,.015],.006),y(C,Sr(nt,-.62,-.03,0),[I+.02,.55,0],.007);const ka=zt.userData.geo.attributes.position.array,Ba=zt.userData.nu,lu=Sr(zt,ka[Ba*3],ka[Ba*3+1],ka[Ba*3+2]),nd=[.05,R+.03,H.side*(As(yi(.05),R)-.08)];y(V,lu,nd,.005);const uu=[.05,R+.03,-H.side*(As(yi(.05),R)-.08)];y(X,lu,[uu[0]-.3,T+.02,uu[2]*.7],.005);const Va=Sr(rt,1.1,0,0),hu=[Va[0]-.15,Va[1]+.32,-H.side*.62];if(y(vt,Va,hu,.007),wt.position.set(...hu),_t.uniforms.speed.value=Math.hypot(H.u,H.v),Ft.position.y=-H.y+.012,!It&&e.parent&&e.parent.traverse(Di=>{Di.isDirectionalLight&&(It=Di),Di.isHemisphereLight&&(se=Di)}),It){const Di=_t.uniforms.light.value;Di.copy(It.color).multiplyScalar(It.intensity*.22),se&&Di.add(Dn.copy(se.color).multiplyScalar(se.intensity*.5))}}const Dn=new Bt,qi=new q;function On(Ot,ae,fe){if(e.updateMatrixWorld(!0),fe){const gt=(H.heading+ae.heading)*tn;Ot.position.set(H.x-Math.sin(gt)*11,H.y+3.4,H.z+Math.cos(gt)*11),Ot.rotation.set(0,0,0,"YXZ"),Ot.rotation.y=-gt,Ot.rotation.x=(ae.pitch-9)*tn;return}const yt=-H.side;qi.set(-1.5,1.12,yt*.72),i.localToWorld(qi),Ot.position.copy(qi),Ot.rotation.set(0,0,0,"YXZ"),Ot.rotation.y=-(H.heading+ae.heading)*tn,Ot.rotation.x=(ae.pitch+H.pitch/tn*.6)*tn,Ot.rotation.z=-H.heel*.8}return{group:e,update:Ln,eye:On,launch:Gt,state:H}}const Me=(n,t,e)=>new q(n,t,e),Ds=Fe.lerp,mx=[[[.62,1.95],[.95,2.38],[.68,2.55],[.42,2.3],[.5,1.9],[.42,1.2],[.28,.45],[.1,.08],[.3,-.04],[.5,.14],[.32,.26],[.55,.06],[.95,.04],[1.3,.42],[1.5,.95]],[[1.5,.95],[1.22,.86],[1.13,.42],[1.33,.02],[1.62,.2],[1.62,.72],[1.5,.95],[1.72,.9],[1.95,.86]],[[1.95,.86],[2.05,.98],[2.02,.5],[2.05,.12],[2.3,.02],[2.58,.35],[2.68,.98],[2.64,.45],[2.7,.1],[2.85,.02],[3.05,.25],[3.17,.98]],[[3.17,.98],[3.14,.45],[3.18,.1],[3.35,.02],[3.55,.25],[3.78,.98]],[[3.78,.98],[3.98,.55],[4.02,.2],[3.85,0],[3.62,.1],[3.8,.06],[4.05,.1],[4.25,.3],[4.55,.62],[4.52,.95],[4.28,.82],[4.22,.38],[4.4,.03],[4.72,.12],[4.9,.4]],[[4.9,.4],[4.98,1.7],[4.92,.7],[4.93,.15],[5.1,.01],[5.35,.25],[5.47,1.7],[5.42,.7],[5.43,.15],[5.6,.01],[5.85,.22]],[[5.85,.22],[6.15,.62],[6.1,.95],[5.86,.82],[5.8,.38],[6,.02],[6.35,.1],[6.6,.35]]],gx=[[[3.22,1.42],[3.27,1.47]],[[4.72,1.08],[5.12,1.13],[5.72,1.1]]];function vx(n,t=10){const e=[];for(let i=0;i<n.length-1;i++){const s=n[Math.max(0,i-1)],o=n[i],r=n[i+1],a=n[Math.min(n.length-1,i+2)];for(let c=0;c<t;c++){const l=c/t,u=l*l,h=u*l;e.push([0,1].map(d=>.5*(2*o[d]+(-s[d]+r[d])*l+(2*s[d]-5*o[d]+4*r[d]-a[d])*u+(-s[d]+3*o[d]-3*r[d]+a[d])*h)))}}return e.push(n[n.length-1]),e}function xx(){const n=document.createElement("canvas");n.width=1024,n.height=384;const t=n.getContext("2d"),e=125,i=40,s=345;t.strokeStyle="#fff",t.fillStyle="#fff",t.lineCap=t.lineJoin="round";for(const r of[0,1])for(const a of[...mx,...gx]){const c=vx(a,12);for(let l=1;l<c.length;l++){const[u,h]=c[l-1],[d,f]=c[l],g=Math.max(0,h-f)/Math.max(.001,Math.hypot(d-u,f-h));t.lineWidth=e*(.105+.04*g+.012*Math.sin(l*1.7+r))*(r?.8:1),t.globalAlpha=r?.6:1,t.beginPath(),t.moveTo(i+u*e+r*1.5,s-h*e),t.lineTo(i+d*e+r*1.5,s-f*e),t.stroke()}}const o=new Gs(n);return o.colorSpace=Ke,o.anisotropy=8,o}function nr(n,t=256,e=128){const i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);const s=new Gs(i);return s.colorSpace=Ke,s.anisotropy=4,s}let co;function Vf(){return co||(co=nr((n,t,e)=>{n.fillStyle="#9ea2a4",n.fillRect(0,0,t,e);for(let i=0;i<e;i+=16)for(let s=i/16%2?8:0;s<t;s+=16)n.save(),n.translate(s+4,i+8),n.rotate(i/16%2?.7:-.7),n.fillStyle="#c9cdcf",n.fillRect(-5,-1.5,10,3),n.fillStyle="#6f7375",n.fillRect(-5,1.5,10,1),n.restore()},128,128),co.wrapS=co.wrapT=_n,co)}function Mx(n,t){const e=[[.5,0],[.495,.39],[.467,.714],[.405,.904],[.264,.991],[0,1],[-.285,.971],[-.443,.902],[-.498,.761],[-.5,.483],[-.5,0]],i=new xi(e.map(([r,a])=>Me(r*n,0,a*t)));i.arcLengthDivisions=512;const s=i.getLength();return{point:(r,a,c=0)=>{const l=i.getPointAt(Math.min(1,Math.abs(r)));l.z*=Math.sign(r);const u=.051*Math.pow(Math.max(0,2*l.x/n),3)+.058*Math.pow(Math.max(0,-2*l.x/n),6);return Me(l.x*(1-2*c/n),a+u*Math.min(1,1.9*a),l.z*(1-c/t))},length:s}}function Th({L:n=2.46,B:t=.858,color:e=3164230,inner:i=2967876,name:s=!1,motor:o=!1,plank:r=!0,hump:a=!0}={}){const{point:c,length:l}=Mx(n,t),u=vr(),h=[[.017,.215],[.029,.161],[.071,.127],[.138,.061],[.186,.027],[.218,.014],[.231,.009],[.238,-.005],[.259,-.004],[.265,.008],[.32,.014],[.392,.03],[.444,.052],[.481,.088],[.501,.13],[.505,.159],[.513,.172],[.537,.18],[.541,.193],[.529,.21],[.48,.21],[.393,.204],[.193,.233],[.127,.254],[.098,.293]],d=(M,_,b,S,A)=>{const E=u.grid((w,T)=>{const R=Ds(M,_,T),I=Math.min(_-1,Math.floor(R)),[F,P]=h[I],[z,L]=h[I+1];return c(w*2-1,Ds(F,z,R-I),Ds(P,L,R-I))},160,_-M,[A?-1:1,0,0],b,S),y=E.attributes.color;for(let w=0;w<y.count;w++){const T=E.attributes.position.getY(w),R=.39+.61*Fe.smoothstep(T,.07,.5);y.setXYZ(w,y.getX(w)*R,y.getY(w)*R,y.getZ(w)*R)}};d(0,6,e,"trim",!1),d(6,19,e,"body",!1),d(19,24,i,"body",!0);for(const[M,_]of[[.017,.215],[.098,.293]])u.grid((b,S)=>{const A=c(b*2-1,M,_);return Me(A.x*S,A.y,A.z*S)},128,4,[0,M>.05?1:-1,0],M>.05?i:e,"trim");for(const M of[-1,1])for(let _=0;_<6;_++)u.box([-.037,.104,M*(.211+_*.044)],[1.624-_*.068,.018,.021],i,"body",.008);u.box([-n*.421,.236,0],[.233,.331,t*1.35],i,"body",.084),a&&(u.box([.084,.224,0],[1.421,.28,.369],i,"body",.099),u.box([.074,.12,0],[1.471,.069,.439],e,"body",.031),u.box([.175,.371,0],[1.185,.043,.337],i,"body",.021));for(const M of[-1,1]){u.box([-n*.46,.509,M*.389],[.185,.177,.289],e,"body",.049);const _=-n*.456;u.cylinder([_,.595,M*.379],[_,.607,M*.379],.039,9673621,"chrome"),u.cylinder([_,.607,M*.379],[_,.609,M*.379],.027,1448735,"rubber")}const f=[-.797,-.578,-.36,-.247,-.14,.074,.226,.36,.578,.797],g=(M,_=0)=>c(M,.489+_,.074+_*.93),v=[];for(let M=0;M<f.length;M++){const _=f[M],b=f[M+1],S=g(_);if(u.add(new hs(1,14,9).scale(.041,.045,.041),e,"body",S.toArray()),u.cylinder(c(_,.49,.032),c(_,.49,.026),.019,2438452,"trim",14),b!=null)for(let A=0;A<12;A++){const E=A/12,y=(Math.abs(_)<.15&&Math.abs(b)<.15?.009:.026)*Math.sin(E*Math.PI),w=g(Ds(_,b,E),-y);w.x*=1.011,w.z*=1.016,v.push(w)}}v.push(g(f.at(-1))),u.line(v,.0086,15131092,"rubber",7);for(const M of[-.346,.346]){const _=c(M,.524,.105);u.cylinder(_,_.clone().add(Me(0,.026,0)),.037,11974831,"chrome",18),u.cylinder(_.clone().add(Me(0,.026,0)),_.clone().add(Me(0,.028,0)),.021,1647401,"rubber")}const p=c(.071,.207,-.006);u.add(new zo(.034,.009,9,24),11383989,"chrome",p.toArray(),[0,-.31,0]);const m=u.finish("canot");if(s){const M=new oe({map:xx(),alphaTest:.42,side:ze,roughness:.49,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),_=Eo((b,S)=>{const A=.249+S*.191,E=S<.08?8:S<.36?9:S<.71?10:S<.947?11:12,[y,w]=h[E],[T,R]=h[E+1];return c((.5-b)*.713/l-.066,A,Ds(w,R,(A-y)/(T-y))-.004)},52,19,[.5,.5,Me(1,0,0)],!0);m.add(new Tt(_,M)),m.userData.towing=p}if(r){const M=nr((E,y,w)=>{const T=Ri(566);E.fillStyle="#b79877",E.fillRect(0,0,y,w);for(let R=0;R<800;R++){E.strokeStyle=T()<.5?"rgba(75,49,26,.17)":"rgba(224,190,141,.28)",E.lineWidth=.2+T()*1.14;const I=T()*y,F=T()*w;E.beginPath(),E.moveTo(I,F),E.lineTo(I+T()*y*.22,F+T()*4-2),E.stroke()}},512,88),_=new oe({map:M,roughness:.71}),b=new Tt(new li(1.19,.041,.176,2,.009),_);b.rotation.y=1.584,b.position.set(-n*.287,.414,0),m.add(b);const S=new Tt(new li(.024,.121,.343,2,.008),new oe({color:11646388,map:Vf(),roughness:.48,metalness:.36}));S.position.set(-n*.5+.207,.471,0),m.add(S);const A=vr();for(const E of[-1,1]){A.box([-n*.287,.364,E*.49],[.147,.071,.213],8608572,"trim",.011);for(const y of[-.054,.054]){const w=-n*.287+y;A.cylinder([w,.433,E*.514],[w,.437,E*.514],.008,8420722,"chrome")}}m.add(A.finish("banc"))}const x=.511;if(o){const M=new Re,_=new Tt(new li(.42,.36,.3,4,.08),new oe({color:15000800,roughness:.35}));_.position.set(-.12,.32,0);const b=new Tt(new li(.43,.1,.31,3,.03),new oe({color:1908514,roughness:.5}));b.position.set(-.12,.15,0);const S=new Tt(new li(.12,.75,.08,2,.03),new oe({color:2763823,roughness:.5}));S.position.set(-.08,-.28,0);const A=new Tt(new Ce(.1,.14,.14),new oe({color:2763823,roughness:.5}));A.position.set(.02,.05,0);const E=new Tt(new $e(.022,.022,.5,8),new oe({color:1908514,roughness:.6}));E.rotation.z=Math.PI/2-.25,E.position.set(.22,.3,0),M.add(_,b,S,A,E),M.position.set(-n/2-.05,x-.05,0),m.add(M)}return m.userData.size={halfL:n/2,halfW:t+.06},m}function Tc({hull:n=15921644,hood:t=13115436,number:e=null,flag:i=!1,detail:s=!0}={}){const o=vr(),r=1.41,a=.789,c=10266537,l=2567473,u=new Bt(n).multiplyScalar(.82),h=new Bt(n).multiplyScalar(.43),d=(b,S)=>Math.sign(b)*Math.pow(Math.abs(b),S),f=b=>Math.sqrt(Math.max(0,1-Math.abs(2*b-1)**8));for(const b of[-1,1]){const S=(A,E)=>{const y=2*A-1,w=E*2*Math.PI,T=f(A),R=.218*Math.max(0,y)**3+.06*Math.max(0,-y)**4,I=.262+.62*R;return Me(y*r,I+(.242-R*.38)*T*d(Math.sin(w),.634),b*(.488-.057*y*y+.302*T*d(Math.cos(w),.612)))};o.grid(S,s?56:33,s?32:20,[0,-1,0],u,"body")}o.box([-.013,.411,0],[2.655,.208,1.502],n,"body",.098),o.box([-.012,.512,0],[2.734,.079,1.598],n,"body",.039);for(const b of[-1,1]){const S=[[-1.33,.516,b*.616],[-1.272,.511,b*.742],[-1.17,.503,b*.794],[.724,.503,b*.793],[1.191,.507,b*.791],[1.346,.536,b*.679],[1.397,.544,b*.584]];if(o.line(S,.0168,l,"rubber",6),o.line(S.map(([A,E,y])=>[A,E+.018,y]),.0095,c,"chrome",5),o.box([.118,.608,b*.729],[2.361,.201,.151],n,"body",.063),o.box([.989,.664,b*.692],[.511,.211,.144],n,"body",.068),o.box([-.598,.697,b*.705],[.597,.35,.167],n,"body",.08,[0,0,-.268]),o.box([-.181,.543,b*.335],[.56,.116,.557],n,"body",.049),o.box([-.437,.727,b*.338],[.124,.446,.559],n,"body",.061,[0,0,.207]),o.box([.443,.561,b*.345],[.799,.023,.54],h,"trim",.011),o.box([.453,.581,b*.345],[.704,.018,.446],u,"rubber"),o.line([[-.894,.826,b*.716],[-.81,.928,b*.723],[-.472,.925,b*.727],[-.349,.777,b*.723]],.015,c,"chrome",7),s){for(let E=0;E<9;E++)o.box([.207+E*.061,.593,b*.345],[.018,.012,.379],n,"trim");for(const E of[-.333,.307,.929])o.cylinder([E,.581,b*.796],[E,.581,b*.805],.009,c,"chrome");const A=b*.071;for(const E of[.203,.472]){const y=E<.4?-1:1;o.cylinder([.475,.762,b*E],[.475+y*A,.762-.068*y,b*E],.014,c,"chrome"),o.box([.475+y*A,.762-.068*y,b*E],[.092,.047,.124],l,"rubber",.014,[0,0,.17*y])}}}if(o.box([-.998,.611,0],[.73,.178,1.478],n,"body",.088),o.box([.289,.626,0],[1.708,.247,.165],n,"body",.078),o.cylinder([.475,.762,-.608],[.475,.762,.608],.019,c,"chrome"),o.box([.511,.726,0],[.504,.295,.144],n,"body",.071),o.line([[.862,.61,.039],[.873,.806,.019],[.839,.891,.012],[.671,.92,.008]],.025,14916641,"body",9),o.cylinder([.626,.93,.003],[.771,.908,.011],.036,14983719,"trim",14),o.box([1.116,.629,0],[.556,.191,1.473],n,"body",.095),o.box([1.313,.724,0],[.166,.077,1.269],n,"body",.038),o.line([[1.217,.735,-.654],[1.339,.761,-.598],[1.352,.764,-.348],[1.352,.767,.347],[1.339,.761,.598],[1.217,.735,.654]],.023,n,"body",8),s){for(const b of[-.333,.333])o.grid((S,A)=>{const E=S*Math.PI*2,y=.044+.132*A;return Me(1.122+y*Math.sin(E)*.95,.725+.042*Math.sin(Math.PI*A),b+y*Math.cos(E))},32,9,[0,1,0],n,"body"),o.cylinder([1.122,.721,b],[1.122,.729,b],.05,l,"trim",20),o.add(new zo(.041,.007,7,21),c,"chrome",[1.122,.737,b],[Math.PI/2,0,0]),o.cylinder([1.122,.731,b-.024],[1.122,.746,b+.026],.012,c,"chrome");o.line([[.46,.658,-.709],[.707,.714,-.66],[.877,.764,-.593],[1.074,.744,-.594],[1.306,.791,-.54],[1.402,.718,-.564],[1.433,.317,-.59]],.013,12038039,"trim",7),o.box([1.291,.771,-.557],[.116,.022,.054],c,"chrome",.01),o.cylinder([1.29,.784,-.612],[1.289,.785,-.466],.012,c,"chrome")}const g=-.911,v=.652,p=.367,m=1.361,x=(b,S,A=0)=>Me(g+(p+A)*Math.sin(b),v+(p+A)*Math.cos(b),S);function M(b,S,A,E,y,w){o.grid((T,R)=>x(Ds(b,S,T),Ds(A,E,R),y),25,2,[0,1,0],w,"body")}M(-1.571,1.571,-m/2,m/2,0,t);for(const b of[-1,1])o.grid((S,A)=>{const E=x(Math.PI*(S-.5),b*m/2);return Me(g+A*(E.x-g),v+(E.y-v)*A,E.z)},24,3,[0,0,b],t,"body"),M(-1.571,1.571,b*(m/2-.078),b*(m/2-.058),.0015,new Bt(t).multiplyScalar(.74)),o.box([g,.624,b*.665],[.903,.062,.083],t,"body",.03);o.cylinder([g+.291,v+.29,-.665],[g+.291,v+.29,.665],.016,c,"chrome");const _=o.finish("pédalo");if(e!=null){const b=nr((A,E,y)=>{A.fillStyle="#eeeae5",A.fillRect(0,0,E,y),A.fillStyle="#151a23",A.textAlign="center",A.textBaseline="middle",A.font="900 157px Arial",A.fillText(String(e),E/2,y*.536)},192,192),S=Eo((A,E)=>x(.98-E*1.11,(A-.5)*.367,.004),4,16,[.5,.5,Me(0,1,0)],!0);_.add(new Tt(S,new oe({map:b,side:ze,roughness:.43})))}if(i){const b=new Re;b.add(new Tt(rn(Me(0,0,0),Me(0,1.416,0),.011),new oe({color:c,roughness:.28,metalness:.61})));const S=Eo((w,T)=>Me(-w*(.189-.126*T),.651+.762*T,(-.273+.206*T)*w+(.029+.033*w)*Math.sin(7*w+T*2)*w),18,14,null,!0),A=nr((w,T,R)=>{w.fillStyle="#f6f1e7",w.fillRect(0,0,T,R),w.fillStyle="#b4222c",w.beginPath(),w.moveTo(T,.34*R),w.lineTo(0,.63*R),w.lineTo(T,.72*R),w.fill()},128,256);b.add(new Tt(S,new oe({map:A,side:ze,roughness:.92}))),b.position.set(1.165,.679,.651),b.rotation.x=-.217,b.rotation.z=.014,_.add(b);const E=nr((w,T,R)=>{w.font="bold italic 56px Arial",w.fillStyle="#253851",w.textAlign="center",w.fillText("BLUMARINE",T/2,R*.8,T*.96)},384,78),y=new Tt(new Yn(.384,.086),new oe({map:E,alphaTest:.3,roughness:.56}));y.position.set(.991,.656,.811),_.add(y)}return _.userData.size={halfL:r,halfW:a},_}function _x({trolley:n=!1,hull:t=15987695}={}){const e=new Re,i=2.31,s=g=>.5+.065*Math.sin(Math.PI*g)-.2*g*g,o=g=>.05*(2*g-1)**2+.1*g**3,r=g=>.36+.06*g,a=(g,v)=>{const p=Math.abs(v),m=s(g),x=m-.1;if(p<.55)return Me((g-.5)*i,o(g),x*v/.55);const M=(p-.55)/.45;return Me((g-.5)*i,o(g)+(r(g)-o(g))*M,Math.sign(v)*(x+(m-x)*M))},c=Eo((g,v)=>a(g,v*2-1),20,22,[.5,0,Me(0,-1,0)]);e.add(new Tt(c,new oe({color:t,roughness:.35,side:Ei})),new Tt(c,new oe({color:14211540,roughness:.5,side:vn})));for(const g of[0,1]){const v=[];for(let M=0;M<=22;M++)v.push(a(g,M/11-1));const p=Me((g-.5)*i,(o(g)+r(g))/2,0),m=[];for(let M=0;M<22;M++)m.push(...p.toArray(),...v[M].toArray(),...v[M+1].toArray());const x=new we;x.setAttribute("position",new Xt(m,3)),x.computeVertexNormals(),e.add(new Tt(x,new oe({color:t,roughness:.35,side:ze})))}const l=new oe({color:9277588,roughness:.5}),u=[];for(let g=0;g<=20;g++)u.push(a(g/20,1));for(let g=20;g>=0;g--)u.push(a(g/20,-1));e.add(new Tt(tu(u,.018,6,!0,2),l));const h=new Tt(new Ce(.2,.03,2*s(.62)-.02),new oe({color:15263971,roughness:.4}));h.position.set((.62-.5)*i,r(.62)-.03,0);const d=new Tt(new Ce(.4,.25,.08),new oe({color:15263971,roughness:.4}));d.position.set((.5-.5)*i,o(.5)+.13,0),e.add(h,d);const f=new oe({color:3956620,roughness:.8});for(const g of[-.33,.33]){const v=new Tt(new li(.7,.2,.18,3,.07),f);v.position.set(-.05,o(.45)+.14,g),e.add(v)}if(n){const g=new oe({color:12172736,roughness:.35,metalness:.7}),v=new oe({color:1776670,roughness:.85}),p=new Re;for(const m of[-.3,.3])p.add(new Tt(rn(Me(-.9,.32,m),Me(.75,.32,m),.02),g));p.add(new Tt(rn(Me(-.1,.2,-.62),Me(-.1,.2,.62),.018),g));for(const m of[-.3,.3])p.add(new Tt(rn(Me(-.1,.2,m),Me(-.1,.32,m),.018),g));p.add(new Tt(rn(Me(.75,.32,0),Me(1.55,.62,0),.02),g));for(const m of[-.66,.66]){const x=new Tt(new $e(.2,.2,.1,20),v);x.rotation.x=Math.PI/2,x.position.set(-.1,.2,m),p.add(x)}p.position.y=-.34,e.add(p),e.userData.lift=.34}return e.userData.size={halfL:i/2,halfW:.57},e}function yx(){const n=new Re,t=5,e=2.3,i=new oe({color:16053489,roughness:.28}),s=y=>.21*Math.pow(Math.sin(Math.PI*(.06+.94*y)),.5)*(1-.35*y*y),o=y=>.5+.08*y+.22*Math.pow(y,4),r=y=>.02+.2*Math.pow(Math.max(0,2*y-1.1),2)+.1*Math.pow(Math.max(0,.35-y)/.35,2),a=2.4,c=(y,w)=>Math.sign(y)*Math.pow(Math.abs(y),w),l=Eo((y,w)=>{const T=.01+.98*y,R=w*Math.PI*2,I=r(T),F=o(T),P=Math.max(.008,s(T));return Me((T-.5)*t,(I+F)/2+(F-I)/2*c(Math.sin(R),2/a),P*c(Math.cos(R),2/a))},44,24,[.5,.25,Me(0,1,0)]),u=[],h=new oe({color:12962252,roughness:.3,metalness:.75});for(const y of[-e/2,e/2]){const w=new Tt(l,i);w.position.z=y,n.add(w);const T=[];for(let z=0;z<=30;z++){const L=.02+.96*z/30;T.push(Me((L-.5)*t,o(L)-.06,y+Math.sign(y)*(s(L)+.003)))}n.add(new Tt(tu(T,.012,4,!1,2),new oe({color:2906784,roughness:.4})));const R=new oe({color:2303530,roughness:.45}),I=new Re;I.position.set(-t/2-.07,o(0)-.02,y);const F=new Tt(new Ce(.1,.32,.07),R);F.position.y=-.08,I.add(F);const P=new Tt(new li(.26,.8,.025,2,.01).translate(0,-.42,0),R);P.rotation.z=-1.25,I.add(P),n.add(I);for(const z of[.12,.42]){const L=new Tt(new Ce(.09,.035,.05),h);L.position.set(-t/2-.02,z,y),n.add(L)}u.push(Me(-t/2-.07,o(0)+.1,y))}{const y=new oe({color:12962252,roughness:.3,metalness:.75}),w=u.map(T=>Me(T.x+.6,T.y+.02,T.z*.92));u.forEach((T,R)=>n.add(new Tt(rn(T,w[R],.016,6),y))),n.add(new Tt(rn(w[0],w[1],.014,6),y))}const d=new oe({color:12962252,roughness:.3,metalness:.75}),f=.9,g=-1.55;for(const y of[f,g])n.add(new Tt(rn(Me(y,o(.5+y/t)+.02,-e/2),Me(y,o(.5+y/t)+.02,e/2),.05,12),d));const v=new Tt(new Yn(f-g,e-.3),new oe({color:2500909,roughness:.85,side:ze}));v.rotation.x=-Math.PI/2,v.position.set((f+g)/2,o(.45)-.01,0),n.add(v);const p=Me(f,o(.68)+.05,0),m=8,M=Me(f-m*.07,p.y+m,0);n.add(new Tt(rn(p,M,.045,10),d));const _=new oe({color:9343637,roughness:.4,metalness:.8}),b=M.clone().lerp(p,.12),S=Me(t/2-.3,o(.95)+.3,0);n.add(new Tt(rn(b,S,.004,4),_));for(const y of[-e/2,e/2])n.add(new Tt(rn(S,Me(t/2-.15,o(.97),y),.004,4),_)),n.add(new Tt(rn(b,Me(.15,o(.53)+.02,y),.004,4),_));const A=Me(f-.1,p.y+.7,0),E=Me(f-2.6,p.y+.55,.4);return n.add(new Tt(rn(A,E,.035,8),d)),n.userData.size={halfL:t/2,halfW:e/2+.2},n}const cs=(n,t,e)=>new q(n,t,e),bx=`
  vec3 bumpNormal(vec3 n, float h) {
    vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
    float dHx = dFdx(h), dHy = dFdy(h);
    vec3 r1 = cross(dpdy, n), r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);
    vec3 grad = sign(det) * (dHx * r1 + dHy * r2);
    return normalize(abs(det) * n - grad);
  }
`;function wx(){const n=new oe({color:2369323,roughness:.4,metalness:0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCube;
varying float vWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCube = position;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWy = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCube;
varying float vWy;
`+bx).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          float h = 0.;
          if (vCube.y > .185) {
            // Pointes de diamant (pas de 2,4 cm), réserve lisse au bord, creux rond aux quatre coins.
            vec2 q = vCube.xz / .024;
            vec2 r = vec2(q.x + q.y, q.x - q.y) * .7071;
            vec2 f = abs(fract(r) - .5);
            h = .0012 * smoothstep(.32, .12, max(f.x, f.y));
            float edge = max(abs(vCube.x), abs(vCube.z));
            h *= smoothstep(.235, .2, edge);
            float c = length(abs(vCube.xz) - .245);
            h -= .004 * smoothstep(.07, .05, c);
          } else {
            // Nervures verticales et ligne de moulage à mi-hauteur.
            float a = abs(vCube.x) > abs(vCube.z) ? vCube.z : vCube.x;
            h = .0015 * smoothstep(.3, .0, abs(fract(a / .08) - .5)) - .002 * smoothstep(.008, .0, abs(vCube.y - .02));
          }
          normal = bumpNormal(normal, h);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        // Algues et dépôt sous la ligne d'eau, usure claire sur les arêtes du dessus.
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07, .085, .05), smoothstep(.04, -.06, vWy));
        diffuseColor.rgb *= 1. + .25 * smoothstep(.22, .245, max(abs(vCube.x), abs(vCube.z))) * step(.15, vCube.y);`)},n}function Sx(n,t,{minDepth:e=.3}={}){const i=new Re,s=[],o=.5;for(const S of t){const[A,E]=en(S.heading),[y,w]=en(S.heading+90),T=Math.round(S.length/o),R=Math.round(S.width/o),I=Math.PI/2-S.heading*Math.PI/180;for(let F=0;F<T;F++){let P=0;for(let z=0;z<R;z++){const L=S.align==="right"?(z+.5)*o:(z-(R-1)/2)*o,U=S.from[0]+A*(F+.5)*o+y*L,O=S.from[1]+E*(F+.5)*o+w*L;-n.heightAt(U,O)<e||(s.push([U,O,I]),P++)}if(P===0&&F>1)break}}const r=new Si(new li(.49,.4,.49,1,.045),wx(),s.length);r.name="ponton-cubes";const a=new Ae,c=new ei,l=cs(1,1,1),u=cs(0,1,0),h=Ri(5);s.forEach(([S,A,E],y)=>{c.setFromAxisAngle(u,E+(h()-.5)*.02),r.setMatrixAt(y,a.compose(cs(S,.07+.012*(h()-.5),A),c,l)),r.setColorAt(y,new Bt().setScalar(.9+.2*h()))}),i.add(r);const d=(S,A)=>`${Math.round(S*4)},${Math.round(A*4)}`,f=new Map;for(const[S,A,E]of s){const y=Math.cos(E),w=Math.sin(E);for(const[T,R]of[[-.25,-.25],[-.25,.25],[.25,-.25],[.25,.25]]){const I=S+T*y+R*w,F=A-T*w+R*y,P=d(I,F);f.set(P,{x:I,z:F,n:(f.get(P)?.n||0)+1})}}const g=[...f.values()],v=new Si(new $e(.055,.06,.03,10),new oe({color:3027253,roughness:.35}),g.length),p=new Si(new $e(.05,.05,.3,10),new oe({color:2040357,roughness:.5}),g.length);let m=0;g.forEach((S,A)=>{v.setMatrixAt(A,a.makeTranslation(S.x,.275,S.z)),S.n<4&&p.setMatrixAt(m++,a.makeTranslation(S.x,.1,S.z))}),p.count=m,i.add(v,p);const x=Ql([new $e(.07,.08,.025,16).translate(0,.0125,0),new $e(.04,.045,.11,14).translate(0,.08,0),new $e(.065,.05,.035,16).translate(0,.15,0)]),M=[];for(const S of g)S.n===2&&M.length<60&&M.push(S);const _=M.filter((S,A)=>A%4===0),b=new Si(x,new oe({color:15526627,roughness:.45}),_.length);return _.forEach((S,A)=>b.setMatrixAt(A,a.makeTranslation(S.x,.275,S.z))),i.add(b),i.userData.cells=s.length,i}function Ex(n=.6,t=3){const e=new yr(n,3),i=e.attributes.position,s=Ri(t),o=Array.from({length:7},()=>[cs(s()-.5,s()-.5,s()-.5).normalize(),.15+.2*s()]),r=new Float32Array(i.count*3),a=cs(0,0,0);for(let c=0;c<i.count;c++){a.fromBufferAttribute(i,c);const l=a.clone().normalize();let u=1;for(const[f,g]of o)u+=g*Math.max(0,l.dot(f))**3;a.multiplyScalar(u),a.y*=.55,i.setXYZ(c,a.x,a.y,a.z);const h=Math.max(0,l.y-.1)*(.7+.3*Math.sin(a.x*13+a.z*7)),d=.36+.12*Math.sin(a.x*21+a.y*17);r.set([d*(1-h)+.2*h,d*(1-h)+.32*h,d*.95*(1-h)+.08*h],c*3)}return e.setAttribute("color",new ln(r,3)),e.computeVertexNormals(),new Tt(e,new oe({vertexColors:!0,roughness:.9}))}function Ax(n,t){const e=new Re,i=new oe({color:2829873,roughness:.38,metalness:.55}),s=new oe({color:10922927,roughness:.45,metalness:.7}),o=cs(n[0],n[1]+.22,n[2]),r=cs(t[0],t[1]+.3,t[2]),a=o.clone().lerp(r,.55);e.add(new Tt(rn(o,a,.055,14),i),new Tt(rn(a.clone().lerp(o,.04),r,.045,14),i)),e.add(new Tt(rn(a.clone().lerp(o,.03),a.clone().lerp(r,.02),.065,14),i));const c=new Tt(new Ce(.34,.025,.3),s);c.position.set(n[0],n[1]+.01,n[2]);const l=new Tt(new Ce(.12,.18,.12),s);l.position.set(n[0],n[1]+.11,n[2]);const u=new Tt(new $e(.03,.03,.2,10),s);u.rotation.x=Math.PI/2,u.position.set(n[0],n[1]+.2,n[2]),e.add(c,l,u);const h=new q().subVectors(r,o).setY(0).normalize(),d=cs(-h.z,0,h.x),f=r.clone().addScaledVector(d,-.42).setY(t[1]),g=r.clone().addScaledVector(d,.42).setY(t[1]);for(const p of[f,g])e.add(new Tt(rn(p,p.clone().setY(r.y+.06),.022,8),s));e.add(new Tt(rn(f.clone().setY(r.y+.06),g.clone().setY(r.y+.06),.022,8),s));for(const p of[f,g])e.add(new Tt(rn(p,p.clone().addScaledVector(h,-.45),.02,8),s));const v=new Tt(new Ce(.14,.12,.14),s);return v.position.copy(r),e.add(v),e}function Tx(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#c9bc98",t.fillRect(0,0,256,256);for(let s=0;s<256;s+=8)for(let o=s/8%2?4:0;o<256;o+=8)t.fillStyle="rgba(60,52,38,.75)",t.fillRect(o+2,s+2,3,3),t.fillStyle="rgba(255,250,230,.25)",t.fillRect(o+1,s+1,1,4);t.fillStyle="rgba(70,60,45,.8)",t.fillRect(0,0,256,2),t.fillRect(0,128,256,2),t.fillRect(0,0,2,256);const e=Ri(77);for(let s=0;s<60;s++)t.fillStyle=`rgba(${90+e()*40},${80+e()*30},${50+e()*20},${.05+.08*e()})`,t.beginPath(),t.arc(e()*256,e()*256,6+e()*26,0,7),t.fill();const i=new Gs(n);return i.colorSpace=Ke,i.wrapS=i.wrapT=_n,i.anisotropy=8,i}function Cx({len:n=6.5,width:t=1.25,y0:e=.92,y1:i=.32,platAlong:s=2.6,platLeft:o=4.2,platRight:r=1.8}={}){const a=new Re,c=new oe({color:12896458,roughness:.32,metalness:.8}),l=Tx(),u=new oe({color:16777215,map:l,roughness:.85}),h=Math.atan2(e-i,n),d=Math.hypot(n,e-i),f=new Re,g=new Ce(d,.035,t);{const w=g.attributes.uv;for(let T=0;T<w.count;T++)w.setXY(T,w.getX(T)*d/1.2,w.getY(T)*t/1.2)}const v=new Tt(g,u);v.position.set(d/2,-.02,0),f.add(v);for(const w of[-t/2-.03,t/2+.03]){const T=new Tt(new Ce(d,.16,.05),c);T.position.set(d/2,-.06,w),f.add(T)}const p=[];for(const w of[-t/2-.03,t/2+.03]){const T=Math.max(2,Math.round(d/1.1));for(let I=0;I<=T;I++){const F=.08+(d-.3)*I/T;p.push(new Ce(.045,1,.045).translate(F,.5,w))}p.push(new $e(.024,.024,d-.2,10).rotateZ(Math.PI/2).translate(d/2-.07,1,w));for(const I of[.22,.42,.62,.82])p.push(new Ce(d-.2,.035,.012).translate(d/2-.07,I,w));const R=new $e(.024,.024,1.15,10);R.rotateZ(-.75),R.translate(d+.2,.55,w),p.push(R)}f.add(new Tt(Ql(p.map(w=>w.index?w.toNonIndexed():w).map(w=>(w.deleteAttribute("uv"),w))),c)),f.rotation.z=-h,f.position.set(0,e,0),a.add(f);const m=new Tt(new Ce(.8,.5,t+.5),new oe({color:10263187,roughness:.95}));m.position.set(-.3,e-.27,0);const x=new Tt(new Ce(.9,.012,t+.1),new oe({color:14211804,map:Vf(),roughness:.6,metalness:.25}));x.position.set(-.35,e+.006,0),a.add(m,x),a.userData.threshold=x;const M=new Re,_=o+r,b=new Ce(s,.05,_);{const w=b.attributes.uv;for(let T=0;T<w.count;T++)w.setXY(T,w.getX(T)*s/1.2,w.getY(T)*_/1.2)}const S=new Tt(b,u);S.position.set(s/2,0,(r-o)/2),M.add(S);const A=new Tt(new Ce(s+.06,.22,_+.06),c);A.position.set(s/2,-.13,(r-o)/2),M.add(A);const E=new oe({color:2764080,roughness:.6});for(let w=0;w<3;w++)for(let T=0;T<Math.round(_/1.2);T++){const R=new Tt(new li(.75,.45,1,2,.08),E);R.position.set(.45+w*.85,-.45,-o+.6+T*1.2),M.add(R)}const y=new oe({color:6539658,roughness:.35});for(const[w,T]of[[.4,-2.2],[1.9,-.9],[.25,1.3]]){const R=new Tt(new Gl(.11,.2,6,14),y);R.position.set(w,.2,T),M.add(R)}for(const[w,T]of[[.2,-o+.2],[s-.2,-o+.2],[s-.2,r-.2]]){const R=new Tt(new Ce(.2,.05,.05),c);R.position.set(w,.05,T),M.add(R)}return M.position.set(n,i,0),a.add(M),a.userData.platform=M,a}const Ch=12,Rh=40,Cc=8,Rx=`
  attribute vec4 rp;      // partie (0 tige, 1 feuille, 2 plumet), hauteur d'attache, azimut, longueur (m) ou carte face caméra
  attribute vec4 reed;    // x, z, y du pied, hauteur
  attribute vec4 rshape;  // azimut de l'inclinaison, inclinaison, graine, rayon de la tige
  uniform float time, windForce, screenH, plumeAmount, leafAmount, dry, lodMin, lodMax;
  uniform vec2 windDir;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov, vLeaf;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  float h11(float x) { return fract(sin(x * 127.1) * 43758.5453); }
  vec3 stemAt(float t, vec3 base, float H, vec2 bend) {
    return base + vec3(bend.x * t * t * H, t * H * (1. - .12 * dot(bend, bend)), bend.y * t * t * H);
  }
  vec3 stemTan(float t, float H, vec2 bend) {
    return normalize(vec3(2. * bend.x * t * H, H * (1. - .12 * dot(bend, bend)), 2. * bend.y * t * H));
  }
  // Courbe d'une feuille ou de la panicule : l'angle avec la verticale passe de th0 à th0 + droop le long de l'organe.
  vec3 arc(float s, float L, vec2 d, float th0, float droop, out vec3 tg) {
    vec3 q = vec3(0.);
    for (int k = 0; k < 6; k++) {
      float sk = s * (float(k) + .5) / 6.;
      float th = th0 + droop * sk * sk;
      q += vec3(d.x * sin(th), cos(th), d.y * sin(th)) * (L * s / 6.);
    }
    float te = th0 + droop * s * s;
    tg = vec3(d.x * sin(te), cos(te), d.y * sin(te));
    return q;
  }
  void main() {
    vec3 base = vec3(reed.x, reed.z, reed.y);
    float H = reed.w;
    float seed = rshape.z;
    float gust = .6 + .4 * sin(time * 1.3 + base.x * .21 + base.z * .17 + seed * 6.28) * sin(time * .37 + seed * 3.);
    vec2 lean = vec2(cos(rshape.x), sin(rshape.x)) * rshape.y;
    vec2 bend = lean + windDir * windForce * gust * .3;
    vec3 toCam = cameraPosition - base;
    vec3 side = normalize(vec3(toCam.z, 0., -toCam.x) + 1e-4);
    // Taille d'un pixel à cette distance : un organe plus fin qu'un pixel est élargi et rendu partiellement couvrant.
    float pix = 1.6 * length(toCam) / (projectionMatrix[1][1] * screenH);
    float dc = length(toCam.xz);
    bool drop = dc <= lodMin || dc > lodMax;
    vec3 p;
    vec3 n = normalize(vec3(toCam.x, 0., toCam.z));
    float part = rp.x;
    vLeaf = 0.;
    if (part < .5) {
      float t = position.y;
      float w = 2. * abs(rshape.w) * (1. - .6 * t), we = max(w, pix);
      vCov = w / we;
      p = stemAt(t, base, H, bend) + side * position.x * we;
      vT = t;
    } else if (part < 1.5) {
      float s = position.y, at = rp.y;
      float hs = h11(seed * 91.7 + at * 13.3);
      // Les feuilles tombent l'hiver, les plus basses d'abord.
      if (hs * .7 + (1. - at) * .3 > leafAmount) drop = true;
      float az = seed * 6.2832 + rp.z + (hs - .5) * .7;
      vec2 d = normalize(vec2(cos(az), sin(az)) + windDir * windForce * gust * .55);
      float L = rp.w * (.87 + .52 * h11(seed * 3.1 + at)) * (rshape.w < 0. ? 1.36 : 1.);
      float th0 = mix(.32 + .75 * hs, .065+.15*hs, (1.-dry)*smoothstep(.42,.88,at));
      float droop = .85 + 1.16 * h11(seed * 7.7 + at * 5.) + .73 * dry;
      vec3 tg;
      vec3 q = arc(s, L, d, th0, droop, tg);
      // Limbe : à plat de part et d'autre de la nervure, il vrille un peu le long de la feuille.
      vec3 a0 = vec3(-d.y, 0., d.x);
      float tw = .35 + (hs - .5) * 1.4 * s;
      vec3 across = normalize(a0 * cos(tw) + cross(tg, a0) * sin(tw));
      float w = (.014 + .014 * hs) * clamp(abs(rshape.w)*238.,1.,1.62) * pow(max(0.,sin(3.14159265 * (.05 + .95 * s))), .55) * (1. - .25 * s), we = max(w, pix);
      vCov = w / we;
      p = stemAt(rp.y, base, H, bend) + q + across * position.x * we;
      n = normalize(cross(tg, across));
      vT = at + .2 * s;
      vLeaf = hs;
    } else {
      // Panicule : plusieurs cartes autour d'un axe qui part du haut de la tige et retombe d'un côté.
      float t = position.y;
      vec3 top = stemAt(1., base, H, bend);
      vec3 st = stemTan(1., H, bend);
      vec2 nd = normalize(lean + windDir * (.25 + windForce * gust) + vec2(cos(seed * 40.), sin(seed * 40.)) * .3);
      float hp = h11(seed * 5.3);
      float Lp = (.22 + .13 * hp) * clamp(H / 2.2, .75, 1.2);
      vec3 tg;
      vec3 q = arc(t, Lp, nd, acos(clamp(st.y, -1., 1.)) + hp*.27, .61 + .89 * hp, tg);
      vec3 o = rp.w > .5 ? side : vec3(cos(rp.z + seed * 9.), 0., sin(rp.z + seed * 9.));
      o = normalize(o - tg * dot(o, tg));
      // Enveloppe : effilée aux deux bouts, la plus large au tiers supérieur ; plus ébouriffée une fois sèche.
      float env = (.031 + .017 * hp) * (1. + .19 * dry) * pow(max(0.,sin(3.14159265 * pow(t, .7))), .75);
      float w = 2. * env, we = max(w, pix);
      vCov = w / we;
      p = top + q + o * position.x * we;
      n = normalize(cross(tg, o));
      vT = t;
      if (plumeAmount < .05 || rshape.w < 0. || seed < .31) drop = true;
    }
    if (drop) p = base;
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
`,Px=`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dry, plumeAmount, hardAlpha;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov, vLeaf;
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
    float alpha = clamp(vCov, 0., 1.);
    vec3 col;
    float tr = .35, ao = mix(.38, 1., smoothstep(0., .5, vT));
    if (vPart < .5) {
      vec3 green = mix(vec3(.09, .17, .05), vec3(.16, .26, .08), fract(s * 3.7));
      vec3 straw = mix(vec3(.19, .103, .043), vec3(.55, .431, .201), fract(s * 5.3));
      col = mix(green, straw, d);
      // Nœuds de la tige, plus sombres.
      col *= 1. - .25 * smoothstep(.93, 1., fract(vT * 9. + s * 3.));
      col *= 1. - .35 * abs(vU) * 2.;
    } else if (vPart < 1.5) {
      // Les feuilles du bas sèchent les premières ; certaines restent vertes tard en automne.
      float dl = clamp(d + (vLeaf - .5) * .7 + .25 * (1. - vT) * dry, 0., 1.);
      vec3 green = mix(vec3(.027, .071, .009), vec3(.132, .254, .039), vLeaf);
      vec3 yel = mix(vec3(.48, .42, .17), vec3(.55, .45, .22), fract(vLeaf * 3.1));
      vec3 brown = vec3(.37, .28, .16);
      col = mix(green, mix(yel, brown, step(.55, fract(vLeaf * 5.3))), dl);
      // Nervure médiane claire, bords plus sombres.
      float x = abs(vU) * 2.;
      col *= (1. - .3 * x * x) * (1. + .15 * (1. - smoothstep(0., .12, x)));
      tr = .6;
    } else {
      // Panicule : une multitude de fins rameaux soyeux, plus denses près de l'axe, effilochés au bord.
      float x = abs(vU) * 2.;
      float edge = 1. - x;
      float k = vT * 46. - x * 9. + s * 13.;
      float cell = floor(k);
      float line = (1.-smoothstep(.1,.42, abs(fract(k) - .5))) * step(.25, h21(vec2(cell, floor(x * 6.)) + s * 50.));
      float fray = h21(floor(vec2(vU * 60., vT * 120.)) + s * 17.);
      float core = smoothstep(.15, .7, edge);
      // En novembre la panicule est un plumet clairsemé de fins rameaux : peu de cœur plein, surtout des brins.
      float a = max(core * (.28 + .4 * fray), line * smoothstep(0., .25, edge + .15 * fray) * .9);
      a *= smoothstep(0., .08, vT) * (1.-smoothstep(.9, 1., vT));
      alpha *= a;
      // Mesuré sur IMG_3092 (novembre, ciel blanc) : panicules brun-gris, sRGB 120 à 140, 100 à 115, 80 à 95.
      vec3 purple = vec3(.2, .11, .11), tawny = vec3(.27, .2, .14), silver = vec3(.32, .26, .2);
      col = mix(mix(purple, tawny, smoothstep(0., .5, d)), silver, smoothstep(.45, 1., d)) * (.8 + .35 * fray);
      // Sèche, la panicule laisse moins passer la lumière : à contre-jour d'un ciel blanc elle reste plus sombre que lui.
      tr = mix(1.3, .55, d);
      ao = 1.;
    }
    if (alpha < mix(.04, .5, hardAlpha)) discard;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormal);
    if (dot(N, V) < 0.) N = -N;
    float NL = max(0., dot(N, sunDir) * .7 + .3);
    // Lumière qui traverse les feuilles et les panicules à contre-jour.
    float back = pow(max(0., dot(-V, sunDir)), 2.5) * tr;
    vec3 light = sunColor * (NL * .55 + back) + skyLight * (.5 + .25 * N.y);
    gl_FragColor = vec4(col * light * ao, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Lx(n){const t=[],e=[],i=[],s=(r,a,c,l,u)=>{const h=t.length/3;for(let d=0;d<=r;d++)t.push(-.5,d/r,0,.5,d/r,0),e.push(a,c,l,u,a,c,l,u);for(let d=0;d<r;d++){const f=h+d*2;i.push(f,f+1,f+3,f,f+3,f+2)}};if(n===2)s(1,0,0,0,0),s(1,2,0,0,1);else{const r=n===0;s(r?6:3,0,0,0,0),(r?[[.13,.4],[.23,.45],[.33,.45],[.43,.43],[.53,.38],[.63,.38],[.72,.385],[.79,.357],[.86,.309],[.92,.261]]:[[.2,.44],[.38,.44],[.55,.37],[.7,.26]]).forEach(([l,u],h)=>s(r?8:3,1,l,h%2*Math.PI,u));const c=r?3:2;for(let l=0;l<c;l++)s(r?4:2,2,0,l*Math.PI/c,0)}const o=new fs;return o.setAttribute("position",new Xt(t,3)),o.setAttribute("rp",new Xt(e,4)),o.setIndex(i),o}function Dx(n,t,e,{clumps:i,avoid:s}){const o=e?6e3:18e3,r=n.meta.lake,a=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],c=(L,U)=>{const O=Math.sin(L*.061+Math.sin(U*.043)*2.1)*Math.sin(U*.057-L*.019+1.3);return Math.max(0,O-.25)/.75},l=(L,U)=>{let O=.12*c(L*.7,U*.7)**2;for(const j of a)O+=j.w*Math.exp(-((L-j.x)**2+(U-j.z)**2)/(2*j.r*j.r))*(.35+.65*c(L*2.3,U*2.3));return O},u=(L,U,[O,j,Y,ot,ft])=>{const Mt=(Math.atan2(L-O,-(U-j))/gr+360)%360;return Math.hypot(L-O,U-j)<ft&&Mt>Y&&Mt<ot},h=(L,U,O)=>s.some(j=>O&&j.shoreOnly?!1:j.wedge?u(L,U,j.wedge):j.seg?fv(L,U,j.seg)<j.r:Math.hypot(L-j.x,U-j.z)<j.r),d=Ri(2024),f=new Float32Array(o*4),g=new Float32Array(o*4);let v=0;const p=(L,U,O,j,Y=!1,ot=!1)=>{const ft=n.heightAt(L,U);j&&ft<0&&(O-=ft),f.set([L,U,ft-.05,O],v*4),g.set([d()*6.28,.035+(ot?.133:.389)*d()*d(),d(),(Y?-1:1)*(.0037+.0026*d())*(ot?1.7:1)],v*4),v++};for(const L of i)for(let U=0;U<L.n&&v<o;U++){const O=d()*6.283,j=L.r*Math.sqrt(d()),Y=L.x+Math.cos(O)*j,ot=L.z+Math.sin(O)*j;h(Y,ot,!0)||n.heightAt(Y,ot)<-.75||p(Y,ot,L.h[0]+(L.h[1]-L.h[0])*d(),!0,L.spent,L.lush)}const m=[r.outline,...r.islands||[]],x=[];let M=0;for(const L of m)for(let U=0;U<L.length;U++){const[O,j]=L[U],[Y,ot]=L[(U+1)%L.length],ft=Math.hypot(Y-O,ot-j),Mt=Math.max(1,Math.round(ft/.5));for(let nt=0;nt<Mt;nt++){const D=O+(Y-O)*nt/Mt,k=j+(ot-j)*nt/Mt,W=l(D,k);W<.1||(x.push([D,k,(Y-O)/ft,(ot-j)/ft,W]),M+=W)}}const _=(o-v)/Math.max(M,1e-6);for(const[L,U,O,j,Y]of x){let ot=Y*_;ot=Math.floor(ot)+(d()<ot%1?1:0);let ft=-j,Mt=O;t(L+ft,U+Mt)<t(L-ft,U-Mt)&&(ft=-ft,Mt=-Mt);for(let nt=0;nt<ot&&v<o;nt++){const D=-3.2+4.2*Math.pow(d(),.8),k=(d()-.5)*.5,W=L+ft*D+O*k,$=U+Mt*D+j*k,Z=t(W,$);if(Z<-3.4||Z>1.3||n.heightAt(W,$)<-.6||h(W,$))continue;const et=Math.min(1,Y/.5);p(W,$,(1.7+1.1*d())*(.72+.28*et))}}const b=Hs.merge([Kt.fog,{time:{value:0},windForce:{value:.3},windDir:{value:new Dt(1,0)},sunDir:{value:new q(0,1,0)},sunColor:{value:new Bt},skyLight:{value:new Bt},dry:{value:0},plumeAmount:{value:1},leafAmount:{value:1},screenH:{value:900},hardAlpha:{value:e?1:0}}]),S=(L,U)=>new Ge({uniforms:{...b,lodMin:{value:L},lodMax:{value:U}},vertexShader:Rx,fragmentShader:Px,side:ze,fog:!0,alphaToCoverage:!e}),A=(L,U,O,j,Y,ot)=>{const ft=Lx(L),Mt=L===2?vl:go;ft.setAttribute("reed",new qn(U,4).setUsage(Mt)),ft.setAttribute("rshape",new qn(O,4).setUsage(Mt)),ft.instanceCount=j,ft.boundingSphere=new Ti(new q,1e5);const nt=new Tt(ft,S(Y,ot));return nt.frustumCulled=!1,nt},E=A(2,f.slice(0,v*4),g.slice(0,v*4),v,Rh,1e9);E.name="roseaux-loin";const y=(L,U,O,j)=>{const Y=new Float32Array(Math.max(4,v*4)),ot=new Float32Array(Math.max(4,v*4)),ft=A(L,Y,ot,0,U,O);return ft.name=j,{m:ft,rA:Y,sA:ot,lo:Math.max(0,U-Cc),hi:O+Cc}},w=[y(0,-1,Ch,"roseaux-pres"),y(1,Ch,Rh,"roseaux-moyen")],T=new Re;T.name="roseaux",T.add(E,...w.map(L=>L.m));const R=new q,I=new q(1e9,0,1e9);let F=!1;E.onBeforeRender=(L,U,O)=>{O.getWorldPosition(R),F=!0};function P(L){if(!(!L&&(!F||Math.hypot(R.x-I.x,R.z-I.z)<Cc*.5))){I.copy(R);for(const U of w){let O=0;const j=U.lo*U.lo,Y=U.hi*U.hi;for(let ft=0;ft<v;ft++){const Mt=f[ft*4]-R.x,nt=f[ft*4+1]-R.z,D=Mt*Mt+nt*nt;if(!(D>Y||D<j)){for(let k=0;k<4;k++)U.rA[O*4+k]=f[ft*4+k],U.sA[O*4+k]=g[ft*4+k];O++}}const ot=U.m.geometry;ot.attributes.reed.needsUpdate=!0,ot.attributes.rshape.needsUpdate=!0,ot.instanceCount=O}}}function z(L,U){R.set(L,0,U),F=!0,P(!0)}return{mesh:T,uniforms:b,count:v,select:P,at:z,far:E,tiers:w.map(L=>L.m),positions:f.subarray(0,v*4)}}function Ix(){const n=document.createElement("canvas");n.width=256,n.height=64;const t=n.getContext("2d"),e=Ri(77);for(let s=0;s<4;s++){if(t.save(),t.translate(32+s*64,32),t.fillStyle="#e6e6e6",t.beginPath(),s%2===0)for(let o=0;o<=10;o++){const r=-Math.PI/2+o/10*Math.PI*2,a=o%2===0?27:13+4*e();t.lineTo(Math.cos(r)*a,Math.sin(r)*a*.95)}else for(let o=0;o<=24;o++){const r=o/24*Math.PI*2,a=s===1?1+.12*Math.sin(r*7):1;t.lineTo(Math.cos(r)*14*a,Math.sin(r)*27*a)}t.fill(),t.strokeStyle="rgba(90,70,50,.7)",t.save(),t.clip();for(let o=0;o<64;o++)t.fillStyle="rgba(68,53,24,"+(.06+.32*e())+")",t.beginPath(),t.ellipse(47*e()-23,54*e()-27,.4+4*e()**3,.3+5*e()**2,4*e(),0,Math.PI*2),t.fill();for(let o=0;o<7;o++){t.lineWidth=.64,t.strokeStyle="rgba(90,64,27,.56)";for(const r of[-1,1])t.beginPath(),t.moveTo(0,20-6*o),t.quadraticCurveTo(6*r,17-6*o,21*r,7-6*o),t.stroke()}t.restore(),t.strokeStyle="rgba(90,67,31,.7)",t.lineWidth=1.3,t.beginPath(),t.moveTo(0,26),t.lineTo(0,-24),t.stroke(),t.restore()}const i=new Gs(n);return i.colorSpace=Ke,i}function zx(n,t,e){const i=new Yn(1,1,4,4);i.rotateX(-Math.PI/2);{const l=i.attributes.position;for(let u=0;u<l.count;u++){const h=l.getX(u),d=l.getZ(u);l.setY(u,.22*h*h+.23*d*d+.27*h*d+.019*Math.sin(h*11+d*2))}i.computeVertexNormals()}const s=Ix(),o=new Re,r=[],a=Ri(123),c=[[.3,.12,.04],[.36,.16,.05],[.24,.1,.04],[.45,.3,.08],[.2,.09,.035],[.33,.14,.04]];for(let l=0;l<4;l++){const u=i.clone(),h=u.attributes.uv;for(let b=0;b<h.count;b++)h.setX(b,(l+h.getX(b))/4);const d=new oe({map:s,alphaTest:.5,side:ze,roughness:.85}),f=new Si(u,d,Math.ceil(e/4));let g=0;const v=new Ae,p=new ei,m=new Xn,x=new q,M=new q,_=new Bt;for(const{x:b,z:S,heading:A,radius:E,spread:y,share:w=1,size:T=1,tone:R=1}of t){const I=Math.min(f.instanceMatrix.count-g,Math.ceil(e/4/t.length*w));let F=0;for(let P=0;P<I&&F<I*6;F++){const z=(A+(a()*2-1)*y)*gr,L=1+Math.pow(a(),.7)*E,U=b+Math.sin(z)*L,O=S-Math.cos(z)*L,j=n.groundAt(U,O);if(j<.055)continue;let Y=0;if(U<-530&&O>215){const Mt=Math.abs(U+555.86+.175*(O-252.34)),nt=O-252.34+.175*(U+555.86);if(Mt<.75&&(nt<.82||a()<.9-.31*Mt))continue;Y=Fe.smoothstep(Mt,.45,1.07)*a()**2}const ot=(.103+.162*a())*T;x.set(U,j+.004+.026*Y,O),m.set((a()-.5)*(.17+.71*Y),a()*6.28,(a()-.5)*(.25+.7*Y),"YXZ"),p.setFromEuler(m),M.set(ot,ot*(.5+1.4*a()),ot*(.77+.46*a())),f.setMatrixAt(g,v.compose(x,p,M));const ft=c[Math.floor(a()*c.length)];_.setRGB(ft[0],ft[1]*R,ft[2]*R).multiplyScalar((.38+1.14*a())*(.55+.45*R)*(.85+.8*Y)),f.setColorAt(g,_),g++,P++}}f.count=g,f.userData.total=g,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.computeBoundingSphere(),o.add(f),r.push(f)}return{group:o,meshes:r}}function Ux(n,t,e,i,s,o,r,a){const[c,l]=en(s),[u,h]=en(s+90),d=(A,E)=>n.heightAt(e+c*A+u*E,i+l*A+h*E),f=d(o,0),g=d(-o,0),v=d(0,r),p=d(0,-r);t.position.set(e,Math.max((f+g+v+p)/4,-.05)+a,i),t.rotation.order="YZX",t.rotation.y=fa(s),t.rotation.z=Math.atan2(f-g,2*o),t.rotation.x=-Math.atan2(v-p,2*r);const m=n.groundAt??n.heightAt;t.updateMatrixWorld(!0);const x=new q;let M=1/0;t.traverse(A=>{if(!A.isMesh)return;const E=A.geometry.attributes.position;for(let y=0;y<E.count;y++)x.fromBufferAttribute(E,y).applyMatrix4(A.matrixWorld),M=Math.min(M,x.y-m(x.x,x.z))}),t.position.y+=a-M-.024,t.updateMatrixWorld(!0);const _=Fx(o,r),b=t.matrixWorld.clone().invert(),S=_.geometry.attributes.position;for(let A=0;A<S.count;A++)x.fromBufferAttribute(S,A).applyMatrix4(t.matrixWorld),x.y=m(x.x,x.z)+.007,x.applyMatrix4(b),S.setXYZ(A,x.x,x.y,x.z);t.add(_)}let lo;function Fx(n,t){if(!lo){const s=new Uint8Array(16384);for(let o=0;o<64;o++)for(let r=0;r<64;r++){const a=(r+.5)/64*2-1,c=(o+.5)/64*2-1,l=(Math.abs(a)**3+Math.abs(c)**3)**(1/3),u=1-Fe.smoothstep(l,.43,.97);s.set([0,0,0,Math.round(255*u)],(r+o*64)*4)}lo=new jn(s,64,64),lo.needsUpdate=!0,lo.magFilter=lo.minFilter=He}const e=new Tt(new Yn(n*2.52,t*2.84,15,11).rotateX(-Math.PI/2),new Da({map:lo,transparent:!0,opacity:.85,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-4}));return e.name="ombre-contact",e.renderOrder=1,e}function Nx(n,t,{low:e,shoreAt:i,orthoColor:s}){const o=new Re;o.name="objets";const r=[],a=[],c=[];for(const[g,v]of[[-697.2,-452.3],[-664.58,-334.97],[-657,-348.5],[-732.9,-187.8],[-368.5,293],[-701.28,-259.43],[-556.5,256.2],[-557.4,261.1],[-703.18,-271.8]])a.push({x:g,z:v,r:2.2});const l=(g,v)=>(g.name=v,o.add(g),g),u=(g,v,p,m,x,M=0)=>{const{halfL:_,halfW:b}=g.userData.size;return Ux(n,g,p,m,x,_,b,M),a.push({x:p,z:m,r:_+.6}),l(g,v)};{const m=u(Th({name:!0}),"Louisette",-697.94,-258.06,311),[x,M]=en(110),_=[-697.94-x*2.97,-258.06-M*2.97];a.push({seg:[_,[-697.94,-258.06]],r:1.5});const[b,S]=en(85.7);u(Tc({hull:15921644,hood:13115436,number:1,flag:!0}),"pedalo-greve",_[0]+b*4.22,_[1]+S*4.22,111);const[A,E]=en(136);c.push({x:_[0]+A*5.6,z:_[1]+E*5.6,r:1.33,n:680,h:[1.97,2.67],lush:!0}),m.updateMatrixWorld(!0);const y=m.localToWorld(m.userData.towing.clone()),w=new Si(new zo(.0164,.0032,6,12).scale(1.54,1,1),new oe({color:8947579,metalness:.65,roughness:.393}),36),T=new nn;let R=y;for(let I=0;I<w.count;I++){const F=(I+1)*.039,P=-(.083*F+.913*Math.max(0,F-.11)),z=y.x+P,L=y.z-.277*F+.11*Math.sin(5.1*F),U=new q(z,Math.max(y.y-F,(n.groundAt??n.heightAt)(z,L)+.016),L);T.position.copy(R).lerp(U,.5),T.quaternion.setFromUnitVectors(new q(1,0,0),U.clone().sub(R).normalize()),T.rotateX(I%2*Math.PI*.5+.32),T.updateMatrix(),w.setMatrixAt(I,T.matrix),R=U}o.add(w),m.userData.camera=_}{const[p,m]=en(30),x=-684.08,M=-285.1,_=[11542874,3120708,13377575,3120708,11542874,15778841,13377575,15778841],b=(S,A,E=.05)=>{const[y,w]=en(120);for(let T=-8;T<12;T+=.1)if(n.heightAt(S+y*T,A+w*T)<E)return[S+y*T,A+w*T];return[S,A]};_.forEach((S,A)=>{const E=(A-(_.length-1)/2)*1.75,[y,w]=b(x+p*E,M+m*E),[T,R]=en(300);u(Tc({hull:S,hood:15987695,detail:!1,number:A+2}),`pedalo${A}`,y+T*.16,w+R*.16,300+(A%3-1)*4)});for(let S=0;S<9;S++){const A=9+S*1.35,[E,y]=b(x+p*A,M+m*A),[w,T]=en(300);u(_x({trolley:S===3||S===7}),`optimist${S}`,E+w*(2.2+.25*(S%2)),y+T*(2.2+.25*(S%2)),300+(S%2?3:-2))}}{const g=[-660.5,-328.9],[v,p]=en(156);u(yx(),"catamaran",g[0]+v*11,g[1]+p*11,60,0)}{const g=[-557.4,261.1],v=10,[p,m]=en(v),[x,M]=en(v+90),_=8.9,b=g[0]+p*_,S=g[1]+m*_,A=l(Cx({len:6.5,width:1.25,y0:n.heightAt(b,S)+.04,y1:.32}),"ponton-amarrage");A.position.set(b,0,S),A.rotation.y=fa(v),a.push({seg:[[b,S],[b+p*10,S+m*10]],r:1.4},{seg:[g,[b,S]],r:1.8}),a.push({seg:[[b+p*6.5-x*4.4,S+m*6.5-M*4.4],[b+p*6.5+x*2,S+m*6.5+M*2]],r:2.4}),c.push({x:b+x*2.46+p*1.29,z:S+M*2.46+m*1.29,r:1.23,n:199,h:[.52,.98],spent:!0});const E=b+x*4.83+p*6.72,y=S+M*4.83+m*6.72,w=l(Th({L:3.1,B:.72,color:12850718,inner:11016736,motor:!0,plank:!1,hump:!1}),"bateau-rouge");w.position.set(E,0,y),w.rotation.y=fa(v+90+8),r.push({obj:w,x:E,z:y,base:-.06,k:.9,phase:2}),a.push({x:E,z:y,r:2.2})}{const g=[-651,-272],v=309,[p,m]=en(v),[x,M]=en(v+90),_=g[0]+p*.155+x*.209,b=g[1]+m*.155+M*.209,S=l(Tc({hull:16053230,hood:16053230}),"pedalo-photographe");S.position.set(_,-.12,b),S.userData.observer=!0,S.rotation.y=fa(v),r.push({obj:S,x:_,z:b,base:-.12,k:.8,phase:1})}{const g=[-648,-358],v=124,p=26,m=2,x=1.5,[M,_]=en(v),[b,S]=en(v+90),A=[g[0]+M*(p-x/2)+b*m/2,g[1]+_*(p-x/2)+S*m/2],E=l(Sx(n,[{from:g,heading:v,length:p,width:m,align:"center"},{from:A,heading:v+90,length:14,width:x,align:"center"}]),"ponton-flottant");r.push({obj:E,x:g[0]+M*13,z:g[1]+_*13,base:0,k:.35,phase:0}),a.push({seg:[g,[g[0]+M*p,g[1]+_*p]],r:2.2},{seg:[A,[A[0]+b*8,A[1]+S*8]],r:1.8});const y=[g[0]+M*1.2+b*(m/2-.25),g[1]+_*1.2+S*(m/2-.25)];let w=y;for(let I=0;I<15;I+=.25){const F=[y[0]+b*I,y[1]+S*I];if(n.heightAt(F[0],F[1])>.15){w=F;break}}const T=n.heightAt(w[0],w[1]);l(Ex(.62,9),"rocher-bras").position.set(w[0],T+.05,w[1]),l(Ax([w[0],T+.32,w[1]],[y[0],.27,y[1]]),"bras-ponton"),a.push({seg:[y,w],r:1.5}),o.userData.pontoon={W:g,E:A,anchor:w,cells:E.userData.cells}}const h=zx(n,[{x:-557.4,z:261.1,heading:10,radius:8,spread:80},{x:-556.65,z:256.66,heading:10,radius:3.35,spread:57,share:1.6},{x:-650.5,z:-350.5,heading:40,radius:5,spread:90},{x:-368.5,z:294.8,heading:40,radius:6,spread:100,share:.3,size:.55,tone:.75}],e?3600:11e3);o.add(h.group);{const g=[-697.2,-452.3],[v,p]=en(99);c.push({x:g[0]+v*6,z:g[1]+p*6,r:1.9,n:260,h:[1.1,1.8]}),a.push({wedge:[g[0],g[1],109,140,40],shoreOnly:!0})}c.push({x:-728.33,z:-188.43,r:.74,n:38,h:[.97,1.61],spent:!0});{const g=[-368.5,294.8];a.push({wedge:[g[0],g[1],8,41,70]});for(const[v,p,m,x]of[[58,3.5,2.2,420],[75,3,1.8,300],[-2,2.2,1,90]]){const[M,_]=en(v);c.push({x:g[0]+M*p,z:g[1]+_*p,r:m,n:x,h:[2.4,3.4]})}}const d=Dx(n,i,e,{clumps:c,avoid:a});o.add(d.mesh),o.userData.where={};for(const g of o.children)g.name&&(o.userData.where[g.name]=[+g.position.x.toFixed(1),+g.position.z.toFixed(1)]);o.userData.reeds=d.count,o.userData.triangles=()=>pv(o),o.userData.reedsAt=d.at;function f(g,v,p,m,x){const M=d.uniforms;d.select(),M.time.value=v,M.screenH.value=innerHeight*Math.min(devicePixelRatio,2),M.sunDir.value.copy(p.sunDir),M.sunColor.value.copy(p.sunColor),M.skyLight.value.copy(p.skyLight),t?.state&&(M.windDir.value.copy(t.state.dir),M.windForce.value=Math.min(1.2,.1+t.state.U/7));const _=dv(m.month,m.day);M.dry.value=_<200?1-ao(105,150,_)*.85:ao(235,290,_),M.plumeAmount.value=_>=215||_<100?1:0,M.leafAmount.value=_<200?.3+.7*ao(95,140,_):1-.65*ao(310,360,_);const b=_>=200?ao(285,310,_):1-ao(0,35,_);for(const S of h.meshes)S.count=Math.round(S.userData.total*b);h.group.visible=b>0;for(const S of r){S.obj.userData.observer&&x&&(S.obj.visible=Math.hypot(x.position.x-S.x,x.position.z-S.z)<3);const A=t.heightAt(S.x,S.z);S.obj.position.y=S.base+A*S.k+.01*Math.sin(v*1.1+S.phase)}}return{group:o,update:f}}const nu={lat:47.635,lon:6.1173},Ze=Math.PI/180,Sl=.725607765*(nu.lon-3);function Ph(n,t){const e=new Date(Date.UTC(n,t+1,0));return e.getUTCDate()-e.getUTCDay()}function Hf(n,t,e,i){const s=Ph(n,2),o=Ph(n,9);return t>2&&t<9||t===2&&(e>s||e===s&&i>=2)||t===9&&(e<o||e===o&&i<3)?2:1}function Gf(n,t,e,i,{lat:s,lon:o}=nu){const r=i-Hf(n,t,e,i),c=(Date.UTC(n,t,e)/864e5+24405875e-1+r/24-2451545)/36525,l=(280.46646+c*(36000.76983+c*3032e-7))%360,u=357.52911+c*(35999.05029-1537e-7*c),h=.016708634-c*(42037e-9+1267e-10*c),d=Math.sin(u*Ze)*(1.914602-c*(.004817+14e-6*c))+Math.sin(2*u*Ze)*(.019993-101e-6*c)+Math.sin(3*u*Ze)*289e-6,f=l+d-.00569-.00478*Math.sin((125.04-1934.136*c)*Ze),g=23+(26+(21.448-c*(46.815+c*(59e-5-c*.001813)))/60)/60+.00256*Math.cos((125.04-1934.136*c)*Ze),v=Math.asin(Math.sin(g*Ze)*Math.sin(f*Ze)),p=Math.tan(g*Ze/2)**2,m=4/Ze*(p*Math.sin(2*l*Ze)-2*h*Math.sin(u*Ze)+4*h*p*Math.sin(u*Ze)*Math.cos(2*l*Ze)-.5*p*p*Math.sin(4*l*Ze)-1.25*h*h*Math.sin(2*u*Ze)),M=((r*60+m+4*o)/4-180)*Ze,_=s*Ze,b=Math.sin(_)*Math.sin(v)+Math.cos(_)*Math.cos(v)*Math.cos(M),S=Math.asin(Math.max(-1,Math.min(1,b))),A=Math.atan2(Math.sin(M),Math.cos(M)*Math.sin(_)-Math.tan(v)*Math.cos(_))+Math.PI,E=Math.cos(S);return{elevation:S/Ze,azimuth:A/Ze,direction:{x:E*Math.sin(A-Sl*Ze),y:Math.sin(S),z:-E*Math.cos(A-Sl*Ze)}}}function Ox(n,t,e){const i=o=>Gf(n,t,e,o).elevation+.833,s=(o,r)=>{for(let a=0;a<40;a++){const c=(o+r)/2;i(o)<0==i(c)<0?o=c:r=c}return(o+r)/2};return{sunrise:s(2,13),sunset:s(13,23.5)}}const ie=Math.PI/180,oi=n=>(n%360+360)%360;function kx(n,t,e,i,{lat:s,lon:o}=nu){const r=i-Hf(n,t,e,i),a=Date.UTC(n,t,e)/864e5-Date.UTC(1999,11,31)/864e5+r/24,c=oi(125.1228-.0529538083*a),l=5.1454,u=oi(318.0634+.1643573223*a),h=60.2666,d=.0549,f=oi(115.3654+13.0649929509*a),g=oi(282.9404+470935e-10*a),v=oi(356.047+.9856002585*a);let p=f+d/ie*Math.sin(f*ie)*(1+d*Math.cos(f*ie));for(let tt=0;tt<5;tt++)p=p-(p-d/ie*Math.sin(p*ie)-f)/(1-d*Math.cos(p*ie));const m=h*(Math.cos(p*ie)-d),x=h*Math.sqrt(1-d*d)*Math.sin(p*ie),M=Math.atan2(x,m)/ie,_=Math.hypot(m,x),b=_*(Math.cos(c*ie)*Math.cos((M+u)*ie)-Math.sin(c*ie)*Math.sin((M+u)*ie)*Math.cos(l*ie)),S=_*(Math.sin(c*ie)*Math.cos((M+u)*ie)+Math.cos(c*ie)*Math.sin((M+u)*ie)*Math.cos(l*ie)),A=_*Math.sin((M+u)*ie)*Math.sin(l*ie);let E=Math.atan2(S,b)/ie,y=Math.atan2(A,Math.hypot(b,S))/ie;const w=oi(v+g),T=oi(f+u+c),R=oi(T-w),I=oi(T-c);E+=-1.274*Math.sin((f-2*R)*ie)+.658*Math.sin(2*R*ie)-.186*Math.sin(v*ie)-.059*Math.sin((2*f-2*R)*ie)-.057*Math.sin((f-2*R+v)*ie)+.053*Math.sin((f+2*R)*ie)+.046*Math.sin((2*R-v)*ie)+.041*Math.sin((f-v)*ie)-.035*Math.sin(R*ie),y+=-.173*Math.sin((I-2*R)*ie)-.055*Math.sin((f-I-2*R)*ie)-.046*Math.sin((f+I-2*R)*ie);const F=23.4393-3563e-10*a,P=Math.cos(E*ie)*Math.cos(y*ie),z=Math.sin(E*ie)*Math.cos(y*ie)*Math.cos(F*ie)-Math.sin(y*ie)*Math.sin(F*ie),L=Math.sin(E*ie)*Math.cos(y*ie)*Math.sin(F*ie)+Math.sin(y*ie)*Math.cos(F*ie),U=Math.atan2(z,P)/ie,O=Math.atan2(L,Math.hypot(P,z))/ie,Y=oi(w+180)/15+r+o/15,ot=oi(Y*15-U),ft=Math.cos(ot*ie)*Math.cos(O*ie),Mt=Math.sin(ot*ie)*Math.cos(O*ie),nt=Math.sin(O*ie),D=ft*Math.sin(s*ie)-nt*Math.cos(s*ie),k=ft*Math.cos(s*ie)+nt*Math.sin(s*ie);let W=Math.asin(k)/ie;W-=Math.asin(1/_)/ie*Math.cos(W*ie);const $=oi(Math.atan2(Mt,D)/ie+180),Z=Math.acos(Math.cos((E-w)*ie)*Math.cos(y*ie))/ie,et=(1-Math.cos(Z*ie))/2;W>-1&&W<85&&(W+=1.02/(60*Math.tan((W+10.3/(W+5.11))*ie)));const lt=($-Sl)*ie,N=Math.cos(W*ie);return{elevation:W,azimuth:$,phase:et,direction:{x:N*Math.sin(lt),y:Math.sin(W*ie),z:-N*Math.cos(lt)}}}const Bx=`
  attribute vec4 lamp;   // couleur (0 orangé, 1 blanc), taille, graine, 0
  uniform float night, pixelRatio;
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * mv;
    // Taille apparente : un halo de quelques pixels qui ne disparaît pas au loin.
    gl_PointSize = night < .02 ? 0. : clamp(lamp.y * 1280. * projectionMatrix[1][1] / -mv.z, 4.7, 17.) * pixelRatio;
    vKind = lamp.x;
    vNight = night * (.65 + .35 * lamp.z);
    #include <logdepthbuf_vertex>
  }
`,Vx=`
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 c = gl_PointCoord - .5;
    float r = length(c) * 2.;
    float a = exp(-r*r*14.) + .16*exp(-r*r*2.7);
    if (a < .02) discard;
    vec3 col = vKind > .5 ? vec3(1., .93, .82) : vec3(1., .5, .091);
    gl_FragColor = vec4(col * a * 8. * vNight, a * vNight);
  }
`,Hx=`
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
    float glow = exp(-dot(p * vec2(1.1, .6), p * vec2(1.1, .6)) * 1.6) * .45;
    float a = max(shape, glow) * night;
    if (a < .01) discard;
    // Mise en lumière blanc bleuté (IMG_5277 : la statue se détache, bleutée, au sommet de la colline).
    vec3 col = mix(vec3(.6, .75, 1.), vec3(.86, .93, 1.), shape);
    gl_FragColor = vec4(col * (shape * 6. + glow * 1.6), a);
  }
`;async function Gx(n,{low:t}){const e=new Re;e.name="nuit";const i=await(await fetch(n.url("buildings.json"))).json(),s=Array.isArray(i)?i:i.buildings||[];let o=4242;const r=()=>(o=o*16807%2147483647)/2147483647,a=[],c=[];let l=null;for(const g of s){const v=g.r||[];if(!v.length)continue;const p=v.reduce((_,b)=>_+b[0],0)/v.length,m=v.reduce((_,b)=>_+b[1],0)/v.length;g.u==="Religieux"&&Math.hypot(p-2657,m-525)<30&&(l={x:p,z:m,h:g.h||12});const x=Math.abs(v.reduce((_,b,S)=>{const A=v[(S+1)%v.length];return _+b[0]*A[1]-A[0]*b[1]},0))/2,M=(r()<.9?1+(r()<.55?1:0):0)+Math.min(6,Math.floor(x/250));for(let _=0;_<M;_++){const b=v[Math.floor(r()*v.length)],S=p+(b[0]-p)*(.8+.5*r()),A=m+(b[1]-m)*(.8+.5*r());a.push(S,n.heightAt(S,A)+3.5+6.5*r(),A),c.push(r()<.82?0:1,1+1.1*r(),r(),0)}}const u=new we;u.setAttribute("position",new Xt(a,3)),u.setAttribute("lamp",new Xt(c,4));const h={night:{value:0},pixelRatio:{value:Math.min(devicePixelRatio,2)}},d=new k0(u,new Ge({uniforms:h,vertexShader:Bx,fragmentShader:Vx,transparent:!0,depthWrite:!1,blending:Ma}));if(d.frustumCulled=!1,e.add(d),l){const g=l.h*2.4,v=new Yn(l.h*1.72,g),p=new Ge({uniforms:h,transparent:!0,depthWrite:!1,blending:Ma,vertexShader:`varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:Hx}),m=new Tt(v,p);m.position.set(l.x,n.heightAt(l.x,l.z)+g/2-1,l.z),m.onBeforeRender=(x,M,_)=>{m.rotation.y=Math.atan2(_.position.x-m.position.x,_.position.z-m.position.z)},e.add(m)}function f(g){h.night.value=g,e.visible=g>.01}return{group:e,update:f}}const ms=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Qt=(n,t,e)=>{const i=ms((e-n)/(t-n));return i*i*(3-2*i)},Pn=(n,t,e)=>n+(t-n)*e,Wx=n=>{const t=new Bt(n);return[t.r,t.g,t.b]},qt=n=>Wx(n),ve=(n,t,e)=>[Pn(n[0],t[0],e),Pn(n[1],t[1],e),Pn(n[2],t[2],e)];function Ee(n,t,{rz:e=0,ry:i=0,mirror:s=!1}={}){const o=Math.cos(e),r=Math.sin(e),a=Math.cos(i),c=Math.sin(i);return(l,u,h)=>{s&&(h=Math.abs(h));let d=l-n[0],f=u-n[1],g=h-n[2];const v=d*a+g*c,p=-d*c+g*a,m=v*o+f*r,x=-v*r+f*o,M=m/t[0],_=x/t[1],b=p/t[2],S=Math.sqrt(M*M+_*_+b*b),A=m/(t[0]*t[0]),E=x/(t[1]*t[1]),y=p/(t[2]*t[2]),w=Math.sqrt(A*A+E*E+y*y)||1e-9;return S*(S-1)/w}}function To(n,t,e,i,{mirror:s=!1}={}){const o=t[0]-n[0],r=t[1]-n[1],a=t[2]-n[2],c=o*o+r*r+a*a,l=e-i,u=c-l*l,h=1/c;return(d,f,g)=>{s&&(g=Math.abs(g));const v=d-n[0],p=f-n[1],m=g-n[2],x=v*o+p*r+m*a,M=x-c,_=v*c-o*x,b=p*c-r*x,S=m*c-a*x,A=_*_+b*b+S*S,E=x*x*c,y=M*M*c,w=Math.sign(l)*l*l*A;return Math.sign(M)*u*y>w?Math.sqrt(A+y)*h-i:Math.sign(x)*u*E<w?Math.sqrt(A+E)*h-e:(Math.sqrt(A*u*h)+x*l)*h-e}}function Wf(n,t=0,e=28){const i=new xi(n.map(l=>new q(l[0],l[1],l[2])),!1,"centripetal"),s=l=>{const u=l*(n.length-1),h=Math.min(n.length-2,Math.floor(u)),d=u-h,f=d*d*(3-2*d);return n[h][3]+(n[h+1][3]-n[h][3])*f},o=Array.from({length:e+1},(l,u)=>{const h=u/e,d=i.getPoint(h);return[d.x,d.y,d.z,s(h)]}),r=[];for(let l=0;l<e;l++)r.push(To(o[l],o[l+1],o[l][3],o[l+1][3]));let a=[1e9,1e9,1e9],c=[-1e9,-1e9,-1e9];for(const l of o)for(let u=0;u<3;u++)a[u]=Math.min(a[u],l[u]-l[3]),c[u]=Math.max(c[u],l[u]+l[3]);return(l,u,h)=>{const d=Math.max(a[0]-l,0,l-c[0]),f=Math.max(a[1]-u,0,u-c[1]),g=Math.max(a[2]-h,0,h-c[2]),v=Math.hypot(d,f,g);if(v>.05)return v;let p=r[0](l,u,h);for(let m=1;m<e;m++)p=El(p,r[m](l,u,h),t);return p}}function El(n,t,e){if(e<=0)return Math.min(n,t);const i=ms(.5+.5*(t-n)/e);return Pn(t,n,i)-e*i*(1-i)}class gs{constructor(t=1){this.parts=[],this.k=t}add(t,e,i=0){return this.parts.push({name:t,f:e,k:i}),this}sub(t,e,i=0){return this.parts.push({name:t,f:e,k:i,sub:!0}),this}d(t,e,i){const s=this.k;t/=s,e/=s,i/=s;let o=1e9;for(const r of this.parts){const a=r.f(t,e,i);r.sub?o=-El(-o,a,r.k):o=El(o,a,r.k)}return o*s}only(t){const e=new gs(this.k);return e.parts=this.parts.filter(i=>t.includes(i.name)),(i,s,o)=>e.d(i,s,o)}nearest2(t,e,i){t/=this.k,e/=this.k,i/=this.k;let s=null,o=1e9,r=null,a=1e9;for(const c of this.parts){if(c.sub)continue;const l=c.f(t,e,i);l<o?(r=s,a=o,s=c.name,o=l):l<a&&(r=c.name,a=l)}return[s,o,r,a]}nearest(t,e,i){t/=this.k,e/=this.k,i/=this.k;let s=null,o=1e9;for(const r of this.parts){if(r.sub)continue;const a=r.f(t,e,i);a<o&&(o=a,s=r.name)}return s}}const Rc=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],qx=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function qf(n,t,e,{clipY:i=-1e9}={}){const[s,o,r,a,c,l]=t,u=Math.ceil((a-s)/e)+1,h=Math.ceil((c-o)/e)+1,d=Math.ceil((l-r)/e)+1,f=new Float32Array(u*h*d),g=(E,y,w)=>E+u*(y+h*w);for(let E=0;E<d;E++)for(let y=0;y<h;y++)for(let w=0;w<u;w++)f[g(w,y,E)]=n(s+w*e,o+y*e,r+E*e);const v=new Int32Array((u-1)*(h-1)*(d-1)).fill(-1),p=(E,y,w)=>E+(u-1)*(y+(h-1)*w),m=[],x=new Float32Array(8);for(let E=0;E<d-1;E++)for(let y=0;y<h-1;y++)for(let w=0;w<u-1;w++){let T=0;for(let z=0;z<8;z++){const[L,U,O]=Rc[z];x[z]=f[g(w+L,y+U,E+O)],x[z]<0&&(T|=1<<z)}if(T===0||T===255)continue;let R=0,I=0,F=0,P=0;for(const[z,L]of qx){if(x[z]<0==x[L]<0)continue;const U=x[z]/(x[z]-x[L]),O=Rc[z],j=Rc[L];R+=O[0]+(j[0]-O[0])*U,I+=O[1]+(j[1]-O[1])*U,F+=O[2]+(j[2]-O[2])*U,P++}v[p(w,y,E)]=m.length/3,m.push(s+(w+R/P)*e,o+(y+I/P)*e,r+(E+F/P)*e)}const M=e*.25,_=(E,y,w)=>{const T=n(E+M,y,w)-n(E-M,y,w),R=n(E,y+M,w)-n(E,y-M,w),I=n(E,y,w+M)-n(E,y,w-M),F=Math.hypot(T,R,I)||1;return[T/F,R/F,I/F]},b=new Float32Array(m.length);for(let E=0;E<m.length;E+=3){let y=m[E],w=m[E+1],T=m[E+2];for(let I=0;I<3;I++){const F=n(y,w,T),P=_(y,w,T),z=ms(F,-e,e);y-=P[0]*z,w-=P[1]*z,T-=P[2]*z}m[E]=y,m[E+1]=w,m[E+2]=T;const R=_(y,w,T);b[E]=R[0],b[E+1]=R[1],b[E+2]=R[2]}const S=[],A=(E,y,w,T,R)=>{E<0||y<0||w<0||T<0||m[E*3+1]<i&&m[y*3+1]<i&&m[w*3+1]<i&&m[T*3+1]<i||(R?S.push(E,w,y,E,T,w):S.push(E,y,w,E,w,T))};for(let E=1;E<d-1;E++)for(let y=1;y<h-1;y++)for(let w=0;w<u-1;w++){const T=f[g(w,y,E)]<0,R=f[g(w+1,y,E)]<0;T!==R&&A(v[p(w,y-1,E-1)],v[p(w,y,E-1)],v[p(w,y,E)],v[p(w,y-1,E)],!T)}for(let E=1;E<d-1;E++)for(let y=0;y<h-1;y++)for(let w=1;w<u-1;w++){const T=f[g(w,y,E)]<0,R=f[g(w,y+1,E)]<0;T!==R&&A(v[p(w-1,y,E-1)],v[p(w-1,y,E)],v[p(w,y,E)],v[p(w,y,E-1)],!T)}for(let E=0;E<d-1;E++)for(let y=1;y<h-1;y++)for(let w=1;w<u-1;w++){const T=f[g(w,y,E)]<0,R=f[g(w,y,E+1)]<0;T!==R&&A(v[p(w-1,y-1,E)],v[p(w,y-1,E)],v[p(w,y,E)],v[p(w-1,y,E)],!T)}for(let E=0;E<S.length;E+=3){const y=S[E]*3,w=S[E+1]*3,T=S[E+2]*3,R=m[w]-m[y],I=m[w+1]-m[y+1],F=m[w+2]-m[y+2],P=m[T]-m[y],z=m[T+1]-m[y+1],L=m[T+2]-m[y+2],U=I*L-F*z,O=F*P-R*L,j=R*z-I*P;if(U*(b[y]+b[w]+b[T])+O*(b[y+1]+b[w+1]+b[T+1])+j*(b[y+2]+b[w+2]+b[T+2])<0){const Y=S[E+1];S[E+1]=S[E+2],S[E+2]=Y}}return{pos:m,nrm:Array.from(b),idx:S}}function Xf(n,t,e,i,s,o,r=.85){let a=0,c=1;for(let l=1;l<=5;l++){const u=l*o;a+=c*Math.max(0,u-n(t+s[0]*u,e+s[1]*u,i+s[2]*u))/u,c*=.6}return ms(1-r*a,.25,1)}const Ji=(n,t,e)=>{let i=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function Lh(n,t,e){const i=Math.floor(n),s=Math.floor(t),o=Math.floor(e),r=n-i,a=t-s,c=e-o,l=r*r*(3-2*r),u=a*a*(3-2*a),h=c*c*(3-2*c),d=(f,g,v)=>f+(g-f)*v;return d(d(d(Ji(i,s,o),Ji(i+1,s,o),l),d(Ji(i,s+1,o),Ji(i+1,s+1,o),l),u),d(d(Ji(i,s,o+1),Ji(i+1,s,o+1),l),d(Ji(i,s+1,o+1),Ji(i+1,s+1,o+1),l),u),h)}function Xx(n,t,{w:e,e:i=.0012,lift:s=()=>.001,n:o=18,nA:r=10,tilt:a=0,yMax:c=3}){const l=new xi(t.map(v=>new q(v[0],0,v[1]))),u=[];let h=null,d=0;for(let v=0;v<=o;v++){const p=l.getPointAt(v/o),m=wr(n,[p.x,c,p.z],[0,-1,0],c+1);let x=m[1];const M=n(m[0],m[1],m[2])<.002&&x>-1,_=t[t.length-1];!M&&_.length>2&&h?x=Pn(h[1],_[2],ms(1/Math.max(o-v,1))):!M&&h&&(x=h[1]+d*Math.hypot(p.x-h[0],p.z-h[2])),M&&h&&(d=(x-h[1])/(Math.hypot(p.x-h[0],p.z-h[2])||1)),h=[p.x,x,p.z],u.push([p.x,x+s(v/o),p.z])}const f=new xi(u.map(v=>new q(...v))),g=.0015;return iu(v=>{const p=f.getPointAt(v),m=f.getTangentAt(v),x=n(p.x+g,p.y,p.z)-n(p.x-g,p.y,p.z),M=n(p.x,p.y+g,p.z)-n(p.x,p.y-g,p.z),_=n(p.x,p.y,p.z+g)-n(p.x,p.y,p.z-g);let b=new q(x,M,_);(b.lengthSq()<1e-12||n(p.x,p.y,p.z)>.02)&&b.set(0,1,0),b.normalize();const S=new q().crossVectors(m,b).normalize(),A=new q().crossVectors(S,m).normalize(),E=Math.cos(a),y=Math.sin(a),w=S.clone().multiplyScalar(E).addScaledVector(A,y),T=A.clone().multiplyScalar(E).addScaledVector(S,-y),R=e(v);return{c:[p.x+T.x*i,p.y+T.y*i,p.z+T.z*i],X:w.toArray(),Y:T.toArray(),w:R,hu:i,hd:i*.6,ew:.6,eh:1}},o*2,r)}function iu(n,t,e,{ts:i=null,capStart:s=!0,capEnd:o=!0}={}){const r=[],a=[],c=[],l=[],u=i||Array.from({length:t+1},(p,m)=>m/t);for(const p of u){const m=n(p);for(let x=0;x<e;x++){const M=x/e*Math.PI*2,_=Math.cos(M),b=Math.sin(M),S=b<0?m.w*(m.wl??1):m.w,A=Math.sign(_)*Math.pow(Math.abs(_),m.ew??1)*S,E=Math.sign(b)*Math.pow(Math.abs(b),m.eh??1)*(b>0?m.hu:m.hd),y=m.disp?m.disp(M,p):0,w=Math.hypot(_/Math.max(S,1e-6),b/Math.max(b>0?m.hu:m.hd,1e-6))||1,T=_/Math.max(S,1e-6)/w*y,R=b/Math.max(b>0?m.hu:m.hd,1e-6)/w*y,I=A+T,F=E+R;r.push(m.c[0]+m.X[0]*I+m.Y[0]*F,m.c[1]+m.X[1]*I+m.Y[1]*F,m.c[2]+m.X[2]*I+m.Y[2]*F),c.push(p,M),l.push(...m.c)}}const h=u.length;for(let p=0;p+1<h;p++)for(let m=0;m<e;m++){const x=p*e+m,M=p*e+(m+1)%e,_=x+e,b=M+e;a.push(x,_,M,M,_,b)}const d=(p,m)=>{const x=[0,0,0];for(let _=0;_<e;_++)for(let b=0;b<3;b++)x[b]+=r[(p*e+_)*3+b]/e;const M=r.length/3;r.push(...x),c.push(p?1:0,0),l.push(...x);for(let _=0;_<e;_++){const b=p*e+_,S=p*e+(_+1)%e;m?a.push(M,b,S):a.push(M,S,b)}};s&&d(0,!1),o&&d(h-1,!0);const f=new we;f.setAttribute("position",new Xt(r,3)),f.setIndex(a),f.computeVertexNormals();const g=f.attributes.normal.array;let v=0;for(let p=0;p<h*e;p++)v+=g[p*3]*(r[p*3]-l[p*3])+g[p*3+1]*(r[p*3+1]-l[p*3+1])+g[p*3+2]*(r[p*3+2]-l[p*3+2]);if(v<0){for(let p=0;p<a.length;p+=3){const m=a[p+1];a[p+1]=a[p+2],a[p+2]=m}f.setIndex(a),f.computeVertexNormals()}return{g:f,par:c}}function is(n,t,e=12,i=8,s={}){const o=new xi(n.map(a=>new q(...a))),r=o.computeFrenetFrames(e,!1);return iu(a=>{const c=Math.round(a*e),l=o.getPointAt(a),u=r.normals[c],h=r.binormals[c],d=t(a);return{c:[l.x,l.y,l.z],X:[h.x,h.y,h.z],Y:[u.x,u.y,u.z],w:d*(s.flat||1),hu:d,hd:d}},e,i,s)}class vs{constructor(){this.P=[],this.N=[],this.C=[],this.F=[],this.R=[],this.V=[],this.W=[],this.I=[],this.tris=0}push(t,e,i,s,o=null){const r=this.P.length/3;for(let a=0;a<t.length/3;a++){const c=t[a*3],l=t[a*3+1],u=t[a*3+2],h=[e[a*3],e[a*3+1],e[a*3+2]],d=s(c,l,u,h,o?o(a):null),f=d.ao??1;this.P.push(c,l,u),this.N.push(...h),this.C.push(d.c[0]*f,d.c[1]*f,d.c[2]*f);const g=d.f||[0,0,0,0];this.F.push(g[0],g[1],g[2],g[3]);const v=d.rig||[0,0];this.R.push(v[0],v[1],d.dens??120,d.wet??0);const p=d.piv||[0,0,0];this.V.push(p[0],p[1],p[2]),this.W.push(d.flap||0)}for(const a of i)this.I.push(a+r);return this.tris+=i.length/3,this}pushGeo(t,e,i){const s=t.attributes.position.array,o=t.attributes.normal.array,r=t.index?Array.from(t.index.array):Array.from({length:s.length/3},(a,c)=>c);return this.push(Array.from(s),Array.from(o),r,e,i)}geometry(){const t=new we;return t.setAttribute("position",new Xt(this.P,3)),t.setAttribute("normal",new Xt(this.N,3)),t.setAttribute("color",new Xt(this.C,3)),t.setAttribute("aFeat",new Xt(this.F,4)),t.setAttribute("aRig",new Xt(this.R,4)),t.setAttribute("aPiv",new Xt(this.V,3)),t.setAttribute("aFlap",new Xt(this.W,1)),t.setIndex(this.I),t.computeBoundingSphere(),t}}function wr(n,t,e,i=.5){const s=a=>n(t[0]+e[0]*a,t[1]+e[1]*a,t[2]+e[2]*a);let o=0,r=0;if(s(0)<0){let a=0;for(;s(o)<0&&o<i&&a++<2e3;)r=o,o+=Math.max(-s(o)*.8,1e-4);let c=r,l=o;for(let u=0;u<30;u++){const h=(c+l)/2;s(h)<0?c=h:l=h}return o=(c+l)/2,[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o]}for(let a=0;a<400&&o<i;a++){const c=s(o);if(Math.abs(c)<1e-5)break;if(c<0){let l=r,u=o;for(let h=0;h<30;h++){const d=(l+u)/2;s(d)>0?l=d:u=d}o=(l+u)/2;break}r=o,o+=Math.max(c*.8,1e-4)}return[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o]}const Fn=Math.PI,qe=(n,t,e)=>n?t:e;function jx(n,t){const e=[Math.cos(n.dir),Math.sin(n.dir),0],i=[-Math.sin(n.dir),Math.cos(n.dir),0],s=[0,0,1],o=n.ts<1?t>n.ts?Math.sqrt(ms(1-((t-n.ts)/(1-n.ts))**2)):1:Math.max(1-t,0)**(n.pointe||1),r=Math.max(o,.015),a=(n.wF?n.wF(t):n.ts<1?Pn(n.w0,n.w1,t):n.w0)*r,c=n.ts<1?.35+.65*r:r,l=n.huF?n.huF(t):n.ts<1?Pn(n.hu0,n.hu1,t):n.hu0,u=l*c,h=(n.hdF?n.hdF(t):n.ts<1?Pn(n.hd0,n.hd1,t):n.hd0)*c;let d=n.profil?n.profil(t):0;n.huF&&n.droit&&(d+=n.huF(0)-l);const f=n.L*t;return{c:[n.base[0]+e[0]*f+i[0]*d,n.base[1]+e[1]*f+i[1]*d,n.base[2]||0],X:s,Y:i,w:a,hu:u,hd:h,ew:n.ew??.75,eh:n.eh??.9,wl:n.wl??.92,disp:n.disp?(v,p)=>n.disp(p,v):null}}function Fo(n,t){const e=qe(t,64,14),i=qe(t,40,12),s=Array.from({length:e+1},(o,r)=>{const a=r/e;return 1-(1-a)*(1-a)*.35-(1-a)*.65});return iu(o=>jx(n,o),e,i,{ts:s})}function Ua(n,t,e){return new hs(t,qe(e,18,8),qe(e,12,6)).translate(n[0],n[1],n[2])}function Fa(n,t,e=.55,i=[0,0,1]){return(s,o,r)=>{const a=[s-n[0],o-n[1],Math.abs(r)-Math.abs(n[2])],c=Math.hypot(...a)||1,u=(a[0]*i[0]+a[1]*i[1]+a[2]*i[2])/c>1-e*.5;return{c:qt(u?"#050403":t),f:[0,0,1,0]}}}function No(n,t,e,i,s,{clipY:o=-1e9,aoStep:r=.012,jit:a=0,jitScale:c=80,calme:l=[],couture:u=["aile",.3]}={}){const h=(v,p,m)=>t.d(v,p,m),d=qf(h,e,i,{clipY:o});if(a)for(let v=0;v<d.pos.length;v+=3){const p=d.pos[v],m=d.pos[v+1],x=d.pos[v+2];if(l.includes(t.nearest(p,m,x)))continue;const M=Lh(p*c,m*c,x*c)-.5+.5*(Lh(p*c*2.7+7,m*c*2.7,x*c*2.7)-.5),_=a*M*2;d.pos[v]+=d.nrm[v]*_,d.pos[v+1]+=d.nrm[v+1]*_,d.pos[v+2]+=d.nrm[v+2]*_}const f=t.k,g=1.5*i/f;return n.push(d.pos,d.nrm,d.idx,(v,p,m,x)=>{const[M,_,b,S]=t.nearest2(v,p,m),A=s(v/f,p/f,m/f,x,M),E=b?.5*(1-Qt(0,g,S-_)):0;if(E>.01){const y=s(v/f,p/f,m/f,x,b);A.c=ve(A.c,y.c,E),A.f=(A.f||[0,0,0,0]).map((w,T)=>Pn(w,(y.f||[0,0,0,0])[T],E)),A.dens=Pn(A.dens??120,y.dens??120,E),A.rig&&y.rig&&A.piv===y.piv&&(A.rig=A.rig.map((w,T)=>Pn(w,y.rig[T],E)))}return A.ao=Xf(h,v,p,m,x,r),u&&b&&M===u[0]!=(b===u[0])&&(A.ao*=1-u[1]*(1-Qt(0,g*.8,S-_))*Qt(.6,-.2,x[1])),A}),h}function Yx(n,t,e,i,s,o,{off:r=6e-4,aoStep:a=.012}={}){const c=qf(t,e,i),l=c.pos.length/3,u=new Float32Array(l);for(let f=0;f<l;f++)u[f]=s(c.pos[f*3],c.pos[f*3+1],c.pos[f*3+2],[c.nrm[f*3],c.nrm[f*3+1],c.nrm[f*3+2]]).w;const h=[];for(let f=0;f<c.idx.length;f+=3)u[c.idx[f]]>.02&&u[c.idx[f+1]]>.02&&u[c.idx[f+2]]>.02&&h.push(c.idx[f],c.idx[f+1],c.idx[f+2]);const d=Array.from(c.pos);for(let f=0;f<l;f++)for(let g=0;g<3;g++)d[f*3+g]+=c.nrm[f*3+g]*r;n.push(d,Array.from(c.nrm),h,(f,g,v,p)=>({...s(f,g,v,p),ao:Xf(o,f,g,v,p,a)}))}const Co=(n,t=.5)=>e=>n*Math.sqrt(Qt(0,.12,e))*(1-t*e*e);function Na(n,t,e,i,s={}){for(const o of e)for(const r of[1,-1]){const a=Xx(t,o.path.map(([c,l,...u])=>[c,l*r,...u]),{w:o.w,e:o.e??.0012,lift:o.lift??(()=>.0015),tilt:(o.tilt??0)*r,n:qe(i,16,3),nA:qe(i,10,4),yMax:o.yMax??3});n.pushGeo(a.g,(c,l,u,h,d)=>{const[f,g]=d,v=Math.cos(g);let p=qt(o.c);o.bord&&(p=ve(p,qt(o.bord),Qt(.55,.9,Math.abs(v))*Qt(.1,.3,f))),o.tige&&(p=ve(p,qt(o.tige),.7*Qt(.09,.03,Math.abs(v))*Qt(.05,.15,f)));const m=Math.sin(g)<0?.55:1-.25*Qt(.6,.95,Math.abs(v))*(1-Qt(.7,1,f));return{c:p,f:[0,0,o.gloss??.12,o.irid??0],ao:m,...s}},c=>a.par.slice(c*2,c*2+2))}}function ea(n,t=1){const i=new gs(.82).add("corps",Ee([0,.022,0],[.19,.086,.112])).add("poitrine",Ee([.11,.025,0],[.1,.078,.098]),.05).add("poupe",Ee([-.15,.045,0],[.1,.055,.075],{rz:-.3}),.04).add("queue",Ee([-.245,.08,0],[.055,.013,.042],{rz:-.4}),.02).add("aile",Ee([-.07,.084,.046],[.175,.03,.046],{rz:.04,ry:.1,mirror:!0}),.02).add("cou",To([.12,.06,0],[.172,.16,0],.056,.042),.035).add("tete",Ee([.19,.2,0],[.047,.036,.033],{rz:-.14}),.028).add("joue",Ee([.198,.19,.01],[.033,.027,.021],{mirror:!0}),.015).add("front",To([.2,.228,0],[.233,.206,0],.024,.0142),.018),s=new vs,o=[.12*.82,.07*.82,0],r=[.12,.06],a=[.172,.16],c=(a[0]-r[0])**2+(a[1]-r[1])**2,l=(M,_)=>((M-r[0])*(a[0]-r[0])+(_-r[1])*(a[1]-r[1]))/c,u=wr((M,_,b)=>i.d(M,_,b),[.207*.82,.207*.82,0],[0,0,1]),h=.0048,d=[u[0],u[1],u[2]-h*.45],f=d.map(M=>M/.82),g=n?{head:qt("#163c22"),ring:qt("#e8e5dc"),breast:qt("#5c2c1b"),flank:qt("#aaa79f"),back:qt("#6c5d4b"),wing:qt("#878075"),prim:qt("#3c3834"),spec:qt("#1b2766"),black:qt("#0d0e10"),tail:qt("#d7d4cc"),belly:qt("#c9c6be")}:{head:qt("#9a7a56"),crown:qt("#4a3825"),brown:qt("#7a5a3b"),breast:qt("#8c6a47"),wing:qt("#6c5136"),prim:qt("#3e3022"),spec:qt("#1b2766"),tail:qt("#b09878"),belly:qt("#a68a66")},v={rig:[1,0],piv:o};No(s,i,[-.28,-.06,-.105,.22,.22,.105],qe(t,.005,.02),(M,_,b,S,A)=>{const E=l(M,_);let y,w=[.3,0,0,0],T=[0,0],R=140;const I=A==="tete"||A==="joue"||A==="front"||A==="cou"&&E>.58;(A==="cou"||I)&&(T=[A==="cou"?Qt(.05,.7,E):1,0]);const F=A==="aile"?Qt(-.002,.006,Math.min(M+.148,-.1-M))*Qt(.003,-.003,_-.076)*Qt(-.003,.003,_-.068)*Qt(.85,.6,S[1]):0,P=A==="aile"?Qt(.012,.006,Math.min(M+.15,-.085-M)):0;if(n)if(I)y=g.head,w=[.04,0,.45,1],R=320;else if(A==="cou")y=ve(g.back,g.breast,Qt(-.6,-.2,S[0])),y=ve(y,g.head,Qt(.53,.6,E)),y=ve(y,g.ring,Qt(.075,.03,Math.abs(E-.49))*Qt(-.75,-.45,S[0])),w=[.25,0,.1,Qt(.53,.6,E)],E>.55&&(R=260);else if(A==="aile"){if(y=ve(g.wing,g.prim,Qt(-.165,-.19,M)),w=[.3,0,.1,0],R=70,F>0){const z=ve(g.spec,P>.5?qt("#f2f0ea"):g.spec,P);y=ve(y,z,F),w=[.3*(1-F),0,.4*F,.5*F]}}else if(A==="queue")y=ve(g.tail,g.black,Qt(.5,.85,S[1])*Qt(.025,.012,Math.abs(b))*Qt(-.29,-.25,M)),w=[.3,0,.1,0],R=70;else{y=ve(g.flank,g.back,Qt(.078,.094,_)),y=ve(y,g.belly,Qt(-.005,-.02,_)),y=ve(y,g.breast,Qt(-.008,.008,M-(.095-.4*_)));const z=Qt(-.158,-.172,M);y=ve(y,g.belly,Qt(-.13,-.15,M)*(1-z)*Qt(.07,.05,_)),y=ve(y,g.black,z),w=[.06+.25*Qt(.078,.094,_),(1-z)*Qt(.01,-.01,M-(.095-.4*_)),.3*z,0],R=150}else if(I){const z=Qt(.0065,.0035,Math.abs(_-(f[1]+(M-f[0])*.15)))*Qt(.15,.17,M)*Qt(f[0]+.018,f[0]+.01,M),L=Math.max(Qt(-.004,.004,_-(.222-(M-.19)*.3)),A==="cou"?Qt(-.4,-.6,S[0])*Qt(.55,.65,E):0);y=ve(g.head,g.crown,Math.max(z,L)),w=[.1,.7,0,0],R=300}else if(A==="cou")y=ve(g.breast,g.head,Qt(.45,.6,E)),w=[1.5,.3,0,0],R=150;else if(A==="aile"){if(y=ve(g.wing,g.prim,Qt(-.165,-.19,M)),w=[1.6,0,0,0],R=55,F>0){const z=ve(g.spec,qt("#efe9df"),P);y=ve(y,z,F),w=[1.6-1.6*F,0,.4*F,.5*F]}}else A==="queue"?(y=g.tail,w=[1.5,0,0,0],R=60):(y=ve(g.brown,g.breast,Qt(.02,.08,M)),y=ve(y,g.belly,Qt(-.005,-.02,_)),w=[1.75,0,0,0],R=70);return{c:y,f:w,rig:T,piv:o,dens:R,wet:1}},{clipY:-.05,aoStep:.012,jit:.0011,jitScale:90,calme:["tete","joue","front"]});const p={base:[.226*.82,.2015*.82,0],dir:-.17,L:.074,ts:.8,droit:!0,wF:M=>Pn(.0108,.0121,M),huF:M=>Pn(.0116,.0043,Qt(.12,.7,M)),hdF:M=>Pn(.0092,.0029,Qt(.12,.75,M)),profil:M=>-.0012*Math.sin(Fn*M)+.0012*Qt(.8,1,M),disp:(M,_)=>{let b=0;for(const S of[1,-1]){const A=Fn/2-S*.78,E=(M-.2)/.045,y=(_-A)/.2;E*E+y*y<1&&(b-=.0011*(1-E*E-y*y))}return M>.86&&Math.abs(_-Fn/2)<.85&&(b+=7e-4*Qt(.86,.92,M)*(1-Math.abs(_-Fn/2)/.85)),Math.abs(Math.sin(_))<.07&&(b-=4e-4),b}},m=Fo(p,t);s.pushGeo(m.g,(M,_,b,S,A)=>{const[E,y]=A,w=Math.sin(y)>0,T=Math.abs(Math.sin(y));let R;const I=[1,-1].some(P=>{const z=(E-.2)/.045,L=(y-(Fn/2-P*.78))/.2;return z*z+L*L<.7});if(n)R=w?ve(qt("#a8a83c"),qt("#d0c043"),Qt(.1,.7,E)):qt("#c89c3c");else{const P=w&&E>.1&&E<.8&&T>.55+.15*Math.sin(E*40+y*7)*.5;R=qt(P?"#3b2a1c":w?"#cf7a2c":"#d88a36")}w&&E>.89&&Math.abs(y-Fn/2)<.95&&(R=qt("#111010")),I&&(R=ve(R,qt("#1a140c"),.85)),T<.08&&(R=ve(R,qt("#2a2014"),.7));const F=w&&T<.3&&E<.85?-1:0;return{c:R,f:[0,F,.55,0],rig:[1,0],piv:o}},M=>m.par.slice(M*2,M*2+2));for(const M of[1,-1]){const _=[d[0],d[1],d[2]*M];s.pushGeo(Ua(_,h,t),(b,S,A)=>({...Fa(_,"#2a1a0e",.7)(b,S,A),...v}))}if(n)for(const M of[.0032,-.0032]){const _=is([[-.238,.088,M],[-.239,.104,M],[-.232,.1135,M*1.2],[-.223,.1145,M*1.4]].map(b=>b.map(S=>S*.82)),b=>.0028*(1-.6*b),qe(t,16,6),qe(t,8,4),{flat:2.6});s.pushGeo(_.g,()=>({c:qt("#0d0e10"),f:[0,0,.5,.5]}))}{const M=(S,A,E)=>i.d(S,A,E),_=[0,1,2,3].map(S=>({path:[[-.06-S*.008,.052-S*.004],[-.17,.034-S*.003],[-.262+S*.008,-.006+S*.0015]].map(([A,E])=>[A*.82,E*.82]),w:Co(.00861),e:.0011,lift:A=>.0012+S*7e-4+.002*A,c:n?"#3e3833":"#3a2e22",tige:"#6a625a",bord:n?"#4a443e":"#6a5440",tilt:.12})),b=[0,1,2].map(S=>({path:[[-.005-S*.02,.05-S*.007],[-.1-S*.02,.046-S*.006],[-.185-S*.01,.03-S*.005]].map(([A,E])=>[A*.82,E*.82]),w:Co(.0135*.82,.45),e:.0012,lift:A=>.0045+S*.0012+.0015*A,tilt:.18,c:n?S===2?"#8a7c6c":"#8f877c":"#5c432c",bord:n?S===2?"#5c3422":"#a29a8e":"#b39272",tige:n?"#6c6258":"#3a2a1a"}));Na(s,M,[..._,...b],t)}const x=s.geometry();return x.userData={tris:s.tris,name:n?"colvert":"cane",spine:[[-.29*.82,.1*.82],[.12*.82,.06*.82],[.19*.82,.2*.82],[p.base[0]+Math.cos(p.dir)*p.L,p.base[1]+Math.sin(p.dir)*p.L]],bill:{tip:[p.base[0]+Math.cos(p.dir)*p.L,p.base[1]+Math.sin(p.dir)*p.L],dir:p.dir,o:p},expect:{len:[.5,.65],bill:[.05,.06],ratio:[.4,.55],neckHead:[.8,1.6]},foot:[.22,.125],sdf:(M,_,b)=>i.d(M,_,b),body:{sdf:i.only(["corps","poitrine","poupe","aile"]),c:[0,.02*.82],ang:0},neck:{a:[r[0]*.82,r[1]*.82],b:[a[0]*.82,a[1]*.82],head:[.19*.82,.2*.82]}},x}function Dh(n=1){const t=[[.272,.107,0,.097],[.353,.197,0,.07],[.39,.317,0,.054],[.372,.432,0,.045],[.34,.523,0,.039],[.361,.6,0,.036],[.42,.64,0,.036]],e=new gs().add("corps",Ee([0,.058,0],[.408,.162,.213])).add("poitrine",Ee([.238,.073,0],[.157,.13,.166]),.076).add("poupe",Ee([-.294,.089,0],[.142,.101,.142],{rz:.13}),.063).add("queue",Ee([-.414,.105,0],[.065,.021,.064],{rz:-.19}),.023).add("aile",Ee([-.05,.156,.102],[.345,.107,.116],{rz:.012,ry:.07,mirror:!0}),.05).add("voute",Ee([-.092,.206,.068],[.267,.087,.076],{rz:.038,ry:.13,mirror:!0}),.034).add("cou",Wf(t),.06).add("tete",Ee([.47,.655,0],[.075,.042,.036],{rz:-.45}),.03).add("tubercule",Ee([.521,.667,0],[.024,.018,.014],{rz:-.6}),.008),i=new vs,s=[.3,.16,0],o={base:[.508,.633,0],dir:-.7,L:.128,w0:.017,w1:.0135,hu0:.016,hu1:.005,hd0:.012,hd1:.0035,ts:.82,profil:f=>-.003*Math.sin(Fn*f),ew:.8,eh:.9,wl:.9,disp:(f,g)=>{let v=0;for(const p of[1,-1]){const m=(f-.3)/.05,x=(g-(Fn/2-p*.8))/.2;m*m+x*x<1&&(v-=.0014*(1-m*m-x*x))}return f>.88&&Math.abs(g-Fn/2)<.9&&(v+=9e-4),v}},r=wr((f,g,v)=>e.d(f,g,v),[.49,.648,0],[0,0,1]),a=.0065,c=[r[0],r[1],r[2]-a*.5],l=qt("#fffef9").map(f=>1.26*f);No(i,e,[-.56,-.1,-.3,.6,.72,.3],qe(n,.011,.04),(f,g,v,p,m)=>{let x=l,M=[.2,0,0,0],_=[0,0],b=80;return m==="cou"&&(_=[Qt(.2,.55,g),0],M=[.15,.2,0,0],b=220,g>.5&&(x=ve(l,qt("#e6dac4"),.3*Qt(.5,.64,g)))),(m==="tete"||m==="tubercule")&&(_=[1,0],M=[.1,.2,0,0],b=300,x=ve(l,qt("#e2d2b6"),.4),m==="tubercule"&&(x=qt("#0b0b0c"),M=[0,0,.45,0])),(m==="aile"||m==="voute")&&(M=[.35,0,.05,0],b=45,f<-.32&&(M=[.45,0,0,0],b=30)),m==="queue"&&(M=[.5,0,0,0],b=50),{c:x,f:M,rig:_,piv:s,dens:b,wet:1}},{clipY:-.06,aoStep:.022,jit:.0022,jitScale:45,calme:["tete","tubercule"]});{const f=e.only(["tete","tubercule"]),g=(v,p,m)=>e.d(v,p,m);Yx(i,f,[c[0]-.03,c[1]-.035,-.05,.56,c[1]+.03,.05],.0016,(v,p,m)=>{const x=(v-c[0])/(.52-c[0]),M=.0055+.009*ms(x),_=Qt(-.3,-.14,x)*Qt(1.4,1.2,x)*Qt(M+.0025,M,Math.abs(p-(c[1]-.002-x*.011)))*Qt(.003,.007,Math.abs(m));return{w:_,c:ve(ve(l,qt("#e2d2b6"),.4),qt("#0b0b0c"),Qt(.15,.6,_)),f:[0,0,.4*_,0],rig:[1,0],piv:s,dens:300}},g)}Na(i,(f,g,v)=>e.d(f,g,v),Array.from({length:6},(f,g)=>g).map(f=>({path:[[.113-f*.054,.18-f*.022],[-.103-f*.037,.173-f*.021],[-.258-f*.032,.126-f*.018]],w:Co(.05,.5),e:.0045,lift:g=>.003+f*.001+.032*g*g,tilt:.275,c:"#f1efe8",bord:"#e6e2d8",tige:"#dcd8cc"})),n,{dens:45});const u=Fo(o,n);i.pushGeo(u.g,(f,g,v,p,m)=>{const[x,M]=m,_=Math.sin(M)>0,b=Math.abs(Math.sin(M));let S=qt(_?"#d4561e":"#c84e1c");return x<.1&&(S=qt("#0b0b0c")),_&&x>.87&&Math.abs(M-Fn/2)<1&&(S=qt("#151313")),b<.1&&(S=ve(S,qt("#121010"),.85)),[1,-1].some(E=>{const y=(x-.3)/.05,w=(M-(Fn/2-E*.8))/.2;return y*y+w*w<.7})&&(S=qt("#1a0e08")),{c:S,f:[0,0,.5,0],rig:[1,0],piv:s}},f=>u.par.slice(f*2,f*2+2));for(const f of[1,-1]){const g=[c[0],c[1],c[2]*f];i.pushGeo(Ua(g,a,n),(v,p,m)=>({...Fa(g,"#241810",.7)(v,p,m),rig:[1,0],piv:s}))}const h=i.geometry(),d=[o.base[0]+Math.cos(o.dir)*o.L,o.base[1]+Math.sin(o.dir)*o.L];return h.userData={tris:i.tris,name:"cygne",spine:[[-.479,.117],...t.map(f=>[f[0],f[1]]),[.47,.655],d],bill:{tip:d,dir:o.dir,o},expect:{len:[1.4,1.6],bill:[.07,.11],ratio:[.33,.5],neckBase:[2.2,3]},foot:[.6,.26],sdf:(f,g,v)=>e.d(f,g,v),body:{sdf:e.only(["corps","poitrine","poupe","aile","voute"]),c:[0,.058],ang:0},neckR:[t[0][3],t[t.length-1][3]]},h}function Ih(n=1){const t=new gs().add("corps",Ee([0,.034,0],[.102,.057,.058])).add("poitrine",Ee([.052,.033,0],[.062,.053,.053]),.03).add("poupe",Ee([-.064,.057,0],[.062,.041,.045],{rz:-.5}),.03).add("queue",Ee([-.112,.095,0],[.043,.011,.027],{rz:-.85}),.015).add("souscaudale",Ee([-.103,.083,.014],[.03,.019,.014],{rz:-.8,mirror:!0}),.01).add("aile",Ee([-.018,.07,.033],[.08,.022,.026],{rz:-.06,ry:.12,mirror:!0}),.008).add("cou",To([.06,.058,0],[.085,.095,0],.026,.0165),.017).add("tete",Ee([.097,.111,0],[.024,.0205,.0168]),.012).add("plaque",Ee([.116,.119,0],[.011,.013,.0065],{rz:-.9}),.006),e=new vs,i=[.067,.065,0],s=[-.062,.065,0],o=wr((d,f,g)=>t.d(d,f,g),[.106,.115,0],[0,0,1]),r=.0034,a=[o[0],o[1],o[2]-r*.45];No(e,t,[-.18,-.04,-.08,.16,.175,.08],qe(n,.0035,.015),(d,f,g,v,p)=>{let m=qt("#2a2c35"),x=[.3,0,.05,0],M=[0,0],_=220,b=i;p==="cou"&&(M=[Qt(.065,.1,f),0]),p==="tete"&&(M=[1,0]),p==="plaque"&&(m=qt("#b8231a"),x=[0,0,.6,0],M=[1,0]);const S=qt("#4a4230");if(p==="aile"?(m=S,x=[.45,0,.05,0],_=110):(p==="corps"||p==="poupe")&&(m=ve(m,S,Qt(.07,.084,f))),p==="corps"||p==="aile"||p==="poupe"){const A=Qt(.004,.0015,Math.abs(f-(.06+(d+.02)*.12)))*Qt(.03,.04,Math.abs(g))*Qt(-.075,-.06,d)*Qt(.045,.03,d)*Qt(-.95,-.75,Math.sin(d*210+1));m=ve(m,qt("#ecebe6"),A),x=[x[0]*(1-A),0,x[2],0]}if(p==="souscaudale"||p==="poupe"||p==="queue"){const A=p==="souscaudale"?1:p==="poupe"?Qt(-.085,-.108,d)*Qt(.055,.078,f):0;m=ve(m,ve(qt("#121214"),qt("#f2f1ed"),Qt(.004,.009,Math.abs(g))),A),M=[0,p==="queue"?1:Math.max(A,p==="poupe"?Qt(-.08,-.108,d):0)],b=s,p==="queue"&&(m=qt("#17181c"),_=90)}return{c:m,f:x,rig:M,piv:b,dens:_,wet:1}},{clipY:-.03,aoStep:.008,jit:7e-4,jitScale:160,calme:["tete","plaque"]}),Na(e,(d,f,g)=>t.d(d,f,g),[0,1,2].map(d=>({path:[[-.005-d*.006,.032-d*.003],[-.05,.025-d*.002],[-.09+d*.005,.008-d*.001]],w:Co(.0072),e:8e-4,lift:f=>.001+d*5e-4+.0012*f,tilt:.15,c:"#2c2820",bord:"#3d3729",tige:"#4a4436"})),n);const c={base:[.111,.109,0],dir:-.22,L:.036,w0:.0058,w1:.002,hu0:.0068,hu1:.0012,hd0:.0058,hd1:.001,ts:1,pointe:.7,ew:.9,eh:.95},l=Fo(c,n);e.pushGeo(l.g,(d,f,g,v,p)=>({c:p[0]>.58?qt("#e2c128"):ve(qt("#b8231a"),qt("#c83a1a"),p[0]),f:[0,0,.6,0],rig:[1,0],piv:i}),d=>l.par.slice(d*2,d*2+2));for(const d of[1,-1]){const f=[a[0],a[1],a[2]*d];e.pushGeo(Ua(f,r,n),(g,v,p)=>({...Fa(f,"#a0160e",.5)(g,v,p),rig:[1,0],piv:i}))}const u=e.geometry(),h=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return u.userData={tris:e.tris,name:"poule-d-eau",spine:[[-.143,.128],[-.06,.09],[.06,.075],[.097,.111],h],bill:{tip:h,dir:c.dir,o:c,plaque:!0},expect:{len:[.3,.38],bill:[.02,.028],ratio:[.45,.6]},foot:[.13,.07],sdf:(d,f,g)=>t.d(d,f,g),body:{sdf:t.only(["corps","poitrine","poupe","aile"]),c:[0,.034],ang:0}},u}function zh(n=1){const t=[[.1,.7,0,.045],[.165,.785,0,.03],[.135,.87,0,.022],[.16,.945,0,.019],[.2,.985,0,.0185]],e=new gs().add("corps",Ee([0,.62,0],[.19,.078,.075],{rz:.55})).add("poitrine",Ee([.085,.655,0],[.08,.088,.072],{rz:.3}),.05).add("aile",Ee([-.04,.655,.05],[.225,.08,.048],{rz:.5,ry:.05,mirror:!0}),.02).add("queue",Ee([-.21,.5,0],[.055,.014,.048],{rz:.75}),.02).add("plumes",Ee([.11,.63,0],[.035,.1,.035],{rz:.1}),.03).add("cou",Wf(t),.04).add("tete",Ee([.223,.992,0],[.046,.028,.026],{rz:-.05}),.015),i=new vs,s=[.1,.7,0],o=wr((f,g,v)=>e.d(f,g,v),[.244,.996,0],[0,0,1]),r=.0055,a=[o[0],o[1],o[2]-r*.45];No(i,e,[-.32,.42,-.12,.3,1.04,.12],qe(n,.006,.021),(f,g,v,p,m)=>{let x=qt("#8b929b"),M=[.35,0,0,0],_=[0,0],b=120;if(m==="corps"&&p[1]<-.2&&(x=qt("#b9bcbe")),m==="aile"&&(x=ve(qt("#9aa1aa"),qt("#4a4e55"),Qt(-.17,-.23,f)),M=[.26,0,.03,0],b=80,x=ve(x,qt("#23252a"),Qt(.085,.115,f)*Qt(.7,.4,p[1]))),m==="queue"&&(x=qt("#5a6068"),b=60),(m==="plumes"||m==="poitrine")&&(x=qt("#dcdbd6"),M=[.1,.5,0,0],b=260,p[0]>.2&&Math.abs(v)<.02&&Math.sin(v*700)>.2&&(x=qt("#3a3b3f"))),m==="cou"&&(_=[Qt(.7,.93,g),0],x=qt("#d9d8d3"),M=[.1,.4,0,0],b=300,p[0]>.35&&Math.abs(v)<.009&&Math.sin(g*260)>-.2&&(x=qt("#24252a"))),m==="tete"){_=[1,0],x=qt("#efeee9"),M=[.05,.2,0,0],b=400;const S=g-(a[1]-.001+(a[0]-f)*.12),A=Qt(a[0]+.012,a[0]+.002,f)*Qt(-.001,.003,S)*(1-Qt(.0075,.0035,Math.abs(v))*Qt(a[0]-.03,a[0]-.005,f));x=ve(x,qt("#16171b"),A)}return{c:x,f:M,rig:_,piv:s,dens:b,wet:0}},{aoStep:.016,jit:.0016,jitScale:70,calme:["tete"]});{const f=(p,m,x)=>e.d(p,m,x),g=[0,1,2].map(p=>({path:[[.08-p*.03,.045-p*.004],[-.06-p*.03,.05-p*.004],[-.2-p*.02,.033-p*.003,.53-p*.01]],w:Co(.02,.5),e:.0018,lift:m=>.0015+p*.001+.0015*m,tilt:.15,c:"#a2a9b2",bord:"#bcc2c9",tige:"#8a9199",yMax:1.5})),v=[0,1,2,3].map(p=>({path:[[-0-p*.01,.056-p*.004],[-.14,.046-p*.004],[-.275+p*.01,.008+p*.002,.468+p*.004]],w:Co(.016),e:.0016,lift:m=>.0015+p*.001+.003*m,tilt:.12,c:"#2a2c31",bord:"#3b3e44",tige:"#585b61",yMax:1.5}));Na(i,f,[...v,...g],n,{dens:60});for(let p=0;p<9;p++){const m=(p-4)*.0055,x=1-.5*Math.abs(m)/.022,M=is([[.12,.72,m*.7],[.152,.655,m],[.162,.6-.02*x,m*1.1],[.152,.62-.1*x,m*1.15]],_=>.0048*(1-.8*_),qe(n,14,5),qe(n,6,3),{flat:2.6});i.pushGeo(M.g,(_,b)=>({c:ve(qt("#e0dfda"),qt("#c9c9c6"),Qt(.62,.52,b)),f:[0,.35,.05,0],dens:260}))}}const c={base:[.25,.992,0],dir:-.09,L:.136,w0:.0085,w1:5e-4,hu0:.0095,hu1:5e-4,hd0:.0085,hd1:5e-4,ts:1,pointe:1,ew:.95,eh:.9,wl:.95,profil:f=>-.001*Math.sin(Fn*f)},l=Fo(c,n);i.pushGeo(l.g,(f,g,v,p,m)=>{const[x,M]=m;let b=Math.sin(M)>0?ve(qt("#9a8a48"),qt("#d8a63a"),Qt(0,.4,x)):qt("#d9ad42");return Math.abs(Math.sin(M))<.08&&(b=ve(b,qt("#4a3a1a"),.6)),{c:b,f:[0,0,.55,0],rig:[1,0],piv:s}},f=>l.par.slice(f*2,f*2+2));for(const f of[1,-1]){const g=[a[0],a[1],a[2]*f];i.pushGeo(Ua(g,r,n),(p,m,x)=>({...Fa(g,"#e2c62a",.45)(p,m,x),rig:[1,0],piv:s}));const v=is([[.205,1.007,.004*f],[.15,1.008,.006*f],[.08,.994,.008*f],[.035,.975,.01*f]],p=>.0032*(1-.8*p),qe(n,14,5),qe(n,6,3),{flat:1.6});i.pushGeo(v.g,()=>({c:qt("#141519"),f:[0,0,.3,0],rig:[1,0],piv:s}))}const u=qt("#a08a4c");for(const f of[1,-1]){const g=is([[.005,.6,.036*f],[.012,.48,.04*f],[.02,.36,.042*f]],p=>Pn(.013,.0088,p),qe(n,12,3),qe(n,12,6));i.pushGeo(g.g,(p,m)=>({c:m>.5?qt("#878e96"):u,f:[m>.5?.3:0,0,.2,0]}));const v=is([[.02,.36,.042*f],[.012,.2,.045*f],[.002,.025,.047*f]],p=>Pn(.0086,.0072,p),qe(n,12,3),qe(n,12,6));i.pushGeo(v.g,()=>({c:u,f:[0,0,.25,0]}));for(const[p,m]of[[-.45,.1],[0,.11],[.45,.095],[Fn,.05]]){const x=Math.cos(p),M=Math.sin(p)*f,_=is([[.002,.022,.047*f],[.002+x*m*.5,.008,.047*f+M*m*.5],[.002+x*m,.004,.047*f+M*m]],b=>.0042*(1-.6*b),qe(n,6,2),qe(n,6,4));i.pushGeo(_.g,()=>({c:u,f:[0,0,.25,0]}))}}const h=i.geometry(),d=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return h.userData={tris:i.tris,name:"heron",spine:[[-.25,.462],[-.08,.565],[.1,.7],...t.slice(1).map(f=>[f[0],f[1]]),[.223,.992],d],bill:{tip:d,dir:c.dir,o:c},expect:{len:[.9,.98],bill:[.11,.13],height:[.85,1.05],ratio:[.4,.5],bodyLen:[.34,.46]},sdf:(f,g,v)=>e.d(f,g,v),body:{sdf:e.only(["corps","poitrine","aile"]),c:[0,.62],ang:.55}},h}function Mr(n,t,e,i,{camber:s=.01,droop:o=0,levels:r=2,dens:a=40,scallop:c=.4}={}){const l=Math.max(...t.map(v=>v[1])),u=t.map(v=>new Dt(v[0],v[1])),h=Wn.triangulateShape(u,[]);let d=t.map(v=>[v[0],v[1]]),f=h.flat();for(let v=0;v<r;v++){const p=new Map,m=[],x=(M,_)=>{const b=M<_?M+","+_:_+","+M;return p.has(b)||(p.set(b,d.length),d.push([(d[M][0]+d[_][0])/2,(d[M][1]+d[_][1])/2])),p.get(b)};for(let M=0;M<f.length;M+=3){const _=f[M],b=f[M+1],S=f[M+2],A=x(_,b),E=x(b,S),y=x(S,_);m.push(_,A,y,A,b,E,y,E,S,A,E,y)}f=m}const g=v=>{let p=1e9,m=-1e9;for(let x=0;x<t.length;x++){const M=t[x],_=t[(x+1)%t.length];if((M[1]-v)*(_[1]-v)<=0&&M[1]!==_[1]){const b=M[0]+(_[0]-M[0])*(v-M[1])/(_[1]-M[1]);p=Math.min(p,b),m=Math.max(m,b)}}return p>m?[0,0]:[p,m]};for(const v of[1,-1]){const p=[],m=[],x=[];for(const[_,b]of d){const[S,A]=g(Math.min(b,l-1e-4)),E=A>S?(A-_)/(A-S):0,y=b/l,w=e+s*Math.sin(Fn*ms(E))*(1-.6*y)+o*y*y;p.push(_,w,b*v),m.push(0,1,0),x.push(y,E)}const M=v>0?f:f.map((_,b)=>f[b-b%3+[0,2,1][b%3]]);n.push(p,m,M,(_,b,S,A,E)=>({c:i(E[0],E[1]),f:[c,0,0,0],dens:a,flap:Math.min(1,E[0])}),_=>x.slice(_*2,_*2+2))}}function su(n,t,{top:e,under:i,head:s,bill:o="#1a1a1a",billL:r=.07,neck:a=0,legs:c=0,legCol:l="#8c7846",tail:u=0,tailCol:h=null,q:d=0}){const f=new gs().add("corps",Ee([0,0,0],[t*.3,t*.085,t*.095])).add("poitrine",Ee([t*.14,-.005*t,0],[t*.14,t*.085,t*.088]),t*.04).add("tete",Ee([t*(.31+a),t*.025,0],[t*.075,t*.06,t*.055]),t*.05);a&&f.add("cou",To([t*.2,0,0],[t*(.31+a),t*.02,0],t*.06,t*.045),t*.03),u&&f.add("queue",Ee([-t*(.3+u*.5),0,0],[t*u*.6,t*.01,t*.07]),t*.03);const g=t/(d>0?70:d===0?34:22);No(n,f,[-t*(.4+u),-t*.12,-t*.14,t*(.42+a),t*.12,t*.14],g,(m,x,M,_,b)=>({c:b==="tete"||b==="cou"?qt(s||e):_[1]>-.1?qt(e):qt(i),f:[.3,0,b==="tete"?.2:0,0],dens:400/t}),{aoStep:t*.03});const v=t*(.38+a),p=Fo({base:[v-t*.02,t*.02,0],dir:-.05,L:r,w0:t*.022,w1:5e-4,hu0:t*.022,hu1:5e-4,hd0:t*.018,hd1:5e-4,ts:1,pointe:1},0);if(n.pushGeo(p.g,()=>({c:qt(o),f:[0,0,.5,0]})),c)for(const m of[1,-1]){const x=is([[-t*.15,-t*.03,.025*m],[-t*.15-c*.5,-t*.045,.028*m],[-t*.15-c,-t*.05,.028*m]],M=>.007*(1-.3*M),6,5);n.pushGeo(x.g,()=>({c:qt(l),f:[0,0,.2,0]}))}return f}function $x(n=0){const t=new vs;su(t,.62,{top:"#8f969f",under:"#a9adb1",head:"#e4e3de",bill:"#d8a63a",billL:.12,neck:-.04,legs:.38,q:n});const e=.9,i=.5,s=[[.11,.02],[.14,i*.6],[.12,i],[.07,.7],[.02,.82],[-.03,.88],[-.07,.9],[-.09,.84],[-.1,.87],[-.12,.8],[-.13,.82],[-.15,.74],[-.16,.7],[-.17,.6],[-.2,.45],[-.2,.2],[-.15,.02]];Mr(t,s,.01,(r,a)=>r>.55?qt(a<.25?"#3a3d44":"#1c1e23"):a>.55?qt(r<.5&&a<.7&&r>.4?"#23252a":"#a0a7b0"):qt("#4e545c"),{camber:.025,droop:-.05,dens:25});const o=t.geometry();return o.userData={tris:t.tris,name:"heron-vol",span:e*2},o}function Zx(n=0){const t=new vs;su(t,.55,{top:"#4c3422",under:"#5a3e28",head:"#9a8c7c",bill:"#2a2a2a",billL:.04,tail:.5,q:n}),Mr(t,[[.1,.03],[.13,.38],[.09,.55],[.03,.72],[-.02,.76],[-.05,.7],[-.07,.74],[-.09,.66],[-.1,.68],[-.12,.58],[-.14,.4],[-.13,.03]],.01,(o,r)=>qt(o>.7?"#1e1610":r>.6?"#6a4a30":o>.5&&r<.4?"#8a7a68":"#4a3424"),{camber:.02,droop:.04,dens:30,scallop:.6}),Mr(t,[[-.2,0],[-.2,.05],[-.5,.1],[-.47,.03],[-.5,0]],0,()=>qt("#5a3c26"),{camber:0,levels:1,dens:30});const s=t.geometry();return s.userData={tris:t.tris,name:"milan",span:1.5},s}function Fs({len:n,span:t,body:e,under:i,wingCol:s,wingTip:o=null,tailFork:r=!1,sickle:a=!1,head:c,bill:l="#151515",billL:u,cover:h=null,q:d=-1}){const f=new vs;su(f,n,{top:e,under:i,head:c||e,bill:l,billL:u??n*.12,q:d});const g=t/2,v=a?[[n*.08,0],[n*.12,g*.25],[n*.05,g*.6],[-n*.15,g],[-n*.14,g*.82],[-n*.1,g*.4],[-n*.1,0]]:[[n*.1,0],[n*.12,g*.4],[n*.02,g*.8],[-n*.08,g],[-n*.16,g*.9],[-n*.14,g*.5],[-n*.12,0]];Mr(f,v,n*.03,(M,_)=>qt(o&&M>.55?o:h&&_>.55&&M<.5?h:s),{camber:n*.05,levels:2,dens:300/n,scallop:.3});const p=n*(r?.62:.32),m=r?[[-n*.22,0],[-n*.22,n*.07],[-n*.22-p,n*.16],[-n*.22-p*.55,n*.05],[-n*.22-p*.45,0]]:[[-n*.22,0],[-n*.22,n*.06],[-n*.22-p,n*.09],[-n*.22-p,0]];Mr(f,m,0,()=>qt(s),{camber:0,levels:1,dens:300/n});const x=f.geometry();return x.userData={tris:f.tris},x}function Kx(n=0,t="#121316"){const e=new vs,i=new gs().add("corps",Ee([0,.2,0],[.15,.082,.078],{rz:.25})).add("poitrine",Ee([.07,.2,0],[.075,.08,.07]),.03).add("queue",Ee([-.2,.15,0],[.11,.012,.045],{rz:.18}),.02).add("aile",Ee([-.05,.22,.05],[.16,.045,.03],{rz:.2,mirror:!0}),.01).add("cou",To([.1,.22,0],[.15,.27,0],.05,.04),.02).add("tete",Ee([.165,.285,0],[.055,.045,.042]),.02);No(e,i,[-.33,.08,-.1,.24,.35,.1],qe(n,.006,.017),(r,a,c,l,u)=>({c:qt(t),f:[.3,0,.35,.15],dens:140}),{aoStep:.012});const s=Fo({base:[.2,.28,0],dir:-.12,L:.068,w0:.011,w1:.001,hu0:.013,hu1:.0015,hd0:.01,hd1:.001,ts:1,pointe:.8,profil:r=>.004*Math.sin(Fn*r*.8)-.004*r*r},0);e.pushGeo(s.g,()=>({c:qt("#151515"),f:[0,0,.6,0]}));for(const r of[1,-1]){const a=is([[0,.14,.03*r],[.01,.07,.032*r],[.02,0,.034*r]],c=>.007*(1-.25*c),6,5);e.pushGeo(a.g,()=>({c:qt("#1a1a1a"),f:[0,0,.3,0]}))}const o=e.geometry();return o.userData={tris:e.tris,name:"corneille"},o}function Jx(n){const t=new Cs({vertexColors:!0,roughness:.85,metalness:0,side:ze,sheen:.55,sheenRoughness:.55,sheenColor:new Bt("#fff1e0")});return t.onBeforeCompile=e=>{e.uniforms.time=n,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
            // Courbure du cou du cygne. La nuque pivote sous le crâne,
            // le milieu du cou recule et l'épaule reste solidaire du corps.
            if(iPose.w>0.) {
              float f=iPose.w*smoothstep(.04,.44,q.y);
              q.x-=f*(.181-.1*w);
              q.y-=f*.137;
              float nod=f*.38;
              vec2 hinge=vec2(.082,.485)-f*vec2(.081,.137);
              q.xy=hinge+rot2(-nod)*(q.xy-hinge);
              objectNormal.xy=rot2(-nod)*objectNormal.xy;
            }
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
        }`)},t.customProgramCacheKey=()=>"oiseau-4",t}function Al(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Kn=Math.PI*2,Qx=(n,t,e)=>n+(t-n)*e,t3=n=>new Bt(n);class jf{constructor(t=1){this.pos=[],this.nrm=[],this.col=[],this.flap=[],this.r=Al(t)}add(t,e,{mottle:i=.08,flap:s=null}={}){t.attributes.normal||t.computeVertexNormals();const o=t.index?t.toNonIndexed():t,r=o.attributes.position,a=o.attributes.normal,c=e instanceof Bt?e:t3(e);for(let l=0;l<r.count;l++){this.pos.push(r.getX(l),r.getY(l),r.getZ(l)),this.nrm.push(a.getX(l),a.getY(l),a.getZ(l));const u=1+(this.r()-.5)*2*i;this.col.push(c.r*u,c.g*u,c.b*u),this.flap.push(s?s(r.getX(l),r.getY(l),r.getZ(l)):0)}return this}ell(t,e,i,s,o,r,a,c={}){const l=new hs(1,c.seg||10,c.seg2||7).scale(t,e,i);return c.rz&&l.rotateZ(c.rz),c.ry&&l.rotateY(c.ry),l.translate(s,o,r),this.add(l,a,c)}cyl(t,e,i,s,o,r={}){const a=new q(...t),c=new q(...e),l=c.clone().sub(a),u=l.length(),h=new $e(s,i,u,r.seg||6,1,!1).translate(0,u/2,0);return h.applyQuaternion(new ei().setFromUnitVectors(new q(0,1,0),l.normalize())),h.translate(a.x,a.y,a.z),this.add(h,o,r)}tube(t,e,i,s={}){const o=new xi(t.map(a=>new q(...a))),r=new br(o,s.n||10,e,s.seg||6);if(s.taper){const a=r.attributes.position,c=(s.seg||6)+1;for(let l=0;l<a.count;l++){const u=Math.floor(l/c)/(s.n||10),h=o.getPointAt(Math.min(1,u)),d=s.taper(u);a.setXYZ(l,h.x+(a.getX(l)-h.x)*d,h.y+(a.getY(l)-h.y)*d,h.z+(a.getZ(l)-h.z)*d)}}return this.add(r,i,s)}wing(t,e,i,s={}){const o=Math.max(...t.map(r=>r[1]));for(const r of[1,-1]){const a=[],c=t.reduce((u,h)=>[u[0]+h[0]/t.length,u[1]+h[1]/t.length],[0,0]);for(let u=0;u<t.length;u++){const h=t[u],d=t[(u+1)%t.length];a.push(c[0],e,c[1]*r,h[0],e+(s.droop||0)*h[1]/o,h[1]*r,d[0],e+(s.droop||0)*d[1]/o,d[1]*r)}const l=new we;l.setAttribute("position",new Xt(a,3)),this.add(l,i,{mottle:s.mottle??.05,flap:(u,h,d)=>Math.min(1,Math.abs(d)/o)*(s.flapScale??1)})}return this}geometry(){const t=new we;t.setAttribute("position",new Xt(this.pos,3)),t.setAttribute("color",new Xt(this.col,3)),t.setAttribute("aFlap",new Xt(this.flap,1)),t.setAttribute("normal",new Xt(this.nrm,3));const e=this.flap.length;return t.setAttribute("aFeat",new Xt(new Float32Array(e*4),4)),t.setAttribute("aRig",new Xt(new Float32Array(e*4).map((i,s)=>s%4===2?100:0),4)),t.setAttribute("aPiv",new Xt(new Float32Array(e*3),3)),t}}const e3=()=>Fs({len:.34,span:.8,body:"#e8eaec",under:"#f4f4f2",wingCol:"#c6ccd4",wingTip:"#8a9098",tailFork:!0,head:"#141414",bill:"#c8281c",billL:.035}),n3=()=>Fs({len:.16,span:.25,body:"#1c8ac8",under:"#d8701c",wingCol:"#0e5a8a",head:"#1270a8",billL:.04}),i3=()=>Fs({len:.4,span:.75,body:"#7a8090",under:"#9a8a90",wingCol:"#7a8090",wingTip:"#30343c",cover:"#f0f0f0",head:"#7a8090",bill:"#d8b0a0",billL:.02});function Uh(n,t,e){const i=new jf(e);i.cyl([0,0,0],[-t*.75,0,0],t*.025,t*.02,n,{seg:4,mottle:.1}),i.ell(t*.12,t*.05,t*.05,t*.1,0,0,n),i.ell(t*.04,t*.05,t*.08,t*.22,0,0,"#1a2a3a");const s=[[t*.06,0],[t*.07,t*.45],[t*.02,t*.5],[-t*.02,t*.45],[-t*.01,0]];return i.wing(s,t*.04,"#c8d4dc",{mottle:.02}),i.wing(s.map(([o,r])=>[o-t*.1,r]),t*.04,"#c8d4dc",{mottle:.02}),i.geometry()}function s3(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Xo=(n,t,e)=>n>=t&&n<=e,Fh=Math.PI/180;async function o3(n,t,{low:e,shoreAt:i}={}){const s=new Re;s.name="faune";const o={value:0},r=Jx(o),a=Al(2008),c=n.levels.lake,l=4,u=Math.ceil((c.x1-c.x0)/l),h=Math.ceil((c.z1-c.z0)/l),d=new Float32Array(u*h);for(let yt=0;yt<h;yt++)for(let gt=0;gt<u;gt++){const xt=c.x0+(gt+.5)*l,Zt=c.z0+(yt+.5)*l;d[gt+yt*u]=n.heightAt(xt,Zt)<-.15?1e6:0}const f=l,g=l*Math.SQRT2;for(let yt=0;yt<h;yt++)for(let gt=0;gt<u;gt++){const xt=gt+yt*u;d[xt]&&(gt>0&&(d[xt]=Math.min(d[xt],d[xt-1]+f)),yt>0&&(d[xt]=Math.min(d[xt],d[xt-u]+f),gt>0&&(d[xt]=Math.min(d[xt],d[xt-u-1]+g)),gt<u-1&&(d[xt]=Math.min(d[xt],d[xt-u+1]+g))))}for(let yt=h-1;yt>=0;yt--)for(let gt=u-1;gt>=0;gt--){const xt=gt+yt*u;d[xt]&&(gt<u-1&&(d[xt]=Math.min(d[xt],d[xt+1]+f)),yt<h-1&&(d[xt]=Math.min(d[xt],d[xt+u]+f),gt<u-1&&(d[xt]=Math.min(d[xt],d[xt+u+1]+g)),gt>0&&(d[xt]=Math.min(d[xt],d[xt+u-1]+g))))}const v=(yt,gt)=>{const xt=Math.floor((yt-c.x0)/l),Zt=Math.floor((gt-c.z0)/l);return xt<0||Zt<0||xt>=u||Zt>=h?0:d[xt+Zt*u]},p=(yt,gt)=>{const xt=[];for(let Zt=0;Zt<d.length;Zt++)d[Zt]>=yt&&d[Zt]<=gt&&xt.push(Zt);return xt},m=yt=>[c.x0+(yt%u+.5)*l,c.z0+(Math.floor(yt/u)+.5)*l],x=p(4,16),M=p(40,1e5),_=p(3,6),b=p(8,200),S=(yt,gt=a)=>m(yt[Math.floor(gt()*yt.length)]),A=(yt,gt)=>t?t.heightAt(yt,gt):0,E=new Ae,y=new ei,w=new ei,T=new q,R=new q,I=new q(0,1,0);new q(1,0,0);const F=new Ae().makeScale(0,0,0),P=new q(1e9,0,0);function z(yt,gt,xt){const Zt=yt.clone(),$t=new qn(new Float32Array(gt*4),4),jt=new qn(new Float32Array(gt*4),4);Zt.setAttribute("iAnim",$t),Zt.setAttribute("iPose",jt);const bt=new Si(Zt,r,gt);bt.name=xt,bt.frustumCulled=!1;for(let Jt=0;Jt<gt;Jt++)bt.setMatrixAt(Jt,F);return s.add(bt),{mesh:bt,anim:$t,pose:jt}}function L(yt,gt,xt,Zt=null,{lod:$t=40,cap:jt=6,far:bt=1/0}={}){const Jt=z(yt,gt,xt),ce=Zt?z(Zt,Math.min(jt,gt),xt+"-pres"):null,be=new Float32Array(gt*16),ke=new Uint8Array(gt),B=new Float32Array(gt*4),st=new Float32Array(gt*4),pt=new Ae;return{n:gt,set(ht,K,mt,St,Vt,At=0,Wt=0,ne=1){y.setFromAxisAngle(I,Vt),(At||Wt)&&y.multiply(w.setFromEuler(new Xn(Wt,0,At,"ZXY"))),E.compose(T.set(K,mt,St),y,R.set(ne,ne,ne)).toArray(be,ht*16),ke[ht]=1},hide(ht){ke[ht]=0},flap(ht,K,mt,St,Vt){B[ht*4]=K,B[ht*4+1]=mt,B[ht*4+2]=St,B[ht*4+3]=Vt},pose(ht,K=0,mt=0,St=0,Vt=0){st[ht*4+3]=Vt,st[ht*4]=K,st[ht*4+1]=mt,st[ht*4+2]=St},done(){let ht=0;const K=$t*$t,mt=bt*bt;for(let St=0;St<gt;St++){if(Jt.anim.array.set(B.subarray(St*4,St*4+4),St*4),Jt.pose.array.set(st.subarray(St*4,St*4+4),St*4),!ke[St]){Jt.mesh.setMatrixAt(St,F);continue}pt.fromArray(be,St*16);const Vt=be[St*16+12]-P.x,At=be[St*16+13]-P.y,Wt=be[St*16+14]-P.z;if(Vt*Vt+At*At+Wt*Wt>mt){Jt.mesh.setMatrixAt(St,F);continue}ce&&ht<ce.mesh.instanceMatrix.count&&Vt*Vt+At*At+Wt*Wt<K?(ce.mesh.setMatrixAt(ht,pt),ce.anim.array.set(B.subarray(St*4,St*4+4),ht*4),ce.pose.array.set(st.subarray(St*4,St*4+4),ht*4),Jt.mesh.setMatrixAt(St,F),ht++):Jt.mesh.setMatrixAt(St,pt)}Jt.mesh.instanceMatrix.needsUpdate=!0,Jt.anim.needsUpdate=!0,Jt.pose.needsUpdate=!0,ce&&(ce.mesh.count=ht,ce.mesh.instanceMatrix.needsUpdate=!0,ce.anim.needsUpdate=!0,ce.pose.needsUpdate=!0)}}}const U=(yt,gt)=>Math.atan2(-gt,yt);function O(yt,gt,xt,Zt,$t={}){for(const jt of yt)jt.a=a()*Kn,jt.v=Zt*(.6+.8*a()),jt.ph=a()*100;return jt=>{yt.forEach((bt,Jt)=>{const ce=$t.jerky?.55+.45*Math.sin(o.value*9+bt.ph):1,be=$t.pause&&Math.sin(o.value*.05+bt.ph)>.3?.05:1;let ke=bt.v*ce*be;if(bt.fix&&$t.kind==="cygne"){const At=bt.fix,Wt=o.value*.083+(At.still?0:bt.ph),ne=At.drift*Math.sin(Wt),ee=.31*At.drift*(1-Math.cos(Wt));bt.x=At.x+Math.cos(At.a)*ne-Math.sin(At.a)*ee,bt.z=At.z+Math.sin(At.a)*ne+Math.cos(At.a)*ee,bt.a=At.a+Math.atan2(.31*Math.sin(Wt),Math.cos(Wt)),ke=.083*At.drift*Math.hypot(Math.cos(Wt),.31*Math.sin(Wt))}else if(bt.fix){const At=bt.fix,Wt=Math.sin(o.value*.05+bt.ph)*At.drift;bt.x=At.x+Math.cos(At.a)*Wt,bt.z=At.z+Math.sin(At.a)*Wt,bt.a=At.a}else{const At=v(bt.x,bt.z),Wt=v(bt.x+6,bt.z)-v(bt.x-6,bt.z),ne=v(bt.x,bt.z+6)-v(bt.x,bt.z-6),ee=At<xt[0]?Math.atan2(ne,Wt):At>xt[1]?Math.atan2(-ne,-Wt):null;if(ee!==null&&(Wt||ne)){let Le=ee-bt.a;Le=Math.atan2(Math.sin(Le),Math.cos(Le)),bt.a+=Math.sign(Le)*Math.min(Math.abs(Le),jt*.8)}else bt.a+=Math.sin(o.value*.07+bt.ph)*jt*.25;const de=bt.x+Math.cos(bt.a)*bt.v*jt*ce*be,Se=bt.z+Math.sin(bt.a)*bt.v*jt*ce*be;v(de,Se)>.5?(bt.x=de,bt.z=Se):bt.a+=Math.PI*.6}let B=0;const st=o.value;if($t.dabble&&!bt.fix?.still){const At=Math.sin(st*.21+bt.ph*3);At>.93&&(B=-1.1*Math.min(1,(At-.93)*25))}let pt=.35*Math.sin(st*.23+bt.ph)+.25*Math.sin(st*.61+bt.ph*2.3),ht=0,K=0;if($t.kind==="canard"&&!B&&!bt.fix?.still){const At=Math.sin(st*.11+bt.ph*5);if(At>.9){const Wt=Math.min(1,(At-.9)*30);pt=Qx(pt,2.5*Math.sign(Math.sin(bt.ph))+.15*Math.sin(st*7),Wt),ht=.55*Wt}}let mt=0;if($t.kind==="cygne"){const At=.5+.5*Math.sin(bt.ph*1.72+st*.22);mt=bt.fix?.still&&bt.fix.drift>3?.09:.13+.86*At,ht=.026*Math.sin(bt.ph+st*1.6)+.071*At;const Wt=Math.sin(st*.08+bt.ph*4);!bt.fix?.still&&Wt>.88&&(ht+=1.38*Fe.smoothstep(Wt,.88,.97)),B=.009*Math.sin(st*2.7+bt.ph)}if($t.kind==="poule"){const At=ce*be;ht=.22*Math.max(0,Math.sin(st*9+bt.ph))*(be>.5?1:0),K=.35*Math.pow(Math.max(0,Math.sin(st*4.5+bt.ph*2)),6)*(At>.1?1:.4),pt*=.6}const St=U(Math.cos(bt.a),Math.sin(bt.a)),Vt=A(bt.x,bt.z);gt.set(Jt,bt.x,Vt-($t.sink||0),bt.z,St,B,0,bt.s||1),gt.pose(Jt,pt,ht,K,mt),t?.wake?.(bt.x,bt.z,bt.a,$t.len||.45,ke,bt.ph)}),gt.done()}}const j=[];for(const[yt,gt]of[[.12,2],[.2,3],[.29,2],[.38,3],[.46,2],[.53,2]]){const[xt,Zt]=Nf(yt,700+a()*150);for(let $t=0;$t<gt;$t++){const jt=xt+(a()-.5)*8,bt=Zt+(a()-.5)*8;j.push({x:jt,z:bt,fix:{x:jt,z:bt,a:a()*Kn,drift:2}})}}const Y=(yt,gt,xt,Zt,$t,jt=1.2,bt=!1)=>{const Jt=xt*Fh,ce=$t*Fh;return{x:yt+Math.sin(Jt)*Zt,z:gt-Math.cos(Jt)*Zt,fix:{x:yt+Math.sin(Jt)*Zt,z:gt-Math.cos(Jt)*Zt,a:Math.atan2(-Math.cos(ce),Math.sin(ce)),drift:jt,still:bt}}};j.push(Y(-732.9,-187.8,101.2,28.5,194,3.8,!0)),j.push(Y(-732,-177,98,11.8,7,1.94,!0)),j.push(Y(-557.4,261.1,344,120,80,1.5),Y(-557.4,261.1,345.5,124,85,1.5));for(let yt=0;yt<3;yt++){const[gt,xt]=S(x);j.push({x:gt,z:xt},{x:gt+3,z:xt+2})}const ot=L(Dh(0),j.length,"cygnes",e?null:Dh(1),{cap:4}),ft=O(j,ot,[6,400],.17,{kind:"cygne",len:1.05,sink:.039}),Mt=[],nt=[];for(let yt=0;yt<(e?8:16);yt++){const[gt,xt]=S(x),Zt=2+Math.floor(a()*4);for(let $t=0;$t<Zt;$t++)($t%2?nt:Mt).push({x:gt+(a()-.5)*6,z:xt+(a()-.5)*6})}Mt.push(Y(-730,-200.4,97,3.6,195,.35,!0)),nt.push(Y(-730,-200.4,106,4.4,192,.35,!0));const D=L(ea(!0,0),Mt.length,"colverts",e?null:ea(!0,1),{far:260}),k=L(ea(!1,0),nt.length,"canes",e?null:ea(!1,1),{far:260}),W=O(Mt,D,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),$=O(nt,k,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),Z=[];for(let yt=0;yt<(e?8:18);yt++){const[gt,xt]=S(_);Z.push({x:gt,z:xt})}const et=L(Ih(0),Z.length,"poules-d-eau",e?null:Ih(1),{cap:4,far:200}),lt=O(Z,et,[3,9],.3,{jerky:!0,pause:!0,kind:"poule",len:.27}),N=n.meta.lake.islands[0]||[],tt=(yt,gt,xt)=>{let Zt=!1;for(let $t=0,jt=xt.length-1;$t<xt.length;jt=$t++){const[bt,Jt]=xt[$t],[ce,be]=xt[jt];Jt>gt!=be>gt&&yt<(ce-bt)*(gt-Jt)/(be-Jt)+bt&&(Zt=!Zt)}return Zt},at=N.reduce((yt,[gt,xt])=>[yt[0]+gt/N.length,yt[1]+xt/N.length],[0,0]),it=[];try{const yt=await(await fetch(n.url("trees.json"))).json();for(const[gt,xt,Zt,$t]of yt)if(N.length&&tt(gt,xt,N)){const jt=a()*Kn,bt=n.heightAt(gt,xt);it.push({x:gt+Math.cos(jt)*$t*.45,y:bt+Zt*.9,z:xt+Math.sin(jt)*$t*.45})}}catch{}if(!it.length&&N.length)for(let yt=0;yt<6;yt++)it.push({x:at[0]+(a()-.5)*30,y:6,z:at[1]+(a()-.5)*10});const ut=new jf(21).add(new $e(.45,.3,.22,9).translate(0,-.1,0),"#3a2c1e",{mottle:.3}).geometry(),Rt=L(ut,Math.min(it.length,14),"nids");it.slice(0,14).forEach((yt,gt)=>Rt.set(gt,yt.x,yt.y-.15,yt.z,a()*Kn)),Rt.done();const Et=[];for(let yt=0;yt<40;yt++){const[gt,xt]=S(_);Et.push({x:gt,z:xt})}const Pt=[],zt=e?10:18;for(let yt=0;yt<zt;yt++){const gt=yt<Math.min(8,it.length),xt=gt?it[yt]:Et[yt%Et.length];Pt.push({mode:"stand",at:{...xt,y:gt?xt.y:null},yaw:a()*Kn,wait:10+a()*120,perched:gt,ph:a()*100})}const Ht=L(zh(0),zt,"herons",e?null:zh(1),{cap:3}),G=L($x(),zt,"herons-en-vol",null,{far:450});function C(yt,gt){Pt.forEach((xt,Zt)=>{if(xt.mode==="stand"){xt.wait-=yt;const $t=xt.at.y??A(xt.at.x,xt.at.z)-.25,jt=Math.sin(o.value*.3+xt.ph),bt=jt>.97?Math.min(1,(jt-.97)*60):0;if(Ht.set(Zt,xt.at.x,$t,xt.at.z,xt.yaw),Ht.pose(Zt,.3*Math.sin(o.value*.09+xt.ph),.15+1*bt,0),G.hide(Zt),xt.wait<0&&gt){const Jt=xt.perched?Et[Math.floor(a()*Et.length)]:it.length?it[Math.floor(a()*it.length)]:Et[0],ce={x:xt.at.x,y:$t,z:xt.at.z},be=Jt.y??A(Jt.x,Jt.z)-.25,ke=Math.hypot(Jt.x-ce.x,Jt.z-ce.z);xt.mode="fly",xt.from=ce,xt.to={x:Jt.x,y:be,z:Jt.z},xt.t=0,xt.dur=Math.max(6,ke/8.5),xt.top=Math.min(35,8+ke*.06),xt.perched=Jt.y!=null,G.flap(Zt,13.5,.55,xt.ph,.05)}else xt.wait<0&&(xt.wait=30)}else{xt.t+=yt/xt.dur;const $t=Math.min(1,xt.t),jt=xt.from,bt=xt.to,Jt=jt.x+(bt.x-jt.x)*$t,ce=jt.z+(bt.z-jt.z)*$t,be=jt.y+(bt.y-jt.y)*$t+xt.top*4*$t*(1-$t)+1.2,ke=U(bt.x-jt.x,bt.z-jt.z);G.set(Zt,Jt,be,ce,ke,(1-2*$t)*.12),Ht.hide(Zt),$t>=1&&(xt.mode="stand",xt.at=bt,xt.yaw=ke,xt.wait=60+a()*240)}}),Ht.done(),G.done()}const V=Fs({len:.18,span:.33,body:"#101a3a",under:"#e2d2b8",wingCol:"#0c1228",tailFork:!0,head:"#6a2a1a"}),X=Fs({len:.17,span:.42,body:"#1c1814",under:"#2a241e",wingCol:"#16120e",tailFork:!1,sickle:!0}),J=Fs({len:.2,span:.38,body:"#16181a",under:"#202224",wingCol:"#1a1c20",tailFork:!1}),Q=Fs({len:.46,span:.95,body:"#121316",under:"#16171a",wingCol:"#101114",tailFork:!1}),dt=e?12:26,rt=e?10:22,vt=e?20:50,wt=L(V,dt,"hirondelles",null,{far:140}),ct=L(X,rt,"martinets",null,{far:160}),_t=L(Zx(),2,"milans",null,{far:350}),kt=L(e3(),3,"sternes",null,{far:220}),Ft=L(n3(),1,"martin-pecheur",null,{far:80}),It=L(Kx(),6,"corneilles",null,{far:160}),se=L(Q,3,"corneilles-en-vol",null,{far:220}),H=L(i3(),3,"pigeons",null,{far:160}),Nt=L(J,vt,"etourneaux",null,{far:260}),Gt=[L(Uh("#2a6ad8",.035,41),10,"agrions"),L(Uh("#8a6a3a",.07,42),4,"aeschnes")],Yt=(yt,gt)=>Array.from({length:yt},()=>({p:[a()*Kn,a()*Kn,a()*Kn,a()*Kn],w:gt*(.7+.6*a()),k:a()})),Ut=Yt(dt,.35),Ct=Yt(rt,.25),te=Yt(vt,1),me=[{c:[0,0],R:90,w:.05,ph:0,h:110},{c:[0,0],R:70,w:-.065,ph:2,h:150}],Ue=[0,1,2].map(yt=>({ph:a()*Kn,c:S(M),R:40+30*a()})),re={swallow:null,crow:[],last:new q(1e9,0,0)},Ln=new Map;function Dn(yt,gt,xt){let Zt=null,$t=1e12;for(let jt=0;jt<500;jt++){const[bt,Jt]=m(xt[Math.floor(a()*xt.length)]),ce=(bt-yt)**2+(Jt-gt)**2;ce<$t&&($t=ce,Zt=[bt,Jt])}return Zt}function qi(yt){re.last.copy(yt.position),re.swallow=Dn(yt.position.x,yt.position.z,b.length?b:M),re.crow=[];for(let gt=0;gt<200&&re.crow.length<6;gt++){const xt=a()*Kn,Zt=25+a()*95,$t=yt.position.x+Math.cos(xt)*Zt,jt=yt.position.z+Math.sin(xt)*Zt,bt=n.heightAt($t,jt);bt>.5&&bt<8&&(!i||i($t,jt)>8)&&re.crow.push({x:$t,y:bt,z:jt,yaw:a()*Kn,ph:a()*50})}re.edge=Dn(yt.position.x,yt.position.z,_)}function On(yt,gt,xt,Zt,$t){const[jt,bt,Jt,ce]=yt.p,be=yt.w;return[xt*(Math.sin(be*gt+jt)*.7+.3*Math.sin(2.3*be*gt+bt)),Zt+$t*(.5+.5*Math.sin(1.7*be*gt+Jt)),xt*(Math.cos(be*gt+jt)*.7+.3*Math.sin(1.9*be*gt+ce))]}function Ot(yt,gt,xt,Zt,$t,jt,bt=0){const Jt=Ln.get(xt);if(Jt){const ce=Zt-Jt[0],be=jt-Jt[2],ke=$t-Jt[1],B=Math.hypot(ce,be),st=B>1e-5?U(ce,be):Jt[3];let pt=st-Jt[3];pt=Math.atan2(Math.sin(pt),Math.cos(pt));const ht=Math.max(-.9,Math.min(.9,pt*25))+bt;yt.set(gt,Zt,$t,jt,st,Math.atan2(ke,B+1e-4)*.8,-ht),Ln.set(xt,[Zt,$t,jt,st])}else Ln.set(xt,[Zt,$t,jt,0]),yt.set(gt,Zt,$t,jt,0)}function ae(yt,gt,xt,Zt,$t){xt&&xt.position.distanceTo(re.last)>150&&qi(xt);const jt=xt?xt.position.x:0,bt=xt?xt.position.z:0,Jt=$t&&Xo(Zt,100,265)&&re.swallow;for(let K=0;K<dt;K++){if(!Jt){wt.hide(K);continue}const mt=Ut[K],[St,Vt,At]=On(mt,gt,70+40*mt.k,.6,3);Ot(wt,K,"sw"+K,re.swallow[0]+St,A(re.swallow[0]+St,re.swallow[1]+At)+Vt,re.swallow[1]+At),wt.flap(K,55,.75*(Math.sin(gt*1.3+mt.p[0])>-.3?1:.05),mt.p[1],0)}wt.done();const ce=$t&&Xo(Zt,120,218);for(let K=0;K<rt;K++){if(!ce){ct.hide(K);continue}const mt=Ct[K],[St,Vt,At]=On(mt,gt,160,25,60);Ot(ct,K,"sf"+K,jt+St,Vt+5,bt+At),ct.flap(K,48,.55*(Math.sin(gt*.9+mt.p[2])>0?1:.05),mt.p[1],0)}ct.done();const be=$t&&Xo(Zt,70,232);me.forEach((K,mt)=>{if(!be){_t.hide(mt);return}const St=K.ph+K.w*gt,Vt=150+Math.cos(St)*K.R+200*Math.sin(gt*.004+mt),At=-100+Math.sin(St)*K.R;Ot(_t,mt,"k"+mt,Vt,K.h+10*Math.sin(gt*.03+mt),At,0),_t.flap(mt,3,.04+(Math.sin(gt*.07+mt*3)>.97?.4:0),mt,-.06)}),_t.done();const ke=$t&&Xo(Zt,122,228);Ue.forEach((K,mt)=>{if(!ke){kt.hide(mt);return}const St=(gt*.05+K.ph)%1,Vt=K.ph+gt*.12,At=K.c[0]+Math.cos(Vt)*K.R,Wt=K.c[1]+Math.sin(Vt*1.3)*K.R;let ne=7+2*Math.sin(gt*.5+mt),ee=.6;if(St>.8&&St<.9&&(ee=.8),St>=.9){const de=(St-.9)/.1;ne=7*(1-Math.sin(de*Math.PI))+.1,ee=.1}Ot(kt,mt,"t"+mt,At,A(At,Wt)+ne,Wt),kt.flap(mt,20,ee,K.ph,.1)}),kt.done();const B=gt%97/97;if($t&&re.edge&&B<.06){const K=B/.06,mt=1.1,St=re.edge[0]+Math.cos(mt)*(K-.5)*80,Vt=re.edge[1]+Math.sin(mt)*(K-.5)*80;Ot(Ft,0,"kf",St,A(St,Vt)+.9,Vt),Ft.flap(0,70,.7,0,0)}else Ft.hide(0);Ft.done();for(let K=0;K<6;K++){const mt=re.crow[K];if(!$t||!mt){It.hide(K);continue}mt.x+=Math.cos(mt.yaw)*.15*yt*(Math.sin(gt*.4+mt.ph)>.5?1:0),mt.z+=Math.sin(mt.yaw)*.15*yt*(Math.sin(gt*.4+mt.ph)>.5?1:0),mt.yaw+=Math.sin(gt*.2+mt.ph)*yt*.4,It.set(K,mt.x,n.heightAt(mt.x,mt.z),mt.z,U(Math.cos(mt.yaw),Math.sin(mt.yaw)),Math.sin(gt*2.1+mt.ph)>.6?-.6:0)}It.done();for(let K=0;K<3;K++){if(!$t){se.hide(K),H.hide(K);continue}const mt={p:[K,K*2,K*3,K*4],w:.02+.01*K},[St,Vt,At]=On(mt,gt,260,18,25);Ot(se,K,"cf"+K,jt+St,n.heightAt(jt+St,bt+At)+Vt,bt+At),se.flap(K,18,.5,K,0);const[Wt,ne,ee]=On({p:[K+5,K,K+1,K+2],w:.03+.01*K},gt,220,14,20);Ot(H,K,"pg"+K,jt-Wt,n.heightAt(jt-Wt,bt+ee)+ne,bt+ee),H.flap(K,24,.6*(Math.sin(gt*.8+K)>-.5?1:.05),K,.05)}se.done(),H.done();const st=$t&&(Zt>250||Zt<80),pt=gt%180/180;for(let K=0;K<vt;K++){if(!st||pt>.3){Nt.hide(K);continue}const mt=pt/.3,St=te[K],Vt=jt-400+800*mt,At=bt-150+60*Math.sin(mt*6),Wt=40+10*Math.sin(mt*9),ne=Vt+14*Math.sin(St.p[0]+gt*.9)+6*Math.sin(St.p[1]+gt*2.1),ee=Wt+6*Math.sin(St.p[2]+gt*1.3),de=At+14*Math.cos(St.p[3]+gt*.8);Ot(Nt,K,"st"+K,ne,ee,de),Nt.flap(K,40,.6,St.p[0],0)}Nt.done();const ht=$t&&Xo(Zt,125,265)&&re.edge&&xt;Gt.forEach((K,mt)=>{for(let St=0;St<K.n;St++){if(!ht){K.hide(St);continue}const Vt=St*7.1+mt*3.3,At=Math.floor(gt/(1.5+St%3)+Vt),Wt=Al(At*31+St),ne=jt+(re.edge[0]-jt)*Math.min(1,18/Math.max(1,Math.hypot(re.edge[0]-jt,re.edge[1]-bt))),ee=bt+(re.edge[1]-bt)*Math.min(1,18/Math.max(1,Math.hypot(re.edge[0]-jt,re.edge[1]-bt))),de=ne+(Wt()-.5)*14+.05*Math.sin(gt*7+Vt),Se=ee+(Wt()-.5)*14+.05*Math.cos(gt*6+Vt),Le=Math.max(A(de,Se),n.heightAt(de,Se));K.set(St,de,Le+.3+Wt()*.7+.03*Math.sin(gt*5+Vt),Se,Wt()*Kn,0,0,mt?1.4:1),K.flap(St,120,.5,Vt,0)}K.done()})}function fe(yt,gt,xt,Zt,$t){o.value=gt,$t&&P.copy($t.position);const jt=s3(Zt.month??5,Zt.day??20),bt=(Zt.night||0)<.5&&(xt?.sunDir?xt.sunDir.y>-.05:!0);ft(yt),W(yt),$(yt),lt(yt),C(yt,bt),ae(yt,gt,$t,jt,bt)}return{group:s,update:fe}}function Tl(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const ss=Math.PI*2,ir=[{name:"butome",h:1.2,w:.7,grow:[130,290],bloom:[160,230]},{name:"salicaire",h:1.2,w:.6,grow:[120,300],bloom:[185,245]},{name:"reine-des-prés",h:1.3,w:.7,grow:[110,300],bloom:[170,230]},{name:"laîche",h:1,w:.9,grow:[0,366],bloom:[120,170],dry:!0},{name:"tulipe sauvage",h:.4,w:.22,grow:[70,150],bloom:[95,125]},{name:"renoncule",h:.55,w:.35,grow:[80,260],bloom:[125,190],meadow:!0},{name:"marguerite",h:.5,w:.3,grow:[60,300],bloom:[125,200],meadow:!0},{name:"trèfle",h:.25,w:.25,grow:[90,280],bloom:[140,220],meadow:!0},{name:"cardamine",h:.35,w:.22,grow:[70,160],bloom:[95,135],meadow:!0},{name:"lychnis",h:.55,w:.3,grow:[100,220],bloom:[135,185],meadow:!0}],ds=ir.length;function r3(){const e=128*ds,i=256*2,s=()=>{const _=document.createElement("canvas");return _.width=e,_.height=i,[_,_.getContext("2d")]},[o,r]=s(),[a,c]=s();r.fillStyle="#4a5a2a",r.fillRect(0,0,e,i),c.fillStyle="#000",c.fillRect(0,0,e,i);const l=_=>{_(r,!1),_(c,!0)},u=_=>_?"#fff":null,h=(_,b,S)=>l((A,E)=>{A.strokeStyle=u(E)||S,A.lineWidth=b,A.lineCap="round",A.beginPath(),_.forEach(([y,w],T)=>T?A.lineTo(y,w):A.moveTo(y,w)),A.stroke()}),d=(_,b,S,A,E,y,w=0)=>l((T,R)=>{const I=(_+S)/2+w,F=(b+A)/2,P=-(A-b),z=S-_,L=Math.hypot(P,z)||1;T.fillStyle=u(R)||y,T.beginPath(),T.moveTo(_-P/L*E,b-z/L*E),T.quadraticCurveTo(I-P/L*E*.8,F-z/L*E*.8,S,A),T.quadraticCurveTo(I+P/L*E*.8,F+z/L*E*.8,_+P/L*E,b+z/L*E),T.fill()}),f=(_,b,S,A)=>l((E,y)=>{E.fillStyle=u(y)||A,E.beginPath(),E.arc(_,b,S,0,ss),E.fill()}),g=(_,b,S,A,E,y)=>{l((w,T)=>{w.fillStyle=u(T)||E,w.beginPath();for(let R=0;R<A*2;R++){const I=R/(A*2)*ss,F=R%2?S*.45:S;w.lineTo(_+Math.cos(I)*F,b+Math.sin(I)*F)}w.fill()}),y&&f(_,b,S*.3,y)},v=["#3f5a22","#4d6a2a","#5a7430","#36501e","#62803a"];for(let _=0;_<ds;_++)for(let b=0;b<2;b++){const S=Tl(_*17+b*5+3),A=_*128,E=b*256,y=b===0,w=A+128/2,T=E+256-2,R=()=>v[Math.floor(S()*v.length)],I=ir[_].name;if(I==="butome"){for(let F=0;F<11;F++){const P=(S()-.5)*.5;d(w+(S()-.5)*16,T,w+Math.sin(P)*120,T-150-S()*70,2.2,R(),(S()-.5)*20)}if(y)for(let F=0;F<3;F++){const P=w+(S()-.5)*50,z=E+18+S()*25;h([[w+(S()-.5)*6,T],[P,z]],2,"#4a6a2a");for(let L=0;L<14;L++){const U=-Math.PI/2+(S()-.5)*2.6,O=10+S()*14,j=P+Math.cos(U)*O,Y=z+Math.sin(U)*O*.8;h([[P,z],[j,Y]],1,"#5a7a3a"),g(j,Y,4.5,3,S()<.5?"#e7a6bf":"#d88aa8","#8a2a4a")}}}else if(I==="salicaire"||I==="reine-des-prés"){const F=4+Math.floor(S()*3);for(let P=0;P<F;P++){const z=w+(S()-.5)*30,L=E+15+S()*40,U=z+(S()-.5)*30;h([[z,T],[U,L]],2.2,I==="salicaire"?"#5a4a2a":"#6a3a2a");for(let O=T-20;O>L+50;O-=14){const j=(T-O)/(T-L),Y=z+(U-z)*j;d(Y,O,Y-22-S()*8,O-8-S()*10,3.5,R(),3),d(Y,O,Y+22+S()*8,O-8-S()*10,3.5,R(),-3)}if(y&&I==="salicaire")for(let O=L;O<L+70;O+=3){const j=(T-O)/(T-L),Y=z+(U-z)*j,ot=3+5*(O-L)/70;f(Y+(S()-.5)*ot*2,O,2.4+S(),S()<.5?"#a02c86":"#b8489c")}if(y&&I==="reine-des-prés")for(let O=0;O<5;O++){const j=U+(S()-.5)*34,Y=L+4+S()*22;h([[U,L+30],[j,Y]],1.2,"#5a4a2a");for(let ot=0;ot<26;ot++){const ft=S()*ss,Mt=Math.sqrt(S())*9;f(j+Math.cos(ft)*Mt*1.3,Y+Math.sin(ft)*Mt*.6,1.2+S()*1.1,S()<.6?"#efe6c2":S()<.7?"#e2d6a6":"#f6f0da")}}}}else if(I==="laîche"){for(let F=0;F<34;F++){const P=(S()-.5)*1.6,z=140+S()*100,L=S()<.15;d(w+(S()-.5)*20,T,w+Math.sin(P)*z*.7,T-Math.cos(P)*z,2,L?"#8a7a4a":S()<.5?"#4f6a3a":"#5d7a44",P*40)}if(y)for(let F=0;F<6;F++){const P=w+(S()-.5)*40,z=E+20+S()*40;h([[w,T],[P,z]],1.5,"#5a6a3a");for(let L=0;L<3;L++)d(P,z+L*14,P+(S()-.5)*6,z+L*14-12,2.6,"#3a2a1a")}}else if(I==="tulipe sauvage"){for(let F=0;F<3;F++)d(w+(S()-.5)*10,T,w+(S()-.5)*70,T-90-S()*50,4,"#6a8a6a",(S()-.5)*16);if(y){const F=w+(S()-.5)*20,P=E+40;h([[w,T],[F+8,P-6],[F+14,P+6]],2,"#6a8a5a");for(let z=0;z<6;z++){const L=Math.PI/2+(z-2.5)*.35;d(F+14,P+4,F+14+Math.cos(L)*26,P+4+Math.sin(L)*30,5,z%2?"#f2d21e":"#e8c414")}}}else{for(let P=0;P<9;P++){const z=(S()-.5)*2.2;d(w,T,w+Math.sin(z)*40,T-12-S()*30,4,R(),z*10)}const F=y?3+Math.floor(S()*4):0;for(let P=0;P<F;P++){const z=w+(S()-.5)*70,L=E+20+S()*60;if(h([[w+(S()-.5)*8,T],[z,L]],1.6,"#4a6a2a"),I==="renoncule")f(z,L,8,"#f5d200"),f(z,L,3,"#d8a800");else if(I==="marguerite"){for(let U=0;U<16;U++){const O=U/16*ss;d(z,L,z+Math.cos(O)*13,L+Math.sin(O)*9,2.2,"#f8f8f2")}f(z,L,4,"#e8b800")}else if(I==="trèfle")for(let U=0;U<24;U++)f(z+(S()-.5)*11,L+(S()-.5)*11,2.2,S()<.5?"#c85a8a":"#d880a8");else if(I==="cardamine")for(let U=0;U<6;U++)g(z+(S()-.5)*14,L+(S()-.5)*10,5,4,"#e2d0ee","#c0a0d0");else if(I==="lychnis")for(let U=0;U<3;U++)g(z+(S()-.5)*12,L+(S()-.5)*10,7,5,"#e0709e","#a03060")}}}const p=o.getContext("2d").getImageData(0,0,e,i).data,m=a.getContext("2d").getImageData(0,0,e,i).data,x=new Uint8Array(e*i*4);for(let _=0;_<x.length;_+=4)x[_]=p[_],x[_+1]=p[_+1],x[_+2]=p[_+2],x[_+3]=m[_];const M=new jn(x,e,i,an);return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=Gn,M.magFilter=He,M.anisotropy=4,M.needsUpdate=!0,M}const a3=`
  attribute vec4 iPos;    // x, y, z, rotation
  attribute vec4 iData;   // espèce, hauteur, largeur, graine
  uniform float grow[${ds}], bloom[${ds}], time, wind, maxDist;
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
`,c3=`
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
    vec2 uv = vec2((vType + clamp(vUv.x, .01, .99)) / ${ds}., (row + 1. - clamp(vUv.y, .005, .995)) * .5);
    vec4 A = texture2D(map, uv);
    vec2 g = fwidth(uv * vec2(${128*ds}., 512.));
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
`;function l3(){const n=[],t=[],e=[],i=[];for(const[o,r,a,c]of[[1,0,0,1],[0,1,1,0]]){const l=n.length/3;for(const[u,h]of[[0,0],[1,0],[1,1],[0,1]])n.push((u-.5)*o,h,(u-.5)*r),t.push(a,0,c),e.push(u,h);i.push(l,l+1,l+2,l,l+2,l+3)}const s=new fs;return s.setAttribute("position",new Xt(n,3)),s.setAttribute("normal",new Xt(t,3)),s.setAttribute("uv",new Xt(e,2)),s.setIndex(i),s}async function u3(n,{low:t,shoreAt:e,orthoColor:i}={}){const s=new Re;s.name="flore";const o=Tl(1992),r=n.meta.lake,a=(D,k)=>n.heightAt(D,k),c=(D,k)=>a(D,k)<-.15,l=n.meta.pois||{},u=l["base de voile"]||[-678.7,-289.2],h=l["le marais"]||[-391,-585],d=(D,k)=>Math.hypot(D-u[0],k-u[1])<150;let f=[];try{f=await(await fetch(n.url("trees.json"))).json()}catch{}const g=new Map,v=20;for(const D of f){const k=Math.floor(D[0]/v)+","+Math.floor(D[1]/v);(g.get(k)||g.set(k,[]).get(k)).push(D)}const p=(D,k,W)=>{const $=Math.floor(D/v),Z=Math.floor(k/v);for(let et=$-1;et<=$+1;et++)for(let lt=Z-1;lt<=Z+1;lt++)for(const N of g.get(et+","+lt)||[])if(Math.hypot(N[0]-D,N[1]-k)<W+N[3])return!0;return!1},m=[],x=(D,k,W,$=1)=>{const Z=ir[D],et=Math.max(a(k,W),D===0?0:-10);m.push([k,D===0?Math.max(et,-.6):et,W,o()*ss,D,Z.h*$*(.75+.5*o()),Z.w*$*(.8+.4*o()),o()])};function M(D,k,W){for(let $=0;$<D.length-1;$++){const[Z,et]=D[$],[lt,N]=D[$+1],tt=Math.hypot(lt-Z,N-et);if(!tt)continue;const at=-(N-et)/tt,it=(lt-Z)/tt;for(let ut=0;ut<tt;ut+=k)W(Z+(lt-Z)*ut/tt,et+(N-et)*ut/tt,at,it)}}const _=[r.outline,...r.islands||[]].map(D=>[...D,D[0]]),b=[];for(const D of _)M(D,6,(k,W,$,Z)=>{for(const et of[1,-1]){const lt=1+o()*2,N=k+$*lt*et,tt=W+Z*lt*et,at=a(N,tt);at<-.1&&at>-.6&&b.push([N,tt])}});for(let D=0;D<(t?8:16)&&b.length;D++){const[k,W]=b[Math.floor(o()*b.length)];for(let $=0;$<8+o()*8;$++)x(0,k+(o()-.5)*2.5,W+(o()-.5)*2.5)}const S=(D,k)=>{if(c(D,k)||d(D,k))return;const W=a(D,k);if(W<.05||W>2.5)return;const $=10+Math.floor(o()*12),Z=o(),et=Z<.45?2:Z<.75?1:3;for(let lt=0;lt<$;lt++){const N=o()*ss,tt=Math.sqrt(o())*2.2,at=D+Math.cos(N)*tt*1.4,it=k+Math.sin(N)*tt;if(c(at,it))continue;const ut=o();x(ut<.7?et:ut<.85?2:ut<.95?1:3,at,it,1-tt*.08)}};for(const D of _)M(D,3,(k,W,$,Z)=>{if(!(o()>.45))for(const et of[1,-1]){const lt=1.5+o()*3.5,N=k+$*lt*et,tt=W+Z*lt*et;!c(N,tt)&&p(N,tt,10)&&S(N,tt)}});const A=([D,k])=>D>-1200&&D<1300&&k>-900&&k<900,E=(n.meta.rivers||[]).filter(D=>D.name&&D.name.includes("Durgeon")&&D.line.some(A)).map(D=>D.line);for(const D of E)M(D,4,(k,W,$,Z)=>{if(!(o()>.5))for(const et of[1,-1])S(k+$*(2+o()*4)*et,W+Z*(2+o()*4)*et)});for(let D=0;D<(t?250:600);D++){const k=o()*ss,W=Math.sqrt(o())*320,$=h[0]+Math.cos(k)*W,Z=h[1]+Math.sin(k)*W,et=a($,Z);et>.05&&et<1.2&&!c($,Z)&&!d($,Z)&&x(3,$,Z)}const y=[];for(const D of E)M(D,10,(k,W,$,Z)=>{A([k,W])&&y.push([k,W,$,Z])});for(let D=0;D<5&&y.length;D++){const[k,W,$,Z]=y[Math.floor((D+.5)/5*y.length)],et=k+$*7,lt=W+Z*7;for(let N=0;N<(t?80:220);N++){const tt=et+(o()+o()+o()-1.5)*8,at=lt+(o()+o()+o()-1.5)*8;!c(tt,at)&&a(tt,at)>.1&&x(4,tt,at)}}const w=r3(),T={...Hs.clone(Kt.fog),map:{value:w},grow:{value:new Array(ds).fill(1)},bloom:{value:new Array(ds).fill(0)},time:{value:0},wind:{value:.5},maxDist:{value:400},dry:{value:0},sunDir:{value:new q(0,1,0)},sunColor:{value:new Bt(1,1,1)},skyLight:{value:new Bt(.4,.45,.55)}},R=new Ge({uniforms:T,vertexShader:a3,fragmentShader:c3,fog:!0,side:ze});function I(D){const k=l3(),W=new qn(new Float32Array(D*4),4),$=new qn(new Float32Array(D*4),4);k.setAttribute("iPos",W),k.setAttribute("iData",$),k.instanceCount=0,k.boundingSphere=new Ti(new q,1e6);const Z=new Tt(k,R);return Z.frustumCulled=!1,s.add(Z),{g:k,iPos:W,iData:$,fill(et){et.forEach((lt,N)=>{W.setXYZW(N,lt[0],lt[1],lt[2],lt[3]),$.setXYZW(N,lt[4],lt[5],lt[6],lt[7])}),k.instanceCount=et.length,W.needsUpdate=$.needsUpdate=!0}}}I(m.length).fill(m);const P=t?2500:7e3,z=5,L=70,U=I(P),O=new Bt,j=new q(1e9,0,0);function Y(D){if(D.position.distanceTo(j)<10)return;j.copy(D.position);const k=[],W=Math.floor((D.position.x-L)/z),$=Math.floor((D.position.x+L)/z),Z=Math.floor((D.position.z-L)/z),et=Math.floor((D.position.z+L)/z);for(let lt=W;lt<=$&&k.length<P;lt++)for(let N=Z;N<=et&&k.length<P;N++){const tt=Tl(lt*73856093^N*19349663),at=(lt+.5)*z,it=(N+.5)*z;if(Math.hypot(at-D.position.x,it-D.position.z)>L||d(at,it)||c(at,it))continue;const ut=a(at,it);if(ut<.2||ut>10||e&&e(at,it)<10||i&&(i(at,it,O),O.g-Math.max(O.r,O.b)<.005)||p(at,it,2))continue;const Rt=5+Math.floor(tt()*5),Et=Math.floor(tt()*tt()*14);for(let Pt=0;Pt<Et;Pt++){const zt=tt()<.65?Rt:5+Math.floor(tt()*5),Ht=at+(tt()-.5)*z,G=it+(tt()-.5)*z,C=ir[zt];k.push([Ht,a(Ht,G),G,tt()*ss,zt,C.h*(.7+.5*tt()),C.w*(.8+.4*tt()),tt()])}}U.fill(k)}const ot=(D,k)=>Math.round((Date.UTC(2001,D,k)-Date.UTC(2001,0,1))/864e5),ft=(D,k,W)=>Math.min(1,Math.max(0,(W-D)/(k-D))),Mt=new Kl;function nt(D,k,W){W&&Y(W);const $=ot(k.month??5,k.day??20);ir.forEach((Z,et)=>{let lt=Z.grow[0]===0?1:Math.min(ft(Z.grow[0],Z.grow[0]+25,$),1-ft(Z.grow[1]-10,Z.grow[1]+10,$));Z.meadow&&$>178&&(lt*=$<200?.08:.3),T.grow.value[et]=lt,T.bloom.value[et]=Math.min(ft(Z.bloom[0],Z.bloom[0]+12,$),1-ft(Z.bloom[1]-12,Z.bloom[1],$))*.85}),T.dry.value=$>300||$<90?1:ft(260,300,$),T.time.value=Mt.getElapsedTime(),k.windSpeed!=null&&(T.wind.value=Math.min(2,k.windSpeed/5)),D&&(T.sunDir.value.copy(D.sunDir),T.sunColor.value.copy(D.sunColor),T.skyLight.value.copy(D.skyLight))}return{group:s,update:nt,count:m.length}}const _r=1974049,je=1514016,Cl=3488066,ts=2372161,ci=12173510,Yf=15329756,h3=4672333,Hn=Fe.lerp,Gi=Math.PI,Pc=(n,t)=>{for(let e=1;e<n.length;e++)if(t<=n[e][0]){const[i,s]=n[e-1],[o,r]=n[e];return Hn(s,r,(t-i)/(o-i))}return n[n.length-1][1]};function f3(n,t,e,i,s,o=!1){const r=e*i,a=Ye(t,s,r),c=o?8750992:12567750,l=(d,f,g=0)=>Ye(t+Math.cos(d)*s*f,s+Math.sin(d)*s*f,r-e*g),u=(d,f,g,v,p)=>n.cylinder([t,s,r-e*(d+g)],[t,s,r-e*d],s*f,v,p,32);u(.025,1,.168,_r,"rubber"),u(.017,.84,.026,je,"rubber"),u(.011,.699,.023,c,"chrome"),u(.008,.633,.015,h3,"trim"),u(.006,.495,.014,8685446,"chrome"),u(.003,.396,.012,3355448,"trim"),u(-.012,.22,.038,c,"chrome");const h=new zo(.906*s,.094*s,7,36);n.add(h,_r,"rubber",a.clone().add(Ye(0,0,-e*.039)).toArray());for(let d=0;d<(o?8:5);d++){const f=2*Gi*d/(o?8:5);for(const g of[-.09,.09])n.cylinder(l(f,.19,-.008),l(f+g,.655),.015,c,"chrome",5);n.cylinder(l(f,.147,-.01),l(f,.147,-.014),.008,je,"trim",6)}u(-.019,.091,.012,4671568,"chrome")}function $f(n,t,e,i,s,o){n.cylinder([t,e,i*s],[t+.035,e+.072,(i+.144)*s],.023,je,"trim"),n.box([t+.02,e+.1,(i+.166)*s],[.147,.119,.242],o,"body",.052),n.box([t-.051,e+.099,(i+.17)*s],[.012,.083,.194],9214369,"glass",.006),n.box([t+.084,e+.084,(i+.18)*s],[.019,.015,.19],15395551,"lens")}function Zf(n,t,e,i,s,o,r,a){const[c,l]=t,u=g=>Math.min(...s.map(v=>Math.abs(g-v))),h=g=>{const v=u(g);return v<o+.048?o+Math.sqrt((o+.048)**2-v*v):.226},d=g=>Pc(i,g),f=(g,v)=>{const p=(v-.226)/Math.max(.25,d(g)-.226);return Pc(e,g)+.022*Math.sin(2.28*p+.15)+.023*Math.exp(-((u(g)/(1.31*o))**4))-.018*Math.exp(-(((p-.79)*19)**2))};n.box([(c+l)/2,.324,0],[l-c-.12,.224,1.44],_r,"rubber",.083);for(const g of[-1,1]){n.grid((v,p)=>{const m=Hn(c,l,v),x=Hn(h(m),d(m),p);return Ye(m,x,f(m,x)*g)},108,12,[0,0,g],r,"body"),n.line(i.map(([v,p])=>[v,p,f(v,p)*g]),.01,r,"body"),n.box([(s[0]+s[1])/2,.239,g*(a-.03)],[s[1]-s[0]-.68,.083,.06],Cl,"trim",.02);for(const v of s){f3(n,v,g,a,o,o>.343);const p=[];for(let m=0;m<=18;m++){const x=Gi*m/18,M=v+(o+.044)*Math.cos(x),_=o+(o+.044)*Math.sin(x);p.push([M,_,(f(M,_)+.006)*g])}n.line(p,.016,r,"body"),n.cylinder([v,o,(a-.18)*g],[v,o,(a-.028)*g],o+.045,je,"rubber",24)}}for(const g of t){const v=g===c?-1:1;n.grid((p,m)=>{const x=Hn(.23,d(g),m);return Ye(g+v*.085*4*p*(1-p),x,f(g,x)*(2*p-1))},16,10,[v,0,0],r,"body"),n.box([g,.291,0],[.26,.158,2*Pc(e,g)+.04],Cl,"trim",.071),n.box([g+v*.091,.487,0],[.018,.123,.493],15263961,"trim");for(const p of[-.239,.239])n.box([g+v*.102,.487,p],[.011,.125,.032],2311046,"trim")}return{top:d,side:f}}function jo(n,t=4.28){const e=vr(),i=t*.5,s=M=>M*i,o=t>4.24,r=-i*.966,a=i*.956,c=.961,l=.317,u=o?-.837:-.952,h=[[r,.711],[s(-.89),.812],[s(-.62),.868],[0,.852],[s(.64),.849],[s(.88),.769],[a,.686]],d=[[r,.844],[s(-.9),.941],[s(-.72),1.004],[s(-.49),.985],[s(.2),.943],[s(.514),.917],[s(.62),.889],[s(.88),.778],[a,.693]],{top:f,side:g}=Zf(e,[r,a],h,d,[s(-.632),s(.606)],l,n,.884);function v(M,_,b){e.grid((S,A)=>{const E=Hn(s(M),s(_),S);return Ye(E,f(E)+4*A*(1-A)*b,(2*A-1)*g(E,f(E)))},18,14,[0,1,0],n,"body")}v(.486,.956,.053),v(-.966,u+.024,.06);const p=s(o?-.505:-.742),m=s(.119),x=(M,_)=>Ye(Hn(p,m,M),1.415+.033*Math.sin(Gi*M)+.054*(1-_*_),_*(.621+.023*(1-M)));e.grid((M,_)=>x(M,2*_-1),18,14,[0,1,0],n,"body");for(const M of[-1,1]){const _=s(M<0?u:.506),b=(S,A)=>{const E=2*S-1,y=Ye(_+M*.071*(1-E*E),f(_)+.049*(1-E*E),E*g(_,f(_))),w=x(M===1?1:0,E);return y.lerp(w,A).add(Ye(M*.051*Math.sin(Gi*A),.019*Math.sin(Gi*A),0))};e.grid(b,16,8,[M,.4,0],ts,"glass");for(const S of[0,1])e.line(Array.from({length:11},(A,E)=>b(E/10,S)),.017,je,"trim");for(const S of[0,1])e.line(Array.from({length:7},(A,E)=>b(S,E/6)),.048,n,"body",8)}for(const M of[-1,1]){const _=(S,A)=>{const E=Hn(s(u),s(.506),S);return Ye(E,f(E),M*g(E,f(E))).lerp(x(S,M),A).add(Ye((2*S-1)*.056,.017,M*.037).multiplyScalar(Math.sin(Gi*A)))};e.grid(_,26,10,[0,.5,M],ts,"glass");const b=(S,A,E,y)=>e.grid((w,T)=>{const R=_(Hn(S,A,w),T);return R.z+=M*.009,R},3,8,[0,0,M],y,E);b(0,.134,"body",n),b(.134,.153,"trim",je),b(.449,.515,"trim",je),b(.934,.999,"trim",je);for(const S of[0,1]){const A=Array.from({length:22},(E,y)=>_(y/21,S));e.line(A,S?.046:.015,S?n:ci,S?"body":"chrome",6)}for(const[S,A]of[[.142,-.483],[.478,-.188],[.939,.414]]){const E=_(S,0);e.line([E,...[.92,.56,.05].map(y=>{const w=Hn(s(A),E.x,y),T=Hn(.268,E.y,y);return Ye(w,T,(g(w,T)+.002)*M)})],.0042,2433832,"rubber")}for(const S of[s(-.433),s(-.097)]){const A=f(S)-.073;e.box([S,A,(g(S,A)+.01)*M],[.162,.032,.039],n,"body",.014)}$f(e,s(.335),c-.034,.798,M,n),e.line([[s(.53),.97,.59*M],[s(.733),.907,.6*M],[s(.884),.807,.544*M]],.004,je,"rubber");for(const S of[-1,1]){const A=S>0?a:r,E=M*.644,y=S>0?.663:.779,w=M*S*.47;e.box([A-S*.036,y,E],[.163,.126,.438],S>0?11583172:11804450,"lens",.048,[0,w,0]),e.box([A+S*.04,y-.019,E],[.019,.026,.356],S>0?Yf:14963265,"lens",.009,[0,w,0])}e.cylinder([a+.029,.407,M*.553],[a+.065,.407,M*.553],.052,ci,"lens")}for(let M=0;M<5;M++)e.box([a+.082,.563+M*.031,0],[.031,.025,.767-M*.038],je,"trim");return e.box([a+.102,.679,0],[.006,.016,.735],ci,"chrome"),e.box([a+.11,.628,0],[.019,.091,.09],ci,"chrome",.009),e.box([r-.084,.702,0],[.018,.014,1.07],ci,"chrome"),e.cylinder([r-.091,.244,-.436],[r+.12,.244,-.436],.048,ci,"chrome"),e.box([p+.143,1.495,0],[.139,.043,.066],je,"trim",.02),e.cylinder([p+.15,1.51,0],[p-.083,1.669,0],.006,je,"trim"),e.finish("voiture")}function na(n,t=Yf,e=4608617){const i=vr(),s=n==="atelier",o=n==="capucine",r=s?.966:1.137,a=s?2.337:o?2.988:2.808,c=s?-2.29:o?-3.58:-3.23,l=s?2.29:3.19,u=l-1.955,h=u+.15,d=h-c,f=(h+c)/2,g=s?.32:.353,v=c+(s?.8:1.59);Zf(i,[c,l],[[c,r-.04],[c+.166,r-.012],[u,r-.012],[u+.22,.954],[l-.24,.952],[l,.805]],[[c,1.04],[u,1.04],[l-.76,1.13],[l,.986]],[v,l-.716],g,t,r-.011),i.box([f,(a+1.005)/2,0],[d,a-1.005,2*r],t,"body",.111),i.box([f,(a+.863)/2,0],[d-.026,a-.863,2*r-.029],t,"body",.058);const p=(x,M)=>{const _=2*x-1;return Ye(l-.568-.694*M+.066*(1-_*_),1.095+1.042*M+.048*(1-_*_),_*(.93-.084*M))};i.grid(p,18,8,[1,1,0],ts,"glass"),i.grid((x,M)=>Ye(l-x*.596,.98+.149*x+.038*Math.sin(Gi*M),(.838+.115*x)*(M*2-1)),10,10,[0,1,0],t,"body"),i.box([u+.366,2.218,0],[.846,.176,1.847],t,"body",.083);for(const x of[-1,1]){const M=p((x+1)/2,0),_=p((x+1)/2,1);i.cylinder(M,_,.055,t,"body"),i.line([[u,1.095,x*.964],[u+.18,1.095,x*.957],M,_,[u+.126,2.15,x*.845],[u,1.095,x*.964]],.023,je,"trim"),i.grid((b,S)=>Ye(Hn(u+.098,l-.573-.69*S,b),Hn(1.051,2.15,S),x*(.949-.096*S)),5,6,[0,0,x],ts,"glass"),i.line([[u+.18,.363,x*.987],[u+.18,1.07,x*.966],[u+.236,2.11,x*.851]],.014,Cl,"trim"),i.box([u+.345,.942,.988*x],[.159,.042,.04],je,"trim",.013),$f(i,l-.95,1.188,.976,x,je),i.box([l-.023,.881,x*.724],[.207,.186,.399],13489370,"lens",.054,[0,x*.51,0]),i.box([l-.019,.501,x*.716],[.165,.213,.308],3685437,"trim",.041,[0,x*.28,0]),i.cylinder([l+.023,.487,x*.7],[l+.097,.487,x*.7],.064,ci,"lens")}for(let x=0;x<5;x++)i.box([l+.087,.62+.062*x,0],[.045,.055,1.18-.056*x],x===3?ci:je,x===3?"chrome":"trim");i.box([l+.121,.79,0],[.023,.133,.138],9212826,"chrome",.011);for(const x of[-1,1])i.line([[l-.544,1.174,x*.643],[l-.529,1.177,x*.439],[l-.532,1.213,x*.111]],.013,je,"trim");if(o){i.box([u+.662,2.621,0],[1.55,.717,2.218],t,"body",.246);for(const x of[-1,1])i.box([u+.724,2.629,x*1.11],[.618,.26,.019],ts,"glass",.009)}else if(!s){i.grid((x,M)=>Ye(u+.038+x*.863,a-.584*x**1.8-.064*(1-Math.sin(Gi*M)),(2*M-1)*(r-.052-.17*x)),16,18,[0,1,0],t,"body");for(const x of[-1,1])i.grid((M,_)=>Ye(u+.038+M*.863,Hn(2.161,a-.584*M**1.8-.064,_),x*(r-.052-.17*M)),16,4,[0,0,x],t,"body")}function m(x,M,_,b,S){i.box([x,M,_*(r+.014)],[b,S,.065],2434858,"trim",.029),i.box([x,M,_*(r+.047)],[b-.075,S-.077,.035],ts,"glass",.017),i.box([x,M+S*.38,_*(r+.069)],[b-.108,.017,.007],7041649,"trim"),i.box([x-.119,M,_*(r+.069)],[.016,S-.087,.009],je,"trim")}for(const x of[-1,1]){if(i.box([f,a-.115,x*r],[d-.063,.056,.06],11382438,"chrome",.019),i.box([f,a-.166,x*(r+.002)],[d-.17,.018,.036],je,"trim"),i.box([f,1.016,x*(r+.006)],[d-.109,.021,.036],7764091,"trim"),i.box([c+.089,a-.303,x*(r+.021)],[.093,.037,.021],11677982,"lens"),s){i.box([f,1.671,x*r],[d-.396,.897,.018],14738144,"body",.009),i.box([f,1.003,x*(r+.036)],[d-.19,.095,.044],3290427,"rubber",.014);for(const[M,_]of[[0,2703211],[1,10695743]])i.grid((b,S)=>Ye(f-1.3+2.63*b,1.341+.15*b+.041*(S+M*1.72)+.043*Math.sin(6*b),x*(r+.021)),16,2,[0,0,x],_,"trim")}else{m(c+1.027,1.897,x,1.272,.586),m(u-.677,1.834,x,.969,.632);const M=c+2.35;i.box([M,1.401,x*(r+.018)],[.693,1.952,.041],8224376,"trim",.021),i.box([M,1.411,x*(r+.043)],[.637,1.907,.026],t,"body",.012),i.box([M,1.861,x*(r+.069)],[.375,.535,.035],ts,"glass",.015),i.box([M+.21,1.277,x*(r+.083)],[.058,.157,.037],je,"trim",.015),i.box([M,.356,x*(r+.061)],[.711,.06,.252],8750206,"chrome"),i.box([c+.573,.741,x*(r+.011)],[.807,.435,.047],9803662,"trim",.017),i.box([c+.573,.741,x*(r+.038)],[.77,.395,.013],t,"body"),i.box([c+.784,.87,x*(r+.054)],[.083,.022,.021],_r,"trim");for(let _=0;_<7;_++)i.box([u-.533,1.085+_*.04,x*(r+.026)],[.495,.013,.024],7632502,"trim");for(let _=0;_<3;_++)i.grid((b,S)=>Ye(Hn(c+.081,u-.343,b),1.141+.061*_+.041*S+.249*b*b-.055*Math.sin(b*2*Gi),x*(r+.071)),30,2,[0,0,x],_===1?8160905:e,"body");for(const _ of[c+.2,M+.296,u-.235])i.box([_,.59,x*(r+.036)],[.096,.036,.019],15897141,"lens")}i.box([c-.031,.892,x*(r-.129)],[.091,.63,.156],10297884,"lens",.042),i.box([c-.081,.962,x*(r-.129)],[.009,.111,.135],14867406,"lens"),i.box([c-.083,1.16,x*(r-.129)],[.007,.064,.125],14119971,"lens")}if(i.box([c-.036,a-.14,0],[.061,.049,.65],11083294,"lens",.019),s){i.box([c-.031,1.37,0],[.064,1.665,.017],4276292,"trim");for(const x of[-1,1]){i.box([c-.03,1.729,x*.432],[.07,.819,.791],12830407,"trim",.037),i.box([c-.065,1.729,x*.432],[.035,.787,.759],t,"body",.017);for(const[M,_]of[[0,2507635],[1,11481914]])i.grid((b,S)=>Ye(c-.087,1.45+.34*b+.076*Math.sin(b*3.7)+.058*S+.14*M,x*(.092+.597*b)),14,2,[-1,0,0],_,"trim")}i.box([c-.069,1.19,.243],[.056,.059,.239],je,"trim",.019)}else{i.box([c-.037,1.982,0],[.074,.503,1.143],4802632,"trim",.036),i.box([c-.074,1.982,0],[.043,.448,1.074],ts,"glass",.021),i.cylinder([c-.07,1.126,.21],[c-.294,1.126,.21],.334,_r,"rubber",40),i.cylinder([c-.295,1.126,.21],[c-.311,1.126,.21],.327,4474443,"trim",40),i.cylinder([c-.311,1.126,.21],[c-.317,1.126,.21],.169,8159872,"chrome",32);for(const x of[-.979,-.614])i.line([[c-.041,.813,x],[c-.167,.837,x],[c-.164,a,x],[c+.257,a+.197,x],[c+.626,a+.041,x]],.023,ci,"chrome",7);for(let x=0;x<8;x++)i.cylinder([c-.167,1+x*.261,-.98],[c-.167,1+x*.261,-.614],.019,ci,"chrome");i.box([c+.887,a+.123,.117],[.887,.239,.66],14737870,"body",.069);for(let x=0;x<9;x++)i.box([c+.548+.08*x,a+.119,.448],[.042,.118,.007],6054751,"trim");i.box([.02,a+.062,.01],[.616,.124,.612],6646116,"glass",.042);for(const x of[-.922,.922]){i.cylinder([c+.48,a+.142,x],[u-.628,a+.142,x],.031,ci,"chrome");for(const M of[c+.53,f,u-.66])i.cylinder([M,a-.02,x],[M,a+.142,x],.023,ci,"chrome")}i.cylinder([u-.4,a,.556],[u-.6,a+.497,.514],.006,je,"trim")}return i.finish(n)}const We=(n,t,e)=>new q(n,t,e),on=n=>new Bt(n),kn=on(12171437),Mn=on(6646122),d3=on(3753041),ri=on(15855845),Yo=on(13159370),p3=on(4218405),ia=on(2963774),En=on(8419183);function m3(n,t,e,i){const{cylAxis:s,signMesh:o,placeSign:r,rnd:a}=i,c=(D,k)=>e.heightAt(D,k),l=(D,k,W=.036,$=Mn)=>s(n,D,k,W,$,0,7,!1),u=(D,k,W,$,Z,et,lt="#714782")=>{const N=o(D,{w:k,h:W,bg:lt,fg:"#fcfcf5"});t.add(r(N,$.x,$.y,$.z,Z,et))};function h(D,k,W,$,Z,et=1){const lt=new xi(D.map(([it,ut])=>We(it,0,ut)),!1,"centripetal"),N=Math.ceil(lt.getLength()/.64),tt=Math.ceil((W-k)/1.45);let at;for(let it=0;it<=N;it++){const ut=lt.getPointAt(it/N),Rt=lt.getTangentAt(it/N),Et=[];for(let Pt=0;Pt<=tt;Pt++){const zt=k+(W-k)*Pt/tt,Ht=ut.x-Rt.z*zt,G=ut.z+Rt.x*zt;Et.push(We(Ht,c(Ht,G)+$,G)),it&&Pt&&n.quad(at[Pt-1],at[Pt],Et[Pt],Et[Pt-1],Z,et)}if(it&&et===1)for(const Pt of[0,tt]){const zt=We(0,-.18,0);n.quad(at[Pt],Et[Pt],Et[Pt].clone().add(zt),at[Pt].clone().add(zt),En,7)}at=Et}}const d=[[-742.6,-289.7],[-732,-290.2],[-724,-291.5],[-717,-296.6],[-713,-303],[-707,-315],[-714,-330],[-719,-341],[-724,-352]];h(d,-4.4,4.2,.09,En),h([[-766.8,-316.1],[-763,-311.8],[-761.4,-303.4]],-8.67,4.62,.077,En),h([[-762,-311],[-755.1,-311],[-752.8,-309.8]],-3.54,2.38,.112,En),h([[-742.6,-290],[-739,-290.1],[-733,-290.2]],-5.7,5.8,.101,En),h([[-708,-329],[-702,-324.5],[-694,-318]],-7.5,6.1,.111,En),h(d.slice(1,6),-4.58,-4.37,.154,kn,7),h(d.slice(1,6),-3.13,-3.04,.113,ri,10),h(d.slice(0,2),-.05,.05,.121,ri,10),h([[-740,-290],[-739.9,-294.45]],-.19,.19,.159,ri,10),h([[-718.8,-294],[-712.6,-301],[-701,-317.2]],-1.6,10.8,.108,En),h([[-725,-291],[-717.1,-290.6],[-709,-286.3]],-3.6,3,.134,En),h([[-706,-334.6],[-697,-334.4],[-690.72,-330.1]],-3.23,2.86,.11,En),h([[-708,-313],[-697,-327],[-694,-333]],-5.3,6,.121,En),h([[-699,-323],[-686,-317]],-4.5,4.4,.155,En),h([[-732,-285.77],[-726,-285.124],[-720,-284],[-716,-287]],-1.812,2.824,.131,En),h([[-724.85,-285.9],[-723.1,-284.83],[-722.45,-283.7],[-722.67,-282.4],[-723.93,-280.6]],-1.34,.073,.163,En),h([[-724.85,-285.9],[-723.1,-284.83],[-722.45,-283.7],[-722.67,-282.4],[-723.93,-280.6]],.057,.267,.217,kn,7),h([[-720,-287.3],[-725,-282],[-728,-269],[-730,-260]],-3,3,.118,En),h([[-730,-284.02],[-724,-280.86],[-721,-277.67]],-2.67,1.63,.085,En),h([[-723.93,-280.6],[-726.6,-274.2],[-729,-266]],.057,.267,.217,kn,7),h([[-732,-285.9],[-727.73,-285.92],[-724.85,-285.9]],.044,.247,.202,kn,7),h([[-725.62,-292.74],[-720,-294.2],[-714.56,-296.6]],-1.28,1.48,.126,En);for(let D=0;D<5;D++){const k=-293.21+D*1.26;h([[-726,k],[-724.25,k-.34]],-.3,.3,.139,ri,10)}const f=(D,k,W,$,Z=.06)=>h([[D,k],[W,$]],-Z/2,Z/2,.174,ri,10);for(const D of[-727.7,-726.84]){const k=Array.from({length:17},(W,$)=>[D+.257*Math.cos($*Math.PI/8),-293.12+.257*Math.sin($*Math.PI/8)]);h(k,-.039,.039,.135,ri,10)}f(-727.7,-293.12,-727.41,-293.6),f(-727.41,-293.6,-726.98,-293.57),f(-727.7,-293.12,-727.25,-293.12),f(-727.25,-293.12,-726.98,-293.57),f(-726.84,-293.12,-727.02,-293.73),f(-727.41,-293.6,-727.25,-293.12);for(let D=0;D<5;D++)f(-713.5+1.6*D,-295.7-2.09*D,-709.2+1.6*D,-292.4-2.09*D,.105);const g=(D,k)=>[-709+D*.793+k*.61,-330+D*.61-k*.793],v=(D,k)=>f(...D,...k,.115);for(const D of[0,2.55,5.1,7.65,10.95,14.25])v(g(D,0),g(D,5));v(g(0,5),g(14.25,5));for(const D of[9.3,12.6]){const k=Array.from({length:17},(et,lt)=>g(D+.49*Math.cos(lt*.326+.84),2.6+.49*Math.sin(lt*.326+.84)));h(k,-.067,.067,.179,ri,10),v(g(D-.24,3.55),g(D-.08,2.62)),v(g(D-.13,2.62),g(D+.58,2.62)),v(g(D+.58,2.62),g(D+.83,2.16));const[W,$]=g(D-.24,3.71),Z=c(W,$)+.181;for(let et=0;et<16;et++){const lt=N=>We(W+.16*Math.cos(N),Z,$+.16*Math.sin(N));n.tri(We(W,Z,$),lt(et*.3927),lt((et+1)*.3927),ri,10,[0,0],[1,0],[0,1])}for(let et=0;et<3;et++)v(g(D-1.5+et,0),g(D-1+et,0))}function p(D,k,W,$,Z,et=1){const lt=Math.hypot(W-D,$-k),N=(W-D)/lt,tt=($-k)/lt,at=et*tt,it=-et*N,ut=(zt,Ht,G=.18)=>We(D+N*zt+G*at,Z+Ht,k+tt*zt+G*it),Rt=(zt,Ht,G,C,V,X=0,J=.18)=>{n.quad(ut(zt,G,J),ut(Ht,G,J),ut(Ht,C,J),ut(zt,C,J),V,X)};function Et(zt,Ht,G,C,V,X=d3){Rt(zt-.07,Ht+.07,G-.075,C+.075,Mn,0,.2),Rt(zt,Ht,G,C,X,6,.224);for(let J=0;J<=V;J++){const Q=zt+(Ht-zt)*J/V;Rt(Q-.033,Q+.033,G,C,Yo,0,.244)}l(ut(zt,G,.26),ut(Ht,G,.26),.052,Yo),l(ut(zt,C,.26),ut(Ht,C,.26),.067,Mn)}function Pt(zt,Ht,G=!1){Rt(zt-.14,Ht+.14,-.25,3.33,Mn,0,.18),Rt(zt,Ht,-.16,3.23,G?ri:ia,G?12:11,.21);const C=Math.ceil((Ht-zt)/.86);for(let V=0;V<=C;V++){const X=zt+(Ht-zt)*V/C;Rt(X-.054,X+.054,-.18,3.28,G?kn:Mn,0,.232)}if(G)for(const V of[1.01,2.06,3.2])Rt(zt,Ht,V,V+.061,kn,0,.245);else Et(zt,Ht,2.49,3.09,C)}return{p:ut,panel:Rt,window:Et,door:Pt,L:lt,nx:at,nz:it}}const m=Math.min(...[[-699.5,-283.4],[-680.2,-315.3],[-690.2,-323],[-706.3,-288.6]].map(D=>c(...D))),x=p(-689.6,-317,-702.2,-300.8,m,-1);x.window(1.3,3.7,1.98,2.57,2),x.panel(4.4,5.75,-.1,2.74,kn,11);for(const D of[6.8,10.5,14.2])x.window(D,D+2.8,1.98,2.53,3);x.door(15.8,20.46,!0);for(const[D,k]of[[14.34,"#268797"],[13.39,"#5274a2"]])u(["VOILE","École du lac"],.83,1.98,x.p(D,1.62,.31),x.nx,x.nz,k);const M=x.p(17.93,4.12,-1.7);n.box(M.x,M.y,M.z,5.7,.64,4.02,Math.atan2(16.2,-12.6),Yo,11),n.box(M.x,M.y+.64,M.z,5.8,.08,4.14,Math.atan2(16.2,-12.6),Mn);const _=p(-706.3,-288.6,-698.9,-298.2,m);_.window(.82,6.35,2.11,2.77,5),_.door(7.5,11,!0);const b=p(-699.5,-283.4,-706.3,-288.6,m);u(["Base de Voile","Lac de Vaivre"],4.45,1.18,b.p(4.65,3.35,.24),b.nx,b.nz),b.window(3,8.15,2.08,2.62,4),b.panel(.81,2,-.12,2.65,kn,11);const S=p(-702.2,-300.8,-698.9,-298.2,m,-1);u(["Tous à l’eau !"],2.95,.96,S.p(2.1,3.24,.21),S.nx,S.nz,"#518cb1");for(let D=0;D<3;D++){const k=x.p(12+D*1.16,3.8,-1.92);l(k,k.clone().add(We(.19,1.18,0)),.053,kn)}const A=x.p(4,4.1,-3);n.box(A.x,A.y,A.z,.87,1.25,.97,.65,Yo,3),n.box(A.x,A.y+1.25,A.z,1.21,.1,1.25,.65,Mn);for(const D of[-.25,.25])n.cyl(A.x+D,A.y+1.33,A.z,.13,.14,.29,Mn);const E=x.p(1.38,4,-4.75),y=E.clone().add(We(0,4.14,0));l(E,y,.032,kn),l(y.clone().add(We(-.31,-.08,-.14)),y.clone().add(We(.31,-.08,.14)),.046,Mn);for(const D of[-1,1])l(y.clone().add(We(0,-.55,0)),E.clone().add(We(0,0,D*1.41)),.008,Mn);function w(D,k,W){for(let Z=0;Z<D.length;Z++){const et=D[Z],lt=D[(Z+1)%D.length],N=p(...et,...lt,k);N.panel(0,N.L,-.94,W,Yo,11,0),N.panel(0,N.L,W,W+.09,Mn,0,0)}const $=D.map(Z=>new Dt(...Z));for(const Z of Wn.triangulateShape($,[])){const[et,lt,N]=Z.map(tt=>We(D[tt][0],k+W,D[tt][1]));n.tri(et,lt,N,Mn,7,[0,0],[1,0],[0,1])}}const T=new Set;for(const D of e.buildings){const[k,W]=D.r[0];if(!(k===-684.1&&W===-324.5||k===-681.7&&W===-354.1||k===-699.4&&W===-351.1))continue;T.add(D);const $=D.r.slice(0,-1);if(w($,1.21,D.h),k===-681.7)p(-691.9,-340.9,-698.7,-346,1.21).door(.63,7.84);else if(k===-684.1){const Z=p(-686.4,-341.8,-676.6,-334.3,1.21,-1);Z.door(.54,5.3),Z.door(6.6,11.8);const et=p(-676.6,-334.3,-684.1,-324.5,1.21,-1);et.window(.75,6.5,2.23,2.89,6),et.panel(.62,6.7,.1,2.12,on(8805195),8),u(["Merci à tous"],2.2,.75,et.p(3.21,1.42,.23),et.nx,et.nz,"#46525e")}}function R(D,k,W,$){const Z=c(D,k)+.14,et=Math.cos(W),lt=Math.sin(W),N=(tt,at,it)=>We(D+tt*et-it*lt,Z+at,k+tt*lt+it*et);for(const tt of[-1.4,1.4])for(const at of[-.71,.71])l(N(tt,-.12,at),N(tt,2.86,at),.038,kn);for(let tt=0;tt<$;tt++){const at=.19+tt*.66;for(const it of[-1.4,1.4])l(N(it,at,-.72),N(it,at,.72),.04,kn);for(const it of[-1,1])for(let ut=0;ut<16;ut++){const Rt=zt=>{const Ht=zt*4.06-2.03,G=it*(.04+.56*Math.pow(Math.sin(Math.PI*zt),.55)),C=.12*(2*zt-1)**2;return[N(Ht,at+C,G),N(Ht,at+.17+C,G*.96),N(Ht,at+.32+C,G*.61),N(Ht,at+.38+C,0)]},Et=Rt(ut/16),Pt=Rt((ut+1)/16);for(let zt=0;zt<3;zt++)n.quad(Et[zt],Pt[zt],Pt[zt+1],Et[zt+1],zt===0&&tt%3===1?on(9215924):ri);l(Et[0],Pt[0],.021,Mn)}}}R(-709.9,-292,.65+Math.PI/2,4),R(-705.4,-288.9,.61,4),R(-709.5,-280.4,.66,3);function I(D,k,W,$,Z,et=!1){const lt=p(D,k,W,$,0),N=(it,ut)=>{const Rt=lt.p(it,ut,0);return Rt.y+=c(Rt.x,Rt.z)+.14,Rt},tt=Math.ceil(lt.L/(et?.166:2.05)),at=et?on(14998971):Mn;for(let it=0;it<=tt;it++){const ut=it===0||it===tt;l(N(lt.L*it/tt,-.02),N(lt.L*it/tt,Z+(ut?.17:0)),ut?.077:et?.027:.04,at)}for(const it of[.09,Z])l(N(0,it),N(lt.L,it),et?.06:.025,at);if(!et)for(let it=0;it<lt.L;it+=.135)l(N(it,.095),N(it,Z),.0076,Mn)}I(-712.8,-289.4,-714.4,-282.8,1.5,!0),I(-714.4,-282.8,-712.5,-274.1,1.52),I(-712.8,-289.4,-707.6,-295.8,1.5);const F=o([],{w:.47,h:.47,bg:"transparent",picto(D,k,W){D.fillStyle="#255592",D.strokeStyle="#c42821",D.lineWidth=k*.091,D.beginPath(),D.arc(k*.5,W*.5,k*.439,0,Math.PI*2),D.fill(),D.stroke();for(const $ of[-.29,.29])D.beginPath(),D.moveTo(k*(.5-$),W*.21),D.lineTo(k*(.5+$),W*.79),D.stroke()}}),P=c(-695.9,-325.85);l(We(-695.9,P,-325.85),We(-695.9,P+1.343,-325.85),.026,kn),t.add(r(F,-695.93,P+1.14,-325.84,-.91,.413));for(let D=0;D<15;D++){const k=-696.3+2.4*a(),W=-320.03+.86*a();n.blob(k,c(k,W)+1.22,W,.538,1.228+.24*a(),.513,on(5530924),a)}function z(D,k,W,$){const Z=c(D,k),et=$?0:.19,lt=(N,tt)=>We(D+et*(W-tt)+.3*N*Math.sin(tt*2.7),Z+W-tt,k+N+.11*Math.sin(tt*3));l(We(D,Z,k),We(D+et*W,Z+W,k),.052,Mn);for(let N=0;N<24;N++){const tt=N/24,at=(N+1)/24,it=ut=>ut*($?.217:.323);n.quad(lt(0,3*tt),lt(it(tt),3*tt),lt(it(at),3*at),lt(0,3*at),$?[on(1917061),ri,on(12790843)][N>>3]:ri)}}z(-710.8,-293.4,6.2,!1),z(-693.8,-326.4,8.15,!0);const L=[[-729.46,-295.44],[-736,-296],[-740.4,-298.6],[-741.3,-306.5],[-742.6,-312.5],[-744.7,-317.1],[-747.56,-321.4],[-751.8,-325.6],[-753.68,-329.2],[-754.72,-334.43]];for(let D=1;D<L.length;D++){const k=p(...L[D-1],...L[D],0),W=Math.ceil(k.L/2.35),$=(Z,et)=>{const lt=k.p(Z,et,0);return lt.y+=c(lt.x,lt.z),lt};for(let Z=0;Z<W;Z++){const et=Z*k.L/W,lt=(Z+1)*k.L/W;n.quad($(et,-.08),$(lt,-.08),$(lt,1.76),$(et,1.76),on(6911356),11),l($(et,0),$(et,1.84),.066,ia);for(const N of[.15,1.13,1.75])l($(et,N),$(lt,N),.031,ia)}}const U=-740.912,O=-300.27,j=c(U,O);l(We(U,j,O),We(U,j+3.1,O),.045,kn);const Y=o([],{w:2.16,h:.49,bg:"#194494",picto(D,k,W){D.fillStyle="#eee";for(let $=0;$<4;$++){const Z=$*k/4;D.beginPath(),D.moveTo(Z,W*.5);for(const[et,lt]of[[.5,0],[1,0],[.5,.5],[1,1],[.5,1]])D.lineTo(Z+et*k/4,lt*W);D.fill()}}});t.add(r(Y,U,j+1.04,O+.12,-.23,1));const ot=o([],{w:.66,h:.697,bg:"#edf0ed",picto(D,k,W){D.fillStyle=D.strokeStyle="#282d32",D.lineWidth=.039*k,D.strokeRect(4,4,k-8,W-8),D.font="bold "+Math.round(k*.12)+"px Arial",D.textAlign="center",D.fillText("FIN DE ZONE",.5*k,.166*W),D.beginPath(),D.arc(k*.5,W*.547,.255*k,0,Math.PI*2),D.stroke(),D.font="bold "+Math.round(k*.266)+"px Arial",D.fillText("30",.5*k,.633*W);for(const $ of[0,.054,.108])D.lineWidth=.018*k,D.beginPath(),D.moveTo(.014*k,W*(1-$)),D.lineTo(k*(.828-$),.197*W),D.stroke()}});t.add(r(ot,U,j+1.79,O+.11,-.23,1));const ft=o(["STOP"],{w:.689,h:.689,bg:"transparent",sizes:[.319],picto(D,k,W){D.beginPath();for(let $=0;$<8;$++){const Z=$*Math.PI/4+Math.PI/8;D.lineTo(k*(.5+.493*Math.sin(Z)),W*(.5+.493*Math.cos(Z)))}D.closePath(),D.fillStyle="#be2c30",D.fill(),D.strokeStyle="#f8f6ea",D.lineWidth=.036*k,D.stroke()}});t.add(r(ft,U+.059,j+2.56,O+.092,.542,.843));const Mt=[[-737.14,-294.93,7.59],[-755.78,-318.53,7.51],[-765.5,-335,7.8]];let nt;for(const[D,k,W]of Mt){const $=c(D,k);n.cyl(D,$-.05,k,.14,.088,W,Mn,7,9);const Z=We(D,$+W-.2,k);if(nt)for(const et of[0,.28]){const lt=N=>nt.clone().lerp(Z,N).add(We(0,-et-2.7*N*(1-N),et));for(let N=0;N<20;N++)l(lt(N/20),lt((N+1)/20),.013,ia)}nt=Z}for(let D=0;D<37;D++){const k=D/36,W=-739.43+k*13.8,$=-283.04-.62*Math.cos(k*2.7)+.75*(a()-.5),Z=c(W,$);n.blob(W,Z+.535,$,.65+.44*a(),.82+.45*a(),.82,on(5399339).multiplyScalar(.62+.67*a()),a);for(let et of[-1,1])n.tuft(W,Z+.06,$+et*.8,.79+.52*a(),.45,on(7831625),a,86)}for(let D=0;D<38;D++){const k=D/38,W=-739+6*k+(a()-.5)*2,$=-282+15*k;n.blob(W,c(W,$)+.42,$,.66+.74*a(),.38+.63*a(),1.1,on(D%4?6583083:5071148),a)}for(let D=0;D<18;D++){const k=-741.27+D*.189,W=-315+D,$=D>5&&D<10,Z=$?1.73:1.17+.28*a();n.blob(k,c(k,W)+Z,W,1.49,Z,1.54,on($?6890042:3755305),a)}for(const[D,k,W,$]of[[-694,-326,2.25,1.5],[-686,-320,1.2,2.1],[-720,-283.6,2.1,1.35],[-715,-280,2.3,1.6],[-688,-322.6,1.4,2.6],[-692,-332,1.7,1.25],[-704,-337,2.4,1.5],[-706,-336,1.75,1.5]])for(let Z=0;Z<12;Z++){const et=2.4*Z,lt=D+Math.sin(et)*W*a(),N=k+Math.cos(et)*W*a();n.blob(lt,c(lt,N)+$*.39,N,.47+a()*.6,$*(.23+.46*a()),.76,p3.clone().multiplyScalar(.64+.93*a()),a)}return T}function g3(n){let t=n*117;const e=()=>(t=t*16807%2147483647)/2147483647,i=[],s=[],o=[],r=(c,l,u)=>{i.push(c.x,c.y,c.z),s.push(l.x,l.y,l.z),o.push(u*(.87+.28*e()),u,u*(.61+.62*e()))};for(let c=0;c<n;c++){const l=2.399963*c,u=(c+.5)/n*1.52-.52,h=Math.sqrt(1-u*u),d=new q(h*Math.cos(l),u,h*Math.sin(l)),f=new q(-Math.sin(l),0,Math.cos(l)),g=new q().crossVectors(d,f),v=1+.041*Math.sin(l*7+u*13)+.043*Math.sin(l*11-u*8)+.12*e(),p=d.clone().multiplyScalar(v-.16),m=(.74+.62*e())*(.63+.52*u);for(let x=0;x<7;x++){const M=x*2.4+l,_=f.clone().multiplyScalar(Math.cos(M)).addScaledVector(g,Math.sin(M)),b=new q().crossVectors(_,d),S=p.clone().addScaledVector(d,x*.026),A=S.clone().addScaledVector(_,.077).addScaledVector(d,.049),E=A.clone().addScaledVector(_,.068).addScaledVector(d,.017);E.y-=e()*.052;const y=A.clone().addScaledVector(b,.036),w=A.clone().addScaledVector(b,-.036),T=d.clone().addScaledVector(_,-.32).addScaledVector(b,e()-.5);T.y+=.36,T.normalize();const R=m*(.7+.16*x);r(S,T,R*.44),r(y,T,R),r(E,T,R*1.15),r(S,T,R*.44),r(E,T,R*1.15),r(w,T,R*.93)}}const a=new we;for(const[c,l]of Object.entries({position:i,normal:s,color:o}))a.setAttribute(c,new Xt(l,3));return a}function v3(n,t,e){const i=g3(e?125:390),s=new oe({vertexColors:!0,side:ze,roughness:.8});s.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      // Les limbes sont translucides et gardent la normale du houppier.
      normal *= faceDirection;
    `)};const o=new Map;for(const a of t){const c=Math.floor(a.x/16)+":"+Math.floor(a.z/16);o.has(c)||o.set(c,[]),o.get(c).push(a)}const r=new nn;for(const a of o.values()){const c=new Si(i,s,a.length);a.forEach(({x:l,y:u,z:h,rx:d,ry:f,rz:g,color:v},p)=>{r.position.set(l,u,h),r.rotation.y=Math.sin(l+h)*.4,r.scale.set(d,f,g),r.updateMatrix(),c.setMatrixAt(p,r.matrix),c.setColorAt(p,v.clone().multiplyScalar(1.48))}),c.name="repousses",n.add(c)}}let gi;function x3(){if(gi)return gi;const n=1024,t=new Uint8Array(n*n*4);let e=1344;const i=()=>(e=e*16807%2147483647)/2147483647,s=document.createElement("canvas");s.width=s.height=n;const o=s.getContext("2d");function r(c,l,u,h,d){o.beginPath(),o.moveTo(c,l);const f=[];for(let g=0;g<h;g++)u+=(i()-.5)*.49,c+=Math.cos(u)*5+(i()-.5)*4,l+=Math.sin(u)*5+(i()-.5)*4,o.lineTo(c,l),d>.6&&i()<.043&&f.push([c,l,u+(i()>.5?.96:-.96)]);o.lineWidth=d,o.stroke();for(const g of f)r(...g,h*.32,d*.52)}for(let c=0;c<5;c++)r(200+i()*624,200+i()*624,i()*6.28,38+i()*70,.5+i()*.94);const a=o.getImageData(0,0,n,n).data;for(let c=0;c<n;c++)for(let l=0;l<n;l++){const u=4*(l+n*c),h=Math.min(1,l*.02,c*.02,(n-l)*.02,(n-c)*.02);t[u]=255*(.6*i()+.4*i()),t[u+1]=a[u+3]*h,t[u+2]=255*Math.pow(i(),11),t[u+3]=255}return gi=new jn(t,n,n),gi.wrapS=gi.wrapT=_n,gi.magFilter=He,gi.minFilter=Gn,gi.generateMipmaps=!0,gi.anisotropy=4,gi.needsUpdate=!0,gi}const M3=`
  uniform sampler2D gritMap;
  vec3 aggregate(vec2 p) {
    vec3 a = texture2D(gritMap,p*.25).rgb;
    vec3 b = texture2D(gritMap,mat2(.8,.6,-.6,.8)*p*.096).rgb;
    float grit = .34 + a.r * .81 + b.r*.39 + .55*a.b + .21*b.b;
    return vec3(grit*(1.-.49*b.g-.35*a.g)) + (b.b-.1)*vec3(.09,.04,-.03);
  }
`;class _3{constructor(){this.shrubs=[],this.pos=[],this.nrm=[],this.col=[],this.pat=[],this.uv=[]}tri(t,e,i,s,o,r,a,c,l){const u=new q().subVectors(e,t),h=new q().subVectors(i,t),d=u.cross(h).normalize();[[t,r],[e,a],[i,c]].forEach(([f,g],v)=>{const p=l?l[v]:d;this.pos.push(f.x,f.y,f.z),this.nrm.push(p.x,p.y,p.z),this.col.push(s.r,s.g,s.b),this.pat.push(o),this.uv.push(g[0],g[1])})}quad(t,e,i,s,o,r=0,a){if(!a){const c=t.distanceTo(e),l=t.distanceTo(s);a=[[0,0],[c,0],[c,l],[0,l]]}this.tri(t,e,i,o,r,a[0],a[1],a[2]),this.tri(t,i,s,o,r,a[0],a[2],a[3])}box(t,e,i,s,o,r,a,c,l=0,u=!0){const h=Math.cos(a),d=Math.sin(a),f=(m,x,M)=>new q(t+m*h-M*d,e+x,i+m*d+M*h),g=s/2,v=r/2,p=[f(-g,0,-v),f(g,0,-v),f(g,0,v),f(-g,0,v),f(-g,o,-v),f(g,o,-v),f(g,o,v),f(-g,o,v)];this.quad(p[0],p[1],p[5],p[4],c,l),this.quad(p[1],p[2],p[6],p[5],c,l),this.quad(p[2],p[3],p[7],p[6],c,l),this.quad(p[3],p[0],p[4],p[7],c,l),u&&this.quad(p[4],p[5],p[6],p[7],c,l)}blob(t,e,i,s,o,r,a,c,l=9,u=1){l===9&&(this.shrubs.push({x:t,y:e,z:i,rx:s,ry:o,rz:r,color:a}),s*=.91,o*=.91,r*=.91);const h=b3(u),d=[],f=[],g=new Map;for(let v=0;v<h.count;v++){const p=`${h.getX(v).toFixed(3)},${h.getY(v).toFixed(3)},${h.getZ(v).toFixed(3)}`;g.has(p)||g.set(p,.9+.2*c());const m=g.get(p),x=Math.max(h.getY(v),-.35);d.push(new q(t+h.getX(v)*s*m,e+x*o*m,i+h.getZ(v)*r*m)),f.push(new q(h.getX(v)/s,Math.max(x,0)/o+.15/o,h.getZ(v)/r).normalize())}for(let v=0;v<d.length;v+=3){const p=.9+.2*c(),m=a.clone().multiplyScalar(p*(.7+.35*Math.max(0,(d[v].y-e)/o)));this.tri(d[v],d[v+1],d[v+2],m,l,[d[v].x,d[v].y+d[v].z],[d[v+1].x,d[v+1].y+d[v+1].z],[d[v+2].x,d[v+2].y+d[v+2].z],[f[v],f[v+1],f[v+2]])}}tuft(t,e,i,s,o,r,a,c=26){for(let l=0;l<c;l++){const u=a()*Math.PI*2,h=.25+.6*a(),d=s*(.6+.5*a()),f=.008+.008*a(),g=Math.cos(u),v=Math.sin(u),p=he(t+g*o*a()*.4-v*f,e,i+v*o*a()*.4+g*f),m=he(p.x+v*2*f,e,p.z-g*2*f),x=he(t+g*d*h*.5,e+d*.7,i+v*d*h*.5),M=he(t+g*d*h,e+d*(.95-.3*h),i+v*d*h),_=r.clone().multiplyScalar(.75+.5*a()),b=he(g*.3,1,v*.3).normalize(),S=he(x.x-v*.75*f,x.y,x.z+g*.75*f),A=he(x.x+v*.75*f,x.y,x.z-g*.75*f);this.tri(p,m,A,_.clone().multiplyScalar(.7),0,[0,0],[1,0],[1,1],[b,b,b]),this.tri(p,A,S,_.clone().multiplyScalar(.85),0,[0,0],[1,1],[0,1],[b,b,b]),this.tri(S,A,M,_,0,[0,1],[1,1],[0,2],[b,b,b])}}cyl(t,e,i,s,o,r,a,c=0,l=8){for(let u=0;u<l;u++){const h=u/l*Math.PI*2,d=(u+1)/l*Math.PI*2,f=(g,v,p)=>new q(t+Math.cos(g)*v,p,i+Math.sin(g)*v);this.quad(f(h,s,e),f(d,s,e),f(d,o,e+r),f(h,o,e+r),a,c,[[h*s,0],[d*s,0],[d*s,r],[h*s,r]])}}dome(t,e,i,s,o,r=7){for(let l=0;l<10;l++)for(let u=0;u<4;u++){const h=l/10*Math.PI*2,d=(l+1)/10*Math.PI*2,f=u/4*Math.PI/2,g=(u+1)/4*Math.PI/2,v=(p,m)=>new q(t+Math.cos(p)*Math.cos(m)*s,e+Math.sin(m)*s,i+Math.sin(p)*Math.cos(m)*s);this.quad(v(h,f),v(d,f),v(d,g),v(h,g),o,r,[[h*4,f*4],[d*4,f*4],[d*4,g*4],[h*4,g*4]])}}geometry(){const t=new we;return t.setAttribute("position",new Xt(this.pos,3)),t.setAttribute("normal",new Xt(this.nrm,3)),t.setAttribute("color",new Xt(this.col,3)),t.setAttribute("pat",new Xt(this.pat,1)),t.setAttribute("puv",new Xt(this.uv,2)),t.computeBoundingSphere(),t}}const y3=[],b3=n=>y3[n]??=new yr(1,n).getAttribute("position"),Lt=(n,t,e)=>new Bt().setRGB(n,t,e,Ke),he=(n,t,e)=>new q(n,t,e);function Ns(n,t,e,i,s,o=0,r=12,a=!0){const c=new q().subVectors(e,t).normalize(),l=Math.abs(c.y)<.9?he(0,1,0):he(1,0,0),u=new q().crossVectors(c,l).normalize(),h=new q().crossVectors(c,u),d=(f,g)=>f.clone().addScaledVector(u,Math.cos(g)*i).addScaledVector(h,Math.sin(g)*i);for(let f=0;f<r;f++){const g=f/r*Math.PI*2,v=(f+1)/r*Math.PI*2;n.quad(d(t,g),d(t,v),d(e,v),d(e,g),s,o),a&&(n.tri(t,d(t,v),d(t,g),s,o,[0,0],[1,0],[0,1]),n.tri(e,d(e,g),d(e,v),s,o,[0,0],[1,0],[0,1]))}}function va(n,{w:t,h:e,bg:i="#5b2a86",fg:s="#ffffff",border:o=null,sizes:r=null,weight:a="700",align:c="center",picto:l=null}){const h=document.createElement("canvas");h.width=Math.round(256*t),h.height=Math.round(256*e);const d=h.getContext("2d");d.fillStyle=i,d.fillRect(0,0,h.width,h.height),o&&(d.strokeStyle=o,d.lineWidth=h.height*.06,d.strokeRect(d.lineWidth/2,d.lineWidth/2,h.width-d.lineWidth,h.height-d.lineWidth)),l&&l(d,h.width,h.height),d.fillStyle=s,d.textAlign=c,d.textBaseline="middle",n.forEach((v,p)=>{const m=(r?r[p]:.6/n.length)*h.height;d.font=`${a} ${m}px "Helvetica Neue", Arial, sans-serif`;const x=h.height*(p+.5)/n.length;d.fillText(v,c==="center"?h.width/2:h.height*.12,x,h.width*.92)});const f=new Gs(h);return f.colorSpace=Ke,f.anisotropy=4,new Tt(new Yn(t,e),new oe({map:f,alphaTest:.4,roughness:.6}))}function xa(n,t,e,i,s,o){return n.position.set(t,e,i),n.rotation.y=Math.atan2(s,o),n}function w3(n){return n.onBeforeCompile=t=>{t.uniforms.gritMap={value:x3()},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float pat;
attribute vec2 puv;
varying float vPat;
varying vec2 vPuv;
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPat = pat; vPuv = puv; vWp = (modelMatrix * vec4(position, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
${M3}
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
    vec2 p = vWp.xz + vec2(750.,250.);
    float plaque = sfbm(p * .31) + .36 * sfbm(p*2.7);
    float dust = sfbm(p*.75+21.)*sfbm(p*.127);
    diffuseColor.rgb *= aggregate(p) * (.619 + .578 * plaque + .479*dust);
    diffuseColor.rgb += vec3(.069,.051,.035)*smoothstep(.26,.64,dust);
    roughAdd = -.14;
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
  } else if (pt == 13.) {
    vec2 p = vPuv / vec2(.418,.291);
    p.x += .5*mod(floor(p.y),2.);
    float f = max(.0001,fwidth(p.y));
    float seam = smoothstep(.015,.095+f,fract(p.y));
    float joint = smoothstep(0.,.037+fwidth(p.x),fract(p.x));
    diffuseColor.rgb *= (.98+.145*sh1(floor(p)))*mix(.53,1.13,seam)*mix(.87,1.,joint);
  } else if (pt == 3.) {
    // enduit : grain fin, salissures en pied de mur et sous les appuis
    float n = sfbm(vPuv * 7.) - .5;
    diffuseColor.rgb *= 1. + .08 * n + .04 * (sh1(floor(vPuv * 120.)) - .5);
    diffuseColor.rgb *= mix(.82, 1., smoothstep(.0, .6, vPuv.y));
  } else if (pt == 4.) {
    vec2 fiber = vPuv;
    float grain = sn(fiber*vec2(4.,118.)) + .65*sn(fiber*vec2(19.,278.));
    diffuseColor.rgb *= .6 + .42 * grain + .15 * sn(vWp.xz*1.6);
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
    diffuseColor.rgb *= .22 + .61 * n;
  } else if (pt == 10.) {
    float wear = sfbm(vWp.xz * 3.);
    diffuseColor.rgb *= .8 + .25 * wear;
  } else if (pt == 12.) {
    // Lames des volets roulants avec bord inférieur et ombre du caisson.
    float yy=vPuv.y*25.;
    float shade = mix(.83,1.,smoothstep(.0,.13,fract(yy)));
    diffuseColor.rgb *= mix(shade,.98,smoothstep(.35,1.,fwidth(yy)));
  } else if (pt == 11.) {
    // bardage nervuré (club de la base de voile, IMG_6511) : nervures trapézoïdales tous les 25 cm, un flanc éclairé,
    // l'autre dans l'ombre ; joints de plaques tous les 3 m ; coulures grises sous l'acrotère.
    float u = fract(vPuv.x / .25);
    float rib = smoothstep(.0, .06, u) - smoothstep(.16, .22, u);
    float flank = smoothstep(.22, .26, u) * (1. - smoothstep(.26, .3, u));
    diffuseColor.rgb *= .9 + .12 * rib - .2 * flank;
    diffuseColor.rgb *= 1. - .25 * step(.995, fract(vPuv.x / 3.));
    float drip = sn(vec2(vPuv.x * 3.1, 0.)) * smoothstep(1.2, 4., vPuv.y);
    diffuseColor.rgb *= 1. - .14 * drip * (.5 + .5 * sn(vPuv * vec2(9., .6)));
  }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = clamp(roughnessFactor + roughAdd, .08, 1.);`)},n}function Nh(n,t,e,i){const{cx:s,cz:o,ang:r,L:a,W:c}=e,l=Math.cos(r),u=Math.sin(r),h=(P,z,L)=>he(s+P*l-L*u,z,o+P*u+L*l);let d=1/0,f=-1/0;for(const[P,z]of[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]]){const L=h(P,0,z),U=t.heightAt(L.x,L.z);d=Math.min(d,U),f=Math.max(f,U)}const g=d-.4,v=f+.25,p=v+e.eave,m=Math.tan(e.pitch)*c/2,x=p+m,M=e.wall,_=Lt(.55,.54,.5),b=Lt(.93,.93,.9),S=[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]];for(let P=0;P<4;P++){const[z,L]=S[P],[U,O]=S[(P+1)%4],j=Math.hypot(U-z,O-L);n.quad(h(z,g,L),h(U,g,O),h(U,v,O),h(z,v,L),_,7,[[0,0],[j,0],[j,v-g],[0,v-g]]),n.quad(h(z,v,L),h(U,v,O),h(U,p,O),h(z,p,L),M,3,[[0,0],[j,0],[j,p-v],[0,p-v]])}for(const P of[-1,1]){const z=h(P*a/2,p,-c/2),L=h(P*a/2,p,c/2),U=h(P*a/2,x,0);n.tri(z,L,U,M,3,[0,e.eave],[c,e.eave],[c/2,e.eave+m])}const A=.45,E=.35,y=.18,w=Math.hypot(c/2+A,(c/2+A)*Math.tan(e.pitch));for(const P of[-1,1]){const z=p-A*Math.tan(e.pitch),L=h(-a/2-E,z,P*(c/2+A)),U=h(a/2+E,z,P*(c/2+A)),O=h(a/2+E,x,0),j=h(-a/2-E,x,0),Y=he(0,y,0),ot=[L,U,O,j].map(ft=>ft.clone().add(Y));n.quad(ot[0],ot[1],ot[2],ot[3],e.roof,e.slate?13:2,[[0,w],[a+2*E,w],[a+2*E,0],[0,0]]),n.quad(L,U,O,j,Lt(.42,.38,.33),4),n.quad(L,U,ot[1],ot[0],b,0);for(const ft of[0,1]){const Mt=ft?U:L,nt=ft?O:j;n.quad(Mt,nt,nt.clone().add(Y).add(he(0,.05,0)),Mt.clone().add(Y).add(he(0,.05,0)),b,0)}}for(const P of[-1,1]){const z=P*(c/2+A),L=p-A*Math.tan(e.pitch),U=Lt(.61,.64,.65);Ns(n,h(-a/2-E,L,z),h(a/2+E,L,z),.084,U,0,9);const O=a/2-.14,j=P*(c/2+.09);Ns(n,h(O,L,z),h(O,L-.4,j),.057,U,0,8),Ns(n,h(O,L-.4,j),h(O,g,j),.057,U,0,8);for(let Y=0;Y<6;Y++){const ot=Y/6,ft=h(a/2+.13,x-ot*(x-L)-.13,z*ot);n.box(ft.x,ft.y,ft.z,.48,.15,.11,r,Lt(.47,.37,.28),4)}}n.box(...[h(0,x+y-.02,0)].map(P=>[P.x,P.y,P.z])[0],a+2*E,.14,.26,r,e.roof.clone().multiplyScalar(.8),0);const T=(P,z,L,U,O,j)=>{const Y=[[0,-1],[0,1],[-1,0],[1,0]][P],ot=(D,k,W)=>P<2?h(D,k,Y[1]*(c/2+W)):h(Y[0]*(a/2+W),k,D),ft=Lt(.1,.12,.14);n.quad(ot(z-U/2,L,.02),ot(z+U/2,L,.02),ot(z+U/2,L+O,.02),ot(z-U/2,L+O,.02),ft,6,[[0,0],[U,0],[U,O],[0,O]]);const Mt=.07;n.quad(ot(z-U/2-Mt,L-Mt,.05),ot(z+U/2+Mt,L-Mt,.05),ot(z+U/2+Mt,L,.05),ot(z-U/2-Mt,L,.05),b),n.quad(ot(z-U/2-Mt,L+O,.05),ot(z+U/2+Mt,L+O,.05),ot(z+U/2+Mt,L+O+Mt,.05),ot(z-U/2-Mt,L+O+Mt,.05),b),n.quad(ot(z-U/2-Mt,L,.05),ot(z-U/2,L,.05),ot(z-U/2,L+O,.05),ot(z-U/2-Mt,L+O,.05),b),n.quad(ot(z+U/2,L,.05),ot(z+U/2+Mt,L,.05),ot(z+U/2+Mt,L+O,.05),ot(z+U/2,L+O,.05),b),O>1&&n.quad(ot(z-U/2,L+O/2-.03,.04),ot(z+U/2,L+O/2-.03,.04),ot(z+U/2,L+O/2+.03,.04),ot(z-U/2,L+O/2+.03,.04),b);const nt=ot(z,L-Mt-.06,.08);if(n.box(nt.x,nt.y,nt.z,U+.3,.06,.16,r+(P<2?0:Math.PI/2),Lt(.8,.78,.74),7),j>0){const D=O*j;n.quad(ot(z-U/2,L+O-D,.06),ot(z+U/2,L+O-D,.06),ot(z+U/2,L+O,.06),ot(z-U/2,L+O,.06),Lt(.96,.965,.955),12,[[0,0],[U,0],[U,D],[0,D]]);const k=ot(z,L+O-.045,.096);n.box(k.x,k.y,k.z,U+.02,.08,.105,r+(P<2?0:Math.PI/2),Lt(.74,.75,.73),7)}},R=1.05,I=1.25,F=e.storeys;for(const P of[0,1,2,3]){if(P===3&&e.blue){for(const U of[-1,1])T(P,U*c*.215,v+.86,.98,1.39,.38),T(P,U*c*.215,v+3.46,.98,1.52,U===1?.83:.91);T(P,0,p+.09,.94,1.48,.89);continue}if(P===3&&e.solar){for(const U of[-1,1]){const O=U*1.94;T(3,O,v+1,1.29,1.36,0);for(const j of[-1,1]){const Y=h(a/2+.065,v+1,O+j*.97);n.box(Y.x,Y.y,Y.z,.085,1.39,.56,r,b,12)}}continue}const z=P<2?a:c,L=Math.max(1,Math.floor((z-1.6)/(P<2?3.2:3.4)));for(let U=0;U<F;U++){const O=v+.95+U*2.75;for(let j=0;j<L;j++){const Y=-z/2+z*(j+.5)/L;U===0&&j===(e.doorAt??-1)&&P===e.doorFace||T(P,Y,O,R,I,e.shut??(i()<.4?1:i()*.6))}}P>=2&&(F===2||e.attic)&&T(P,0,p+.45,.8,.9,e.shut??.7)}if(e.doorFace!=null){const P=e.doorFace<2?a:c,z=Math.max(1,Math.floor((P-1.6)/(e.doorFace<2?3.2:3.4))),L=-P/2+P*((e.doorAt??0)+.5)/z,U=[[0,-1],[0,1],[-1,0],[1,0]][e.doorFace],O=(j,Y,ot)=>e.doorFace<2?h(j,Y,U[1]*(c/2+ot)):h(U[0]*(a/2+ot),Y,j);n.quad(O(L-.5,v,.03),O(L+.5,v,.03),O(L+.5,v+2.15,.03),O(L-.5,v+2.15,.03),e.door??Lt(.36,.24,.16),4,[[0,0],[1,0],[1,2.15],[0,2.15]])}for(const[P,z]of e.chimneys??[[a*.3,c*.12]]){const L=h(P,0,z),U=p+(c/2-Math.abs(z))*Math.tan(e.pitch)-.3,O=e.blue?U+1.53:x+.75;n.box(L.x,U,L.z,.42,O-U,.42,r,Lt(.72,.43,.31),8);for(const j of[0,.24])n.box(L.x,O+j,L.z,.56,.061,.56,r,Lt(.3,.31,.3),7);n.cyl(L.x,O,L.z,.12,.12,.24,Lt(.24,.23,.19),0,8)}if(e.solar){const{side:P,u0:z,u1:L,rows:U}=e.solar,O=Math.tan(e.pitch),j=c/2-.6,Y=j-U*1.7*Math.cos(e.pitch),ot=(ft,Mt)=>h(ft,p+(c/2-Mt)*O+.32,P*Mt);n.quad(ot(z,j),ot(L,j),ot(L,Y),ot(z,Y),Lt(.05,.06,.08),5,[[0,0],[L-z,0],[L-z,U*1.7],[0,U*1.7]])}if(e.skylights)for(const[P,z]of[[-2.27,3.54],[.055,1.57],[3.77,2.4]]){const L=(O,j,Y)=>h(O,p+y+(c/2-j)*Math.tan(e.pitch)+Y,j),U=(O,j,Y,ot,ft)=>n.quad(L(P-O,z-j,Y),L(P+O,z-j,Y),L(P+O,z+j,Y),L(P-O,z+j,Y),ot,ft);U(.651,.58,.051,Lt(.368,.371,.36),7),U(.567,.487,.068,Lt(.2,.32,.334),6)}if(e.dish){const P=h(e.dish[0],0,e.dish[1]),z=p+(c/2-Math.abs(e.dish[1]))*Math.tan(e.pitch)+.7;n.cyl(P.x,z-.6,P.z,.025,.025,.7,Lt(.6,.6,.6),0,5),n.blob(P.x,z+.1,P.z,.32,.32,.06,Lt(.85,.85,.83),()=>.5,0,1)}return{eave:p,ridge:x,floor:v}}function S3(n,t,e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const[r,a]=e[s],[c,l]=e[o];a>t!=l>t&&n<(c-r)*(t-a)/(l-a)+r&&(i=!i)}return i}function E3(n,t,e,i){let s=1/0,o=0,r=0;for(const[E,y]of i)s=Math.min(s,e.heightAt(E,y)),o+=E/i.length,r+=y/i.length;const a=s-.3,c=s+3.7,l=c+.5,u=Lt(.86,.855,.82),h=Lt(.62,.62,.6),d=i.map(([E,y])=>{const w=o-E,T=r-y,R=Math.hypot(w,T)||1;return[w/R*.12,T/R*.12]}),f=[];for(let E=0;E<i.length;E++){const y=(E+1)%i.length,[w,T]=i[E],[R,I]=i[y],F=Math.hypot(R-w,I-T);let P=(I-T)/F,z=-(R-w)/F;S3((w+R)/2+P*.3,(T+I)/2+z*.3,i)&&(P=-P,z=-z),f.push({x1:w,z1:T,x2:R,z2:I,L:F,nx:P,nz:z,i:E,j:y});const L=he(w,a,T),U=he(R,a,I),O=he(R+d[y][0],c,I+d[y][1]),j=he(w+d[E][0],c,T+d[E][1]);n.quad(L,U,O,j,u,11,[[0,0],[F,0],[F,c-a],[0,c-a]]);const Y=O.clone().setY(l),ot=j.clone().setY(l);n.quad(j,O,Y,ot,u.clone().multiplyScalar(.97),3,[[0,0],[F,0],[F,.5],[0,.5]]),n.quad(ot,Y,Y.clone().add(he(-P*.25,.04,-z*.25)),ot.clone().add(he(-P*.25,.04,-z*.25)),h,7),n.quad(L,U,he(R+d[y][0]*.1,a+.55,I+d[y][1]*.1),he(w+d[E][0]*.1,a+.55,T+d[E][1]*.1),Lt(.6,.6,.58),7)}const g=i.map(([E,y])=>new Dt(E,y));for(const E of Wn.triangulateShape(g,[])){const[y,w,T]=E.map(R=>he(i[R][0]+d[R][0],l-.35,i[R][1]+d[R][1]));n.tri(y,T,w,Lt(.33,.33,.32),7,[y.x,y.z],[T.x,T.z],[w.x,w.z])}const v=121*Math.PI/180,p=Math.sin(31*Math.PI/180),m=-Math.cos(31*Math.PI/180),x=f.filter(E=>E.L>1.5&&E.nx*Math.sin(v)-E.nz*Math.cos(v)>Math.cos(45*Math.PI/180)),M=(E,y)=>E*p+y*m;let _=1/0,b=-1/0;for(const[E,y]of i)_=Math.min(_,M(E,y)),b=Math.max(b,M(E,y));const S=(E,y,w=.04)=>{const T=_+E*(b-_);let R=null;for(const U of x){const O=M(U.x1,U.z1),j=M(U.x2,U.z2),Y=(T-O)/(j-O),ot=Math.max(0,Math.min(1,Y)),ft=Math.abs(Y-ot)*U.L;(!R||ft<R.miss)&&(R={e:U,t:ot,miss:ft})}const{e:I,t:F}=R,P=(y-(a+.3))/(c-a-.3),z=I.x1+(I.x2-I.x1)*F-I.nx*.12*Math.max(0,P)+I.nx*w,L=I.z1+(I.z2-I.z1)*F-I.nz*.12*Math.max(0,P)+I.nz*w;return{p:he(z,s+y,L),e:I}},A=(E,y,w,T,R,I,F=.05)=>{const P=S(E,w,F),z=S(y,w,F),L=S(y,T,F),U=S(E,T,F),O=P.p.distanceTo(z.p);n.quad(P.p,z.p,L.p,U.p,R,I,[[0,0],[O,0],[O,T-w],[0,T-w]])};A(.375,.53,.3,3.3,Lt(.5,.34,.2),4);for(let E=0;E<12;E++)A(.375,.53,.3+E*.25,.32+E*.25,Lt(.28,.18,.1),0,.06);A(.53,.63,0,2.6,Lt(.55,.56,.57),0,.05),A(.537,.623,.05,2.5,Lt(.1,.12,.14),6,.06),A(.578,.585,.05,2.5,Lt(.55,.56,.57),0,.07);for(const E of[.7,.755,.81]){const y=S(E,1.75,.06),w=y.e,T=(w.x2-w.x1)/w.L,R=(w.z2-w.z1)/w.L,I=(F,P)=>he(y.p.x+T*Math.cos(F)*P,y.p.y+Math.sin(F)*P,y.p.z+R*Math.cos(F)*P);for(let F=0;F<20;F++){const P=F/20*Math.PI*2,z=(F+1)/20*Math.PI*2;n.quad(I(P,.3),I(z,.3),I(z,.38),I(P,.38),Lt(.7,.71,.72),0),n.tri(y.p,I(P,.3),I(z,.3),Lt(.12,.15,.18),6,[.3,.3],[.3+.3*Math.cos(P),.3+.3*Math.sin(P)],[.3+.3*Math.cos(z),.3+.3*Math.sin(z)])}}for(const[E,y]of[[.14,2.6],[.745,3]]){const w=S(E,3.05,.08),T=va(["Base de Voile"],{w:y,h:y*.2,bg:"#5c2a83",fg:"#ffffff",sizes:[.62]});t.add(xa(T,w.p.x,w.p.y,w.p.z,w.e.nx,w.e.nz))}{const E=S(.95,0,2.2),y=e.heightAt(E.p.x,E.p.z);n.cyl(E.p.x,y,E.p.z,.055,.035,9,Lt(.86,.86,.86),0,8);const w=E.e,T=(w.x2-w.x1)/w.L,R=(w.z2-w.z1)/w.L;["#1d3f8f","#f4f4f2","#c8202f"].forEach((I,F)=>{const P=he(E.p.x+T*(.05+F*.45),y+8.95,E.p.z+R*(.05+F*.45)),z=P.clone().add(he(T*.45,0,R*.45)),L=he(0,-.04*F,0);n.quad(P.clone().add(he(0,-.9,0)).add(L),z.clone().add(he(0,-.9,0)).add(L).add(he(0,-.04,0)),z.clone().add(L),P.clone().add(L),new Bt(I),0)})}}function A3(n,t,e){let i=1/0,s=0,o=0;for(const[f,g]of e)i=Math.min(i,t.heightAt(f,g)),s+=f/e.length,o+=g/e.length;const r=Kf(e),a=i-.2,c=2.7,l=Lt(.5,.37,.24);n.box(r.cx,a,r.cz,r.L,c+.2,r.W,r.ang,l,4,!1);const u=Math.cos(r.ang),h=Math.sin(r.ang);for(const f of[-1,1])for(let g=-r.L/2+.15;g<r.L/2;g+=.15)n.box(r.cx+u*g-h*f*(r.W/2+.01),a+.1,r.cz+h*g+u*f*(r.W/2+.01),.025,c,.02,r.ang,Lt(.22,.15,.09),0);const d=Math.sin(r.ang)>0?1:-1;return n.box(r.cx-h*d*(r.W/2+.03),a+1.1,r.cz+u*d*(r.W/2+.03),1.4,.9,.03,r.ang,Lt(.08,.09,.1),6),n.box(r.cx,a+c+.2,r.cz,r.L+.7,.22,r.W+.7,r.ang,Lt(.25,.25,.25),7),{cx:s,cz:o,g0:i}}function Kf(n){let t=null;for(let e=0;e<n.length;e++){const[i,s]=n[e],[o,r]=n[(e+1)%n.length],a=Math.atan2(r-s,o-i),c=Math.cos(a),l=Math.sin(a);let u=1/0,h=-1/0,d=1/0,f=-1/0;for(const[v,p]of n){const m=v*c+p*l,x=-v*l+p*c;u=Math.min(u,m),h=Math.max(h,m),d=Math.min(d,x),f=Math.max(f,x)}const g=(h-u)*(f-d);if(!t||g<t.area){const v=(u+h)/2,p=(d+f)/2;t={area:g,cx:v*c-p*l,cz:v*l+p*c,ang:a,L:h-u,W:f-d}}}return t.W>t.L&&([t.L,t.W]=[t.W,t.L],t.ang+=Math.PI/2),Math.cos(t.ang)<0&&(t.ang+=Math.PI),t}const T3=[[-762.5,-352],[-761.5,-338],[-757.5,-328.5],[-751.8,-320],[-747.6,-310],[-746,-298],[-745.7,-285],[-746.6,-270],[-747.6,-258],[-748.8,-246],[-750.2,-233],[-751.6,-220],[-753.2,-205],[-754.6,-190]],Te=3.7;function C3(n,{low:t}={}){const e=new Re;e.name="avenue";let i=4242;const s=()=>(i=i*16807%2147483647)/2147483647,o=new _3,r=(C,V)=>n.heightAt(C,V),a=new xi(T3.map(([C,V])=>he(C,0,V)),!1,"centripetal"),c=a.getLength(),l=Math.ceil(c/.5),u=[];for(let C=0;C<=l;C++){const V=C/l,X=a.getPointAt(V),J=a.getTangentAt(V);u.push({s:V*c,x:X.x,z:X.z,nx:J.z,nz:-J.x})}const h=C=>{let V=0;for(let X=0;X<u.length;X++)Math.abs(u[X].z-C)<Math.abs(u[V].z-C)&&(V=X);return V},d=(C,V)=>[u[C].x+u[C].nx*V,u[C].z+u[C].nz*V],f=u.map((C,V)=>{let X=0;for(const J of[-Te,0,Te])X+=r(...d(V,J));return X/3});for(let C=0;C<3;C++)for(let V=1;V<u.length-1;V++)f[V]=(f[V-1]+2*f[V]+f[V+1])/4;for(let C=0;C<=l;C++)for(let V=-Te;V<=Te;V+=.5)f[C]=Math.max(f[C],r(...d(C,V))-.022);const g=(C,V,X,J,Q,dt,rt)=>{const vt=typeof X=="function"?X:()=>X,wt=typeof J=="function"?J:()=>J,ct=typeof Q=="function"?Q:()=>Q;for(let _t=C;_t<V;_t++){const kt=d(_t,vt(_t)),Ft=d(_t,wt(_t)),It=d(_t+1,wt(_t+1)),se=d(_t+1,vt(_t+1));o.quad(he(kt[0],ct(_t,vt(_t)),kt[1]),he(Ft[0],ct(_t,wt(_t)),Ft[1]),he(It[0],ct(_t+1,wt(_t+1)),It[1]),he(se[0],ct(_t+1,vt(_t+1)),se[1]),dt,rt,[[kt[0],kt[1]],[Ft[0],Ft[1]],[It[0],It[1]],[se[0],se[1]]])}},v=Lt(.51,.49,.47),p=Lt(.41,.385,.36),m=Lt(.62,.61,.58),x=Lt(.92,.92,.88),M=Lt(.95,.78,.1),_=u.length-1;g(0,_,-Te,Te,(C,V)=>f[C]+.06,v,1);const b=h(-300);for(let C=0;C<_;C++){const V=u[C].s;(C<b||V%8<3)&&g(C,C+1,-.065,.065,X=>f[X]+.075,x,10)}g(h(-295.6),h(-285),Te-.412,Te-.063,C=>f[C]+.124,x,10);const S=(C,V,X)=>{const J=h(C),Q=J-2,dt=J+3;for(let rt=V+.25;rt+.5<=X;rt+=1)g(Q,dt,rt,rt+.5,vt=>f[vt]+.078,x,10)};S(-246,-Te,Te),S(-221,-Te,Te);{const C=h(-262),V=h(-238),X=8;for(let J=C;J<V;J++){const Q=(J-C)%X,dt=Math.floor((J-C)/X)%2,rt=Q/X,vt=(Q+1)/X,wt=dt?1.6+1.9*rt:3.5-1.9*rt,ct=dt?1.6+1.9*vt:3.5-1.9*vt;g(J,J+1,_t=>(_t===J?wt:ct)-.08,_t=>(_t===J?wt:ct)+.08,_t=>f[_t]+.078,M,10)}g(C,V,Te-.45,Te-.33,J=>f[J]+.078,M,10)}const A=h(-295.6),E=h(-284.8);for(const C of[-1,1]){const V=C*Te,X=C*(Te+.16);g(0,C>0?A:_,V,X,J=>f[J]+.2,m,7),C>0&&g(E,_,V,X,J=>f[J]+.2,m,7);for(let J=0;J<_;J++){if(C>0&&J>=A&&J<E)continue;const Q=d(J,V),dt=d(J+1,V);o.quad(he(Q[0],f[J]+.06,Q[1]),he(dt[0],f[J+1]+.06,dt[1]),he(dt[0],f[J+1]+.2,dt[1]),he(Q[0],f[J]+.2,Q[1]),m,7)}g(0,_,C*(Te-.3),C*Te,J=>f[J]+.065,Lt(.5,.49,.46),7)}const y=Lt(.45,.431,.41);g(h(-312.2),h(-298.8),-Te-3.1,-Te-.155,C=>f[C]+.191,y,1);const w=C=>C>-251?-764.8+(C+251)*.012:-757.2+(C+251)*.02,T=h(-279),R=h(-200),I=C=>(w(u[C].z)-u[C].x)/Math.max(.5,u[C].nx);g(T,R,C=>I(C),-3.8600000000000003,C=>f[C]+.2,p,1),g(0,T,-5.7,-3.8600000000000003,C=>f[C]+.2,Lt(.42,.41,.4),1),g(R,_,-5.7,-3.8600000000000003,C=>f[C]+.2,Lt(.42,.41,.4),1);const F=h(-266),P=h(-205);for(const[C,V]of[[0,A],[E,_]])g(C,V,Te+.16,Te+2.6,X=>f[X]+.2,Lt(.44,.43,.41),1);g(F,P,Te+2.6,Te+2.75,C=>f[C]+.28,m,7),g(F,P,Te+2.75,Te+6.2,C=>f[C]+.24,Lt(.18,.16,.11),0),g(F,P,Te+6.2,Te+6.35,C=>f[C]+.28,m,7);for(let C=F+2;C<P-2;C+=2){const[V,X]=d(C,Te+4.4+(s()-.5)*1.2),J=f[C]+.24,Q=s();if(Q<.3)o.blob(V,J,X,.7+.4*s(),.5+.35*s(),.7+.4*s(),(s()<.5?Lt(.19,.3,.09):Lt(.26,.34,.14)).multiplyScalar(.8+.4*s()),s,9,2);else if(Q<.65)o.tuft(V,J,X,.9+.6*s(),.5,s()<.5?Lt(.55,.5,.3):Lt(.38,.46,.36),s,150);else if(Q<.85){o.tuft(V,J,X,.55,.45,Lt(.42,.47,.4),s,110);for(let dt=0;dt<6;dt++)o.blob(V+(s()-.5)*.6,J+.5,X+(s()-.5)*.6,.05,.09,.05,Lt(.42,.36,.62),s,0,0)}else o.blob(V,J,X,.4,.38,.4,Lt(.14,.25,.07),s,9,2)}for(let C=F+4;C<P;C+=3){const[V,X]=d(C,Te+4.62+(s()-.5)*1.13),J=.68+.45*s(),Q=.49+.396*s();o.blob(V,f[C]+.28+Q*.42,X,1.31*J,Q,J,Lt(.32,.391,.154).multiplyScalar(.72+.46*s()),s)}g(F,P,Te+6.35,Te+21,(C,V)=>Math.max(f[C],r(...d(C,V)))+.1,Lt(.48,.46,.435),1);for(let C=F+6;C<P;C+=9)g(C,C+1,Te+8,Te+15,(V,X)=>Math.max(f[V],r(...d(V,X)))+.12,x,10);const z=Lt(.6,.58,.55);for(const C of[-249.5,-253.5,-266,-270,-275.5,-240,-236]){const V=h(C),[X,J]=d(V,-4.45);o.dome(X,f[V]+.2,J,.27,z.clone().multiplyScalar(.9+.2*s()))}const L=(C,V,X)=>{const J=Math.max(r(C,V),f[h(V)]+.19),Q=(rt,vt,wt)=>he(C+rt*Math.cos(X)-wt*Math.sin(X),J+vt,V+rt*Math.sin(X)+wt*Math.cos(X)),dt=(rt,vt,wt,ct,_t,kt,Ft)=>{const It=Q(rt,vt,wt);o.box(It.x,It.y,It.z,ct,_t,kt,X,Ft,4)};dt(0,.1,0,1.1,.58,1.1,Lt(.16,.12,.08));for(const rt of[-1,1]){for(const vt of[-.55,.55])dt(rt*.55,-.03,vt,.075,.76,.075,Lt(.36,.25,.16));for(let vt=0;vt<7;vt++){const wt=Lt(.535,.37,.255).multiplyScalar(.77+.24*Math.cos(17*vt+C));dt(rt*.55,.08+vt*.091,0,.038,.086,1.05,wt),dt(0,.08+vt*.091,rt*.55,1.05,.086,.038,wt)}dt(rt*.57,.715,0,.11,.047,1.24,Lt(.45,.32,.21)),dt(0,.715,rt*.57,1.04,.047,.11,Lt(.45,.32,.21))}for(let rt=0;rt<12;rt++){const vt=rt*2.4,wt=.42*Math.sqrt(rt/12),ct=Q(wt*Math.cos(vt),.82+.2*Math.cos(3*vt),wt*Math.sin(vt));o.blob(ct.x,ct.y,ct.z,.18,.29,.15,rt%5?Lt(.32,.42,.18):Lt(.34,.115,.175),s,9,1)}o.blob(C,J+.72,V,.34,.32,.34,Lt(.16,.27,.08),s,9,2);for(let rt=0;rt<6;rt++){const vt=rt/6*6.28+s(),wt=.32+.08*s();o.tuft(C+Math.cos(vt)*wt,J+.72,V+Math.sin(vt)*wt,.45+.25*s(),.18,rt%2?Lt(.5,.48,.3):Lt(.36,.45,.25),s,70)}};L(-760.43,-242.29,-.25),L(-755.86,-255.61,-.11),L(-756.5,-261.5,.15),L(-741.3,-284,0);const U=[],O=Lt(.24,.28,.27),j=(C,V,X)=>{const J=r(C,V)+.15,Q=8.5;o.cyl(C,J,V,.11,.07,Q,O,0,8),o.cyl(C,J,V,.14,.14,.5,O,0,8);const dt=C+X[0]*1.3,rt=V+X[1]*1.3,vt=he(C,J+Q-.05,V),wt=he(C+X[0]*.6,J+Q+.2,V+X[1]*.6),ct=he(dt,J+Q+.25,rt);for(const[_t,kt]of[[vt,wt],[wt,ct]]){const Ft=_t.clone().add(kt).multiplyScalar(.5),It=_t.distanceTo(kt);o.box(Ft.x,Ft.y-.04,Ft.z,It,.08,.08,Math.atan2(kt.z-_t.z,kt.x-_t.x),O,0)}o.box(dt,J+Q+.12,rt,.65,.16,.3,Math.atan2(X[1],X[0]),O,0),U.push(he(dt,J+Q+.08,rt))};for(const C of[-251.25,-276.8,-220,-205]){const V=h(C),[X,J]=d(V,-4.3);j(X,J,[u[V].nx,u[V].nz])}for(const C of[-275]){const V=h(C),[X,J]=d(V,Te+1.2);j(X,J,[-u[V].nx,-u[V].nz])}{const C=h(-235.41),[V,X]=d(C,Te+.55),J=f[C]+.2;o.cyl(V,J,X,.045,.045,2.6,M,0,6),o.box(V,J+2.05,X,.06,.55,.45,Math.atan2(u[C].nz,u[C].nx),Lt(.95,.85,.2),0),o.box(V,J+1.55,X,.07,.4,.3,Math.atan2(u[C].nz,u[C].nx),Lt(.9,.9,.88),0);const Q=(rt,vt,wt)=>{rt.fillStyle="#1d2a3a";const ct=vt*.56,_t=wt*.3,kt=(vt-ct)/2,Ft=wt*.08;rt.fillRect(kt,Ft,ct,_t),rt.fillStyle="#f2d43a";for(let It=0;It<3;It++)rt.fillRect(kt+ct*(.08+It*.3),Ft+_t*.15,ct*.24,_t*.4);rt.fillStyle="#1d2a3a";for(const It of[.22,.78])rt.beginPath(),rt.arc(kt+ct*It,Ft+_t,_t*.16,0,7),rt.fill()},dt=(rt,vt,wt)=>{rt.fillStyle="#9aa0a4";for(let ct=0;ct<9;ct++)rt.fillRect(vt*.1,wt*(.22+ct*.075),vt*(.5+.3*(ct*7%5)/5),wt*.025)};for(const rt of[1,-1]){const vt=u[C].nx*rt,wt=u[C].nz*rt;e.add(xa(va(["","BUS","Arrêt"],{w:.43,h:.53,bg:"#f2d43a",fg:"#1d2a3a",sizes:[.2,.2,.15],picto:Q}),V+vt*.032,J+2.05+.275,X+wt*.032,vt,wt)),e.add(xa(va(["Horaires","","","","",""],{w:.28,h:.38,bg:"#f4f4f1",fg:"#2a2f33",sizes:[.1,.01,.01,.01,.01,.01],picto:dt}),V+vt*.037,J+1.55+.2,X+wt*.037,vt,wt))}}{const C=h(-235.41),[V,X]=d(C,-Te-.465),J=f[C]+.185;o.box(V,J,X,.194,2.573,.206,-.12,M),o.box(V,J+2.275,X,.229,.32,.384,-.12,m,7),o.box(V,J+.823,X,.214,.55,.324,-.12,Lt(.86,.875,.87),3)}function Y(C,V,X,J,Q=!1){const dt=Q?r(V,X)+.108:Math.max(r(V,X),f[h(X)])+.1;C.position.set(V,dt,X),C.rotation.y=-J,e.add(C)}Y(na("profilé"),-726.5,-237.5,-.78),Y(na("capucine",15724e3,9193019),-728.5,-228.76,1.31),Y(jo(8788515),-725.3,-258.5,1.4),Y(jo(10921899,3.94),-724.6,-254.2,1.45),Y(na("atelier"),-694.97,-331.94,-.805,!0),Y(jo(4146510,4.35),-702.6,-317.7,-.86,!0),Y(jo(4607317),-759.32,-307.43,-.234,!0);const ot=new Set(["-775,-312","-728,-307","-729,-315","-753,-327","-749,-332","-741,-326","-748,-347"]),ft=(C,V,X,J,Q,dt,rt,vt,wt,ct={})=>Nh(o,n,{cx:C,cz:V,ang:X,L:J,W:Q,eave:dt,pitch:rt,wall:new Bt(vt),roof:new Bt(wt),storeys:1,doorFace:1,doorAt:0,chimneys:[],shut:.17,...ct},s);ft(-731.1,-311.9,-.146,14.4,9.23,3.06,.617,15920867,5328720,{doorFace:3,slate:!0}),ft(-724.1,-317.8,1.42,11.9,7.77,3.21,.565,15263199,5722712,{slate:!0}),ft(-746.8,-331.5,.118,13.87,10.48,2.96,.513,15328985,4473673,{slate:!0}),ft(-746.3,-345.4,-1.45,12.76,8.52,3.35,.61,15064532,6838354);const Mt=ft(-770.8,-311.35,-1.431,13.1,10.75,3.18,.715,15129800,9006686,{chimneys:[[-3.96,-1.14]],skylights:!0}),nt=r(-765,-305.63);o.box(-766.58,nt-.34,-305.63,6.51,3.64,6.203,.145,Lt(.94,.94,.92),3),o.box(-766.58,nt+3.3,-305.63,6.59,.096,6.28,.145,Lt(.78,.76,.73),7);for(let C=0;C<14;C++){const V=-306.93+.26*C;o.box(-763.3-.146*(V+305.63),nt-.12,V,.13,2.69,.251,.145,Lt(.28,.306,.315).multiplyScalar(.77+.21*s()),11)}o.box(-763.14,nt+2.68,-305.925,.22,.11,3.93,.145,Lt(.76,.74,.71),7);const D=(C,V)=>{const X=-765.3-.141*(C+311.35),J=Mt.floor-.16;o.box(X,J,C,.107,2.484,V,.14,Lt(.24,.25,.238),6),o.box(X+.103,J+2.45,C,.167,.17,V+.316,.14,Lt(.654,.556,.399),7);for(const Q of[-1,1])o.box(X-.14*Q*V/2,J,C+Q*V/2,.161,2.47,.098,.14,Lt(.671,.615,.54),7)};D(-310.3,1.42),D(-313.65,1.27),D(-315.72,.96);const k=(C,V,X=.67)=>{const[J,Q]=C,[dt,rt]=V,vt=Math.hypot(dt-J,rt-Q),wt=Math.atan2(rt-Q,dt-J),ct=Math.ceil(vt);for(let _t=0;_t<ct;_t++){const kt=(_t+.5)/ct,Ft=J+kt*(dt-J),It=Q+kt*(rt-Q),se=r(Ft,It)-.115;o.box(Ft,se,It,vt/ct+.005,X+.125,.177,wt,Lt(.9,.89,.86),3),o.box(Ft,se+X+.125,It,vt/ct+.011,.063,.217,wt,Lt(.66,.62,.56),7)}};k([-767,-299],[-757.52,-298.27]),k([-756.1,-298.15],[-751.68,-298.76]),k([-751.68,-298.76],[-752.92,-308.8]);const W=r(-756.61,-298.22);for(const C of[-298.3,-298.16])o.box(-756.83,W+.49,C,1.41,.054,.04,-.08,Lt(.36,.23,.17),4);o.box(-756.8,W,-298.15,1.47,.48,.045,-.08,Lt(.34,.24,.198),4);for(let C=0;C<=12;C++)o.cyl(-757.52+C*.12,W+.46,-298.091-C*.01,.017,.017,.78,Lt(.31,.203,.152),4,6);o.box(-756.8,W+1.231,-298.15,1.47,.055,.067,-.08,Lt(.32,.23,.14),4);for(const C of[-757.63,-756.01])o.box(C,W-.19,-298.17,.256,1.61,.269,-.08,Lt(.906,.888,.845),3);Y(na("atelier",12006449),-761.72,-305.55,1.64,!0),Y(jo(10922926,3.67),-762.24,-314.9,-1.28,!0);const $=new Set,Z=new Set,et={"-786,-248":{blue:!0,storeys:2,eave:5.58,pitch:.545,wall:Lt(.918,.963,.995),roof:Lt(.58,.34,.23),doorFace:0,doorAt:0,chimneys:[[1.3,-2.35],[-3.1,-2.6]],attic:!0},"-776,-265":{storeys:1,eave:3,pitch:.58,wall:Lt(.95,.94,.9),roof:Lt(.66,.375,.25),doorFace:1,doorAt:1,chimneys:[[1.2,-.9]],solar:{side:1,u0:-4.54,u1:-.7,rows:2},dish:[4.2,-.44],attic:!1},"-774,-296":{storeys:1,eave:3.1,pitch:.7,wall:Lt(.93,.9,.82),roof:Lt(.59,.34,.235),doorFace:1,doorAt:0,chimneys:[[-2,.8]]}};for(let C=0;C<n.buildings.length;C++){const V=n.buildings[C];let X=V.r;X.length>3&&X[0][0]===X.at(-1)[0]&&X[0][1]===X.at(-1)[1]&&(X=X.slice(0,-1));let J=0,Q=0;for(const[ct,_t]of X)J+=ct,Q+=_t;if(J/=X.length,Q/=X.length,ot.has([Math.round(J),Math.round(Q)].join(","))){$.add(C),Z.add(V);continue}if(!(J>-836&&J<-758&&Q>-350&&Q<-195)||V.u!=="Résidentiel"||X.length>9)continue;const dt=Kf(X);if(dt.L*dt.W>260||dt.W<6)continue;const rt=`${Math.round(J)},${Math.round(Q)}`,vt=et[rt];vt&&vt.doorFace==="avenue"&&(vt.doorFace=Math.cos(dt.ang)>0?3:2);const wt=vt||{storeys:V.h>6.2?2:1,eave:V.h>6.2?5.4:3,pitch:.62+.12*s(),attic:V.h>5,wall:Lt(.9,.87,.8).multiplyScalar(.92+.1*s()),roof:Lt(.551,.349,.26).multiplyScalar(.75+.35*s()),doorFace:s()<.5?0:1,doorAt:0,chimneys:[[dt.L*(s()-.5)*.5,dt.W*.1]]};Nh(o,n,{...dt,...wt},s),$.add(C),Z.add(V)}for(let C=0;C<n.buildings.length;C++){const V=n.buildings[C];let X=V.r;X.length>3&&X[0][0]===X.at(-1)[0]&&X[0][1]===X.at(-1)[1]&&(X=X.slice(0,-1));let J=0,Q=0;for(const[dt,rt]of X)J+=dt/X.length,Q+=rt/X.length;if(Math.hypot(J+694.2,Q+304.2)<3&&V.u==="Commercial et services")E3(o,e,n,X),$.add(C),Z.add(V);else if(Math.hypot(J+727.9,Q+259.4)<2&&V.h<3){const dt=A3(o,n,X);$.add(C),Z.add(V),[["#1d3f8f","#f4f4f2","#c8202f"],["#1f4aa8","#1f4aa8","#1f4aa8"],["#e9b318","#2f7d3a","#e9b318"]].forEach((rt,vt)=>{const wt=dt.cx+3.2+vt*1.6,ct=dt.cz-2.5-vt*.3,_t=n.heightAt(wt,ct);o.cyl(wt,_t,ct,.045,.03,7,Lt(.86,.86,.86),0,6),rt.forEach((kt,Ft)=>o.quad(he(wt,_t+6.1,ct+Ft*.33),he(wt,_t+6.1,ct+(Ft+1)*.33),he(wt,_t+6.95,ct+(Ft+1)*.33+.02),he(wt,_t+6.95,ct+Ft*.33),new Bt(kt),0))})}}const lt=(C,V)=>r(C,V),N=(C,V=[])=>{const X=Lt(.92,.92,.89),J=Lt(.38,.28,.22);for(let Q=0;Q<C.length-1;Q++){const[dt,rt]=C[Q],[vt,wt]=C[Q+1],ct=Math.hypot(vt-dt,wt-rt),_t=Math.atan2(wt-rt,vt-dt),kt=Math.max(1,Math.round(ct/1));for(let Ft=0;Ft<kt;Ft++){const It=Ft/kt,se=(Ft+1)/kt,H=(It+se)/2,Nt=dt+(vt-dt)*H,Gt=rt+(wt-rt)*H;if(V.some(([Ct,te,me])=>Math.hypot(Ct-Nt,te-Gt)<me/2))continue;const Yt=Math.max(lt(Nt,Gt),f[h(Gt)]+.2)-.15;o.box(Nt,Yt-.14,Gt,ct/kt+.001,.76,.22,_t,X,3),o.box(Nt,Yt+.62,Gt,ct/kt+.02,.05,.26,_t,Lt(.85,.85,.82),7);const Ut=Math.round(ct/kt/.201);for(let Ct=0;Ct<Ut;Ct++){const te=It+(se-It)*(Ct+.5)/Ut;o.box(dt+(vt-dt)*te,Yt+.67,rt+(wt-rt)*te,.075,.72+.03*s(),.022,_t,J.clone().multiplyScalar(.85+.3*s()),4,!0)}o.box(Nt,Yt+.82,Gt,ct/kt,.07,.03,_t,J,4),o.box(Nt,Yt+1.22,Gt,ct/kt,.07,.03,_t,J,4)}}for(const[Q,dt,rt,vt]of V){const wt=Math.cos(vt),ct=Math.sin(vt),_t=Math.max(lt(Q,dt),f[h(dt)]+.2)-.15;for(const kt of[-1,1]){const Ft=Q+wt*kt*(rt/2+.2),It=dt+ct*kt*(rt/2+.2);o.box(Ft,_t,It,.4,1.55,.4,vt,Lt(.94,.94,.91),3),o.box(Ft,_t+1.55,It,.48,.08,.48,vt,Lt(.86,.86,.83),7)}if(rt<1.6){for(let kt=0;kt<11;kt++){const Ft=(kt-5)*rt/11;o.box(Q+wt*Ft,_t+.21,dt+ct*Ft,.074,1.18,.052,vt,Lt(.57,.4,.27),4)}for(const kt of[.28,1.25])o.box(Q+ct*.031,_t+kt,dt-wt*.031,rt,.075,.045,vt,J,4);o.box(Q-ct*.065+wt*.39,_t+.98,dt+wt*.065+ct*.39,.16,.03,.046,vt,Lt(.18,.18,.16))}}};N([[-764.7,-251],[-764.4,-226.5],[-766.5,-224.8],[-778,-224.5]],[[-764.66,-248.9,1.1,Math.PI/2]]);{const C=f[h(-248.9)]+.25,V=r(-771.36,-248.9)+.084,X=Q=>he(-764.94-Q*.41,C+(V-C)*Q/15,-248.9),J=Lt(.29,.309,.285);for(let Q=0;Q<16;Q++){const dt=X(Q);o.box(dt.x,dt.y-.241,dt.z,.409,.241,1.18,0,Lt(.637,.62,.56).multiplyScalar(.8+.24*s()),7)}for(const Q of[-1,1]){const dt=(rt,vt)=>X(rt).add(he(0,vt,Q*.603));for(let rt=0;rt<=15;rt+=3)Ns(o,dt(rt,-.04),dt(rt,.777),.0165,J,0,6);for(const rt of[.365,.784])Ns(o,dt(0,rt),dt(15,rt),.018,J,0,7)}for(const[Q,dt,rt,vt]of[[-768.8,-247.48,.67,.95],[-769.6,-244.7,.45,.47],[-771.33,-241.72,.69,.79],[-773.24,-240.16,1.21,1.45]])o.blob(Q,r(Q,dt)+vt*.4,dt,rt,vt*.68,rt*.93,Lt(.257,.337,.15),s)}N([[-764.7,-251],[-761,-251.3],[-761,-258]],[]),o.box(-761,r(-761,-258)-.14,-258,.43,1.62,.43,0,Lt(.96,.96,.93),3),o.box(-761,r(-761,-258)+1.48,-258,.53,.075,.53,0,Lt(.9,.89,.86),7);for(const[C,V,X,J]of[[-761,-258,-757.4,-258],[-757.4,-258,-757.4,-270],[-757.3,-275,-754.3,-297]]){const Q=Math.round(Math.hypot(X-C,J-V)/1.2),dt=Math.atan2(J-V,X-C);for(let rt=0;rt<Q;rt++){const vt=(rt+.5)/Q,wt=C+(X-C)*vt,ct=V+(J-V)*vt,_t=r(wt,ct)-.1;o.box(wt,_t,ct,Math.hypot(X-C,J-V)/Q+.01,.55,.25,dt,Lt(.92,.92,.89),3)}for(const rt of[0,.45,1]){const vt=C+(X-C)*rt,wt=V+(J-V)*rt,ct=r(vt,wt)-.1;o.box(vt,ct,wt,.45,1.1,.45,dt,Lt(.9,.89,.85),3),o.box(vt,ct+1.1,wt,.55,.12,.55,dt,Lt(.55,.3,.2),8)}}for(const[C,V,X]of[[-764.45,-249.65,Math.PI/2]]){const J=r(C,V)+.95;o.box(C,J,V,.38,.34,.16,X,Lt(.28,.3,.31),0),o.box(C,J+.34,V,.4,.04,.2,X,Lt(.22,.24,.25),0),o.box(C+.1,J+.2,V-.085,.15,.02,.01,X,Lt(.9,.9,.88),0)}const tt=(C,V,X,J)=>{for(let Q=0;Q<C.length-1;Q++){const[dt,rt]=C[Q],[vt,wt]=C[Q+1],ct=Math.hypot(vt-dt,wt-rt),_t=Math.max(1,Math.round(ct/.9));for(let kt=0;kt<_t;kt++){const Ft=(kt+.2+.6*s())/_t,It=dt+(vt-dt)*Ft,se=rt+(wt-rt)*Ft,H=r(It,se)-.1,Nt=J.clone().multiplyScalar(.85+.3*s()),Gt=V*(.75+.35*s()),Yt=X*(.8+.5*s());o.blob(It,H+Gt*.5,se,Yt,Gt*.55,Yt,Nt,s,9,2),s()<.5&&o.blob(It+(s()-.5)*.5,H+Gt*.9,se+(s()-.5)*.5,Yt*.55,Gt*.3,Yt*.55,Nt.clone().multiplyScalar(1.12),s,9,1)}}},at=Lt(.24,.3,.11),it=Lt(.28,.4,.115);tt([[-740.27,-313],[-741.45,-319.7]],1.54,1.266,Lt(.32,.43,.22)),tt([[-745.3,-323.3],[-747.68,-323.2]],1.86,1.45,Lt(.343,.439,.161)),tt([[-753.2,-328.45],[-753.7,-333.2]],1.59,1.33,Lt(.515,.56,.243)),tt([[-765.45,-319.34],[-760.67,-320.4]],1.41,1.05,Lt(.451,.56,.165)),tt([[-778.5,-253.2],[-766,-252.6]],2.75,.9,at),tt([[-765.5,-250.6],[-765.6,-249.85]],1.38,.7,it),tt([[-767.8,-251.9],[-766.8,-253.35]],1.54,.8,it),tt([[-785,-240.5],[-800,-241.8]],1.6,1.3,it),tt([[-770,-254],[-766,-255]],1.72,1.25,it),tt([[-778,-229],[-789,-230]],1.77,1.2,it),tt([[-765.4,-233],[-765.6,-228]],1.2,.8,it),tt([[-763,-254],[-763,-257.45]],1.61,1.36,it),tt([[-768,-258.5],[-768,-253.8]],1.2,.7,it);for(const[C,V,X,J]of[[-770,-245.5,1.1,1.1],[-768.5,-232,1.3,1.4],[-772.5,-236,.9,1],[-760.5,-270,1.4,1.2],[-762,-275.5,1,1]])o.blob(C,r(C,V)-.1,V,X,J,X,Lt(.2,.33,.1).multiplyScalar(.85+.3*s()),s,9,1);{const X=r(-775.4,-245.64);o.cyl(-775.4,X-.1,-245.64,.07,.06,1.2,Lt(.3,.25,.2),4,6);for(let J=0;J<11;J++){const Q=2.4*J,dt=Math.sqrt(J/11)*1.47,rt=-775.4+Math.sin(Q)*dt,vt=-245.64+Math.cos(Q)*dt;Ns(o,he(-775.4,X+1,-245.64),he(rt,X+2.1,vt),.04,Lt(.34,.26,.18),4,6),o.blob(rt,X+2.54-dt*.18,vt,.89,.83,.92,Lt(.32,.435,.115),s,9,2)}}const ut=m3(o,e,n,{cylAxis:Ns,signMesh:va,placeSign:xa,rnd:s});for(const C of ut)Z.add(C);v3(e,o.shrubs,t);const Rt=w3(new oe({vertexColors:!0,roughness:.9,metalness:0,side:ze})),Et=new Tt(o.geometry(),Rt);Et.customDepthMaterial=new Tf({depthPacking:sf,side:ze}),Et.customDepthMaterial.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute float pat;`).replace("#include <project_vertex>",`#include <project_vertex>
if(pat==1. || pat==10.) gl_Position=vec4(2.,2.,2.,1.);`)},Et.name="avenue-maisons",e.add(Et);const Pt=new Da({color:new Bt(1,.78,.45),toneMapped:!1}),zt=new Si(new Ce(.5,.04,.2),Pt,U.length);U.forEach((C,V)=>zt.setMatrixAt(V,new Ae().makeTranslation(C.x,C.y,C.z))),e.add(zt);const Ht=[[-734,-243],[-741,-226]].map(([C,V])=>{const X=new Ep(16770203,0,29,2);return X.position.set(C,r(C,V)+7.9,V),e.add(X),X});function G(C,V={}){const X=V.night||0;for(const J of Ht)J.visible=X>.01,J.intensity=66*X;Pt.color.setRGB(.25+3.5*X,.24+2.6*X,.22+1.4*X)}return{group:e,update:G,replaced:$,skip:C=>Z.has(C),lamps:U,triangles:o.pos.length/9}}class Oa extends Tt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Vn;const i=this,s=e.color!==void 0?new Bt(e.color):new Bt(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Oa.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new Qi,h=new q,d=new q,f=new q,g=new Ae,v=new q(0,0,-1),p=new ye,m=new q,x=new q,M=new ye,_=new Ae,b=this.camera,S=new hi(o,r,{samples:l,type:Nn}),A=new Ge({name:c.name!==void 0?c.name:"unspecified",uniforms:Hs.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=_,this.material=A,this.onBeforeRender=function(E,y,w){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(d,f),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(d),g.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(d,v),x.reflect(h).negate(),x.add(d),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(h),b.lookAt(x),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(b.projectionMatrix),_.multiply(b.matrixWorldInverse),_.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(b.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const R=b.projectionMatrix;M.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],M.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],M.z=-1,M.w=(1+R.elements[10])/R.elements[14],p.multiplyScalar(2/p.dot(M)),R.elements[2]=p.x,R.elements[6]=p.y,R.elements[10]=p.z+1-a,R.elements[14]=p.w,i.visible=!1;const I=E.getRenderTarget(),F=E.xr.enabled,P=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(S),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(y,b),E.xr.enabled=F,E.shadowMap.autoUpdate=P,E.setRenderTarget(I);const z=w.viewport;z!==void 0&&E.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}}Oa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Oh=new WeakMap;function kh(n,t,e,i){const s=new hi(t,e,i),o=n?.domElement;if(!o?.addEventListener)return s;let r=Oh.get(o);return r||(r=new Set,Oh.set(o,r),o.addEventListener("webglcontextlost",()=>{for(const a of r)a.dispose()})),r.add(s),s}const Jn=(n,t,e)=>Math.max(t,Math.min(n,e));function sn(n,t,e){const i=Jn((e-n)/(t-n),0,1);return i*i*(3-2*i)}function Ro(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const R3=Ro(35881),sa=Float32Array.from({length:65536},()=>R3()*2-1);function Oi(n,t){let e=Math.floor(n),i=Math.floor(t);n-=e,t-=i,n=n*n*(3-2*n),t=t*t*(3-2*t);const s=e&255,o=e+1&255,r=(i&255)<<8,a=(i+1&255)<<8;return(sa[s+r]*(1-n)+sa[o+r]*n)*(1-t)+(sa[s+a]*(1-n)+sa[o+a]*n)*t}const gn=[26.4,5.82],Ws=[{length:gn[0],peak:4.6,heading:.48,spread:3.9,rms:.081},{length:gn[1],peak:.96,heading:.26,spread:2.25,rms:.051}],Qn=2*Math.PI,Rl=.45,ks=n=>Math.sqrt(9.81*n+74e-6*n**3),Mi=(n,t)=>n<t/2?n:n-t,Jf=Qn/Ws[0].peak,P3=ks(Jf),L3=Ws.map(({spread:n})=>{const t=Math.PI/1024;let e=0;for(let i=0;i<512;i++)e+=Math.cos((i+.5)*t)**n;return e*t/Math.sqrt(Qn)});function D3(n,t,e){const{spread:i}=Ws[e];let s=Math.max(0,n)**i;const o=sn(1.15,2.75,t/Jf);if(o>0){const r=P3/ks(t),a=Math.min(Math.PI/4,2*Math.exp(-2.12*r)),c=.43-.145/3*(4*r*r-r**8),l=Math.acos(Math.min(1,Math.max(-1,n))),u=(l-a)/c,h=(l+a)/c,d=(l+a-Qn)/c,f=(Math.exp(-.5*u*u)+Math.exp(-.5*h*h)+Math.exp(-.5*d*d))*L3[e]/c;s+=o*(f-s)}return .012+.96*s+.08*Math.max(0,-n)**(i*.53)}function Aa(n,t=!1){const e=new Float32Array(4*n*n),i=Ro(3847103),s=t?-1:1;return Ws.forEach(({length:o,peak:r,heading:a,rms:c},l)=>{const u=o/n,h=Qn/o,d=Qn/r;let f=0;for(let v=0;v<n;v++)for(let p=0;p<n;p++){const m=Mi(p,n),x=Mi(v,n),M=Math.hypot(m,x);if(!M||M>=n*Rl)continue;const _=h*M,b=s*(Math.cos(a)*x+Math.sin(a)*m)/M,S=D3(b,_,l),A=1-sn(.24,Rl,M/n),E=S*A*A*Math.exp(-1.28*(d/_)**2)/_**4,y=Math.sqrt(-2*Math.log(Math.max(1e-7,i()))*E),w=Qn*i(),T=4*(p+v*n)+2*l;e[T]=y*Math.cos(w),e[T+1]=y*Math.sin(w);const R=Math.sin(Qn*m/n)/u,I=Math.sin(Qn*x/n)/u;f+=.5*y*y*(R*R+I*I)}const g=c/Math.sqrt(f);for(let v=l*2;v<e.length;v+=4)e[v]*=g,e[v+1]*=g}),e}function Qf(n,t,e,i){let s=0,o=0,r=0;const a=Float64Array.from({length:e},(c,l)=>Math.sin(Qn*Mi(l,e)/e)**2);for(let c=0;c<e;c++)for(let l=0;l<e;l++){const u=4*(l+c*e)+2*i,h=a[l]+a[c];s+=h*(n[u]*n[u]+n[u+1]*n[u+1]),o+=h*(n[u]*t[u]+n[u+1]*t[u+1]),r+=h*(t[u]*t[u]+t[u+1]*t[u+1])}return o/Math.sqrt(s*r)}const os=(n,t)=>1/Math.sqrt(1-2*n*(1-n)*(1-t));function Ta(n,t){const e=Array.from({length:t*t},(m,x)=>x*4).sort((m,x)=>n[x]**2+n[x+1]**2-n[m]**2-n[m+1]**2).slice(0,896),i=new Map;for(const m of e){const x=Mi(m/4%t,t),M=Mi(Math.floor(m/4/t),t),_=M<0||M===0&&x<0?-1:1,b=_*x,S=_*M,A=S*(t+1)+b;let E=i.get(A);E||(E={x:b,z:S,r:b*b+S*S,a:0,b:0,c:0,d:0},i.set(A,E)),E.a+=n[m],E.b+=n[m+1],E.c+=_*n[m+1],E.d-=_*n[m]}const s=[...i.values()].sort((m,x)=>m.r-x.r),o=[],r=new Float64Array(s.length*4),a=new Float64Array(s.length*2),c=new Uint16Array(a.length),l=Math.max(...s.map(({x:m,z:x})=>Math.max(Math.abs(m),Math.abs(x))));for(const[m,{x,z:M,a:_,b,c:S,d:A,r:E}]of s.entries())E!==o.at(-1)?.r&&o.push({r:E,omega:ks(Math.sqrt(E)*Qn/gn[0])}),o.at(-1).end=2*m+2,r[4*m]=_,r[4*m+1]=b,r[4*m+2]=S,r[4*m+3]=A,c[2*m]=2*(x+l),c[2*m+1]=2*(M+l);const u=new Float64Array(4*l+2),h=new Float64Array(u.length),d=new Float64Array(l+1),f=new Float64Array(u.length);for(let m=1;m<=l;m++){const x=Math.PI*m/t,M=Math.sin(2*x)*t/gn[0];d[m]=(Math.sin(x)/x)**2,f[2*(l+m)]=M,f[2*(l-m)]=-M}function g(m,x,M){const _=Qn*(x/gn[0]-.5/t),b=Math.cos(_),S=Math.sin(_),A=2*l;let E=1,y=0;m[A]=1;for(let w=2;w<=A;w+=2){const T=E*b-y*S;y=E*S+y*b,E=T;const R=M?d[w>>1]:1;m[A+w]=m[A-w]=E*R,m[A+w+1]=y*R,m[A-w+1]=-y*R}}function v(m,x){if(!x)return;const M=Math.PI*x/gn[0],_=2*Math.cos(M),b=2*l;let S=0,A=Math.sin(M);for(let E=1;E<=l;E++){const y=(A/(E*M))**2,w=E*2;m[b+w]*=y,m[b-w]*=y,m[b+w+1]*=y,m[b-w+1]*=y;const T=_*A-S;S=A,A=T}}let p=NaN;return(m,x,M,_,b)=>{if(p!==M){p=M;let A=0;for(const E of o){const y=Math.cos(E.omega*M),w=Math.sin(E.omega*M);for(;A<E.end;A+=2)a[A]=r[2*A]*y+r[2*A+1]*w,a[A+1]=r[2*A+2]*y+r[2*A+3]*w}}g(u,m,_),g(h,x,_);let S=0;if(_){b&&(v(u,b[0]),v(h,b[1]));let A=0,E=0;for(let y=0;y<a.length;y+=2){const w=c[y],T=c[y+1],R=u[w],I=u[w+1],F=h[T],P=h[T+1],z=R*F-I*P,L=R*P+I*F;S+=a[y]*z-a[y+1]*L;const U=-a[y]*L-a[y+1]*z;A+=U*f[w],E+=U*f[T]}return _[0]=A,_[1]=E,S}for(let A=0;A<a.length;A+=2){const E=c[A],y=c[A+1],w=u[E],T=u[E+1],R=h[y],I=h[y+1];S+=a[A]*(w*R-T*I)-a[A+1]*(w*I+T*R)}return S}}function I3(n,t){const e=t?64:128,i=Aa(e),s=Aa(e,!0),o=Ws.map((F,P)=>Qf(i,s,e,P)),r=Ta(i,e),a=Ta(s,e),c=new jn(i,e,e,an,ti),l=new jn(s,e,e,an,ti);c.needsUpdate=l.needsUpdate=!0;const u=(F=ti)=>kh(n,e,e,{depthBuffer:!1,type:F,format:La,minFilter:Rn,magFilter:Rn,wrapS:_n,wrapT:_n}),h=u(Nn),d=u(),f=u();h.texture.magFilter=He,h.texture.minFilter=He;const g=kh(n,e,e,{depthBuffer:!1,type:Nn,wrapS:_n,wrapT:_n,minFilter:Gn,generateMipmaps:!0});g.texture.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const v=new kl,p=new Yn(2,2),m={seed:{value:c},lake:{value:l},blend:{value:new q(0,1,1)},clock:{value:0},inputMap:{value:null},vertical:{value:!1},lengthPair:{value:new Dt(...gn)},subsize:{value:2}};function x(F){const P=new Ge({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`const int n=${e};
        const float tau=6.283185307179586;
        uniform highp sampler2D seed, inputMap;
        uniform float clock;
        uniform vec2 lengthPair;
        uniform int subsize;
        uniform bool vertical;
        ${F}`}),z=new Tt(p,P);return z.frustumCulled=!1,z}const M=x(`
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
      if(dot(modes,modes)>=${(e*Rl)**2}){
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
    }`),_=x(`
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
    }`),b=x(`
    vec2 h(ivec2 q){return texelFetch(inputMap,(q+ivec2(n))%n,0).rg;}
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy),d=ivec2(1,0);
      vec2 dx=h(p-d)-h(p+d);
      vec2 dz=h(p-d.yx)-h(p+d.yx);
      vec2 k=1.1*float(n)/lengthPair;
      gl_FragColor=.5+vec4(dx.x,dz.x,dx.y,dz.y)*k.xxyy;
    }`),S=(F,P)=>{n.setRenderTarget(P),n.render(F,v)};let A=-1,E=0,y=!1;function w(F,P=0){if(!y&&P===E&&F-A<.006&&F>=A)return;y=!1,A=F,E=P;const z=n.getRenderTarget();m.clock.value=F,m.seed.value=P===1?l:c,m.blend.value.set(P===1?0:P,os(P,o[0]),os(P,o[1])),S(M,d);let L=d;for(let U=0;U<2;U++){m.vertical.value=U!==0;for(let O=e===128?2:4;O<=e;O*=4){m.subsize.value=O,m.inputMap.value=L.texture;const j=O===e&&U===1?h:L===d?f:d;S(_,j),L=j}}m.inputMap.value=h.texture,S(b,g),n.setRenderTarget(z)}function T(){const F=n.getRenderTarget(),P=n.getContext(),z=new Float32Array(e*e*4);n.setRenderTarget(h),P.readPixels(0,0,e,e,P.RGBA,P.FLOAT,z),n.setRenderTarget(F);const L=[],U=[];for(let ot=0;ot<2;ot++){let ft=0,Mt=0;for(let nt=ot;nt<z.length;nt+=4)Mt+=z[nt]**2;U.push(Math.sqrt(Mt)/e);for(const[nt,D]of[[0,0],[13,7],[e-5,e-1],[28,32],[26,5]]){let k=0;for(let W=0;W<e;W++)for(let $=0;$<e;$++){const Z=Mi($,e),et=Mi(W,e),lt=Qn*Math.hypot(Z,et)/gn[ot],N=Qn*(Z*nt+et*D)/e-ks(lt)*A,tt=4*($+W*e)+2*ot,at=(1-E)*i[tt]+E*s[tt],it=(1-E)*i[tt+1]+E*s[tt+1];k+=at*Math.cos(N)-it*Math.sin(N)}k*=os(E,o[ot]),ft=Math.max(ft,Math.abs(k-z[4*(nt+D*e)+ot]))}L.push(ft)}let O=0,j=0,Y=0;for(let ot=0;ot<e;ot+=5)for(let ft=0;ft<e;ft+=5){const Mt=(ft+.5)*gn[0]/e,nt=(ot+.5)*gn[0]/e,D=I(Mt,nt)-z[4*(ft+ot*e)];O+=D*D,j++,Y=Math.max(Y,Math.abs(D))}return{errors:L,rms:U,size:e,buoyancy:{rmse:Math.sqrt(O/j),max:Y},glError:P.getError()}}const R=[0,0];function I(F,P,z=0,L=A,U=E,O,j){const Y=Math.max(0,L+z);if(U===0)return r(F,P,Y,O,j);if(U===1)return a(F,P,Y,O,j);const ot=r(F,P,Y,O,j),ft=a(F,P,Y,O&&R,j),Mt=os(U,o[0]);if(O)for(let nt=0;nt<2;nt++)O[nt]=Mt*((1-U)*O[nt]+U*R[nt]);return Mt*((1-U)*ot+U*ft)}return{texture:g.texture,height:h.texture,update:w,inspect:T,heightAt:I,invalidate(){y=!0}}}const pe=64,Is=pe*pe,Hi=pe-1,Ca=2*Math.PI,oa=n=>(n&3)<<4|n&12|n>>4&3;function z3(){const n=new Float64Array(pe/4*6);for(let t=0;t<pe/4;t++)for(let e=1;e<=3;e++){const i=Ca*t*e/pe,s=6*t+2*(e-1);n[s]=Math.cos(i),n[s+1]=Math.sin(i)}return n}const Bn=z3();function Bh(n,t,e){for(let i=0;i<pe;i++){const s=i*e,o=s+pe*t;for(let r=1;r<pe;r*=4){const a=r*t,c=Bn.length/r;for(let l=s;l<o;l+=4*a)for(let u=0,h=l;u<Bn.length;u+=c,h+=t){const d=h+a,f=d+a,g=f+a,v=n[d]*Bn[u]-n[d+1]*Bn[u+1],p=n[d]*Bn[u+1]+n[d+1]*Bn[u],m=n[f]*Bn[u+2]-n[f+1]*Bn[u+3],x=n[f]*Bn[u+3]+n[f+1]*Bn[u+2],M=n[g]*Bn[u+4]-n[g+1]*Bn[u+5],_=n[g]*Bn[u+5]+n[g+1]*Bn[u+4],b=n[h]+m,S=n[h+1]+x,A=n[h]-m,E=n[h+1]-x,y=v+M,w=p+_,T=v-M,R=p-_;n[h]=b+y,n[h+1]=S+w,n[f]=b-y,n[f+1]=S-w,n[d]=A-R,n[d+1]=E+T,n[g]=A+R,n[g+1]=E-T}}}}function U3(n,t,e){const i=[];for(let l=0;l<pe;l++)for(let u=0;u<pe;u++){const h=u+l*pe;if((-u&Hi)+(-l&Hi)*pe<=h||!(n[4*h]||n[4*h+1]))continue;const f=Mi(u,pe)**2+Mi(l,pe)**2;(i[f]??=[]).push(h)}const s=[],o=[],r=[];for(let l=1;l<i.length;l++){if(!i[l])continue;for(const h of i[l]){const d=h&Hi,f=Math.floor(h/pe);o.push(2*(oa(d)+pe*oa(f)),2*(oa(-d)+pe*oa(-f)));const g=4*h,v=4*((-d&Hi)+pe*(-f&Hi));for(const p of[n,t])for(let m=0;m<4;m+=2){const x=g+m,M=v+m;r.push(.5*(p[x]+p[M]),.5*(p[x+1]+p[M+1]),.5*(p[x+1]-p[M+1]),.5*(p[M]-p[x]))}}const u=Ca*Math.sqrt(l);s.push({end:o.length,long:ks(u/gn[0]),short:ks(u/gn[1])})}const a=new Uint16Array(o),c=new Float64Array(r);return function(u,h,d){u.fill(0);const f=os(d,e[0]),g=os(d,e[1]);let v=0,p=0;for(let m=0;m<s.length;m++){const{end:x,long:M,short:_}=s[m],b=Math.cos(h*M)*f,S=Math.sin(h*M)*f,A=Math.cos(h*_)*g,E=Math.sin(h*_)*g;for(;v<x;p+=16){const y=a[v++],w=a[v++],T=b*c[p]+S*c[p+1],R=b*c[p+2]+S*c[p+3],I=A*c[p+4]+E*c[p+5],F=A*c[p+6]+E*c[p+7],P=T+d*(b*c[p+8]+S*c[p+9]-T),z=R+d*(b*c[p+10]+S*c[p+11]-R),L=I+d*(A*c[p+12]+E*c[p+13]-I),U=F+d*(A*c[p+14]+E*c[p+15]-F);u[y]=P-U,u[y+1]=z+L,u[w]=P+U,u[w+1]=L-z}}}}function Vh(n,t){const e=t===ps?1:4,i=new jn(new Uint16Array(n*n*e),n,n,t,Nn);return i.wrapS=i.wrapT=_n,i.minFilter=i.magFilter=He,i}function Hh(n){if(typeof Float16Array<"u"){const t=new Float16Array(n.buffer);return e=>t.set(e)}return t=>{for(let e=0;e<t.length;e++)n[e]=Io.toHalfFloat(t[e])}}function F3(n,t){const e=new Uint16Array(2*Is),i=Hh(e),s=typeof Float16Array>"u"?null:new Float16Array(e.buffer),o=new Float32Array(4*Is),r=[];for(let l=pe;l>=1;l>>=1){const u=l===pe?t.image.data:new Uint16Array(l*l*4);t.mipmaps.push({width:l,height:l,data:u}),r.push({width:l,values:l===pe?o:new Float32Array(u.length),write:Hh(u)})}t.minFilter=Gn;const a=1.1*pe/gn[0],c=1.1*pe/gn[1];return l=>{if(i(l),s)l.set(s);else for(let h=0;h<l.length;h++)l[h]=Io.fromHalfFloat(e[h]);const u=n.image.data;for(let h=0;h<Is;h++){const d=h&Hi,f=h*2,g=d===0?f+2*Hi:f-2,v=d===Hi?f-2*Hi:f+2,p=f-2*pe&2*Is-1,m=f+2*pe&2*Is-1;u[h]=e[f],o[2*f]=.5+a*(l[g]-l[v]),o[2*f+1]=.5+a*(l[p]-l[m]),o[2*f+2]=.5+c*(l[g+1]-l[v+1]),o[2*f+3]=.5+c*(l[p+1]-l[m+1])}r[0].write(o);for(let h=1;h<r.length;h++){const d=r[h-1].values,{width:f,values:g,write:v}=r[h],p=8*f;let m=0;for(let x=0;x<f;x++)for(let M=0;M<f;M++){const _=2*x*p+8*M;for(let b=_;b<_+4;b++)g[m++]=.25*(d[b]+d[b+4]+d[b+p]+d[b+p+4])}v(g)}n.needsUpdate=t.needsUpdate=!0}}function N3(n){const t=Aa(pe),e=Aa(pe,!0),i=gn.map((m,x)=>Qf(t,e,pe,x)),s=U3(t,e,i),o=Ta(t,pe),r=Ta(e,pe),a=new Float64Array(Is*2),c=Vh(pe,ps),l=Vh(pe,an);l.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const u=F3(c,l);let h=-1,d=0,f=!0;function g(m,x=0){!f&&x===d&&m-h<.006&&m>=h||(f=!1,h=m,d=x,s(a,m,x),Bh(a,2,2*pe),Bh(a,2*pe,2),u(a))}function v(m,x,M=0,_=h,b=d){const S=Math.max(0,_+M);return b===0?o(m,x,S):b===1?r(m,x,S):((1-b)*o(m,x,S)+b*r(m,x,S))*os(b,i[0])}function p(){const m=[0,0],x=[0,0];for(let S=0;S<2;S++){for(let A=S;A<a.length;A+=2)x[S]+=a[A]*a[A];x[S]=Math.sqrt(x[S]/Is);for(const[A,E]of[[0,0],[13,7],[pe-5,pe-1],[28,32],[26,5]]){let y=0;for(let T=0;T<pe;T++)for(let R=0;R<pe;R++){const I=Mi(R,pe),F=Mi(T,pe),P=Ca*Math.hypot(I,F)/gn[S],z=Ca*(I*A+F*E)/pe-ks(P)*h,L=4*(R+pe*T)+2*S,U=(1-d)*t[L]+d*e[L],O=(1-d)*t[L+1]+d*e[L+1];y+=U*Math.cos(z)-O*Math.sin(z)}const w=y*os(d,i[S])-a[2*(A+E*pe)+S];m[S]=Math.max(m[S],Math.abs(w))}}let M=0,_=0,b=0;for(let S=0;S<pe;S+=5)for(let A=0;A<pe;A+=5){const E=v((A+.5)*gn[0]/pe,(S+.5)*gn[0]/pe)-a[2*(A+S*pe)];M+=E*E,_++,b=Math.max(b,Math.abs(E))}return{errors:m,rms:x,size:pe,buoyancy:{rmse:Math.sqrt(M/_),max:b},glError:n.getContext?.().getError(),portable:!0}}return{texture:l,height:c,update:g,heightAt:v,inspect:p,invalidate(){f=!0}}}function O3(n,t,e){return n.setRenderTarget?n.extensions.has("EXT_color_buffer_float")&&(!t||!0)?I3(n,t):N3(n):{texture:null,update(){}}}const ra=9.81,k3=Ws[0].heading;function B3(n,t){const e=Math.max(.5,n),i=ra*t/(e*e),o=1/(3.5*(ra/e)*Math.pow(i,-.33)),r=ra*o*o/(2*Math.PI),a=.0016*e*e/ra*Math.sqrt(i);return{Tp:o,Lp:r,Hs:a}}function Gh(n,t){const i=Wn.isClockWise(n)?-1:1;return n.map((s,o)=>{const r=n[(o+n.length-1)%n.length],a=n[(o+1)%n.length],c=new Dt(a.x-r.x,a.y-r.y).normalize();return new Dt(s.x+i*c.y*t,s.y-i*c.x*t)})}function V3(n){const t=new Uint16Array(n.w*n.h);for(let i=0;i<t.length;i++)t[i]=Io.toHalfFloat(Math.max(-2,Math.min(4,-n.y[i])));const e=new jn(t,n.w,n.h,ps,Nn);return e.minFilter=e.magFilter=He,e.flipY=!1,e.needsUpdate=!0,e}const H3=`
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
`,G3=`
  uniform sampler2D tDiffuse, windMap, bedMap;
  uniform vec3 color;
  uniform int wakeCount;
  uniform vec4 swimmers[8], strokes[8];  // xz, cap ; longueur, vitesse, phase, distance
  uniform float dusk, mist, whiteSky;
  uniform vec4 bedRect;
  uniform float time, waveScale, windForce, gustiness, kd, roughness2, projScale, glintScale, ripple;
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

  // Ondes transverses derrière les oiseaux. On modifie la pente qui
  // réfracte le reflet lui-même plutôt que de peindre une traînée dessus.
  vec2 wash(vec2 p,float pixel,out float shade){
    vec2 deltaSlope=vec2(0.);
    shade=0.;
    for(int i=0;i<8;i++){
      if(i>=wakeCount) break;
      vec4 bird=swimmers[i], swim=strokes[i];
      vec2 rel=(p-bird.xy)/swim.x;
      if(dot(rel,rel)>100.)continue;
      vec2 side=vec2(-bird.w,bird.z);
      float x=-dot(rel,bird.zw),y=dot(rel,side);
      float edge=length(vec2(x*2.35,y*4.86));
      float contact=exp(-abs(edge-1.)*7.);
      float trail=smoothstep(-.43,.34,x)*(1.-smoothstep(3.,9.,x));
      float amp=trail*smoothstep(.01,.23,swim.y);
      float arm=abs(y)-(.183+max(0.,x)*.252);
      float freq=31./(1.+max(x,0.)*.095);
      float ripple=arm*freq+.57*sin(x*5.-time*2.4+swim.z);
      float crest=exp(-abs(arm)*4.7);
      float wheel=exp(-abs(y)*2.5)*sin(x*15.-time*4.7+swim.z);
      float wave=amp*(crest*sin(ripple)+.31*wheel);
      float bow=sin(edge*9.-time*3.3)*exp(-abs(edge-1.)*1.23);
      float reduce=1.-smoothstep(.085,.56,pixel/swim.x);
      deltaSlope+=((side*sign(y)+bird.zw*.28)*wave*.036+normalize(rel+vec2(.0001))*bow*.024)*reduce;
      shade+=reduce*(.47*contact+.17*amp*crest+.19*wave+.095*bow+.13*amp*exp(-abs(y)*6.));
    }
    return deltaSlope;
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
    float shelter = .14 + .86*smoothstep(1., 146., fetch);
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
    // Les deux bandes fines s'éteignent quand une ride devient plus petite qu'un pixel (pas de moiré),
    // et non plus à 70 m : de loin, vues en raccourci, elles font les traits horizontaux des photos.
    float fw2 = length(fwidth(q / 1.93)), fw3 = length(fwidth(q / .71));
    float k2 = 1. - smoothstep(.25, .9, fw2), k3 = 1. - smoothstep(.25, .9, fw3);
    // Les rides fines, quand elles sont résolues (de près), portent l'essentiel de la pente : on les voit comme des
    // traits clairs et sombres (IMG_6511, vent de 3 à 4 m/s) au lieu d'un flou gris uniforme.
    vec2 slope = (s0 * .22 + s1 * .1 + (s2 * .13 * k2 + s3 * .09 * k3)) * strength;
    // Rides capillaires toujours présentes (même par vent nul, la surface d'un lac frissonne) :
    // elles brisent les reflets en traits horizontaux (IMG_3019) et la traînée de la Lune en taches.
    float calm = ripple * (.22+.78*shelter) * (.3 + .95 * gust);
    slope += (s1 * .05 + s2 * .07 * k2 + s3 * .06 * k3) * calm;
    slope = slope * R; // retour au repère du monde (transposée)
    // Petite houle résiduelle même dans le dévent de la rive. Trains de rides
    // filtrés d'après leur empreinte pour garder des filets fins en perspective.
    float pixel=length(fwidth(p));
    float flow=dot(windDir,p),crossFlow=dot(vec2(-windDir.y,windDir.x),p);
    float waveA=flow*13.4+crossFlow*3.8-time*4.7+1.6*sin(crossFlow*1.4+time*.34);
    float waveB=flow*23.2-crossFlow*5.2-time*6.6+1.24*sin(crossFlow*2.4+time*.67);
    float modulate=.55+.45*sin(.67*flow+.47*crossFlow-time*.38);
    float trains=sin(waveA)*(1.-smoothstep(1.7,4.6,fwidth(waveA)))+
                 .72*sin(waveB)*(1.-smoothstep(1.7,4.6,fwidth(waveB)));
    float ridges=trains*modulate*(.0011+.021*strength+.004*calm);
    slope+=windDir*ridges;
    // Petites ondes longues vues en raccourci. Elles restent résolues dans un
    // téléobjectif, même lorsque les rides capillaires deviennent subpixel.
    float slow = flow*3.3+crossFlow*.74-time*2.15+.76*sin(flow*1.1+crossFlow*1.93);
    float swell = flow*1.94-crossFlow*.37-time*1.39+.72*sin(crossFlow*.58);
    slope += windDir*(sin(slow)*(1.-smoothstep(2.,5.,fwidth(slow)))*.0027
              +sin(swell)*(1.-smoothstep(2.,5.,fwidth(swell)))*.0019)*(.74+.75*modulate);

    float shadowWake;
    slope+=wash(p,pixel,shadowWake);
    vec3 N = normalize(vec3(-slope.x, 1., -slope.y));

    // Reflet : rendu miroir de la scène. Une surface ridée renvoie, pour chaque pixel, la lumière
    // d'un éventail de directions : les facettes inclinées vers l'observateur montrent le ciel
    // au-dessus des arbres (Cox et Munk : écart-type des pentes ~ sqrt(0,003 + 0,00512 U)).
    // On moyenne le miroir sur cet éventail, surtout vers le ciel (vers le bas de l'image miroir).
    float cosV = max(.0001, dot(N, V));
    vec2 uv0 = vMirror.xy / vMirror.w;
    float sigma = .32 * sqrt(roughness2 * 2.) * strength / max(.05, windForce); // pente rms locale (rad)
    // Par calme plat, la division par la force du vent multipliait l'éventail par 20 : la Lune basse tirait une colonne
    // continue jusqu'au rivage (IMG_5277 : un disque et quelques éclats). Plafond : la pente rms de Cox et Munk.
    sigma = min(sigma, sqrt(roughness2 * 2.));
    // La part des pentes dessinée par les rides résolues ne doit plus être floutée une seconde fois.
    sigma *= mix(.57, .2, k3);
    sigma *= 1.-.86*clamp(shadowWake*4.,0.,1.);
    float spread = 2. * sigma * projScale;          // angle doublé à la réflexion, en fraction d'image
    // La pente longitudinale déplace le reflet verticalement. La pente
    // transversale le déplace peu lorsque le regard rase la surface.
    vec2 forward = normalize(V.xz+vec2(.00001));
    vec2 across = vec2(-forward.y,forward.x);
    vec2 jitter = vec2(dot(across,slope)*(.035+.19*V.y),dot(forward,slope)*1.34)
                * projScale / (1.+.008*dist);
    jitter=clamp(jitter,vec2(-.026,-.12),vec2(.026,.12));
    float phase = fract(dot(slope, vec2(23., 41.)) * 6. + .5);
    vec3 reflected = vec3(0.);
    float wsum = 0.;
    for (int k = 0; k < 8; k++) {
      float t = (float(k) + phase) / 8.;          // 0 -> 1 : de la réflexion directe vers le ciel
      float off = spread * (t * 3. - .8);
      float w = exp(-.5 * (t * 3. - 1.) * (t * 3. - 1.));
      vec2 uv = uv0 + jitter + vec2(0., -off);
      uv = clamp(uv, vec2(.002), vec2(.998));
      reflected += texture2D(tDiffuse, uv).rgb * w;
      wsum += w;
    }
    reflected /= wsum;
    reflected *= 1. - mist * (.49 + .19*smoothstep(.04,.21,V.y));
    // Sur une eau ridée, une part des facettes regarde l'observateur : le Fresnel moyen reste
    // loin de 1 même au ras de l'eau (angle effectif ~ deux écarts-types de pente).
    float cosE = sqrt(cosV * cosV + 14. * sigma * sigma);
    float F = .02 + .98 * pow(1. - min(1., cosE), 5.);

    // Colonne d'eau turbide : on voit le fond seulement là où il y a peu d'eau.
    // (+12 cm : la carte du fond lisse la pente de la grève ; sans cela l'eau paraît claire sur des mètres)
    float depth = max(0., depthAt(p)) + .12;
    float cosT = sqrt(1. - (1. - cosV * cosV) / 1.777);
    float Tr = exp(-kd * (depth + depth / cosT));
    // Lumière qui entre dans l'eau : soleil direct et tout le ciel (sous un ciel couvert, le ciel entier éclaire).
    vec3 light = sunColor * max(0., sunDir.y) + skyLight * 1.25;
    vec3 body = bodyColor * light * (1. - .51*mist);
    body = mix(body,vec3(.43,.44,.407)*skyLight, whiteSky*whiteSky);

    // Scintillement du soleil : rugosité non résolue (Cox et Munk).
    vec3 H = normalize(sunDir + V);
    float NH = max(0., dot(N, H));
    float a2 = roughness2 * (1. + .00035 * dist);
    float t2 = (1. - NH * NH) / max(1e-4, NH * NH);
    float D = exp(-t2 / a2) / (3.14159 * a2 * pow(max(NH, 1e-3), 4.));
    float NL = max(0., dot(N, sunDir));
    float Fs = .02 + .98 * pow(1. - max(0., dot(H, V)), 5.);
    vec3 glint = sunColor * Fs * D * NL / max(.05, 4. * cosV * max(NL, .05)) * smoothstep(-.02, .06, sunDir.y) * glintScale;

    // Un polynôme de Schlick sous-estime légèrement les angles intermédiaires
    // sur l'eau chargée. La fraction transmise est diffusée par la colonne d'eau.
    float varLight=clamp(-dot(forward,slope)*3.2-ridges*4.9,-.22,.22);
    vec3 colorOut = (F*reflected+(1.-F)*body) * (1.+varLight) + glint*(1.-dusk);
    colorOut *= (1.-clamp(shadowWake,-.25,.78));
    float alpha = F + (1. - F) * (1. - Tr);
    // Le fond (rendu par le terrain) apparaît à travers l'eau peu profonde.
    gl_FragColor = vec4(colorOut / max(alpha, 1e-3), clamp(alpha, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function W3(n,t,{low:e}){const{lake:i}=n.meta,s=([A,E])=>new Dt(A,-E),o=new fr(Gh(i.outline.map(s),1.5));for(const A of i.islands)o.holes.push(new Ml(Gh(A.map(s),-1)));const r=new Yl(o),a={name:"Lac de Vesoul-Vaivre",uniforms:Hs.merge([Kt.fog,{wakeCount:{value:0},dusk:{value:0},mist:{value:0},whiteSky:{value:0},swimmers:{value:Array.from({length:8},()=>new ye)},strokes:{value:Array.from({length:8},()=>new ye)},color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},windMap:{value:null},bedMap:{value:null},bedRect:{value:new ye},time:{value:0},waveScale:{value:1},windForce:{value:.5},gustiness:{value:.6},kd:{value:2},glintScale:{value:1},ripple:{value:.3},roughness2:{value:.02},projScale:{value:1},windDir:{value:new Dt(1,0)},windRot:{value:new Dt(1,0)},sunDir:{value:new q(0,1,0)},sunColor:{value:new Bt(3,3,3)},skyLight:{value:new Bt(.5,.6,.8)},bodyColor:{value:new Bt},sandColor:{value:new Bt},mudColor:{value:new Bt}}]),vertexShader:H3,fragmentShader:G3},c=new Dt;t.getDrawingBufferSize(c);const l=e?.4:.75,u=new Oa(r,{textureWidth:Math.round(c.x*l),textureHeight:Math.round(c.y*l),clipBias:.002,shader:a,multisample:e?0:4});u.rotation.x=-Math.PI/2,u.name="lac";const h=u.material;h.fog=!0,h.transparent=!0,h.uniforms.color.value=new Bt(1,1,1);const d=V3(n.levels.lake),f=n.levels.lake;h.uniforms.bedMap.value=d,h.uniforms.bedRect.value.set(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0);const g=O3(t,e);h.uniforms.windMap.value=g.texture;const v={U:4,from:225,gustiness:.6,secchi:.8,clock:0,scale:1,force:.5,dir:new Dt,rot:new Dt};function p(A,E,y=1100){v.U=A,v.from=E;const w=(E+180)*Math.PI/180;v.dir.set(Math.sin(w),-Math.cos(w));const R=Math.atan2(v.dir.x,v.dir.y)-k3;v.rot.set(Math.cos(R),Math.sin(R));const I=B3(A,y);v.sea=I,v.scale=Fe.clamp(I.Lp/Ws[0].peak,.18,1.6),v.force=Math.pow(Fe.clamp((A-.2)/9,0,1.2),.9),h.uniforms.roughness2.value=5e-5+.5*(.003+.00512*A)*Math.min(1,A/2)**2,h.uniforms.ripple.value=Fe.clamp(.06+.45*A,.06,1)}function m(A){v.secchi=A,h.uniforms.kd.value=1.7/A,1-Fe.smoothstep(A,.3,1.2);const E=1-Fe.smoothstep(A,.25,.5);h.uniforms.bodyColor.value.setRGB(.072+.006*E,.082+.016*E,.09-.03*E)}p(4,225),m(.8);function x(A,E){const{rot:y,scale:w,force:T}=v,R=(y.x*A-y.y*E)/w,I=(y.y*A+y.x*E)/w;return g.heightAt?g.heightAt(R,I,0,v.clock)*w*T*.8:0}const M=new q;function _(A,E,y,w,T,R){const I=h.uniforms,F=I.wakeCount.value,P=(A-M.x)**2+(E-M.z)**2;if(P>90**2)return;let z=F;if(F===8){z=0;for(let L=1;L<F;L++)I.strokes.value[L].w>I.strokes.value[z].w&&(z=L);if(I.strokes.value[z].w<=P)return}else I.wakeCount.value++;I.swimmers.value[z].set(A,E,Math.cos(y),Math.sin(y)),I.strokes.value[z].set(w,T,R,P)}function b(A,E,y,w){h.uniforms.wakeCount.value=0,M.copy(w.position),w&&(h.uniforms.projScale.value=.5/Math.tan(w.fov*Math.PI/360)),v.clock+=A/Math.sqrt(v.scale),g.update(v.clock,0);const T=h.uniforms;T.time.value=E,T.mist.value=y.mist||0,T.whiteSky.value=y.whiteSky||0,T.waveScale.value=v.scale,T.windForce.value=v.force,T.gustiness.value=v.gustiness,T.windDir.value.copy(v.dir),T.windRot.value.copy(v.rot),T.sunDir.value.copy(y.sunDir),T.sunColor.value.copy(y.sunColor),T.skyLight.value.copy(y.skyLight)}function S(A,E){u.getRenderTarget().setSize(Math.round(A*l),Math.round(E*l))}return{mesh:u,update:b,wake:_,setWind:p,setSecchi:m,heightAt:x,resize:S,state:v}}const q3=525,X3=.9635,j3=.137,Y3=.148/q3,$3=`
  vec2 base=horizontal*.148+wind+vec2(${X3},${j3})+
    (cameraPosition.xz-cameraPosition.y*horizontal)*${Y3};
`,Wh=.2157;function Z3(n){const t=n?96:192,e=n?14:24,i=6360,s=i+Wh,o=i+86,r=new Float32Array(t*e*6),a=new Float32Array(t*e*3);let c=0,l=0;for(let b=0;b<t;b++){const S=(b/(t-1))**2,A=Math.sqrt(o**2-s**2+(s*S)**2)-s*S;let E=0,y=0,w=0;for(let T=0;T<e;T++){const R=A*(T/e)**2,I=A*((T+1)/e)**2,F=.5*(R+I),P=Math.sqrt(s*s+F*F+2*F*s*S)-i,z=Math.exp(-P/8),L=Math.exp(-(P-Wh)/1.35),U=Math.max(0,1-Math.abs(P-25)/15)/15,O=(I-R)*z,j=(I-R)*L,Y=(I-R)*U;r[c++]=E+.5*O,r[c++]=y+.5*j,r[c++]=w+.5*Y,r[c++]=O,r[c++]=j,r[c++]=F/i,a[l++]=8*z,a[l++]=1.35*L,a[l++]=P<25?1-.5*Math.max(0,(P-10)/15)**2:.5*Math.max(0,(40-P)/15)**2,E+=O,y+=j,w+=Y}}const u=new Uint16Array(t*8),h=new jn(u,t,2,an,Nn);h.minFilter=h.magFilter=He;const d=[.005802,.013558,.0331],f=[.012,.031,.0014],g=Io.toHalfFloat,v=new q;let p,m,x,M;function _(b,S,A,E){if(p===b&&m===S&&x===A&&M===E)return;p=b,m=S,x=A,M=E;const y=Math.max(.008,b*(1-.56*S)),w=.009+.009*E+.027*A+.015*S,T=16.8*(1-.23*A);for(let R=0;R<3;R++){let I=0,F=0;const P=d[R],z=w*(1.08-.08*R),L=f[R],U=6.31*P+1.35*z+L;v.setComponent(R,Math.exp(-U/Math.sqrt(y*y+.0013)));for(let O=0;O<t;O++){let j=0,Y=0;for(let ot=0;ot<e;ot++){const ft=r[I]*P+r[I+1]*z+r[I+2]*L,Mt=y+r[I+5]*.45,nt=(a[F]*P+a[F+1]*z+a[F+2]*L)/Math.sqrt(Mt*Mt+.0013),D=Math.exp(-ft-nt);j+=r[I+3]*D,Y+=r[I+4]*D,I+=6,F+=3}u[4*O+R]=g(T*P*j),u[4*(t+O)+R]=g(T*z*.92*Y)}}h.needsUpdate=!0}return{update:_,lookup:h,direct:v}}function K3(n){const t=Ro(320839),e=Float32Array.from({length:256*256},()=>t()-.5),i=new Uint8Array(n*n*4);function s(c,l,u,h){c*=u,l*=u;const d=Math.floor(c),f=Math.floor(l),g=u-1,v=(d&g)+h,p=(d+1&g)+h,m=(f&g)<<8,x=(f+1&g)<<8;return c-=d,l-=f,c=c*c*(3-2*c),l=l*l*(3-2*l),(e[v+m]*(1-c)+e[p+m]*c)*(1-l)+(e[v+x]*(1-c)+e[p+x]*c)*l}function o(c,l,u){c*=u,l*=u;const h=Math.floor(c),d=Math.floor(l),f=u-1;let g=2;for(let v=d-1;v<=d+1;v++)for(let p=h-1;p<=h+1;p++){const m=(p&f)+((v&f)<<8),x=p+.5+.92*e[m]-c,M=v+.5+.92*e[m+128]-l;g=Math.min(g,x*x+M*M)}return .43-Math.sqrt(g)}const r=c=>Math.max(0,Math.min(255,Math.round(255*(.5+c))));for(let c=0;c<n;c++)for(let l=0;l<n;l++){const u=4*(l+n*c),h=l/n,d=c/n,f=h+.046*s(h,d,4,2)+.012*s(h,d,16,44),g=d+.046*s(h,d,4,15)+.012*s(h,d,16,98),v=s(f,g,4,22),p=s(f,g,8,58),m=s(f,g,32,64),x=s(f,g,64,128),M=o(f,g,16),_=o(f,g,32),b=.62*s(f,g,16,21)+.44*m+.34*x+.19*s(f,g,128,0);i[u]=r(.44*v+.37*p+.31*M+.18*_+.12*b),i[u+1]=r(b),i[u+2]=r(.56*s(f,g,8,42)+.38*s(f,g,16,0)+.28*m+.22*x),i[u+3]=r(.86*_+.37*x+.28*b)}const a=new jn(i,n,n);return a.wrapS=a.wrapT=_n,a.minFilter=Gn,a.magFilter=He,a.generateMipmaps=!0,a.needsUpdate=!0,a}const J3=`
  varying vec3 rd;
  uniform vec3 lightDir,solar;
  uniform float clock,warm,storm,haze,gain,cirrusAmount,puff,cover,cloudScale,desat,night;
  uniform vec3 moonDir,moonColor;
  uniform sampler2D weather,scattering,cloudLut;
  uniform vec2 cloudOffset;
  uniform float mist;
  uniform vec4 cloudLook;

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
    ${$3}
    base=(base-.5)*cloudScale+.5; // taille des nuages (Le lac de mon père)
    // Shear the thin high veil across the slower lower layer.
    vec4 eddies=texture2D(weather,base*3.51-wind*.67);
    vec2 cirrus=horizontal*vec2(.095,.268)+wind*1.87+.026*(eddies.xy-.5);
    cirrus.y+=.45*cirrus.x;
    vec4 ice=texture2D(weather,cirrus);
    float veil=smoothstep(.515,.82,ice.b+.14*(ice.a-.5));
    sky+=cirrusAmount*veil*(.058+.088*face)*mix(vec3(.96,1.,1.08),vec3(1.38,.76,.52),warm)
         *smoothstep(.08,.42,h)*(1.-.85*storm);

    float coverage=0.;
    vec3 advect=normalize(d+vec3(cloudOffset.x,0.,cloudOffset.y)*h);
    vec2 polar=vec2(.5+atan(advect.z,advect.x)*.15915494,asin(clamp(advect.y,0.,1.))*.63661977);
    vec4 v=textureLod(cloudLut,polar,0.);
    float st=cloudLook.x;
    float glow=1.-.93*storm;
    float disk=smoothstep(.999976,.999994,mu);
    float lightThrough=.75*pow(face,151.)+23.*disk*(1.-storm);
    sky+=solar*glow*lightThrough;
    sky*=mix(vec3(1.),vec3(.69,.85,1.18),smoothstep(.05,.46,h)*(1.-st));
    // Lumière indirecte froide des bases, diffusion avant et argenture sur les bords.
    float lit=v.r/max(.01,.8*v.a), ht=v.g/max(.01,v.a);
    float powder=v.b/max(.01,v.a);
    vec3 baseLight=mix(vec3(.246,.293,.375),vec3(.31,.339,.386),st);
    float scatter=.53+.67*ht+.44*powder;
    vec3 masses=baseLight*scatter+solar*(lit*(1.9+.85*ht)+powder*.14);
    masses+=tint*arc*(.42+.33*lit+powder*.5);
    float altitude=smoothstep(.03,.24,h);
    vec3 distant=mix(horizon,vec3(.72,.79,.91),.54);
    masses=mix(distant,masses,.43+.57*altitude);
    masses*=cloudLook.y;
    coverage=v.a*smoothstep(.03,.086,h);
    sky=mix(sky,masses,coverage);
    // Le plafond d'hiver se confond progressivement avec le voile devant les arbres.
    float shade=clamp(.24+lit*.92+ht*.55+powder*.22,.0,1.4);
    vec3 flatLight=mix(vec3(.68,.785,.92),vec3(.86,.89,.95),cloudLook.z);
    vec3 deck=mix(distant,flatLight*cloudLook.y*mix(1.,.32+shade*.71,cloudLook.w),smoothstep(.012,.29,h));
    sky=mix(sky,deck,st*st);
    vec3 outc=gain*mix(horizon,sky,smoothstep(-.015,.035,d.y));
    outc=mix(outc,mix(vec3(.410,.493,.596),vec3(.633,.77,.94),smoothstep(.015,.096,h)),mist);
    // Désaturation (lac de Vesoul) : le bleu des photos est moins vif que le ciel physique ; la luminance est conservée.
    float lum=dot(outc,vec3(.2126,.7152,.0722));
    outc=mix(outc,vec3(lum),desat*smoothstep(.0,.5,d.y)*.9)*(1.+desat*.35*smoothstep(.05,.6,d.y));
    // Nuit (lac de Vesoul) : ciel sombre, halo orangé des villes à l'horizon, disque et halo de la Lune.
    if(night>0.){
      vec3 nsky=mix(vec3(.034,.031,.023),vec3(.002,.003,.006),smoothstep(-.025,.28,d.y));
      float mm=dot(normalize(d),moonDir);
      float ang=acos(clamp(mm,-1.,1.));
      // Disque surexposé et diffusion de la lumière dans l'air au-dessus de la ville.
      nsky+=moonColor*(smoothstep(.999984,.999992,mm)*4.5+exp(-ang*87.)*.25+exp(-ang*19.)*.023);
      outc=mix(outc,nsky,night);
    }
    gl_FragColor=vec4(outc,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Q3(n,t=!1){const e=Z3(t),i={lightDir:{value:n},clock:{value:0},gain:{value:1},desat:{value:0},night:{value:0},moonDir:{value:new q(0,1,0)},moonColor:{value:new Bt(0,0,0)},cirrusAmount:{value:1},puff:{value:1},cover:{value:0},cloudScale:{value:1},warm:{value:0},storm:{value:0},haze:{value:1},weather:{value:K3(t?256:512)},scattering:{value:e.lookup},solar:{value:e.direct}},s=new Ge({name:"Sierra atmosphere",uniforms:i,side:vn,depthWrite:!1,vertexShader:`
      varying vec3 rd;
      void main() {
        rd=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w*.999999;
      }
    `,fragmentShader:J3}),o=new Tt(new hs(1100,24,16),s);return o.frustumCulled=!1,o.renderOrder=90,o.onBeforeRender=()=>e.update(i.lightDir.value.y,i.warm.value,i.storm.value,i.haze.value),o}function tM(n){let t=127;const e=new Float32Array(n**3);for(let o=4,r=.51;o<=n;o*=2,r*=.54){const a=Float32Array.from({length:o**3},()=>(t=t*16807%2147483647)/2147483647-.5),c=Float32Array.from({length:n},(u,h)=>{const d=h*o/n%1;return d*d*(3-2*d)});let l=0;for(let u=0;u<n;u++)for(let h=0;h<n;h++){const d=Math.floor(u*o/n),f=Math.floor(h*o/n),g=(d*o+f)*o,v=(d*o+(f+1)%o)*o,p=((d+1)%o*o+f)*o,m=((d+1)%o*o+(f+1)%o)*o,x=c[h],M=c[u];for(let _=0;_<n;_++){const b=Math.floor(_*o/n),S=(b+1)%o,A=c[_],E=(1-A)*a[g+b]+A*a[g+S],y=(1-A)*a[v+b]+A*a[v+S],w=(1-A)*a[p+b]+A*a[p+S],T=(1-A)*a[m+b]+A*a[m+S];e[l++]+=r*((1-M)*(E+(y-E)*x)+M*(w+(T-w)*x))}}}const i=new Uint8Array(e.length);for(let o=0;o<i.length;o++)i[o]=Math.max(0,Math.min(255,128+e[o]*351));const s=new lf(i,n,n,n);return s.format=ps,s.wrapS=s.wrapT=s.wrapR=_n,s.minFilter=s.magFilter=He,s.needsUpdate=!0,s}const eM=`
  precision highp sampler3D;
  uniform sampler3D cloudNoise;
  uniform vec3 light;
  uniform vec4 cloud; // seuil, échelle, hauteur du nuage, proportion de stratus
  varying vec2 coord;

  float sampleCloud(vec3 p){
    float h=(p.y-1.)/cloud.z;
    vec3 q=vec3(p.x,p.y*.65,p.z)*cloud.y;
    q.z+=.28*q.x;
    float large=texture(cloudNoise,q*.105+.27).r;
    float medium=texture(cloudNoise,q*.314+.48).r;
    float detail=texture(cloudNoise,q.zxy*.97).r;
    float edge=texture(cloudNoise,q.yxz*3.71).r;
    float weather=texture(cloudNoise,vec3(p.xz*.031,.32)).r;
    float n=.44*large+.36*medium+.142*detail+.058*edge+.23*(weather-.5);
    float profile=.22*h*h + .11*pow(1.-clamp(h,0.,1.),8.);
    float d=n-cloud.x-profile;
    return smoothstep(-.044,.086,d)*smoothstep(0.,.14,h)*(1.-smoothstep(.75,1.,h));
  }
  void main(){
    float az=(coord.x-.5)*6.2831853;
    float el=coord.y*1.570796;
    vec3 rd=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));
    // La brume masque les nuages au-delà d'une trentaine de kilomètres.
    if(rd.y<.027){ gl_FragColor=vec4(0.);return; }
    float stepLen=cloud.z/(rd.y*float(STEPS));
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec3 p=rd*(1./rd.y+(.39+jitter*.22)*stepLen);
    float trans=1.,lum=0.,elev=0.,thin=0.;
    for(int i=0;i<STEPS;i++){
      float rho=sampleCloud(p);
      if(rho>.003){
        float tau=stepLen*rho*mix(14.,9.,cloud.w);
        float weight=trans*(1.-exp(-tau));
        float alt=(p.y-1.)/cloud.z;
        // Trois longueurs de trajet dans la direction du soleil : liseré
        // brillant des bords, lumière transmise, ombre de la cellule voisine.
        float block=.16*rho + .42*sampleCloud(p+light*.063)
                    + .73*sampleCloud(p+light*.18)+1.2*sampleCloud(p+light*.4);
        lum+=weight*(exp(-3.1*block)+.18*exp(-.82*block));
        elev+=weight*alt;
        thin+=weight*(1.-rho);
        trans-=weight;
        if(trans<.005)break;
      }
      p+=rd*stepLen;
    }
    gl_FragColor=vec4(lum*.8,elev,thin,1.-trans);
  }
`;function nM(n,t,e){const i=e?1536:4096,s=new hi(i,i/4,{depthBuffer:!1,wrapS:_n}),o={cloudNoise:{value:tM(e?64:128)},light:{value:new q},cloud:{value:new ye}},r=new Tt(new Yn(2,2),new Ge({uniforms:o,defines:{STEPS:e?24:60},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:eM}));r.frustumCulled=!1;const a=new Ia(-1,1,1,-1,0,1),c=t.material.uniforms;Object.assign(c,{mist:{value:0},cloudLut:{value:s.texture},cloudOffset:{value:new Dt},cloudLook:{value:new ye}});let l=null;function u(h,d,f,g){const v=h.stratus??0,p=o.cloud.value,m=c.lightDir.value;if(l!==h||o.light.value.distanceToSquared(m)>1e-4){l=h,o.light.value.copy(m);const x=h.threshold??(h.cumulus?.642-.128*h.cumCover:.653);p.set(x,1.05/(h.cumSize??1),.83*(h.cumTall??1),v),c.cloudLook.value.set(v,h.brightness??1.19,h.neutral??.5,h.stratusTexture??1);const M=n.getRenderTarget();n.setRenderTarget(s),n.render(r,a),n.setRenderTarget(M)}d&&c.cloudOffset.value.set(d.position.x-g.x*f,d.position.z-g.y*f).multiplyScalar(1/1150)}return{update:u}}ge.fog_fragment=ge.fog_fragment.replace("fogDensity * fogDensity * vFogDepth * vFogDepth","(fogDensity > .001 ? .019 * fogDensity * vFogDepth + 6.25 * pow(max(0., .294 * fogDensity * vFogDepth), 4.65) : .67 * fogDensity * vFogDepth)");const iM=[.2,.9,2.5,4.4,6.7,9.3,12.3],sM=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],Po={beau:{label:"Grand beau",storm:0,haze:.7,visibility:45,clouds:0,cover:-.17,cirrus:.35,puff:.75,threshold:.77,desat:.19},cumulus:{label:"Beau, cumulus",storm:.08,haze:.25,visibility:35,clouds:.4,cirrus:.1,puff:1,cover:-.13,gain:.78,cumulus:1,cumCover:.78,cumSize:1.16,threshold:.621,brightness:1.32,desat:.2},epars:{label:"Cumulus épars",storm:0,haze:.3,visibility:40,clouds:.2,cirrus:.1,puff:1,cover:-.16,gain:.8,cumulus:1,cumCover:.5,cumSize:.82,threshold:.673,brightness:1.49,desat:.18},bourgeonnant:{label:"Gros cumulus",storm:.2,haze:.6,visibility:30,clouds:.5,cirrus:.2,puff:1,cover:-.05,gain:.7,cumulus:1,cumCover:.85,cumSize:1.35,cumTall:1.5,cumGrey:.25,desat:.3,threshold:.515,brightness:1.19},voile:{label:"Voilé",storm:.12,haze:1.3,visibility:22,clouds:.25,stratus:.61,threshold:.435,brightness:1.08,cumSize:.87,cumTall:.36,stratusTexture:1,stratusBright:1.15,stratusDark:.35},couvert:{label:"Couvert",storm:.3,haze:1.2,visibility:12,clouds:.2,stratus:1,brightness:1.6,neutral:1,threshold:.45,stratusTexture:.15,stratusBright:1.05,stratusDark:.15},nuageux:{label:"Nuageux",storm:.38,haze:1.1,visibility:18,clouds:.6,stratus:.44,threshold:.454,brightness:.91,stratusTexture:1,stratusBright:.9,stratusDark:.45,cumulus:1,cumCover:1,cumSize:1.7,cumTall:.8,cumGrey:.6},sombre:{label:"Gris sombre",storm:.5,haze:1.1,visibility:16,clouds:.5,stratus:1,brightness:.61,threshold:.41,cumSize:1.56,stratusTexture:1,stratusBright:.72,stratusDark:.95},brume:{label:"Brume",storm:.3,haze:2,visibility:3,clouds:.2,stratus:1,threshold:.4,brightness:.92,neutral:.14,stratusTexture:.05,stratusBright:1,stratusDark:.1,stratusBase:300},orage:{label:"Orageux",storm:.85,haze:1.2,visibility:9,clouds:1,threshold:.395,brightness:.46,stratus:.72}};function oM(n,t,e){const i=new q(0,1,0),s=Q3(i,e);s.name="ciel",n.add(s);const o=nM(t,s,e),r=new Dt,a=new Tp(16777215,3),c=new wp(10467544,4868666,1);n.add(a,a.target,c);const l=e?1024:3072;a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-58,right:58,top:58,bottom:-58,near:460,far:825}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-23e-5,a.shadow.normalBias=0,n.fog=new Bl(12110040,0);const u={year:2026,month:5,day:20,hours:17,sky:"beau",solar:null},h={sunDir:new q(0,1,0),sunColor:new Bt,skyLight:new Bt,horizon:new Bt},d=s.material.uniforms;function f(){const x=Gf(u.year,u.month,u.day,u.hours);u.solar=x;const M=x.direction;i.set(M.x,Math.max(-.02,M.y),M.z).normalize();const _=Po[u.sky],b=x.elevation,S=1-Fe.smoothstep(b,3,22);d.warm.value=S,d.storm.value=_.storm,d.haze.value=_.haze,d.gain.value=_.gain??.8,d.desat.value=_.desat??.35,d.cirrusAmount.value=_.cirrus??1,d.puff.value=_.puff??1,d.cover.value=_.cover??0,d.cloudScale.value=_.scale??1;const A=_.stratus||0,E=h.horizon.setRGB(.66,.79,.91).lerp(new Bt(1,.62,.38),S*.8*(1-A)).lerp(new Bt(.355,.435,.495),_.storm).lerp(new Bt(.66,.74,.84),A*.85),y=Fe.smoothstep(b,-3,6);E.multiplyScalar(.15+.85*y);const w=1-Fe.smoothstep(b,-9,-2);u.night=w;const T=kx(u.year,u.month,u.day,u.hours);u.moon=T;const R=T.direction,I=Fe.smoothstep(T.elevation,-1,3),F=new Bt(1,.5,.2).lerp(new Bt(.92,.94,1),Fe.smoothstep(T.elevation,6,38)).multiplyScalar(T.phase*I);d.mist.value=u.sky==="brume"?1:0,h.mist=d.mist.value,h.whiteSky=_.neutral??0,d.night.value=w,d.moonDir.value.set(R.x,R.y,R.z),d.moonColor.value.copy(F),h.mist&&E.setRGB(.431,.519,.627),E.lerp(new Bt(.042,.043,.033),w),n.fog.color.copy(E).multiplyScalar(.95),n.fog.density=3.912/(_.visibility*1e3);const P=d.solar.value,z=(1-.8*_.storm)*(1-.88*A*A);h.sunColor.setRGB(P.x,P.y,P.z).multiplyScalar(3.52*z*Fe.smoothstep(b,-1,4));const L=1-A*A*(1-.6*(_.stratusTexture??0));u.sunGlint=Math.pow(Math.max(0,L),1.5)*(1-.8*_.storm),a.color.copy(h.sunColor).multiplyScalar(1/3.2),a.intensity=3.2,h.sunDir.copy(i),w>0&&(h.sunColor.lerp(F.clone().multiplyScalar(.05),w),w>.5&&T.elevation>-1&&h.sunDir.set(R.x,Math.max(.02,R.y),R.z).normalize(),a.color.copy(h.sunColor).multiplyScalar(1/3.2));{const j=g?g.position:new q,Y=g?g.getWorldDirection(new q):new q(0,0,-1);Y.y=0,Y.lengthSq()>1e-6&&Y.normalize();const ot=116/l,ft=Math.round((j.x+Y.x*23)/ot)*ot,Mt=Math.round((j.z+Y.z*23)/ot)*ot;a.target.position.set(ft,Math.max(0,j.y-30),Mt),a.position.copy(a.target.position).addScaledVector(h.sunDir,650),a.target.updateMatrixWorld()}const U=w<.5&&z>.25&&b>1.5;a.castShadow!==U&&(a.castShadow=U),h.skyLight.setRGB(.32,.42,.6).lerp(new Bt(.42,.42,.44),_.storm).lerp(new Bt(.49,.53,.58),A).multiplyScalar((.25+.75*y)*(1+.3*_.storm+.5*A)),h.skyLight.multiplyScalar(1-.97*w).add(new Bt(.006,.0045,.003).multiplyScalar(w)),c.color.copy(h.skyLight).multiplyScalar(1.6),c.groundColor.setRGB(.25,.24,.17).multiplyScalar((.2+.8*y)*(1-.86*w)),c.intensity=1.55+.52*A;const O=(u.windFrom??225)*Math.PI/180;r.set(-Math.sin(O),Math.cos(O)).multiplyScalar(1.3*(u.windSpeed??1)),g&&o.update(_,g,v,r)}let g=null,v=0;function p(x){Object.assign(u,x),f()}function m(x,M,_){g=_||g,v=M,d.clock.value=M,f()}return f(),{sky:s,sun:a,hemi:c,env:h,state:u,set:p,update:m}}const fi=2*Math.PI;function fn(n,t,e,i=n.sampleRate,s=!1){const o=n.createBuffer(1,Math.round(i*t),i),r=o.getChannelData(0);e(r,i);let a=0,c=0;for(let u=0;u<r.length;u++)a+=r[u]*r[u],c=Math.max(c,Math.abs(r[u]));const l=s?1/Math.max(1e-4,c):Math.sqrt(r.length/Math.max(a,1e-6));for(let u=0;u<r.length;u++)r[u]*=l;return o}function _i(n,t,e,i,s,o,r=!1){const a=fi*i/t,c=Math.exp(-1/(s*t)),l=2*Math.cos(a);let u=-Math.sin(a),h=0;const d=Math.min(Math.ceil(5*s*t),r?n.length:n.length-e);for(let f=0;f<d;f++){const g=e+f;n[g>=n.length?g-n.length:g]+=o*h;const v=l*h-u;u=h,h=v,o*=c}}function rM(n,t,e){const i=e==="drops",s=e==="lap",o=i?.41:s?.79:.48;return fn(n,o,(r,a)=>{if(!i){let l=0,u=0;const h=s?.081:.008;for(let d=0;d<r.length;d++){const f=d/a,g=Math.min(1,f/h)*(1-f/o)**4;l+=(t()*2-1-l)*(s?.29:.48),u+=(l-u)*.04,r[d]=g*(.88*l+2.7*u)}_i(r,a,Math.floor(a*h),132+101*t(),.018,.27)}const c=i?11:s?74:52;for(let l=0;l<c;l++){const u=t()**2,h=Math.floor(u*a*o*.76),d=(i?970:370)*4.7**t(),f=(.16+.62*t())*(1-.67*u);_i(r,a,h,d,.0012+t()*.0034,f*(i?.88:.6))}for(let l=0;l<.003*a;l++)r[l]*=l/(.003*a),r[r.length-1-l]*=l/(.003*a)},Math.min(n.sampleRate,24e3),!0)}function aM(n,t){return fn(n,5.71,(e,i)=>{for(let s=0;s<4180;s++){const o=Math.floor(t()*e.length),r=850+3900*t(),a=.12+t()**4,c=Math.ceil(i*(.0013+t()*.007));let l=0;for(let u=0;u<c;u++)l+=(t()*2-1-l)*.62,e[(o+u)%e.length]+=a*l*(1-u/c)**2;s%3===0&&_i(e,i,o,r,.0024,a*.29,!0)}},Math.min(n.sampleRate,24e3))}function $o(n,t,e,i,s=0){return fn(n,4.15,(o,r)=>{const a=1-Math.exp(-fi*e/r),c=1-Math.exp(-fi*i/r);let l=0,u=0;for(let h=0;h<o.length;h++)o[h]=t()*2-1;for(let h=-Math.floor(r*.07);h<o.length;h++){const d=o[h<0?h+o.length:h]+s*(u-l);l+=(d-l)*a,u+=(d-u)*c,h>=0&&(o[h]=u-l)}},Math.min(n.sampleRate,24e3))}function cM(n,t){return fn(n,5.21,(e,i)=>{const s=new Float32Array(Math.ceil(e.length/8));for(let v=0;v<820;v++){const p=Math.floor(t()*e.length),m=.65*Math.pow(15,t()),x=(65e-5+84e-5*t())*Math.sqrt(m),M=t()**2.5;_i(e,i,p,3260/m,x,.36*M,!0),s[p>>3]+=M*m}const o=Math.round(i*.21),r=Math.exp(-1/(i*.021)),a=1-Math.exp(-fi*65/i),c=1-Math.exp(-fi*300/i);let l=Ro(81933),u=0,h=0,d=0,f=0,g=0;for(let v=-o;v<e.length;v++){v===e.length-o&&(l=Ro(81933));const p=v<0?v+e.length:v;u*=r,p&7||(u+=s[p>>3]),h+=(u-h)*.019,d+=(l()*2-1-d)*c,f+=(d-f)*a,g+=(d-f-g)*.092,v>=0&&(e[v]+=g*h)}},Math.min(n.sampleRate,22050))}const Ra=2*Math.PI;function lM(n,t,e,i,s,o){const r=Math.floor(e*t),a=Math.min(t*.35,3260/i),c=Math.min(3.25/a,(65e-5+48e-5*o())*Math.sqrt(i)),l=Math.min(n.length,r+Math.ceil(c*5*t)),u=Math.exp(-1/(c*t)),h=.031+.084*o(),d=Ra*a/t;let f=1,g=0,v=0;const p=1-Math.exp(-1/(t*23e-5));for(let m=r;m<l;m++)g+=d*(1+h*(1-f)),n[m]+=s*Math.sin(g)*f*v,v+=(1-v)*p,f*=u}function uM(n,t,e,i,s,o,r,a){for(let c=0;c<a;c++){const l=e()**1.36,u=o*(.81-.28*l)*Math.exp(2.42*e()),h=r*(1-.6*l)*(.24+.76*e()**2);lM(n,t,i+l*s,u,h,e)}}function hM(n,t,e,i,s,o,r,a){const c=Math.round(e*t),l=c+Math.round(i*t),u=l+Math.round(s*t),h=Math.min(u,n[0].length);for(let d=c;d<h;d++){const f=d<l?(d-c)/(l-c):(u-d)/(u-l),g=f*f*(3-2*f);n[0][d]+=o*g,n[1][d]+=r*g,n[2][d]+=a*g}}function fM(n,t,e,i){const s=x=>1-Math.exp(-Ra*x/e),o=s(51),r=s(330),a=s(1290),c=s(6100),l=s(27);let u=0,h=0,d=0,f=0,g=0,v=0,p=0,m=0;for(let x=0;x<n.length;x++){const M=i()*2-1;f+=(M-f)*o,g+=(M-g)*r,v+=(M-v)*a,p+=(M-p)*c,m+=(i()*2-1-m)*l;const _=1+Math.min(.77,Math.max(-.72,8*m));u+=(g-f-u)*r,h+=(v-g-h)*a,d+=(p-v-d)*c,n[x]+=_*(.49*u*t[0][x]+.38*h*t[1][x]+.44*d*t[2][x])}}function dM(n,t,e){const i=Math.min(n.sampleRate,32e3),s=e==="catch"?.255+.071*t():e==="pull"?.324+.062*t():.452+.108*t(),o=n.createBuffer(1,Math.ceil(i*s),i),r=o.getChannelData(0),a=Array.from({length:3},()=>new Float32Array(r.length)),c=(...x)=>hM(a,i,...x),l=(...x)=>uM(r,i,t,...x),u=.81+.42*t();if(e==="catch"){const x=.012+.019*t(),M=.74+.43*t();c(0,x,.099,.52,.48,.151),c(x,.035*M,.169,.72*u,.44*M,.095),c(.041,.073*M,.13,.34,.285,.056),l(.008,.114*u,.82,.192,71),l(x+.028*M,.141,1.27*u,.217,103),l(.109+t()*.043,.131,1.18*u,.154,68)}else if(e==="pull"){c(0,.115,s-.115,1.22,.47,.061);for(let x=0;x<5;x++){const M=.007+(.64*x+t()*.43)*s/4;c(M,.016+t()*.025,.082,.36+t()*.38,.194,.016),l(M+.006,.077,1.32*u,.102+t()*.072,26)}}else{c(0,.045,.214,.44,.54,.146),l(.013,.142,.83,.219,97);const x=.033+.07*t();c(x,.041,.151,.32,.23,.097),l(x,.165,1.28,.195,53);for(let M=0;M<12;M++){const _=(M+t())/12,b=.104+(s-.139)*_,S=(.38+.62*t())*(1-.61*_);c(b,.002,.014+.018*t(),.257*S,.192*S,.103*S),l(b,.028,.82+.54*t(),.149*S,10)}}fM(r,a,i,t);const h=1-Math.exp(-Ra*(e==="pull"?83:125)/i);let d=0,f=1e-8,g=0,v=0;const p=1-Math.exp(-Ra*(e==="pull"?2150:6350)/i);for(let x=0;x<r.length;x++){g+=(r[x]-g)*p,v+=(g-v)*p,d+=(v-d)*h;const M=Math.min(1,x/(.0016*i),(r.length-1-x)/(.016*i));r[x]=(v-d)*M*M*(3-2*M),f=Math.max(f,Math.abs(r[x]))}const m=.75/f;for(let x=0;x<r.length;x++)r[x]*=m;return o}function pM(n,t=Math.random){const e=i=>Array.from({length:6},()=>dM(n,t,i));return{catch:e("catch"),pull:e("pull"),release:e("release")}}const ni=n=>Math.min(n.sampleRate,32e3),ls=n=>Math.sin(Math.PI*n)**2;function cn(n,t,e,i,s,o,r=[1],a=null){const c=Math.floor(e*t),l=Math.floor(i*t);let u=0;for(let h=0;h<l&&c+h<n.length;h++){const d=h/l,f=s(d);u+=fi*f/t;let g=0;for(let v=0;v<r.length&&!((v+1)*f>t*.45);v++)g+=r[v]*Math.sin((v+1)*u);n[c+h]+=o(d)*g*(a?a(h/t):1)}}const ui=(n,t)=>e=>n*Math.pow(t/n,e),xo=(n,t=1.5)=>e=>Math.min(1,e/n)*(1-e)**t;function mM(n,t){const e=t()<.3;return fn(n,e?.3:.42,(i,s)=>{if(e){for(const a of[0,.13])cn(i,s,.01+a,.05,ui(1550,1250),xo(.08,1.2),[1,.5,.25]);return}const o=880+180*t(),r=45+20*t();cn(i,s,.01,.2,a=>o*(1+.12*Math.sin(Math.PI*a)-.05*a),xo(.05,.6),[1,.8,.6,.45,.3,.2],a=>.3+.7*Math.abs(Math.sin(Math.PI*r*a))**3),cn(i,s,.25,.1,ui(o*1.05,o*.85),xo(.1,1.5),[1,.6,.3])},ni(n),!0)}function gM(n,t){const e=3+Math.floor(t()*4),i=.26+.06*t(),s=230+40*t(),o=a=>Math.exp(-(((a-1100)/380)**2))+.6*Math.exp(-(((a-2400)/520)**2))+.08,r=Array.from({length:18},(a,c)=>o((c+1)*s)/Math.sqrt(c+1));return fn(n,e*i+.25,(a,c)=>{for(let l=0;l<e;l++){const u=1-.55*l/e,h=.16+.05*t()-.015*l;cn(a,c,.01+l*i,h,d=>s*(1+.08*Math.min(1,d/.2)-.14*Math.max(0,d-.2))*(1-.03*l),d=>u*Math.min(1,d/.06)*(1-d)**.8,r,d=>1+.25*Math.sin(fi*31*d))}},ni(n),!0)}function vM(n,t){if(t()<.3){const s=12+Math.floor(t()*9),o=11+3*t();return fn(n,s/o+.1,(r,a)=>{for(let c=0;c<s;c++){const l=Math.floor((c/o+.004*t())*a),u=Math.sin(Math.PI*(c+.5)/s)**.7;_i(r,a,l,1700+500*t(),.006,u),_i(r,a,l,620+80*t(),.011,.6*u)}},ni(n),!0)}const e=.42+.2*t(),i=280+60*t();return fn(n,e+.05,(s,o)=>{const r=Math.floor(e*o);let a=0,c=0,l=0;for(let u=0;u<r;u++){const h=u/r;c+=(t()*2-1-c)*.002;const d=i*(1+.1*Math.sin(Math.PI*h)-.12*h)*(1+1.6*c);a+=fi*d/o;let f=0;for(let v=1;v<=14&&v*d<o*.45;v++){const p=v*d;f+=Math.sin(v*a)*(Math.exp(-(((p-900)/420)**2))+.7*Math.exp(-(((p-2e3)/600)**2))+.1)/Math.sqrt(v)}l+=(t()*2-1-l)*.5;const g=Math.min(1,h/.07)*(1-h)**.7;s[u]=g*(f*(.65+.35*Math.sin(a/2))+.5*l*(.5+.5*Math.sin(a)))}},ni(n),!0)}function xM(n,t){return fn(n,2.4,(e,i)=>{let s=.02;const o=4+Math.floor(t()*3),r=3+Math.floor(t()*3);for(let a=0;a<o;a++,s+=.115){const c=6e3-1100*a/o;cn(e,i,s,.06,ui(c,c*.78),ls,[1,.12])}for(let a=0;a<r;a++,s+=.075){const c=4300-500*a/r;cn(e,i,s,.05,ui(c,c*.85),ls,[1,.1])}cn(e,i,s+.02,.2,ui(5600,2500),a=>Math.min(1,a/.1)*(1-a)**.5,[1,.15]),cn(e,i,s+.24,.09,a=>2800+800*Math.sin(Math.PI*a),ls,[1,.1])},ni(n),!0)}function MM(n,t){return fn(n,2.6,(e,i)=>{let s=.02;const o=14+Math.floor(t()*7);for(let c=0;c<o;c++){const l=.03+.04*t(),u=2500+3500*t();cn(e,i,s,l,ui(u,u*(.7+.7*t())),h=>.35*ls(h),[1,.1]),s+=l+.01+.02*t()}const r=[2400,3e3,2700,3400,2900,3200],a=4+Math.floor(t()*3);for(let c=0;c<a;c++,s+=.16){const l=r[(c+Math.floor(t()*3))%r.length];cn(e,i,s,.12,u=>l*(1+.06*u)*(1+.03*Math.sin(fi*3*u)),ls,[1,.08])}},ni(n),!0)}function _M(n,t){return fn(n,2.4,(e,i)=>{let s=.02;const o=3+Math.floor(t()*3);for(let a=0;a<o;a++){const c=.2+.15*t(),l=1700+1e3*t(),u=1700+1e3*t();cn(e,i,s,c,h=>(l+(u-l)*h)*(1+.1*Math.sin(Math.PI*h))*(1+.015*Math.sin(fi*6*h)),h=>Math.min(1,h/.15)*(1-h)**.6,[1,.15,.05]),s+=c+.04+.05*t()}const r=4+Math.floor(t()*5);for(let a=0;a<r;a++,s+=.045){const c=5e3+2500*t();cn(e,i,s,.03,ui(c,c*.8),l=>.3*ls(l),[1])}},ni(n),!0)}function yM(n,t){return fn(n,2.6,(e,i)=>{let s=.02;const o=[0,1,2].sort(()=>t()-.5).slice(0,2);for(const r of o){if(r===0)for(let a=0;a<4+Math.floor(t()*3);a++,s+=.11)_i(e,i,Math.floor(s*i),2200+200*t(),.004,.7),cn(e,i,s+.004,.03,ui(1500,1200),xo(.1,2),[1,.3]);else if(r===1){const a=5+Math.floor(t()*4),c=1400+300*t();for(let l=0;l<a;l++,s+=.19)cn(e,i,s,.12,ui(c,c*.93),u=>(.2+.8*l/a)*ls(u),[1,.05])}else{const a=3300+500*t(),c=a*.8;for(let l=0;l<10;l++,s+=.04)cn(e,i,s,.03,l%2?ui(c,c*.9):ui(a,a*.9),ls,[1,.1])}s+=.12}},ni(n),!0)}function bM(n,t){const e=.5+.4*t(),i=2100+500*t(),s=45+20*t();return fn(n,e+.03,(o,r)=>{cn(o,r,.01,e,a=>i*(1-.1*a),a=>Math.min(1,a/.08)*(1-a)**.6,[.3,1,.8,.45],a=>.35+.65*(Math.sin(fi*s*a)>0?1:.2))},ni(n),!0)}function wM(n,t){if(t()<.35){const o=3+Math.floor(t()*2),r=600+120*t();return fn(n,o*.5,(a,c)=>{for(let l=0;l<o;l++)cn(a,c,.01+l*.5,.11,ui(r,r*.92),xo(.15,1),[1,.35,.1],u=>.6+.4*Math.sin(fi*38*u))},ni(n),!0)}const e=.7+.7*t(),i=20+15*t(),s=1100+500*t();return fn(n,e+.05,(o,r)=>{let a=.01;for(;a<e;){const c=a/e,l=Math.sin(Math.PI*c)**.7;cn(o,r,a,.01,()=>s,xo(.2,2),[1,.6,.4].map(u=>u*l)),_i(o,r,Math.floor(a*r),420,.004,.5*l),a+=1/(i*(1+.3*c))}},ni(n),!0)}function SM(n,t){const e=4400+400*t(),i=.3+.15*t();return fn(n,4.3,(s,o)=>{for(let r=.05;r<4.2;r+=i*(.92+.16*t())){const a=3+(t()<.5?1:0);for(let c=0;c<a;c++)cn(s,o,r+c*.033,.018,()=>e,l=>Math.sin(Math.PI*l)**.5,[1,.05])}},ni(n))}function EM(n,t){const e=900+500*t();return fn(n,.9,(i,s)=>{const o=[1,2.756,5.404,8.933],r=[1,.6,.35,.2],a=[.32,.17,.085,.045];for(let l=0;l<4;l++)e*o[l]<s*.45&&_i(i,s,0,e*o[l],a[l]*(.8+.4*t()),r[l]);_i(i,s,0,3800+800*t(),9e-4,.5);let c=0;for(let l=0;l<.012*s;l++)c+=(t()*2-1-c)*.2,i[l]+=.6*c*(1-l/(.012*s))},ni(n),!0)}function AM(n,t){return fn(n,3.3,(e,i)=>{for(let s=.01;s<3.2;s+=.07+.14*t()){const o=Math.floor(s*i),r=Math.floor((.025+.045*t())*i),a=.4+.6*t();let c=0;for(let l=0;l<r&&o+l<e.length;l++)c+=(t()*2-1-c)*.28,e[o+l]+=a*c*(1-l/r)**2;_i(e,i,o,140+80*t(),.02,.5*a)}},Math.min(n.sampleRate,24e3))}function TM(n,t){return fn(n,4.2,(e,i)=>{for(let s=0;s<7e3;s++){const o=Math.floor(t()*e.length),r=Math.ceil(i*(.002+.006*t())),a=.1+t()**3;let c=0,l=0;for(let u=0;u<r;u++)c+=(t()*2-1-c)*.9,l+=(c-l)*.25,e[(o+u)%e.length]+=a*(c-l)*(1-u/r)**2}},Math.min(n.sampleRate,24e3))}const CM=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],Ts={x:-662,z:-322,r:13},ai=(n,t,e)=>sn(t-.4,t+.4,n)*(1-sn(e-.4,e+.4,n)),sr=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),RM=[{id:"gallinule",make:mM,habitat:"reeds",every:16,level:.07,act:n=>(.7+.3*ai(n.m,2.5,7))*(.8-.2*n.night)},{id:"colvert",make:gM,habitat:"water",every:22,level:.06,act:n=>1-.6*n.night},{id:"heron",make:vM,habitat:"island",every:26,level:.06,ref:20,act:n=>(.45+.55*ai(n.m,1.5,6))*(.3+.6*(n.dawn+n.dusk)+.3*n.night)},{id:"pinson",make:xM,habitat:"trees",every:9,level:.055,perch:!0,act:n=>ai(n.m,1.6,6.5)*n.day*(.6+.6*n.dawn)},{id:"fauvette",make:MM,habitat:"trees",every:11,level:.055,perch:!0,act:n=>ai(n.m,3.2,7)*n.day*(.6+.6*n.dawn)},{id:"merle",make:_M,habitat:"trees",every:13,level:.055,perch:!0,act:n=>ai(n.m,2,6.8)*(.25*n.day+.9*(n.dawn+n.dusk))},{id:"rossignol",make:yM,habitat:"shrubs",every:6,level:.05,perch:!0,act:n=>ai(n.m,3.5,5.8)*(.25*n.day+n.night)},{id:"martinet",make:bM,habitat:"sky",every:7,level:.03,group:[3,6],act:n=>ai(n.m,4,7.2)*(sr(n.h,20.3,1.5)+.35*sr(n.h,8,1.5))*(1-n.night)},{id:"grenouille",make:wM,habitat:"reeds",every:4,level:.03,act:n=>ai(n.m,2.2,7)*(n.night+.5*n.dusk+.15*n.day*ai(n.m,4.5,7))}];function PM(n){const t=n.meta.lake,e=t.islands||[],i=[t.outline,...e],s=[];for(const f of i)for(let g=0;g<f.length;g++){const[v,p]=f[g],[m,x]=f[(g+1)%f.length],M=Math.max(1,Math.round(Math.hypot(m-v,x-p)/4));for(let _=0;_<M;_++)s.push(v+(m-v)*_/M,p+(x-p)*_/M)}const o=(f,g,v)=>{let p=!1;for(let m=0,x=v.length-1;m<v.length;x=m++){const[M,_]=v[m],[b,S]=v[x];_>g!=S>g&&f<(b-M)*(g-_)/(S-_)+M&&(p=!p)}return p},r=e[0]?e[0].reduce((f,[g,v])=>[f[0]+g/e[0].length,f[1]+v/e[0].length],[0,0]):null,a=(f,g)=>{let v=0;for(const p of CM)v+=p.w*Math.exp(-((f-p.x)**2+(g-p.z)**2)/(2*p.r*p.r));return v},c=25,l=new Map;let u=!1;function h(f){for(const[g,v,p,,m]of f){const x=Math.floor(g/c)+","+Math.floor(v/c);l.has(x)||l.set(x,[]),l.get(x).push([g,v,p,m===1])}u=!0}function d(f,g,v,p){const m=Math.floor((f-v)/c),x=Math.floor((f+v)/c),M=Math.floor((g-v)/c),_=Math.floor((g+v)/c);for(let b=m;b<=x;b++)for(let S=M;S<=_;S++){const A=l.get(b+","+S);if(A)for(const E of A){const y=Math.hypot(E[0]-f,E[1]-g);y<v&&p(E,y)}}}return{island:r,addTrees:h,get treesReady(){return u},onWater:(f,g)=>o(f,g,t.outline)&&!e.some(v=>o(f,g,v)),reeds:a,shore(f,g){let v=1/0,p=0,m=0;for(let x=0;x<s.length;x+=2){const M=(s[x]-f)**2+(s[x+1]-g)**2;M<v&&(v=M,p=s[x],m=s[x+1])}return{d:Math.sqrt(v),x:p,z:m}},pickShore(f,g,v,p,m=()=>1){let x=0,M=null,_=null;for(let b=0;b<s.length;b+=2){const S=Math.hypot(s[b]-f,s[b+1]-g);if(S>v)continue;const A=m(s[b],s[b+1])/(1+S/40);A<=0||(x+=A,p()*x<A&&(M=s[b],_=s[b+1]))}return M===null?null:[M,_]},canopy(f,g){let v=0,p=0;return d(f,g,60,(m,x)=>{const M=Math.min(1,m[2]/15)/(1+(x/14)**2);v+=M,m[3]&&(p+=M)}),{all:Math.min(1.5,v/3),poplar:Math.min(1.5,p/2)}},pickTree(f,g,v,p){let m=0,x=null;return d(f,g,v,(M,_)=>{const b=1/(1+_/30);m+=b,p()*m<b&&(x=M)}),x}}}function LM(n,t={}){const e=t.solo?new Set(t.solo):null,i=Ro(496239),s=PM(n);let o,r,a,c=!1,l=!0,u=-1,h,d=0,f=0,g=0,v=0,p=0,m=-1;const x={},M={},_=RM.map(nt=>({...nt,next:0,pos:null,until:0})),b={shore:{d:1e3,x:0,z:0},onWater:!1,reeds:0,canopy:{all:0,poplar:0}},S={};t.trees?s.addTrees(t.trees):n.url&&fetch(n.url("trees.json")).then(nt=>nt.json()).then(s.addTrees).catch(()=>{});function A(nt,D,k=.13){nt.setTargetAtTime(D,o.currentTime,k)}function E(){r=o.createGain(),a=o.createGain(),a.gain.value=0;const nt=o.createWaveShaper(),D=new Float32Array(4097);for(let W=0;W<D.length;W++){const $=(W-2048)/2048,Z=Math.abs($)-.26;D[W]=Z<=0?$:Math.sign($)*(.26+.147*Math.tanh(Z/.147))}nt.curve=D;const k=o.createGain();k.gain.value=2.2,r.connect(a),a.connect(k).connect(nt).connect(o.destination);for(const W of[-1,1]){const $=o.createDelay(.5),Z=o.createBiquadFilter(),et=o.createGain(),lt=o.createStereoPanner();$.delayTime.value=W<0?.19:.31,Z.type="lowpass",Z.frequency.value=W<0?2050:1510,Z.Q.value=-3,et.gain.value=W<0?.05:.035,lt.pan.value=.66*W,r.connect($).connect(Z).connect(et).connect(lt).connect(a)}}function y(nt,D,k){return{group:nt,buffer:D,cutoff:k,rate:.88+.22*i(),startOffset:i()*D.duration,phase:i()*6.283,silent:!0}}function w(nt){const D=o.createBufferSource(),k=o.createGain(),W=o.createStereoPanner(),$=o.createBiquadFilter();$.type="lowpass",$.Q.value=-2.8,$.frequency.value=nt.cutoff,D.buffer=nt.buffer,D.loop=!0,D.playbackRate.value=nt.rate,k.gain.value=0,D.connect($).connect(k).connect(W).connect(r),D.onended=()=>{D.disconnect(),$.disconnect(),k.disconnect(),W.disconnect()},D.start(0,nt.startOffset),Object.assign(nt,{source:D,gain:k,filter:$,pan:W})}function T(nt,D,k,W=nt.cutoff,$=nt.rate,Z=.11){e&&!e.has(nt.group)&&(D=0),Number.isFinite(D)||(D=0),S[nt.group]=Math.max(S[nt.group]||0,D);const et=D<1e-5;if(et&&nt.silent){nt.source&&o.currentTime>nt.rest&&(nt.source.stop(),nt.source=nt.gain=nt.pan=nt.filter=null);return}if(nt.source||w(nt),A(nt.gain.gain,et?0:D,Z),et)nt.rest=o.currentTime+Math.max(1.5,9*Z);else{A(nt.pan.pan,Jn(k,-.96,.96),Math.min(.075,Z)),A(nt.filter.frequency,Jn(W,120,o.sampleRate*.48),Z);const lt=o.currentTime;$*=1+.027*Oi(.67*lt,31*nt.phase)+.014*Oi(1.79*lt,91*nt.phase),A(nt.source.playbackRate,$,nt.silent?.009:Z)}nt.silent=et}let R=null;function I(nt,D,k){const W=R.position,$=R.matrixWorld.elements,Z=nt-W.x,et=D-W.y,lt=k-W.z,N=Math.hypot(Z,et,lt),tt=(Z*$[0]+et*$[1]+lt*$[2])/(N+.35),at=Math.max(0,(Z*$[8]+et*$[9]+lt*$[10])/(N+1));return{distance:N,pan:tt,rear:at}}function F(nt,D,k,W,$,Z,et={}){if(e&&!e.has(nt))return;const{distance:lt,pan:N,rear:tt}=I(k,W,$),at=Z/Math.hypot(1,lt/(et.ref??12));if(!(at>3e-4))return;const it=o.createBufferSource(),ut=o.createGain(),Rt=o.createStereoPanner(),Et=o.createBiquadFilter();it.buffer=D,it.playbackRate.value=(et.rate??1)*(et.exact?1:.94+.12*i()),Et.type="lowpass",Et.frequency.value=Jn(2e4*(1-.35*tt)/(1+lt/120),900,o.sampleRate*.48),ut.gain.value=at;const Pt=o.currentTime+Math.min(.6,lt/343)+(et.delay||0);Rt.pan.value=Jn(N*.9,-.96,.96),et.panTo!==void 0&&Rt.pan.linearRampToValueAtTime(Jn(et.panTo,-.96,.96),Pt+D.duration),it.connect(Et).connect(ut).connect(Rt).connect(r),it.onended=()=>{it.disconnect(),Et.disconnect(),ut.disconnect(),Rt.disconnect()},it.start(Pt),S[nt]=Math.max(S[nt]||0,at)}const P=nt=>nt[Math.floor(i()*nt.length)];function z(){const nt=window.AudioContext||window.webkitAudioContext;if(!t.context&&!nt)return!1;o=t.context||new nt,E();const D=$o(o,i,108,1140),k=$o(o,i,900,3300,.75),W=cM(o,i),$=$o(o,i,270,750),Z=$o(o,i,900,3800),et=$o(o,i,30,260),lt=aM(o,i),N=TM(o,i);for(const it of["drops","lap","splash"])x[it]=Array.from({length:4},()=>rM(o,i,it));const tt=pM(o,i);x.slap=[...tt.catch,...tt.pull],x.halyard=Array.from({length:5},()=>EM(o,i));for(const it of[-1,1])M["rive"+it]=y("rive",D,1400),M["feuilles"+it]=y("feuilles",$,2e3),M["peupliers"+it]=y("peupliers",Z,4200),M["roseaux"+it]=y("roseaux",N,6500),M["pluie"+it]=y("pluie",lt,8800),M["etrave"+it]=y("etrave",k,4e3),M["grillons"+it]=y("grillons",SM(o,i),9e3);M.vent=y("vent",et,700),M.bulles=y("bulles",W,4100),M.voile=y("voile",AM(o,i),2600);const at=o.currentTime;for(const it of _)it.next=at+1+6*i();return!0}function L(nt){x[nt.id]||(x[nt.id]=[]);const D=x[nt.id];return D.length<(t.low?2:4)&&D.push(nt.make(o,i)),P(D)}function U(nt,D){if(nt.habitat==="island"&&s.island&&i()<.75)return[s.island[0]+(i()-.5)*30,6+8*i(),s.island[1]+(i()-.5)*30];if(nt.habitat==="reeds"||nt.habitat==="island"){const Z=s.pickShore(D.x,D.z,260,i,(et,lt)=>.05+s.reeds(et,lt));return Z&&[Z[0]+(i()-.5)*6,.5,Z[1]+(i()-.5)*6]}if(nt.habitat==="water"){const Z=s.pickShore(D.x,D.z,260,i);return Z&&[Z[0]+(i()-.5)*14,.2,Z[1]+(i()-.5)*14]}if(nt.habitat==="trees"){const Z=s.pickTree(D.x,D.z,140,i);return Z&&[Z[0],Z[2]*(.6+.3*i()),Z[1]]}if(nt.habitat==="shrubs"){const Z=s.pickShore(D.x,D.z,200,i,(et,lt)=>.3+s.reeds(et,lt));return Z&&[Z[0]+(i()-.5)*20,1.5,Z[1]+(i()-.5)*20]}const W=i()*6.283,$=20+60*i();return[D.x+Math.cos(W)*$,D.y+15+30*i(),D.z+Math.sin(W)*$]}function O(nt,D,k){for(const W of _){if(nt<W.next)continue;const $=Jn(W.act(D),0,1.5)*D.quiet;if($<.03){W.next=nt+4+4*i();continue}W.next=nt+W.every*(.35+1.3*i())/Math.max(.25,$),(!W.perch||!W.pos||nt>W.until)&&(W.pos=U(W,k),W.until=nt+30+60*i());const Z=W.pos;if(Z)if(W.group){const et=W.group[0]+Math.floor(i()*(W.group[1]-W.group[0]+1)),lt=i()<.5?-1:1;for(let N=0;N<et;N++)F(W.id,L(W),Z[0]+(i()-.5)*20,Z[1],Z[2]+(i()-.5)*20,W.level*(.5+.5*i()),{delay:N*(.12+.25*i()),panTo:lt*(.4+.5*i())})}else F(W.id,L(W),Z[0],Z[1],Z[2],W.level*(.6+.4*i()),{ref:W.ref}),(W.id==="colvert"||W.id==="gallinule"||W.id==="grenouille")&&i()<.35&&F(W.id,L(W),Z[0]+15*(i()-.5),Z[1],Z[2]+15*(i()-.5),W.level*.5,{delay:.4+i()})}}function j(nt,D,k,W,$,Z){const et=Math.abs(D.u||0),lt=(D.heading||0)*Math.PI/180,N=Math.sin(lt),tt=-Math.cos(lt),at=I(D.x+N*2.2,(D.y||0)+.2,D.z+tt*2.2),it=sn(.2,3.2,et),ut=D.heel||0;for(const zt of[-1,1]){const Ht=1+.6*zt*Math.sign(ut)*sn(.05,.35,Math.abs(ut));T(M["etrave"+zt],.024*it*(.7+4*W)*Ht,at.pan+.45*zt,1200+1100*et,.85+.08*et)}T(M.bulles,.012*sn(.3,2.5,et),at.pan*.5,3e3+600*et);const Rt=Jn(D.luff||0,0,1),Et=D.aws??k,Pt=I(D.x,(D.y||0)+3,D.z);if(T(M.voile,.03*Rt*sn(1,6,Et)*Z,Pt.pan,1400+260*Et,.8+.06*Et,.06),nt>=p&&W>.01){const zt=i()<.5?-1:1,Ht=D.x-N*(.5-i())*3+tt*zt*.9,G=D.z-tt*(.5-i())*3-N*zt*.9;F("clapot",P(x.slap),Ht,D.y||0,G,(.04+.12*i())*sn(.01,.15,W)*(.6+.4*it),{ref:3,rate:.8+.3*i()}),p=nt+$*(.4+.9*i())/(1+.4*et)}}function Y(nt,D,k,W,$,Z){if(!c||!D)return;R=D;const et=o.currentTime;if(et-u<.027)return;u=et;const lt=D.position,N=$?.U??3,tt=$?.sea?.Hs??.05,at=$?.sea?.Tp??1.2,it=$?.gustiness??.6,ut=Po[W?.sky]||{},Rt=Jn(ut.storm??0,0,1),Et=sn(.6,.85,Rt);et-m>.25&&(m=et,b.shore=s.shore(lt.x,lt.z),b.onWater=s.onWater(lt.x,lt.z),b.reeds=Math.min(1.2,s.reeds(lt.x,lt.z)+.15*sn(30,5,b.shore.d)*s.reeds(b.shore.x,b.shore.z)),b.canopy=s.canopy(lt.x,lt.z));const Pt=(W?.month??5)+((W?.day??15)-1)/31,zt=W?.hours??12,Ht=Jn(W?.night??0,0,1),G={m:Pt,h:zt,night:Ht,day:1-Ht,dawn:sr(zt,6,1.6)*(1-.5*Ht),dusk:sr(zt,20.5,1.4),quiet:(1-.85*Et)*(1-.6*sn(8,14,N))},C=Math.max(.3,1+it*(.45*Oi(et*.23,7.1)+.25*Oi(et*.71,13.3)));if(et>=d){d=et+.064;const V=ai(Pt,3.2,10.6),X=ai(Pt,9.3,11),J=Math.max(0,lt.y),Q=Jn(.25+9*tt,.25,2),dt=I(b.shore.x,0,b.shore.z),rt=b.onWater?Math.max(b.shore.d,2):b.shore.d,vt=1/Math.hypot(1,rt/9)/Math.hypot(1,J/6);for(const ct of[-1,1]){const _t=.93+.17*Oi(et*.61,ct*19)+.075*Oi(et*2.23,ct*55);T(M["rive"+ct],.016*Q*vt*_t,dt.pan*.7+.3*ct,(700+700*Q)*(1-.4*dt.rear),.9)}const wt=(b.onWater?1:.55)*(1+J/30);T(M.vent,.012*sn(1.5,12,N)**1.3*C*wt,.3*Oi(et*.1,3),300+40*N,1);for(const ct of[-1,1]){const _t=(.74+.32*Math.sin(et*.42+ct)+.16*Math.sin(et*1.25+ct*3))*(1+Rt*1.68),kt=(.12+.88*sn(.5,9,N))*C;T(M["feuilles"+ct],.02*b.canopy.all*(.15+.85*V)*(1-.4*X)*kt*_t,.7*ct,2e3+1400*X,1,.155);const Ft=.65+.35*Oi(et*7.3,ct*41);T(M["peupliers"+ct],.014*b.canopy.poplar*V*sn(.3,4,N)*C*Ft,.8*ct,4200,1,.05);const It=.7+.3*Oi(et*4.1,ct*23);T(M["roseaux"+ct],.016*b.reeds*(.08+.92*sn(.5,9,N))*C*It,.75*ct,5200+1500*(1-V),1,.07);const se=ai(Pt,4.5,8.5)*(.25*(1-Ht)+.9*Math.max(Ht,sr(zt,21.5,1.5)))*(1-Et)*(1-.7*sn(6,12,N));T(M["grillons"+ct],.004*se*(b.onWater?sn(80,10,b.shore.d):1),.8*ct,9e3,1,.4),T(M["pluie"+ct],.02*Et*C,ct*.76)}if(Z)j(et,Z,N,tt,at,C);else for(const ct of["etrave-1","etrave1","bulles","voile"])T(M[ct],0,0);O(et,G,lt)}if(et>=f){const V=Math.abs(lt.y),X=Jn(.25+9*tt,.25,2),J=(.021+.035*Jn(N/4,0,2.5)+.014*Rt)/Math.hypot(1,V/4),Q=i()*6.283,dt=3+8*i(),rt=b.shore.x+Math.cos(Q)*dt,vt=b.shore.z+Math.sin(Q)*dt,wt=X>1.2&&i()<.3?"splash":i()<.3?"drops":"lap";F("clapotis",P(x[wt]),rt,0,vt,1.3*J*Math.min(1,X),{ref:6,rate:.72+.28*i()}),f=et+(.31+.77*i())/(.6+.5*X)}if(Et>.05&&et>=g&&(F("pluie",P(x.drops),lt.x+(i()-.5)*8,0,lt.z+(i()-.5)*8,Et*(.014+.043*i()),{ref:3}),g=et+(.056+i()*.43)/Et),et>=v){const V=Math.hypot(lt.x-Ts.x,lt.z-Ts.z),X=4.5*sn(1.2,8,N)*C;if(V<300&&X>.05){const J=i()*6.283,Q=Ts.r*Math.sqrt(i());F("drisses",P(x.halyard),Ts.x+Math.cos(J)*Q,4+3*i(),Ts.z+Math.sin(J)*Q,.05*(.3+.7*i()),{ref:10,rate:.97+.06*i()}),i()<.35&&F("drisses",P(x.halyard),Ts.x,5,Ts.z,.02,{ref:10,delay:.12+.1*i()}),v=et-Math.log(1-i()*.98)/X}else v=et+.5}}function ot(nt){return l=!!nt,nt&&!o&&!z()||(c=!!nt,!o)?!1:(clearTimeout(h),nt?(o.resume&&o.resume().catch(()=>{}),u=-1,d=0):t.context||(h=setTimeout(()=>{!c&&o.state==="running"&&o.suspend().catch(()=>{})},600)),A(a.gain,nt?.86:0,nt?.9:.055),Mt.onchange&&Mt.onchange(c),c)}function ft(){return o?c&&o.state!=="running"&&o.resume().catch(()=>{}):ot(l),c}typeof document<"u"&&!t.context&&document.addEventListener("visibilitychange",()=>{!o||!c||(document.hidden?o.suspend().catch(()=>{}):o.resume().catch(()=>{}))});const Mt={start:ft,update:Y,setEnabled:ot,onchange:null,toggle(){return ot(!c)},get enabled(){return c},get context(){return o},debug:{levels:S,geo:b,places:s,calls:_}};return Mt}const Tn=new URLSearchParams(location.search),An=Tn.has("low")||!Tn.has("high")&&matchMedia("(max-width: 700px), (pointer: coarse)").matches,le=n=>document.getElementById(n),ki=(n,t)=>{le("progress").style.width=`${Math.round(n*100)}%`,le("status").textContent=t};async function DM(){const n=le("scene"),t=new hv({canvas:n,antialias:!An,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});function e(){const Y=An?17e5:39e5;t.setPixelRatio(Math.min(devicePixelRatio,An?1.5:2,Math.sqrt(Y/(innerWidth*innerHeight)))),t.setSize(innerWidth,innerHeight,!1)}e(),t.info.autoReset=!1,t.toneMapping=$h,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=jh;const i=new I0,s=new Vn(55,innerWidth/innerHeight,.3,6e4);ki(.05,"Chargement des données IGN");const o=await Pv(ki),r=new bp,a=r.manager,c=Math.min(8,t.capabilities.getMaxAnisotropy());ki(.3,"Le relief et les rives");const l=kv(o,{low:An,loader:r,anisotropy:c});i.add(l.group),ki(.4,"Couleurs de l'orthophoto");const[u,h]=await Promise.all([Mh(o.url("lake_ortho_small.jpg"),o.levels.lake),Mh(o.url("near_ortho_small.jpg"),o.levels.near)]),d=o.levels.lake,f=(Y,ot,ft)=>(Y>d.x0&&Y<d.x1&&ot>d.z0&&ot<d.z1?u:h)(Y,ot,ft);ki(.45,"Les maisons de Vaivre-et-Montoille");const g=C3(o,{low:An});i.add(await Bv(o,h,{skip:g.skip})),i.add(g.group),ki(.52,"Les arbres, à leur hauteur mesurée par le LiDAR");const v=await Qv(o,{low:An,orthoColor:f});i.add(v.group),ki(.6,"Le ciel de Haute-Saône");const p=oM(i,t,An);ki(.7,"L'eau du lac");const m=W3(o,t,{low:An});i.add(m.mesh);const x=sx(o,m);i.add(x.group);const M=cx(o,{low:An,shoreAt:l.shoreAt,orthoColor:f,covers:[g.group]});i.add(M.mesh);const _=px(o,m),b=Nx(o,m,{low:An,shoreAt:l.shoreAt,orthoColor:f});i.add(b.group);const S=await o3(o,m,{low:An,shoreAt:l.shoreAt});i.add(S.group);const A=await u3(o,{low:An,shoreAt:l.shoreAt,orthoColor:f});i.add(A.group);const E=await Gx(o,{low:An});i.add(E.group),i.add(_.group);const y=Y=>Y.isMesh&&(Y.material?.isMeshStandardMaterial||Y.material?.isMeshLambertMaterial||Y.material?.isMeshPhongMaterial);for(const Y of[g.group,i.getObjectByName("batiments"),b.group,_.group])Y?.traverse(ot=>{y(ot)&&ot.name!=="ombre-contact"&&(ot.castShadow=!0,ot.receiveShadow=!0)});l.group.traverse(Y=>{Y.isMesh&&Y.name!=="terrain-far"&&(Y.receiveShadow=!0)}),await new Promise(Y=>{if(!a.isLoading)return Y();a.onLoad=Y,setTimeout(Y,2e4)}),ki(.9,"Premiers reflets");const w=tx(o),T=ex(s,n,o,m,_),R=LM(o,{low:An});addEventListener("pointerdown",()=>R.start()),addEventListener("keydown",Y=>{Y.key.toLowerCase()==="m"&&!Y.repeat?R.toggle():R.start()});const I=w.find(Y=>Y.id===Tn.get("view"))||w[0],F={value:1};UM({views:w,controls:T,weather:p,water:m,first:I,renderer:t,baseExposure:F,audio:R}),T.go(I),le("view").value=I.id;const P=vv(i,An),z=Cv(t,s,An||Tn.has("direct")),L=new Kl;let U=0,O=0;function j(){t.info.reset();const Y=Math.min(.1,L.getDelta());U+=Y,T.update(Y),p.update(Y,U,s),P(p.env),m.update(Y,U,p.env,s),x.update(Y,U,p.state.night||0,p.env.mist),v.update(p.env,p.state,s),b.update(Y,U,p.env,p.state,s),S.update(Y,U,p.env,p.state,s),A.update(p.env,p.state,s),E.update(p.state.night||0),g.update(p.env,p.state),m.mesh.material.uniforms.dusk.value=p.state.night||0,m.mesh.material.uniforms.glintScale.value=(1-.997*(p.state.night||0))*(p.state.sunGlint??1),t.toneMappingExposure=F.value*(1+2*(p.state.night||0)),M.update(s,T.state.heading*Math.PI/180,U,p.env,m,p.state),R.update(Y,s,p.env,p.state,m.state,T.state.mode==="bateau"?_.state:null),(O+=Y)>.25&&(O=0,zM(T.state,_.state)),z.render(i)}t.setAnimationLoop(j),addEventListener("resize",()=>{s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),e();const Y=new Dt;t.getDrawingBufferSize(Y),m.resize(Y.x,Y.y),z.resize(Y.x,Y.y)}),le("loading").classList.add("done"),le("panel").hidden=!1,matchMedia("(pointer: coarse)").matches&&(le("pad").hidden=!1),window.lac={scene:i,camera:s,renderer:t,data:o,weather:p,water:m,controls:T,boat:_,audio:R,ready:!0}}const IM=["bâbord","tribord"];function zM(n,t){const e=le("hud"),i=n.mode==="bateau";if(e.hidden===i&&(e.hidden=!i),!i)return;const s=t.u*1.9438,o=Math.abs(t.awa),r=Math.abs(t.twa),a=r<35?"face au vent":r<60?"au près":r<80?"au bon plein":r<105?"vent de travers":r<160?"au largue":"vent arrière",c=IM[t.awa>=0?1:0];le("hudSpeed").textContent=`${s.toFixed(1).replace(".",",")} nœuds`,le("hudCap").textContent=`cap ${Math.round(t.heading)}°`,le("hudAllure").textContent=`${a}, amures à ${c}`,le("hudWind").textContent=`vent apparent ${Math.round(t.aws*3.6)} km/h, ${Math.round(o)}°`,le("hudSheet").textContent=t.luff>.5?"la voile faseye : border":t.auto?"écoute réglée seule (R)":`écoute ${Math.round(t.sheet*100)} % choquée`,le("hudHeel").textContent=`gîte ${Math.round(Math.abs(t.heel)*57.3)}°`}function UM({views:n,controls:t,weather:e,water:i,first:s,renderer:o,baseExposure:r,audio:a}){const c=le("view");for(const g of n)c.add(new Option(g.label,g.id));const l=g=>{r.value=g.ambiance?.exposure??1};c.onchange=()=>{const g=n.find(v=>v.id===c.value);t.go(g),l(g),c.blur(),g.ambiance&&(h(g.ambiance),f())},l(s);for(const[g,v]of Object.entries(Po))le("sky").add(new Option(v.label,g));for(const[g,v]of sM)le("windFrom").add(new Option(g,v));le("windFrom").value="225";const u=le("secchi").value;function h(g){for(const[v,p]of Object.entries({date:"date",hour:"h",sky:"sky",wind:"wind",windFrom:"from"}))g[p]!=null&&(le(v).value=g[p]);le("secchi").value=g.secchi??u}h(s.ambiance||{}),Tn.get("date")&&(le("date").value=Tn.get("date")),Tn.get("h")&&(le("hour").value=Tn.get("h")),Tn.get("sky")in Po&&(le("sky").value=Tn.get("sky")),Tn.get("wind")&&(le("wind").value=Tn.get("wind")),Tn.get("from")&&(le("windFrom").value=Tn.get("from")),Tn.get("secchi")&&(le("secchi").value=Tn.get("secchi"));const d=g=>`${Math.floor(g)} h ${String(Math.round(g%1*60)%60).padStart(2,"0")}`;function f(){const[g,v,p]=le("date").value.split("-").map(Number),{sunrise:m,sunset:x}=Ox(g,v-1,p),M=le("hour");M.min=0,M.max=23.99;const _=Math.min(+M.max,Math.max(+M.min,+M.value));le("hourText").textContent=d(_),e.set({year:g,month:v-1,day:p,hours:_,sky:le("sky").value});const b=e.state.solar;le("sunText").textContent=`Soleil : ${b.elevation.toFixed(1)}° au-dessus de l'horizon, azimut ${b.azimuth.toFixed(0)}°. Lever ${d(m)}, coucher ${d(x)}.`;const S=+le("wind").value,A=iM[S];i.setWind(A,+le("windFrom").value),e.state.windSpeed=A,e.state.windFrom=+le("windFrom").value,i.state.gustiness=S>=2?.65:.3,le("windText").textContent=`force ${S} (${Math.round(A*3.6)} km/h), vagues ~${Math.round(i.state.sea.Hs*100)} cm`;const E=+le("secchi").value;i.setSecchi(E),le("secchiText").textContent=`${E.toFixed(2).replace(".",",")} m`}for(const g of["date","hour","sky","wind","windFrom","secchi"])le(g).addEventListener("input",f);f(),le("fold").onclick=()=>le("panel").classList.toggle("folded"),FM(f,a);for(const g of document.querySelectorAll("#pad button")){const v=()=>{t.touch.forward=+(g.dataset.forward||0),t.touch.turn=+(g.dataset.turn||0)},p=()=>{t.touch.forward=0,t.touch.turn=0};g.addEventListener("pointerdown",v),g.addEventListener("pointerup",p),g.addEventListener("pointerleave",p)}}const Lc=[{nom:"Printemps",mois:[3,4,5],date:"-04-25"},{nom:"Été",mois:[6,7,8],date:"-06-20"},{nom:"Automne",mois:[9,10,11],date:"-10-18"},{nom:"Hiver",mois:[12,1,2],date:"-01-20"}],qh=[{nom:"Matin",h:8},{nom:"Midi",h:13},{nom:"Soir",h:19.5},{nom:"Nuit",h:23}];function FM(n,t){le("haut").hidden=!1;let e;const i=r=>{const a=le("toast");a.textContent=r,a.classList.add("vu"),clearTimeout(e),e=setTimeout(()=>a.classList.remove("vu"),1600)},s=(r,a)=>{le(r).value=a,n()};le("bSaison").onclick=()=>{const[r,a]=le("date").value.split("-").map(Number),c=Lc.findIndex(u=>u.mois.includes(a)),l=Lc[(c+1)%Lc.length];s("date",r+l.date),i(l.nom)},le("bMeteo").onclick=()=>{const r=Object.keys(Po),a=r[(r.indexOf(le("sky").value)+1)%r.length];s("sky",a),i(Po[a].label)},le("bHeure").onclick=()=>{const r=+le("hour").value,a=qh.find(c=>c.h>r+.25)||qh[0];s("hour",a.h),i(a.nom)};const o=r=>{le("bSon").classList.toggle("coupe",!r),le("sound")&&(le("sound").checked=r)};if(t){le("bSon").onclick=a=>{a.stopPropagation(),t.start?.(),o(t.toggle()),i(t.enabled?"Sons du lac":"Silence")};const r=t.onchange;t.onchange=a=>{r?.(a),o(a)}}else le("bSon").hidden=!0}DM().catch(n=>{console.error(n),le("status").textContent=`Erreur : ${n.message}`});
