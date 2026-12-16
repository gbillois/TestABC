(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Qc="180",yf=0,Il=1,bf=2,uh=1,hh=2,Ei=3,si=0,sn=1,Fe=2,Xi=0,Zs=1,qr=2,Ul=3,zl=4,wf=5,ps=100,Sf=101,Ef=102,Af=103,Tf=104,Cf=200,Rf=201,Pf=202,Lf=203,tc=204,ec=205,Df=206,If=207,Uf=208,zf=209,Ff=210,Nf=211,Of=212,kf=213,Bf=214,nc=0,ic=1,sc=2,no=3,oc=4,rc=5,ac=6,cc=7,fh=0,Hf=1,Vf=2,Yi=0,Gf=1,Wf=2,qf=3,dh=4,Xf=5,Yf=6,jf=7,ph=300,io=301,so=302,lc=303,uc=304,na=306,Pn=1e3,vs=1001,hc=1002,An=1003,$f=1004,sr=1005,Je=1006,fa=1007,jn=1008,di=1009,mh=1010,gh=1011,Oo=1012,tl=1013,_s=1014,Bn=1015,Kn=1016,el=1017,nl=1018,ko=1020,vh=35902,xh=35899,Mh=1021,_h=1022,pn=1023,Bo=1026,Ho=1027,Ss=1028,il=1029,sl=1030,ol=1031,rl=1033,zr=33776,Fr=33777,Nr=33778,Or=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,vc=37492,xc=37496,Mc=37808,_c=37809,yc=37810,bc=37811,wc=37812,Sc=37813,Ec=37814,Ac=37815,Tc=37816,Cc=37817,Rc=37818,Pc=37819,Lc=37820,Dc=37821,Ic=36492,Uc=36494,zc=36495,Fc=36283,Nc=36284,Oc=36285,kc=36286,Kf=3200,Zf=3201,yh=0,Jf=1,Bi="",qe="srgb",oo="srgb-linear",Xr="linear",Ne="srgb",Ts=7680,Fl=519,Qf=512,td=513,ed=514,bh=515,nd=516,id=517,sd=518,od=519,Bc=35044,Js=35048,Nl="300 es",fi=2e3,Yr=2001;class fo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ol=1234567;const Do=Math.PI/180,Vo=180/Math.PI;function Es(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function al(n,t){return(n%t+t)%t}function rd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ad(n,t,e){return n!==t?(e-n)/(t-n):0}function Io(n,t,e){return(1-e)*n+e*t}function cd(n,t,e,i){return Io(n,t,1-Math.exp(-e*i))}function ld(n,t=1){return t-Math.abs(al(n,t*2)-t)}function ud(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dd(n,t){return n+Math.random()*(t-n)}function pd(n){return n*(.5-Math.random())}function md(n){n!==void 0&&(Ol=n);let t=Ol+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gd(n){return n*Do}function vd(n){return n*Vo}function xd(n){return(n&n-1)===0&&n!==0}function Md(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _d(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yd(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+i)/2),h=r((t+i)/2),f=o((t-i)/2),p=r((t-i)/2),u=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ys(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xe={DEG2RAD:Do,RAD2DEG:Vo,generateUUID:Es,clamp:ye,euclideanModulo:al,mapLinear:rd,inverseLerp:ad,lerp:Io,damp:cd,pingpong:ld,smoothstep:ud,smootherstep:hd,randInt:fd,randFloat:dd,randFloatSpread:pd,seededRandom:md,degToRad:gd,radToDeg:vd,isPowerOfTwo:xd,ceilPowerOfTwo:Md,floorPowerOfTwo:_d,setQuaternionFromProperEuler:yd,normalize:bn,denormalize:Ys};class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const p=o[r+0],u=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==p||l!==u||h!==g){let d=1-a;const m=c*p+l*u+h*g+f*v,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const w=Math.sqrt(M),S=Math.atan2(w,m*_);d=Math.sin(d*S)/w,a=Math.sin(a*S)/w}const b=a*_;if(c=c*d+p*b,l=l*d+u*b,h=h*d+g*b,f=f*d+v*b,d===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=o[r],p=o[r+1],u=o[r+2],g=o[r+3];return t[e]=a*g+h*f+c*u-l*p,t[e+1]=c*g+h*p+l*f-a*u,t[e+2]=l*g+h*u+a*p-c*f,t[e+3]=h*g-a*f-c*p-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(o/2),p=c(i/2),u=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=p*h*f+l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f+p*u*g;break;case"YZX":this._x=p*h*f+l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f-p*u*g;break;case"XZY":this._x=p*h*f-l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=r*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=o*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*i),h=2*(a*e-o*s),f=2*(o*i-r*e);return this.x=e+c*l+r*f-a*h,this.y=i+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const da=new q,kl=new oi;class Me{constructor(t,e,i,s,o,r,a,c,l){Me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l)}set(t,e,i,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],v=s[0],d=s[3],m=s[6],_=s[1],M=s[4],b=s[7],w=s[2],S=s[5],T=s[8];return o[0]=r*v+a*_+c*w,o[3]=r*d+a*M+c*S,o[6]=r*m+a*b+c*T,o[1]=l*v+h*_+f*w,o[4]=l*d+h*M+f*S,o[7]=l*m+h*b+f*T,o[2]=p*v+u*_+g*w,o[5]=p*d+u*M+g*S,o[8]=p*m+u*b+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,p=a*c-h*o,u=l*o-r*c,g=e*f+i*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*r)*v,t[3]=p*v,t[4]=(h*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=u*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new Me;function wh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bd(){const n=Go("canvas");return n.style.display="block",n}const Bl={};function Wo(n){n in Bl||(Bl[n]=!0,console.warn(n))}function wd(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Hl=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){const n={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ne&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ne&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oo]:{primaries:t,whitePoint:i,transfer:Xr,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),n}const De=Sd();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Cs;class Ed{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cs===void 0&&(Cs=Go("canvas")),Cs.width=t.width,Cs.height=t.height;const s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Go("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ci(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ad=0;class cl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ma(s[r].image)):o.push(ma(s[r]))}else o=ma(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function ma(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ed.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Td=0;const ga=new q;class mn extends fo{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,i=vs,s=vs,o=Je,r=jn,a=pn,c=di,l=mn.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Es(),this.name="",this.source=new cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pn:t.x=t.x-Math.floor(t.x);break;case vs:t.x=t.x<0?0:1;break;case hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pn:t.y=t.y-Math.floor(t.y);break;case vs:t.y=t.y<0?0:1;break;case hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=ph;mn.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,i=0,s=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const c=t.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],g=c[9],v=c[2],d=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+d)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,b=(u+1)/2,w=(m+1)/2,S=(h+p)/4,T=(f+v)/4,E=(g+d)/4;return M>b&&M>w?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=S/i,o=T/i):b>w?b<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),i=S/s,o=E/s):w<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),i=T/o,s=E/o),this.set(i,s,o,e),this}let _=Math.sqrt((d-g)*(d-g)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(f-v)/_,this.z=(p-h)/_,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cd extends fo{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const s={width:t,height:e,depth:i.depth},o=new mn(s);this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new cl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends Cd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Sh extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rd extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ti):ti.fromBufferAttribute(o,r),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),or.copy(i.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),rr.subVectors(this.max,yo),Rs.subVectors(t.a,yo),Ps.subVectors(t.b,yo),Ls.subVectors(t.c,yo),Di.subVectors(Ps,Rs),Ii.subVectors(Ls,Ps),ss.subVectors(Rs,Ls);let e=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-ss.z,ss.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,ss.z,0,-ss.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-ss.y,ss.x,0];return!va(e,Rs,Ps,Ls,rr)||(e=[1,0,0,0,1,0,0,0,1],!va(e,Rs,Ps,Ls,rr))?!1:(ar.crossVectors(Di,Ii),e=[ar.x,ar.y,ar.z],va(e,Rs,Ps,Ls,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xi=[new q,new q,new q,new q,new q,new q,new q,new q],ti=new q,or=new Ji,Rs=new q,Ps=new q,Ls=new q,Di=new q,Ii=new q,ss=new q,yo=new q,rr=new q,ar=new q,os=new q;function va(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){os.fromArray(n,o);const a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=t.dot(os),l=e.dot(os),h=i.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Pd=new Ji,bo=new q,xa=new q;class li{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Pd.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);const e=bo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(bo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(xa)),this.expandByPoint(bo.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Mi=new q,Ma=new q,cr=new q,Ui=new q,_a=new q,lr=new q,ya=new q;class Eh{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ma.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Ma);const o=t.distanceTo(e)*.5,r=-this.direction.dot(cr),a=Ui.dot(this.direction),c=-Ui.dot(cr),l=Ui.lengthSq(),h=Math.abs(1-r*r);let f,p,u,g;if(h>0)if(f=r*c-a,p=r*a-c,g=o*h,f>=0)if(p>=-g)if(p<=g){const v=1/h;f*=v,p*=v,u=f*(f+r*p+2*a)+p*(r*f+p+2*c)+l}else p=o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;else p=-o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-r*o+a)),p=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-o,-c),o),u=p*(p+2*c)+l):(f=Math.max(0,-(r*o+a)),p=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+p*(p+2*c)+l);else p=r>0?-o:o,f=Math.max(0,-(r*p+a)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ma).addScaledVector(cr,p),u}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(o=(t.min.y-p.y)*h,r=(t.max.y-p.y)*h):(o=(t.max.y-p.y)*h,r=(t.min.y-p.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,s,o){_a.subVectors(e,t),lr.subVectors(i,t),ya.crossVectors(_a,lr);let r=this.direction.dot(ya),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ui.subVectors(this.origin,t);const c=a*this.direction.dot(lr.crossVectors(Ui,lr));if(c<0)return null;const l=a*this.direction.dot(_a.cross(Ui));if(l<0||c+l>r)return null;const h=-a*Ui.dot(ya);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pe{constructor(t,e,i,s,o,r,a,c,l,h,f,p,u,g,v,d){Pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,c,l,h,f,p,u,g,v,d)}set(t,e,i,s,o,r,a,c,l,h,f,p,u,g,v,d){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=p,m[3]=u,m[7]=g,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),o=1/Ds.setFromMatrixColumn(t,1).length(),r=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const p=r*h,u=r*f,g=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=p-v*l,e[9]=-a*c,e[2]=v-p*l,e[6]=g+u*l,e[10]=r*c}else if(t.order==="YXZ"){const p=c*h,u=c*f,g=l*h,v=l*f;e[0]=p+v*a,e[4]=g*a-u,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-g,e[6]=v+p*a,e[10]=r*c}else if(t.order==="ZXY"){const p=c*h,u=c*f,g=l*h,v=l*f;e[0]=p-v*a,e[4]=-r*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*h,e[9]=v-p*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const p=r*h,u=r*f,g=a*h,v=a*f;e[0]=c*h,e[4]=g*l-u,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const p=r*c,u=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-p*f,e[8]=g*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+g,e[10]=p-v*f}else if(t.order==="XZY"){const p=r*c,u=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=p*f+v,e[5]=r*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,i){const s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),zi.crossVectors(i,Un),zi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),zi.crossVectors(i,Un)),zi.normalize(),ur.crossVectors(Un,zi),s[0]=zi.x,s[4]=ur.x,s[8]=Un.x,s[1]=zi.y,s[5]=ur.y,s[9]=Un.y,s[2]=zi.z,s[6]=ur.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],v=i[6],d=i[10],m=i[14],_=i[3],M=i[7],b=i[11],w=i[15],S=s[0],T=s[4],E=s[8],x=s[12],y=s[1],A=s[5],C=s[9],P=s[13],F=s[2],L=s[6],z=s[10],D=s[14],U=s[3],V=s[7],Y=s[11],et=s[15];return o[0]=r*S+a*y+c*F+l*U,o[4]=r*T+a*A+c*L+l*V,o[8]=r*E+a*C+c*z+l*Y,o[12]=r*x+a*P+c*D+l*et,o[1]=h*S+f*y+p*F+u*U,o[5]=h*T+f*A+p*L+u*V,o[9]=h*E+f*C+p*z+u*Y,o[13]=h*x+f*P+p*D+u*et,o[2]=g*S+v*y+d*F+m*U,o[6]=g*T+v*A+d*L+m*V,o[10]=g*E+v*C+d*z+m*Y,o[14]=g*x+v*P+d*D+m*et,o[3]=_*S+M*y+b*F+w*U,o[7]=_*T+M*A+b*L+w*V,o[11]=_*E+M*C+b*z+w*Y,o[15]=_*x+M*P+b*D+w*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],v=t[7],d=t[11],m=t[15];return g*(+o*c*f-s*l*f-o*a*p+i*l*p+s*a*u-i*c*u)+v*(+e*c*u-e*l*p+o*r*p-s*r*u+s*l*h-o*c*h)+d*(+e*l*f-e*a*u-o*r*f+i*r*u+o*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*p+s*r*f-i*r*p+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],v=t[13],d=t[14],m=t[15],_=f*d*l-v*p*l+v*c*u-a*d*u-f*c*m+a*p*m,M=g*p*l-h*d*l-g*c*u+r*d*u+h*c*m-r*p*m,b=h*v*l-g*f*l+g*a*u-r*v*u-h*a*m+r*f*m,w=g*f*c-h*v*c-g*a*p+r*v*p+h*a*d-r*f*d,S=e*_+i*M+s*b+o*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=_*T,t[1]=(v*p*o-f*d*o-v*s*u+i*d*u+f*s*m-i*p*m)*T,t[2]=(a*d*o-v*c*o+v*s*l-i*d*l-a*s*m+i*c*m)*T,t[3]=(f*c*o-a*p*o-f*s*l+i*p*l+a*s*u-i*c*u)*T,t[4]=M*T,t[5]=(h*d*o-g*p*o+g*s*u-e*d*u-h*s*m+e*p*m)*T,t[6]=(g*c*o-r*d*o-g*s*l+e*d*l+r*s*m-e*c*m)*T,t[7]=(r*p*o-h*c*o+h*s*l-e*p*l-r*s*u+e*c*u)*T,t[8]=b*T,t[9]=(g*f*o-h*v*o-g*i*u+e*v*u+h*i*m-e*f*m)*T,t[10]=(r*v*o-g*a*o+g*i*l-e*v*l-r*i*m+e*a*m)*T,t[11]=(h*a*o-r*f*o-h*i*l+e*f*l+r*i*u-e*a*u)*T,t[12]=w*T,t[13]=(h*v*s-g*f*s+g*i*p-e*v*p-h*i*d+e*f*d)*T,t[14]=(g*a*s-r*v*s-g*i*c+e*v*c+r*i*d-e*a*d)*T,t[15]=(r*f*s-h*a*s+h*i*c-e*f*c-r*i*p+e*a*p)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,f=a+a,p=o*l,u=o*h,g=o*f,v=r*h,d=r*f,m=a*f,_=c*l,M=c*h,b=c*f,w=i.x,S=i.y,T=i.z;return s[0]=(1-(v+m))*w,s[1]=(u+b)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(u-b)*S,s[5]=(1-(p+m))*S,s[6]=(d+_)*S,s[7]=0,s[8]=(g+M)*T,s[9]=(d-_)*T,s[10]=(1-(p+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Ds.set(s[0],s[1],s[2]).length();const r=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);const l=1/o,h=1/r,f=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,e.setFromRotationMatrix(ei),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=fi,c=!1){const l=this.elements,h=2*o/(e-t),f=2*o/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s);let g,v;if(c)g=o/(r-o),v=r*o/(r-o);else if(a===fi)g=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===Yr)g=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=fi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s);let g,v;if(c)g=1/(r-o),v=r/(r-o);else if(a===fi)g=-2/(r-o),v=-(r+o)/(r-o);else if(a===Yr)g=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ds=new q,ei=new Pe,Ld=new q(0,0,0),Dd=new q(1,1,1),zi=new q,ur=new q,Un=new q,Gl=new Pe,Wl=new oi;class Zn{constructor(t=0,e=0,i=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Id=0;const ql=new q,Is=new oi,_i=new Pe,hr=new q,wo=new q,Ud=new q,zd=new oi,Xl=new q(1,0,0),Yl=new q(0,1,0),jl=new q(0,0,1),$l={type:"added"},Fd={type:"removed"},Us={type:"childadded",child:null},ba={type:"childremoved",child:null};class fn extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const t=new q,e=new Zn,i=new oi,s=new q(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Me}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Xl,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return ql.copy(t).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xl,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hr.copy(t):hr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(wo,hr,this.up):_i.lookAt(hr,wo,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(_i),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($l),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($l),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,Ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),p=r(t.skeletons),u=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}fn.DEFAULT_UP=new q(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new q,yi=new q,wa=new q,bi=new q,zs=new q,Fs=new q,Kl=new q,Sa=new q,Ea=new q,Aa=new q,Ta=new Ie,Ca=new Ie,Ra=new Ie;class ii{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ni.subVectors(t,e),s.cross(ni);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){ni.subVectors(s,e),yi.subVectors(i,e),wa.subVectors(t,e);const r=ni.dot(ni),a=ni.dot(yi),c=ni.dot(wa),l=yi.dot(yi),h=yi.dot(wa),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const p=1/f,u=(l*c-a*h)*p,g=(r*h-a*c)*p;return o.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,o,r,a,c){return this.getBarycoord(t,e,i,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,bi.x),c.addScaledVector(r,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,i,s,o,r){return Ta.setScalar(0),Ca.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,i),Ra.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ta,o.x),r.addScaledVector(Ca,o.y),r.addScaledVector(Ra,o.z),r}static isFrontFacing(t,e,i,s){return ni.subVectors(i,e),yi.subVectors(t,e),ni.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),ni.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return ii.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;zs.subVectors(s,i),Fs.subVectors(o,i),Sa.subVectors(t,i);const c=zs.dot(Sa),l=Fs.dot(Sa);if(c<=0&&l<=0)return e.copy(i);Ea.subVectors(t,s);const h=zs.dot(Ea),f=Fs.dot(Ea);if(h>=0&&f<=h)return e.copy(s);const p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(zs,r);Aa.subVectors(t,o);const u=zs.dot(Aa),g=Fs.dot(Aa);if(g>=0&&u<=g)return e.copy(o);const v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Fs,a);const d=h*g-u*f;if(d<=0&&f-h>=0&&u-g>=0)return Kl.subVectors(o,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Kl,a);const m=1/(d+v+p);return r=v*m,a=p*m,e.copy(i).addScaledVector(zs,r).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Pa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=al(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Pa(r,o,t+1/3),this.g=Pa(r,o,t),this.b=Pa(r,o,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const i=Th[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return De.workingToColorSpace(xn.copy(this),t),Math.round(ye(xn.r*255,0,255))*65536+Math.round(ye(xn.g*255,0,255))*256+Math.round(ye(xn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(xn.copy(this),e);const i=xn.r,s=xn.g,o=xn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case i:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-i)/f+2;break;case o:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=qe){De.workingToColorSpace(xn.copy(this),t);const e=xn.r,i=xn.g,s=xn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(fr);const i=Io(Fi.h,fr.h,e),s=Io(Fi.s,fr.s,e),o=Io(Fi.l,fr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new zt;zt.NAMES=Th;let Nd=0;class po extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Zs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tc&&(i.blendSrc=this.blendSrc),this.blendDst!==ec&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==no&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Qo extends po{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ai=Od();function Od(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,o[c]=l|h}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function kd(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ye(n,-65504,65504),Ai.floatView[0]=n;const t=Ai.uint32View[0],e=t>>23&511;return Ai.baseTable[e]+((t&8388607)>>Ai.shiftTable[e])}function Bd(n){const t=n>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[t]+(n&1023)]+Ai.exponentTable[t],Ai.floatView[0]}class tr{static toHalfFloat(t){return kd(t)}static fromHalfFloat(t){return Bd(t)}}const je=new q,dr=new Dt;let Hd=0;class Ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ys(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),i=bn(i,this.array),s=bn(s,this.array),o=bn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}}class Ch extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Rh extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Vt extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Vd=0;const Gn=new Pe,La=new fn,Ns=new q,zn=new Ji,So=new Ji,un=new q;class Se extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Rh:Ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Me().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,i){return Gn.makeTranslation(t,e,i),this.applyMatrix4(Gn),this}scale(t,e,i){return Gn.makeScale(t,e,i),this.applyMatrix4(Gn),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Vt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];zn.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];So.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(zn.min,So.min),zn.expandByPoint(un),un.addVectors(zn.max,So.max),zn.expandByPoint(un)):(zn.expandByPoint(So.min),zn.expandByPoint(So.max))}zn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)un.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(un));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)un.fromBufferAttribute(a,l),c&&(Ns.fromBufferAttribute(t,l),un.add(Ns)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new q,c[E]=new q;const l=new q,h=new q,f=new q,p=new Dt,u=new Dt,g=new Dt,v=new q,d=new q;function m(E,x,y){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,x),f.fromBufferAttribute(i,y),p.fromBufferAttribute(o,E),u.fromBufferAttribute(o,x),g.fromBufferAttribute(o,y),h.sub(l),f.sub(l),u.sub(p),g.sub(p);const A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(A),d.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(A),a[E].add(v),a[x].add(v),a[y].add(v),c[E].add(d),c[x].add(d),c[y].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,x=_.length;E<x;++E){const y=_[E],A=y.start,C=y.count;for(let P=A,F=A+C;P<F;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new q,b=new q,w=new q,S=new q;function T(E){w.fromBufferAttribute(s,E),S.copy(w);const x=a[E];M.copy(x),M.sub(w.multiplyScalar(w.dot(x))).normalize(),b.crossVectors(S,x);const A=b.dot(c[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,A)}for(let E=0,x=_.length;E<x;++E){const y=_[E],A=y.start,C=y.count;for(let P=A,F=A+C;P<F;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);const s=new q,o=new q,r=new q,a=new q,c=new q,l=new q,h=new q,f=new q;if(t)for(let p=0,u=t.count;p<u;p+=3){const g=t.getX(p+0),v=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,d),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,d),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h);let u=0,g=0;for(let v=0,d=c.length;v<d;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let m=0;m<h;m++)p[g++]=l[u++]}return new Ve(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){const p=l[h],u=t(p,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],f=o[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zl=new Pe,rs=new Eh,pr=new li,Jl=new q,mr=new q,gr=new q,vr=new q,Da=new q,xr=new q,Ql=new q,Mr=new q;class xt extends fn{constructor(t=new Se,e=new Qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){xr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],f=o[c];h!==0&&(Da.fromBufferAttribute(f,t),r?xr.addScaledVector(Da,h):xr.addScaledVector(Da.sub(e),h))}e.add(xr)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(o),rs.copy(t.ray).recast(t.near),!(pr.containsPoint(rs.origin)===!1&&(rs.intersectSphere(pr,Jl)===null||rs.origin.distanceToSquared(Jl)>(t.far-t.near)**2))&&(Zl.copy(o).invert(),rs.copy(t.ray).applyMatrix4(Zl),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,p=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const d=p[g],m=r[d.materialIndex],_=Math.max(d.start,u.start),M=Math.min(a.count,Math.min(d.start+d.count,u.start+u.count));for(let b=_,w=M;b<w;b+=3){const S=a.getX(b),T=a.getX(b+1),E=a.getX(b+2);s=_r(this,m,t,i,l,h,f,S,T,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let d=g,m=v;d<m;d+=3){const _=a.getX(d),M=a.getX(d+1),b=a.getX(d+2);s=_r(this,r,t,i,l,h,f,_,M,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const d=p[g],m=r[d.materialIndex],_=Math.max(d.start,u.start),M=Math.min(c.count,Math.min(d.start+d.count,u.start+u.count));for(let b=_,w=M;b<w;b+=3){const S=b,T=b+1,E=b+2;s=_r(this,m,t,i,l,h,f,S,T,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let d=g,m=v;d<m;d+=3){const _=d,M=d+1,b=d+2;s=_r(this,r,t,i,l,h,f,_,M,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Gd(n,t,e,i,s,o,r,a){let c;if(t.side===sn?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,t.side===si,a),c===null)return null;Mr.copy(a),Mr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Mr);return l<e.near||l>e.far?null:{distance:l,point:Mr.clone(),object:n}}function _r(n,t,e,i,s,o,r,a,c,l){n.getVertexPosition(a,mr),n.getVertexPosition(c,gr),n.getVertexPosition(l,vr);const h=Gd(n,t,e,i,mr,gr,vr,Ql);if(h){const f=new q;ii.getBarycoord(Ql,mr,gr,vr,f),s&&(h.uv=ii.getInterpolatedAttribute(s,a,c,l,f,new Dt)),o&&(h.uv1=ii.getInterpolatedAttribute(o,a,c,l,f,new Dt)),r&&(h.normal=ii.getInterpolatedAttribute(r,a,c,l,f,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new q,materialIndex:0};ii.getNormal(mr,gr,vr,p.normal),h.face=p,h.barycoord=f}return h}class we extends Se{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],f=[];let p=0,u=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function g(v,d,m,_,M,b,w,S,T,E,x){const y=b/T,A=w/E,C=b/2,P=w/2,F=S/2,L=T+1,z=E+1;let D=0,U=0;const V=new q;for(let Y=0;Y<z;Y++){const et=Y*A-P;for(let ot=0;ot<L;ot++){const vt=ot*y-C;V[v]=vt*_,V[d]=et*M,V[m]=F,l.push(V.x,V.y,V.z),V[v]=0,V[d]=0,V[m]=S>0?1:-1,h.push(V.x,V.y,V.z),f.push(ot/T),f.push(1-Y/E),D+=1}}for(let Y=0;Y<E;Y++)for(let et=0;et<T;et++){const ot=p+et+L*Y,vt=p+et+L*(Y+1),Mt=p+(et+1)+L*(Y+1),Q=p+(et+1)+L*Y;c.push(ot,vt,Q),c.push(vt,Mt,Q),U+=6}a.addGroup(u,U,x),u+=U,p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ro(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function wn(n){const t={};for(let e=0;e<n.length;e++){const i=ro(n[e]);for(const s in i)t[s]=i[s]}return t}function Wd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ph(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}const mo={clone:ro,merge:wn};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ge extends po{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ro(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ll extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new q,tu=new Dt,eu=new Dt;class On extends ll{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Do*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Os=-90,ks=1;class Yd extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new On(Os,ks,t,e);s.layers=this.layers,this.add(s);const o=new On(Os,ks,t,e);o.layers=this.layers,this.add(o);const r=new On(Os,ks,t,e);r.layers=this.layers,this.add(r);const a=new On(Os,ks,t,e);a.layers=this.layers,this.add(a);const c=new On(Os,ks,t,e);c.layers=this.layers,this.add(c);const l=new On(Os,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lh extends mn{constructor(t=[],e=io,i,s,o,r,a,c,l,h){super(t,e,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jd extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Lh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),o=new Ge({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Xi});o.uniforms.tEquirect.value=e;const r=new xt(s,o),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=Je),new Yd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class Ce extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $d={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,i),m=this._getHandJoint(l,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($d)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kd extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ri extends mn{constructor(t=null,e=1,i=1,s,o,r,a,c,l=An,h=An,f,p){super(null,r,a,c,l,h,s,o,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln extends Ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bs=new Pe,nu=new Pe,yr=[],iu=new Ji,Zd=new Pe,Eo=new xt,Ao=new li;class Gi extends xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ln(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),iu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),Ao.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),t.ray.intersectsSphere(Ao)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Bs),nu.multiplyMatrices(i,Bs),Eo.matrixWorld=nu,Eo.raycast(t,yr);for(let r=0,a=yr.length;r<a;r++){const c=yr[r];c.instanceId=o,c.object=this,e.push(c)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(s*this.count),s,this.count,Ss,Bn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ua=new q,Jd=new q,Qd=new Me;class ki{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ua.subVectors(i,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ua),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Qd.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new li,tp=new Dt(.5,.5),br=new q;class hl{constructor(t=new ki,e=new ki,i=new ki,s=new ki,o=new ki,r=new ki){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],f=o[5],p=o[6],u=o[7],g=o[8],v=o[9],d=o[10],m=o[11],_=o[12],M=o[13],b=o[14],w=o[15];if(s[0].setComponents(l-r,u-h,m-g,w-_).normalize(),s[1].setComponents(l+r,u+h,m+g,w+_).normalize(),s[2].setComponents(l+a,u+f,m+v,w+M).normalize(),s[3].setComponents(l-a,u-f,m-v,w-M).normalize(),i)s[4].setComponents(c,p,d,b).normalize(),s[5].setComponents(l-c,u-p,m-d,w-b).normalize();else if(s[4].setComponents(l-c,u-p,m-d,w-b).normalize(),e===fi)s[5].setComponents(l+c,u+p,m+d,w+b).normalize();else if(e===Yr)s[5].setComponents(c,p,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);const e=tp.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ep extends po{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const su=new Pe,Hc=new Eh,wr=new li,Sr=new q;class np extends fn{constructor(t=new Se,e=new ep){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(s),wr.radius+=o,t.ray.intersectsSphere(wr)===!1)return;su.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(su);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const p=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=p,v=u;g<v;g++){const d=l.getX(g);Sr.fromBufferAttribute(f,d),ou(Sr,d,c,s,t,e,this)}}else{const p=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let g=p,v=u;g<v;g++)Sr.fromBufferAttribute(f,g),ou(Sr,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ou(n,t,e,i,s,o,r){const a=Hc.distanceSqToPoint(n);if(a<e){const c=new q;Hc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class go extends mn{constructor(t,e,i,s,o,r,a,c,l){super(t,e,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dh extends mn{constructor(t,e,i=_s,s,o,r,a=An,c=An,l,h=Bo,f=1){if(h!==Bo&&h!==Ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ih extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fl extends Se{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],c=[],l=[],h=e/2,f=Math.PI/2*t,p=e,u=2*f+p,g=i*2+o,v=s+1,d=new q,m=new q;for(let _=0;_<=g;_++){let M=0,b=0,w=0,S=0;if(_<=i){const x=_/i,y=x*Math.PI/2;b=-h-t*Math.cos(y),w=t*Math.sin(y),S=-t*Math.cos(y),M=x*f}else if(_<=i+o){const x=(_-i)/o;b=-h+x*e,w=t,S=0,M=f+x*p}else{const x=(_-i-o)/i,y=x*Math.PI/2;b=h+t*Math.sin(y),w=t*Math.cos(y),S=t*Math.sin(y),M=f+p+x*f}const T=Math.max(0,Math.min(1,M/u));let E=0;_===0?E=.5/s:_===g&&(E=-.5/s);for(let x=0;x<=s;x++){const y=x/s,A=y*Math.PI*2,C=Math.sin(A),P=Math.cos(A);m.x=-w*P,m.y=b,m.z=w*C,a.push(m.x,m.y,m.z),d.set(-w*P,S,w*C),d.normalize(),c.push(d.x,d.y,d.z),l.push(y+E,T)}if(_>0){const x=(_-1)*v;for(let y=0;y<s;y++){const A=x+y,C=x+y+1,P=_*v+y,F=_*v+y+1;r.push(A,C,P),r.push(C,F,P)}}}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class dl extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new q,h=new Dt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[p]/t+1)/2,h.y=(r[p+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Be extends Se{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],p=[],u=[];let g=0;const v=[],d=i/2;let m=0;_(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(u,2));function _(){const b=new q,w=new q;let S=0;const T=(e-t)/i;for(let E=0;E<=o;E++){const x=[],y=E/o,A=y*(e-t)+t;for(let C=0;C<=s;C++){const P=C/s,F=P*c+a,L=Math.sin(F),z=Math.cos(F);w.x=A*L,w.y=-y*i+d,w.z=A*z,f.push(w.x,w.y,w.z),b.set(L,T,z).normalize(),p.push(b.x,b.y,b.z),u.push(P,1-y),x.push(g++)}v.push(x)}for(let E=0;E<s;E++)for(let x=0;x<o;x++){const y=v[x][E],A=v[x+1][E],C=v[x+1][E+1],P=v[x][E+1];(t>0||x!==0)&&(h.push(y,A,P),S+=3),(e>0||x!==o-1)&&(h.push(A,C,P),S+=3)}l.addGroup(m,S,0),m+=S}function M(b){const w=g,S=new Dt,T=new q;let E=0;const x=b===!0?t:e,y=b===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,d*y,0),p.push(0,y,0),u.push(.5,.5),g++;const A=g;for(let C=0;C<=s;C++){const F=C/s*c+a,L=Math.cos(F),z=Math.sin(F);T.x=x*z,T.y=d*y,T.z=x*L,f.push(T.x,T.y,T.z),p.push(0,y,0),S.x=L*.5+.5,S.y=z*.5*y+.5,u.push(S.x,S.y),g++}for(let C=0;C<s;C++){const P=w+C,F=A+C;b===!0?h.push(F,F+1,P):h.push(F+1,F,P),E+=3}l.addGroup(m,E,b===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pl extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),l(i),h(),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(o.slice(),3)),this.setAttribute("uv",new Vt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new q,b=new q,w=new q;for(let S=0;S<e.length;S+=3)u(e[S+0],M),u(e[S+1],b),u(e[S+2],w),c(M,b,w,_)}function c(_,M,b,w){const S=w+1,T=[];for(let E=0;E<=S;E++){T[E]=[];const x=_.clone().lerp(b,E/S),y=M.clone().lerp(b,E/S),A=S-E;for(let C=0;C<=A;C++)C===0&&E===S?T[E][C]=x:T[E][C]=x.clone().lerp(y,C/A)}for(let E=0;E<S;E++)for(let x=0;x<2*(S-E)-1;x++){const y=Math.floor(x/2);x%2===0?(p(T[E][y+1]),p(T[E+1][y]),p(T[E][y])):(p(T[E][y+1]),p(T[E+1][y+1]),p(T[E+1][y]))}}function l(_){const M=new q;for(let b=0;b<o.length;b+=3)M.x=o[b+0],M.y=o[b+1],M.z=o[b+2],M.normalize().multiplyScalar(_),o[b+0]=M.x,o[b+1]=M.y,o[b+2]=M.z}function h(){const _=new q;for(let M=0;M<o.length;M+=3){_.x=o[M+0],_.y=o[M+1],_.z=o[M+2];const b=d(_)/2/Math.PI+.5,w=m(_)/Math.PI+.5;r.push(b,1-w)}g(),f()}function f(){for(let _=0;_<r.length;_+=6){const M=r[_+0],b=r[_+2],w=r[_+4],S=Math.max(M,b,w),T=Math.min(M,b,w);S>.9&&T<.1&&(M<.2&&(r[_+0]+=1),b<.2&&(r[_+2]+=1),w<.2&&(r[_+4]+=1))}}function p(_){o.push(_.x,_.y,_.z)}function u(_,M){const b=_*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function g(){const _=new q,M=new q,b=new q,w=new q,S=new Dt,T=new Dt,E=new Dt;for(let x=0,y=0;x<o.length;x+=9,y+=6){_.set(o[x+0],o[x+1],o[x+2]),M.set(o[x+3],o[x+4],o[x+5]),b.set(o[x+6],o[x+7],o[x+8]),S.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),E.set(r[y+4],r[y+5]),w.copy(_).add(M).add(b).divideScalar(3);const A=d(w);v(S,y+0,_,A),v(T,y+2,M,A),v(E,y+4,b,A)}}function v(_,M,b,w){w<0&&_.x===1&&(r[M]=_.x-1),b.x===0&&b.z===0&&(r[M]=w/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pl(t.vertices,t.indices,t.radius,t.details)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);const h=i[s],p=i[s+1]-h,u=(r-h)/p;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Dt:new q);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],o=[],r=[],a=new q,c=new Pe;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new q)}o[0]=new q,r[0]=new q;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ye(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,g))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(ye(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ml extends pi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*f+this.aX,l=p*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ip extends ml{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function gl(){let n=0,t=0,e=0,i=0;function s(o,r,a,c){n=o,t=a,e=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let p=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;p*=h,u*=h,s(r,a,p,u)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Er=new q,za=new gl,Fa=new gl,Na=new gl;class Pi extends pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Er.subVectors(s[0],s[1]).add(s[0]),l=Er);const f=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Er.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Er),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),d=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),za.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,g,v,d),Fa.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,g,v,d),Na.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,g,v,d)}else this.curveType==="catmullrom"&&(za.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),Fa.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),Na.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(za.calc(c),Fa.calc(c),Na.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ru(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+r)*c+(-3*e+3*i-2*o-r)*a+o*n+e}function sp(n,t){const e=1-n;return e*e*t}function op(n,t){return 2*(1-n)*n*t}function rp(n,t){return n*n*t}function Uo(n,t,e,i){return sp(n,t)+op(n,e)+rp(n,i)}function ap(n,t){const e=1-n;return e*e*e*t}function cp(n,t){const e=1-n;return 3*e*e*n*t}function lp(n,t){return 3*(1-n)*n*n*t}function up(n,t){return n*n*n*t}function zo(n,t,e,i,s){return ap(n,t)+cp(n,e)+lp(n,i)+up(n,s)}class Uh extends pi{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(zo(t,s.x,o.x,r.x,a.x),zo(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hp extends pi{constructor(t=new q,e=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new q){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(zo(t,s.x,o.x,r.x,a.x),zo(t,s.y,o.y,r.y,a.y),zo(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zh extends pi{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fp extends pi{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fh extends pi{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Uo(t,s.x,o.x,r.x),Uo(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nh extends pi{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Uo(t,s.x,o.x,r.x),Uo(t,s.y,o.y,r.y),Uo(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oh extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(ru(a,c.x,l.x,h.x,f.x),ru(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}}var jr=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:Pi,CubicBezierCurve:Uh,CubicBezierCurve3:hp,EllipseCurve:ml,LineCurve:zh,LineCurve3:fp,QuadraticBezierCurve:Fh,QuadraticBezierCurve3:Nh,SplineCurve:Oh});class dp extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new jr[s.type]().fromJSON(s))}return this}}class Vc extends dp{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new zh(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Fh(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Uh(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s),new Dt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Oh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,o,r,a,c),this}absellipse(t,e,i,s,o,r,a,c){const l=new ml(t,e,i,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}let qo=class extends Vc{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Vc().fromJSON(s))}return this}};function pp(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=kh(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(i&&(o=Mp(n,t,o,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=e;p<s;p+=e){const u=n[p],g=n[p+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Xo(o,r,e,a,c,l,0),r}function kh(n,t,e,i,s){let o;if(s===Pp(n,t,e,i)>0)for(let r=t;r<e;r+=i)o=au(r/i|0,n[r],n[r+1],o);else for(let r=e-i;r>=t;r-=i)o=au(r/i|0,n[r],n[r+1],o);return o&&ao(o,o.next)&&(jo(o),o=o.next),o}function ys(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ao(e,e.next)||He(e.prev,e,e.next)===0)){if(jo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xo(n,t,e,i,s,o,r){if(!n)return;!r&&o&&Sp(n,i,s,o);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(o?gp(n,i,s,o):mp(n)){t.push(c.i,n.i,l.i),jo(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=vp(ys(n),t),Xo(n,t,e,i,s,o,2)):r===2&&xp(n,t,e,i,s,o):Xo(ys(n),t,e,i,s,o,1);break}}}function mp(n){const t=n.prev,e=n,i=n.next;if(He(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,o,r),f=Math.min(a,c,l),p=Math.max(s,o,r),u=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&Po(s,a,o,c,r,l,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function gp(n,t,e,i){const s=n.prev,o=n,r=n.next;if(He(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,p=r.y,u=Math.min(a,c,l),g=Math.min(h,f,p),v=Math.max(a,c,l),d=Math.max(h,f,p),m=Gc(u,g,t,e,i),_=Gc(v,d,t,e,i);let M=n.prevZ,b=n.nextZ;for(;M&&M.z>=m&&b&&b.z<=_;){if(M.x>=u&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==r&&Po(a,h,c,f,l,p,M.x,M.y)&&He(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=u&&b.x<=v&&b.y>=g&&b.y<=d&&b!==s&&b!==r&&Po(a,h,c,f,l,p,b.x,b.y)&&He(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==r&&Po(a,h,c,f,l,p,M.x,M.y)&&He(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=u&&b.x<=v&&b.y>=g&&b.y<=d&&b!==s&&b!==r&&Po(a,h,c,f,l,p,b.x,b.y)&&He(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vp(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ao(i,s)&&Hh(i,e,e.next,s)&&Yo(i,s)&&Yo(s,i)&&(t.push(i.i,e.i,s.i),jo(e),jo(e.next),e=n=s),e=e.next}while(e!==n);return ys(e)}function xp(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Tp(r,a)){let c=Vh(r,a);r=ys(r,r.next),c=ys(c,c.next),Xo(r,t,e,i,s,o,0),Xo(c,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Mp(n,t,e,i){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*i,c=o<r-1?t[o+1]*i:n.length,l=kh(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Ap(l))}s.sort(_p);for(let o=0;o<s.length;o++)e=yp(s[o],e);return e}function _p(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function yp(n,t){const e=bp(n,t);if(!e)return t;const i=Vh(e,n);return ys(i,i.next),ys(e,e.next)}function bp(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,r;if(ao(n,e))return e;do{if(ao(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>o&&(o=f,r=e.x<e.next.x?e:e.next,f===i))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Bh(s<l?i:o,s,c,l,s<l?o:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);Yo(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&wp(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function wp(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function Sp(n,t,e,i){let s=n;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ep(s)}function Ep(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let r=i,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,e*=2}while(t>1);return n}function Gc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ap(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bh(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function Po(n,t,e,i,s,o,r,a){return!(n===r&&t===a)&&Bh(n,t,e,i,s,o,r,a)}function Tp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Cp(n,t)&&(Yo(n,t)&&Yo(t,n)&&Rp(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||ao(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ao(n,t){return n.x===t.x&&n.y===t.y}function Hh(n,t,e,i){const s=Tr(He(n,t,e)),o=Tr(He(n,t,i)),r=Tr(He(e,i,n)),a=Tr(He(e,i,t));return!!(s!==o&&r!==a||s===0&&Ar(n,e,t)||o===0&&Ar(n,i,t)||r===0&&Ar(e,n,i)||a===0&&Ar(e,t,i))}function Ar(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Tr(n){return n>0?1:n<0?-1:0}function Cp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Yo(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function Rp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vh(n,t){const e=Wc(n.i,n.x,n.y),i=Wc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function au(n,t,e,i){const s=Wc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pp(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Lp{static triangulate(t,e,i=2){return pp(t,e,i)}}class Hn{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Hn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];cu(t),lu(i,t);let r=t.length;e.forEach(cu);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,lu(i,e[c]);const a=Lp.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function cu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function lu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class $r extends Se{constructor(t=new qo([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Dp;let M,b=!1,w,S,T,E;m&&(M=m.getSpacedPoints(h),b=!0,p=!1,w=m.computeFrenetFrames(h,!1),S=new q,T=new q,E=new q),p||(d=0,u=0,g=0,v=0);const x=a.extractPoints(l);let y=x.shape;const A=x.holes;if(!Hn.isClockWise(y)){y=y.reverse();for(let O=0,G=A.length;O<G;O++){const W=A[O];Hn.isClockWise(W)&&(A[O]=W.reverse())}}function P(O){const W=10000000000000001e-36;let j=O[0];for(let lt=1;lt<=O.length;lt++){const it=lt%O.length,ft=O[it],St=ft.x-j.x,yt=ft.y-j.y,N=St*St+yt*yt,R=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(j.x),Math.abs(j.y)),X=W*R*R;if(N<=X){O.splice(it,1),lt--;continue}j=ft}}P(y),A.forEach(P);const F=A.length,L=y;for(let O=0;O<F;O++){const G=A[O];y=y.concat(G)}function z(O,G,W){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(G,W)}const D=y.length;function U(O,G,W){let j,lt,it;const ft=O.x-G.x,St=O.y-G.y,yt=W.x-O.x,N=W.y-O.y,R=ft*ft+St*St,X=ft*N-St*yt;if(Math.abs(X)>Number.EPSILON){const Z=Math.sqrt(R),rt=Math.sqrt(yt*yt+N*N),ct=G.x-St/Z,Wt=G.y+ft/Z,At=W.x-N/rt,mt=W.y+yt/rt,Ut=((At-ct)*N-(mt-Wt)*yt)/(ft*N-St*yt);j=ct+ft*Ut-O.x,lt=Wt+St*Ut-O.y;const bt=j*j+lt*lt;if(bt<=2)return new Dt(j,lt);it=Math.sqrt(bt/2)}else{let Z=!1;ft>Number.EPSILON?yt>Number.EPSILON&&(Z=!0):ft<-Number.EPSILON?yt<-Number.EPSILON&&(Z=!0):Math.sign(St)===Math.sign(N)&&(Z=!0),Z?(j=-St,lt=ft,it=Math.sqrt(R)):(j=ft,lt=St,it=Math.sqrt(R/2))}return new Dt(j/it,lt/it)}const V=[];for(let O=0,G=L.length,W=G-1,j=O+1;O<G;O++,W++,j++)W===G&&(W=0),j===G&&(j=0),V[O]=U(L[O],L[W],L[j]);const Y=[];let et,ot=V.concat();for(let O=0,G=F;O<G;O++){const W=A[O];et=[];for(let j=0,lt=W.length,it=lt-1,ft=j+1;j<lt;j++,it++,ft++)it===lt&&(it=0),ft===lt&&(ft=0),et[j]=U(W[j],W[it],W[ft]);Y.push(et),ot=ot.concat(et)}let vt;if(d===0)vt=Hn.triangulateShape(L,A);else{const O=[],G=[];for(let W=0;W<d;W++){const j=W/d,lt=u*Math.cos(j*Math.PI/2),it=g*Math.sin(j*Math.PI/2)+v;for(let ft=0,St=L.length;ft<St;ft++){const yt=z(L[ft],V[ft],it);nt(yt.x,yt.y,-lt),j===0&&O.push(yt)}for(let ft=0,St=F;ft<St;ft++){const yt=A[ft];et=Y[ft];const N=[];for(let R=0,X=yt.length;R<X;R++){const Z=z(yt[R],et[R],it);nt(Z.x,Z.y,-lt),j===0&&N.push(Z)}j===0&&G.push(N)}}vt=Hn.triangulateShape(O,G)}const Mt=vt.length,Q=g+v;for(let O=0;O<D;O++){const G=p?z(y[O],ot[O],Q):y[O];b?(T.copy(w.normals[0]).multiplyScalar(G.x),S.copy(w.binormals[0]).multiplyScalar(G.y),E.copy(M[0]).add(T).add(S),nt(E.x,E.y,E.z)):nt(G.x,G.y,0)}for(let O=1;O<=h;O++)for(let G=0;G<D;G++){const W=p?z(y[G],ot[G],Q):y[G];b?(T.copy(w.normals[O]).multiplyScalar(W.x),S.copy(w.binormals[O]).multiplyScalar(W.y),E.copy(M[O]).add(T).add(S),nt(E.x,E.y,E.z)):nt(W.x,W.y,f/h*O)}for(let O=d-1;O>=0;O--){const G=O/d,W=u*Math.cos(G*Math.PI/2),j=g*Math.sin(G*Math.PI/2)+v;for(let lt=0,it=L.length;lt<it;lt++){const ft=z(L[lt],V[lt],j);nt(ft.x,ft.y,f+W)}for(let lt=0,it=A.length;lt<it;lt++){const ft=A[lt];et=Y[lt];for(let St=0,yt=ft.length;St<yt;St++){const N=z(ft[St],et[St],j);b?nt(N.x,N.y+M[h-1].y,M[h-1].x+W):nt(N.x,N.y,f+W)}}}k(),K();function k(){const O=s.length/3;if(p){let G=0,W=D*G;for(let j=0;j<Mt;j++){const lt=vt[j];tt(lt[2]+W,lt[1]+W,lt[0]+W)}G=h+d*2,W=D*G;for(let j=0;j<Mt;j++){const lt=vt[j];tt(lt[0]+W,lt[1]+W,lt[2]+W)}}else{for(let G=0;G<Mt;G++){const W=vt[G];tt(W[2],W[1],W[0])}for(let G=0;G<Mt;G++){const W=vt[G];tt(W[0]+D*h,W[1]+D*h,W[2]+D*h)}}i.addGroup(O,s.length/3-O,0)}function K(){const O=s.length/3;let G=0;J(L,G),G+=L.length;for(let W=0,j=A.length;W<j;W++){const lt=A[W];J(lt,G),G+=lt.length}i.addGroup(O,s.length/3-O,1)}function J(O,G){let W=O.length;for(;--W>=0;){const j=W;let lt=W-1;lt<0&&(lt=O.length-1);for(let it=0,ft=h+d*2;it<ft;it++){const St=D*it,yt=D*(it+1),N=G+j+St,R=G+lt+St,X=G+lt+yt,Z=G+j+yt;ht(N,R,X,Z)}}}function nt(O,G,W){c.push(O),c.push(G),c.push(W)}function tt(O,G,W){Et(O),Et(G),Et(W);const j=s.length/3,lt=_.generateTopUV(i,s,j-3,j-2,j-1);H(lt[0]),H(lt[1]),H(lt[2])}function ht(O,G,W,j){Et(O),Et(G),Et(j),Et(G),Et(W),Et(j);const lt=s.length/3,it=_.generateSideWallUV(i,s,lt-6,lt-3,lt-2,lt-1);H(it[0]),H(it[1]),H(it[3]),H(it[1]),H(it[2]),H(it[3])}function Et(O){s.push(c[O*3+0]),s.push(c[O*3+1]),s.push(c[O*3+2])}function H(O){o.push(O.x),o.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ip(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jr[s.type]().fromJSON(s)),new $r(i,t.options)}}const Dp={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Dt(o,r),new Dt(a,c),new Dt(l,h)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],v=t[o*3],d=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new Dt(r,1-c),new Dt(l,1-f),new Dt(p,1-g),new Dt(v,1-m)]:[new Dt(a,1-c),new Dt(h,1-f),new Dt(u,1-g),new Dt(d,1-m)]}};function Ip(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ia extends pl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ia(t.radius,t.detail)}}class vl extends Se{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,f=new q,p=new Dt,u=new q,g=new q,v=new q;let d=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:d=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-d,u.z=m*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:d=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-d,u.z=m*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(g)}for(let _=0;_<=e;_++){const M=i+_*h*s,b=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*b,f.y=t[S].y,f.z=t[S].x*w,r.push(f.x,f.y,f.z),p.x=_/e,p.y=S/(t.length-1),a.push(p.x,p.y);const T=c[3*S+0]*b,E=c[3*S+1],x=c[3*S+0]*w;l.push(T,E,x)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const b=M+_*t.length,w=b,S=b+t.length,T=b+t.length+1,E=b+1;o.push(w,S,E),o.push(T,E,S)}this.setIndex(o),this.setAttribute("position",new Vt(r,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.points,t.segments,t.phiStart,t.phiLength)}}class Dn extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,p=e/c,u=[],g=[],v=[],d=[];for(let m=0;m<h;m++){const _=m*p-r;for(let M=0;M<l;M++){const b=M*f-o;g.push(b,-_,0),v.push(0,0,1),d.push(M/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const M=_+l*m,b=_+l*(m+1),w=_+1+l*(m+1),S=_+1+l*m;u.push(M,b,S),u.push(b,w,S)}this.setIndex(u),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.widthSegments,t.heightSegments)}}class xl extends Se{constructor(t=new qo([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(r,2));function l(h){const f=s.length/3,p=h.extractPoints(e);let u=p.shape;const g=p.holes;Hn.isClockWise(u)===!1&&(u=u.reverse());for(let d=0,m=g.length;d<m;d++){const _=g[d];Hn.isClockWise(_)===!0&&(g[d]=_.reverse())}const v=Hn.triangulateShape(u,g);for(let d=0,m=g.length;d<m;d++){const _=g[d];u=u.concat(_)}for(let d=0,m=u.length;d<m;d++){const _=u[d];s.push(_.x,_.y,0),o.push(0,0,1),r.push(_.x,_.y)}for(let d=0,m=v.length;d<m;d++){const _=v[d],M=_[0]+f,b=_[1]+f,w=_[2]+f;i.push(M,b,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Up(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new xl(i,t.curveSegments)}}function Up(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Ki extends Se{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new q,p=new q,u=[],g=[],v=[],d=[];for(let m=0;m<=i;m++){const _=[],M=m/i;let b=0;m===0&&r===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){const S=w/e;f.x=-t*Math.cos(s+S*o)*Math.sin(r+M*a),f.y=t*Math.cos(r+M*a),f.z=t*Math.sin(s+S*o)*Math.sin(r+M*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),d.push(S+b,1-M),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){const M=h[m][_+1],b=h[m][_],w=h[m+1][_],S=h[m+1][_+1];(m!==0||r>0)&&u.push(M,b,S),(m!==i-1||c<Math.PI)&&u.push(b,w,S)}this.setIndex(u),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class er extends Se{constructor(t=new Nh(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new q,c=new q,l=new Dt;let h=new q;const f=[],p=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(u,2));function v(){for(let M=0;M<e;M++)d(M);d(o===!1?e:0),_(),m()}function d(M){h=t.getPointAt(M/e,h);const b=r.normals[M],w=r.binormals[M];for(let S=0;S<=s;S++){const T=S/s*Math.PI*2,E=Math.sin(T),x=-Math.cos(T);c.x=x*b.x+E*w.x,c.y=x*b.y+E*w.y,c.z=x*b.z+E*w.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let b=1;b<=s;b++){const w=(s+1)*(M-1)+(b-1),S=(s+1)*M+(b-1),T=(s+1)*M+b,E=(s+1)*(M-1)+b;g.push(w,S,E),g.push(S,T,E)}}function _(){for(let M=0;M<=e;M++)for(let b=0;b<=s;b++)l.x=M/e,l.y=b/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new er(new jr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ne extends po{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fs extends ne{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class zp extends po{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fp extends po{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Oa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Np{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){const u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Op=new Np;class Ml{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hs=new WeakMap;class kp extends Ml{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Oa.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let f=Hs.get(r);f===void 0&&(f=[],Hs.set(r,f)),f.push({onLoad:e,onError:s})}return r}const a=Go("img");function c(){h(),e&&e(this);const f=Hs.get(this)||[];for(let p=0;p<f.length;p++){const u=f[p];u.onLoad&&u.onLoad(this)}Hs.delete(this),o.manager.itemEnd(t)}function l(f){h(),s&&s(f),Oa.remove(`image:${t}`);const p=Hs.get(this)||[];for(let u=0;u<p.length;u++){const g=p[u];g.onError&&g.onError(f)}Hs.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oa.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class Bp extends Ml{constructor(t){super(t)}load(t,e,i,s){const o=new mn,r=new kp(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Gh extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hp extends Gh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new Pe,uu=new q,hu=new q;class Vp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hl,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hu),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wh extends ll{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gp extends Vp{constructor(){super(new Wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wp extends Gh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Gp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bs extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class qp extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class _l{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function fu(n,t,e,i){const s=Xp(i);switch(e){case Mh:return n*t;case Ss:return n*t/s.components*s.byteLength;case il:return n*t/s.components*s.byteLength;case sl:return n*t*2/s.components*s.byteLength;case ol:return n*t*2/s.components*s.byteLength;case _h:return n*t*3/s.components*s.byteLength;case pn:return n*t*4/s.components*s.byteLength;case rl:return n*t*4/s.components*s.byteLength;case zr:case Fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Uc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xp(n){switch(n){case di:case mh:return{byteLength:1,components:1};case Oo:case gh:case Kn:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case _s:case tl:case Bn:return{byteLength:4,components:1};case vh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);function qh(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Yp(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){const g=f[p],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){const v=f[u];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v0=`#define PI 3.141592653589793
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
} // validated`,x0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,H0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,X0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,t1=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,n1=`#define DISTANCE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,p1=`#define NORMAL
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
}`,m1=`#define PHONG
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
}`,g1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,x1=`#define STANDARD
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
}`,M1=`#define TOON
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
}`,_1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,S1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:jp,alphahash_pars_fragment:$p,alphamap_fragment:Kp,alphamap_pars_fragment:Zp,alphatest_fragment:Jp,alphatest_pars_fragment:Qp,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:o0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:c0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:v0,cube_uv_reflection_fragment:x0,defaultnormal_vertex:M0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:b0,emissivemap_pars_fragment:w0,colorspace_fragment:S0,colorspace_pars_fragment:E0,envmap_fragment:A0,envmap_common_pars_fragment:T0,envmap_pars_fragment:C0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:B0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:I0,fog_pars_fragment:U0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:F0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:O0,lights_pars_begin:k0,lights_toon_fragment:H0,lights_toon_pars_fragment:V0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:q0,lights_physical_pars_fragment:X0,lights_fragment_begin:Y0,lights_fragment_maps:j0,lights_fragment_end:$0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:Q0,map_fragment:tm,map_pars_fragment:em,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:om,morphinstance_vertex:rm,morphcolor_vertex:am,morphnormal_vertex:cm,morphtarget_pars_vertex:lm,morphtarget_vertex:um,normal_fragment_begin:hm,normal_fragment_maps:fm,normal_pars_fragment:dm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:_m,opaque_fragment:ym,packing:bm,premultiplied_alpha_fragment:wm,project_vertex:Sm,dithering_fragment:Em,dithering_pars_fragment:Am,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Im,skinning_pars_vertex:Um,skinning_vertex:zm,skinnormal_vertex:Fm,specularmap_fragment:Nm,specularmap_pars_fragment:Om,tonemapping_fragment:km,tonemapping_pars_fragment:Bm,transmission_fragment:Hm,transmission_pars_fragment:Vm,uv_pars_fragment:Gm,uv_pars_vertex:Wm,uv_vertex:qm,worldpos_vertex:Xm,background_vert:Ym,background_frag:jm,backgroundCube_vert:$m,backgroundCube_frag:Km,cube_vert:Zm,cube_frag:Jm,depth_vert:Qm,depth_frag:t1,distanceRGBA_vert:e1,distanceRGBA_frag:n1,equirect_vert:i1,equirect_frag:s1,linedashed_vert:o1,linedashed_frag:r1,meshbasic_vert:a1,meshbasic_frag:c1,meshlambert_vert:l1,meshlambert_frag:u1,meshmatcap_vert:h1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:p1,meshphong_vert:m1,meshphong_frag:g1,meshphysical_vert:v1,meshphysical_frag:x1,meshtoon_vert:M1,meshtoon_frag:_1,points_vert:y1,points_frag:b1,shadow_vert:w1,shadow_frag:S1,sprite_vert:E1,sprite_frag:A1},Kt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},hi={basic:{uniforms:wn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:wn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:wn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:wn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:wn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:wn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:wn([Kt.points,Kt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:wn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:wn([Kt.common,Kt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:wn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:wn([Kt.sprite,Kt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:wn([Kt.common,Kt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:wn([Kt.lights,Kt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};hi.physical={uniforms:wn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Cr={r:0,b:0,g:0},cs=new Zn,T1=new Pe;function C1(n,t,e,i,s,o,r){const a=new zt(0);let c=o===!0?0:1,l,h,f=null,p=0,u=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function v(M){let b=!1;const w=g(M);w===null?m(a,c):w&&w.isColor&&(m(w,1),b=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(M,b){const w=g(b);w&&(w.isCubeTexture||w.mapping===na)?(h===void 0&&(h=new xt(new we(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:ro(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cs.copy(b.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(T1.makeRotationFromEuler(cs)),h.material.toneMapped=De.getTransfer(w.colorSpace)!==Ne,(f!==w||p!==w.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=w,p=w.version,u=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new xt(new Dn(2,2),new Ge({name:"BackgroundMaterial",uniforms:ro(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=De.getTransfer(w.colorSpace)!==Ne,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||p!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=w,p=w.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(Cr,Ph(n)),i.buffers.color.setClear(Cr.r,Cr.g,Cr.b,b,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:v,addToRenderList:d,dispose:_}}function R1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let o=s,r=!1;function a(y,A,C,P,F){let L=!1;const z=f(P,C,A);o!==z&&(o=z,l(o.object)),L=u(y,P,C,F),L&&g(y,P,C,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,b(y,A,C,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function f(y,A,C){const P=C.wireframe===!0;let F=i[y.id];F===void 0&&(F={},i[y.id]=F);let L=F[A.id];L===void 0&&(L={},F[A.id]=L);let z=L[P];return z===void 0&&(z=p(c()),L[P]=z),z}function p(y){const A=[],C=[],P=[];for(let F=0;F<e;F++)A[F]=0,C[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:P,object:y,attributes:{},index:null}}function u(y,A,C,P){const F=o.attributes,L=A.attributes;let z=0;const D=C.getAttributes();for(const U in D)if(D[U].location>=0){const Y=F[U];let et=L[U];if(et===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),Y===void 0||Y.attribute!==et||et&&Y.data!==et.data)return!0;z++}return o.attributesNum!==z||o.index!==P}function g(y,A,C,P){const F={},L=A.attributes;let z=0;const D=C.getAttributes();for(const U in D)if(D[U].location>=0){let Y=L[U];Y===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));const et={};et.attribute=Y,Y&&Y.data&&(et.data=Y.data),F[U]=et,z++}o.attributes=F,o.attributesNum=z,o.index=P}function v(){const y=o.newAttributes;for(let A=0,C=y.length;A<C;A++)y[A]=0}function d(y){m(y,0)}function m(y,A){const C=o.newAttributes,P=o.enabledAttributes,F=o.attributeDivisors;C[y]=1,P[y]===0&&(n.enableVertexAttribArray(y),P[y]=1),F[y]!==A&&(n.vertexAttribDivisor(y,A),F[y]=A)}function _(){const y=o.newAttributes,A=o.enabledAttributes;for(let C=0,P=A.length;C<P;C++)A[C]!==y[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function M(y,A,C,P,F,L,z){z===!0?n.vertexAttribIPointer(y,A,C,F,L):n.vertexAttribPointer(y,A,C,P,F,L)}function b(y,A,C,P){v();const F=P.attributes,L=C.getAttributes(),z=A.defaultAttributeValues;for(const D in L){const U=L[D];if(U.location>=0){let V=F[D];if(V===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),V!==void 0){const Y=V.normalized,et=V.itemSize,ot=t.get(V);if(ot===void 0)continue;const vt=ot.buffer,Mt=ot.type,Q=ot.bytesPerElement,k=Mt===n.INT||Mt===n.UNSIGNED_INT||V.gpuType===tl;if(V.isInterleavedBufferAttribute){const K=V.data,J=K.stride,nt=V.offset;if(K.isInstancedInterleavedBuffer){for(let tt=0;tt<U.locationSize;tt++)m(U.location+tt,K.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let tt=0;tt<U.locationSize;tt++)d(U.location+tt);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let tt=0;tt<U.locationSize;tt++)M(U.location+tt,et/U.locationSize,Mt,Y,J*Q,(nt+et/U.locationSize*tt)*Q,k)}else{if(V.isInstancedBufferAttribute){for(let K=0;K<U.locationSize;K++)m(U.location+K,V.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let K=0;K<U.locationSize;K++)d(U.location+K);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let K=0;K<U.locationSize;K++)M(U.location+K,et/U.locationSize,Mt,Y,et*Q,et/U.locationSize*K*Q,k)}}else if(z!==void 0){const Y=z[D];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(U.location,Y);break;case 3:n.vertexAttrib3fv(U.location,Y);break;case 4:n.vertexAttrib4fv(U.location,Y);break;default:n.vertexAttrib1fv(U.location,Y)}}}}_()}function w(){E();for(const y in i){const A=i[y];for(const C in A){const P=A[C];for(const F in P)h(P[F].object),delete P[F];delete A[C]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;const A=i[y.id];for(const C in A){const P=A[C];for(const F in P)h(P[F].object),delete P[F];delete A[C]}delete i[y.id]}function T(y){for(const A in i){const C=i[A];if(C[y.id]===void 0)continue;const P=C[y.id];for(const F in P)h(P[F].object),delete P[F];delete C[y.id]}}function E(){x(),r=!0,o!==s&&(o=s,l(o.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function P1(n,t,e){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function c(l,h,f,p){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)r(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*p[v];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function L1(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==pn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==di&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Bn&&!E)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:w,maxSamples:S}}function D1(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new ki,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){const g=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||o&&!d)o?h(null):l();else{const _=o?0:i,M=_*4;let b=m.clippingState||null;c.value=b,b=h(g,p,M,u);for(let w=0;w!==M;++w)b[w]=e[w];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,g){const v=f!==null?f.length:0;let d=null;if(v!==0){if(d=c.value,g!==!0||d===null){const m=u+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<m)&&(d=new Float32Array(m));for(let M=0,b=u;M!==v;++M,b+=4)r.copy(f[M]).applyMatrix4(_,a),r.normal.toArray(d,b),d[b+3]=r.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function I1(n){let t=new WeakMap;function e(r,a){return a===lc?r.mapping=io:a===uc&&(r.mapping=so),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===lc||a===uc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new jd(c.height);return l.fromEquirectangularTexture(n,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Ks=4,du=[.125,.215,.35,.446,.526,.582],ms=20,Ba=new Wh,pu=new zt;let Ha=null,Va=0,Ga=0,Wa=!1;const ds=(1+Math.sqrt(5))/2,Vs=1/ds,mu=[new q(-ds,Vs,0),new q(ds,Vs,0),new q(-Vs,0,ds),new q(Vs,0,ds),new q(0,ds,-Vs),new q(0,ds,Vs),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],U1=new q;class gu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=U1}=o;Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Ga),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===io||t.mapping===so?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Kn,format:pn,colorSpace:oo,depthBuffer:!1},s=vu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z1(o)),this._blurMaterial=F1(o,t,e)}return s}_compileMaterial(t){const e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,i,s,o){const c=new On(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(pu),f.toneMapping=Yi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new Qo({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),d=new xt(new we,v);let m=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,m=!0):(v.color.copy(pu),m=!0);for(let M=0;M<6;M++){const b=M%3;b===0?(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[M],o.y,o.z)):b===1?(c.up.set(0,0,l[M]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[M],o.z)):(c.up.set(0,l[M],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[M]));const w=this._cubeSize;Rr(s,b*w,M>2?w:0,w,w),f.setRenderTarget(s),m&&f.render(d,c),f.render(t,c)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=u,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===io||t.mapping===so;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new xt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Rr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,Ba)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=mu[(s-o-1)%mu.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new xt(this._lodPlanes[s],l),p=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*ms-1),v=o/g,d=isFinite(o)?1+Math.floor(h*v):ms;d>ms&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ms}`);const m=[];let _=0;for(let T=0;T<ms;++T){const E=T/v,x=Math.exp(-E*E/2);m.push(x),T===0?_+=x:T<d&&(_+=2*x)}for(let T=0;T<m.length;T++)m[T]=m[T]/_;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=m,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-i;const b=this._sizeLods[s],w=3*b*(s>M-Ks?s-M+Ks:0),S=4*(this._cubeSize-b);Rr(e,w,S,3*b,2*b),c.setRenderTarget(e),c.render(f,Ba)}}function z1(n){const t=[],e=[],i=[];let s=n;const o=n-Ks+1+du.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>n-Ks?c=du[r-n+Ks-1]:r===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,v=3,d=2,m=1,_=new Float32Array(v*g*u),M=new Float32Array(d*g*u),b=new Float32Array(m*g*u);for(let S=0;S<u;S++){const T=S%3*2/3-1,E=S>2?0:-1,x=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];_.set(x,v*g*S),M.set(p,d*g*S);const y=[S,S,S,S,S,S];b.set(y,m*g*S)}const w=new Se;w.setAttribute("position",new Ve(_,v)),w.setAttribute("uv",new Ve(M,d)),w.setAttribute("faceIndex",new Ve(b,m)),t.push(w),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vu(n,t,e){const i=new Ri(n,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function F1(n,t,e){const i=new Float32Array(ms),s=new q(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function xu(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Mu(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function N1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===lc||c===uc,h=c===io||c===so;if(l||h){let f=t.get(a);const p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new gu(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new gu(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function O1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Wo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function k1(n,t,e,i){const s={},o=new WeakMap;function r(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",r),delete s[p.id];const u=o.get(p);u&&(t.remove(u),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const u in p)t.update(p[u],n.ARRAY_BUFFER)}function l(f){const p=[],u=f.index,g=f.attributes.position;let v=0;if(u!==null){const _=u.array;v=u.version;for(let M=0,b=_.length;M<b;M+=3){const w=_[M+0],S=_[M+1],T=_[M+2];p.push(w,S,S,T,T,w)}}else if(g!==void 0){const _=g.array;v=g.version;for(let M=0,b=_.length/3-1;M<b;M+=3){const w=M+0,S=M+1,T=M+2;p.push(w,S,S,T,T,w)}}else return;const d=new(wh(p)?Rh:Ch)(p,1);d.version=v;const m=o.get(f);m&&t.remove(m),o.set(f,d)}function h(f){const p=o.get(f);if(p){const u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function B1(n,t,e){let i;function s(p){i=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function c(p,u){n.drawElements(i,u,o,p*r),e.update(u,i,1)}function l(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,o,p*r,g),e.update(u,i,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,p,0,g);let d=0;for(let m=0;m<g;m++)d+=u[m];e.update(d,i,1)}function f(p,u,g,v){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<p.length;m++)l(p[m]/r,u[m],v[m]);else{d.multiDrawElementsInstancedWEBGL(i,u,0,o,p,0,v,0,g);let m=0;for(let _=0;_<g;_++)m+=u[_]*v[_];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function H1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function V1(n,t,e){const i=new WeakMap,s=new Ie;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==f){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var u=y;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),d===!0&&(b=3);let w=a.attributes.position.count*b,S=1;w>t.maxTextureSize&&(S=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*S*4*f),E=new Sh(T,w,S,f);E.type=Bn,E.needsUpdate=!0;const x=b*4;for(let A=0;A<f;A++){const C=m[A],P=_[A],F=M[A],L=w*S*4*A;for(let z=0;z<C.count;z++){const D=z*x;g===!0&&(s.fromBufferAttribute(C,z),T[L+D+0]=s.x,T[L+D+1]=s.y,T[L+D+2]=s.z,T[L+D+3]=0),v===!0&&(s.fromBufferAttribute(P,z),T[L+D+4]=s.x,T[L+D+5]=s.y,T[L+D+6]=s.z,T[L+D+7]=0),d===!0&&(s.fromBufferAttribute(F,z),T[L+D+8]=s.x,T[L+D+9]=s.y,T[L+D+10]=s.z,T[L+D+11]=F.itemSize===4?s.w:1)}}p={count:f,texture:E,size:new Dt(w,S)},i.set(a,p),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let g=0;for(let d=0;d<l.length;d++)g+=l[d];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function G1(n,t,e,i){let s=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}const Xh=new mn,_u=new Dh(1,1),Yh=new Sh,jh=new Rd,$h=new Lh,yu=[],bu=[],wu=new Float32Array(16),Su=new Float32Array(9),Eu=new Float32Array(4);function vo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=yu[s];if(o===void 0&&(o=new Float32Array(s),yu[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sa(n,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function W1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function X1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function Y1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function j1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(on(e,i))return;Eu.set(i),n.uniformMatrix2fv(this.addr,!1,Eu),rn(e,i)}}function $1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(on(e,i))return;Su.set(i),n.uniformMatrix3fv(this.addr,!1,Su),rn(e,i)}}function K1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(on(e,i))return;wu.set(i),n.uniformMatrix4fv(this.addr,!1,wu),rn(e,i)}}function Z1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function J1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function Q1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function eg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function og(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(_u.compareFunction=bh,o=_u):o=Xh,e.setTexture2D(t||o,s)}function rg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||jh,s)}function ag(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||$h,s)}function cg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yh,s)}function lg(n){switch(n){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return Y1;case 35674:return j1;case 35675:return $1;case 35676:return K1;case 5124:case 35670:return Z1;case 35667:case 35671:return J1;case 35668:case 35672:return Q1;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(n,t){n.uniform1fv(this.addr,t)}function hg(n,t){const e=vo(t,this.size,2);n.uniform2fv(this.addr,e)}function fg(n,t){const e=vo(t,this.size,3);n.uniform3fv(this.addr,e)}function dg(n,t){const e=vo(t,this.size,4);n.uniform4fv(this.addr,e)}function pg(n,t){const e=vo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function mg(n,t){const e=vo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function gg(n,t){const e=vo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vg(n,t){n.uniform1iv(this.addr,t)}function xg(n,t){n.uniform2iv(this.addr,t)}function Mg(n,t){n.uniform3iv(this.addr,t)}function _g(n,t){n.uniform4iv(this.addr,t)}function yg(n,t){n.uniform1uiv(this.addr,t)}function bg(n,t){n.uniform2uiv(this.addr,t)}function wg(n,t){n.uniform3uiv(this.addr,t)}function Sg(n,t){n.uniform4uiv(this.addr,t)}function Eg(n,t,e){const i=this.cache,s=t.length,o=sa(e,s);on(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Xh,o[r])}function Ag(n,t,e){const i=this.cache,s=t.length,o=sa(e,s);on(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||jh,o[r])}function Tg(n,t,e){const i=this.cache,s=t.length,o=sa(e,s);on(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||$h,o[r])}function Cg(n,t,e){const i=this.cache,s=t.length,o=sa(e,s);on(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Yh,o[r])}function Rg(n){switch(n){case 5126:return ug;case 35664:return hg;case 35665:return fg;case 35666:return dg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return Mg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return bg;case 36295:return wg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Pg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lg(e.type)}}class Lg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rg(e.type)}}class Dg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function Au(n,t){n.seq.push(t),n.map[t.id]=t}function Ig(n,t,e){const i=n.name,s=i.length;for(qa.lastIndex=0;;){const o=qa.exec(i),r=qa.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Au(e,l===void 0?new Pg(a,n,t):new Lg(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Dg(a),Au(e,f)),e=f}}}class kr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Ig(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Tu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ug=37297;let zg=0;function Fg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Cu=new Me;function Ng(n){De._getMatrix(Cu,De.workingColorSpace,n);const t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Xr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ru(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Fg(n.getShaderSource(t),a)}else return o}function Og(n,t){const e=Ng(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kg(n,t){let e;switch(t){case Gf:e="Linear";break;case Wf:e="Reinhard";break;case qf:e="Cineon";break;case dh:e="ACESFilmic";break;case Yf:e="AgX";break;case jf:e="Neutral";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pr=new q;function Bg(){De.getLuminanceCoefficients(Pr);const n=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function Vg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Lo(n){return n!==""}function Pu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(n){return n.replace(Wg,Xg)}const qg=new Map;function Xg(n,t){let e=ve[t];if(e===void 0){const i=qg.get(t);if(i!==void 0)e=ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}const Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(n){return n.replace(Yg,jg)}function jg(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Iu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function $g(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Kg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case io:case so:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===so&&(t="ENVMAP_MODE_REFRACTION"),t}function Jg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fh:t="ENVMAP_BLENDING_MULTIPLY";break;case Hf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function tv(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=$g(e),l=Kg(e),h=Zg(e),f=Jg(e),p=Qg(e),u=Hg(e),g=Vg(o),v=s.createProgram();let d,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lo).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(d=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ve.tonemapping_pars_fragment:"",e.toneMapping!==Yi?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),r=qc(r),r=Pu(r,e),r=Lu(r,e),a=qc(a),a=Pu(a,e),a=Lu(a,e),r=Du(r),a=Du(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=_+d+r,b=_+m+a,w=Tu(s,s.VERTEX_SHADER,M),S=Tu(s,s.FRAGMENT_SHADER,b);s.attachShader(v,w),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(A){if(n.debug.checkShaderErrors){const C=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(S)||"",L=C.trim(),z=P.trim(),D=F.trim();let U=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,S);else{const Y=Ru(s,w,"vertex"),et=Ru(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+Y+`
`+et)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(z===""||D==="")&&(V=!1);V&&(A.diagnostics={runnable:U,programLog:L,vertexShader:{log:z,prefix:d},fragmentShader:{log:D,prefix:m}})}s.deleteShader(w),s.deleteShader(S),E=new kr(s,v),x=Gg(s,v)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Ug)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}let ev=0;class nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new iv(t),e.set(t,i)),i}}class iv{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}}function sv(n,t,e,i,s,o,r){const a=new Ah,c=new nv,l=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,A,C,P){const F=C.fog,L=P.geometry,z=x.isMeshStandardMaterial?C.environment:null,D=(x.isMeshStandardMaterial?e:t).get(x.envMap||z),U=D&&D.mapping===na?D.image.height:null,V=g[x.type];x.precision!==null&&(u=s.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,et=Y!==void 0?Y.length:0;let ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let vt,Mt,Q,k;if(V){const be=hi[V];vt=be.vertexShader,Mt=be.fragmentShader}else vt=x.vertexShader,Mt=x.fragmentShader,c.update(x),Q=c.getVertexShaderID(x),k=c.getFragmentShaderID(x);const K=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),nt=P.isInstancedMesh===!0,tt=P.isBatchedMesh===!0,ht=!!x.map,Et=!!x.matcap,H=!!D,O=!!x.aoMap,G=!!x.lightMap,W=!!x.bumpMap,j=!!x.normalMap,lt=!!x.displacementMap,it=!!x.emissiveMap,ft=!!x.metalnessMap,St=!!x.roughnessMap,yt=x.anisotropy>0,N=x.clearcoat>0,R=x.dispersion>0,X=x.iridescence>0,Z=x.sheen>0,rt=x.transmission>0,ct=yt&&!!x.anisotropyMap,Wt=N&&!!x.clearcoatMap,At=N&&!!x.clearcoatNormalMap,mt=N&&!!x.clearcoatRoughnessMap,Ut=X&&!!x.iridescenceMap,bt=X&&!!x.iridescenceThicknessMap,kt=Z&&!!x.sheenColorMap,ie=Z&&!!x.sheenRoughnessMap,Qt=!!x.specularMap,Gt=!!x.specularColorMap,ce=!!x.specularIntensityMap,B=rt&&!!x.transmissionMap,Nt=rt&&!!x.thicknessMap,qt=!!x.gradientMap,$t=!!x.alphaMap,It=x.alphaTest>0,Tt=!!x.alphaHash,te=!!x.extensions;let pe=Yi;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(pe=n.toneMapping);const Le={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:Mt,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:k,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:tt,batchingColor:tt&&P._colorsTexture!==null,instancing:nt,instancingColor:nt&&P.instanceColor!==null,instancingMorph:nt&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:oo,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:Et,envMap:H,envMapMode:H&&D.mapping,envMapCubeUVHeight:U,aoMap:O,lightMap:G,bumpMap:W,normalMap:j,displacementMap:p&&lt,emissiveMap:it,normalMapObjectSpace:j&&x.normalMapType===Jf,normalMapTangentSpace:j&&x.normalMapType===yh,metalnessMap:ft,roughnessMap:St,anisotropy:yt,anisotropyMap:ct,clearcoat:N,clearcoatMap:Wt,clearcoatNormalMap:At,clearcoatRoughnessMap:mt,dispersion:R,iridescence:X,iridescenceMap:Ut,iridescenceThicknessMap:bt,sheen:Z,sheenColorMap:kt,sheenRoughnessMap:ie,specularMap:Qt,specularColorMap:Gt,specularIntensityMap:ce,transmission:rt,transmissionMap:B,thicknessMap:Nt,gradientMap:qt,opaque:x.transparent===!1&&x.blending===Zs&&x.alphaToCoverage===!1,alphaMap:$t,alphaTest:It,alphaHash:Tt,combine:x.combine,mapUv:ht&&v(x.map.channel),aoMapUv:O&&v(x.aoMap.channel),lightMapUv:G&&v(x.lightMap.channel),bumpMapUv:W&&v(x.bumpMap.channel),normalMapUv:j&&v(x.normalMap.channel),displacementMapUv:lt&&v(x.displacementMap.channel),emissiveMapUv:it&&v(x.emissiveMap.channel),metalnessMapUv:ft&&v(x.metalnessMap.channel),roughnessMapUv:St&&v(x.roughnessMap.channel),anisotropyMapUv:ct&&v(x.anisotropyMap.channel),clearcoatMapUv:Wt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:At&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(x.sheenRoughnessMap.channel),specularMapUv:Qt&&v(x.specularMap.channel),specularColorMapUv:Gt&&v(x.specularColorMap.channel),specularIntensityMapUv:ce&&v(x.specularIntensityMap.channel),transmissionMapUv:B&&v(x.transmissionMap.channel),thicknessMapUv:Nt&&v(x.thicknessMap.channel),alphaMapUv:$t&&v(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(j||yt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(ht||$t),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:P.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&De.getTransfer(x.map.colorSpace)===Ne,decodeVideoTextureEmissive:it&&x.emissiveMap.isVideoTexture===!0&&De.getTransfer(x.emissiveMap.colorSpace)===Ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fe,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function m(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(_(y,x),M(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function _(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function M(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function b(x){const y=g[x.type];let A;if(y){const C=hi[y];A=mo.clone(C.uniforms)}else A=x.uniforms;return A}function w(x,y){let A;for(let C=0,P=h.length;C<P;C++){const F=h[C];if(F.cacheKey===y){A=F,++A.usedTimes;break}}return A===void 0&&(A=new tv(n,y,x,o),h.push(A)),A}function S(x){if(--x.usedTimes===0){const y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function T(x){c.remove(x)}function E(){c.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:b,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:E}}function ov(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function rv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Uu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zu(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(f,p,u,g,v,d){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:d},n[t]=m):(m.id=f.id,m.object=f,m.geometry=p,m.material=u,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=v,m.group=d),t++,m}function a(f,p,u,g,v,d){const m=r(f,p,u,g,v,d);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,p,u,g,v,d){const m=r(f,p,u,g,v,d);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,p){e.length>1&&e.sort(f||rv),i.length>1&&i.sort(p||Uu),s.length>1&&s.sort(p||Uu)}function h(){for(let f=t,p=n.length;f<p;f++){const u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function av(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new zu,n.set(i,[r])):s>=o.length?(r=new zu,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function cv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new zt};break;case"SpotLight":e={position:new q,direction:new q,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function lv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let uv=0;function hv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fv(n){const t=new cv,e=lv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);const s=new q,o=new Pe,r=new Pe;function a(l){let h=0,f=0,p=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let u=0,g=0,v=0,d=0,m=0,_=0,M=0,b=0,w=0,S=0,T=0;l.sort(hv);for(let x=0,y=l.length;x<y;x++){const A=l[x],C=A.color,P=A.intensity,F=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*P,f+=C.g*P,p+=C.b*P;else if(A.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(A.sh.coefficients[z],P);T++}else if(A.isDirectionalLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const D=A.shadow,U=e.get(A);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,i.directionalShadow[u]=U,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=A.shadow.matrix,_++}i.directional[u]=z,u++}else if(A.isSpotLight){const z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(C).multiplyScalar(P),z.distance=F,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,i.spot[v]=z;const D=A.shadow;if(A.map&&(i.spotLightMap[w]=A.map,w++,D.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[v]=D.matrix,A.castShadow){const U=e.get(A);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=L,b++}v++}else if(A.isRectAreaLight){const z=t.get(A);z.color.copy(C).multiplyScalar(P),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),i.rectArea[d]=z,d++}else if(A.isPointLight){const z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){const D=A.shadow,U=e.get(A);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,U.shadowCameraNear=D.camera.near,U.shadowCameraFar=D.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=A.shadow.matrix,M++}i.point[g]=z,g++}else if(A.isHemisphereLight){const z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(P),z.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[m]=z,m++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Kt.LTC_FLOAT_1,i.rectAreaLTC2=Kt.LTC_FLOAT_2):(i.rectAreaLTC1=Kt.LTC_HALF_1,i.rectAreaLTC2=Kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const E=i.hash;(E.directionalLength!==u||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==d||E.hemiLength!==m||E.numDirectionalShadows!==_||E.numPointShadows!==M||E.numSpotShadows!==b||E.numSpotMaps!==w||E.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=d,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=b+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=T,E.directionalLength=u,E.pointLength=g,E.spotLength=v,E.rectAreaLength=d,E.hemiLength=m,E.numDirectionalShadows=_,E.numPointShadows=M,E.numSpotShadows=b,E.numSpotMaps=w,E.numLightProbes=T,i.version=uv++)}function c(l,h){let f=0,p=0,u=0,g=0,v=0;const d=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const M=l[m];if(M.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),f++}else if(M.isSpotLight){const b=i.spot[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),u++}else if(M.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(d),r.identity(),o.copy(M.matrixWorld),o.premultiply(d),r.extractRotation(o),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const b=i.point[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(d),v++}}}return{setup:a,setupView:c,state:i}}function Fu(n){const t=new fv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function dv(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Fu(n),t.set(s,[a])):o>=r.length?(a=new Fu(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(n,t,e){let i=new hl;const s=new Dt,o=new Dt,r=new Ie,a=new zp({depthPacking:Zf}),c=new Fp,l={},h=e.maxTextureSize,f={[si]:sn,[sn]:si,[Fe]:Fe},p=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new xt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let m=this.type;this.render=function(S,T,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;const x=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Xi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const P=m!==Ei&&this.type===Ei,F=m===Ei&&this.type!==Ei;for(let L=0,z=S.length;L<z;L++){const D=S[L],U=D.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const V=U.getFrameExtents();if(s.multiply(V),o.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/V.x),s.x=o.x*V.x,U.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/V.y),s.y=o.y*V.y,U.mapSize.y=o.y)),U.map===null||P===!0||F===!0){const et=this.type!==Ei?{minFilter:An,magFilter:An}:{};U.map!==null&&U.map.dispose(),U.map=new Ri(s.x,s.y,et),U.map.texture.name=D.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const Y=U.getViewportCount();for(let et=0;et<Y;et++){const ot=U.getViewport(et);r.set(o.x*ot.x,o.y*ot.y,o.x*ot.z,o.y*ot.w),C.viewport(r),U.updateMatrices(D,et),i=U.getFrustum(),b(T,E,U.camera,D,this.type)}U.isPointLightShadow!==!0&&this.type===Ei&&_(U,E),U.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(x,y,A)};function _(S,T){const E=t.update(v);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ri(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,E,p,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,E,u,v,null)}function M(S,T,E,x){let y=null;const A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)y=A;else if(y=E.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const C=y.uuid,P=T.uuid;let F=l[C];F===void 0&&(F={},l[C]=F);let L=F[P];L===void 0&&(L=y.clone(),F[P]=L,T.addEventListener("dispose",w)),y=L}if(y.visible=T.visible,y.wireframe=T.wireframe,x===Ei?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const C=n.properties.get(y);C.light=E}return y}function b(S,T,E,x,y){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Ei)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);const P=t.update(S),F=S.material;if(Array.isArray(F)){const L=P.groups;for(let z=0,D=L.length;z<D;z++){const U=L[z],V=F[U.materialIndex];if(V&&V.visible){const Y=M(S,V,x,y);S.onBeforeShadow(n,S,T,E,P,Y,U),n.renderBufferDirect(E,null,P,Y,S,U),S.onAfterShadow(n,S,T,E,P,Y,U)}}}else if(F.visible){const L=M(S,F,x,y);S.onBeforeShadow(n,S,T,E,P,L,null),n.renderBufferDirect(E,null,P,L,S,null),S.onAfterShadow(n,S,T,E,P,L,null)}}const C=S.children;for(let P=0,F=C.length;P<F;P++)b(C[P],T,E,x,y)}function w(S){S.target.removeEventListener("dispose",w);for(const E in l){const x=l[E],y=S.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}const vv={[nc]:ic,[sc]:ac,[oc]:cc,[no]:rc,[ic]:nc,[ac]:sc,[cc]:oc,[rc]:no};function xv(n,t){function e(){let B=!1;const Nt=new Ie;let qt=null;const $t=new Ie(0,0,0,0);return{setMask:function(It){qt!==It&&!B&&(n.colorMask(It,It,It,It),qt=It)},setLocked:function(It){B=It},setClear:function(It,Tt,te,pe,Le){Le===!0&&(It*=pe,Tt*=pe,te*=pe),Nt.set(It,Tt,te,pe),$t.equals(Nt)===!1&&(n.clearColor(It,Tt,te,pe),$t.copy(Nt))},reset:function(){B=!1,qt=null,$t.set(-1,0,0,0)}}}function i(){let B=!1,Nt=!1,qt=null,$t=null,It=null;return{setReversed:function(Tt){if(Nt!==Tt){const te=t.get("EXT_clip_control");Tt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Nt=Tt;const pe=It;It=null,this.setClear(pe)}},getReversed:function(){return Nt},setTest:function(Tt){Tt?K(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(Tt){qt!==Tt&&!B&&(n.depthMask(Tt),qt=Tt)},setFunc:function(Tt){if(Nt&&(Tt=vv[Tt]),$t!==Tt){switch(Tt){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case sc:n.depthFunc(n.LESS);break;case no:n.depthFunc(n.LEQUAL);break;case oc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case cc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$t=Tt}},setLocked:function(Tt){B=Tt},setClear:function(Tt){It!==Tt&&(Nt&&(Tt=1-Tt),n.clearDepth(Tt),It=Tt)},reset:function(){B=!1,qt=null,$t=null,It=null,Nt=!1}}}function s(){let B=!1,Nt=null,qt=null,$t=null,It=null,Tt=null,te=null,pe=null,Le=null;return{setTest:function(be){B||(be?K(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(be){Nt!==be&&!B&&(n.stencilMask(be),Nt=be)},setFunc:function(be,In,Tn){(qt!==be||$t!==In||It!==Tn)&&(n.stencilFunc(be,In,Tn),qt=be,$t=In,It=Tn)},setOp:function(be,In,Tn){(Tt!==be||te!==In||pe!==Tn)&&(n.stencilOp(be,In,Tn),Tt=be,te=In,pe=Tn)},setLocked:function(be){B=be},setClear:function(be){Le!==be&&(n.clearStencil(be),Le=be)},reset:function(){B=!1,Nt=null,qt=null,$t=null,It=null,Tt=null,te=null,pe=null,Le=null}}}const o=new e,r=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},p=new WeakMap,u=[],g=null,v=!1,d=null,m=null,_=null,M=null,b=null,w=null,S=null,T=new zt(0,0,0),E=0,x=!1,y=null,A=null,C=null,P=null,F=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,D=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=D>=1):U.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=D>=2);let V=null,Y={};const et=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),vt=new Ie().fromArray(et),Mt=new Ie().fromArray(ot);function Q(B,Nt,qt,$t){const It=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(B,Tt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<qt;te++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,$t,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(Nt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Tt}const k={};k[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),K(n.DEPTH_TEST),r.setFunc(no),W(!1),j(Il),K(n.CULL_FACE),O(Xi);function K(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function J(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function nt(B,Nt){return f[B]!==Nt?(n.bindFramebuffer(B,Nt),f[B]=Nt,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Nt),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function tt(B,Nt){let qt=u,$t=!1;if(B){qt=p.get(Nt),qt===void 0&&(qt=[],p.set(Nt,qt));const It=B.textures;if(qt.length!==It.length||qt[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,te=It.length;Tt<te;Tt++)qt[Tt]=n.COLOR_ATTACHMENT0+Tt;qt.length=It.length,$t=!0}}else qt[0]!==n.BACK&&(qt[0]=n.BACK,$t=!0);$t&&n.drawBuffers(qt)}function ht(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const Et={[ps]:n.FUNC_ADD,[Sf]:n.FUNC_SUBTRACT,[Ef]:n.FUNC_REVERSE_SUBTRACT};Et[Af]=n.MIN,Et[Tf]=n.MAX;const H={[Cf]:n.ZERO,[Rf]:n.ONE,[Pf]:n.SRC_COLOR,[tc]:n.SRC_ALPHA,[Ff]:n.SRC_ALPHA_SATURATE,[Uf]:n.DST_COLOR,[Df]:n.DST_ALPHA,[Lf]:n.ONE_MINUS_SRC_COLOR,[ec]:n.ONE_MINUS_SRC_ALPHA,[zf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Nf]:n.CONSTANT_COLOR,[Of]:n.ONE_MINUS_CONSTANT_COLOR,[kf]:n.CONSTANT_ALPHA,[Bf]:n.ONE_MINUS_CONSTANT_ALPHA};function O(B,Nt,qt,$t,It,Tt,te,pe,Le,be){if(B===Xi){v===!0&&(J(n.BLEND),v=!1);return}if(v===!1&&(K(n.BLEND),v=!0),B!==wf){if(B!==d||be!==x){if((m!==ps||b!==ps)&&(n.blendEquation(n.FUNC_ADD),m=ps,b=ps),be)switch(B){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFunc(n.ONE,n.ONE);break;case Ul:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,M=null,w=null,S=null,T.set(0,0,0),E=0,d=B,x=be}return}It=It||Nt,Tt=Tt||qt,te=te||$t,(Nt!==m||It!==b)&&(n.blendEquationSeparate(Et[Nt],Et[It]),m=Nt,b=It),(qt!==_||$t!==M||Tt!==w||te!==S)&&(n.blendFuncSeparate(H[qt],H[$t],H[Tt],H[te]),_=qt,M=$t,w=Tt,S=te),(pe.equals(T)===!1||Le!==E)&&(n.blendColor(pe.r,pe.g,pe.b,Le),T.copy(pe),E=Le),d=B,x=!1}function G(B,Nt){B.side===Fe?J(n.CULL_FACE):K(n.CULL_FACE);let qt=B.side===sn;Nt&&(qt=!qt),W(qt),B.blending===Zs&&B.transparent===!1?O(Xi):O(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const $t=B.stencilWrite;a.setTest($t),$t&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),it(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function W(B){y!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),y=B)}function j(B){B!==yf?(K(n.CULL_FACE),B!==A&&(B===Il?n.cullFace(n.BACK):B===bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),A=B}function lt(B){B!==C&&(z&&n.lineWidth(B),C=B)}function it(B,Nt,qt){B?(K(n.POLYGON_OFFSET_FILL),(P!==Nt||F!==qt)&&(n.polygonOffset(Nt,qt),P=Nt,F=qt)):J(n.POLYGON_OFFSET_FILL)}function ft(B){B?K(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function St(B){B===void 0&&(B=n.TEXTURE0+L-1),V!==B&&(n.activeTexture(B),V=B)}function yt(B,Nt,qt){qt===void 0&&(V===null?qt=n.TEXTURE0+L-1:qt=V);let $t=Y[qt];$t===void 0&&($t={type:void 0,texture:void 0},Y[qt]=$t),($t.type!==B||$t.texture!==Nt)&&(V!==qt&&(n.activeTexture(qt),V=qt),n.bindTexture(B,Nt||k[B]),$t.type=B,$t.texture=Nt)}function N(){const B=Y[V];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function bt(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(B){vt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),vt.copy(B))}function ie(B){Mt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Mt.copy(B))}function Qt(B,Nt){let qt=l.get(Nt);qt===void 0&&(qt=new WeakMap,l.set(Nt,qt));let $t=qt.get(B);$t===void 0&&($t=n.getUniformBlockIndex(Nt,B.name),qt.set(B,$t))}function Gt(B,Nt){const $t=l.get(Nt).get(B);c.get(Nt)!==$t&&(n.uniformBlockBinding(Nt,$t,B.__bindingPointIndex),c.set(Nt,$t))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,Y={},f={},p=new WeakMap,u=[],g=null,v=!1,d=null,m=null,_=null,M=null,b=null,w=null,S=null,T=new zt(0,0,0),E=0,x=!1,y=null,A=null,C=null,P=null,F=null,vt.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:K,disable:J,bindFramebuffer:nt,drawBuffers:tt,useProgram:ht,setBlending:O,setMaterial:G,setFlipSided:W,setCullFace:j,setLineWidth:lt,setPolygonOffset:it,setScissorTest:ft,activeTexture:St,bindTexture:yt,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:X,texImage2D:Ut,texImage3D:bt,updateUBOMapping:Qt,uniformBlockBinding:Gt,texStorage2D:At,texStorage3D:mt,texSubImage2D:Z,texSubImage3D:rt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Wt,scissor:kt,viewport:ie,reset:ce}}function Mv(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap;let f;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return u?new OffscreenCanvas(N,R):Go("canvas")}function v(N,R,X){let Z=1;const rt=yt(N);if((rt.width>X||rt.height>X)&&(Z=X/Math.max(rt.width,rt.height)),Z<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ct=Math.floor(Z*rt.width),Wt=Math.floor(Z*rt.height);f===void 0&&(f=g(ct,Wt));const At=R?g(ct,Wt):f;return At.width=ct,At.height=Wt,At.getContext("2d").drawImage(N,0,0,ct,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+ct+"x"+Wt+")."),At}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function d(N){return N.generateMipmaps}function m(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(N,R,X,Z,rt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ct=R;if(R===n.RED&&(X===n.FLOAT&&(ct=n.R32F),X===n.HALF_FLOAT&&(ct=n.R16F),X===n.UNSIGNED_BYTE&&(ct=n.R8)),R===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.R8UI),X===n.UNSIGNED_SHORT&&(ct=n.R16UI),X===n.UNSIGNED_INT&&(ct=n.R32UI),X===n.BYTE&&(ct=n.R8I),X===n.SHORT&&(ct=n.R16I),X===n.INT&&(ct=n.R32I)),R===n.RG&&(X===n.FLOAT&&(ct=n.RG32F),X===n.HALF_FLOAT&&(ct=n.RG16F),X===n.UNSIGNED_BYTE&&(ct=n.RG8)),R===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.RG8UI),X===n.UNSIGNED_SHORT&&(ct=n.RG16UI),X===n.UNSIGNED_INT&&(ct=n.RG32UI),X===n.BYTE&&(ct=n.RG8I),X===n.SHORT&&(ct=n.RG16I),X===n.INT&&(ct=n.RG32I)),R===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),X===n.UNSIGNED_INT&&(ct=n.RGB32UI),X===n.BYTE&&(ct=n.RGB8I),X===n.SHORT&&(ct=n.RGB16I),X===n.INT&&(ct=n.RGB32I)),R===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),X===n.UNSIGNED_INT&&(ct=n.RGBA32UI),X===n.BYTE&&(ct=n.RGBA8I),X===n.SHORT&&(ct=n.RGBA16I),X===n.INT&&(ct=n.RGBA32I)),R===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),R===n.RGBA){const Wt=rt?Xr:De.getTransfer(Z);X===n.FLOAT&&(ct=n.RGBA32F),X===n.HALF_FLOAT&&(ct=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ct=Wt===Ne?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function b(N,R){let X;return N?R===null||R===_s||R===ko?X=n.DEPTH24_STENCIL8:R===Bn?X=n.DEPTH32F_STENCIL8:R===Oo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===_s||R===ko?X=n.DEPTH_COMPONENT24:R===Bn?X=n.DEPTH_COMPONENT32F:R===Oo&&(X=n.DEPTH_COMPONENT16),X}function w(N,R){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==An&&N.minFilter!==Je?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function S(N){const R=N.target;R.removeEventListener("dispose",S),E(R),R.isVideoTexture&&h.delete(R)}function T(N){const R=N.target;R.removeEventListener("dispose",T),y(R)}function E(N){const R=i.get(N);if(R.__webglInit===void 0)return;const X=N.source,Z=p.get(X);if(Z){const rt=Z[R.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&x(N),Object.keys(Z).length===0&&p.delete(X)}i.remove(N)}function x(N){const R=i.get(N);n.deleteTexture(R.__webglTexture);const X=N.source,Z=p.get(X);delete Z[R.__cacheKey],r.memory.textures--}function y(N){const R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(R.__webglFramebuffer[Z]))for(let rt=0;rt<R.__webglFramebuffer[Z].length;rt++)n.deleteFramebuffer(R.__webglFramebuffer[Z][rt]);else n.deleteFramebuffer(R.__webglFramebuffer[Z]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[Z])}else{if(Array.isArray(R.__webglFramebuffer))for(let Z=0;Z<R.__webglFramebuffer.length;Z++)n.deleteFramebuffer(R.__webglFramebuffer[Z]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Z=0;Z<R.__webglColorRenderbuffer.length;Z++)R.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[Z]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const X=N.textures;for(let Z=0,rt=X.length;Z<rt;Z++){const ct=i.get(X[Z]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),r.memory.textures--),i.remove(X[Z])}i.remove(N)}let A=0;function C(){A=0}function P(){const N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function F(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function L(N,R){const X=i.get(N);if(N.isVideoTexture&&ft(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){const Z=N.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(X,N,R);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+R)}function z(N,R){const X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){k(X,N,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+R)}function D(N,R){const X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){k(X,N,R);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+R)}function U(N,R){const X=i.get(N);if(N.version>0&&X.__version!==N.version){K(X,N,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+R)}const V={[Pn]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[hc]:n.MIRRORED_REPEAT},Y={[An]:n.NEAREST,[$f]:n.NEAREST_MIPMAP_NEAREST,[sr]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[fa]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},et={[Qf]:n.NEVER,[od]:n.ALWAYS,[td]:n.LESS,[bh]:n.LEQUAL,[ed]:n.EQUAL,[sd]:n.GEQUAL,[nd]:n.GREATER,[id]:n.NOTEQUAL};function ot(N,R){if(R.type===Bn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Je||R.magFilter===fa||R.magFilter===sr||R.magFilter===jn||R.minFilter===Je||R.minFilter===fa||R.minFilter===sr||R.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,V[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,V[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,V[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Y[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Y[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,et[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===An||R.minFilter!==sr&&R.minFilter!==jn||R.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function vt(N,R){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",S));const Z=R.source;let rt=p.get(Z);rt===void 0&&(rt={},p.set(Z,rt));const ct=F(R);if(ct!==N.__cacheKey){rt[ct]===void 0&&(rt[ct]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,X=!0),rt[ct].usedTimes++;const Wt=rt[N.__cacheKey];Wt!==void 0&&(rt[N.__cacheKey].usedTimes--,Wt.usedTimes===0&&x(R)),N.__cacheKey=ct,N.__webglTexture=rt[ct].texture}return X}function Mt(N,R,X){return Math.floor(Math.floor(N/X)/R)}function Q(N,R,X,Z){const ct=N.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,X,Z,R.data);else{ct.sort((bt,kt)=>bt.start-kt.start);let Wt=0;for(let bt=1;bt<ct.length;bt++){const kt=ct[Wt],ie=ct[bt],Qt=kt.start+kt.count,Gt=Mt(ie.start,R.width,4),ce=Mt(kt.start,R.width,4);ie.start<=Qt+1&&Gt===ce&&Mt(ie.start+ie.count-1,R.width,4)===Gt?kt.count=Math.max(kt.count,ie.start+ie.count-kt.start):(++Wt,ct[Wt]=ie)}ct.length=Wt+1;const At=n.getParameter(n.UNPACK_ROW_LENGTH),mt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ut=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let bt=0,kt=ct.length;bt<kt;bt++){const ie=ct[bt],Qt=Math.floor(ie.start/4),Gt=Math.ceil(ie.count/4),ce=Qt%R.width,B=Math.floor(Qt/R.width),Nt=Gt,qt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,ce,B,Nt,qt,X,Z,R.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,At),n.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function k(N,R,X){let Z=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Z=n.TEXTURE_3D);const rt=vt(N,R),ct=R.source;e.bindTexture(Z,N.__webglTexture,n.TEXTURE0+X);const Wt=i.get(ct);if(ct.version!==Wt.__version||rt===!0){e.activeTexture(n.TEXTURE0+X);const At=De.getPrimaries(De.workingColorSpace),mt=R.colorSpace===Bi?null:De.getPrimaries(R.colorSpace),Ut=R.colorSpace===Bi||At===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let bt=v(R.image,!1,s.maxTextureSize);bt=St(R,bt);const kt=o.convert(R.format,R.colorSpace),ie=o.convert(R.type);let Qt=M(R.internalFormat,kt,ie,R.colorSpace,R.isVideoTexture);ot(Z,R);let Gt;const ce=R.mipmaps,B=R.isVideoTexture!==!0,Nt=Wt.__version===void 0||rt===!0,qt=ct.dataReady,$t=w(R,bt);if(R.isDepthTexture)Qt=b(R.format===Ho,R.type),Nt&&(B?e.texStorage2D(n.TEXTURE_2D,1,Qt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,Qt,bt.width,bt.height,0,kt,ie,null));else if(R.isDataTexture)if(ce.length>0){B&&Nt&&e.texStorage2D(n.TEXTURE_2D,$t,Qt,ce[0].width,ce[0].height);for(let It=0,Tt=ce.length;It<Tt;It++)Gt=ce[It],B?qt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,Gt.width,Gt.height,kt,ie,Gt.data):e.texImage2D(n.TEXTURE_2D,It,Qt,Gt.width,Gt.height,0,kt,ie,Gt.data);R.generateMipmaps=!1}else B?(Nt&&e.texStorage2D(n.TEXTURE_2D,$t,Qt,bt.width,bt.height),qt&&Q(R,bt,kt,ie)):e.texImage2D(n.TEXTURE_2D,0,Qt,bt.width,bt.height,0,kt,ie,bt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){B&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,Qt,ce[0].width,ce[0].height,bt.depth);for(let It=0,Tt=ce.length;It<Tt;It++)if(Gt=ce[It],R.format!==pn)if(kt!==null)if(B){if(qt)if(R.layerUpdates.size>0){const te=fu(Gt.width,Gt.height,R.format,R.type);for(const pe of R.layerUpdates){const Le=Gt.data.subarray(pe*te/Gt.data.BYTES_PER_ELEMENT,(pe+1)*te/Gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,pe,Gt.width,Gt.height,1,kt,Le)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,Gt.width,Gt.height,bt.depth,kt,Gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,It,Qt,Gt.width,Gt.height,bt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,Gt.width,Gt.height,bt.depth,kt,ie,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,It,Qt,Gt.width,Gt.height,bt.depth,0,kt,ie,Gt.data)}else{B&&Nt&&e.texStorage2D(n.TEXTURE_2D,$t,Qt,ce[0].width,ce[0].height);for(let It=0,Tt=ce.length;It<Tt;It++)Gt=ce[It],R.format!==pn?kt!==null?B?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,It,0,0,Gt.width,Gt.height,kt,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,It,Qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?qt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,Gt.width,Gt.height,kt,ie,Gt.data):e.texImage2D(n.TEXTURE_2D,It,Qt,Gt.width,Gt.height,0,kt,ie,Gt.data)}else if(R.isDataArrayTexture)if(B){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,Qt,bt.width,bt.height,bt.depth),qt)if(R.layerUpdates.size>0){const It=fu(bt.width,bt.height,R.format,R.type);for(const Tt of R.layerUpdates){const te=bt.data.subarray(Tt*It/bt.data.BYTES_PER_ELEMENT,(Tt+1)*It/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Tt,bt.width,bt.height,1,kt,ie,te)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,kt,ie,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Qt,bt.width,bt.height,bt.depth,0,kt,ie,bt.data);else if(R.isData3DTexture)B?(Nt&&e.texStorage3D(n.TEXTURE_3D,$t,Qt,bt.width,bt.height,bt.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,kt,ie,bt.data)):e.texImage3D(n.TEXTURE_3D,0,Qt,bt.width,bt.height,bt.depth,0,kt,ie,bt.data);else if(R.isFramebufferTexture){if(Nt)if(B)e.texStorage2D(n.TEXTURE_2D,$t,Qt,bt.width,bt.height);else{let It=bt.width,Tt=bt.height;for(let te=0;te<$t;te++)e.texImage2D(n.TEXTURE_2D,te,Qt,It,Tt,0,kt,ie,null),It>>=1,Tt>>=1}}else if(ce.length>0){if(B&&Nt){const It=yt(ce[0]);e.texStorage2D(n.TEXTURE_2D,$t,Qt,It.width,It.height)}for(let It=0,Tt=ce.length;It<Tt;It++)Gt=ce[It],B?qt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,kt,ie,Gt):e.texImage2D(n.TEXTURE_2D,It,Qt,kt,ie,Gt);R.generateMipmaps=!1}else if(B){if(Nt){const It=yt(bt);e.texStorage2D(n.TEXTURE_2D,$t,Qt,It.width,It.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt,ie,bt)}else e.texImage2D(n.TEXTURE_2D,0,Qt,kt,ie,bt);d(R)&&m(Z),Wt.__version=ct.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function K(N,R,X){if(R.image.length!==6)return;const Z=vt(N,R),rt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);const ct=i.get(rt);if(rt.version!==ct.__version||Z===!0){e.activeTexture(n.TEXTURE0+X);const Wt=De.getPrimaries(De.workingColorSpace),At=R.colorSpace===Bi?null:De.getPrimaries(R.colorSpace),mt=R.colorSpace===Bi||Wt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Ut=R.isCompressedTexture||R.image[0].isCompressedTexture,bt=R.image[0]&&R.image[0].isDataTexture,kt=[];for(let Tt=0;Tt<6;Tt++)!Ut&&!bt?kt[Tt]=v(R.image[Tt],!0,s.maxCubemapSize):kt[Tt]=bt?R.image[Tt].image:R.image[Tt],kt[Tt]=St(R,kt[Tt]);const ie=kt[0],Qt=o.convert(R.format,R.colorSpace),Gt=o.convert(R.type),ce=M(R.internalFormat,Qt,Gt,R.colorSpace),B=R.isVideoTexture!==!0,Nt=ct.__version===void 0||Z===!0,qt=rt.dataReady;let $t=w(R,ie);ot(n.TEXTURE_CUBE_MAP,R);let It;if(Ut){B&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,ce,ie.width,ie.height);for(let Tt=0;Tt<6;Tt++){It=kt[Tt].mipmaps;for(let te=0;te<It.length;te++){const pe=It[te];R.format!==pn?Qt!==null?B?qt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,pe.width,pe.height,Qt,pe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,pe.width,pe.height,Qt,Gt,pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,ce,pe.width,pe.height,0,Qt,Gt,pe.data)}}}else{if(It=R.mipmaps,B&&Nt){It.length>0&&$t++;const Tt=yt(kt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,ce,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(bt){B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,kt[Tt].width,kt[Tt].height,Qt,Gt,kt[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ce,kt[Tt].width,kt[Tt].height,0,Qt,Gt,kt[Tt].data);for(let te=0;te<It.length;te++){const Le=It[te].image[Tt].image;B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,Le.width,Le.height,Qt,Gt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,ce,Le.width,Le.height,0,Qt,Gt,Le.data)}}else{B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Qt,Gt,kt[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ce,Qt,Gt,kt[Tt]);for(let te=0;te<It.length;te++){const pe=It[te];B?qt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,Qt,Gt,pe.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,ce,Qt,Gt,pe.image[Tt])}}}d(R)&&m(n.TEXTURE_CUBE_MAP),ct.__version=rt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function J(N,R,X,Z,rt,ct){const Wt=o.convert(X.format,X.colorSpace),At=o.convert(X.type),mt=M(X.internalFormat,Wt,At,X.colorSpace),Ut=i.get(R),bt=i.get(X);if(bt.__renderTarget=R,!Ut.__hasExternalTextures){const kt=Math.max(1,R.width>>ct),ie=Math.max(1,R.height>>ct);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,ct,mt,kt,ie,R.depth,0,Wt,At,null):e.texImage2D(rt,ct,mt,kt,ie,0,Wt,At,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),it(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,rt,bt.__webglTexture,0,lt(R)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,rt,bt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(N,R,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){const Z=R.depthTexture,rt=Z&&Z.isDepthTexture?Z.type:null,ct=b(R.stencilBuffer,rt),Wt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=lt(R);it(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,ct,R.width,R.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,ct,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ct,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,N)}else{const Z=R.textures;for(let rt=0;rt<Z.length;rt++){const ct=Z[rt],Wt=o.convert(ct.format,ct.colorSpace),At=o.convert(ct.type),mt=M(ct.internalFormat,Wt,At,ct.colorSpace),Ut=lt(R);X&&it(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,mt,R.width,R.height):it(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,mt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,mt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(R.depthTexture);Z.__renderTarget=R,(!Z.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),L(R.depthTexture,0);const rt=Z.__webglTexture,ct=lt(R);if(R.depthTexture.format===Bo)it(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(R.depthTexture.format===Ho)it(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ht(N){const R=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const Z=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Z){const rt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Z.removeEventListener("dispose",rt)};Z.addEventListener("dispose",rt),R.__depthDisposeCallback=rt}R.__boundDepthTexture=Z}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const Z=N.texture.mipmaps;Z&&Z.length>0?tt(R.__webglFramebuffer[0],N):tt(R.__webglFramebuffer,N)}else if(X){R.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Z]),R.__webglDepthbuffer[Z]===void 0)R.__webglDepthbuffer[Z]=n.createRenderbuffer(),nt(R.__webglDepthbuffer[Z],N,!1);else{const rt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=R.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,ct)}}else{const Z=N.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),nt(R.__webglDepthbuffer,N,!1);else{const rt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(N,R,X){const Z=i.get(N);R!==void 0&&J(Z.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ht(N)}function H(N){const R=N.texture,X=i.get(N),Z=i.get(R);N.addEventListener("dispose",T);const rt=N.textures,ct=N.isWebGLCubeRenderTarget===!0,Wt=rt.length>1;if(Wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=R.version,r.memory.textures++),ct){X.__webglFramebuffer=[];for(let At=0;At<6;At++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[At]=[];for(let mt=0;mt<R.mipmaps.length;mt++)X.__webglFramebuffer[At][mt]=n.createFramebuffer()}else X.__webglFramebuffer[At]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let At=0;At<R.mipmaps.length;At++)X.__webglFramebuffer[At]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let At=0,mt=rt.length;At<mt;At++){const Ut=i.get(rt[At]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),r.memory.textures++)}if(N.samples>0&&it(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let At=0;At<rt.length;At++){const mt=rt[At];X.__webglColorRenderbuffer[At]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[At]);const Ut=o.convert(mt.format,mt.colorSpace),bt=o.convert(mt.type),kt=M(mt.internalFormat,Ut,bt,mt.colorSpace,N.isXRRenderTarget===!0),ie=lt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,kt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,X.__webglColorRenderbuffer[At])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(X.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ot(n.TEXTURE_CUBE_MAP,R);for(let At=0;At<6;At++)if(R.mipmaps&&R.mipmaps.length>0)for(let mt=0;mt<R.mipmaps.length;mt++)J(X.__webglFramebuffer[At][mt],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,mt);else J(X.__webglFramebuffer[At],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);d(R)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let At=0,mt=rt.length;At<mt;At++){const Ut=rt[At],bt=i.get(Ut);let kt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(kt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(kt,bt.__webglTexture),ot(kt,Ut),J(X.__webglFramebuffer,N,Ut,n.COLOR_ATTACHMENT0+At,kt,0),d(Ut)&&m(kt)}e.unbindTexture()}else{let At=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(At=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,Z.__webglTexture),ot(At,R),R.mipmaps&&R.mipmaps.length>0)for(let mt=0;mt<R.mipmaps.length;mt++)J(X.__webglFramebuffer[mt],N,R,n.COLOR_ATTACHMENT0,At,mt);else J(X.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,At,0);d(R)&&m(At),e.unbindTexture()}N.depthBuffer&&ht(N)}function O(N){const R=N.textures;for(let X=0,Z=R.length;X<Z;X++){const rt=R[X];if(d(rt)){const ct=_(N),Wt=i.get(rt).__webglTexture;e.bindTexture(ct,Wt),m(ct),e.unbindTexture()}}}const G=[],W=[];function j(N){if(N.samples>0){if(it(N)===!1){const R=N.textures,X=N.width,Z=N.height;let rt=n.COLOR_BUFFER_BIT;const ct=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(N),At=R.length>1;if(At)for(let Ut=0;Ut<R.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);const mt=N.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ut=0;Ut<R.length;Ut++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),At){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ut]);const bt=i.get(R[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,X,Z,0,0,X,Z,rt,n.NEAREST),c===!0&&(G.length=0,W.length=0,G.push(n.COLOR_ATTACHMENT0+Ut),N.depthBuffer&&N.resolveDepthBuffer===!1&&(G.push(ct),W.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),At)for(let Ut=0;Ut<R.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ut]);const bt=i.get(R[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function lt(N){return Math.min(s.maxSamples,N.samples)}function it(N){const R=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ft(N){const R=r.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function St(N,R){const X=N.colorSpace,Z=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==oo&&X!==Bi&&(De.getTransfer(X)===Ne?(Z!==pn||rt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=D,this.setTextureCube=U,this.rebindTextures=Et,this.setupRenderTarget=H,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=J,this.useMultisampledRTT=it}function _v(n,t){function e(i,s=Bi){let o;const r=De.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===el)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Oo)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===Mh)return n.ALPHA;if(i===_h)return n.RGB;if(i===pn)return n.RGBA;if(i===Bo)return n.DEPTH_COMPONENT;if(i===Ho)return n.DEPTH_STENCIL;if(i===Ss)return n.RED;if(i===il)return n.RED_INTEGER;if(i===sl)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===rl)return n.RGBA_INTEGER;if(i===zr||i===Fr||i===Nr||i===Or)if(r===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===zr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===zr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===vc||i===xc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===gc||i===vc)return r===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===xc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===_c||i===yc||i===bc||i===wc||i===Sc||i===Ec||i===Ac||i===Tc||i===Cc||i===Rc||i===Pc||i===Lc||i===Dc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Mc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Uc||i===zc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Ic)return r===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Nc||i===Oc||i===kc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Fc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`;class wv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Ih(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ge({vertexShader:yv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sv extends fo{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,g=null;const v=typeof XRWebGLBinding<"u",d=new wv,m={},_=e.getContextAttributes();let M=null,b=null;const w=[],S=[],T=new Dt;let E=null;const x=new On;x.viewport=new Ie;const y=new On;y.viewport=new Ie;const A=[x,y],C=new qp;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=w[k];return K===void 0&&(K=new Ia,w[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=w[k];return K===void 0&&(K=new Ia,w[k]=K),K.getGripSpace()},this.getHand=function(k){let K=w[k];return K===void 0&&(K=new Ia,w[k]=K),K.getHandSpace()};function L(k){const K=S.indexOf(k.inputSource);if(K===-1)return;const J=w[K];J!==void 0&&(J.update(k.inputSource,k.frame,l||r),J.dispatchEvent({type:k.type,data:k.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",D);for(let k=0;k<w.length;k++){const K=S[k];K!==null&&(S[k]=null,w[k].disconnect(K))}P=null,F=null,d.reset();for(const k in m)delete m[k];t.setRenderTarget(M),u=null,p=null,f=null,s=null,b=null,Q.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,nt=null,tt=null;_.depth&&(tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=_.stencil?Ho:Bo,nt=_.stencil?ko:_s);const ht={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(ht),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Ri(p.textureWidth,p.textureHeight,{format:pn,type:di,depthTexture:new Dh(p.textureWidth,p.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const J={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Ri(u.framebufferWidth,u.framebufferHeight,{format:pn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function D(k){for(let K=0;K<k.removed.length;K++){const J=k.removed[K],nt=S.indexOf(J);nt>=0&&(S[nt]=null,w[nt].disconnect(J))}for(let K=0;K<k.added.length;K++){const J=k.added[K];let nt=S.indexOf(J);if(nt===-1){for(let ht=0;ht<w.length;ht++)if(ht>=S.length){S.push(J),nt=ht;break}else if(S[ht]===null){S[ht]=J,nt=ht;break}if(nt===-1)break}const tt=w[nt];tt&&tt.connect(J)}}const U=new q,V=new q;function Y(k,K,J){U.setFromMatrixPosition(K.matrixWorld),V.setFromMatrixPosition(J.matrixWorld);const nt=U.distanceTo(V),tt=K.projectionMatrix.elements,ht=J.projectionMatrix.elements,Et=tt[14]/(tt[10]-1),H=tt[14]/(tt[10]+1),O=(tt[9]+1)/tt[5],G=(tt[9]-1)/tt[5],W=(tt[8]-1)/tt[0],j=(ht[8]+1)/ht[0],lt=Et*W,it=Et*j,ft=nt/(-W+j),St=ft*-W;if(K.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(St),k.translateZ(ft),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),tt[10]===-1)k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const yt=Et+ft,N=H+ft,R=lt-St,X=it+(nt-St),Z=O*H/N*yt,rt=G*H/N*yt;k.projectionMatrix.makePerspective(R,X,Z,rt,yt,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function et(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,J=k.far;d.texture!==null&&(d.depthNear>0&&(K=d.depthNear),d.depthFar>0&&(J=d.depthFar)),C.near=y.near=x.near=K,C.far=y.far=x.far=J,(P!==C.near||F!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,F=C.far),C.layers.mask=k.layers.mask|6,x.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;const nt=k.parent,tt=C.cameras;et(C,nt);for(let ht=0;ht<tt.length;ht++)et(tt[ht],nt);tt.length===2?Y(C,x,y):C.projectionMatrix.copy(x.projectionMatrix),ot(k,C,nt)};function ot(k,K,J){J===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(J.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Vo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(k){c=k,p!==null&&(p.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(C)},this.getCameraTexture=function(k){return m[k]};let vt=null;function Mt(k,K){if(h=K.getViewerPose(l||r),g=K,h!==null){const J=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let nt=!1;J.length!==C.cameras.length&&(C.cameras.length=0,nt=!0);for(let H=0;H<J.length;H++){const O=J[H];let G=null;if(u!==null)G=u.getViewport(O);else{const j=f.getViewSubImage(p,O);G=j.viewport,H===0&&(t.setRenderTargetTextures(b,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(b))}let W=A[H];W===void 0&&(W=new On,W.layers.enable(H),W.viewport=new Ie,A[H]=W),W.matrix.fromArray(O.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(O.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(G.x,G.y,G.width,G.height),H===0&&(C.matrix.copy(W.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),nt===!0&&C.cameras.push(W)}const tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const H=f.getDepthInformation(J[0]);H&&H.isValid&&H.texture&&d.init(H,s.renderState)}if(tt&&tt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let H=0;H<J.length;H++){const O=J[H].camera;if(O){let G=m[O];G||(G=new Ih,m[O]=G);const W=f.getCameraImage(O);G.sourceTexture=W}}}}for(let J=0;J<w.length;J++){const nt=S[J],tt=w[J];nt!==null&&tt!==void 0&&tt.update(nt,K,l||r)}vt&&vt(k,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const Q=new qh;Q.setAnimationLoop(Mt),this.setAnimationLoop=function(k){vt=k},this.dispose=function(){}}}const ls=new Zn,Ev=new Pe;function Av(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Ph(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,_,M,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(d,m):m.isMeshToonMaterial?(o(d,m),f(d,m)):m.isMeshPhongMaterial?(o(d,m),h(d,m)):m.isMeshStandardMaterial?(o(d,m),p(d,m),m.isMeshPhysicalMaterial&&u(d,m,b)):m.isMeshMatcapMaterial?(o(d,m),g(d,m)):m.isMeshDepthMaterial?o(d,m):m.isMeshDistanceMaterial?(o(d,m),v(d,m)):m.isMeshNormalMaterial?o(d,m):m.isLineBasicMaterial?(r(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,_,M):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===sn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===sn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const _=t.get(m),M=_.envMap,b=_.envMapRotation;M&&(d.envMap.value=M,ls.copy(b),ls.x*=-1,ls.y*=-1,ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),d.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(ls)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function r(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,_,M){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*_,d.scale.value=M*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function u(d,m,_){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){const _=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tv(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const b=M.program;i.uniformBlockBinding(_,b)}function l(_,M){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",d));const w=M.program;i.updateUBOMapping(_,w);const S=t.render.frame;o[_.id]!==S&&(p(_),o[_.id]=S)}function h(_){const M=f();_.__bindingPointIndex=M;const b=n.createBuffer(),w=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function f(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const M=s[_.id],b=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,T=b.length;S<T;S++){const E=Array.isArray(b[S])?b[S]:[b[S]];for(let x=0,y=E.length;x<y;x++){const A=E[x];if(u(A,S,x,w)===!0){const C=A.__offset,P=Array.isArray(A.value)?A.value:[A.value];let F=0;for(let L=0;L<P.length;L++){const z=P[L],D=v(z);typeof z=="number"||typeof z=="boolean"?(A.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,C+F,A.__data)):z.isMatrix3?(A.__data[0]=z.elements[0],A.__data[1]=z.elements[1],A.__data[2]=z.elements[2],A.__data[3]=0,A.__data[4]=z.elements[3],A.__data[5]=z.elements[4],A.__data[6]=z.elements[5],A.__data[7]=0,A.__data[8]=z.elements[6],A.__data[9]=z.elements[7],A.__data[10]=z.elements[8],A.__data[11]=0):(z.toArray(A.__data,F),F+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,b,w){const S=_.value,T=M+"_"+b;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{const E=w[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return w[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(_){const M=_.uniforms;let b=0;const w=16;for(let T=0,E=M.length;T<E;T++){const x=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,A=x.length;y<A;y++){const C=x[y],P=Array.isArray(C.value)?C.value:[C.value];for(let F=0,L=P.length;F<L;F++){const z=P[F],D=v(z),U=b%w,V=U%D.boundary,Y=U+V;b+=V,Y!==0&&w-Y<D.storage&&(b+=w-Y),C.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=b,b+=D.storage}}}const S=b%w;return S>0&&(b+=w-S),_.__size=b,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function d(_){const M=_.target;M.removeEventListener("dispose",d);const b=r.indexOf(M.__bindingPointIndex);r.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Cv{constructor(t={}){const{canvas:e=bd(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),v=new Int32Array(4);let d=null,m=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let w=!1;this._outputColorSpace=qe;let S=0,T=0,E=null,x=-1,y=null;const A=new Ie,C=new Ie;let P=null;const F=new zt(0);let L=0,z=e.width,D=e.height,U=1,V=null,Y=null;const et=new Ie(0,0,z,D),ot=new Ie(0,0,z,D);let vt=!1;const Mt=new hl;let Q=!1,k=!1;const K=new Pe,J=new q,nt=new Ie,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function Et(){return E===null?U:1}let H=i;function O(I,$){return e.getContext(I,$)}try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){const $="webgl2";if(H=O($,I),H===null)throw O($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let G,W,j,lt,it,ft,St,yt,N,R,X,Z,rt,ct,Wt,At,mt,Ut,bt,kt,ie,Qt,Gt,ce;function B(){G=new O1(H),G.init(),Qt=new _v(H,G),W=new L1(H,G,t,Qt),j=new xv(H,G),W.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),lt=new H1(H),it=new ov,ft=new Mv(H,G,j,it,W,Qt,lt),St=new I1(b),yt=new N1(b),N=new Yp(H),Gt=new R1(H,N),R=new k1(H,N,lt,Gt),X=new G1(H,R,N,lt),bt=new V1(H,W,ft),At=new D1(it),Z=new sv(b,St,yt,G,W,Gt,At),rt=new Av(b,it),ct=new av,Wt=new dv(G),Ut=new C1(b,St,yt,j,X,u,c),mt=new gv(b,X,W),ce=new Tv(H,lt,W,j),kt=new P1(H,G,lt),ie=new B1(H,G,lt),lt.programs=Z.programs,b.capabilities=W,b.extensions=G,b.properties=it,b.renderLists=ct,b.shadowMap=mt,b.state=j,b.info=lt}B();const Nt=new Sv(b,H);this.xr=Nt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const I=G.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=G.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(z,D,!1))},this.getSize=function(I){return I.set(z,D)},this.setSize=function(I,$,at=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,D=$,e.width=Math.floor(I*U),e.height=Math.floor($*U),at===!0&&(e.style.width=I+"px",e.style.height=$+"px"),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(z*U,D*U).floor()},this.setDrawingBufferSize=function(I,$,at){z=I,D=$,U=at,e.width=Math.floor(I*at),e.height=Math.floor($*at),this.setViewport(0,0,I,$)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(et)},this.setViewport=function(I,$,at,ut){I.isVector4?et.set(I.x,I.y,I.z,I.w):et.set(I,$,at,ut),j.viewport(A.copy(et).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(ot)},this.setScissor=function(I,$,at,ut){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,$,at,ut),j.scissor(C.copy(ot).multiplyScalar(U).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(I){j.setScissorTest(vt=I)},this.setOpaqueSort=function(I){V=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,at=!0){let ut=0;if(I){let st=!1;if(E!==null){const Rt=E.texture.format;st=Rt===rl||Rt===ol||Rt===il}if(st){const Rt=E.texture.type,Bt=Rt===di||Rt===_s||Rt===Oo||Rt===ko||Rt===el||Rt===nl,Yt=Ut.getClearColor(),Ft=Ut.getClearAlpha(),gt=Yt.r,Lt=Yt.g,_t=Yt.b;Bt?(g[0]=gt,g[1]=Lt,g[2]=_t,g[3]=Ft,H.clearBufferuiv(H.COLOR,0,g)):(v[0]=gt,v[1]=Lt,v[2]=_t,v[3]=Ft,H.clearBufferiv(H.COLOR,0,v))}else ut|=H.COLOR_BUFFER_BIT}$&&(ut|=H.DEPTH_BUFFER_BIT),at&&(ut|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Ut.dispose(),ct.dispose(),Wt.dispose(),it.dispose(),St.dispose(),yt.dispose(),X.dispose(),Gt.dispose(),ce.dispose(),Z.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Tn),Nt.removeEventListener("sessionend",Li),Qn.stop()};function qt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function $t(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const I=lt.autoReset,$=mt.enabled,at=mt.autoUpdate,ut=mt.needsUpdate,st=mt.type;B(),lt.autoReset=I,mt.enabled=$,mt.autoUpdate=at,mt.needsUpdate=ut,mt.type=st}function It(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){const $=I.target;$.removeEventListener("dispose",Tt),te($)}function te(I){pe(I),it.remove(I)}function pe(I){const $=it.get(I).programs;$!==void 0&&($.forEach(function(at){Z.releaseProgram(at)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,at,ut,st,Rt){$===null&&($=tt);const Bt=st.isMesh&&st.matrixWorld.determinant()<0,Yt=wt(I,$,at,ut,st);j.setMaterial(ut,Bt);let Ft=at.index,gt=1;if(ut.wireframe===!0){if(Ft=R.getWireframeAttribute(at),Ft===void 0)return;gt=2}const Lt=at.drawRange,_t=at.attributes.position;let jt=Lt.start*gt,re=(Lt.start+Lt.count)*gt;Rt!==null&&(jt=Math.max(jt,Rt.start*gt),re=Math.min(re,(Rt.start+Rt.count)*gt)),Ft!==null?(jt=Math.max(jt,0),re=Math.min(re,Ft.count)):_t!=null&&(jt=Math.max(jt,0),re=Math.min(re,_t.count));const he=re-jt;if(he<0||he===1/0)return;Gt.setup(st,ut,Yt,at,Ft);let de,ge=kt;if(Ft!==null&&(de=N.get(Ft),ge=ie,ge.setIndex(de)),st.isMesh)ut.wireframe===!0?(j.setLineWidth(ut.wireframeLinewidth*Et()),ge.setMode(H.LINES)):ge.setMode(H.TRIANGLES);else if(st.isLine){let se=ut.linewidth;se===void 0&&(se=1),j.setLineWidth(se*Et()),st.isLineSegments?ge.setMode(H.LINES):st.isLineLoop?ge.setMode(H.LINE_LOOP):ge.setMode(H.LINE_STRIP)}else st.isPoints?ge.setMode(H.POINTS):st.isSprite&&ge.setMode(H.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)Wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))ge.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const se=st._multiDrawStarts,Ue=st._multiDrawCounts,Te=st._multiDrawCount,gn=Ft?N.get(Ft).bytesPerElement:1,mi=it.get(ut).currentProgram.getUniforms();for(let yn=0;yn<Te;yn++)mi.setValue(H,"_gl_DrawID",yn),ge.render(se[yn]/gn,Ue[yn])}else if(st.isInstancedMesh)ge.renderInstances(jt,he,st.count);else if(at.isInstancedBufferGeometry){const se=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ue=Math.min(at.instanceCount,se);ge.renderInstances(jt,he,Ue)}else ge.render(jt,he)};function Le(I,$,at){I.transparent===!0&&I.side===Fe&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,Re(I,$,at),I.side=si,I.needsUpdate=!0,Re(I,$,at),I.side=Fe):Re(I,$,at)}this.compile=function(I,$,at=null){at===null&&(at=I),m=Wt.get(at),m.init($),M.push(m),at.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(m.pushLight(st),st.castShadow&&m.pushShadow(st))}),I!==at&&I.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(m.pushLight(st),st.castShadow&&m.pushShadow(st))}),m.setupLights();const ut=new Set;return I.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Rt=st.material;if(Rt)if(Array.isArray(Rt))for(let Bt=0;Bt<Rt.length;Bt++){const Yt=Rt[Bt];Le(Yt,at,st),ut.add(Yt)}else Le(Rt,at,st),ut.add(Rt)}),m=M.pop(),ut},this.compileAsync=function(I,$,at=null){const ut=this.compile(I,$,at);return new Promise(st=>{function Rt(){if(ut.forEach(function(Bt){it.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){st(I);return}setTimeout(Rt,10)}G.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let be=null;function In(I){be&&be(I)}function Tn(){Qn.stop()}function Li(){Qn.start()}const Qn=new qh;Qn.setAnimationLoop(In),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(I){be=I,Nt.setAnimationLoop(I),I===null?Qn.stop():Qn.start()},Nt.addEventListener("sessionstart",Tn),Nt.addEventListener("sessionend",Li),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera($),$=Nt.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,$,E),m=Wt.get(I,M.length),m.init($),M.push(m),K.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Mt.setFromProjectionMatrix(K,fi,$.reversedDepth),k=this.localClippingEnabled,Q=At.init(this.clippingPlanes,k),d=ct.get(I,_.length),d.init(),_.push(d),Nt.enabled===!0&&Nt.isPresenting===!0){const Rt=b.xr.getDepthSensingMesh();Rt!==null&&Ct(Rt,$,-1/0,b.sortObjects)}Ct(I,$,0,b.sortObjects),d.finish(),b.sortObjects===!0&&d.sort(V,Y),ht=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,ht&&Ut.addToRenderList(d,I),this.info.render.frame++,Q===!0&&At.beginShadows();const at=m.state.shadowsArray;mt.render(at,I,$),Q===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=d.opaque,st=d.transmissive;if(m.setupLights(),$.isArrayCamera){const Rt=$.cameras;if(st.length>0)for(let Bt=0,Yt=Rt.length;Bt<Yt;Bt++){const Ft=Rt[Bt];le(ut,st,I,Ft)}ht&&Ut.render(I);for(let Bt=0,Yt=Rt.length;Bt<Yt;Bt++){const Ft=Rt[Bt];oe(d,I,Ft,Ft.viewport)}}else st.length>0&&le(ut,st,I,$),ht&&Ut.render(I),oe(d,I,$);E!==null&&T===0&&(ft.updateMultisampleRenderTarget(E),ft.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(b,I,$),Gt.resetDefaultState(),x=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],Q===!0&&At.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function Ct(I,$,at,ut){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Mt.intersectsSprite(I)){ut&&nt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);const Bt=X.update(I),Yt=I.material;Yt.visible&&d.push(I,Bt,Yt,at,nt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Mt.intersectsObject(I))){const Bt=X.update(I),Yt=I.material;if(ut&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),nt.copy(I.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),nt.copy(Bt.boundingSphere.center)),nt.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Yt)){const Ft=Bt.groups;for(let gt=0,Lt=Ft.length;gt<Lt;gt++){const _t=Ft[gt],jt=Yt[_t.materialIndex];jt&&jt.visible&&d.push(I,Bt,jt,at,nt.z,_t)}}else Yt.visible&&d.push(I,Bt,Yt,at,nt.z,null)}}const Rt=I.children;for(let Bt=0,Yt=Rt.length;Bt<Yt;Bt++)Ct(Rt[Bt],$,at,ut)}function oe(I,$,at,ut){const st=I.opaque,Rt=I.transmissive,Bt=I.transparent;m.setupLightsView(at),Q===!0&&At.setGlobalState(b.clippingPlanes,at),ut&&j.viewport(A.copy(ut)),st.length>0&&me(st,$,at),Rt.length>0&&me(Rt,$,at),Bt.length>0&&me(Bt,$,at),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function le(I,$,at,ut){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ut.id]===void 0&&(m.state.transmissionRenderTarget[ut.id]=new Ri(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Kn:di,minFilter:jn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Rt=m.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||A;Rt.setSize(Bt.z*b.transmissionResolutionScale,Bt.w*b.transmissionResolutionScale);const Yt=b.getRenderTarget(),Ft=b.getActiveCubeFace(),gt=b.getActiveMipmapLevel();b.setRenderTarget(Rt),b.getClearColor(F),L=b.getClearAlpha(),L<1&&b.setClearColor(16777215,.5),b.clear(),ht&&Ut.render(at);const Lt=b.toneMapping;b.toneMapping=Yi;const _t=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),m.setupLightsView(ut),Q===!0&&At.setGlobalState(b.clippingPlanes,ut),me(I,at,ut),ft.updateMultisampleRenderTarget(Rt),ft.updateRenderTargetMipmap(Rt),G.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let re=0,he=$.length;re<he;re++){const de=$[re],ge=de.object,se=de.geometry,Ue=de.material,Te=de.group;if(Ue.side===Fe&&ge.layers.test(ut.layers)){const gn=Ue.side;Ue.side=sn,Ue.needsUpdate=!0,Ae(ge,at,ut,se,Ue,Te),Ue.side=gn,Ue.needsUpdate=!0,jt=!0}}jt===!0&&(ft.updateMultisampleRenderTarget(Rt),ft.updateRenderTargetMipmap(Rt))}b.setRenderTarget(Yt,Ft,gt),b.setClearColor(F,L),_t!==void 0&&(ut.viewport=_t),b.toneMapping=Lt}function me(I,$,at){const ut=$.isScene===!0?$.overrideMaterial:null;for(let st=0,Rt=I.length;st<Rt;st++){const Bt=I[st],Yt=Bt.object,Ft=Bt.geometry,gt=Bt.group;let Lt=Bt.material;Lt.allowOverride===!0&&ut!==null&&(Lt=ut),Yt.layers.test(at.layers)&&Ae(Yt,$,at,Ft,Lt,gt)}}function Ae(I,$,at,ut,st,Rt){I.onBeforeRender(b,$,at,ut,st,Rt),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),st.onBeforeRender(b,$,at,ut,I,Rt),st.transparent===!0&&st.side===Fe&&st.forceSinglePass===!1?(st.side=sn,st.needsUpdate=!0,b.renderBufferDirect(at,$,ut,st,I,Rt),st.side=si,st.needsUpdate=!0,b.renderBufferDirect(at,$,ut,st,I,Rt),st.side=Fe):b.renderBufferDirect(at,$,ut,st,I,Rt),I.onAfterRender(b,$,at,ut,st,Rt)}function Re(I,$,at){$.isScene!==!0&&($=tt);const ut=it.get(I),st=m.state.lights,Rt=m.state.shadowsArray,Bt=st.state.version,Yt=Z.getParameters(I,st.state,Rt,$,at),Ft=Z.getProgramCacheKey(Yt);let gt=ut.programs;ut.environment=I.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(I.isMeshStandardMaterial?yt:St).get(I.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,gt===void 0&&(I.addEventListener("dispose",Tt),gt=new Map,ut.programs=gt);let Lt=gt.get(Ft);if(Lt!==void 0){if(ut.currentProgram===Lt&&ut.lightsStateVersion===Bt)return Qe(I,Yt),Lt}else Yt.uniforms=Z.getUniforms(I),I.onBeforeCompile(Yt,b),Lt=Z.acquireProgram(Yt,Ft),gt.set(Ft,Lt),ut.uniforms=Yt.uniforms;const _t=ut.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(_t.clippingPlanes=At.uniform),Qe(I,Yt),ut.needsLights=dt(I),ut.lightsStateVersion=Bt,ut.needsLights&&(_t.ambientLightColor.value=st.state.ambient,_t.lightProbe.value=st.state.probe,_t.directionalLights.value=st.state.directional,_t.directionalLightShadows.value=st.state.directionalShadow,_t.spotLights.value=st.state.spot,_t.spotLightShadows.value=st.state.spotShadow,_t.rectAreaLights.value=st.state.rectArea,_t.ltc_1.value=st.state.rectAreaLTC1,_t.ltc_2.value=st.state.rectAreaLTC2,_t.pointLights.value=st.state.point,_t.pointLightShadows.value=st.state.pointShadow,_t.hemisphereLights.value=st.state.hemi,_t.directionalShadowMap.value=st.state.directionalShadowMap,_t.directionalShadowMatrix.value=st.state.directionalShadowMatrix,_t.spotShadowMap.value=st.state.spotShadowMap,_t.spotLightMatrix.value=st.state.spotLightMatrix,_t.spotLightMap.value=st.state.spotLightMap,_t.pointShadowMap.value=st.state.pointShadowMap,_t.pointShadowMatrix.value=st.state.pointShadowMatrix),ut.currentProgram=Lt,ut.uniformsList=null,Lt}function We(I){if(I.uniformsList===null){const $=I.currentProgram.getUniforms();I.uniformsList=kr.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Qe(I,$){const at=it.get(I);at.outputColorSpace=$.outputColorSpace,at.batching=$.batching,at.batchingColor=$.batchingColor,at.instancing=$.instancing,at.instancingColor=$.instancingColor,at.instancingMorph=$.instancingMorph,at.skinning=$.skinning,at.morphTargets=$.morphTargets,at.morphNormals=$.morphNormals,at.morphColors=$.morphColors,at.morphTargetsCount=$.morphTargetsCount,at.numClippingPlanes=$.numClippingPlanes,at.numIntersection=$.numClipIntersection,at.vertexAlphas=$.vertexAlphas,at.vertexTangents=$.vertexTangents,at.toneMapping=$.toneMapping}function wt(I,$,at,ut,st){$.isScene!==!0&&($=tt),ft.resetTextureUnits();const Rt=$.fog,Bt=ut.isMeshStandardMaterial?$.environment:null,Yt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:oo,Ft=(ut.isMeshStandardMaterial?yt:St).get(ut.envMap||Bt),gt=ut.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Lt=!!at.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),_t=!!at.morphAttributes.position,jt=!!at.morphAttributes.normal,re=!!at.morphAttributes.color;let he=Yi;ut.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(he=b.toneMapping);const de=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ge=de!==void 0?de.length:0,se=it.get(ut),Ue=m.state.lights;if(Q===!0&&(k===!0||I!==y)){const Ye=I===y&&ut.id===x;At.setState(ut,I,Ye)}let Te=!1;ut.version===se.__version?(se.needsLights&&se.lightsStateVersion!==Ue.state.version||se.outputColorSpace!==Yt||st.isBatchedMesh&&se.batching===!1||!st.isBatchedMesh&&se.batching===!0||st.isBatchedMesh&&se.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&se.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&se.instancing===!1||!st.isInstancedMesh&&se.instancing===!0||st.isSkinnedMesh&&se.skinning===!1||!st.isSkinnedMesh&&se.skinning===!0||st.isInstancedMesh&&se.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&se.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&se.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&se.instancingMorph===!1&&st.morphTexture!==null||se.envMap!==Ft||ut.fog===!0&&se.fog!==Rt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==At.numPlanes||se.numIntersection!==At.numIntersection)||se.vertexAlphas!==gt||se.vertexTangents!==Lt||se.morphTargets!==_t||se.morphNormals!==jt||se.morphColors!==re||se.toneMapping!==he||se.morphTargetsCount!==ge)&&(Te=!0):(Te=!0,se.__version=ut.version);let gn=se.currentProgram;Te===!0&&(gn=Re(ut,$,st));let mi=!1,yn=!1,ns=!1;const Oe=gn.getUniforms(),cn=se.uniforms;if(j.useProgram(gn.program)&&(mi=!0,yn=!0,ns=!0),ut.id!==x&&(x=ut.id,yn=!0),mi||y!==I){j.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Oe.setValue(H,"projectionMatrix",I.projectionMatrix),Oe.setValue(H,"viewMatrix",I.matrixWorldInverse);const ln=Oe.map.cameraPosition;ln!==void 0&&ln.setValue(H,J.setFromMatrixPosition(I.matrixWorld)),W.logarithmicDepthBuffer&&Oe.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Oe.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,yn=!0,ns=!0)}if(st.isSkinnedMesh){Oe.setOptional(H,st,"bindMatrix"),Oe.setOptional(H,st,"bindMatrixInverse");const Ye=st.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Oe.setValue(H,"boneTexture",Ye.boneTexture,ft))}st.isBatchedMesh&&(Oe.setOptional(H,st,"batchingTexture"),Oe.setValue(H,"batchingTexture",st._matricesTexture,ft),Oe.setOptional(H,st,"batchingIdTexture"),Oe.setValue(H,"batchingIdTexture",st._indirectTexture,ft),Oe.setOptional(H,st,"batchingColorTexture"),st._colorsTexture!==null&&Oe.setValue(H,"batchingColorTexture",st._colorsTexture,ft));const dn=at.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&bt.update(st,at,gn),(yn||se.receiveShadow!==st.receiveShadow)&&(se.receiveShadow=st.receiveShadow,Oe.setValue(H,"receiveShadow",st.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(cn.envMap.value=Ft,cn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(cn.envMapIntensity.value=$.environmentIntensity),yn&&(Oe.setValue(H,"toneMappingExposure",b.toneMappingExposure),se.needsLights&&pt(cn,ns),Rt&&ut.fog===!0&&rt.refreshFogUniforms(cn,Rt),rt.refreshMaterialUniforms(cn,ut,U,D,m.state.transmissionRenderTarget[I.id]),kr.upload(H,We(se),cn,ft)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(kr.upload(H,We(se),cn,ft),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Oe.setValue(H,"center",st.center),Oe.setValue(H,"modelViewMatrix",st.modelViewMatrix),Oe.setValue(H,"normalMatrix",st.normalMatrix),Oe.setValue(H,"modelMatrix",st.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Ye=ut.uniformsGroups;for(let ln=0,is=Ye.length;ln<is;ln++){const gi=Ye[ln];ce.update(gi,gn),ce.bind(gi,gn)}}return gn}function pt(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function dt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,$,at){const ut=it.get(I);ut.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),it.get(I.texture).__webglTexture=$,it.get(I.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:at,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){const at=it.get(I);at.__webglFramebuffer=$,at.__useDefaultFramebuffer=$===void 0};const Ht=H.createFramebuffer();this.setRenderTarget=function(I,$=0,at=0){E=I,S=$,T=at;let ut=!0,st=null,Rt=!1,Bt=!1;if(I){const Ft=it.get(I);if(Ft.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(H.FRAMEBUFFER,null),ut=!1;else if(Ft.__webglFramebuffer===void 0)ft.setupRenderTarget(I);else if(Ft.__hasExternalTextures)ft.rebindTextures(I,it.get(I.texture).__webglTexture,it.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const _t=I.depthTexture;if(Ft.__boundDepthTexture!==_t){if(_t!==null&&it.has(_t)&&(I.width!==_t.image.width||I.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(I)}}const gt=I.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Bt=!0);const Lt=it.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Lt[$])?st=Lt[$][at]:st=Lt[$],Rt=!0):I.samples>0&&ft.useMultisampledRTT(I)===!1?st=it.get(I).__webglMultisampledFramebuffer:Array.isArray(Lt)?st=Lt[at]:st=Lt,A.copy(I.viewport),C.copy(I.scissor),P=I.scissorTest}else A.copy(et).multiplyScalar(U).floor(),C.copy(ot).multiplyScalar(U).floor(),P=vt;if(at!==0&&(st=Ht),j.bindFramebuffer(H.FRAMEBUFFER,st)&&ut&&j.drawBuffers(I,st),j.viewport(A),j.scissor(C),j.setScissorTest(P),Rt){const Ft=it.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ft.__webglTexture,at)}else if(Bt){const Ft=$;for(let gt=0;gt<I.textures.length;gt++){const Lt=it.get(I.textures[gt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+gt,Lt.__webglTexture,at,Ft)}}else if(I!==null&&at!==0){const Ft=it.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ft.__webglTexture,at)}x=-1},this.readRenderTargetPixels=function(I,$,at,ut,st,Rt,Bt,Yt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=it.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt]),Ft){j.bindFramebuffer(H.FRAMEBUFFER,Ft);try{const gt=I.textures[Yt],Lt=gt.format,_t=gt.type;if(!W.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-ut&&at>=0&&at<=I.height-st&&(I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Yt),H.readPixels($,at,ut,st,Qt.convert(Lt),Qt.convert(_t),Rt))}finally{const gt=E!==null?it.get(E).__webglFramebuffer:null;j.bindFramebuffer(H.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(I,$,at,ut,st,Rt,Bt,Yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=it.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt]),Ft)if($>=0&&$<=I.width-ut&&at>=0&&at<=I.height-st){j.bindFramebuffer(H.FRAMEBUFFER,Ft);const gt=I.textures[Yt],Lt=gt.format,_t=gt.type;if(!W.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,jt),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Yt),H.readPixels($,at,ut,st,Qt.convert(Lt),Qt.convert(_t),0);const re=E!==null?it.get(E).__webglFramebuffer:null;j.bindFramebuffer(H.FRAMEBUFFER,re);const he=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await wd(H,he,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,jt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.deleteBuffer(jt),H.deleteSync(he),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,at=0){const ut=Math.pow(2,-at),st=Math.floor(I.image.width*ut),Rt=Math.floor(I.image.height*ut),Bt=$!==null?$.x:0,Yt=$!==null?$.y:0;ft.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,at,0,0,Bt,Yt,st,Rt),j.unbindTexture()};const Xt=H.createFramebuffer(),Zt=H.createFramebuffer();this.copyTextureToTexture=function(I,$,at=null,ut=null,st=0,Rt=null){Rt===null&&(st!==0?(Wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=st,st=0):Rt=0);let Bt,Yt,Ft,gt,Lt,_t,jt,re,he;const de=I.isCompressedTexture?I.mipmaps[Rt]:I.image;if(at!==null)Bt=at.max.x-at.min.x,Yt=at.max.y-at.min.y,Ft=at.isBox3?at.max.z-at.min.z:1,gt=at.min.x,Lt=at.min.y,_t=at.isBox3?at.min.z:0;else{const dn=Math.pow(2,-st);Bt=Math.floor(de.width*dn),Yt=Math.floor(de.height*dn),I.isDataArrayTexture?Ft=de.depth:I.isData3DTexture?Ft=Math.floor(de.depth*dn):Ft=1,gt=0,Lt=0,_t=0}ut!==null?(jt=ut.x,re=ut.y,he=ut.z):(jt=0,re=0,he=0);const ge=Qt.convert($.format),se=Qt.convert($.type);let Ue;$.isData3DTexture?(ft.setTexture3D($,0),Ue=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ft.setTexture2DArray($,0),Ue=H.TEXTURE_2D_ARRAY):(ft.setTexture2D($,0),Ue=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const Te=H.getParameter(H.UNPACK_ROW_LENGTH),gn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),mi=H.getParameter(H.UNPACK_SKIP_PIXELS),yn=H.getParameter(H.UNPACK_SKIP_ROWS),ns=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,de.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,de.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,gt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Lt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,_t);const Oe=I.isDataArrayTexture||I.isData3DTexture,cn=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){const dn=it.get(I),Ye=it.get($),ln=it.get(dn.__renderTarget),is=it.get(Ye.__renderTarget);j.bindFramebuffer(H.READ_FRAMEBUFFER,ln.__webglFramebuffer),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let gi=0;gi<Ft;gi++)Oe&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,it.get(I).__webglTexture,st,_t+gi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,it.get($).__webglTexture,Rt,he+gi)),H.blitFramebuffer(gt,Lt,Bt,Yt,jt,re,Bt,Yt,H.DEPTH_BUFFER_BIT,H.NEAREST);j.bindFramebuffer(H.READ_FRAMEBUFFER,null),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(st!==0||I.isRenderTargetTexture||it.has(I)){const dn=it.get(I),Ye=it.get($);j.bindFramebuffer(H.READ_FRAMEBUFFER,Xt),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zt);for(let ln=0;ln<Ft;ln++)Oe?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,st,_t+ln):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,st),cn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ye.__webglTexture,Rt,he+ln):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ye.__webglTexture,Rt),st!==0?H.blitFramebuffer(gt,Lt,Bt,Yt,jt,re,Bt,Yt,H.COLOR_BUFFER_BIT,H.NEAREST):cn?H.copyTexSubImage3D(Ue,Rt,jt,re,he+ln,gt,Lt,Bt,Yt):H.copyTexSubImage2D(Ue,Rt,jt,re,gt,Lt,Bt,Yt);j.bindFramebuffer(H.READ_FRAMEBUFFER,null),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else cn?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ue,Rt,jt,re,he,Bt,Yt,Ft,ge,se,de.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,Rt,jt,re,he,Bt,Yt,Ft,ge,de.data):H.texSubImage3D(Ue,Rt,jt,re,he,Bt,Yt,Ft,ge,se,de):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,jt,re,Bt,Yt,ge,se,de.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,jt,re,de.width,de.height,ge,de.data):H.texSubImage2D(H.TEXTURE_2D,Rt,jt,re,Bt,Yt,ge,se,de);H.pixelStorei(H.UNPACK_ROW_LENGTH,Te),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,mi),H.pixelStorei(H.UNPACK_SKIP_ROWS,yn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ns),Rt===0&&$.generateMipmaps&&H.generateMipmap(Ue),j.unbindTexture()},this.initRenderTarget=function(I){it.get(I).__webglFramebuffer===void 0&&ft.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ft.setTextureCube(I,0):I.isData3DTexture?ft.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ft.setTexture2DArray(I,0):ft.setTexture2D(I,0),j.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,j.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}}const Br=n=>new URL(`data/${n}`,document.baseURI).href;async function Rv(n,t,e){const i=await fetch(Br(n));if(!i.ok)throw Error(`Impossible de charger ${n}`);const s=new Uint16Array(await i.arrayBuffer()),o=new Float32Array(s.length),r=e.heightBase-e.waterLevel;for(let a=0;a<s.length;a++)o[a]=r+s[a]*e.heightScale;return{...t,y:o}}function Xa(n,t,e){const i=(t-n.x0)/n.cell-.5,s=(e-n.z0)/n.cell-.5;if(i<0||s<0||i>n.w-1||s>n.h-1)return null;const o=Math.min(n.w-2,Math.floor(i)),r=Math.min(n.h-2,Math.floor(s)),a=i-o,c=s-r,l=o+r*n.w,h=n.y[l],f=n.y[l+1],p=n.y[l+n.w],u=n.y[l+n.w+1];return(h*(1-a)+f*a)*(1-c)+(p*(1-a)+u*a)*c}async function Pv(n){const t=await(await fetch(Br("lake.json"))).json();n?.(.1,"Relief IGN du lac");const[e,i,s]=await Promise.all(["lake","near","far"].map(c=>Rv(`${c}_dem.bin`,t.levels[c],t)));n?.(.2,"Bâtiments de la BD TOPO");const o=await(await fetch(Br("buildings.json"))).json();return{meta:t,levels:{lake:e,near:i,far:s},buildings:o,heightAt:(c,l)=>Xa(e,c,l)??Xa(i,c,l)??Xa(s,c,l)??40,url:Br}}const Nu=["lake","near","far"],Hr=[{x:-698.6,z:-258.6,r:6.5,p:1},{x:-367.6,z:297.2,r:7,p:0},{x:-699.4,z:-259.9,r:1.9,p:2}];function Lv(n,t,e=0){for(const i of Hr)if(Math.hypot(n-i.x,t-i.z)<i.r*.82+e)return!0;return!1}const js=[[-680,-307,-693,-261.4,3.5]];function Dv(n,t){for(const[e,i,s,o,r]of js){const a=s-e,c=o-i,l=Math.max(0,Math.min(1,((n-e)*a+(t-i)*c)/(a*a+c*c)));if(Math.hypot(n-e-l*a,t-i-l*c)<r)return!0}return!1}function Iv(n,t){const e=(i,s,o)=>{const r=Math.min(1,Math.max(0,(o-i)/(s-i)));return r*r*(3-2*r)};return Math.min(1,e(-590,-620,n)+e(180,140,Math.hypot(n-790,t-470)))}function Uv(n,t,e){const i=Math.floor((n.w-1)/t)+1,s=Math.floor((n.h-1)/t)+1,o=e?2*(i+s):0,r=new Float32Array((i*s+o)*3),a=new Float32Array((i*s+o)*2),c=n.x1-n.x0,l=n.z1-n.z0;let h=0;const f=(d,m,_)=>{const M=n.x0+(d+.5)*n.cell,b=n.z0+(m+.5)*n.cell;return r[h*3]=M,r[h*3+1]=n.y[d+m*n.w]-_,r[h*3+2]=b,a[h*2]=(M-n.x0)/c,a[h*2+1]=1-(b-n.z0)/l,h++};for(let d=0;d<s;d++)for(let m=0;m<i;m++)f(m*t,d*t,0);const p=new Uint32Array((i-1)*(s-1)*6+o*6);let u=0;const g=(...d)=>{for(const m of d)p[u++]=m};for(let d=0;d<s-1;d++)for(let m=0;m<i-1;m++){const _=m+d*i,M=_+1,b=_+i,w=b+1;g(_,b,M,M,b,w)}if(e){const d=_=>{const M=_.map(([w,S])=>w+S*i),b=_.map(([w,S])=>f(w*t,S*t,e));for(let w=0;w<_.length-1;w++)g(M[w],b[w],M[w+1],M[w+1],b[w],b[w+1])},m=_=>Array.from({length:_},(M,b)=>b);d(m(i).map(_=>[_,0])),d(m(i).map(_=>[i-1-_,s-1])),d(m(s).map(_=>[0,s-1-_])),d(m(s).map(_=>[i-1,_]))}const v=new Se;return v.setAttribute("position",new Ve(r.subarray(0,h*3),3)),v.setAttribute("uv",new Ve(a.subarray(0,h*2),2)),v.setIndex(new Ve(p.subarray(0,u),1)),v.computeVertexNormals(),v.computeBoundingSphere(),v}function zv(n,t){const{w:e,h:i,cell:s}=n,o=new Float32Array(e*i),r=document.createElement("canvas");r.width=e,r.height=i;const a=r.getContext("2d",{willReadFrequently:!0}),c=d=>{a.beginPath(),d.forEach(([m,_],M)=>a[M?"lineTo":"moveTo"]((m-n.x0)/s,(_-n.z0)/s)),a.closePath()};a.fillStyle="#fff",c(t.outline),a.fill(),a.fillStyle="#000";for(const d of t.islands)c(d),a.fill();const l=a.getImageData(0,0,e,i).data;for(let d=0;d<o.length;d++)o[d]=l[d*4]>127?0:1e6;const h=s,f=s*Math.SQRT2;for(let d=0;d<i;d++)for(let m=0;m<e;m++){const _=m+d*e;m>0&&(o[_]=Math.min(o[_],o[_-1]+h)),d>0&&(o[_]=Math.min(o[_],o[_-e]+h),m>0&&(o[_]=Math.min(o[_],o[_-e-1]+f)),m<e-1&&(o[_]=Math.min(o[_],o[_-e+1]+f)))}for(let d=i-1;d>=0;d--)for(let m=e-1;m>=0;m--){const _=m+d*e;m<e-1&&(o[_]=Math.min(o[_],o[_+1]+h)),d<i-1&&(o[_]=Math.min(o[_],o[_+e]+h),m<e-1&&(o[_]=Math.min(o[_],o[_+e+1]+f)),m>0&&(o[_]=Math.min(o[_],o[_+e-1]+f)))}const p=new Float32Array(e*i),u=new Uint16Array(e*i);for(let d=0;d<o.length;d++)p[d]=Math.min(60,o[d]===0?-s/2:o[d]-s/2),u[d]=tr.toHalfFloat(p[d]);const g=new ri(u,e,i,Ss,Kn);return g.minFilter=g.magFilter=Je,g.needsUpdate=!0,{tex:g,at:(d,m)=>{const _=(d-n.x0)/s-.5,M=(m-n.z0)/s-.5;if(_<0||M<0||_>e-2||M>i-2)return 60;const b=Math.floor(_),w=Math.floor(M),S=_-b,T=M-w,E=b+w*e;return(p[E]*(1-S)+p[E+1]*S)*(1-T)+(p[E+e]*(1-S)+p[E+e+1]*S)*T}}}function Fv(n,{low:t,loader:e,anisotropy:i}){const s=n.levels.lake,o=zv(s,n.meta.lake),r=new Ce;r.name="terrain";const a={lakeTint:{value:new zt(1843479)},shoreMap:{value:o.tex},shoreRect:{value:new Ie(s.x0,s.z0,s.x1-s.x0,s.z1-s.z0)}};return Nu.forEach((c,l)=>{const h=n.levels[c],f=l>0?n.levels[Nu[l-1]]:null,u=Uv(h,t?2:1,c!=="far"?c==="lake"?4:12:0),g=e.load(n.url(`${c}_ortho${t?"_small":""}.jpg`));g.colorSpace=qe,g.anisotropy=i;const v=new ne({map:g,roughness:.96,metalness:0,side:Fe}),d=f?new Ie(f.x0+f.cell,f.z0+f.cell,f.x1-f.cell,f.z1-f.cell):new Ie(1,1,-1,-1);v.onBeforeCompile=_=>{_.uniforms.hole={value:d},_.uniforms.gravelBand={value:c==="lake"?1:0},_.uniforms.greves={value:Hr.map(M=>new Ie(M.x,M.z,M.r,M.p))},_.uniforms.nopave={value:js.map(([M,b,w,S])=>new Ie(M,b,w,S))},_.uniforms.nopaveR={value:js.map(M=>M[4])},Object.assign(_.uniforms,a),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLand;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vLand=(modelMatrix*vec4(transformed,1.)).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLand;
uniform vec4 hole;
uniform vec3 lakeTint;
uniform float gravelBand;
uniform sampler2D shoreMap;
uniform vec4 shoreRect;
uniform vec4 greves[`+Hr.length+`];
uniform vec4 nopave[`+js.length+`];
uniform float nopaveR[`+js.length+`];
float th(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(th(i),th(i+vec2(1.,0.)),f.x),mix(th(i+vec2(0.,1.)),th(i+vec2(1.,1.)),f.x),f.y);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          if(vLand.x>hole.x&&vLand.x<hole.z&&vLand.z>hole.y&&vLand.z<hole.w)discard;`).replace("#include <map_fragment>",`#include <map_fragment>
          // L'orthophoto est prise d'avion à travers la brume : couleurs ternes. On les ravive.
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
            for(int k=0;k<${js.length};k++){
              vec2 a=nopave[k].xy,ab=nopave[k].zw-a;
              float t=clamp(dot(vLand.xz-a,ab)/dot(ab,ab),0.,1.);
              paved*=smoothstep(nopaveR[k]*.8,nopaveR[k],length(vLand.xz-a-t*ab));
            }
            float grit=mix(.5,.6*vn(q*90.)+.4*th(floor(q*140.)),fine);
            // L'orthophoto surexpose l'enrobé : teintes d'après IMG_1673 (enrobé sRGB 90 à 135 au soleil), un peu plus claires
            // là où l'orthophoto l'est ; les pixels de bord, mêlés d'herbe, restent de la pelouse (pas de liseré sombre).
            vec3 asphalt=mix(vec3(.08,.08,.082),vec3(.17,.166,.158),smoothstep(.45,.95,lum0))*mix(.82,1.12,grit)*mix(.92,1.06,n2);
            vec3 grass=mix(diffuseColor.rgb,lawn,max(grassy,.93)*(1.-under));
            grass=mix(grass,asphalt,paved);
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
            float wet=smoothstep(.45,.1,sd)*smoothstep(-.7,-.35,sd);
            pebble*=mix(vec3(1.),vec3(.55,.5,.45),wet);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,pebble,shore),near);
            // Grèves de terre (IMG_6501) : terre sombre, paille couchée, galets calcaires rose-gris.
            for(int k=0;k<${Hr.length};k++){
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
                // Galets de 3 à 5 cm, gris rosé, joints de terre : par plaques.
                vec2 cg=q*30.+vec2(vn(q*9.),vn(q*9.+4.))*.6;vec2 gi=floor(cg);float g1=9.;float gid=0.;
                for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
                  vec2 o=vec2(float(a),float(b));vec2 h=vec2(th(gi+o+5.),th(gi+o+23.));
                  float dd=length(o+h-fract(cg));if(dd<g1){g1=dd;gid=h.x;}
                }
                float pst=smoothstep(.72,.25,g1);
                // Couleur mesurée sur IMG_6501 (galets : sRGB 132, 120, 112) : gris beige, un sur trois rosé.
                vec3 peb=mix(vec3(.16,.14,.125),vec3(.3,.27,.24),gid)*mix(vec3(1.),vec3(1.1,.94,.93),step(.66,fract(gid*7.)))*(.6+.55*pst);
                // Les galets forment des plaques (un tiers de la grève) ; ailleurs terre et paille.
                float plaque=clamp(smoothstep(.6,.7,vn(q*.7+31.)*.75+vn(q*2.3+7.)*.25)*min(greves[k].w,1.)+greves[k].w-1.,0.,1.);
                vec3 bank=mix(mud,mix(mud*.8,peb,smoothstep(.0,.35,pst)),plaque);
                diffuseColor.rgb=mix(diffuseColor.rgb,bank,gm*near);
              }
            }
          }`)};const m=new xt(u,v);m.name=`terrain-${c}`,m.receiveShadow=!1,r.add(m)}),{group:r,shared:a,shoreAt:o.at}}async function Ou(n,t){const e=new Image;e.src=n,await e.decode();const i=document.createElement("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(e,0,0);const{data:o}=s.getImageData(0,0,i.width,i.height);return(r,a,c)=>{const l=(r-t.x0)/(t.x1-t.x0),h=(a-t.z0)/(t.z1-t.z0),f=Math.max(0,Math.min(i.width-1,Math.round(l*i.width))),p=Math.max(0,Math.min(i.height-1,Math.round(h*i.height))),u=4*(f+p*i.width);return c.setRGB(o[u]/255,o[u+1]/255,o[u+2]/255,qe)}}async function Nv(n,t,{skip:e}={}){const i=[],s=[],o=[],r=new zt,a=new zt,c=new zt,l=new zt;let h=7;const f=()=>(h=h*16807%2147483647)/2147483647;for(const v of n.buildings){if(e&&e(v))continue;let d=v.r;if(d.length>3&&d[0][0]===d.at(-1)[0]&&d[0][1]===d.at(-1)[1]&&(d=d.slice(0,-1)),d.length<3)continue;let m=1/0,_=0,M=0;for(const[A,C]of d)m=Math.min(m,n.heightAt(A,C)),_+=A,M+=C;_/=d.length,M/=d.length,m-=.6;const b=m+.6+Math.max(2.5,v.h),w=v.u==="Industriel"||v.u==="Commercial et services"||v.n==="Industriel, agricole ou commercial",S=v.u==="Religieux";S?r.setHSL(.1,.08,.98):w?r.setHSL(.08,.05,.62+.12*f()):r.setHSL(.09+.03*f(),.15+.15*f(),.62+.3*f()),r.convertSRGBToLinear(),S&&r.multiplyScalar(1.6),a.setRGB(0,0,0);const T=[[_,M],...d.slice(0,4).map(([A,C])=>[(A*2+_)/3,(C*2+M)/3])];for(const[A,C]of T)a.add(t(A,C,c));a.multiplyScalar(1/T.length),!w&&!S&&f()<.8&&a.lerp(l.setRGB(.45,.11,.05),.8);for(let A=0;A<d.length;A++){const[C,P]=d[A],[F,L]=d[(A+1)%d.length],z=[[C,m,P],[F,m,L],[F,b,L],[C,m,P],[F,b,L],[C,b,P]],D=Math.hypot(F-C,L-P),U=(w||S?2:1)+Math.min(.49,(b-m-.6)/100),V=f(),Y=[[0,-.6],[D,-.6],[D,b-m-.6],[0,-.6],[D,b-m-.6],[0,b-m-.6]];for(let et=0;et<6;et++)i.push(...z[et]),s.push(r.r,r.g,r.b),o.push(Y[et][0],Y[et][1],U,V)}if(S&&v.h>8){const C=b+.35*v.h,P=[_,C+.5*v.h,M],F=[[_-2.2,M-2.2],[_+2.2,M-2.2],[_+2.2,M+2.2],[_-2.2,M+2.2]];for(let L=0;L<4;L++){const[z,D]=F[L],[U,V]=F[(L+1)%4];for(const Y of[[z,b,D],[U,b,V],[U,C,V],[z,b,D],[U,C,V],[z,C,D]])i.push(...Y),s.push(r.r,r.g,r.b),o.push(0,0,0,0);for(const Y of[[z,C,D],[U,C,V],P])i.push(...Y),s.push(.035,.035,.04),o.push(0,0,0,0)}}let E=0;for(let A=0;A<d.length;A++){const[C,P]=d[A],[F,L]=d[(A+1)%d.length];E+=C*L-F*P}if(E=Math.abs(E)/2,!w&&!S&&E<600&&d.length<=12){const A=Math.min(5,Math.max(1.5,.32*Math.sqrt(E))),C=d.map(([P,F])=>{const L=P-_,z=F-M,D=Math.hypot(L,z)||1,U=.45;return[P+L/D*U,b-A*U/D,F+z/D*U]});for(let P=0;P<d.length;P++){const F=(P+1)%d.length;for(const Y of[C[P],C[F],[_,b+A,M]])i.push(...Y),s.push(a.r,a.g,a.b),o.push(0,0,-1,0);const[L,z]=d[P],[D,U]=d[F],V=[[L,b,z],C[F],C[P],[L,b,z],[D,b,U],C[F]];for(const Y of V)i.push(...Y),s.push(r.r*.45,r.g*.45,r.b*.45),o.push(0,0,-3,0)}continue}const x=d.map(([A,C])=>new Dt(A,C)),y=Hn.triangulateShape(x,[]);for(const A of y)for(const C of A)i.push(d[C][0],b,d[C][1]),s.push(a.r,a.g,a.b),o.push(0,0,-2,0)}const p=new Se;p.setAttribute("position",new Vt(i,3)),p.setAttribute("color",new Vt(s,3)),p.setAttribute("facade",new Vt(o,4)),p.computeVertexNormals();const u=new ne({vertexColors:!0,roughness:.9,side:Fe});u.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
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
      }`)};const g=new xt(p,u);return g.name="batiments",g}function $o(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Mn=(n=0,t=0,e=0)=>new q(n,t,e),bl=Math.PI*2,ku=2.399963;function Ov(n){const t=n/2,e=()=>{const x=document.createElement("canvas");return x.width=x.height=n,[x,x.getContext("2d")]},[i,s]=e(),[o,r]=e(),[a,c]=e();s.fillStyle="rgb(115,128,0)",s.fillRect(0,0,n,n),r.fillStyle="#000",r.fillRect(0,0,n,n),c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,n,n);const l=[s,r,c],h=(x,y,A)=>`rgb(${x|0},${y|0},${A|0})`,f=(x,y)=>{const A=Math.sqrt(Math.max(0,1-x*x-y*y));return[128+127*x,128+127*y,128+127*A]},p=[x=>Math.pow(Math.sin(Math.PI*Math.pow(x,.75)),.85)*.55,x=>Math.pow(Math.sin(Math.PI*Math.pow(x,.9)),1.1)*.24,x=>Math.min(1,x*5)*Math.pow(1-x,.85)*.62],u=[26,34,22],g=[.09,.04,.06];function v(x,y,A,C,P,F){const L=P,z=p[x],D=.42+.38*F(),U=F(),V=(F()-.5)*.9,Y=(F()-.5)*.6,et=.25+.3*F(),ot=[],vt=40;for(let nt=0;nt<=vt;nt++){const tt=nt/vt,ht=1-g[x]*Math.abs(Math.sin(tt*u[x]*Math.PI));ot.push([tt*P,-z(tt)*L*ht])}for(let nt=vt;nt>=0;nt--){const tt=nt/vt,ht=1-g[x]*Math.abs(Math.sin(tt*u[x]*Math.PI+.7));ot.push([tt*P,z(tt)*L*ht])}const Mt=nt=>{nt.beginPath(),ot.forEach(([tt,ht],Et)=>Et?nt.lineTo(tt,ht):nt.moveTo(tt,ht)),nt.closePath()},Q=Math.cos(C),k=Math.sin(C);for(const nt of l)nt.setTransform(Q,k,-k,Q,y,A);Mt(r),r.fillStyle="#fff",r.fill();const K=s.createLinearGradient(0,0,P,0);K.addColorStop(0,h(255*(D-.06),255*U,0)),K.addColorStop(1,h(255*(D+.06),255*U,0)),Mt(s),s.fillStyle=K,s.fill(),s.lineWidth=Math.max(1,P*.025),s.strokeStyle=h(255*(D-.14),255*U,0),s.stroke(),s.strokeStyle=h(255*Math.min(1,D+.2),255*U,0),s.lineWidth=Math.max(1,P*.03),s.beginPath(),s.moveTo(0,0),s.lineTo(P*.95,0),s.stroke(),s.lineWidth=Math.max(.6,P*.012),s.strokeStyle=h(255*(D-.07),255*U,0);const J=x===1?9:6;for(let nt=1;nt<J;nt++){const tt=nt/J*.9,ht=z(Math.min(1,tt+.12))*L*.85;for(const Et of[-1,1])s.beginPath(),s.moveTo(tt*P,0),s.quadraticCurveTo((tt+.06)*P,Et*ht*.5,(tt+.14)*P,Et*ht),s.stroke()}for(const nt of[-1,1]){c.save(),Mt(c),c.clip();const tt=V,ht=Y+nt*et,Et=tt*Q-ht*k,H=-(tt*k+ht*Q);c.fillStyle=h(...f(Math.max(-.9,Math.min(.9,Et)),Math.max(-.9,Math.min(.9,H)))),c.fillRect(0,nt<0?-L:0,P*1.1,L),c.restore()}for(const nt of l)nt.setTransform(1,0,0,1,0,0)}function d(x,y,A,C,P,F,L,z){const D=x,U=6;for(let V=0;V<U;V++){const Y=V/U,et=(V+1)/U;D.lineWidth=F+(L-F)*Y,D.lineCap="round",D.beginPath(),D.moveTo(y+(C-y)*Y,A+(P-A)*Y),D.lineTo(y+(C-y)*et,A+(P-A)*et),D.stroke()}}function m(x,y,A,C,P,F,L){const z=.25+.12*L();r.strokeStyle="#fff",d(r,x,y,A,C,P,F),s.strokeStyle=h(255*z,0,255),d(s,x,y,A,C,P,F),c.strokeStyle="rgb(128,128,255)",d(c,x,y,A,C,P*.6,F*.6)}function _(x,y,A,C){const P=$o(C),F=[x+t/2,y+t-2],L=[x+t/2+(P()-.5)*t*.12,y+t*.07],z=[],D=t*(A===1?.2:A===2?.17:.16),U=[[F,L,3.2,1.2]],V=A===1?4:5;for(let Y=0;Y<V;Y++){const et=.2+.62*(Y+P()*.5)/V,ot=Y%2?1:-1,vt=[F[0]+(L[0]-F[0])*et,F[1]+(L[1]-F[1])*et],Mt=-Math.PI/2+ot*(.55+.4*P()),Q=t*(.2+.2*(1-et)+.08*P());U.push([vt,[vt[0]+Math.cos(Mt)*Q,vt[1]+Math.sin(Mt)*Q],2,.8])}for(const[Y,et,ot,vt]of U){m(Y[0],Y[1],et[0],et[1],ot,vt,P);const Mt=et[0]-Y[0],Q=et[1]-Y[1],k=Math.hypot(Mt,Q),K=Math.atan2(Q,Mt),J=D*(A===1?.26:.5);let nt=P()<.5?1:-1;for(let tt=J*.6;tt<k;tt+=J*(.8+.4*P())){nt=-nt;const ht=tt/k,Et=Y[0]+Mt*ht,H=Y[1]+Q*ht,O=K+nt*(.7+.5*P()),G=D*(A===2?.35:.12),W=Et+Math.cos(O)*G,j=H+Math.sin(O)*G;m(Et,H,W,j,1,.7,P),z.push([W,j,O+nt*(A===1?-.35:-.1)+(P()-.5)*.3,D*(.75+.45*P()*(1-.4*ht))])}z.push([et[0],et[1],K+(P()-.5)*.3,D*(.9+.3*P())])}for(let Y=z.length-1;Y>0;Y--){const et=P()*(Y+1)|0;[z[Y],z[et]]=[z[et],z[Y]]}for(const[Y,et,ot,vt]of z)v(A,Y,et,ot,vt,P)}function M(x,y,A){const C=$o(A),P=(F,L,z,D,U,V)=>{const Y=F+Math.cos(z)*D,et=L+Math.sin(z)*D;if(m(F,L,Y,et,U,U*.6,C),V>=3||U<.7){r.fillStyle="#fff",r.fillRect(Y-1,et-1,2.4,2.4);return}const ot=3+(C()*2|0);for(let vt=0;vt<ot;vt++){const Mt=.3+.6*(vt+C()*.6)/ot,Q=vt%2?1:-1;P(F+(Y-F)*Mt,L+(et-L)*Mt,z+Q*(.45+.35*C()),D*(.45+.2*C())*(1.1-.5*Mt),U*.62,V+1)}P(Y,et,z+(C()-.5)*.4,D*.45,U*.7,V+1)};P(x+t/2,y+t-2,-Math.PI/2+(C()-.5)*.2,t*.5,3.4,0)}_(0,0,0,11),_(t,0,1,23),_(0,t,2,37),M(t,t,51);const b=i.getContext("2d").getImageData(0,0,n,n).data,w=o.getContext("2d").getImageData(0,0,n,n).data,S=new Uint8Array(n*n*4);for(let x=0;x<S.length;x+=4)S[x]=b[x],S[x+1]=b[x+1],S[x+2]=b[x+2],S[x+3]=w[x];const T=new Uint8Array(a.getContext("2d").getImageData(0,0,n,n).data),E=x=>{const y=new ri(x,n,n,pn);return y.flipY=!1,y.generateMipmaps=!0,y.minFilter=jn,y.magFilter=Je,y.anisotropy=4,y.needsUpdate=!0,y};return{albedo:E(S),normal:E(T)}}const kv=[{name:"rond",fill:.75,H:8,R:3.8,cell:0,crown:.3,nl:[8,6,4],LR:[.62,.55,.5],ANG:[.85,.85,.8],Q:[.5,.5,.55],up:.05,droop:.03,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.05)),.7),sprayL:.8,spacing:.24,bark:[.33,.31,.28],fissure:.55,tint:[1,1,1]},{name:"grand",fill:.6,H:16,R:5.6,cell:0,crown:.32,nl:[9,6,4],LR:[.66,.55,.5],ANG:[.8,.85,.8],Q:[.52,.5,.55],up:.05,droop:.025,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*1.02)),.6),sprayL:.95,spacing:.24,bark:[.3,.28,.25],fissure:.9,tint:[.95,1,.95]},{name:"aulne",fill:.7,H:12,R:3.6,cell:0,crown:.22,nl:[11,5,4],LR:[.5,.55,.5],ANG:[1.15,.9,.8],Q:[.45,.5,.55],up:.03,droop:.04,shape:n=>.35+1.1*Math.pow(1-n,.7)*Math.min(1,n*4),sprayL:.85,spacing:.24,bark:[.22,.2,.19],fissure:.45,tint:[.82,.9,.8]},{name:"saule",silver:.55,fill:.6,H:12,R:5.2,cell:1,crown:.28,nl:[7,6,5],LR:[.7,.6,.55],ANG:[.75,.7,.75],Q:[.55,.5,.55],up:.08,droop:.07,lean:.25,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.5),sprayL:.95,spacing:.24,bark:[.34,.32,.28],fissure:1,tint:[1.1,1.05,1.1]},{name:"peuplier",fill:.5,H:25,R:3.4,cell:2,crown:.12,nl:[22,4,3],LR:[.32,.55,.5],ANG:[.42,.6,.7],Q:[.4,.5,.55],up:.1,droop:.015,shape:n=>.55+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n*.95)),.6),sprayL:.9,spacing:.24,bark:[.4,.39,.35],fissure:.8,tint:[.95,1.02,.9]},{name:"peuplier2",fill:.55,H:25,R:4.2,cell:2,crown:.25,nl:[14,5,3],LR:[.42,.55,.5],ANG:[.6,.7,.75],Q:[.45,.5,.55],up:.08,droop:.02,shape:n=>.5+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.7),sprayL:.95,spacing:.24,bark:[.36,.34,.3],fissure:.9,tint:[.92,.98,.88]},{name:"frene",fill:.55,H:18,R:5,cell:1,crown:.35,nl:[8,5,4],LR:[.6,.55,.5],ANG:[.7,.8,.8],Q:[.5,.5,.55],up:.07,droop:.03,shape:n=>.45+.9*Math.pow(Math.sin(Math.PI*Math.min(1,n)),.8),sprayL:1,spacing:.24,bark:[.36,.36,.33],fissure:.7,tint:[.85,.95,.8]},{name:"negundo",fill:.42,H:10,R:4.6,cell:0,crown:.2,stems:3,nl:[5,6,4],LR:[.7,.55,.5],ANG:[.9,.85,.8],Q:[.5,.5,.55],up:.03,droop:.05,lean:.35,shape:n=>.6+.8*Math.pow(Math.sin(Math.PI*n),.6),sprayL:.85,spacing:.24,bark:[.38,.35,.3],fissure:.35,tint:[1.2,1.22,.85]}];function Bv(n,t){const e=$o(t),i=2.3,s=n.H,o=[],r=[],a=Mn(0,1,0),c=Mn(),l=Mn(),h=[.7,.5,.4,.35],f=.1+s*.016;function p(w,S,T){const E=S.clone();E.y=E.y*.6+(e()-.3)*.5,E.normalize();const x=Mn().crossVectors(E,a);x.lengthSq()<1e-4&&x.set(1,0,0),x.normalize().applyAxisAngle(E,(e()-.5)*2.2);const y=Mn().crossVectors(x,E).normalize();y.y<0&&(y.negate(),x.negate()),r.push({b:w.clone(),ax:E,n:y,side:x,L:n.sprayL*(.8+.4*e()),ord:T})}function u(w,S,T,E,x,y){const A=Math.max(2,Math.round(T/h[x])),C=T/A,P=[w.clone()],F=[E],L=S.clone(),z=w.clone(),D=x<3?n.nl[x]:0,U=x===0?n.crown:x===1?.25:.3,V=[];for(let Mt=0;Mt<D;Mt++)V.push(U+(.94-U)*(Mt+.25+.5*e())/D);let Y=0,et=E,ot=e()*bl,vt=e()<.5?1:-1;for(let Mt=1;Mt<=A;Mt++){const Q=Mt/A;for(x===0?(L.x+=(e()-.5)*.08+(n.lean||0)*.06*(1-Q),L.z+=(e()-.5)*.08,L.y+=n.up):(L.x+=(e()-.5)*.18,L.z+=(e()-.5)*.18,L.y+=x===1?n.up*(1-Q)-n.droop*Q*1.5:-n.droop*(.5+Q)),L.normalize(),z.addScaledVector(L,C);Y<D&&V[Y]<=Q;){const k=V[Y++],K=Math.max(et*(n.Q[x]+.1*(e()-.5)),.006);if(K>=et*.95)break;et=Math.pow(Math.pow(et,i)-Math.pow(K,i),1/i);let J,nt;const tt=n.ANG[x]*(.85+.3*e());if(x===0){ot+=ku,c.set(Math.cos(ot),0,Math.sin(ot));const H=(k-n.crown)/(1-n.crown),O=tt*(1.15-.35*H);J=L.clone().multiplyScalar(Math.cos(O)).addScaledVector(c,Math.sin(O)).normalize(),nt=s*n.LR[0]*n.shape(H)*(.85+.3*e())}else vt=-vt,c.crossVectors(L,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(vt),l.crossVectors(c,L).normalize(),c.addScaledVector(l,(e()-.35)*.7).normalize(),J=L.clone().multiplyScalar(Math.cos(tt)).addScaledVector(c,Math.sin(tt)).normalize(),nt=T*n.LR[x]*(1.1-.5*k)*(.85+.3*e());const ht=(Q-k)*A*C,Et=z.clone().addScaledVector(L,-ht);x<3&&u(Et,J,Math.max(nt,.4),K,x+1)}if(P.push(z.clone()),F.push(Math.max(et*(1-.2*Q),.005)),x===3||x===2&&Q>.3||x===1&&Q>.7){const k=P[Mt-1],K=Math.max(1,Math.round(C/n.spacing));for(let J=0;J<K;J++){if(e()>n.fill)continue;const nt=(J+.2+.6*e())/K;l.copy(k).lerp(z,nt),c.crossVectors(L,a),c.lengthSq()<1e-4&&c.set(1,0,0),c.normalize().multiplyScalar(J%2?1:-1),p(l,L.clone().multiplyScalar(.6).addScaledVector(c,.8).normalize(),x)}}}x>=2&&p(z,L,x),o.push({pts:P,radii:F,ord:x})}const g=n.stems||1;for(let w=0;w<g;w++){const S=w*ku+e(),T=g>1?(n.lean||0)*(w?1:.4):n.lean||0,E=Mn(Math.cos(S)*T+(e()-.5)*.1,1,Math.sin(S)*T+(e()-.5)*.1).normalize();u(Mn(Math.cos(S)*.15*(g>1),-.3,Math.sin(S)*.15*(g>1)),E,s*(n.name.startsWith("peuplier")?.97:.82)*(w?.8:1),f*(g>1?.7:1),0)}const v=r.map(w=>Math.hypot(w.b.x,w.b.z)).sort((w,S)=>w-S),d=Math.max(...r.map(w=>w.b.y))+.4,m=n.R/(v[Math.floor(v.length*.9)]+.3),_=n.H/d,M=Math.sqrt(m*_),b=w=>{w.x*=m,w.z*=m,w.y=(w.y+.3)*_-.3};for(const w of o)w.pts.forEach(b),w.radii=w.radii.map(S=>S*M);for(const w of r)b(w.b);return{axes:o,sprays:r}}function Hv(n,t){const e=[],i=[],s=[],o=[],r=[],a=[9,6,4,3],c=n.slice().sort((v,d)=>v.ord-d.ord),l=[0,0,0,0],h=Mn(),f=Mn(),p=Mn(),u=Mn();for(const v of c){const d=a[v.ord],m=v.pts,_=v.radii,M=e.length/3;let b=0;h.subVectors(m[1],m[0]).normalize(),f.set(0,1,0).cross(h),f.lengthSq()<1e-4&&f.set(1,0,0).cross(h),f.normalize();for(let w=0;w<m.length;w++){w>0&&(b+=m[w].distanceTo(m[w-1])),u.subVectors(m[Math.min(w+1,m.length-1)],m[Math.max(w-1,0)]).normalize(),f.addScaledVector(u,-f.dot(u)).normalize(),p.crossVectors(u,f);const S=v.ord===0?1+.6*Math.exp(-(m[w].y+.3)*2.2):1;for(let T=0;T<=d;T++){const E=T/d*bl,x=Math.cos(E),y=Math.sin(E),A=f.x*x+p.x*y,C=f.y*x+p.y*y,P=f.z*x+p.z*y,F=_[w]*S;e.push(m[w].x+A*F,m[w].y+C*F,m[w].z+P*F),i.push(A,C,P),s.push(T/d*Math.max(1,Math.round(_[0]*12)),b),o.push(v.ord,_[w])}}for(let w=0;w<m.length-1;w++)for(let S=0;S<d;S++){const T=M+w*(d+1)+S,E=T+d+1;r.push(T,E,T+1,T+1,E,E+1)}l[v.ord]=r.length}for(let v=1;v<4;v++)l[v]=Math.max(l[v],l[v-1]);const g=new bs;return g.setAttribute("position",new Vt(e,3)),g.setAttribute("normal",new Vt(i,3)),g.setAttribute("uv",new Vt(s,2)),g.setAttribute("wdata",new Vt(o,2)),g.setIndex(r),{geometry:g,counts:l}}function Vv(n,t,e){const i=$o(e*7+1);for(let M=n.length-1;M>0;M--){const b=i()*(M+1)|0;[n[M],n[b]]=[n[b],n[M]]}const s=Mn();for(const M of n)s.add(M.b);s.multiplyScalar(1/n.length);let o=0,r=0;for(const M of n)o=Math.max(o,Math.hypot(M.b.x-s.x,M.b.z-s.z)),r=Math.max(r,Math.abs(M.b.y-s.y));const a=[],c=[],l=[],h=[],f=[],p=[],u=[],g=[],v=Mn(),d=Mn(),m=Mn(0,-1,0);n.forEach((M,b)=>{const w=M.L,S=M.L,T=.12+.1*i(),E=.1+.15*i(),x=M.b.clone().addScaledVector(M.ax,S*.5);v.subVectors(x,s),v.x/=o+.5,v.z/=o+.5,v.y/=r+.5;const y=Math.min(1.2,v.length()),A=v.clone().normalize().multiplyScalar(.8).add(Mn(0,.35,0)).normalize(),C=(.25+.75*Bu(.2,1,y))*(.75+.25*Bu(-1,1,v.y)),P=i(),F=.85+.3*i(),L=b/n.length,z=a.length/3;for(let D=0;D<=1;D++)for(let U=0;U<=2;U++){const V=U/2,Y=D,et=V-.5;d.copy(M.b).addScaledVector(M.ax,Y*S).addScaledVector(M.side,et*w).addScaledVector(M.n,-Math.abs(et)*w*T).addScaledVector(m,Y*S*E),a.push(d.x,d.y,d.z),c.push(x.x,x.y,x.z),l.push(M.n.x,M.n.y,M.n.z),h.push(M.ax.x,M.ax.y,M.ax.z,Y),f.push(V,Y),p.push(C,P,F,L),u.push(A.x,A.y,A.z)}for(let D=0;D<2;D++){const U=z+D,V=U+1,Y=U+3,et=U+4;g.push(U,V,Y,V,et,Y)}});const _=new bs;return _.setAttribute("position",new Vt(a,3)),_.setAttribute("center",new Vt(c,3)),_.setAttribute("normal",new Vt(l,3)),_.setAttribute("axis",new Vt(h,4)),_.setAttribute("uv",new Vt(f,2)),_.setAttribute("sdata",new Vt(p,4)),_.setAttribute("crown",new Vt(u,3)),_.setIndex(g),{geometry:_,count:n.length,perSpray:12,top:Math.max(...n.map(M=>M.b.y))+.5}}function Bu(n,t,e){const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}const Kh=`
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
`,Zh=`
  uniform vec3 sunDir, sunColor, skyLight;
`,Gv=Kh+`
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
`,Wv=Zh+`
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
    // Ramilles nues : au loin, le lacis de brindilles plus fines qu'un pixel fait une masse grise continue (IMG_3019 :
    // rideau d'arbres nus sombre dans la brume), pas quelques traits isolés.
    if (cell > 2.5) alpha *= 1. + .9 * lod;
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
`,qv=Kh+`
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
`,Xv=Zh+`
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
`,Ya=[{d:110,keep:1,wood:3},{d:380,keep:.18,wood:2},{d:1300,keep:.06,wood:1},{d:1e9,keep:.03,wood:0}];function Yv(n){return kv.map((t,e)=>{const i=Bv(t,100+e*17),s=Hv(i.axes),o=Vv(i.sprays,t,100+e);return n&&(o.count=Math.round(o.count*.6)),{sp:t,wood:s,leaves:o,top:o.top}})}async function jv(n,{low:t,orthoColor:e,list:i}){const s=i||await(await fetch(n.url("trees.json"))).json(),o=new Ce;o.name="arbres";const r=Ov(t?512:1024),a={sunDir:{value:new q(0,1,0)},sunColor:{value:new zt(1,1,1)},skyLight:{value:new zt(.4,.45,.55)},time:{value:0},wind:{value:.5}},c=mo.clone(Kt.fog),l={albedo:{value:r.albedo},relief:{value:r.normal},autumn:{value:0},leafAmount:{value:1}},h=Yv(t),f=$o(99),p=s.map(([M,b,w,S,T,E])=>{const x=n.heightAt(M,b);let y;if(E!=null)y=E;else if(T===1)y=f()<.6?4:5;else if(x<1.6){const z=f();y=z<.35?3:z<.55?2:z<.75?w>9?6:2:7}else{const z=f();y=w>14?z<.5?1:6:z<.3?6:z<.45?7:0}const A=h[y].sp,C=w/h[y].top,P=Math.min(C*1.5,Math.max(C*.65,S/A.R)),F=new zt;e(M,b,F);const L=F.r*.3+F.g*.59+F.b*.11;return F.lerp(new zt(.085,.155,.055),L<.02?.8:.5).multiplyScalar(.85+.3*f()),F.r*=A.tint[0],F.g*=A.tint[1],F.b*=A.tint[2],A.silver&&F.lerp(new zt(.15,.17,.13),A.silver),{k:y,x:M,y:x,z:b,rot:f()*bl,sx:P,sy:C,seed:f(),col:F}}),u=[];h.forEach((M,b)=>{const w=p.filter(E=>E.k===b).length,S={...a,...c,...l,lodScale:{value:1},cellLeaf:{value:M.sp.cell}},T={...a,...c,lodScale:{value:1},barkColor:{value:new zt(...M.sp.bark)},fissure:{value:M.sp.fissure},snowy:{value:0}};Ya.forEach((E,x)=>{const y=new Ln(new Float32Array(w*4),4).setUsage(Js),A=new Ln(new Float32Array(w*4),4).setUsage(Js),C=new Ln(new Float32Array(w*3),3).setUsage(Js),P=new bs;for(const Y of["position","center","normal","axis","uv","sdata","crown"])P.setAttribute(Y,M.leaves.geometry.getAttribute(Y));P.setIndex(M.leaves.geometry.getIndex());const F=Math.max(1,Math.round(M.leaves.count*E.keep));P.setDrawRange(0,F*M.leaves.perSpray),P.setAttribute("iPos",y),P.setAttribute("iSize",A),P.setAttribute("iTint",C),P.instanceCount=0,P.boundingSphere=new li(new q,1e6);const L=new Ge({uniforms:{...S,lodScale:{value:Math.min(5,1/Math.sqrt(F/M.leaves.count))}},vertexShader:Gv,fragmentShader:Wv,fog:!0,side:Fe}),z=new xt(P,L);z.frustumCulled=!1,o.add(z);const D=new bs;for(const Y of["position","normal","uv","wdata"])D.setAttribute(Y,M.wood.geometry.getAttribute(Y));D.setIndex(M.wood.geometry.getIndex()),D.setDrawRange(0,M.wood.counts[E.wood]),D.setAttribute("iPos",y),D.setAttribute("iSize",A),D.setAttribute("iTint",C),D.instanceCount=0,D.boundingSphere=P.boundingSphere;const U=new Ge({uniforms:T,vertexShader:qv,fragmentShader:Xv,fog:!0}),V=new xt(D,U);V.frustumCulled=!1,o.add(V),u.push({k:b,li:x,iPos:y,iSize:A,iTint:C,geos:[P,D]})})});const g=new q(1e9,0,0);function v(M){const b=M.position.x,w=M.position.z;if(Math.hypot(b-g.x,w-g.z)<12&&Math.abs(M.position.y-g.y)<12)return;g.copy(M.position);const S=u.map(()=>0);for(const T of p){const E=Math.hypot(T.x-b,T.z-w,(T.y-M.position.y)*.5);let x=0;for(;E>Ya[x].d;)x++;const y=T.k*Ya.length+x,A=u[y],C=S[y]++;A.iPos.array.set([T.x,T.y,T.z,T.rot],C*4),A.iSize.array.set([T.sx,T.sy,T.seed,0],C*4),A.iTint.array.set([T.col.r,T.col.g,T.col.b],C*3)}u.forEach((T,E)=>{for(const x of[T.iPos,T.iSize,T.iTint])x.needsUpdate=!0,x.clearUpdateRanges?.();for(const x of T.geos)x.instanceCount=S[E]})}function d(M,b){const w=Math.round((Date.UTC(2001,M,b)-Date.UTC(2001,0,1))/864e5),S=(x,y,A)=>Math.min(1,Math.max(0,(A-x)/(y-x))),T=w<200?S(95,130,w):1-.98*S(275,310,w),E=w<200?0:S(255,300,w);return{leaves:T,autumn:E}}const m=new _l;function _(M,b,w){w&&v(w),a.sunDir.value.copy(M.sunDir),a.sunColor.value.copy(M.sunColor),a.skyLight.value.copy(M.skyLight),a.time.value=m.getElapsedTime(),b.windSpeed!=null&&(a.wind.value=Math.min(2,.2+b.windSpeed/6));const S=d(b.month,b.day);l.leafAmount.value=S.leaves,l.autumn.value=S.autumn}return{group:o,update:_,sort:v,trees:p,species:h}}const Vr={x:-693.8,z:-283.4,heading:103.88,pitch:-3.4,fov:34};function Jh(n,t){const e=(Vr.heading+(n-.5)*25.83)*Math.PI/180;return[Vr.x+Math.sin(e)*t,Vr.z-Math.cos(e)*t]}function $v(n){const t=n.meta.lake.islands[0]||[[120,-300]],e=t.reduce((o,[r,a])=>[o[0]+r/t.length,o[1]+a/t.length],[0,0]),i=n.meta.works.find(o=>o.nature==="Barrage"),s=i?i.line.reduce((o,[r,a])=>[o[0]+r/i.line.length,o[1]+a/i.line.length],[0,0]):[1029,192];return[{id:"photo1",label:"Rive ouest, face à la Motte",mode:"pied",...Vr,ambiance:{date:"2026-06-20",h:17.75,sky:"cumulus",wind:2,from:90}},{id:"roseaux",label:"Rive nord-ouest, les roseaux",mode:"pied",x:-697.2,z:-452.3,heading:112,pitch:-.7,fov:28.4,ambiance:{date:"2019-05-30",h:20.27,sky:"voile",wind:0,from:225,exposure:1.35}},{id:"basevoile",label:"Pelouse de la base de voile",mode:"pied",x:-660.5,z:-328.9,heading:150,pitch:.8,fov:70,ambiance:{date:"2025-11-09",h:11.9,sky:"nuageux",wind:1,from:225,exposure:.52,secchi:.45}},{id:"ponton",label:"Ponton de la base de voile",mode:"pied",x:-657,z:-348.5,heading:88,pitch:-2.4,fov:69.4,ambiance:{date:"2025-11-09",h:12.2,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"cygne",label:"Le cygne dans la brume (novembre)",mode:"pied",x:-732.9,z:-187.8,eye:2.4,heading:122,pitch:-8.8,fov:29.1,ambiance:{date:"2021-11-12",h:11.75,sky:"brume",wind:1,from:225,secchi:.45,exposure:1.25}},{id:"roseauxsud",label:"Les roseaux de la rive sud (novembre)",mode:"pied",x:-368.5,z:294.8,heading:39.7,pitch:-13,fov:54.9,ambiance:{date:"2021-11-13",h:11.7,sky:"couvert",wind:1,from:225,secchi:.45}},{id:"chemin",label:"Le chemin du bord du lac",mode:"pied",x:-131,z:287.5,heading:57,pitch:-7,fov:51.4,ambiance:{date:"2019-05-31",h:10.3,sky:"beau",wind:1,from:225}},{id:"louisette",label:"La Louisette, le petit canot vert",mode:"pied",x:-700.81,z:-259.26,heading:110.7,pitch:-16,fov:69.4,ambiance:{date:"2022-05-26",h:14.95,sky:"nuageux",wind:1,from:225}},{id:"pedalo",label:"La base de voile vue d'un pédalo",mode:"eau",x:-645.6,z:-275.6,eye:1.3,heading:301,pitch:-1,fov:69.4,ambiance:{date:"2022-05-26",h:15.13,sky:"sombre",wind:3,from:135}},{id:"rue",label:"L'avenue, en face de l'aire de camping-cars",mode:"pied",x:-743.2,z:-232,heading:287,pitch:0,fov:50,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"aire",label:"L'arrêt de bus et l'aire, vers le lac",mode:"pied",x:-748.6,z:-246.5,heading:80,pitch:0,fov:62,ambiance:{date:"2025-05-20",h:11.5,sky:"beau",wind:1,from:225}},{id:"hauteur",label:"En hauteur, depuis une fenêtre de l'étage",mode:"vol",x:-778.75,z:-246.4,above:6,heading:93,pitch:-10,fov:49,ambiance:{date:"2019-05-31",h:11.45,sky:"cumulus",wind:2,from:225}},{id:"amarrage",label:"Le ponton d'amarrage (rive sud)",mode:"pied",x:-556.6,z:256.57,heading:10,pitch:-7,fov:69.4,ambiance:{date:"2025-11-09",h:11.55,sky:"bourgeonnant",wind:0,from:225,secchi:.45}},{id:"nuit",label:"Pleine lune sur la Motte",mode:"pied",x:-730,z:-233,eye:2.6,heading:98.6,pitch:0,fov:15.8,ambiance:{date:"2022-09-11",h:21.1,sky:"beau",wind:0,from:225}},{id:"colvert",label:"Un couple de colverts, tout près",mode:"pied",x:-730,z:-200.4,eye:.8,heading:101,pitch:-10,fov:38,ambiance:{date:"2026-04-18",h:10.5,sky:"cumulus",wind:1,from:225}},{id:"cygne-pres",label:"Un cygne, de près",mode:"pied",x:-732,z:-188,heading:105,pitch:-7,fov:32,ambiance:{date:"2026-05-10",h:17,sky:"voile",wind:0,from:225}},{id:"caravelle",label:"À la barre de la Caravelle",mode:"bateau",x:-560,z:-300,heading:120,pitch:-4,fov:62,ambiance:{date:"2026-06-20",h:15,sky:"cumulus",wind:3,from:225}},{id:"eau",label:"Au milieu du lac",mode:"eau",x:-180,z:40,heading:80,pitch:-3},{id:"ile",label:"Près de l'île aux hérons",mode:"eau",x:e[0]-70,z:e[1]+60,heading:50,pitch:-2},{id:"plage",label:"La plage",mode:"pied",x:790,z:470,heading:300,pitch:-3},{id:"barrage",label:"Le barrage (Durgeon)",mode:"pied",x:s[0]-25,z:s[1]+10,heading:60,pitch:-6},{id:"survol",label:"Survol du lac",mode:"vol",x:-900,z:700,y:180,heading:50,pitch:-16},{id:"motte",label:"Depuis la Motte de Vesoul",mode:"vol",x:2600,z:520,y:175,heading:285,pitch:-6}]}function Kv(n,t,e,i,s){const o=new Set,r={mode:"pied",x:0,z:0,y:2,heading:0,pitch:0,speed:0,roll:0,bob:0,chase:!1,eye:1.65,eyeEau:1.05},a={forward:0,turn:0};let c=null;addEventListener("keydown",u=>{u.target.closest?.("input,select")||(o.add(u.code),r.mode==="bateau"&&u.code==="KeyV"&&(r.chase=!r.chase),r.mode==="bateau"&&u.code==="KeyR"&&(s.state.auto=!0))}),addEventListener("keyup",u=>o.delete(u.code)),addEventListener("blur",()=>o.clear()),t.addEventListener("pointerdown",u=>{c={x:u.clientX,y:u.clientY,id:u.pointerId},t.setPointerCapture(u.pointerId)}),t.addEventListener("pointermove",u=>{if(!c||c.id!==u.pointerId)return;const g=120/t.clientHeight*(n.fov/60);r.heading-=(u.clientX-c.x)*g*.9,r.pitch=Xe.clamp(r.pitch-(u.clientY-c.y)*g*.9,-85,80),c.x=u.clientX,c.y=u.clientY});const l=u=>{c?.id===u.pointerId&&(c=null)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("wheel",u=>{u.preventDefault(),n.fov=Xe.clamp(n.fov*Math.exp(u.deltaY*.001),12,75),n.updateProjectionMatrix()},{passive:!1});function h(u){Object.assign(r,{mode:u.mode,x:u.x,z:u.z,heading:u.heading,pitch:u.pitch,speed:0,eye:u.eye??1.65,eyeEau:u.eye??1.05}),u.mode==="bateau"&&(s.launch(u.x,u.z,u.heading),r.heading=0),r.y=u.above!=null?e.heightAt(u.x,u.z)+u.above:u.y??0,n.fov=u.fov??55,n.updateProjectionMatrix()}const f=(u,g)=>e.heightAt(u,g)<-.25;function p(u){const g=A=>o.has(A),v=(g("KeyW")||g("ArrowUp")||g("KeyZ")?1:0)-(g("KeyS")||g("ArrowDown")?1:0)+a.forward,d=(g("KeyD")?1:0)-(g("KeyA")||g("KeyQ")&&r.mode!=="vol"?1:0),m=(g("ArrowRight")?1:0)-(g("ArrowLeft")?1:0)+a.turn;if(r.mode==="bateau"){s.update(u,{rudder:Xe.clamp(m+d,-1,1),sheet:-v}),s.eye(n,r,r.chase),Object.assign(r,{x:s.state.x,z:s.state.z});return}s?.update(u),r.heading+=m*u*45;const _=r.mode==="vol"?g("ShiftLeft")?160:45:r.mode==="eau"?2.2:g("ShiftLeft")?5:1.6,M=v*_;r.speed+=(M-r.speed)*Math.min(1,u*(r.mode==="eau"?.8:4));const b=r.heading*Math.PI/180,w=Math.sin(b),S=-Math.cos(b);let T=r.x+(w*r.speed+-S*d*_*.6)*u,E=r.z+(S*r.speed+w*d*_*.6)*u;r.mode==="pied"&&f(T,E)&&(T=r.x,E=r.z,r.speed=0),r.mode==="eau"&&!f(T,E)&&(T=r.x,E=r.z,r.speed=0),r.x=T,r.z=E;const x=e.heightAt(r.x,r.z);let y;if(r.mode==="pied")y=Math.max(x,.2)+r.eye;else if(r.mode==="eau"){const A=i.heightAt(r.x,r.z),C=i.heightAt(r.x-S*.8,r.z+w*.8)-i.heightAt(r.x+S*.8,r.z-w*.8);r.bob+=(A-r.bob)*Math.min(1,u*3),r.roll+=(C*.35-r.roll)*Math.min(1,u*2),y=r.eyeEau+r.bob}else{const A=(g("KeyE")||g("Space")?1:0)-(g("KeyC")||g("KeyQ")?1:0);r.y=Math.max(x+3,r.y+A*u*_*.6),y=r.y}n.position.set(r.x,y,r.z),n.rotation.set(0,0,0,"YXZ"),n.rotation.order="YXZ",n.rotation.y=-b,n.rotation.x=r.pitch*Math.PI/180,n.rotation.z=r.mode==="eau"?r.roll:0}return{go:h,update:p,state:r,touch:a}}function Zv(n,t,e){const i=new Ce;i.position.set(n,0,t);const s=new Ge({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),o=[];for(let c=0;c<=12;c++){const l=c/12;o.push(new Dt(.3+.6*l*l+.15*Math.sin(l*3),l*e))}o.push(new Dt(0,e*1.02));const r=new xt(new vl(o,16),s);i.add(r);const a=new xt(new Be(3.2,4.5,1.6,20,1,!0).translate(0,.6,0),s);return i.add(a),{group:i,update(c){s.uniforms.time.value=c}}}function Jv(n,t){const e=new Ce;e.position.set(n,0,t);const i=new ne({color:16773754,emissive:3814672,roughness:.45}),s=new xt(new Be(.07,.09,1.1,10).translate(0,.2,0),i);return e.add(s),e}function Qv(n,t){const e=new Ce;e.name="elements";const i=Zv(325,139,19);e.add(i.group);const s=Jv(...Jh(.778,74));e.add(s);function o(r,a,c=0){i.update(a),i.group.visible=c<.3,s.position.y=t.heightAt(s.position.x,s.position.z)-.05}return{group:e,update:o}}const t2=`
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
`,e2=`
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
    vec3 light = sunColor * (NL * .85 + back) * mix(.28, 1.55, smoothstep(.15, .85, sunPatch)) + skyLight * 1.05;
    gl_FragColor = vec4(col * light * ao, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function n2(n){const e=[];let i=1e9,s=1e9,o=-1e9,r=-1e9;const a=new q,c=new q,l=new q,h=new q,f=new q;for(const v of n)v.updateMatrixWorld(!0),v.traverse(d=>{if(!d.isMesh||!d.geometry?.attributes.position||d.isInstancedMesh)return;const m=d.geometry.attributes.position,_=d.geometry.index,M=_?_.count:m.count;for(let b=0;b+2<M;b+=3){const w=_?_.getX(b):b,S=_?_.getX(b+1):b+1,T=_?_.getX(b+2):b+2;a.fromBufferAttribute(m,w).applyMatrix4(d.matrixWorld),c.fromBufferAttribute(m,S).applyMatrix4(d.matrixWorld),l.fromBufferAttribute(m,T).applyMatrix4(d.matrixWorld),h.subVectors(c,a),f.subVectors(l,a),h.cross(f);const E=h.length();E<1e-6||Math.abs(h.y)/E<.6||(e.push(a.x,a.z,c.x,c.z,l.x,l.z),i=Math.min(i,a.x,c.x,l.x),o=Math.max(o,a.x,c.x,l.x),s=Math.min(s,a.z,c.z,l.z),r=Math.max(r,a.z,c.z,l.z))}});if(!e.length)return()=>!1;const p=Math.ceil((o-i)/.2)+1,u=Math.ceil((r-s)/.2)+1;if(p*u>4e7)return()=>!1;const g=new Uint8Array(p*u);for(let v=0;v<e.length;v+=6){const[d,m,_,M,b,w]=e.slice(v,v+6),S=Math.floor((Math.min(d,_,b)-i)/.2),T=Math.ceil((Math.max(d,_,b)-i)/.2),E=Math.floor((Math.min(m,M,w)-s)/.2),x=Math.ceil((Math.max(m,M,w)-s)/.2),y=(M-w)*(d-b)+(b-_)*(m-w);if(!(Math.abs(y)<1e-9))for(let A=E;A<=x;A++)for(let C=S;C<=T;C++){const P=i+(C+.5)*.2,F=s+(A+.5)*.2,L=((M-w)*(P-b)+(b-_)*(F-w))/y,z=((w-m)*(P-b)+(d-b)*(F-w))/y;L>-.08&&z>-.08&&L+z<1.08&&(g[C+A*p]=1)}}return(v,d)=>{const m=Math.floor((v-i)/.2),_=Math.floor((d-s)/.2);return m>=0&&_>=0&&m<p&&_<u&&g[m+_*p]===1}}function i2(n,{low:t,shoreAt:e,orthoColor:i,covers:s=[]}){const o=n2(s),r=t?6e4:38e4,a=t?16:26,c=new bs,l=[],h=[];for(let x=0;x<=4;x++){const y=x/4;x<4?l.push(-.5,y,0,.5,y,0):l.push(0,1,0)}for(let x=0;x<4;x++){const y=x*2,A=y+1,C=y+2,P=y+3;x<3?h.push(y,A,C,A,P,C):h.push(y,A,C)}c.setAttribute("position",new Vt(l,3)),c.setIndex(h);const f=new Ln(new Float32Array(r*4),4),p=new Ln(new Float32Array(r*4),4);f.setUsage(Js),p.setUsage(Js),c.setAttribute("blade",f),c.setAttribute("shape",p),c.instanceCount=0,c.boundingSphere=new li(new q,1e5);const u=new Ge({uniforms:{time:{value:0},windForce:{value:.3},windDir:{value:new Dt(1,0)},fadeStart:{value:a*.7},fadeEnd:{value:a},sunDir:{value:new q(0,1,0)},sunColor:{value:new zt},skyLight:{value:new zt},dull:{value:0}},vertexShader:t2,fragmentShader:e2,side:Fe}),g=new xt(c,u);g.name="herbe",g.frustumCulled=!1;const v=new zt;let d=1e9,m=1e9,_=1e9;const M=(x,y,A)=>{let C=(Math.imul(x|0,73856093)^Math.imul(y|0,19349663)^Math.imul(A,83492791))>>>0;return C=Math.imul(C^C>>>13,1274126177)>>>0,((C^C>>>16)>>>0)/4294967296};function b(x,y){const A=n.heightAt(x,y);if(A<.12||e(x,y)<(Iv(x,y)>.5?1.1:.4)+.25*M(x*9,y*9,7)||o(x,y)||Lv(x,y,.3*M(x*7,y*7,3)))return null;if(!S(x,y))return A;if(w)return null;let C=0;for(const[P,F]of[[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]])C+=S(x+P,y+F);return C>=3?null:A}let w=!1;function S(x,y){i(x+.8*(M(x*31,y*31,11)-.5),y+.8*(M(x*37,y*37,13)-.5),v);const A=Math.max(v.r,v.g,v.b),C=Math.min(v.r,v.g,v.b);return w=(A-C)/Math.max(A,.001)<.15&&v.r*.3+v.g*.59+v.b*.11>.3,w&&Dv(x,y)&&(w=!1),w||v.g-Math.max(v.r,v.b)*.92<-.02&&v.r+v.g+v.b>.35?1:0}function T(x,y,A){d=x,m=y,_=A;const C=f.array,P=p.array;let F=0;const L=.25,z=Math.ceil(a/L),D=Math.sin(A),U=-Math.cos(A),Y=5e3*(2*Math.PI*.47)*8*Math.log((1+(a/4)**2)/(1+(.6/4)**2)),et=Math.min(1,r*.92/Y);for(let ot=-z;ot<=z&&F<r;ot++)for(let vt=-z;vt<=z&&F<r;vt++){const Mt=Math.floor(x/L)+vt,Q=Math.floor(y/L)+ot,k=(Mt+.5)*L,K=(Q+.5)*L,J=k-x,nt=K-y,tt=Math.hypot(J,nt);if(tt>a||tt<.6||(J*D+nt*U)/tt<Math.cos(Math.PI*.47))continue;const ht=5e3/(1+(tt/4)**2)*L*L*(tt<4?1:et);let Et=Math.floor(ht)+(M(Mt,Q,1)<ht%1?1:0);if(!Et)continue;const H=b(k,K);if(H!==null)for(let O=0;O<Et&&F<r;O++){const G=k+(M(Mt,Q,10+O)-.5)*L,W=K+(M(Mt,Q,30+O)-.5)*L,j=M(Mt,Q,50+O),lt=.06+.09*M(Mt,Q,70+O)**1.5+(j>.993?.03:0);C[F*4]=G,C[F*4+1]=W,C[F*4+2]=H,C[F*4+3]=lt,P[F*4]=M(Mt,Q,90+O)*Math.PI*2,P[F*4+1]=.2+1.1*M(Mt,Q,110+O)**2,P[F*4+2]=.005+.006*M(Mt,Q,130+O)+(j>.993?.012:0),P[F*4+3]=j,F++}}c.instanceCount=F,f.needsUpdate=!0,p.needsUpdate=!0}function E(x,y,A,C,P,F){const L=u.uniforms;if(F){const V=(Date.UTC(2001,F.month,F.day)-Date.UTC(2001,0,1))/864e5;L.dull.value=V>200?Xe.smoothstep(V,280,320):1-Xe.smoothstep(V,70,110)}L.time.value=A,L.sunDir.value.copy(C.sunDir),L.sunColor.value.copy(C.sunColor),L.skyLight.value.copy(C.skyLight),P&&(L.windDir.value.copy(P.state.dir),L.windForce.value=Math.min(1,.15+P.state.U/8));const z=n.heightAt(x.position.x,x.position.z);if(g.visible=x.position.y-z<12,!g.visible)return;const D=Math.hypot(x.position.x-d,x.position.z-m);let U=Math.abs(y-_)%(Math.PI*2);U>Math.PI&&(U=Math.PI*2-U),(D>3||U>.35)&&T(x.position.x,x.position.z,y)}return{mesh:g,update:E}}const $s={length:4.6,mass:210,crew:150,sail:12,boom:2.9,ceHeight:2.3},s2=1.2,$e=Math.PI/180,Hu=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Qh=$s.length,wl=n=>n<.4?-.17+.09*((.4-n)/.4)**2:-.17+.47*((n-.4)/.6)**2,xs=n=>n<.45?.51+.05*((.45-n)/.45)**2:.51+.21*((n-.45)/.55)**2,Gr=n=>n<.5?.9-.28*((.5-n)/.5)**2:.9-.52*((n-.5)/.5)**2.2,tf=(n,t)=>(n-.5)*Qh+.1*t*Hu(.9,1,n)-.07*t*(1-Hu(0,.1,n));function Ko(n,t){const e=wl(n),i=xs(n),s=Gr(n),o=.84*s,r=e+.06+.05*n,a=[0,e],c=[o*.85,e+(r-e)*.85],l=[s+(o-s)*.7,i+(r-i)*.7],h=[s,i],f=1-t,p=f*f*f*a[0]+3*f*f*t*c[0]+3*f*t*t*l[0]+t*t*t*h[0],u=f*f*f*a[1]+3*f*f*t*c[1]+3*f*t*t*l[1]+t*t*t*h[1];return[tf(n,t),u,p]}function us(n,t){let e=Ko(n,0);if(t<=e[1])return 0;for(let i=1;i<=64;i++){const s=Ko(n,i/64);if(s[1]>=t)return e[2]+(s[2]-e[2])*(t-e[1])/Math.max(1e-6,s[1]-e[1]);e=s}return e[2]}const ui=n=>n/Qh+.5;function o2(){const i=[],s=[],o=[],r=[];for(let l=0;l<=48;l++){const h=l/48,f=xs(h),p=[];for(let u=-18;u<=18;u++){const g=Ko(h,Math.abs(u)/18),v=[g[0],g[1],Math.sign(u)*g[2]];p.push(v),i.push(...v),s.push(v[1],f-v[1])}r.push(p)}for(let l=0;l<48;l++)for(let h=0;h<36;h++){const f=l*37+h,p=(l+1)*37+h,u=f+1,g=p+1;o.push(f,p,u,p,g,u)}const a=new Se;a.setAttribute("position",new Vt(i,3)),a.setAttribute("aHull",new Vt(s,2)),a.setIndex(o),a.computeVertexNormals();const c=(l,h,f)=>{const p=[],u=[],g=xs(h),v=l.reduce((M,b)=>M+b[0],0)/l.length,d=(wl(h)+g)/2,m=l.length;for(let M=0;M<m;M++){const b=l[M],w=l[(M+1)%m],S=f?[[v,d,0],w,b]:[[v,d,0],b,w];for(const T of S)p.push(...T),u.push(T[1],g-T[1])}const _=new Se;return _.setAttribute("position",new Vt(p,3)),_.setAttribute("aHull",new Vt(u,2)),_.computeVertexNormals(),_};return{g:a,stern:c(r[0],0,!1),bow:c(r[48],1,!0),ring:r}}function ef(n,t,e,i){const s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);const o=new go(s);return o.colorSpace=qe,o.anisotropy=4,i&&(o.wrapS=o.wrapT=Pn,o.repeat.set(...i)),o}let Xc=1234;const Hi=()=>(Xc=Xc*16807%2147483647)/2147483647;function Vu(n,t){return ef(512,256,(e,i,s)=>{e.fillStyle=n,e.fillRect(0,0,i,s);for(let o=0;o<260;o++){const r=Hi()*s,a=.05+.12*Hi();e.strokeStyle=Hi()<.5?`rgba(40,15,5,${a})`:`rgba(255,210,160,${a*.6})`,e.lineWidth=.5+Hi()*1.8,e.beginPath(),e.moveTo(0,r);for(let c=0;c<=i;c+=32)e.lineTo(c,r+Math.sin(c*.02+o)*2.5*Hi());e.stroke()}if(t){e.fillStyle="rgba(20,8,2,.85)";for(let o=1;o<t;o++)e.fillRect(0,o*s/t-1.5,i,3)}},[1,1])}function ja({main:n,number:t,mirror:e,numberV:i,w:s=512,h:o=1024}){return ef(s,o,r=>{r.fillStyle="#f2f0e9",r.fillRect(0,0,s,o);for(let c=0;c<2500;c++)r.fillStyle=`rgba(${Hi()<.5?"0,0,0":"255,255,255"},.035)`,r.fillRect(Hi()*s,Hi()*o,2,2);r.lineWidth=2;for(let c=.085;c<.97;c+=.085){const l=(1-c)*o;r.strokeStyle="rgba(120,115,105,.55)",r.beginPath(),r.moveTo(0,l+10),r.lineTo(s,l-6),r.stroke(),r.strokeStyle="rgba(150,145,135,.35)",r.beginPath(),r.moveTo(0,l+16),r.lineTo(s,l),r.stroke()}r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,0,s*.025,o),r.fillStyle="rgba(175,170,160,1)",r.fillRect(s*.985,0,s*.015,o),r.fillStyle="rgba(205,200,190,1)",r.fillRect(0,o*.985,s,o*.015);const a=(c,l,h)=>{for(let f=3;f>=1;f--)r.fillStyle=`rgba(${215-f*8},${210-f*8},${198-f*8},.95)`,r.strokeStyle="rgba(130,125,115,.6)",r.beginPath(),r.ellipse(c,l,h*f/3,h*f/3*.5,0,0,Math.PI*2),r.fill(),r.stroke()};if(a(0,o,s*.13),a(s,o,s*.13),r.fillStyle="rgba(200,195,183,.95)",r.fillRect(0,0,s,o*.06),r.strokeStyle="rgba(130,125,115,.6)",r.strokeRect(0,0,s,o*.06),n)for(const c of[.2,.4,.6,.8]){const l=(1-c)*o;r.fillStyle="rgba(225,221,210,1)",r.fillRect(s*.74,l-9,s*.26,18),r.strokeStyle="rgba(110,105,95,.7)",r.strokeRect(s*.74,l-9,s*.26,18)}else for(const[c,l]of[[.3,"#c0392b"],[.5,"#1e8449"],[.7,"#c0392b"]])r.strokeStyle=l,r.lineWidth=4,r.beginPath(),r.moveTo(s*.14,(1-c)*o),r.lineTo(s*.24,(1-c)*o+6),r.stroke();t&&(r.save(),r.translate(s*.5,(1-i)*o),r.scale(e?-1:1,.5),r.fillStyle="#1b2d66",r.font=`bold ${s*.26}px Arial, Helvetica, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(t,0,0),r.restore())})}function $a(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        { float bl = max(0., -dot(normal, directionalLights[0].direction));
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * bl * ${t.toFixed(2)}; }
      #endif`)},n}function Gu(n,t){const{nu:e,nv:i}=t,s=new Se,o=new Float32Array((e+1)*(i+1)*3),r=new Float32Array((e+1)*(i+1)*2),a=[];let c=0;for(let h=0;h<=i;h++)for(let f=0;f<=e;f++)r[c++]=f/e,r[c++]=h/i;for(let h=0;h<i;h++)for(let f=0;f<e;f++){const p=h*(e+1)+f,u=p+1,g=p+e+1,v=g+1;a.push(p,u,v,p,v,g)}s.setAttribute("position",new Ve(o,3)),s.setAttribute("uv",new Ve(r,2)),s.setIndex(a);const l=new Ce;for(const h of n)l.add(new xt(s,h));return l.userData={...t,geo:s},l}function Wu(n,t,e,i,s,o,r){const{nu:a,nv:c,luff:l,chord:h,elev:f,geo:p}=n.userData,u=p.attributes.position.array,g=Math.cos(f),v=Math.sin(f);let d=0;for(let m=0;m<=c;m++){const _=m/c,M=h(_),b=i*$e*Math.pow(_,1.2),w=Math.cos(b),S=Math.sin(b),T=e*(1+.25*Math.sin(Math.PI*_))*(1-.35*_);for(let E=0;E<=a;E++){const x=E/a,y=x*M,A=T*M*Math.sin(Math.PI*Math.pow(x,.85)),C=s*.07*M*Math.sin(x*11-r*24+_*6)*Math.sin(Math.PI*x)+o*.012*Math.sin(r*31+_*13)*x**4,P=A+C;u[d++]=-g*w*y+S*P,u[d++]=_*l+v*y,u[d++]=t*(g*S*y+w*P)}}p.attributes.position.needsUpdate=!0,p.computeVertexNormals()}function r2(n){const t=Math.max(0,n)*$e,e=n<=0?0:1.45*Math.sin(2*t)*(n<22?1:.8+.2*Math.cos(Math.min(1,(n-22)/40)*Math.PI)),i=.12+1.25*Math.sin(t)**2;return{CL:e,CD:i}}const a2=`
  varying vec2 vLocal, vWorldXZ;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vLocal = position.xz;
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorldXZ = w.xz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }`,c2=`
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
  }`;function l2(n,t){const e=new Ce,i=new Ce;e.add(i),Xc=1234;const s=new fs({color:16777215,roughness:.32,clearcoat:1,clearcoatRoughness:.12});s.onBeforeCompile=Ct=>{Ct.vertexShader=Ct.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aHull;
varying vec2 vHull;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHull = aHull;`),Ct.fragmentShader=Ct.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vHull;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 navy = vec3(.025, .05, .14);
        float aa = fwidth(vHull.x) + fwidth(vHull.y);
        float band = smoothstep(.105 + aa, .105 - aa, vHull.y);
        float boot = smoothstep(.025 + aa, .025 - aa, abs(vHull.x - .055));
        vec3 hc = mix(vec3(.93, .93, .91), navy, max(band, boot));
        hc = mix(hc, vec3(.62, .66, .62), smoothstep(.03, .0, vHull.x));
        diffuseColor.rgb = hc;`)};const o=new ne({color:15197663,roughness:.7,side:sn}),r=new ne({color:15658214,roughness:.75,side:Fe}),a=new fs({map:Vu("#6e3417"),roughness:.38,clearcoat:.8,clearcoatRoughness:.2}),c=Vu("#a06a3a",6);c.wrapS=c.wrapT=Pn,c.repeat.set(3,1);const l=new fs({map:c,roughness:.5,clearcoat:.5,clearcoatRoughness:.3,side:Fe}),h=new ne({color:13620442,roughness:.32,metalness:.25}),f=new ne({color:1776671,roughness:.55}),p=new ne({color:9080984,roughness:.3,metalness:.4}),u=new ne({color:15328210,roughness:.9}),g=new ne({color:2772890,roughness:.85}),v=(Ct,oe,le,me)=>(Array.isArray(oe)?Ct.position.set(...oe):Ct.position.set(oe,le,me),Ct),{g:d,stern:m,bow:_,ring:M}=o2();for(const Ct of[d,m,_])i.add(new xt(Ct,s),new xt(Ct,o));const b=new Be(1,1,1,6,1);b.translate(0,.5,0);const w=new q(0,1,0),S=new q,T=new q,E=new q;function x(Ct,oe,le,me){S.set(...oe),T.set(...le),E.subVectors(T,S);const Ae=E.length();return Ct.position.copy(S),Ct.quaternion.setFromUnitVectors(w,E.normalize()),Ct.scale.set(me,Ae,me),Ct}const y=(Ct,oe,le,me,Ae=i)=>{const Re=x(new xt(b,me),Ct,oe,le);return Ae.add(Re),Re};for(const Ct of[-1,1]){const oe=M.map(le=>{const me=le[Ct<0?0:le.length-1];return new q(me[0],me[1]+.012,me[2]+Ct*.012)});i.add(new xt(new er(new Pi(oe),60,.024,7),a))}for(const Ct of[M[0],M[M.length-1]]){const oe=Ct[0],le=Ct[Ct.length-1];y([oe[0],oe[1]+.012,oe[2]-.012],[le[0],le[1]+.012,le[2]+.012],.022,a)}const A=.1;{const oe=[],le=[],me=[];for(let Qe=0;Qe<=30;Qe++){const wt=-2.28+4*Qe/30,pt=Math.max(.05,us(ui(wt),A)-.004);if(oe.push(wt,A,-pt,wt,A,pt),le.push(wt/1.2,0,wt/1.2,1),Qe<30){const dt=Qe*2;me.push(dt,dt+1,dt+2,dt+1,dt+3,dt+2)}}const We=new Se;We.setAttribute("position",new Vt(oe,3)),We.setAttribute("uv",new Vt(le,2)),We.setIndex(me),We.computeVertexNormals(),i.add(new xt(We,l))}const C=.4;for(const Ct of[-1,1]){const le=[],me=[],Ae=[],Re=[];for(let dt=0;dt<=20;dt++){const Ht=-2.25+2.6*dt/20,Xt=ui(Ht),Zt=us(Xt,C)-.01,I=Zt-.3;if(le.push(Ht,C,Ct*I,Ht,A,Ct*(I+.02)),Ae.push(Ht,C+.012,Ct*I,Ht,C+.012,Ct*Zt),dt<20){const $=dt*2;Ct>0?me.push($,$+2,$+1,$+1,$+2,$+3):me.push($,$+1,$+2,$+1,$+3,$+2),Re.push($,$+2,$+1,$+1,$+2,$+3)}}const wt=new Se;wt.setAttribute("position",new Vt(le,3)),wt.setIndex(me),wt.computeVertexNormals(),i.add(new xt(wt,r));const pt=new Se;pt.setAttribute("position",new Vt(Ae,3)),pt.setAttribute("uv",new Vt(Ae.flatMap((dt,Ht)=>Ht%3===0?[dt/1.5,Ht/3%2]:[]),2)),pt.setIndex(Re),pt.computeVertexNormals(),i.add(new xt(pt,new fs({map:a.map,roughness:.4,clearcoat:.7,side:Fe})))}{const oe=us(ui(-2.12),C)-.01,le=new xt(new we(.28,C-A,2*oe),r);le.position.set(-2.12,(C+A)/2,0),i.add(le)}const P=.95;{const Ct=us(ui(P),.44)-.005,oe=new xt(new we(.24,.035,2*Ct),a);oe.position.set(P,.44,0),i.add(oe);const le=new xt(new we(.85,.36-A,.07),a);le.position.set(.35,(A+.36)/2,0),i.add(le);const me=new xt(new we(.9,.02,.11),a);me.position.set(.35,.37,0),i.add(me);const Ae=new qo([[0,0],[.68,0],[.62,-.85],[.35,-1],[.08,-.9]].map(Qe=>new Dt(...Qe))),Re=new $r(Ae,{depth:.02,bevelEnabled:!1});Re.translate(0,0,-.01);const We=new xt(Re,new fs({color:16053231,roughness:.3,clearcoat:.8}));We.position.set(.02,wl(ui(.35))+.02,0),i.add(We)}{const Ct=ui(1.72),oe=10,le=10,me=[],Ae=[];for(let wt=0;wt<=oe;wt++){const pt=Ct+(1-Ct)*wt/oe,dt=xs(pt),Ht=Gr(pt);for(let Xt=0;Xt<=le;Xt++){const Zt=(Xt/le*2-1)*Ht;me.push(tf(pt,1),dt+.006+.04*(1-(Zt/Ht)**2),Zt)}}for(let wt=0;wt<oe;wt++)for(let pt=0;pt<le;pt++){const dt=wt*(le+1)+pt,Ht=dt+le+1;Ae.push(dt,dt+1,Ht,dt+1,Ht+1,Ht)}const Re=new Se;Re.setAttribute("position",new Vt(me,3)),Re.setIndex(Ae),Re.computeVertexNormals(),i.add(new xt(Re,r));const We=xs(Ct),Qe=Gr(Ct);for(const wt of[-1,1]){const pt=new xt(new we(Math.hypot(.22,Qe*.75),.07,.018),a);pt.position.set(1.72+.11,We+.07,wt*Qe*.375),pt.rotation.y=-wt*Math.atan2(.22,Qe*.75),i.add(pt)}}const L=[Ko(1,1)[0]-.02,xs(1)+.05,0];i.add(v(new xt(new we(.08,.04,.05),p),...L));const z=Ct=>{const oe=ui(P-.12);return[P-.12,xs(oe)+.03,Ct*(Gr(oe)+.005)]},D=1.42,U=6.55,V=new Be(.028,.045,U-A,12);V.translate(0,(U-A)/2+A,0);const Y=new xt(V,h);Y.position.x=P,Y.scale.z=.8,i.add(Y);const et=[P,5.35,0],ot=3.55;for(const Ct of[-1,1]){const oe=[P-.1,ot,Ct*.42];y([P,ot,0],oe,.012,h),y(et,oe,.0035,p),y(oe,z(Ct),.0035,p),i.add(v(new xt(new we(.03,.08,.012),p),...z(Ct)))}y(L,[P,5,0],.0035,p),y([P+.04,.55,.02],[P+.04,U-.05,.02],.003,u);const vt=new Ce;vt.position.set(P,U+.02,0),vt.add(v(new xt(new we(.32,.004,.004),f),.08,0,0));const Mt=new xt(new we(.07,.05,.003),new ne({color:13643818,roughness:.6}));Mt.position.set(.22,.02,0),vt.add(Mt),i.add(vt);const Q=new Ce;Q.position.set(P-.04,D,0),i.add(Q);const k=$s.boom,K=new Be(.032,.032,k,10);K.rotateZ(Math.PI/2),K.translate(-k/2,0,0);const J=new xt(K,h);J.scale.z=.75,Q.add(J),Q.add(v(new xt(new we(.08,.06,.05),f),-.02,0,0));const nt=new Ki(.028,8,6),tt=new xt(nt,f);tt.position.set(-k+.12,-.06,0),Q.add(tt);const ht=$a(new ne({map:ja({main:!0,number:"F 1953",numberV:.6}),roughness:.8,side:si}),.45),Et=$a(new ne({map:ja({main:!0,number:"F 1953",mirror:!0,numberV:.5}),roughness:.8,side:sn}),.45),H=k*.98,O=Gu([ht,Et],{nu:14,nv:26,luff:5.08,elev:0,chord:Ct=>H*(1-Ct)+.13*Ct+.46*Math.sin(Math.PI*Math.pow(Ct,.9))*(1-.55*Ct)});O.position.set(-.03,.05,0),Q.add(O);const G=[L[0]-.06,L[1]+.04,0],W=[P+.03,4.95,0],j=new Ce;j.position.set(...G);const lt=Math.atan2(G[0]-W[0],W[1]-G[1]);j.rotation.z=lt,i.add(j);const it=Math.hypot(G[0]-W[0],W[1]-G[1])*.98,ft=$a(new ne({map:ja({main:!1,w:256}),roughness:.8,side:Fe}),.45),St=Gu([ft],{nu:10,nv:20,luff:it,elev:lt+8*$e,chord:Ct=>1.3*(1-Ct)+.04*Ct});j.add(St);const yt=[-2.18,C+.04,0];i.add(v(new xt(nt,f),...yt)),y([-2.18,C+.02,-.5],[-2.18,C+.02,.5],.008,p);const N=[0,1].map(()=>{const Ct=new xt(b,u);return i.add(Ct),Ct}),R=new xt(b,f);i.add(R);const X=new xt(b,g);i.add(X);const Z=new xt(b,g);i.add(Z);const rt=new Ce,ct=Ko(0,1);rt.position.set(ct[0]-.06,0,0),i.add(rt);{const Ct=new qo([[0,.62],[0,-.62],[-.05,-.74],[-.2,-.78],[-.31,-.66],[-.32,-.25],[-.2,.12],[-.14,.3],[-.12,.62]].map(Ae=>new Dt(...Ae))),oe=new $r(Ct,{depth:.022,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:4});oe.translate(0,0,-.011);const le=new fs({color:16053231,roughness:.3,clearcoat:.8});rt.add(new xt(oe,le));const me=new xt(new we(.16,.34,.075),a);me.position.set(-.04,.5,0),rt.add(me)}const Wt=new Be(.017,.026,1.12,8);Wt.rotateZ(-Math.PI/2),Wt.translate(.56,0,0);const At=new xt(Wt,a);At.position.set(-.02,.6,0),At.rotation.z=.07,rt.add(At);const mt=new xt(b,f);i.add(mt);const Ut=new xt(new Ki(.018,8,6),f);i.add(Ut);const bt=[];for(let Ct=0;Ct<=24;Ct++){const oe=-2.4+4.8*Ct/24,le=ui(oe);bt.push(le<0||le>1?0:us(le,0))}const kt=new Ge({uniforms:{speed:{value:0},wl:{value:bt},light:{value:new zt(1,1,1)}},vertexShader:a2,fragmentShader:c2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ie=new Dn(24,18,1,1);ie.rotateX(-Math.PI/2),ie.translate(-9,0,0);const Qt=new xt(ie,kt);Qt.renderOrder=2,Qt.frustumCulled=!1,e.add(Qt);let Gt=null,ce=null;const B={x:-560,z:-300,heading:120,u:0,v:0,r:0,heel:0,pitch:0,y:0,rudder:0,sheet:.55,auto:!0,boomAngle:0,side:1,jibAngle:0,awa:0,twa:0,aws:0,tws:0,alpha:0,drive:0,luff:0,gust:1},Nt=(Ct,oe)=>-n.heightAt(Ct,oe);e.visible=!1;function qt(Ct,oe,le){e.visible=!0;for(let me=0;me<400;me+=4)for(let Ae=0;Ae<360;Ae+=15){const Re=Ct+me*Math.sin(Ae*$e),We=oe-me*Math.cos(Ae*$e);if(Nt(Re,We)>.8){Object.assign(B,{x:Re,z:We,heading:le,u:0,v:0,r:0});return}}}qt(B.x,B.z,B.heading),e.visible=!1;const $t=new Dt,It=new Dt,Tt=new Dt,te=new Dt,pe=new q,Le=new Pe;let be=0;function In(Ct,oe){be+=Ct;const le=!oe;oe||={rudder:0,sheet:0};const me=B.heading*$e;$t.set(Math.sin(me),-Math.cos(me)),It.set(Math.cos(me),Math.sin(me));const Ae=t.state,Re=1+Ae.gustiness*.25*(Math.sin(be*.19+1.3)*.6+Math.sin(be*.071+.4)*.4+Math.sin(be*.43)*.2);B.gust=Re,Tt.copy(Ae.dir).multiplyScalar(Ae.U*Re),B.tws=Ae.U*Re;const We=$t.x*B.u+It.x*B.v,Qe=$t.y*B.u+It.y*B.v;te.set(Tt.x-We,Tt.y-Qe),B.aws=te.length();const wt=-te.x,pt=-te.y;B.awa=Math.atan2(wt*It.x+pt*It.y,wt*$t.x+pt*$t.y)/$e,B.twa=Math.atan2(-Tt.x*It.x-Tt.y*It.y,-Tt.x*$t.x-Tt.y*$t.y)/$e;const dt=B.awa>=0?-1:1;dt!==B.side&&Math.abs(B.awa)>4&&Math.abs(B.awa)<176&&(B.side=dt),Math.abs(B.awa)>=176&&Math.random()<Ct*.4&&(B.side=dt);const Ht=Math.abs(B.awa);oe.sheet&&(B.auto=!1,B.sheet=Xe.clamp(B.sheet+oe.sheet*Ct*.35,0,1));const Xt=le?88:B.auto?Xe.clamp(Ht-17,4,85):4+B.sheet*81,Zt=Math.min(Ht,88),I=Math.min(Xt,Zt);B.boomAngle+=(I-B.boomAngle)*Math.min(1,Ct*2.5),B.alpha=Ht-B.boomAngle,B.luff=Xe.clamp(1-B.alpha/6,0,1);const{CL:$,CD:at}=r2(B.alpha),ut=Math.cos(B.heel)**2,st=.5*s2*B.aws*B.aws*$s.sail*ut,Rt=te.clone().normalize(),Bt=B.boomAngle*$e,Yt=new Dt(-$t.x*Math.cos(Bt)+It.x*B.side*Math.sin(Bt),-$t.y*Math.cos(Bt)+It.y*B.side*Math.sin(Bt)),Ft=new Dt(-Yt.y,Yt.x);Ft.dot(Rt)<0&&Ft.negate();const gt=new Dt(-Rt.y,Rt.x);gt.dot(Ft)<0&&gt.negate();const Lt=st*($*gt.x+at*Rt.x),_t=st*($*gt.y+at*Rt.y),jt=le?0:Lt*$t.x+_t*$t.y,re=le?0:Lt*It.x+_t*It.y;B.drive=jt;const he=$s.mass+$s.crew,de=B.u,se=Math.sign(de)*(28*de*de+6*Math.abs(de)+260*Math.max(0,Math.abs(de)-2.6*.85)**2),Ue=B.v*(260+520*Math.min(Math.abs(de),3))+120*B.v*Math.abs(B.v);B.u+=(jt-se)/(he*1.1)*Ct,B.v+=(re-Ue)/(he*1.6)*Ct;const Te=Xe.clamp(re*$s.ceHeight/3400,-.55,.55);B.heel+=(Te-B.heel)*Math.min(1,Ct*1.5),B.rudder+=(Xe.clamp(oe.rudder,-1,1)-B.rudder)*Math.min(1,Ct*4);const gn=B.rudder*32*$e,mi=Math.abs(B.u)+.15,yn=Math.sign(B.awa)*Math.abs(B.heel)*.06*Math.min(1,Math.abs(B.u)),ns=Math.abs(B.awa)<30?-Math.sign(B.awa)*(30-Math.abs(B.awa))/30*.12:0,Oe=Math.sign(B.u||1)*mi*Math.tan(gn)/1.9+yn*mi+(le?0:ns);B.r+=(Oe-B.r)*Math.min(1,Ct*2.2),B.heading=(B.heading+B.r/$e*Ct+360)%360;const cn=B.heading*$e,dn=Math.sin(cn),Ye=-Math.cos(cn);let ln=B.x+(dn*B.u+Math.cos(cn)*B.v)*Ct,is=B.z+(Ye*B.u+Math.sin(cn)*B.v)*Ct;Nt(ln+dn*2.3*Math.sign(B.u||1),is+Ye*2.3*Math.sign(B.u||1))<.35&&(ln=B.x,is=B.z,B.u*=-.15,B.v*=.3),B.x=ln,B.z=is;const gi=t.heightAt(B.x,B.z),mf=t.heightAt(B.x+dn*1.8,B.z+Ye*1.8)-t.heightAt(B.x-dn*1.8,B.z-Ye*1.8);B.y+=(gi-B.y)*Math.min(1,Ct*3),B.pitch+=(Math.atan2(mf,3.6)-B.pitch)*Math.min(1,Ct*2.5),e.position.set(B.x,B.y,B.z),e.rotation.order="YXZ",e.rotation.set(0,Math.PI/2-cn,0),i.rotation.set(B.heel,0,B.pitch),Q.rotation.y=B.side*B.boomAngle*$e;const gf=Math.max(7,B.boomAngle*.78);St.rotation.y=B.side*gf*$e;const Al=B.luff,Tl=Math.min(1,B.aws/4)*(1-B.luff),Cl=5+12*B.boomAngle/85;Wu(O,B.side,B.luff>.9?.025:.1,Cl,Al,Tl,be),Wu(St,B.side,B.luff>.9?.025:.11,Cl*.8,Al,Tl,be+.3),rt.rotation.y=gn,vt.rotation.y=Math.PI-B.awa*$e,i.updateMatrixWorld(!0),Le.copy(i.matrixWorld).invert();const ir=(vi,xf,Mf,_f)=>pe.set(xf,Mf,_f).applyMatrix4(vi.matrixWorld).applyMatrix4(Le).toArray(),Rl=ir(Q,-k+.12,-.08,0);x(N[0],Rl,[yt[0],yt[1]+.02,-.015],.006),x(N[1],Rl,[yt[0],yt[1]+.02,.015],.006),x(R,ir(Q,-.62,-.03,0),[P+.02,.55,0],.007);const la=St.userData.geo.attributes.position.array,ua=St.userData.nu,Pl=ir(St,la[ua*3],la[ua*3+1],la[ua*3+2]),vf=[.05,C+.03,B.side*(us(ui(.05),C)-.08)];x(X,Pl,vf,.005);const Ll=[.05,C+.03,-B.side*(us(ui(.05),C)-.08)];x(Z,Pl,[Ll[0]-.3,A+.02,Ll[2]*.7],.005);const ha=ir(At,1.1,0,0),Dl=[ha[0]-.15,ha[1]+.32,-B.side*.62];if(x(mt,ha,Dl,.007),Ut.position.set(...Dl),kt.uniforms.speed.value=Math.hypot(B.u,B.v),Qt.position.y=-B.y+.012,!Gt&&e.parent&&e.parent.traverse(vi=>{vi.isDirectionalLight&&(Gt=vi),vi.isHemisphereLight&&(ce=vi)}),Gt){const vi=kt.uniforms.light.value;vi.copy(Gt.color).multiplyScalar(Gt.intensity*.22),ce&&vi.add(Tn.copy(ce.color).multiplyScalar(ce.intensity*.5))}}const Tn=new zt,Li=new q;function Qn(Ct,oe,le){if(e.updateMatrixWorld(!0),le){const Ae=(B.heading+oe.heading)*$e;Ct.position.set(B.x-Math.sin(Ae)*11,B.y+3.4,B.z+Math.cos(Ae)*11),Ct.rotation.set(0,0,0,"YXZ"),Ct.rotation.y=-Ae,Ct.rotation.x=(oe.pitch-9)*$e;return}const me=-B.side;Li.set(-1.5,1.12,me*.72),i.localToWorld(Li),Ct.position.copy(Li),Ct.rotation.set(0,0,0,"YXZ"),Ct.rotation.y=-(B.heading+oe.heading)*$e,Ct.rotation.x=(oe.pitch+B.pitch/$e*.6)*$e,Ct.rotation.z=-B.heel*.8}return{group:e,update:In,eye:Qn,launch:qt,state:B}}const Zo=Math.PI/180,Ke=n=>[Math.sin(n*Zo),-Math.cos(n*Zo)],Wr=n=>Math.PI/2-n*Zo;function u2(n,t,[[e,i],[s,o]]){const r=s-e,a=o-i,c=Math.max(0,Math.min(1,((n-e)*r+(t-i)*a)/(r*r+a*a)));return Math.hypot(n-e-c*r,t-i-c*a)}function xo(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function h2(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Gs=(n,t,e)=>Math.min(1,Math.max(0,(e-n)/(t-n)));function to(n,t,e,i,s=!1){const o=[],r=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=t;h++){const f=n(h/t,l/e);o.push(f.x,f.y,f.z),a.push(h/t,l/e)}for(let l=0;l<e;l++)for(let h=0;h<t;h++){const f=l*(t+1)+h,p=f+1,u=f+t+1,g=u+1;r.push(f,p,g,f,g,u)}const c=new Se;if(c.setAttribute("position",new Vt(o,3)),s&&c.setAttribute("uv",new Vt(a,2)),c.setIndex(r),c.computeVertexNormals(),i){const[l,h,f]=i,p=Math.round(h*e)*(t+1)+Math.round(l*t);if(new q().fromBufferAttribute(c.attributes.normal,p).dot(f)<0){for(let g=0;g<r.length;g+=3)[r[g+1],r[g+2]]=[r[g+2],r[g+1]];c.setIndex(r),c.computeVertexNormals()}}return c}function Kr(n,t,e=6,i=!1,s=4){const o=new Pi(n,i,"centripetal");return new er(o,Math.max(2,n.length*s),t,e,i)}function Ze(n,t,e,i=8){const s=new q().subVectors(t,n),o=new Be(e,e,s.length(),i);return o.translate(0,s.length()/2,0),o.applyQuaternion(new oi().setFromUnitVectors(new q(0,1,0),s.normalize())),o.translate(n.x,n.y,n.z),o}function f2(n){let t=0;return n.traverse(e=>{if(!e.isMesh||!e.geometry)return;const i=e.geometry,s=(i.index?i.index.count:i.attributes.position.count)/3;t+=s*(e.isInstancedMesh?e.count:i.isInstancedBufferGeometry?i.instanceCount:1)}),Math.round(t)}const To=new q;function Wn(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;To.copy(t),To[i]=0,To.normalize();const l=.5*r/(r+a),h=1-To.angleTo(n)/c;return Math.sign(To[e])===1?h*l:a/(r+a)+l+l*(1-h)}class Rn extends we{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new q,l=new q,h=new q(t,e,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,v=new q,d=.5/r;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*o,f[m+1]=h.y*Math.sign(c.y)+l.y*o,f[m+2]=h.z*Math.sign(c.z)+l.z*o,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),u[_+0]=Wn(v,l,"z","y",o,i),u[_+1]=1-Wn(v,l,"y","z",o,e);break;case 1:v.set(-1,0,0),u[_+0]=1-Wn(v,l,"z","y",o,i),u[_+1]=1-Wn(v,l,"y","z",o,e);break;case 2:v.set(0,1,0),u[_+0]=1-Wn(v,l,"x","z",o,t),u[_+1]=Wn(v,l,"z","x",o,i);break;case 3:v.set(0,-1,0),u[_+0]=1-Wn(v,l,"x","z",o,t),u[_+1]=1-Wn(v,l,"z","x",o,i);break;case 4:v.set(0,0,1),u[_+0]=1-Wn(v,l,"x","y",o,t),u[_+1]=1-Wn(v,l,"y","x",o,e);break;case 5:v.set(0,0,-1),u[_+0]=Wn(v,l,"x","y",o,t),u[_+1]=1-Wn(v,l,"y","x",o,e);break}}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.segments,t.radius)}}const _e=(n,t,e)=>new q(n,t,e),d2=[[[.62,1.95],[.95,2.38],[.68,2.55],[.42,2.3],[.5,1.9],[.42,1.2],[.28,.45],[.1,.08],[.3,-.04],[.5,.14],[.32,.26],[.55,.06],[.95,.04],[1.3,.42],[1.5,.95]],[[1.5,.95],[1.22,.86],[1.13,.42],[1.33,.02],[1.62,.2],[1.62,.72],[1.5,.95],[1.72,.9],[1.95,.86]],[[1.95,.86],[2.05,.98],[2.02,.5],[2.05,.12],[2.3,.02],[2.58,.35],[2.68,.98],[2.64,.45],[2.7,.1],[2.85,.02],[3.05,.25],[3.17,.98]],[[3.17,.98],[3.14,.45],[3.18,.1],[3.35,.02],[3.55,.25],[3.78,.98]],[[3.78,.98],[3.98,.55],[4.02,.2],[3.85,0],[3.62,.1],[3.8,.06],[4.05,.1],[4.25,.3],[4.55,.62],[4.52,.95],[4.28,.82],[4.22,.38],[4.4,.03],[4.72,.12],[4.9,.4]],[[4.9,.4],[4.98,1.7],[4.92,.7],[4.93,.15],[5.1,.01],[5.35,.25],[5.47,1.7],[5.42,.7],[5.43,.15],[5.6,.01],[5.85,.22]],[[5.85,.22],[6.15,.62],[6.1,.95],[5.86,.82],[5.8,.38],[6,.02],[6.35,.1],[6.6,.35]]],p2=[[[3.22,1.42],[3.27,1.47]],[[4.72,1.08],[5.12,1.13],[5.72,1.1]]];function m2(n,t=10){const e=[];for(let i=0;i<n.length-1;i++){const s=n[Math.max(0,i-1)],o=n[i],r=n[i+1],a=n[Math.min(n.length-1,i+2)];for(let c=0;c<t;c++){const l=c/t,h=l*l,f=h*l;e.push([0,1].map(p=>.5*(2*o[p]+(-s[p]+r[p])*l+(2*s[p]-5*o[p]+4*r[p]-a[p])*h+(-s[p]+3*o[p]-3*r[p]+a[p])*f)))}}return e.push(n[n.length-1]),e}function g2(){const n=document.createElement("canvas");n.width=1024,n.height=384;const t=n.getContext("2d"),e=125,i=40,s=345;t.strokeStyle="#fff",t.fillStyle="#fff",t.lineCap=t.lineJoin="round";for(const r of[0,1])for(const a of[...d2,...p2]){const c=m2(a,12);for(let l=1;l<c.length;l++){const[h,f]=c[l-1],[p,u]=c[l],g=Math.max(0,f-u)/Math.max(.001,Math.hypot(p-h,u-f));t.lineWidth=e*(.105+.04*g+.012*Math.sin(l*1.7+r))*(r?.8:1),t.globalAlpha=r?.6:1,t.beginPath(),t.moveTo(i+h*e+r*1.5,s-f*e),t.lineTo(i+p*e+r*1.5,s-u*e),t.stroke()}}const o=new go(n);return o.colorSpace=qe,o.anisotropy=8,o}function Zr(n,t=256,e=128){const i=document.createElement("canvas");i.width=t,i.height=e,n(i.getContext("2d"),t,e);const s=new go(i);return s.colorSpace=qe,s.anisotropy=4,s}let Ws;function nf(){return Ws||(Ws=Zr((n,t,e)=>{n.fillStyle="#9ea2a4",n.fillRect(0,0,t,e);for(let i=0;i<e;i+=16)for(let s=i/16%2?8:0;s<t;s+=16)n.save(),n.translate(s+4,i+8),n.rotate(i/16%2?.7:-.7),n.fillStyle="#c9cdcf",n.fillRect(-5,-1.5,10,3),n.fillStyle="#6f7375",n.fillRect(-5,1.5,10,1),n.restore()},128,128),Ws.wrapS=Ws.wrapT=Pn,Ws)}function v2({L:n,B:t,sheer:e=.4,bowRise:i=.08}){const s=c=>c<.45?t*(.78+.22*Math.sin(Math.PI*c/.9)):t*Math.sqrt(Math.max(0,1-Math.pow((c-.45)/.55,2.3))),o=c=>e+i*c*c,r=c=>.025+.14*Math.pow(Math.max(0,(c-.6)/.4),2)+.02*Math.pow(Math.max(0,(.15-c)/.15),2);return{half:s,sh:o,keel:r,point:(c,l,h=new q)=>{const f=s(c),p=o(c),u=r(c),g=Math.abs(l);let v,d;if(g<.5)v=u+.01*g,d=f*.74*l/.5;else{const m=(g-.5)/.5;v=u+.01+(p-u-.01)*Math.pow(m,1.25),d=Math.sign(l)*f*(.74+.26*Math.sin(m*Math.PI/2)+.025*Math.exp(-(((m-.62)/.05)**2)))}return h.set((c-.5)*n,v,d)},L:n,B:t}}function qu({L:n=2.35,B:t=.66,color:e=2049586,inner:i=3102787,name:s=!1,motor:o=!1,plank:r=!0,hump:a=!0}={}){const c=v2({L:n,B:t}),l=new Ce,h=new ne({color:e,roughness:.42,side:si}),f=new ne({color:i,roughness:.6,side:sn}),p=to((y,A)=>c.point(.012+y*.976,A*2-1),40,28,[.5,0,_e(0,-1,0)]);l.add(new xt(p,h),new xt(p,f));{const y=[];for(let F=0;F<=28;F++)y.push(c.point(.012,F/14-1));const A=_e(c.point(.012,0).x,(c.sh(0)+c.keel(0))/2,0),C=[];for(let F=0;F<28;F++)C.push(...A.toArray(),...y[F+1].toArray(),...y[F].toArray());const P=new Se;P.setAttribute("position",new Vt(C,3)),P.computeVertexNormals(),l.add(new xt(P,new ne({color:e,roughness:.45,side:Fe})))}const u=[];for(let y=0;y<=48;y++){const A=c.point(.012+.976*y/48,1);A.z+=.022,A.y+=.005,u.push(A)}for(let y=48;y>=0;y--){const A=c.point(.012+.976*y/48,-1);A.z-=.022,A.y+=.005,u.push(A)}l.add(new xt(Kr(u,.042,10,!0,3),h));const g=Zr((y,A,C)=>{y.fillStyle="#3d6a52",y.fillRect(0,0,A,C),y.fillStyle="#244634";for(let P=0;P<C;P+=12)for(let F=P/12%2?6:0;F<A;F+=12)y.fillRect(F,P,6,5)},64,64);g.wrapS=g.wrapT=Pn,g.repeat.set(4,7);const v=to((y,A)=>{const C=c.point(.1+y*.72,(A*2-1)*.42);return C.y+=.03,C},20,6,[.5,.5,_e(0,1,0)],!0);l.add(new xt(v,new ne({color:new zt(e).lerp(new zt(16777215),.25),map:g,roughness:.75})));const d=new ne({color:i,roughness:.55});{const y=2*c.half(.1)*.92,A=new Rn(.32,.12,y,3,.045),C=new xt(A,d);C.position.set((.09-.5)*n,c.sh(.09)-.12,0),l.add(C)}if(a){const y=new Rn(.78,.28,.4,4,.1),A=new xt(y,d);A.position.set((.46-.5)*n,c.keel(.46)+.03+.14,0),l.add(A)}if(r){const y=new ne({color:10715738,roughness:.8}),A=2*c.half(.2)+.1,C=new xt(new we(.17,.032,A),y);C.position.set((.2-.5)*n,c.sh(.2)+.06,0),C.rotation.y=.03;const P=new xt(new we(.08,.05,.7),y);P.position.set((.2-.5)*n-.05,c.sh(.2)+.02,-A/2+.45),l.add(C,P);const F=new xt(new we(.12,.006,.32),new ne({color:16777215,map:nf(),roughness:.35,metalness:.8}));F.position.set((.01-.5)*n+.05,c.sh(0)+.045,.28),l.add(F)}const m=[.1,.34,.58,.8],_=h,M=new Ki(.05,12,8),b=(y,A)=>{const C=c.point(y,A*.965);return C.z+=A*.035,C.y-=.015,C};for(const y of[-1,1])for(const A of m){const C=new xt(M,_);C.position.copy(b(A,y)),C.scale.set(1.3,.8,.75),l.add(C)}const w=[],S=(y,A,C)=>{const P=y.clone().lerp(A,.5);return P.y-=C,P},T=m.map(y=>b(y,-1)),E=m.map(y=>b(y,1));w.push(_e(T[0].x-.02,T[0].y-.02,T[0].z-.015));for(let y=0;y<T.length;y++)w.push(T[y]),y<T.length-1&&w.push(S(T[y],T[y+1],.075));const x=c.point(.985,0);x.y=c.sh(1)-.02,x.x+=.03,w.push(S(T[T.length-1],x,.05),x,S(x,E[E.length-1],.05));for(let y=E.length-1;y>=0;y--)w.push(E[y]),y>0&&w.push(S(E[y],E[y-1],.075));if(w.push(_e(E[0].x-.04,E[0].y-.1,E[0].z+.02),_e(E[0].x-.02,E[0].y-.28,E[0].z+.03)),l.add(new xt(Kr(w,.0085,6,!1,6),new ne({color:14869208,roughness:.9}))),s){const y=g2(),A=new ne({map:y,transparent:!0,alphaTest:.3,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2});for(const C of[1,-1]){const P=to((F,L)=>{const z=C>0?.2+.6*F:.8-.6*F,D=c.point(z,C*(.6+.34*L));return D.z+=C*.004,D},30,6,[.5,.5,_e(0,0,C)],!0);l.add(new xt(P,A))}}if(o){const y=new Ce,A=new xt(new Rn(.42,.36,.3,4,.08),new ne({color:15000800,roughness:.35}));A.position.set(-.12,.32,0);const C=new xt(new Rn(.43,.1,.31,3,.03),new ne({color:1908514,roughness:.5}));C.position.set(-.12,.15,0);const P=new xt(new Rn(.12,.75,.08,2,.03),new ne({color:2763823,roughness:.5}));P.position.set(-.08,-.28,0);const F=new xt(new we(.1,.14,.14),new ne({color:2763823,roughness:.5}));F.position.set(.02,.05,0);const L=new xt(new Be(.022,.022,.5,8),new ne({color:1908514,roughness:.6}));L.rotation.z=Math.PI/2-.25,L.position.set(.22,.3,0),y.add(A,C,P,F,L),y.position.set(-n/2-.05,c.sh(0)-.05,0),l.add(y)}return l.userData.size={halfL:n/2,halfW:t+.06},l}function Ka({hull:n=15921644,hood:t=13115436,number:e=null,flag:i=!1}={}){const s=new Ce,o=2.85,r=.78,a=E=>E<.55?r*(.86+.14*Math.sin(Math.PI*E/1.1)):r*Math.pow(Math.max(0,1-Math.pow((E-.55)/.45,2.2)),.5)*(1-.25*(E-.55)/.45)+0,c=E=>.62+.1*Math.pow(Math.max(0,E-.6)/.4,2),l=E=>.04+.2*Math.pow(Math.max(0,E-.62)/.38,2),h=3.6,f=(E,x)=>Math.sign(E)*Math.pow(Math.abs(E),x),p=to((E,x)=>{const y=.02+E*.975,A=x*Math.PI*2,C=l(y),P=c(y),F=Math.max(.01,a(y));return _e((y-.5)*o,(C+P)/2+(P-C)/2*f(Math.sin(A),2/h),F*f(Math.cos(A),2/h))},36,40,[.5,.25,_e(0,1,0)]),u=new ne({color:n,roughness:.32});s.add(new xt(p,u));{const E=[],A=l(.02),C=c(.02),P=a(.02),F=_e((.02-.5)*o,(A+C)/2,0),L=D=>{const U=D/40*Math.PI*2;return _e((.02-.5)*o,(A+C)/2+(C-A)/2*f(Math.sin(U),2/h),P*f(Math.cos(U),2/h))};for(let D=0;D<40;D++)E.push(...F.toArray(),...L(D+1).toArray(),...L(D).toArray());const z=new Se;z.setAttribute("position",new Vt(E,3)),z.computeVertexNormals(),s.add(new xt(z,new ne({color:n,roughness:.32,side:Fe})))}const g=new xt(new Rn(.75,.04,1.05,3,.02),new ne({color:new zt(n).multiplyScalar(.55),roughness:.6}));g.position.set(.45,c(.66)+.005,0),s.add(g);const v=new ne({color:2829616,roughness:.7});for(const E of[-.28,.28]){const x=new xt(new we(.14,.06,.12),v);x.position.set(.55,c(.66)+.05,E),s.add(x)}for(const E of[-.3,.3]){const x=new xt(new Rn(.42,.1,.46,3,.045),u);x.position.set(-.1,c(.4)+.06,E);const y=new xt(new Rn(.1,.34,.46,3,.045),u);y.position.set(-.36,c(.4)+.2,E),y.rotation.z=-.18,s.add(x,y)}const d=new ne({color:t,roughness:.3}),m=.46,_=1.42,M=new Be(m,m,_,28,1,!0,-Math.PI/2,Math.PI);M.rotateX(-Math.PI/2);const b=new xt(M,d),w=-.88,S=c(.2)-.04;b.position.set(w,S,0),s.add(b);for(const E of[-_/2,_/2]){const x=new xt(new dl(m,20,0,Math.PI),d);x.position.set(w,S,E),E<0&&(x.rotation.y=Math.PI),s.add(x)}const T=new ne({color:13685718,roughness:.25,metalness:.9});if(s.add(new xt(Ze(_e(w+.36,S+.32,-.64),_e(w+.36,S+.32,.64),.016),T)),e!=null){const E=Zr((A,C,P)=>{A.fillStyle="#f4f4f2",A.fillRect(0,0,C,P),A.setTransform(0,-1,1,0,0,P),A.fillStyle="#151515",A.font="bold 120px Arial, Helvetica, sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText(String(e),P/2,C/2+6)},160,160),x=new Be(m+.004,m+.004,.4,10,1,!0,.05,.85);x.rotateX(-Math.PI/2);const y=new xt(x,new ne({map:E,roughness:.35}));y.position.set(w,S,-.36),s.add(y)}if(i){const E=new Ce;E.add(new xt(Ze(_e(0,0,0),_e(0,1.75,0),.012),T));const x=Zr((P,F,L)=>{P.fillStyle="#f2f0ea",P.fillRect(0,0,F,L),P.fillStyle="#c8202c",P.beginPath(),P.moveTo(0,L*.25),P.lineTo(F*.62,L*.5),P.lineTo(0,L*.82),P.fill()},128,160),y=new Dn(.42,.55,8,4),A=y.attributes.position;for(let P=0;P<A.count;P++){const F=A.getX(P)+.21;A.setZ(P,.05*Math.sin(F*9)*F*2)}y.translate(.21,0,0),y.computeVertexNormals();const C=new xt(y,new ne({map:x,roughness:.9,side:Fe}));C.position.set(.012,1.45,0),C.rotation.y=.5,E.add(C),E.position.set(1,c(.85),.55),E.rotation.x=.12,E.rotation.z=-.15,s.add(E)}return s.userData.size={halfL:o/2,halfW:r},s}function x2({trolley:n=!1,hull:t=15987695}={}){const e=new Ce,i=2.31,s=g=>.5+.065*Math.sin(Math.PI*g)-.2*g*g,o=g=>.05*(2*g-1)**2+.1*g**3,r=g=>.36+.06*g,a=(g,v)=>{const d=Math.abs(v),m=s(g),_=m-.1;if(d<.55)return _e((g-.5)*i,o(g),_*v/.55);const M=(d-.55)/.45;return _e((g-.5)*i,o(g)+(r(g)-o(g))*M,Math.sign(v)*(_+(m-_)*M))},c=to((g,v)=>a(g,v*2-1),20,22,[.5,0,_e(0,-1,0)]);e.add(new xt(c,new ne({color:t,roughness:.35,side:si})),new xt(c,new ne({color:14211540,roughness:.5,side:sn})));for(const g of[0,1]){const v=[];for(let M=0;M<=22;M++)v.push(a(g,M/11-1));const d=_e((g-.5)*i,(o(g)+r(g))/2,0),m=[];for(let M=0;M<22;M++)m.push(...d.toArray(),...v[M].toArray(),...v[M+1].toArray());const _=new Se;_.setAttribute("position",new Vt(m,3)),_.computeVertexNormals(),e.add(new xt(_,new ne({color:t,roughness:.35,side:Fe})))}const l=new ne({color:9277588,roughness:.5}),h=[];for(let g=0;g<=20;g++)h.push(a(g/20,1));for(let g=20;g>=0;g--)h.push(a(g/20,-1));e.add(new xt(Kr(h,.018,6,!0,2),l));const f=new xt(new we(.2,.03,2*s(.62)-.02),new ne({color:15263971,roughness:.4}));f.position.set((.62-.5)*i,r(.62)-.03,0);const p=new xt(new we(.4,.25,.08),new ne({color:15263971,roughness:.4}));p.position.set((.5-.5)*i,o(.5)+.13,0),e.add(f,p);const u=new ne({color:3956620,roughness:.8});for(const g of[-.33,.33]){const v=new xt(new Rn(.7,.2,.18,3,.07),u);v.position.set(-.05,o(.45)+.14,g),e.add(v)}if(n){const g=new ne({color:12172736,roughness:.35,metalness:.7}),v=new ne({color:1776670,roughness:.85}),d=new Ce;for(const m of[-.3,.3])d.add(new xt(Ze(_e(-.9,.32,m),_e(.75,.32,m),.02),g));d.add(new xt(Ze(_e(-.1,.2,-.62),_e(-.1,.2,.62),.018),g));for(const m of[-.3,.3])d.add(new xt(Ze(_e(-.1,.2,m),_e(-.1,.32,m),.018),g));d.add(new xt(Ze(_e(.75,.32,0),_e(1.55,.62,0),.02),g));for(const m of[-.66,.66]){const _=new xt(new Be(.2,.2,.1,20),v);_.rotation.x=Math.PI/2,_.position.set(-.1,.2,m),d.add(_)}d.position.y=-.34,e.add(d),e.userData.lift=.34}return e.userData.size={halfL:i/2,halfW:.57},e}function M2(){const n=new Ce,t=5,e=2.3,i=new ne({color:16053489,roughness:.28}),s=x=>.21*Math.pow(Math.sin(Math.PI*(.06+.94*x)),.5)*(1-.35*x*x),o=x=>.5+.08*x+.22*Math.pow(x,4),r=x=>.02+.2*Math.pow(Math.max(0,2*x-1.1),2)+.1*Math.pow(Math.max(0,.35-x)/.35,2),a=2.4,c=(x,y)=>Math.sign(x)*Math.pow(Math.abs(x),y),l=to((x,y)=>{const A=.01+.98*x,C=y*Math.PI*2,P=r(A),F=o(A),L=Math.max(.008,s(A));return _e((A-.5)*t,(P+F)/2+(F-P)/2*c(Math.sin(C),2/a),L*c(Math.cos(C),2/a))},44,24,[.5,.25,_e(0,1,0)]),h=[],f=new ne({color:12962252,roughness:.3,metalness:.75});for(const x of[-e/2,e/2]){const y=new xt(l,i);y.position.z=x,n.add(y);const A=[];for(let z=0;z<=30;z++){const D=.02+.96*z/30;A.push(_e((D-.5)*t,o(D)-.06,x+Math.sign(x)*(s(D)+.003)))}n.add(new xt(Kr(A,.012,4,!1,2),new ne({color:2906784,roughness:.4})));const C=new ne({color:2303530,roughness:.45}),P=new Ce;P.position.set(-t/2-.07,o(0)-.02,x);const F=new xt(new we(.1,.32,.07),C);F.position.y=-.08,P.add(F);const L=new xt(new Rn(.26,.8,.025,2,.01).translate(0,-.42,0),C);L.rotation.z=-1.25,P.add(L),n.add(P);for(const z of[.12,.42]){const D=new xt(new we(.09,.035,.05),f);D.position.set(-t/2-.02,z,x),n.add(D)}h.push(_e(-t/2-.07,o(0)+.1,x))}{const x=new ne({color:12962252,roughness:.3,metalness:.75}),y=h.map(A=>_e(A.x+.6,A.y+.02,A.z*.92));h.forEach((A,C)=>n.add(new xt(Ze(A,y[C],.016,6),x))),n.add(new xt(Ze(y[0],y[1],.014,6),x))}const p=new ne({color:12962252,roughness:.3,metalness:.75}),u=.9,g=-1.55;for(const x of[u,g])n.add(new xt(Ze(_e(x,o(.5+x/t)+.02,-e/2),_e(x,o(.5+x/t)+.02,e/2),.05,12),p));const v=new xt(new Dn(u-g,e-.3),new ne({color:2500909,roughness:.85,side:Fe}));v.rotation.x=-Math.PI/2,v.position.set((u+g)/2,o(.45)-.01,0),n.add(v);const d=_e(u,o(.68)+.05,0),m=8,M=_e(u-m*.07,d.y+m,0);n.add(new xt(Ze(d,M,.045,10),p));const b=new ne({color:9343637,roughness:.4,metalness:.8}),w=M.clone().lerp(d,.12),S=_e(t/2-.3,o(.95)+.3,0);n.add(new xt(Ze(w,S,.004,4),b));for(const x of[-e/2,e/2])n.add(new xt(Ze(S,_e(t/2-.15,o(.97),x),.004,4),b)),n.add(new xt(Ze(w,_e(.15,o(.53)+.02,x),.004,4),b));const T=_e(u-.1,d.y+.7,0),E=_e(u-2.6,d.y+.55,.4);return n.add(new xt(Ze(T,E,.035,8),p)),n.userData.size={halfL:t/2,halfW:e/2+.2},n}function sf(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,c=new Se;let l=0;for(let h=0;h<n.length;++h){const f=n[h];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const f=[];for(let p=0;p<n.length;++p){const u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(const h in o){const f=Xu(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in r){const f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){const u=[];for(let v=0;v<r[h].length;++v)u.push(r[h][v][p]);const g=Xu(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Xu(n){let t,e,i,s=-1,o=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Ve(r,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<e;g++){const v=h.getComponent(p,g);a.setComponent(p+f,g,v)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ji=(n,t,e)=>new q(n,t,e),_2=`
  vec3 bumpNormal(vec3 n, float h) {
    vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
    float dHx = dFdx(h), dHy = dFdy(h);
    vec3 r1 = cross(dpdy, n), r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);
    vec3 grad = sign(det) * (dHx * r1 + dHy * r2);
    return normalize(abs(det) * n - grad);
  }
`;function y2(){const n=new ne({color:2369323,roughness:.4,metalness:0});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCube;
varying float vWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCube = position;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWy = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCube;
varying float vWy;
`+_2).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
        diffuseColor.rgb *= 1. + .25 * smoothstep(.22, .245, max(abs(vCube.x), abs(vCube.z))) * step(.15, vCube.y);`)},n}function b2(n,t,{minDepth:e=.3}={}){const i=new Ce,s=[],o=.5;for(const S of t){const[T,E]=Ke(S.heading),[x,y]=Ke(S.heading+90),A=Math.round(S.length/o),C=Math.round(S.width/o),P=Math.PI/2-S.heading*Math.PI/180;for(let F=0;F<A;F++){let L=0;for(let z=0;z<C;z++){const D=S.align==="right"?(z+.5)*o:(z-(C-1)/2)*o,U=S.from[0]+T*(F+.5)*o+x*D,V=S.from[1]+E*(F+.5)*o+y*D;-n.heightAt(U,V)<e||(s.push([U,V,P]),L++)}if(L===0&&F>1)break}}const r=new Gi(new Rn(.49,.4,.49,1,.045),y2(),s.length);r.name="ponton-cubes";const a=new Pe,c=new oi,l=ji(1,1,1),h=ji(0,1,0),f=xo(5);s.forEach(([S,T,E],x)=>{c.setFromAxisAngle(h,E+(f()-.5)*.02),r.setMatrixAt(x,a.compose(ji(S,.07+.012*(f()-.5),T),c,l)),r.setColorAt(x,new zt().setScalar(.9+.2*f()))}),i.add(r);const p=(S,T)=>`${Math.round(S*4)},${Math.round(T*4)}`,u=new Map;for(const[S,T,E]of s){const x=Math.cos(E),y=Math.sin(E);for(const[A,C]of[[-.25,-.25],[-.25,.25],[.25,-.25],[.25,.25]]){const P=S+A*x+C*y,F=T-A*y+C*x,L=p(P,F);u.set(L,{x:P,z:F,n:(u.get(L)?.n||0)+1})}}const g=[...u.values()],v=new Gi(new Be(.055,.06,.03,10),new ne({color:3027253,roughness:.35}),g.length),d=new Gi(new Be(.05,.05,.3,10),new ne({color:2040357,roughness:.5}),g.length);let m=0;g.forEach((S,T)=>{v.setMatrixAt(T,a.makeTranslation(S.x,.275,S.z)),S.n<4&&d.setMatrixAt(m++,a.makeTranslation(S.x,.1,S.z))}),d.count=m,i.add(v,d);const _=sf([new Be(.07,.08,.025,16).translate(0,.0125,0),new Be(.04,.045,.11,14).translate(0,.08,0),new Be(.065,.05,.035,16).translate(0,.15,0)]),M=[];for(const S of g)S.n===2&&M.length<60&&M.push(S);const b=M.filter((S,T)=>T%4===0),w=new Gi(_,new ne({color:15526627,roughness:.45}),b.length);return b.forEach((S,T)=>w.setMatrixAt(T,a.makeTranslation(S.x,.275,S.z))),i.add(w),i.userData.cells=s.length,i}function w2(n=.6,t=3){const e=new ia(n,3),i=e.attributes.position,s=xo(t),o=Array.from({length:7},()=>[ji(s()-.5,s()-.5,s()-.5).normalize(),.15+.2*s()]),r=new Float32Array(i.count*3),a=ji(0,0,0);for(let c=0;c<i.count;c++){a.fromBufferAttribute(i,c);const l=a.clone().normalize();let h=1;for(const[u,g]of o)h+=g*Math.max(0,l.dot(u))**3;a.multiplyScalar(h),a.y*=.55,i.setXYZ(c,a.x,a.y,a.z);const f=Math.max(0,l.y-.1)*(.7+.3*Math.sin(a.x*13+a.z*7)),p=.36+.12*Math.sin(a.x*21+a.y*17);r.set([p*(1-f)+.2*f,p*(1-f)+.32*f,p*.95*(1-f)+.08*f],c*3)}return e.setAttribute("color",new Ve(r,3)),e.computeVertexNormals(),new xt(e,new ne({vertexColors:!0,roughness:.9}))}function S2(n,t){const e=new Ce,i=new ne({color:2829873,roughness:.38,metalness:.55}),s=new ne({color:10922927,roughness:.45,metalness:.7}),o=ji(n[0],n[1]+.22,n[2]),r=ji(t[0],t[1]+.3,t[2]),a=o.clone().lerp(r,.55);e.add(new xt(Ze(o,a,.055,14),i),new xt(Ze(a.clone().lerp(o,.04),r,.045,14),i)),e.add(new xt(Ze(a.clone().lerp(o,.03),a.clone().lerp(r,.02),.065,14),i));const c=new xt(new we(.34,.025,.3),s);c.position.set(n[0],n[1]+.01,n[2]);const l=new xt(new we(.12,.18,.12),s);l.position.set(n[0],n[1]+.11,n[2]);const h=new xt(new Be(.03,.03,.2,10),s);h.rotation.x=Math.PI/2,h.position.set(n[0],n[1]+.2,n[2]),e.add(c,l,h);const f=new q().subVectors(r,o).setY(0).normalize(),p=ji(-f.z,0,f.x),u=r.clone().addScaledVector(p,-.42).setY(t[1]),g=r.clone().addScaledVector(p,.42).setY(t[1]);for(const d of[u,g])e.add(new xt(Ze(d,d.clone().setY(r.y+.06),.022,8),s));e.add(new xt(Ze(u.clone().setY(r.y+.06),g.clone().setY(r.y+.06),.022,8),s));for(const d of[u,g])e.add(new xt(Ze(d,d.clone().addScaledVector(f,-.45),.02,8),s));const v=new xt(new we(.14,.12,.14),s);return v.position.copy(r),e.add(v),e}function E2(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#c9bc98",t.fillRect(0,0,256,256);for(let s=0;s<256;s+=8)for(let o=s/8%2?4:0;o<256;o+=8)t.fillStyle="rgba(60,52,38,.75)",t.fillRect(o+2,s+2,3,3),t.fillStyle="rgba(255,250,230,.25)",t.fillRect(o+1,s+1,1,4);t.fillStyle="rgba(70,60,45,.8)",t.fillRect(0,0,256,2),t.fillRect(0,128,256,2),t.fillRect(0,0,2,256);const e=xo(77);for(let s=0;s<60;s++)t.fillStyle=`rgba(${90+e()*40},${80+e()*30},${50+e()*20},${.05+.08*e()})`,t.beginPath(),t.arc(e()*256,e()*256,6+e()*26,0,7),t.fill();const i=new go(n);return i.colorSpace=qe,i.wrapS=i.wrapT=Pn,i.anisotropy=8,i}function A2({len:n=6.5,width:t=1.25,y0:e=.92,y1:i=.32,platAlong:s=2.6,platLeft:o=4.2,platRight:r=1.8}={}){const a=new Ce,c=new ne({color:12896458,roughness:.32,metalness:.8}),l=E2(),h=new ne({color:16777215,map:l,roughness:.85}),f=Math.atan2(e-i,n),p=Math.hypot(n,e-i),u=new Ce,g=new we(p,.035,t);{const y=g.attributes.uv;for(let A=0;A<y.count;A++)y.setXY(A,y.getX(A)*p/1.2,y.getY(A)*t/1.2)}const v=new xt(g,h);v.position.set(p/2,-.02,0),u.add(v);for(const y of[-t/2-.03,t/2+.03]){const A=new xt(new we(p,.16,.05),c);A.position.set(p/2,-.06,y),u.add(A)}const d=[];for(const y of[-t/2-.03,t/2+.03]){const A=Math.max(2,Math.round(p/1.1));for(let P=0;P<=A;P++){const F=.08+(p-.3)*P/A;d.push(new we(.045,1,.045).translate(F,.5,y))}d.push(new Be(.024,.024,p-.2,10).rotateZ(Math.PI/2).translate(p/2-.07,1,y));for(const P of[.22,.42,.62,.82])d.push(new we(p-.2,.035,.012).translate(p/2-.07,P,y));const C=new Be(.024,.024,1.15,10);C.rotateZ(-.75),C.translate(p+.2,.55,y),d.push(C)}u.add(new xt(sf(d.map(y=>y.index?y.toNonIndexed():y).map(y=>(y.deleteAttribute("uv"),y))),c)),u.rotation.z=-f,u.position.set(0,e,0),a.add(u);const m=new xt(new we(.8,.5,t+.5),new ne({color:10263187,roughness:.95}));m.position.set(-.3,e-.27,0);const _=new xt(new we(.9,.012,t+.1),new ne({color:14211804,map:nf(),roughness:.6,metalness:.25}));_.position.set(-.35,e+.006,0),a.add(m,_),a.userData.threshold=_;const M=new Ce,b=o+r,w=new we(s,.05,b);{const y=w.attributes.uv;for(let A=0;A<y.count;A++)y.setXY(A,y.getX(A)*s/1.2,y.getY(A)*b/1.2)}const S=new xt(w,h);S.position.set(s/2,0,(r-o)/2),M.add(S);const T=new xt(new we(s+.06,.22,b+.06),c);T.position.set(s/2,-.13,(r-o)/2),M.add(T);const E=new ne({color:2764080,roughness:.6});for(let y=0;y<3;y++)for(let A=0;A<Math.round(b/1.2);A++){const C=new xt(new Rn(.75,.45,1,2,.08),E);C.position.set(.45+y*.85,-.45,-o+.6+A*1.2),M.add(C)}const x=new ne({color:6539658,roughness:.35});for(const[y,A]of[[.4,-2.2],[1.9,-.9],[.25,1.3]]){const C=new xt(new fl(.11,.2,6,14),x);C.position.set(y,.2,A),M.add(C)}for(const[y,A]of[[.2,-o+.2],[s-.2,-o+.2],[s-.2,r-.2]]){const C=new xt(new we(.2,.05,.05),c);C.position.set(y,.05,A),M.add(C)}return M.position.set(n,i,0),a.add(M),a.userData.platform=M,a}const Yu=12,ju=40,Za=8,T2=`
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
      float w = 2. * rshape.w * (1. - .6 * t), we = max(w, pix);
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
      float L = rp.w * (.8 + .4 * h11(seed * 3.1 + at));
      float th0 = .32 + .4 * hs;
      float droop = 1. + .9 * h11(seed * 7.7 + at * 5.) + .7 * dry;
      vec3 tg;
      vec3 q = arc(s, L, d, th0, droop, tg);
      // Limbe : à plat de part et d'autre de la nervure, il vrille un peu le long de la feuille.
      vec3 a0 = vec3(-d.y, 0., d.x);
      float tw = .35 + (hs - .5) * 1.4 * s;
      vec3 across = normalize(a0 * cos(tw) + cross(tg, a0) * sin(tw));
      float w = (.013 + .012 * hs) * pow(sin(3.1416 * (.05 + .95 * s)), .55) * (1. - .25 * s), we = max(w, pix);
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
      vec3 q = arc(t, Lp, nd, acos(clamp(st.y, -1., 1.)) * .8, .5 + .7 * hp, tg);
      vec3 o = rp.w > .5 ? side : vec3(cos(rp.z + seed * 9.), 0., sin(rp.z + seed * 9.));
      o = normalize(o - tg * dot(o, tg));
      // Enveloppe : effilée aux deux bouts, la plus large au tiers supérieur ; plus ébouriffée une fois sèche.
      float env = (.04 + .025 * hp) * (1. + .35 * dry) * pow(sin(3.1416 * pow(t, .7)), .75);
      float w = 2. * env, we = max(w, pix);
      vCov = w / we;
      p = top + q + o * position.x * we;
      n = normalize(cross(tg, o));
      vT = t;
      if (plumeAmount < .05) drop = true;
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
`,C2=`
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
      vec3 straw = mix(vec3(.47, .38, .22), vec3(.63, .52, .32), fract(s * 5.3));
      col = mix(green, straw, d);
      // Nœuds de la tige, plus sombres.
      col *= 1. - .25 * smoothstep(.93, 1., fract(vT * 9. + s * 3.));
      col *= 1. - .35 * abs(vU) * 2.;
    } else if (vPart < 1.5) {
      // Les feuilles du bas sèchent les premières ; certaines restent vertes tard en automne.
      float dl = clamp(d + (vLeaf - .5) * .7 + .25 * (1. - vT) * dry, 0., 1.);
      vec3 green = mix(vec3(.07, .15, .04), vec3(.18, .28, .07), vLeaf);
      vec3 yel = mix(vec3(.48, .42, .17), vec3(.55, .45, .22), fract(vLeaf * 3.1));
      vec3 brown = vec3(.37, .28, .16);
      col = mix(green, mix(yel, brown, step(.55, fract(vLeaf * 5.3))), dl);
      // Nervure médiane claire, bords plus sombres.
      float x = abs(vU) * 2.;
      col *= (1. - .3 * x * x) * (1. + .15 * smoothstep(.12, 0., x));
      tr = .6;
    } else {
      // Panicule : une multitude de fins rameaux soyeux, plus denses près de l'axe, effilochés au bord.
      float x = abs(vU) * 2.;
      float edge = 1. - x;
      float k = vT * 46. - x * 9. + s * 13.;
      float cell = floor(k);
      float line = smoothstep(.42, .1, abs(fract(k) - .5)) * step(.25, h21(vec2(cell, floor(x * 6.)) + s * 50.));
      float fray = h21(floor(vec2(vU * 60., vT * 120.)) + s * 17.);
      float core = smoothstep(.15, .7, edge);
      // En novembre la panicule est un plumet clairsemé de fins rameaux : peu de cœur plein, surtout des brins.
      float a = max(core * (.28 + .4 * fray), line * smoothstep(0., .25, edge + .15 * fray) * .9);
      a *= smoothstep(0., .08, vT) * smoothstep(1., .9, vT);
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
`;function R2(n){const t=[],e=[],i=[],s=(r,a,c,l,h)=>{const f=t.length/3;for(let p=0;p<=r;p++)t.push(-.5,p/r,0,.5,p/r,0),e.push(a,c,l,h,a,c,l,h);for(let p=0;p<r;p++){const u=f+p*2;i.push(u,u+1,u+3,u,u+3,u+2)}};if(n===2)s(1,0,0,0,0),s(1,2,0,0,1);else{const r=n===0;s(r?6:3,0,0,0,0),(r?[[.13,.4],[.23,.45],[.33,.45],[.43,.43],[.53,.38],[.63,.31],[.72,.23]]:[[.2,.44],[.38,.44],[.55,.37],[.7,.26]]).forEach(([l,h],f)=>s(r?5:3,1,l,f%2*Math.PI,h));const c=r?3:2;for(let l=0;l<c;l++)s(r?4:2,2,0,l*Math.PI/c,0)}const o=new bs;return o.setAttribute("position",new Vt(t,3)),o.setAttribute("rp",new Vt(e,4)),o.setIndex(i),o}function P2(n,t,e,{clumps:i,avoid:s}){const o=e?6e3:18e3,r=n.meta.lake,a=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],c=(D,U)=>{const V=Math.sin(D*.061+Math.sin(U*.043)*2.1)*Math.sin(U*.057-D*.019+1.3);return Math.max(0,V-.25)/.75},l=(D,U)=>{let V=.12*c(D*.7,U*.7)**2;for(const Y of a)V+=Y.w*Math.exp(-((D-Y.x)**2+(U-Y.z)**2)/(2*Y.r*Y.r))*(.35+.65*c(D*2.3,U*2.3));return V},h=(D,U,[V,Y,et,ot,vt])=>{const Mt=(Math.atan2(D-V,-(U-Y))/Zo+360)%360;return Math.hypot(D-V,U-Y)<vt&&Mt>et&&Mt<ot},f=(D,U,V)=>s.some(Y=>V&&Y.shoreOnly?!1:Y.wedge?h(D,U,Y.wedge):Y.seg?u2(D,U,Y.seg)<Y.r:Math.hypot(D-Y.x,U-Y.z)<Y.r),p=xo(2024),u=new Float32Array(o*4),g=new Float32Array(o*4);let v=0;const d=(D,U,V,Y)=>{const et=n.heightAt(D,U);Y&&et<0&&(V-=et),u.set([D,U,et-.05,V],v*4),g.set([p()*6.28,.03+.1*p()*p(),p(),.0042+.0022*p()],v*4),v++};for(const D of i)for(let U=0;U<D.n&&v<o;U++){const V=p()*6.283,Y=D.r*Math.sqrt(p()),et=D.x+Math.cos(V)*Y,ot=D.z+Math.sin(V)*Y;f(et,ot,!0)||n.heightAt(et,ot)<-.75||d(et,ot,D.h[0]+(D.h[1]-D.h[0])*p(),!0)}const m=[r.outline,...r.islands||[]],_=[];let M=0;for(const D of m)for(let U=0;U<D.length;U++){const[V,Y]=D[U],[et,ot]=D[(U+1)%D.length],vt=Math.hypot(et-V,ot-Y),Mt=Math.max(1,Math.round(vt/.5));for(let Q=0;Q<Mt;Q++){const k=V+(et-V)*Q/Mt,K=Y+(ot-Y)*Q/Mt,J=l(k,K);J<.1||(_.push([k,K,(et-V)/vt,(ot-Y)/vt,J]),M+=J)}}const b=(o-v)/Math.max(M,1e-6);for(const[D,U,V,Y,et]of _){let ot=et*b;ot=Math.floor(ot)+(p()<ot%1?1:0);let vt=-Y,Mt=V;t(D+vt,U+Mt)<t(D-vt,U-Mt)&&(vt=-vt,Mt=-Mt);for(let Q=0;Q<ot&&v<o;Q++){const k=-3.2+4.2*Math.pow(p(),.8),K=(p()-.5)*.5,J=D+vt*k+V*K,nt=U+Mt*k+Y*K,tt=t(J,nt);if(tt<-3.4||tt>1.3||n.heightAt(J,nt)<-.6||f(J,nt))continue;const ht=Math.min(1,et/.5);d(J,nt,(1.7+1.1*p())*(.72+.28*ht))}}const w=mo.merge([Kt.fog,{time:{value:0},windForce:{value:.3},windDir:{value:new Dt(1,0)},sunDir:{value:new q(0,1,0)},sunColor:{value:new zt},skyLight:{value:new zt},dry:{value:0},plumeAmount:{value:1},leafAmount:{value:1},screenH:{value:900},hardAlpha:{value:e?1:0}}]),S=(D,U)=>new Ge({uniforms:{...w,lodMin:{value:D},lodMax:{value:U}},vertexShader:T2,fragmentShader:C2,side:Fe,fog:!0,alphaToCoverage:!e}),T=(D,U,V,Y,et,ot)=>{const vt=R2(D),Mt=D===2?Bc:Js;vt.setAttribute("reed",new Ln(U,4).setUsage(Mt)),vt.setAttribute("rshape",new Ln(V,4).setUsage(Mt)),vt.instanceCount=Y,vt.boundingSphere=new li(new q,1e5);const Q=new xt(vt,S(et,ot));return Q.frustumCulled=!1,Q},E=T(2,u.slice(0,v*4),g.slice(0,v*4),v,ju,1e9);E.name="roseaux-loin";const x=(D,U,V,Y)=>{const et=new Float32Array(Math.max(4,v*4)),ot=new Float32Array(Math.max(4,v*4)),vt=T(D,et,ot,0,U,V);return vt.name=Y,{m:vt,rA:et,sA:ot,lo:Math.max(0,U-Za),hi:V+Za}},y=[x(0,-1,Yu,"roseaux-pres"),x(1,Yu,ju,"roseaux-moyen")],A=new Ce;A.name="roseaux",A.add(E,...y.map(D=>D.m));const C=new q,P=new q(1e9,0,1e9);let F=!1;E.onBeforeRender=(D,U,V)=>{V.getWorldPosition(C),F=!0};function L(D){if(!(!D&&(!F||Math.hypot(C.x-P.x,C.z-P.z)<Za*.5))){P.copy(C);for(const U of y){let V=0;const Y=U.lo*U.lo,et=U.hi*U.hi;for(let vt=0;vt<v;vt++){const Mt=u[vt*4]-C.x,Q=u[vt*4+1]-C.z,k=Mt*Mt+Q*Q;if(!(k>et||k<Y)){for(let K=0;K<4;K++)U.rA[V*4+K]=u[vt*4+K],U.sA[V*4+K]=g[vt*4+K];V++}}const ot=U.m.geometry;ot.attributes.reed.needsUpdate=!0,ot.attributes.rshape.needsUpdate=!0,ot.instanceCount=V}}}function z(D,U){C.set(D,0,U),F=!0,L(!0)}return{mesh:A,uniforms:w,count:v,select:L,at:z,far:E,tiers:y.map(D=>D.m),positions:u.subarray(0,v*4)}}function L2(){const n=document.createElement("canvas");n.width=256,n.height=64;const t=n.getContext("2d"),e=xo(77);for(let s=0;s<4;s++){if(t.save(),t.translate(32+s*64,32),t.fillStyle="#e6e6e6",t.beginPath(),s%2===0)for(let o=0;o<=10;o++){const r=-Math.PI/2+o/10*Math.PI*2,a=o%2===0?27:13+4*e();t.lineTo(Math.cos(r)*a,Math.sin(r)*a*.95)}else for(let o=0;o<=24;o++){const r=o/24*Math.PI*2,a=s===1?1+.12*Math.sin(r*7):1;t.lineTo(Math.cos(r)*14*a,Math.sin(r)*27*a)}t.fill(),t.strokeStyle="rgba(90,70,50,.7)",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,26),t.lineTo(0,-24),t.stroke(),t.restore()}const i=new go(n);return i.colorSpace=qe,i}function D2(n,t,e){const i=new Dn(1,1,4,4);i.rotateX(-Math.PI/2);{const l=i.attributes.position;for(let h=0;h<l.count;h++){const f=l.getX(h),p=l.getZ(h);l.setY(h,.22*f*f+.12*p*p+.06*f*p)}i.computeVertexNormals()}const s=L2(),o=new Ce,r=[],a=xo(123),c=[[.3,.12,.04],[.36,.16,.05],[.24,.1,.04],[.45,.3,.08],[.2,.09,.035],[.33,.14,.04]];for(let l=0;l<4;l++){const h=i.clone(),f=h.attributes.uv;for(let w=0;w<f.count;w++)f.setX(w,(l+f.getX(w))/4);const p=new ne({map:s,alphaTest:.5,side:Fe,roughness:.85}),u=new Gi(h,p,Math.ceil(e/4));let g=0;const v=new Pe,d=new oi,m=new Zn,_=new q,M=new q,b=new zt;for(const{x:w,z:S,heading:T,radius:E,spread:x,share:y=1,size:A=1,tone:C=1}of t){const P=Math.ceil(e/4/t.length*y);let F=0;for(let L=0;L<P&&F<P*6;F++){const z=(T+(a()*2-1)*x)*Zo,D=1+Math.pow(a(),.7)*E,U=w+Math.sin(z)*D,V=S-Math.cos(z)*D,Y=n.heightAt(U,V);if(Y<.12)continue;_.set(U,Y+.03+.07*a()*a(),V),m.set((a()-.5)*.6,a()*6.28,(a()-.5)*.6),d.setFromEuler(m);const et=(.11+.11*a())*A;M.set(et,1,et*(.8+.4*a())),u.setMatrixAt(g,v.compose(_,d,M));const ot=c[Math.floor(a()*c.length)];b.setRGB(ot[0],ot[1]*C,ot[2]*C).multiplyScalar((.8+.4*a())*(.55+.45*C)),u.setColorAt(g,b),g++,L++}}u.count=g,u.userData.total=g,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),u.computeBoundingSphere(),o.add(u),r.push(u)}return{group:o,meshes:r}}function I2(n,t,e,i,s,o,r,a){const[c,l]=Ke(s),[h,f]=Ke(s+90),p=(b,w)=>n.heightAt(e+c*b+h*w,i+l*b+f*w),u=p(o,0),g=p(-o,0),v=p(0,r),d=p(0,-r);t.position.set(e,Math.max((u+g+v+d)/4,-.05)+a,i),t.rotation.order="YZX",t.rotation.y=Wr(s),t.rotation.z=Math.atan2(u-g,2*o),t.rotation.x=-Math.atan2(v-d,2*r);const m=t.position.y-a;t.updateMatrixWorld(!0);const _=new Ji().setFromObject(t);t.position.y+=m-.09-_.min.y;const M=U2(o,r);M.position.y=m+.05-t.position.y,t.add(M)}let qs;function U2(n,t){if(!qs){const s=new Uint8Array(16384);for(let o=0;o<64;o++)for(let r=0;r<64;r++){const a=(r+.5)/64*2-1,c=(o+.5)/64*2-1,l=Math.hypot(a,c),h=Math.pow(Math.max(0,1-l),1.6);s.set([0,0,0,Math.round(255*h)],(r+o*64)*4)}qs=new ri(s,64,64),qs.needsUpdate=!0,qs.magFilter=qs.minFilter=Je}const e=new xt(new Dn(1,1),new Qo({map:qs,transparent:!0,opacity:.85,depthWrite:!1,fog:!0,polygonOffset:!0,polygonOffsetFactor:-4}));return e.name="ombre-contact",e.rotation.x=-Math.PI/2,e.scale.set(n*2.5,t*2.9,1),e.renderOrder=1,e}function z2(n,t,{low:e,shoreAt:i,orthoColor:s}){const o=new Ce;o.name="objets";const r=[],a=[],c=[];for(const[g,v]of[[-697.2,-452.3],[-660.5,-328.9],[-657,-348.5],[-732.9,-187.8],[-368.5,293],[-701.28,-259.43],[-556.5,256.2],[-557.4,261.1],[-693.8,-283.4]])a.push({x:g,z:v,r:2.2});const l=(g,v)=>(g.name=v,o.add(g),g),h=(g,v,d,m,_,M=0)=>{const{halfL:b,halfW:w}=g.userData.size;return I2(n,g,d,m,_,b,w,M),a.push({x:d,z:m,r:b+.6}),l(g,v)};{const m=h(qu({name:!0}),"Louisette",-697.9,-258.2,330),[_,M]=Ke(110),b=[-697.9-_*2.5,-258.2-M*2.5];a.push({seg:[b,[-697.9,-258.2]],r:1.5});const[w,S]=Ke(70);h(Ka({hull:15921644,hood:13115436,number:1,flag:!0}),"pedalo-greve",b[0]+w*4.6,b[1]+S*4.6,30);const[T,E]=Ke(140);c.push({x:b[0]+T*5.6,z:b[1]+E*5.6,r:1.5,n:260,h:[1.4,2.2]}),m.userData.camera=b}{const[d,m]=Ke(30),_=-686,M=-283,b=[11542874,3120708,13377575,3120708,11542874,15778841,13377575,15778841],w=(S,T,E=.05)=>{const[x,y]=Ke(120);for(let A=-8;A<12;A+=.1)if(n.heightAt(S+x*A,T+y*A)<E)return[S+x*A,T+y*A];return[S,T]};b.forEach((S,T)=>{const E=(T-(b.length-1)/2)*1.75,[x,y]=w(_+d*E,M+m*E),[A,C]=Ke(300);h(Ka({hull:S,hood:15987695}),`pedalo${T}`,x+A*.7,y+C*.7,300+(T%3-1)*4)});for(let S=0;S<9;S++){const T=9+S*1.35,[E,x]=w(_+d*T,M+m*T),[y,A]=Ke(300);h(x2({trolley:S===3||S===7}),`optimist${S}`,E+y*(2.2+.25*(S%2)),x+A*(2.2+.25*(S%2)),300+(S%2?3:-2))}}{const g=[-660.5,-328.9],[v,d]=Ke(156);h(M2(),"catamaran",g[0]+v*11,g[1]+d*11,60,0)}{const g=[-557.4,261.1],v=10,[d,m]=Ke(v),[_,M]=Ke(v+90),b=8.9,w=g[0]+d*b,S=g[1]+m*b,T=l(A2({len:6.5,width:1.25,y0:n.heightAt(w,S)+.04,y1:.32}),"ponton-amarrage");T.position.set(w,0,S),T.rotation.y=Wr(v),a.push({seg:[[w,S],[w+d*10,S+m*10]],r:1.4},{seg:[g,[w,S]],r:1.8}),a.push({seg:[[w+d*6.5-_*4.4,S+m*6.5-M*4.4],[w+d*6.5+_*2,S+m*6.5+M*2]],r:2.4}),c.push({x:w+_*2.4+d*2.2,z:S+M*2.4+m*2.2,r:1.4,n:260,h:[1.2,1.9]});const E=w+_*5.2+d*4.2,x=S+M*5.2+m*4.2,y=l(qu({L:3.1,B:.72,color:12850718,inner:11016736,motor:!0,plank:!1,hump:!1}),"bateau-rouge");y.position.set(E,0,x),y.rotation.y=Wr(v+90+8),r.push({obj:y,x:E,z:x,base:-.06,k:.9,phase:2}),a.push({x:E,z:x,r:2.2})}{const g=[-645.6,-275.6],v=301,[d,m]=Ke(v),[_,M]=Ke(v+90),b=g[0]+d*.2+_*.3,w=g[1]+m*.2+M*.3,S=l(Ka({hull:16053230,hood:16053230}),"pedalo-photographe");S.position.set(b,-.12,w),S.rotation.y=Wr(v),r.push({obj:S,x:b,z:w,base:-.12,k:.8,phase:1})}{const g=[-648,-358],v=124,d=26,m=2,_=1.5,[M,b]=Ke(v),[w,S]=Ke(v+90),T=[g[0]+M*(d-_/2)+w*m/2,g[1]+b*(d-_/2)+S*m/2],E=l(b2(n,[{from:g,heading:v,length:d,width:m,align:"center"},{from:T,heading:v+90,length:14,width:_,align:"center"}]),"ponton-flottant");r.push({obj:E,x:g[0]+M*13,z:g[1]+b*13,base:0,k:.35,phase:0}),a.push({seg:[g,[g[0]+M*d,g[1]+b*d]],r:2.2},{seg:[T,[T[0]+w*8,T[1]+S*8]],r:1.8});const x=[g[0]+M*1.2+w*(m/2-.25),g[1]+b*1.2+S*(m/2-.25)];let y=x;for(let P=0;P<15;P+=.25){const F=[x[0]+w*P,x[1]+S*P];if(n.heightAt(F[0],F[1])>.15){y=F;break}}const A=n.heightAt(y[0],y[1]);l(w2(.62,9),"rocher-bras").position.set(y[0],A+.05,y[1]),l(S2([y[0],A+.32,y[1]],[x[0],.27,x[1]]),"bras-ponton"),a.push({seg:[x,y],r:1.5}),o.userData.pontoon={W:g,E:T,anchor:y,cells:E.userData.cells}}const f=D2(n,[{x:-557.4,z:261.1,heading:10,radius:8,spread:80},{x:-556.6,z:258.6,heading:10,radius:4.5,spread:75,share:1.6},{x:-650.5,z:-350.5,heading:40,radius:5,spread:90},{x:-368.5,z:294.8,heading:40,radius:6,spread:100,share:.3,size:.55,tone:.75}],e?3600:11e3);o.add(f.group);{const g=[-697.2,-452.3],[v,d]=Ke(99);c.push({x:g[0]+v*6,z:g[1]+d*6,r:1.9,n:260,h:[1.1,1.8]}),a.push({wedge:[g[0],g[1],109,140,40],shoreOnly:!0})}{const g=[-368.5,294.8];a.push({wedge:[g[0],g[1],8,41,70]});for(const[v,d,m,_]of[[58,3.5,2.2,420],[75,3,1.8,300],[-2,2.2,1,90]]){const[M,b]=Ke(v);c.push({x:g[0]+M*d,z:g[1]+b*d,r:m,n:_,h:[2.4,3.4]})}}const p=P2(n,i,e,{clumps:c,avoid:a});o.add(p.mesh),o.userData.where={};for(const g of o.children)g.name&&(o.userData.where[g.name]=[+g.position.x.toFixed(1),+g.position.z.toFixed(1)]);o.userData.reeds=p.count,o.userData.triangles=()=>f2(o),o.userData.reedsAt=p.at;function u(g,v,d,m){const _=p.uniforms;p.select(),_.time.value=v,_.screenH.value=innerHeight*Math.min(devicePixelRatio,2),_.sunDir.value.copy(d.sunDir),_.sunColor.value.copy(d.sunColor),_.skyLight.value.copy(d.skyLight),t?.state&&(_.windDir.value.copy(t.state.dir),_.windForce.value=Math.min(1.2,.1+t.state.U/7));const M=h2(m.month,m.day);_.dry.value=M<200?1-Gs(105,150,M)*.85:Gs(235,290,M),_.plumeAmount.value=M>=215||M<100?1:0,_.leafAmount.value=M<200?.3+.7*Gs(95,140,M):1-.65*Gs(310,360,M);const b=M>=200?Gs(285,310,M):1-Gs(0,35,M);for(const w of f.meshes)w.count=Math.round(w.userData.total*b);f.group.visible=b>0;for(const w of r){const S=t.heightAt(w.x,w.z);w.obj.position.y=w.base+S*w.k+.01*Math.sin(v*1.1+w.phase)}}return{group:o,update:u}}const of={lat:47.635,lon:6.1173},tn=Math.PI/180;function $u(n,t){const e=new Date(Date.UTC(n,t+1,0));return e.getUTCDate()-e.getUTCDay()}function rf(n,t,e,i){const s=$u(n,2),o=$u(n,9);return t>2&&t<9||t===2&&(e>s||e===s&&i>=2)||t===9&&(e<o||e===o&&i<3)?2:1}function af(n,t,e,i,{lat:s,lon:o}=of){const r=i-rf(n,t,e,i),c=(Date.UTC(n,t,e)/864e5+24405875e-1+r/24-2451545)/36525,l=(280.46646+c*(36000.76983+c*3032e-7))%360,h=357.52911+c*(35999.05029-1537e-7*c),f=.016708634-c*(42037e-9+1267e-10*c),p=Math.sin(h*tn)*(1.914602-c*(.004817+14e-6*c))+Math.sin(2*h*tn)*(.019993-101e-6*c)+Math.sin(3*h*tn)*289e-6,u=l+p-.00569-.00478*Math.sin((125.04-1934.136*c)*tn),g=23+(26+(21.448-c*(46.815+c*(59e-5-c*.001813)))/60)/60+.00256*Math.cos((125.04-1934.136*c)*tn),v=Math.asin(Math.sin(g*tn)*Math.sin(u*tn)),d=Math.tan(g*tn/2)**2,m=4/tn*(d*Math.sin(2*l*tn)-2*f*Math.sin(h*tn)+4*f*d*Math.sin(h*tn)*Math.cos(2*l*tn)-.5*d*d*Math.sin(4*l*tn)-1.25*f*f*Math.sin(2*h*tn)),M=((r*60+m+4*o)/4-180)*tn,b=s*tn,w=Math.sin(b)*Math.sin(v)+Math.cos(b)*Math.cos(v)*Math.cos(M),S=Math.asin(Math.max(-1,Math.min(1,w))),T=Math.atan2(Math.sin(M),Math.cos(M)*Math.sin(b)-Math.tan(v)*Math.cos(b))+Math.PI,E=Math.cos(S);return{elevation:S/tn,azimuth:T/tn,direction:{x:E*Math.sin(T),y:Math.sin(S),z:-E*Math.cos(T)}}}function F2(n,t,e){const i=o=>af(n,t,e,o).elevation+.833,s=(o,r)=>{for(let a=0;a<40;a++){const c=(o+r)/2;i(o)<0==i(c)<0?o=c:r=c}return(o+r)/2};return{sunrise:s(2,13),sunset:s(13,23.5)}}const ee=Math.PI/180,qn=n=>(n%360+360)%360;function N2(n,t,e,i,{lat:s,lon:o}=of){const r=i-rf(n,t,e,i),a=Date.UTC(n,t,e)/864e5-Date.UTC(1999,11,31)/864e5+r/24,c=qn(125.1228-.0529538083*a),l=5.1454,h=qn(318.0634+.1643573223*a),f=60.2666,p=.0549,u=qn(115.3654+13.0649929509*a),g=qn(282.9404+470935e-10*a),v=qn(356.047+.9856002585*a);let d=u+p/ee*Math.sin(u*ee)*(1+p*Math.cos(u*ee));for(let H=0;H<5;H++)d=d-(d-p/ee*Math.sin(d*ee)-u)/(1-p*Math.cos(d*ee));const m=f*(Math.cos(d*ee)-p),_=f*Math.sqrt(1-p*p)*Math.sin(d*ee),M=Math.atan2(_,m)/ee,b=Math.hypot(m,_),w=b*(Math.cos(c*ee)*Math.cos((M+h)*ee)-Math.sin(c*ee)*Math.sin((M+h)*ee)*Math.cos(l*ee)),S=b*(Math.sin(c*ee)*Math.cos((M+h)*ee)+Math.cos(c*ee)*Math.sin((M+h)*ee)*Math.cos(l*ee)),T=b*Math.sin((M+h)*ee)*Math.sin(l*ee);let E=Math.atan2(S,w)/ee,x=Math.atan2(T,Math.hypot(w,S))/ee;const y=qn(v+g),A=qn(u+h+c),C=qn(A-y),P=qn(A-c);E+=-1.274*Math.sin((u-2*C)*ee)+.658*Math.sin(2*C*ee)-.186*Math.sin(v*ee)-.059*Math.sin((2*u-2*C)*ee)-.057*Math.sin((u-2*C+v)*ee)+.053*Math.sin((u+2*C)*ee)+.046*Math.sin((2*C-v)*ee)+.041*Math.sin((u-v)*ee)-.035*Math.sin(C*ee),x+=-.173*Math.sin((P-2*C)*ee)-.055*Math.sin((u-P-2*C)*ee)-.046*Math.sin((u+P-2*C)*ee);const F=23.4393-3563e-10*a,L=Math.cos(E*ee)*Math.cos(x*ee),z=Math.sin(E*ee)*Math.cos(x*ee)*Math.cos(F*ee)-Math.sin(x*ee)*Math.sin(F*ee),D=Math.sin(E*ee)*Math.cos(x*ee)*Math.sin(F*ee)+Math.sin(x*ee)*Math.cos(F*ee),U=Math.atan2(z,L)/ee,V=Math.atan2(D,Math.hypot(L,z))/ee,et=qn(y+180)/15+r+o/15,ot=qn(et*15-U),vt=Math.cos(ot*ee)*Math.cos(V*ee),Mt=Math.sin(ot*ee)*Math.cos(V*ee),Q=Math.sin(V*ee),k=vt*Math.sin(s*ee)-Q*Math.cos(s*ee),K=vt*Math.cos(s*ee)+Q*Math.sin(s*ee);let J=Math.asin(K)/ee;J-=Math.asin(1/b)/ee*Math.cos(J*ee);const nt=qn(Math.atan2(Mt,k)/ee+180),tt=Math.acos(Math.cos((E-y)*ee)*Math.cos(x*ee))/ee,ht=(1-Math.cos(tt*ee))/2,Et=Math.cos(J*ee);return{elevation:J,azimuth:nt,phase:ht,direction:{x:Et*Math.sin(nt*ee),y:Math.sin(J*ee),z:-Et*Math.cos(nt*ee)}}}const O2=`
  attribute vec4 lamp;   // couleur (0 orangé, 1 blanc), taille, graine, 0
  uniform float night, pixelRatio;
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * mv;
    // Taille apparente : un halo de quelques pixels qui ne disparaît pas au loin.
    gl_PointSize = night < .02 ? 0. : clamp(lamp.y * 1300. / -mv.z, 2.6, 10.) * pixelRatio;
    vKind = lamp.x;
    vNight = night * (.65 + .35 * lamp.z);
    #include <logdepthbuf_vertex>
  }
`,k2=`
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 c = gl_PointCoord - .5;
    float r = length(c) * 2.;
    float a = exp(-r * r * 5.) + .6 * exp(-r * r * 40.);
    if (a < .02) discard;
    vec3 col = vKind > .5 ? vec3(1., .93, .82) : vec3(1., .56, .2);
    gl_FragColor = vec4(col * a * 8. * vNight, a * vNight);
  }
`,B2=`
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
`;async function H2(n,{low:t}){const e=new Ce;e.name="nuit";const i=await(await fetch(n.url("buildings.json"))).json(),s=Array.isArray(i)?i:i.buildings||[];let o=4242;const r=()=>(o=o*16807%2147483647)/2147483647,a=[],c=[];let l=null;for(const g of s){const v=g.r||[];if(!v.length)continue;const d=v.reduce((b,w)=>b+w[0],0)/v.length,m=v.reduce((b,w)=>b+w[1],0)/v.length;g.u==="Religieux"&&Math.hypot(d-2657,m-525)<30&&(l={x:d,z:m,h:g.h||12});const _=Math.abs(v.reduce((b,w,S)=>{const T=v[(S+1)%v.length];return b+w[0]*T[1]-T[0]*w[1]},0))/2,M=(r()<.75?1+(r()<.35?1:0):0)+Math.min(4,Math.floor(_/400));for(let b=0;b<M;b++){const w=v[Math.floor(r()*v.length)],S=d+(w[0]-d)*(.8+.5*r()),T=m+(w[1]-m)*(.8+.5*r());a.push(S,n.heightAt(S,T)+3+5*r(),T),c.push(r()<.82?0:1,1+1.1*r(),r(),0)}}const h=new Se;h.setAttribute("position",new Vt(a,3)),h.setAttribute("lamp",new Vt(c,4));const f={night:{value:0},pixelRatio:{value:Math.min(devicePixelRatio,2)}},p=new np(h,new Ge({uniforms:f,vertexShader:O2,fragmentShader:k2,transparent:!0,depthWrite:!1,blending:qr}));if(p.frustumCulled=!1,e.add(p),l){const g=l.h*2.4,v=new Dn(l.h*1.1,g),d=new Ge({uniforms:f,transparent:!0,depthWrite:!1,blending:qr,vertexShader:`varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
#include <logdepthbuf_vertex>
}`,fragmentShader:B2}),m=new xt(v,d);m.position.set(l.x,n.heightAt(l.x,l.z)+g/2-1,l.z),m.onBeforeRender=(_,M,b)=>{m.rotation.y=Math.atan2(b.position.x-m.position.x,b.position.z-m.position.z)},e.add(m)}function u(g){f.night.value=g,e.visible=g>.01}return{group:e,update:u}}const Qi=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Jt=(n,t,e)=>{const i=Qi((e-n)/(t-n));return i*i*(3-2*i)},_n=(n,t,e)=>n+(t-n)*e,V2=n=>{const t=new zt(n);return[t.r,t.g,t.b]},Ot=n=>V2(n),xe=(n,t,e)=>[_n(n[0],t[0],e),_n(n[1],t[1],e),_n(n[2],t[2],e)];function Ee(n,t,{rz:e=0,ry:i=0,mirror:s=!1}={}){const o=Math.cos(e),r=Math.sin(e),a=Math.cos(i),c=Math.sin(i);return(l,h,f)=>{s&&(f=Math.abs(f));let p=l-n[0],u=h-n[1],g=f-n[2];const v=p*a+g*c,d=-p*c+g*a,m=v*o+u*r,_=-v*r+u*o,M=m/t[0],b=_/t[1],w=d/t[2],S=Math.sqrt(M*M+b*b+w*w),T=m/(t[0]*t[0]),E=_/(t[1]*t[1]),x=d/(t[2]*t[2]),y=Math.sqrt(T*T+E*E+x*x)||1e-9;return S*(S-1)/y}}function co(n,t,e,i,{mirror:s=!1}={}){const o=t[0]-n[0],r=t[1]-n[1],a=t[2]-n[2],c=o*o+r*r+a*a,l=e-i,h=c-l*l,f=1/c;return(p,u,g)=>{s&&(g=Math.abs(g));const v=p-n[0],d=u-n[1],m=g-n[2],_=v*o+d*r+m*a,M=_-c,b=v*c-o*_,w=d*c-r*_,S=m*c-a*_,T=b*b+w*w+S*S,E=_*_*c,x=M*M*c,y=Math.sign(l)*l*l*T;return Math.sign(M)*h*x>y?Math.sqrt(T+x)*f-i:Math.sign(_)*h*E<y?Math.sqrt(T+E)*f-e:(Math.sqrt(T*h*f)+_*l)*f-e}}function cf(n,t=0,e=28){const i=new Pi(n.map(l=>new q(l[0],l[1],l[2])),!1,"centripetal"),s=l=>{const h=l*(n.length-1),f=Math.min(n.length-2,Math.floor(h)),p=h-f,u=p*p*(3-2*p);return n[f][3]+(n[f+1][3]-n[f][3])*u},o=Array.from({length:e+1},(l,h)=>{const f=h/e,p=i.getPoint(f);return[p.x,p.y,p.z,s(f)]}),r=[];for(let l=0;l<e;l++)r.push(co(o[l],o[l+1],o[l][3],o[l+1][3]));let a=[1e9,1e9,1e9],c=[-1e9,-1e9,-1e9];for(const l of o)for(let h=0;h<3;h++)a[h]=Math.min(a[h],l[h]-l[3]),c[h]=Math.max(c[h],l[h]+l[3]);return(l,h,f)=>{const p=Math.max(a[0]-l,0,l-c[0]),u=Math.max(a[1]-h,0,h-c[1]),g=Math.max(a[2]-f,0,f-c[2]),v=Math.hypot(p,u,g);if(v>.05)return v;let d=r[0](l,h,f);for(let m=1;m<e;m++)d=Yc(d,r[m](l,h,f),t);return d}}function Yc(n,t,e){if(e<=0)return Math.min(n,t);const i=Qi(.5+.5*(t-n)/e);return _n(t,n,i)-e*i*(1-i)}class ts{constructor(t=1){this.parts=[],this.k=t}add(t,e,i=0){return this.parts.push({name:t,f:e,k:i}),this}sub(t,e,i=0){return this.parts.push({name:t,f:e,k:i,sub:!0}),this}d(t,e,i){const s=this.k;t/=s,e/=s,i/=s;let o=1e9;for(const r of this.parts){const a=r.f(t,e,i);r.sub?o=-Yc(-o,a,r.k):o=Yc(o,a,r.k)}return o*s}only(t){const e=new ts(this.k);return e.parts=this.parts.filter(i=>t.includes(i.name)),(i,s,o)=>e.d(i,s,o)}nearest2(t,e,i){t/=this.k,e/=this.k,i/=this.k;let s=null,o=1e9,r=null,a=1e9;for(const c of this.parts){if(c.sub)continue;const l=c.f(t,e,i);l<o?(r=s,a=o,s=c.name,o=l):l<a&&(r=c.name,a=l)}return[s,o,r,a]}nearest(t,e,i){t/=this.k,e/=this.k,i/=this.k;let s=null,o=1e9;for(const r of this.parts){if(r.sub)continue;const a=r.f(t,e,i);a<o&&(o=a,s=r.name)}return s}}const Ja=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],G2=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function lf(n,t,e,{clipY:i=-1e9}={}){const[s,o,r,a,c,l]=t,h=Math.ceil((a-s)/e)+1,f=Math.ceil((c-o)/e)+1,p=Math.ceil((l-r)/e)+1,u=new Float32Array(h*f*p),g=(E,x,y)=>E+h*(x+f*y);for(let E=0;E<p;E++)for(let x=0;x<f;x++)for(let y=0;y<h;y++)u[g(y,x,E)]=n(s+y*e,o+x*e,r+E*e);const v=new Int32Array((h-1)*(f-1)*(p-1)).fill(-1),d=(E,x,y)=>E+(h-1)*(x+(f-1)*y),m=[],_=new Float32Array(8);for(let E=0;E<p-1;E++)for(let x=0;x<f-1;x++)for(let y=0;y<h-1;y++){let A=0;for(let z=0;z<8;z++){const[D,U,V]=Ja[z];_[z]=u[g(y+D,x+U,E+V)],_[z]<0&&(A|=1<<z)}if(A===0||A===255)continue;let C=0,P=0,F=0,L=0;for(const[z,D]of G2){if(_[z]<0==_[D]<0)continue;const U=_[z]/(_[z]-_[D]),V=Ja[z],Y=Ja[D];C+=V[0]+(Y[0]-V[0])*U,P+=V[1]+(Y[1]-V[1])*U,F+=V[2]+(Y[2]-V[2])*U,L++}v[d(y,x,E)]=m.length/3,m.push(s+(y+C/L)*e,o+(x+P/L)*e,r+(E+F/L)*e)}const M=e*.25,b=(E,x,y)=>{const A=n(E+M,x,y)-n(E-M,x,y),C=n(E,x+M,y)-n(E,x-M,y),P=n(E,x,y+M)-n(E,x,y-M),F=Math.hypot(A,C,P)||1;return[A/F,C/F,P/F]},w=new Float32Array(m.length);for(let E=0;E<m.length;E+=3){let x=m[E],y=m[E+1],A=m[E+2];for(let P=0;P<3;P++){const F=n(x,y,A),L=b(x,y,A),z=Qi(F,-e,e);x-=L[0]*z,y-=L[1]*z,A-=L[2]*z}m[E]=x,m[E+1]=y,m[E+2]=A;const C=b(x,y,A);w[E]=C[0],w[E+1]=C[1],w[E+2]=C[2]}const S=[],T=(E,x,y,A,C)=>{E<0||x<0||y<0||A<0||m[E*3+1]<i&&m[x*3+1]<i&&m[y*3+1]<i&&m[A*3+1]<i||(C?S.push(E,y,x,E,A,y):S.push(E,x,y,E,y,A))};for(let E=1;E<p-1;E++)for(let x=1;x<f-1;x++)for(let y=0;y<h-1;y++){const A=u[g(y,x,E)]<0,C=u[g(y+1,x,E)]<0;A!==C&&T(v[d(y,x-1,E-1)],v[d(y,x,E-1)],v[d(y,x,E)],v[d(y,x-1,E)],!A)}for(let E=1;E<p-1;E++)for(let x=0;x<f-1;x++)for(let y=1;y<h-1;y++){const A=u[g(y,x,E)]<0,C=u[g(y,x+1,E)]<0;A!==C&&T(v[d(y-1,x,E-1)],v[d(y-1,x,E)],v[d(y,x,E)],v[d(y,x,E-1)],!A)}for(let E=0;E<p-1;E++)for(let x=1;x<f-1;x++)for(let y=1;y<h-1;y++){const A=u[g(y,x,E)]<0,C=u[g(y,x,E+1)]<0;A!==C&&T(v[d(y-1,x-1,E)],v[d(y,x-1,E)],v[d(y,x,E)],v[d(y-1,x,E)],!A)}for(let E=0;E<S.length;E+=3){const x=S[E]*3,y=S[E+1]*3,A=S[E+2]*3,C=m[y]-m[x],P=m[y+1]-m[x+1],F=m[y+2]-m[x+2],L=m[A]-m[x],z=m[A+1]-m[x+1],D=m[A+2]-m[x+2],U=P*D-F*z,V=F*L-C*D,Y=C*z-P*L;if(U*(w[x]+w[y]+w[A])+V*(w[x+1]+w[y+1]+w[A+1])+Y*(w[x+2]+w[y+2]+w[A+2])<0){const et=S[E+1];S[E+1]=S[E+2],S[E+2]=et}}return{pos:m,nrm:Array.from(w),idx:S}}function uf(n,t,e,i,s,o,r=.85){let a=0,c=1;for(let l=1;l<=5;l++){const h=l*o;a+=c*Math.max(0,h-n(t+s[0]*h,e+s[1]*h,i+s[2]*h))/h,c*=.6}return Qi(1-r*a,.25,1)}const Oi=(n,t,e)=>{let i=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function Ku(n,t,e){const i=Math.floor(n),s=Math.floor(t),o=Math.floor(e),r=n-i,a=t-s,c=e-o,l=r*r*(3-2*r),h=a*a*(3-2*a),f=c*c*(3-2*c),p=(u,g,v)=>u+(g-u)*v;return p(p(p(Oi(i,s,o),Oi(i+1,s,o),l),p(Oi(i,s+1,o),Oi(i+1,s+1,o),l),h),p(p(Oi(i,s,o+1),Oi(i+1,s,o+1),l),p(Oi(i,s+1,o+1),Oi(i+1,s+1,o+1),l),h),f)}function W2(n,t,{w:e,e:i=.0012,lift:s=()=>.001,n:o=18,nA:r=10,tilt:a=0,yMax:c=3}){const l=new Pi(t.map(v=>new q(v[0],0,v[1]))),h=[];let f=null,p=0;for(let v=0;v<=o;v++){const d=l.getPointAt(v/o),m=nr(n,[d.x,c,d.z],[0,-1,0],c+1);let _=m[1];const M=n(m[0],m[1],m[2])<.002&&_>-1,b=t[t.length-1];!M&&b.length>2&&f?_=_n(f[1],b[2],Qi(1/Math.max(o-v,1))):!M&&f&&(_=f[1]+p*Math.hypot(d.x-f[0],d.z-f[2])),M&&f&&(p=(_-f[1])/(Math.hypot(d.x-f[0],d.z-f[2])||1)),f=[d.x,_,d.z],h.push([d.x,_+s(v/o),d.z])}const u=new Pi(h.map(v=>new q(...v))),g=.0015;return Sl(v=>{const d=u.getPointAt(v),m=u.getTangentAt(v),_=n(d.x+g,d.y,d.z)-n(d.x-g,d.y,d.z),M=n(d.x,d.y+g,d.z)-n(d.x,d.y-g,d.z),b=n(d.x,d.y,d.z+g)-n(d.x,d.y,d.z-g);let w=new q(_,M,b);(w.lengthSq()<1e-12||n(d.x,d.y,d.z)>.02)&&w.set(0,1,0),w.normalize();const S=new q().crossVectors(m,w).normalize(),T=new q().crossVectors(S,m).normalize(),E=Math.cos(a),x=Math.sin(a),y=S.clone().multiplyScalar(E).addScaledVector(T,x),A=T.clone().multiplyScalar(E).addScaledVector(S,-x),C=e(v);return{c:[d.x+A.x*i,d.y+A.y*i,d.z+A.z*i],X:y.toArray(),Y:A.toArray(),w:C,hu:i,hd:i*.6,ew:.6,eh:1}},o*2,r)}function Sl(n,t,e,{ts:i=null,capStart:s=!0,capEnd:o=!0}={}){const r=[],a=[],c=[],l=[],h=i||Array.from({length:t+1},(d,m)=>m/t);for(const d of h){const m=n(d);for(let _=0;_<e;_++){const M=_/e*Math.PI*2,b=Math.cos(M),w=Math.sin(M),S=w<0?m.w*(m.wl??1):m.w,T=Math.sign(b)*Math.pow(Math.abs(b),m.ew??1)*S,E=Math.sign(w)*Math.pow(Math.abs(w),m.eh??1)*(w>0?m.hu:m.hd),x=m.disp?m.disp(M,d):0,y=Math.hypot(b/Math.max(S,1e-6),w/Math.max(w>0?m.hu:m.hd,1e-6))||1,A=b/Math.max(S,1e-6)/y*x,C=w/Math.max(w>0?m.hu:m.hd,1e-6)/y*x,P=T+A,F=E+C;r.push(m.c[0]+m.X[0]*P+m.Y[0]*F,m.c[1]+m.X[1]*P+m.Y[1]*F,m.c[2]+m.X[2]*P+m.Y[2]*F),c.push(d,M),l.push(...m.c)}}const f=h.length;for(let d=0;d+1<f;d++)for(let m=0;m<e;m++){const _=d*e+m,M=d*e+(m+1)%e,b=_+e,w=M+e;a.push(_,b,M,M,b,w)}const p=(d,m)=>{const _=[0,0,0];for(let b=0;b<e;b++)for(let w=0;w<3;w++)_[w]+=r[(d*e+b)*3+w]/e;const M=r.length/3;r.push(..._),c.push(d?1:0,0),l.push(..._);for(let b=0;b<e;b++){const w=d*e+b,S=d*e+(b+1)%e;m?a.push(M,w,S):a.push(M,S,w)}};s&&p(0,!1),o&&p(f-1,!0);const u=new Se;u.setAttribute("position",new Vt(r,3)),u.setIndex(a),u.computeVertexNormals();const g=u.attributes.normal.array;let v=0;for(let d=0;d<f*e;d++)v+=g[d*3]*(r[d*3]-l[d*3])+g[d*3+1]*(r[d*3+1]-l[d*3+1])+g[d*3+2]*(r[d*3+2]-l[d*3+2]);if(v<0){for(let d=0;d<a.length;d+=3){const m=a[d+1];a[d+1]=a[d+2],a[d+2]=m}u.setIndex(a),u.computeVertexNormals()}return{g:u,par:c}}function Vi(n,t,e=12,i=8,s={}){const o=new Pi(n.map(a=>new q(...a))),r=o.computeFrenetFrames(e,!1);return Sl(a=>{const c=Math.round(a*e),l=o.getPointAt(a),h=r.normals[c],f=r.binormals[c],p=t(a);return{c:[l.x,l.y,l.z],X:[f.x,f.y,f.z],Y:[h.x,h.y,h.z],w:p*(s.flat||1),hu:p,hd:p}},e,i,s)}class es{constructor(){this.P=[],this.N=[],this.C=[],this.F=[],this.R=[],this.V=[],this.W=[],this.I=[],this.tris=0}push(t,e,i,s,o=null){const r=this.P.length/3;for(let a=0;a<t.length/3;a++){const c=t[a*3],l=t[a*3+1],h=t[a*3+2],f=[e[a*3],e[a*3+1],e[a*3+2]],p=s(c,l,h,f,o?o(a):null),u=p.ao??1;this.P.push(c,l,h),this.N.push(...f),this.C.push(p.c[0]*u,p.c[1]*u,p.c[2]*u);const g=p.f||[0,0,0,0];this.F.push(g[0],g[1],g[2],g[3]);const v=p.rig||[0,0];this.R.push(v[0],v[1],p.dens??120,p.wet??0);const d=p.piv||[0,0,0];this.V.push(d[0],d[1],d[2]),this.W.push(p.flap||0)}for(const a of i)this.I.push(a+r);return this.tris+=i.length/3,this}pushGeo(t,e,i){const s=t.attributes.position.array,o=t.attributes.normal.array,r=t.index?Array.from(t.index.array):Array.from({length:s.length/3},(a,c)=>c);return this.push(Array.from(s),Array.from(o),r,e,i)}geometry(){const t=new Se;return t.setAttribute("position",new Vt(this.P,3)),t.setAttribute("normal",new Vt(this.N,3)),t.setAttribute("color",new Vt(this.C,3)),t.setAttribute("aFeat",new Vt(this.F,4)),t.setAttribute("aRig",new Vt(this.R,4)),t.setAttribute("aPiv",new Vt(this.V,3)),t.setAttribute("aFlap",new Vt(this.W,1)),t.setIndex(this.I),t.computeBoundingSphere(),t}}function nr(n,t,e,i=.5){const s=a=>n(t[0]+e[0]*a,t[1]+e[1]*a,t[2]+e[2]*a);let o=0,r=0;if(s(0)<0){let a=0;for(;s(o)<0&&o<i&&a++<2e3;)r=o,o+=Math.max(-s(o)*.8,1e-4);let c=r,l=o;for(let h=0;h<30;h++){const f=(c+l)/2;s(f)<0?c=f:l=f}return o=(c+l)/2,[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o]}for(let a=0;a<400&&o<i;a++){const c=s(o);if(Math.abs(c)<1e-5)break;if(c<0){let l=r,h=o;for(let f=0;f<30;f++){const p=(l+h)/2;s(p)>0?l=p:h=p}o=(l+h)/2;break}r=o,o+=Math.max(c*.8,1e-4)}return[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o]}const En=Math.PI,ke=(n,t,e)=>n?t:e;function q2(n,t){const e=[Math.cos(n.dir),Math.sin(n.dir),0],i=[-Math.sin(n.dir),Math.cos(n.dir),0],s=[0,0,1],o=n.ts<1?t>n.ts?Math.sqrt(Qi(1-((t-n.ts)/(1-n.ts))**2)):1:Math.max(1-t,0)**(n.pointe||1),r=Math.max(o,.015),a=(n.wF?n.wF(t):n.ts<1?_n(n.w0,n.w1,t):n.w0)*r,c=n.ts<1?.35+.65*r:r,l=n.huF?n.huF(t):n.ts<1?_n(n.hu0,n.hu1,t):n.hu0,h=l*c,f=(n.hdF?n.hdF(t):n.ts<1?_n(n.hd0,n.hd1,t):n.hd0)*c;let p=n.profil?n.profil(t):0;n.huF&&n.droit&&(p+=n.huF(0)-l);const u=n.L*t;return{c:[n.base[0]+e[0]*u+i[0]*p,n.base[1]+e[1]*u+i[1]*p,n.base[2]||0],X:s,Y:i,w:a,hu:h,hd:f,ew:n.ew??.75,eh:n.eh??.9,wl:n.wl??.92,disp:n.disp?(v,d)=>n.disp(d,v):null}}function Mo(n,t){const e=ke(t,64,14),i=ke(t,40,12),s=Array.from({length:e+1},(o,r)=>{const a=r/e;return 1-(1-a)*(1-a)*.35-(1-a)*.65});return Sl(o=>q2(n,o),e,i,{ts:s})}function oa(n,t,e){return new Ki(t,ke(e,18,8),ke(e,12,6)).translate(n[0],n[1],n[2])}function ra(n,t,e=.55,i=[0,0,1]){return(s,o,r)=>{const a=[s-n[0],o-n[1],Math.abs(r)-Math.abs(n[2])],c=Math.hypot(...a)||1,h=(a[0]*i[0]+a[1]*i[1]+a[2]*i[2])/c>1-e*.5;return{c:Ot(h?"#050403":t),f:[0,0,1,0]}}}function _o(n,t,e,i,s,{clipY:o=-1e9,aoStep:r=.012,jit:a=0,jitScale:c=80,calme:l=[],couture:h=["aile",.3]}={}){const f=(v,d,m)=>t.d(v,d,m),p=lf(f,e,i,{clipY:o});if(a)for(let v=0;v<p.pos.length;v+=3){const d=p.pos[v],m=p.pos[v+1],_=p.pos[v+2];if(l.includes(t.nearest(d,m,_)))continue;const M=Ku(d*c,m*c,_*c)-.5+.5*(Ku(d*c*2.7+7,m*c*2.7,_*c*2.7)-.5),b=a*M*2;p.pos[v]+=p.nrm[v]*b,p.pos[v+1]+=p.nrm[v+1]*b,p.pos[v+2]+=p.nrm[v+2]*b}const u=t.k,g=1.5*i/u;return n.push(p.pos,p.nrm,p.idx,(v,d,m,_)=>{const[M,b,w,S]=t.nearest2(v,d,m),T=s(v/u,d/u,m/u,_,M),E=w?.5*(1-Jt(0,g,S-b)):0;if(E>.01){const x=s(v/u,d/u,m/u,_,w);T.c=xe(T.c,x.c,E),T.f=(T.f||[0,0,0,0]).map((y,A)=>_n(y,(x.f||[0,0,0,0])[A],E)),T.dens=_n(T.dens??120,x.dens??120,E),T.rig&&x.rig&&T.piv===x.piv&&(T.rig=T.rig.map((y,A)=>_n(y,x.rig[A],E)))}return T.ao=uf(f,v,d,m,_,r),h&&w&&M===h[0]!=(w===h[0])&&(T.ao*=1-h[1]*(1-Jt(0,g*.8,S-b))*Jt(.6,-.2,_[1])),T}),f}function X2(n,t,e,i,s,o,{off:r=6e-4,aoStep:a=.012}={}){const c=lf(t,e,i),l=c.pos.length/3,h=new Float32Array(l);for(let u=0;u<l;u++)h[u]=s(c.pos[u*3],c.pos[u*3+1],c.pos[u*3+2],[c.nrm[u*3],c.nrm[u*3+1],c.nrm[u*3+2]]).w;const f=[];for(let u=0;u<c.idx.length;u+=3)h[c.idx[u]]>.02&&h[c.idx[u+1]]>.02&&h[c.idx[u+2]]>.02&&f.push(c.idx[u],c.idx[u+1],c.idx[u+2]);const p=Array.from(c.pos);for(let u=0;u<l;u++)for(let g=0;g<3;g++)p[u*3+g]+=c.nrm[u*3+g]*r;n.push(p,Array.from(c.nrm),f,(u,g,v,d)=>({...s(u,g,v,d),ao:uf(o,u,g,v,d,a)}))}const lo=(n,t=.5)=>e=>n*Math.sqrt(Jt(0,.12,e))*(1-t*e*e);function aa(n,t,e,i,s={}){for(const o of e)for(const r of[1,-1]){const a=W2(t,o.path.map(([c,l,...h])=>[c,l*r,...h]),{w:o.w,e:o.e??.0012,lift:o.lift??(()=>.0015),tilt:(o.tilt??0)*r,n:ke(i,16,3),nA:ke(i,10,4),yMax:o.yMax??3});n.pushGeo(a.g,(c,l,h,f,p)=>{const[u,g]=p,v=Math.cos(g);let d=Ot(o.c);o.bord&&(d=xe(d,Ot(o.bord),Jt(.55,.9,Math.abs(v))*Jt(.1,.3,u))),o.tige&&(d=xe(d,Ot(o.tige),.7*Jt(.09,.03,Math.abs(v))*Jt(.05,.15,u)));const m=Math.sin(g)<0?.55:1-.25*Jt(.6,.95,Math.abs(v))*(1-Jt(.7,1,u));return{c:d,f:[0,0,o.gloss??.12,o.irid??0],ao:m,...s}},c=>a.par.slice(c*2,c*2+2))}}function Lr(n,t=1){const i=new ts(.82).add("corps",Ee([0,.022,0],[.19,.086,.112])).add("poitrine",Ee([.11,.025,0],[.1,.078,.098]),.05).add("poupe",Ee([-.15,.045,0],[.1,.055,.075],{rz:-.3}),.04).add("queue",Ee([-.245,.08,0],[.055,.013,.042],{rz:-.4}),.02).add("aile",Ee([-.07,.084,.046],[.175,.03,.046],{rz:.04,ry:.1,mirror:!0}),.02).add("cou",co([.12,.06,0],[.172,.16,0],.056,.042),.035).add("tete",Ee([.19,.2,0],[.047,.036,.033],{rz:-.14}),.028).add("joue",Ee([.198,.19,.01],[.033,.027,.021],{mirror:!0}),.015).add("front",co([.2,.228,0],[.233,.206,0],.024,.0142),.018),s=new es,o=[.12*.82,.07*.82,0],r=[.12,.06],a=[.172,.16],c=(a[0]-r[0])**2+(a[1]-r[1])**2,l=(M,b)=>((M-r[0])*(a[0]-r[0])+(b-r[1])*(a[1]-r[1]))/c,h=nr((M,b,w)=>i.d(M,b,w),[.207*.82,.207*.82,0],[0,0,1]),f=.0048,p=[h[0],h[1],h[2]-f*.45],u=p.map(M=>M/.82),g=n?{head:Ot("#163c22"),ring:Ot("#e8e5dc"),breast:Ot("#5c2c1b"),flank:Ot("#aaa79f"),back:Ot("#6c5d4b"),wing:Ot("#878075"),prim:Ot("#3c3834"),spec:Ot("#1b2766"),black:Ot("#0d0e10"),tail:Ot("#d7d4cc"),belly:Ot("#c9c6be")}:{head:Ot("#9a7a56"),crown:Ot("#4a3825"),brown:Ot("#7a5a3b"),breast:Ot("#8c6a47"),wing:Ot("#6c5136"),prim:Ot("#3e3022"),spec:Ot("#1b2766"),tail:Ot("#b09878"),belly:Ot("#a68a66")},v={rig:[1,0],piv:o};_o(s,i,[-.28,-.06,-.105,.22,.22,.105],ke(t,.005,.02),(M,b,w,S,T)=>{const E=l(M,b);let x,y=[.3,0,0,0],A=[0,0],C=140;const P=T==="tete"||T==="joue"||T==="front"||T==="cou"&&E>.58;(T==="cou"||P)&&(A=[T==="cou"?Jt(.05,.7,E):1,0]);const F=T==="aile"?Jt(-.002,.006,Math.min(M+.148,-.1-M))*Jt(.003,-.003,b-.076)*Jt(-.003,.003,b-.068)*Jt(.85,.6,S[1]):0,L=T==="aile"?Jt(.012,.006,Math.min(M+.15,-.085-M)):0;if(n)if(P)x=g.head,y=[.04,0,.45,1],C=320;else if(T==="cou")x=xe(g.back,g.breast,Jt(-.6,-.2,S[0])),x=xe(x,g.head,Jt(.53,.6,E)),x=xe(x,g.ring,Jt(.075,.03,Math.abs(E-.49))*Jt(-.75,-.45,S[0])),y=[.25,0,.1,Jt(.53,.6,E)],E>.55&&(C=260);else if(T==="aile"){if(x=xe(g.wing,g.prim,Jt(-.165,-.19,M)),y=[.3,0,.1,0],C=70,F>0){const z=xe(g.spec,L>.5?Ot("#f2f0ea"):g.spec,L);x=xe(x,z,F),y=[.3*(1-F),0,.4*F,.5*F]}}else if(T==="queue")x=xe(g.tail,g.black,Jt(.5,.85,S[1])*Jt(.025,.012,Math.abs(w))*Jt(-.29,-.25,M)),y=[.3,0,.1,0],C=70;else{x=xe(g.flank,g.back,Jt(.078,.094,b)),x=xe(x,g.belly,Jt(-.005,-.02,b)),x=xe(x,g.breast,Jt(-.008,.008,M-(.095-.4*b)));const z=Jt(-.158,-.172,M);x=xe(x,g.belly,Jt(-.13,-.15,M)*(1-z)*Jt(.07,.05,b)),x=xe(x,g.black,z),y=[.06+.25*Jt(.078,.094,b),(1-z)*Jt(.01,-.01,M-(.095-.4*b)),.3*z,0],C=150}else if(P){const z=Jt(.0065,.0035,Math.abs(b-(u[1]+(M-u[0])*.15)))*Jt(.15,.17,M)*Jt(u[0]+.018,u[0]+.01,M),D=Math.max(Jt(-.004,.004,b-(.222-(M-.19)*.3)),T==="cou"?Jt(-.4,-.6,S[0])*Jt(.55,.65,E):0);x=xe(g.head,g.crown,Math.max(z,D)),y=[.1,.7,0,0],C=300}else if(T==="cou")x=xe(g.breast,g.head,Jt(.45,.6,E)),y=[1.5,.3,0,0],C=150;else if(T==="aile"){if(x=xe(g.wing,g.prim,Jt(-.165,-.19,M)),y=[1.6,0,0,0],C=55,F>0){const z=xe(g.spec,Ot("#efe9df"),L);x=xe(x,z,F),y=[1.6-1.6*F,0,.4*F,.5*F]}}else T==="queue"?(x=g.tail,y=[1.5,0,0,0],C=60):(x=xe(g.brown,g.breast,Jt(.02,.08,M)),x=xe(x,g.belly,Jt(-.005,-.02,b)),y=[1.75,0,0,0],C=70);return{c:x,f:y,rig:A,piv:o,dens:C,wet:1}},{clipY:-.05,aoStep:.012,jit:.0011,jitScale:90,calme:["tete","joue","front"]});const d={base:[.226*.82,.2015*.82,0],dir:-.17,L:.074,ts:.8,droit:!0,wF:M=>_n(.0108,.0121,M),huF:M=>_n(.0116,.0043,Jt(.12,.7,M)),hdF:M=>_n(.0092,.0029,Jt(.12,.75,M)),profil:M=>-.0012*Math.sin(En*M)+.0012*Jt(.8,1,M),disp:(M,b)=>{let w=0;for(const S of[1,-1]){const T=En/2-S*.78,E=(M-.2)/.045,x=(b-T)/.2;E*E+x*x<1&&(w-=.0011*(1-E*E-x*x))}return M>.86&&Math.abs(b-En/2)<.85&&(w+=7e-4*Jt(.86,.92,M)*(1-Math.abs(b-En/2)/.85)),Math.abs(Math.sin(b))<.07&&(w-=4e-4),w}},m=Mo(d,t);s.pushGeo(m.g,(M,b,w,S,T)=>{const[E,x]=T,y=Math.sin(x)>0,A=Math.abs(Math.sin(x));let C;const P=[1,-1].some(L=>{const z=(E-.2)/.045,D=(x-(En/2-L*.78))/.2;return z*z+D*D<.7});if(n)C=y?xe(Ot("#a8a83c"),Ot("#d0c043"),Jt(.1,.7,E)):Ot("#c89c3c");else{const L=y&&E>.1&&E<.8&&A>.55+.15*Math.sin(E*40+x*7)*.5;C=Ot(L?"#3b2a1c":y?"#cf7a2c":"#d88a36")}y&&E>.89&&Math.abs(x-En/2)<.95&&(C=Ot("#111010")),P&&(C=xe(C,Ot("#1a140c"),.85)),A<.08&&(C=xe(C,Ot("#2a2014"),.7));const F=y&&A<.3&&E<.85?-1:0;return{c:C,f:[0,F,.55,0],rig:[1,0],piv:o}},M=>m.par.slice(M*2,M*2+2));for(const M of[1,-1]){const b=[p[0],p[1],p[2]*M];s.pushGeo(oa(b,f,t),(w,S,T)=>({...ra(b,"#2a1a0e",.7)(w,S,T),...v}))}if(n)for(const M of[.0032,-.0032]){const b=Vi([[-.238,.088,M],[-.239,.104,M],[-.232,.1135,M*1.2],[-.223,.1145,M*1.4]].map(w=>w.map(S=>S*.82)),w=>.0028*(1-.6*w),ke(t,16,6),ke(t,8,4),{flat:2.6});s.pushGeo(b.g,()=>({c:Ot("#0d0e10"),f:[0,0,.5,.5]}))}{const M=(S,T,E)=>i.d(S,T,E),b=[0,1,2,3].map(S=>({path:[[-.06-S*.008,.052-S*.004],[-.17,.034-S*.003],[-.262+S*.008,-.006+S*.0015]].map(([T,E])=>[T*.82,E*.82]),w:lo(.00861),e:.0011,lift:T=>.0012+S*7e-4+.002*T,c:n?"#3e3833":"#3a2e22",tige:"#6a625a",bord:n?"#4a443e":"#6a5440",tilt:.12})),w=[0,1,2].map(S=>({path:[[-.005-S*.02,.05-S*.007],[-.1-S*.02,.046-S*.006],[-.185-S*.01,.03-S*.005]].map(([T,E])=>[T*.82,E*.82]),w:lo(.0135*.82,.45),e:.0012,lift:T=>.0045+S*.0012+.0015*T,tilt:.18,c:n?S===2?"#8a7c6c":"#8f877c":"#5c432c",bord:n?S===2?"#5c3422":"#a29a8e":"#b39272",tige:n?"#6c6258":"#3a2a1a"}));aa(s,M,[...b,...w],t)}const _=s.geometry();return _.userData={tris:s.tris,name:n?"colvert":"cane",spine:[[-.29*.82,.1*.82],[.12*.82,.06*.82],[.19*.82,.2*.82],[d.base[0]+Math.cos(d.dir)*d.L,d.base[1]+Math.sin(d.dir)*d.L]],bill:{tip:[d.base[0]+Math.cos(d.dir)*d.L,d.base[1]+Math.sin(d.dir)*d.L],dir:d.dir,o:d},expect:{len:[.5,.65],bill:[.05,.06],ratio:[.4,.55],neckHead:[.8,1.6]},foot:[.22,.125],sdf:(M,b,w)=>i.d(M,b,w),body:{sdf:i.only(["corps","poitrine","poupe","aile"]),c:[0,.02*.82],ang:0},neck:{a:[r[0]*.82,r[1]*.82],b:[a[0]*.82,a[1]*.82],head:[.19*.82,.2*.82]}},_}function Zu(n=1){const t=[[.28,.14,0,.088],[.38,.26,0,.062],[.4,.38,0,.047],[.36,.48,0,.04],[.37,.58,0,.036],[.42,.64,0,.034]],e=new ts().add("corps",Ee([0,.1,0],[.4,.17,.21])).add("poitrine",Ee([.2,.09,0],[.17,.155,.17]),.1).add("poupe",Ee([-.3,.17,0],[.16,.11,.14],{rz:-.45}),.08).add("queue",Ee([-.43,.285,0],[.07,.024,.062],{rz:-.8}),.04).add("aile",Ee([-.06,.215,.1],[.36,.09,.11],{rz:-.14,ry:.07,mirror:!0}),.06).add("voute",Ee([-.2,.285,.05],[.24,.075,.075],{rz:-.3,ry:.04,mirror:!0}),.07).add("cou",cf(t),.06).add("tete",Ee([.47,.655,0],[.075,.042,.036],{rz:-.45}),.03).add("tubercule",Ee([.521,.667,0],[.024,.018,.014],{rz:-.6}),.008),i=new es,s=[.3,.16,0],o={base:[.508,.633,0],dir:-.7,L:.128,w0:.017,w1:.0135,hu0:.016,hu1:.005,hd0:.012,hd1:.0035,ts:.82,profil:u=>-.003*Math.sin(En*u),ew:.8,eh:.9,wl:.9,disp:(u,g)=>{let v=0;for(const d of[1,-1]){const m=(u-.3)/.05,_=(g-(En/2-d*.8))/.2;m*m+_*_<1&&(v-=.0014*(1-m*m-_*_))}return u>.88&&Math.abs(g-En/2)<.9&&(v+=9e-4),v}},r=nr((u,g,v)=>e.d(u,g,v),[.49,.648,0],[0,0,1]),a=.0065,c=[r[0],r[1],r[2]-a*.5],l=Ot("#f0eee6");_o(i,e,[-.56,-.1,-.3,.6,.72,.3],ke(n,.011,.04),(u,g,v,d,m)=>{let _=l,M=[.2,0,0,0],b=[0,0],w=80;return m==="cou"&&(b=[Jt(.2,.55,g),0],M=[.15,.2,0,0],w=220,g>.5&&(_=xe(l,Ot("#e6dac4"),.3*Jt(.5,.64,g)))),(m==="tete"||m==="tubercule")&&(b=[1,0],M=[.1,.2,0,0],w=300,_=xe(l,Ot("#e2d2b6"),.4),m==="tubercule"&&(_=Ot("#0b0b0c"),M=[0,0,.45,0])),(m==="aile"||m==="voute")&&(M=[.35,0,.05,0],w=45,u<-.32&&(M=[.45,0,0,0],w=30)),m==="queue"&&(M=[.5,0,0,0],w=50),{c:_,f:M,rig:b,piv:s,dens:w,wet:1}},{clipY:-.06,aoStep:.022,jit:.0022,jitScale:45,calme:["tete","tubercule"]});{const u=e.only(["tete","tubercule"]),g=(v,d,m)=>e.d(v,d,m);X2(i,u,[c[0]-.03,c[1]-.035,-.05,.56,c[1]+.03,.05],.0016,(v,d,m)=>{const _=(v-c[0])/(.52-c[0]),M=.0055+.009*Qi(_),b=Jt(-.3,-.14,_)*Jt(1.4,1.2,_)*Jt(M+.0025,M,Math.abs(d-(c[1]-.002-_*.011)))*Jt(.003,.007,Math.abs(m));return{w:b,c:xe(xe(l,Ot("#e2d2b6"),.4),Ot("#0b0b0c"),Jt(.15,.6,b)),f:[0,0,.4*b,0],rig:[1,0],piv:s,dens:300}},g)}aa(i,(u,g,v)=>e.d(u,g,v),[0,1,2].map(u=>({path:[[-.06-u*.07,.1-u*.014],[-.2-u*.05,.088-u*.014],[-.36-u*.03,.06-u*.012]],w:lo(.05,.5),e:.0045,lift:g=>.0025+u*.002+.012*g*g,tilt:.18,c:"#f1efe8",bord:"#e6e2d8",tige:"#dcd8cc"})),n,{dens:45});const h=Mo(o,n);i.pushGeo(h.g,(u,g,v,d,m)=>{const[_,M]=m,b=Math.sin(M)>0,w=Math.abs(Math.sin(M));let S=Ot(b?"#d4561e":"#c84e1c");return _<.1&&(S=Ot("#0b0b0c")),b&&_>.87&&Math.abs(M-En/2)<1&&(S=Ot("#151313")),w<.1&&(S=xe(S,Ot("#121010"),.85)),[1,-1].some(E=>{const x=(_-.3)/.05,y=(M-(En/2-E*.8))/.2;return x*x+y*y<.7})&&(S=Ot("#1a0e08")),{c:S,f:[0,0,.5,0],rig:[1,0],piv:s}},u=>h.par.slice(u*2,u*2+2));for(const u of[1,-1]){const g=[c[0],c[1],c[2]*u];i.pushGeo(oa(g,a,n),(v,d,m)=>({...ra(g,"#241810",.7)(v,d,m),rig:[1,0],piv:s}))}const f=i.geometry(),p=[o.base[0]+Math.cos(o.dir)*o.L,o.base[1]+Math.sin(o.dir)*o.L];return f.userData={tris:i.tris,name:"cygne",spine:[[-.49,.33],...t.map(u=>[u[0],u[1]]),[.47,.655],p],bill:{tip:p,dir:o.dir,o},expect:{len:[1.4,1.6],bill:[.07,.11],ratio:[.33,.5],neckBase:[2.2,3]},foot:[.6,.26],sdf:(u,g,v)=>e.d(u,g,v),body:{sdf:e.only(["corps","poitrine","poupe","aile","voute"]),c:[0,.1],ang:0},neckR:[t[0][3],t[t.length-1][3]]},f}function Ju(n=1){const t=new ts().add("corps",Ee([0,.034,0],[.102,.057,.058])).add("poitrine",Ee([.052,.033,0],[.062,.053,.053]),.03).add("poupe",Ee([-.064,.057,0],[.062,.041,.045],{rz:-.5}),.03).add("queue",Ee([-.112,.095,0],[.043,.011,.027],{rz:-.85}),.015).add("souscaudale",Ee([-.103,.083,.014],[.03,.019,.014],{rz:-.8,mirror:!0}),.01).add("aile",Ee([-.018,.07,.033],[.08,.022,.026],{rz:-.06,ry:.12,mirror:!0}),.008).add("cou",co([.06,.058,0],[.085,.095,0],.026,.0165),.017).add("tete",Ee([.097,.111,0],[.024,.0205,.0168]),.012).add("plaque",Ee([.116,.119,0],[.011,.013,.0065],{rz:-.9}),.006),e=new es,i=[.067,.065,0],s=[-.062,.065,0],o=nr((p,u,g)=>t.d(p,u,g),[.106,.115,0],[0,0,1]),r=.0034,a=[o[0],o[1],o[2]-r*.45];_o(e,t,[-.18,-.04,-.08,.16,.175,.08],ke(n,.0035,.015),(p,u,g,v,d)=>{let m=Ot("#2a2c35"),_=[.3,0,.05,0],M=[0,0],b=220,w=i;d==="cou"&&(M=[Jt(.065,.1,u),0]),d==="tete"&&(M=[1,0]),d==="plaque"&&(m=Ot("#b8231a"),_=[0,0,.6,0],M=[1,0]);const S=Ot("#4a4230");if(d==="aile"?(m=S,_=[.45,0,.05,0],b=110):(d==="corps"||d==="poupe")&&(m=xe(m,S,Jt(.07,.084,u))),d==="corps"||d==="aile"||d==="poupe"){const T=Jt(.004,.0015,Math.abs(u-(.06+(p+.02)*.12)))*Jt(.03,.04,Math.abs(g))*Jt(-.075,-.06,p)*Jt(.045,.03,p)*Jt(-.95,-.75,Math.sin(p*210+1));m=xe(m,Ot("#ecebe6"),T),_=[_[0]*(1-T),0,_[2],0]}if(d==="souscaudale"||d==="poupe"||d==="queue"){const T=d==="souscaudale"?1:d==="poupe"?Jt(-.085,-.108,p)*Jt(.055,.078,u):0;m=xe(m,xe(Ot("#121214"),Ot("#f2f1ed"),Jt(.004,.009,Math.abs(g))),T),M=[0,d==="queue"?1:Math.max(T,d==="poupe"?Jt(-.08,-.108,p):0)],w=s,d==="queue"&&(m=Ot("#17181c"),b=90)}return{c:m,f:_,rig:M,piv:w,dens:b,wet:1}},{clipY:-.03,aoStep:.008,jit:7e-4,jitScale:160,calme:["tete","plaque"]}),aa(e,(p,u,g)=>t.d(p,u,g),[0,1,2].map(p=>({path:[[-.005-p*.006,.032-p*.003],[-.05,.025-p*.002],[-.09+p*.005,.008-p*.001]],w:lo(.0072),e:8e-4,lift:u=>.001+p*5e-4+.0012*u,tilt:.15,c:"#2c2820",bord:"#3d3729",tige:"#4a4436"})),n);const c={base:[.111,.109,0],dir:-.22,L:.036,w0:.0058,w1:.002,hu0:.0068,hu1:.0012,hd0:.0058,hd1:.001,ts:1,pointe:.7,ew:.9,eh:.95},l=Mo(c,n);e.pushGeo(l.g,(p,u,g,v,d)=>({c:d[0]>.58?Ot("#e2c128"):xe(Ot("#b8231a"),Ot("#c83a1a"),d[0]),f:[0,0,.6,0],rig:[1,0],piv:i}),p=>l.par.slice(p*2,p*2+2));for(const p of[1,-1]){const u=[a[0],a[1],a[2]*p];e.pushGeo(oa(u,r,n),(g,v,d)=>({...ra(u,"#a0160e",.5)(g,v,d),rig:[1,0],piv:i}))}const h=e.geometry(),f=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return h.userData={tris:e.tris,name:"poule-d-eau",spine:[[-.143,.128],[-.06,.09],[.06,.075],[.097,.111],f],bill:{tip:f,dir:c.dir,o:c,plaque:!0},expect:{len:[.3,.38],bill:[.02,.028],ratio:[.45,.6]},foot:[.13,.07],sdf:(p,u,g)=>t.d(p,u,g),body:{sdf:t.only(["corps","poitrine","poupe","aile"]),c:[0,.034],ang:0}},h}function Qu(n=1){const t=[[.1,.7,0,.045],[.165,.785,0,.03],[.135,.87,0,.022],[.16,.945,0,.019],[.2,.985,0,.0185]],e=new ts().add("corps",Ee([0,.62,0],[.19,.078,.075],{rz:.55})).add("poitrine",Ee([.085,.655,0],[.08,.088,.072],{rz:.3}),.05).add("aile",Ee([-.04,.655,.05],[.225,.08,.048],{rz:.5,ry:.05,mirror:!0}),.02).add("queue",Ee([-.21,.5,0],[.055,.014,.048],{rz:.75}),.02).add("plumes",Ee([.11,.63,0],[.035,.1,.035],{rz:.1}),.03).add("cou",cf(t),.04).add("tete",Ee([.223,.992,0],[.046,.028,.026],{rz:-.05}),.015),i=new es,s=[.1,.7,0],o=nr((u,g,v)=>e.d(u,g,v),[.244,.996,0],[0,0,1]),r=.0055,a=[o[0],o[1],o[2]-r*.45];_o(i,e,[-.32,.42,-.12,.3,1.04,.12],ke(n,.006,.021),(u,g,v,d,m)=>{let _=Ot("#8b929b"),M=[.35,0,0,0],b=[0,0],w=120;if(m==="corps"&&d[1]<-.2&&(_=Ot("#b9bcbe")),m==="aile"&&(_=xe(Ot("#9aa1aa"),Ot("#4a4e55"),Jt(-.17,-.23,u)),M=[.26,0,.03,0],w=80,_=xe(_,Ot("#23252a"),Jt(.085,.115,u)*Jt(.7,.4,d[1]))),m==="queue"&&(_=Ot("#5a6068"),w=60),(m==="plumes"||m==="poitrine")&&(_=Ot("#dcdbd6"),M=[.1,.5,0,0],w=260,d[0]>.2&&Math.abs(v)<.02&&Math.sin(v*700)>.2&&(_=Ot("#3a3b3f"))),m==="cou"&&(b=[Jt(.7,.93,g),0],_=Ot("#d9d8d3"),M=[.1,.4,0,0],w=300,d[0]>.35&&Math.abs(v)<.009&&Math.sin(g*260)>-.2&&(_=Ot("#24252a"))),m==="tete"){b=[1,0],_=Ot("#efeee9"),M=[.05,.2,0,0],w=400;const S=g-(a[1]-.001+(a[0]-u)*.12),T=Jt(a[0]+.012,a[0]+.002,u)*Jt(-.001,.003,S)*(1-Jt(.0075,.0035,Math.abs(v))*Jt(a[0]-.03,a[0]-.005,u));_=xe(_,Ot("#16171b"),T)}return{c:_,f:M,rig:b,piv:s,dens:w,wet:0}},{aoStep:.016,jit:.0016,jitScale:70,calme:["tete"]});{const u=(d,m,_)=>e.d(d,m,_),g=[0,1,2].map(d=>({path:[[.08-d*.03,.045-d*.004],[-.06-d*.03,.05-d*.004],[-.2-d*.02,.033-d*.003,.53-d*.01]],w:lo(.02,.5),e:.0018,lift:m=>.0015+d*.001+.0015*m,tilt:.15,c:"#a2a9b2",bord:"#bcc2c9",tige:"#8a9199",yMax:1.5})),v=[0,1,2,3].map(d=>({path:[[-0-d*.01,.056-d*.004],[-.14,.046-d*.004],[-.275+d*.01,.008+d*.002,.468+d*.004]],w:lo(.016),e:.0016,lift:m=>.0015+d*.001+.003*m,tilt:.12,c:"#2a2c31",bord:"#3b3e44",tige:"#585b61",yMax:1.5}));aa(i,u,[...v,...g],n,{dens:60});for(let d=0;d<9;d++){const m=(d-4)*.0055,_=1-.5*Math.abs(m)/.022,M=Vi([[.12,.72,m*.7],[.152,.655,m],[.162,.6-.02*_,m*1.1],[.152,.62-.1*_,m*1.15]],b=>.0048*(1-.8*b),ke(n,14,5),ke(n,6,3),{flat:2.6});i.pushGeo(M.g,(b,w)=>({c:xe(Ot("#e0dfda"),Ot("#c9c9c6"),Jt(.62,.52,w)),f:[0,.35,.05,0],dens:260}))}}const c={base:[.25,.992,0],dir:-.09,L:.136,w0:.0085,w1:5e-4,hu0:.0095,hu1:5e-4,hd0:.0085,hd1:5e-4,ts:1,pointe:1,ew:.95,eh:.9,wl:.95,profil:u=>-.001*Math.sin(En*u)},l=Mo(c,n);i.pushGeo(l.g,(u,g,v,d,m)=>{const[_,M]=m;let w=Math.sin(M)>0?xe(Ot("#9a8a48"),Ot("#d8a63a"),Jt(0,.4,_)):Ot("#d9ad42");return Math.abs(Math.sin(M))<.08&&(w=xe(w,Ot("#4a3a1a"),.6)),{c:w,f:[0,0,.55,0],rig:[1,0],piv:s}},u=>l.par.slice(u*2,u*2+2));for(const u of[1,-1]){const g=[a[0],a[1],a[2]*u];i.pushGeo(oa(g,r,n),(d,m,_)=>({...ra(g,"#e2c62a",.45)(d,m,_),rig:[1,0],piv:s}));const v=Vi([[.205,1.007,.004*u],[.15,1.008,.006*u],[.08,.994,.008*u],[.035,.975,.01*u]],d=>.0032*(1-.8*d),ke(n,14,5),ke(n,6,3),{flat:1.6});i.pushGeo(v.g,()=>({c:Ot("#141519"),f:[0,0,.3,0],rig:[1,0],piv:s}))}const h=Ot("#a08a4c");for(const u of[1,-1]){const g=Vi([[.005,.6,.036*u],[.012,.48,.04*u],[.02,.36,.042*u]],d=>_n(.013,.0088,d),ke(n,12,3),ke(n,12,6));i.pushGeo(g.g,(d,m)=>({c:m>.5?Ot("#878e96"):h,f:[m>.5?.3:0,0,.2,0]}));const v=Vi([[.02,.36,.042*u],[.012,.2,.045*u],[.002,.025,.047*u]],d=>_n(.0086,.0072,d),ke(n,12,3),ke(n,12,6));i.pushGeo(v.g,()=>({c:h,f:[0,0,.25,0]}));for(const[d,m]of[[-.45,.1],[0,.11],[.45,.095],[En,.05]]){const _=Math.cos(d),M=Math.sin(d)*u,b=Vi([[.002,.022,.047*u],[.002+_*m*.5,.008,.047*u+M*m*.5],[.002+_*m,.004,.047*u+M*m]],w=>.0042*(1-.6*w),ke(n,6,2),ke(n,6,4));i.pushGeo(b.g,()=>({c:h,f:[0,0,.25,0]}))}}const f=i.geometry(),p=[c.base[0]+Math.cos(c.dir)*c.L,c.base[1]+Math.sin(c.dir)*c.L];return f.userData={tris:i.tris,name:"heron",spine:[[-.25,.462],[-.08,.565],[.1,.7],...t.slice(1).map(u=>[u[0],u[1]]),[.223,.992],p],bill:{tip:p,dir:c.dir,o:c},expect:{len:[.9,.98],bill:[.11,.13],height:[.85,1.05],ratio:[.4,.5],bodyLen:[.34,.46]},sdf:(u,g,v)=>e.d(u,g,v),body:{sdf:e.only(["corps","poitrine","aile"]),c:[0,.62],ang:.55}},f}function Jo(n,t,e,i,{camber:s=.01,droop:o=0,levels:r=2,dens:a=40,scallop:c=.4}={}){const l=Math.max(...t.map(v=>v[1])),h=t.map(v=>new Dt(v[0],v[1])),f=Hn.triangulateShape(h,[]);let p=t.map(v=>[v[0],v[1]]),u=f.flat();for(let v=0;v<r;v++){const d=new Map,m=[],_=(M,b)=>{const w=M<b?M+","+b:b+","+M;return d.has(w)||(d.set(w,p.length),p.push([(p[M][0]+p[b][0])/2,(p[M][1]+p[b][1])/2])),d.get(w)};for(let M=0;M<u.length;M+=3){const b=u[M],w=u[M+1],S=u[M+2],T=_(b,w),E=_(w,S),x=_(S,b);m.push(b,T,x,T,w,E,x,E,S,T,E,x)}u=m}const g=v=>{let d=1e9,m=-1e9;for(let _=0;_<t.length;_++){const M=t[_],b=t[(_+1)%t.length];if((M[1]-v)*(b[1]-v)<=0&&M[1]!==b[1]){const w=M[0]+(b[0]-M[0])*(v-M[1])/(b[1]-M[1]);d=Math.min(d,w),m=Math.max(m,w)}}return d>m?[0,0]:[d,m]};for(const v of[1,-1]){const d=[],m=[],_=[];for(const[b,w]of p){const[S,T]=g(Math.min(w,l-1e-4)),E=T>S?(T-b)/(T-S):0,x=w/l,y=e+s*Math.sin(En*Qi(E))*(1-.6*x)+o*x*x;d.push(b,y,w*v),m.push(0,1,0),_.push(x,E)}const M=v>0?u:u.map((b,w)=>u[w-w%3+[0,2,1][w%3]]);n.push(d,m,M,(b,w,S,T,E)=>({c:i(E[0],E[1]),f:[c,0,0,0],dens:a,flap:Math.min(1,E[0])}),b=>_.slice(b*2,b*2+2))}}function El(n,t,{top:e,under:i,head:s,bill:o="#1a1a1a",billL:r=.07,neck:a=0,legs:c=0,legCol:l="#8c7846",tail:h=0,tailCol:f=null,q:p=0}){const u=new ts().add("corps",Ee([0,0,0],[t*.3,t*.085,t*.095])).add("poitrine",Ee([t*.14,-.005*t,0],[t*.14,t*.085,t*.088]),t*.04).add("tete",Ee([t*(.31+a),t*.025,0],[t*.075,t*.06,t*.055]),t*.05);a&&u.add("cou",co([t*.2,0,0],[t*(.31+a),t*.02,0],t*.06,t*.045),t*.03),h&&u.add("queue",Ee([-t*(.3+h*.5),0,0],[t*h*.6,t*.01,t*.07]),t*.03);const g=t/(p>0?70:p===0?34:22);_o(n,u,[-t*(.4+h),-t*.12,-t*.14,t*(.42+a),t*.12,t*.14],g,(m,_,M,b,w)=>({c:w==="tete"||w==="cou"?Ot(s||e):b[1]>-.1?Ot(e):Ot(i),f:[.3,0,w==="tete"?.2:0,0],dens:400/t}),{aoStep:t*.03});const v=t*(.38+a),d=Mo({base:[v-t*.02,t*.02,0],dir:-.05,L:r,w0:t*.022,w1:5e-4,hu0:t*.022,hu1:5e-4,hd0:t*.018,hd1:5e-4,ts:1,pointe:1},0);if(n.pushGeo(d.g,()=>({c:Ot(o),f:[0,0,.5,0]})),c)for(const m of[1,-1]){const _=Vi([[-t*.15,-t*.03,.025*m],[-t*.15-c*.5,-t*.045,.028*m],[-t*.15-c,-t*.05,.028*m]],M=>.007*(1-.3*M),6,5);n.pushGeo(_.g,()=>({c:Ot(l),f:[0,0,.2,0]}))}return u}function Y2(n=0){const t=new es;El(t,.62,{top:"#8f969f",under:"#a9adb1",head:"#e4e3de",bill:"#d8a63a",billL:.12,neck:-.04,legs:.38,q:n});const e=.9,i=.5,s=[[.11,.02],[.14,i*.6],[.12,i],[.07,.7],[.02,.82],[-.03,.88],[-.07,.9],[-.09,.84],[-.1,.87],[-.12,.8],[-.13,.82],[-.15,.74],[-.16,.7],[-.17,.6],[-.2,.45],[-.2,.2],[-.15,.02]];Jo(t,s,.01,(r,a)=>r>.55?Ot(a<.25?"#3a3d44":"#1c1e23"):a>.55?Ot(r<.5&&a<.7&&r>.4?"#23252a":"#a0a7b0"):Ot("#4e545c"),{camber:.025,droop:-.05,dens:25});const o=t.geometry();return o.userData={tris:t.tris,name:"heron-vol",span:e*2},o}function j2(n=0){const t=new es;El(t,.55,{top:"#4c3422",under:"#5a3e28",head:"#9a8c7c",bill:"#2a2a2a",billL:.04,tail:.5,q:n}),Jo(t,[[.1,.03],[.13,.38],[.09,.55],[.03,.72],[-.02,.76],[-.05,.7],[-.07,.74],[-.09,.66],[-.1,.68],[-.12,.58],[-.14,.4],[-.13,.03]],.01,(o,r)=>Ot(o>.7?"#1e1610":r>.6?"#6a4a30":o>.5&&r<.4?"#8a7a68":"#4a3424"),{camber:.02,droop:.04,dens:30,scallop:.6}),Jo(t,[[-.2,0],[-.2,.05],[-.5,.1],[-.47,.03],[-.5,0]],0,()=>Ot("#5a3c26"),{camber:0,levels:1,dens:30});const s=t.geometry();return s.userData={tris:t.tris,name:"milan",span:1.5},s}function Ms({len:n,span:t,body:e,under:i,wingCol:s,wingTip:o=null,tailFork:r=!1,sickle:a=!1,head:c,bill:l="#151515",billL:h,cover:f=null,q:p=-1}){const u=new es;El(u,n,{top:e,under:i,head:c||e,bill:l,billL:h??n*.12,q:p});const g=t/2,v=a?[[n*.08,0],[n*.12,g*.25],[n*.05,g*.6],[-n*.15,g],[-n*.14,g*.82],[-n*.1,g*.4],[-n*.1,0]]:[[n*.1,0],[n*.12,g*.4],[n*.02,g*.8],[-n*.08,g],[-n*.16,g*.9],[-n*.14,g*.5],[-n*.12,0]];Jo(u,v,n*.03,(M,b)=>Ot(o&&M>.55?o:f&&b>.55&&M<.5?f:s),{camber:n*.05,levels:2,dens:300/n,scallop:.3});const d=n*(r?.62:.32),m=r?[[-n*.22,0],[-n*.22,n*.07],[-n*.22-d,n*.16],[-n*.22-d*.55,n*.05],[-n*.22-d*.45,0]]:[[-n*.22,0],[-n*.22,n*.06],[-n*.22-d,n*.09],[-n*.22-d,0]];Jo(u,m,0,()=>Ot(s),{camber:0,levels:1,dens:300/n});const _=u.geometry();return _.userData={tris:u.tris},_}function $2(n=0,t="#121316"){const e=new es,i=new ts().add("corps",Ee([0,.2,0],[.15,.082,.078],{rz:.25})).add("poitrine",Ee([.07,.2,0],[.075,.08,.07]),.03).add("queue",Ee([-.2,.15,0],[.11,.012,.045],{rz:.18}),.02).add("aile",Ee([-.05,.22,.05],[.16,.045,.03],{rz:.2,mirror:!0}),.01).add("cou",co([.1,.22,0],[.15,.27,0],.05,.04),.02).add("tete",Ee([.165,.285,0],[.055,.045,.042]),.02);_o(e,i,[-.33,.08,-.1,.24,.35,.1],ke(n,.006,.017),(r,a,c,l,h)=>({c:Ot(t),f:[.3,0,.35,.15],dens:140}),{aoStep:.012});const s=Mo({base:[.2,.28,0],dir:-.12,L:.068,w0:.011,w1:.001,hu0:.013,hu1:.0015,hd0:.01,hd1:.001,ts:1,pointe:.8,profil:r=>.004*Math.sin(En*r*.8)-.004*r*r},0);e.pushGeo(s.g,()=>({c:Ot("#151515"),f:[0,0,.6,0]}));for(const r of[1,-1]){const a=Vi([[0,.14,.03*r],[.01,.07,.032*r],[.02,0,.034*r]],c=>.007*(1-.25*c),6,5);e.pushGeo(a.g,()=>({c:Ot("#1a1a1a"),f:[0,0,.3,0]}))}const o=e.geometry();return o.userData={tris:e.tris,name:"corneille"},o}function K2(n){const t=new fs({vertexColors:!0,roughness:.85,metalness:0,side:Fe,sheen:.55,sheenRoughness:.55,sheenColor:new zt("#fff1e0")});return t.onBeforeCompile=e=>{e.uniforms.time=n,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},t.customProgramCacheKey=()=>"oiseau-4",t}function Z2(n){const t=new Qo({color:16777215,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return t.onBeforeCompile=e=>{e.uniforms.time=n,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        vec4 diffuseColor = vec4(c, a * smoothstep(2.6, 2., length(q)));`)},t.customProgramCacheKey=()=>"remous-1",t}function jc(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Fn=Math.PI*2,J2=(n,t,e)=>n+(t-n)*e,Q2=n=>new zt(n);class hf{constructor(t=1){this.pos=[],this.nrm=[],this.col=[],this.flap=[],this.r=jc(t)}add(t,e,{mottle:i=.08,flap:s=null}={}){t.attributes.normal||t.computeVertexNormals();const o=t.index?t.toNonIndexed():t,r=o.attributes.position,a=o.attributes.normal,c=e instanceof zt?e:Q2(e);for(let l=0;l<r.count;l++){this.pos.push(r.getX(l),r.getY(l),r.getZ(l)),this.nrm.push(a.getX(l),a.getY(l),a.getZ(l));const h=1+(this.r()-.5)*2*i;this.col.push(c.r*h,c.g*h,c.b*h),this.flap.push(s?s(r.getX(l),r.getY(l),r.getZ(l)):0)}return this}ell(t,e,i,s,o,r,a,c={}){const l=new Ki(1,c.seg||10,c.seg2||7).scale(t,e,i);return c.rz&&l.rotateZ(c.rz),c.ry&&l.rotateY(c.ry),l.translate(s,o,r),this.add(l,a,c)}cyl(t,e,i,s,o,r={}){const a=new q(...t),c=new q(...e),l=c.clone().sub(a),h=l.length(),f=new Be(s,i,h,r.seg||6,1,!1).translate(0,h/2,0);return f.applyQuaternion(new oi().setFromUnitVectors(new q(0,1,0),l.normalize())),f.translate(a.x,a.y,a.z),this.add(f,o,r)}tube(t,e,i,s={}){const o=new Pi(t.map(a=>new q(...a))),r=new er(o,s.n||10,e,s.seg||6);if(s.taper){const a=r.attributes.position,c=(s.seg||6)+1;for(let l=0;l<a.count;l++){const h=Math.floor(l/c)/(s.n||10),f=o.getPointAt(Math.min(1,h)),p=s.taper(h);a.setXYZ(l,f.x+(a.getX(l)-f.x)*p,f.y+(a.getY(l)-f.y)*p,f.z+(a.getZ(l)-f.z)*p)}}return this.add(r,i,s)}wing(t,e,i,s={}){const o=Math.max(...t.map(r=>r[1]));for(const r of[1,-1]){const a=[],c=t.reduce((h,f)=>[h[0]+f[0]/t.length,h[1]+f[1]/t.length],[0,0]);for(let h=0;h<t.length;h++){const f=t[h],p=t[(h+1)%t.length];a.push(c[0],e,c[1]*r,f[0],e+(s.droop||0)*f[1]/o,f[1]*r,p[0],e+(s.droop||0)*p[1]/o,p[1]*r)}const l=new Se;l.setAttribute("position",new Vt(a,3)),this.add(l,i,{mottle:s.mottle??.05,flap:(h,f,p)=>Math.min(1,Math.abs(p)/o)*(s.flapScale??1)})}return this}geometry(){const t=new Se;t.setAttribute("position",new Vt(this.pos,3)),t.setAttribute("color",new Vt(this.col,3)),t.setAttribute("aFlap",new Vt(this.flap,1)),t.setAttribute("normal",new Vt(this.nrm,3));const e=this.flap.length;return t.setAttribute("aFeat",new Vt(new Float32Array(e*4),4)),t.setAttribute("aRig",new Vt(new Float32Array(e*4).map((i,s)=>s%4===2?100:0),4)),t.setAttribute("aPiv",new Vt(new Float32Array(e*3),3)),t}}const tx=()=>Ms({len:.34,span:.8,body:"#e8eaec",under:"#f4f4f2",wingCol:"#c6ccd4",wingTip:"#8a9098",tailFork:!0,head:"#141414",bill:"#c8281c",billL:.035}),ex=()=>Ms({len:.16,span:.25,body:"#1c8ac8",under:"#d8701c",wingCol:"#0e5a8a",head:"#1270a8",billL:.04}),nx=()=>Ms({len:.4,span:.75,body:"#7a8090",under:"#9a8a90",wingCol:"#7a8090",wingTip:"#30343c",cover:"#f0f0f0",head:"#7a8090",bill:"#d8b0a0",billL:.02});function th(n,t,e){const i=new hf(e);i.cyl([0,0,0],[-t*.75,0,0],t*.025,t*.02,n,{seg:4,mottle:.1}),i.ell(t*.12,t*.05,t*.05,t*.1,0,0,n),i.ell(t*.04,t*.05,t*.08,t*.22,0,0,"#1a2a3a");const s=[[t*.06,0],[t*.07,t*.45],[t*.02,t*.5],[-t*.02,t*.45],[-t*.01,0]];return i.wing(s,t*.04,"#c8d4dc",{mottle:.02}),i.wing(s.map(([o,r])=>[o-t*.1,r]),t*.04,"#c8d4dc",{mottle:.02}),i.geometry()}function ix(n,t){return Math.round((Date.UTC(2001,n,t)-Date.UTC(2001,0,1))/864e5)}const Co=(n,t,e)=>n>=t&&n<=e,eh=Math.PI/180;async function sx(n,t,{low:e,shoreAt:i}={}){const s=new Ce;s.name="faune";const o={value:0},r=K2(o),a=jc(2008),c=n.levels.lake,l=4,h=Math.ceil((c.x1-c.x0)/l),f=Math.ceil((c.z1-c.z0)/l),p=new Float32Array(h*f);for(let wt=0;wt<f;wt++)for(let pt=0;pt<h;pt++){const dt=c.x0+(pt+.5)*l,Ht=c.z0+(wt+.5)*l;p[pt+wt*h]=n.heightAt(dt,Ht)<-.15?1e6:0}const u=l,g=l*Math.SQRT2;for(let wt=0;wt<f;wt++)for(let pt=0;pt<h;pt++){const dt=pt+wt*h;p[dt]&&(pt>0&&(p[dt]=Math.min(p[dt],p[dt-1]+u)),wt>0&&(p[dt]=Math.min(p[dt],p[dt-h]+u),pt>0&&(p[dt]=Math.min(p[dt],p[dt-h-1]+g)),pt<h-1&&(p[dt]=Math.min(p[dt],p[dt-h+1]+g))))}for(let wt=f-1;wt>=0;wt--)for(let pt=h-1;pt>=0;pt--){const dt=pt+wt*h;p[dt]&&(pt<h-1&&(p[dt]=Math.min(p[dt],p[dt+1]+u)),wt<f-1&&(p[dt]=Math.min(p[dt],p[dt+h]+u),pt<h-1&&(p[dt]=Math.min(p[dt],p[dt+h+1]+g)),pt>0&&(p[dt]=Math.min(p[dt],p[dt+h-1]+g))))}const v=(wt,pt)=>{const dt=Math.floor((wt-c.x0)/l),Ht=Math.floor((pt-c.z0)/l);return dt<0||Ht<0||dt>=h||Ht>=f?0:p[dt+Ht*h]},d=(wt,pt)=>{const dt=[];for(let Ht=0;Ht<p.length;Ht++)p[Ht]>=wt&&p[Ht]<=pt&&dt.push(Ht);return dt},m=wt=>[c.x0+(wt%h+.5)*l,c.z0+(Math.floor(wt/h)+.5)*l],_=d(4,16),M=d(40,1e5),b=d(3,6),w=d(8,200),S=(wt,pt=a)=>m(wt[Math.floor(pt()*wt.length)]),T=(wt,pt)=>t?t.heightAt(wt,pt):0,E=new Pe,x=new oi,y=new oi,A=new q,C=new q,P=new q(0,1,0);new q(1,0,0);const F=new Pe().makeScale(0,0,0),L=new q(1e9,0,0);function z(wt,pt,dt){const Ht=wt.clone(),Xt=new Ln(new Float32Array(pt*4),4),Zt=new Ln(new Float32Array(pt*4),4);Ht.setAttribute("iAnim",Xt),Ht.setAttribute("iPose",Zt);const I=new Gi(Ht,r,pt);I.name=dt,I.frustumCulled=!1;for(let $=0;$<pt;$++)I.setMatrixAt($,F);return s.add(I),{mesh:I,anim:Xt,pose:Zt}}function D(wt,pt,dt,Ht=null,{lod:Xt=40,cap:Zt=6,far:I=1/0}={}){const $=z(wt,pt,dt),at=Ht?z(Ht,Math.min(Zt,pt),dt+"-pres"):null,ut=new Float32Array(pt*16),st=new Uint8Array(pt),Rt=new Float32Array(pt*4),Bt=new Float32Array(pt*4),Yt=new Pe;return{n:pt,set(Ft,gt,Lt,_t,jt,re=0,he=0,de=1){x.setFromAxisAngle(P,jt),(re||he)&&x.multiply(y.setFromEuler(new Zn(he,0,re,"ZXY"))),E.compose(A.set(gt,Lt,_t),x,C.set(de,de,de)).toArray(ut,Ft*16),st[Ft]=1},hide(Ft){st[Ft]=0},flap(Ft,gt,Lt,_t,jt){Rt[Ft*4]=gt,Rt[Ft*4+1]=Lt,Rt[Ft*4+2]=_t,Rt[Ft*4+3]=jt},pose(Ft,gt=0,Lt=0,_t=0){Bt[Ft*4]=gt,Bt[Ft*4+1]=Lt,Bt[Ft*4+2]=_t},done(){let Ft=0;const gt=Xt*Xt,Lt=I*I;for(let _t=0;_t<pt;_t++){if($.anim.array.set(Rt.subarray(_t*4,_t*4+4),_t*4),$.pose.array.set(Bt.subarray(_t*4,_t*4+4),_t*4),!st[_t]){$.mesh.setMatrixAt(_t,F);continue}Yt.fromArray(ut,_t*16);const jt=ut[_t*16+12]-L.x,re=ut[_t*16+13]-L.y,he=ut[_t*16+14]-L.z;if(jt*jt+re*re+he*he>Lt){$.mesh.setMatrixAt(_t,F);continue}at&&Ft<at.mesh.instanceMatrix.count&&jt*jt+re*re+he*he<gt?(at.mesh.setMatrixAt(Ft,Yt),at.anim.array.set(Rt.subarray(_t*4,_t*4+4),Ft*4),at.pose.array.set(Bt.subarray(_t*4,_t*4+4),Ft*4),$.mesh.setMatrixAt(_t,F),Ft++):$.mesh.setMatrixAt(_t,Yt)}$.mesh.instanceMatrix.needsUpdate=!0,$.anim.needsUpdate=!0,$.pose.needsUpdate=!0,at&&(at.mesh.count=Ft,at.mesh.instanceMatrix.needsUpdate=!0,at.anim.needsUpdate=!0,at.pose.needsUpdate=!0)}}}const U=96,V=new Dn(6,6).rotateX(-Math.PI/2),Y=new Ln(new Float32Array(U*4),4);V.setAttribute("iWake",Y);const et=new Gi(V,Z2(o),U);et.name="remous",et.frustumCulled=!1,et.renderOrder=2,et.count=0,s.add(et);function ot(wt,pt,dt,Ht,Xt,Zt,I){const $=et.count;$>=U||(wt-L.x)**2+(dt-L.z)**2>14400||(x.setFromAxisAngle(P,Ht),et.setMatrixAt($,E.compose(A.set(wt,pt+.004,dt),x,C.set(Xt,1,Xt))),Y.setXYZW($,Zt,I,Xt,1),et.count=$+1)}const vt=(wt,pt)=>Math.atan2(-pt,wt);function Mt(wt,pt,dt,Ht,Xt={}){for(const Zt of wt)Zt.a=a()*Fn,Zt.v=Ht*(.6+.8*a()),Zt.ph=a()*100;return Zt=>{wt.forEach((I,$)=>{const at=Xt.jerky?.55+.45*Math.sin(o.value*9+I.ph):1,ut=Xt.pause&&Math.sin(o.value*.05+I.ph)>.3?.05:1;if(I.fix){const _t=I.fix,jt=Math.sin(o.value*.05+I.ph)*_t.drift;I.x=_t.x+Math.cos(_t.a)*jt,I.z=_t.z+Math.sin(_t.a)*jt,I.a=_t.a}else{const _t=v(I.x,I.z),jt=v(I.x+6,I.z)-v(I.x-6,I.z),re=v(I.x,I.z+6)-v(I.x,I.z-6),he=_t<dt[0]?Math.atan2(re,jt):_t>dt[1]?Math.atan2(-re,-jt):null;if(he!==null&&(jt||re)){let se=he-I.a;se=Math.atan2(Math.sin(se),Math.cos(se)),I.a+=Math.sign(se)*Math.min(Math.abs(se),Zt*.8)}else I.a+=Math.sin(o.value*.07+I.ph)*Zt*.25;const de=I.x+Math.cos(I.a)*I.v*Zt*at*ut,ge=I.z+Math.sin(I.a)*I.v*Zt*at*ut;v(de,ge)>.5?(I.x=de,I.z=ge):I.a+=Math.PI*.6}let st=0;const Rt=o.value;if(Xt.dabble&&!I.fix?.still){const _t=Math.sin(Rt*.21+I.ph*3);_t>.93&&(st=-1.1*Math.min(1,(_t-.93)*25))}let Bt=.35*Math.sin(Rt*.23+I.ph)+.25*Math.sin(Rt*.61+I.ph*2.3),Yt=0,Ft=0;if(Xt.kind==="canard"&&!st&&!I.fix?.still){const _t=Math.sin(Rt*.11+I.ph*5);if(_t>.9){const jt=Math.min(1,(_t-.9)*30);Bt=J2(Bt,2.5*Math.sign(Math.sin(I.ph))+.15*Math.sin(Rt*7),jt),Yt=.55*jt}}if(Xt.kind==="cygne"&&!I.fix?.still){const _t=Math.sin(Rt*.08+I.ph*4);_t>.88&&(Yt=1.25*Math.min(1,(_t-.88)*20))}if(Xt.kind==="poule"){const _t=at*ut;Yt=.22*Math.max(0,Math.sin(Rt*9+I.ph))*(ut>.5?1:0),Ft=.35*Math.pow(Math.max(0,Math.sin(Rt*4.5+I.ph*2)),6)*(_t>.1?1:.4),Bt*=.6}const gt=vt(Math.cos(I.a),Math.sin(I.a)),Lt=T(I.x,I.z);pt.set($,I.x,Lt-(Xt.sink||0),I.z,gt,st,0,I.s||1),pt.pose($,Bt,Yt,Ft),ot(I.x,Lt,I.z,gt,Xt.len||.45,I.v*at*ut,I.ph)}),pt.done()}}const Q=[];for(const[wt,pt]of[[.12,2],[.2,3],[.29,2],[.38,3],[.46,2],[.53,2]]){const[dt,Ht]=Jh(wt,700+a()*150);for(let Xt=0;Xt<pt;Xt++){const Zt=dt+(a()-.5)*8,I=Ht+(a()-.5)*8;Q.push({x:Zt,z:I,fix:{x:Zt,z:I,a:a()*Fn,drift:2}})}}const k=(wt,pt,dt,Ht,Xt,Zt=1.2,I=!1)=>{const $=dt*eh,at=Xt*eh;return{x:wt+Math.sin($)*Ht,z:pt-Math.cos($)*Ht,fix:{x:wt+Math.sin($)*Ht,z:pt-Math.cos($)*Ht,a:Math.atan2(-Math.cos(at),Math.sin(at)),drift:Zt,still:I}}};Q.push(k(-732.9,-187.8,119,24,207,1.5,!0)),Q.push(k(-732,-188,105,13,15,.6,!0)),Q.push(k(-557.4,261.1,344,120,80,1.5),k(-557.4,261.1,345.5,124,85,1.5));for(let wt=0;wt<3;wt++){const[pt,dt]=S(_);Q.push({x:pt,z:dt},{x:pt+3,z:dt+2})}const K=D(Zu(0),Q.length,"cygnes",e?null:Zu(1),{cap:4}),J=Mt(Q,K,[6,400],.12,{kind:"cygne",len:1.05}),nt=[],tt=[];for(let wt=0;wt<(e?8:16);wt++){const[pt,dt]=S(_),Ht=2+Math.floor(a()*4);for(let Xt=0;Xt<Ht;Xt++)(Xt%2?tt:nt).push({x:pt+(a()-.5)*6,z:dt+(a()-.5)*6})}nt.push(k(-730,-200.4,97,3.6,195,.35,!0)),tt.push(k(-730,-200.4,106,4.4,192,.35,!0));const ht=D(Lr(!0,0),nt.length,"colverts",e?null:Lr(!0,1),{far:260}),Et=D(Lr(!1,0),tt.length,"canes",e?null:Lr(!1,1),{far:260}),H=Mt(nt,ht,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),O=Mt(tt,Et,[4,30],.25,{dabble:!0,kind:"canard",len:.44}),G=[];for(let wt=0;wt<(e?8:18);wt++){const[pt,dt]=S(b);G.push({x:pt,z:dt})}const W=D(Ju(0),G.length,"poules-d-eau",e?null:Ju(1),{cap:4,far:200}),j=Mt(G,W,[3,9],.3,{jerky:!0,pause:!0,kind:"poule",len:.27}),lt=n.meta.lake.islands[0]||[],it=(wt,pt,dt)=>{let Ht=!1;for(let Xt=0,Zt=dt.length-1;Xt<dt.length;Zt=Xt++){const[I,$]=dt[Xt],[at,ut]=dt[Zt];$>pt!=ut>pt&&wt<(at-I)*(pt-$)/(ut-$)+I&&(Ht=!Ht)}return Ht},ft=lt.reduce((wt,[pt,dt])=>[wt[0]+pt/lt.length,wt[1]+dt/lt.length],[0,0]),St=[];try{const wt=await(await fetch(n.url("trees.json"))).json();for(const[pt,dt,Ht,Xt]of wt)if(lt.length&&it(pt,dt,lt)){const Zt=a()*Fn,I=n.heightAt(pt,dt);St.push({x:pt+Math.cos(Zt)*Xt*.45,y:I+Ht*.9,z:dt+Math.sin(Zt)*Xt*.45})}}catch{}if(!St.length&&lt.length)for(let wt=0;wt<6;wt++)St.push({x:ft[0]+(a()-.5)*30,y:6,z:ft[1]+(a()-.5)*10});const yt=new hf(21).add(new Be(.45,.3,.22,9).translate(0,-.1,0),"#3a2c1e",{mottle:.3}).geometry(),N=D(yt,Math.min(St.length,14),"nids");St.slice(0,14).forEach((wt,pt)=>N.set(pt,wt.x,wt.y-.15,wt.z,a()*Fn)),N.done();const R=[];for(let wt=0;wt<40;wt++){const[pt,dt]=S(b);R.push({x:pt,z:dt})}const X=[],Z=e?10:18;for(let wt=0;wt<Z;wt++){const pt=wt<Math.min(8,St.length),dt=pt?St[wt]:R[wt%R.length];X.push({mode:"stand",at:{...dt,y:pt?dt.y:null},yaw:a()*Fn,wait:10+a()*120,perched:pt,ph:a()*100})}const rt=D(Qu(0),Z,"herons",e?null:Qu(1),{cap:3}),ct=D(Y2(),Z,"herons-en-vol",null,{far:450});function Wt(wt,pt){X.forEach((dt,Ht)=>{if(dt.mode==="stand"){dt.wait-=wt;const Xt=dt.at.y??T(dt.at.x,dt.at.z)-.25,Zt=Math.sin(o.value*.3+dt.ph),I=Zt>.97?Math.min(1,(Zt-.97)*60):0;if(rt.set(Ht,dt.at.x,Xt,dt.at.z,dt.yaw),rt.pose(Ht,.3*Math.sin(o.value*.09+dt.ph),.15+1*I,0),ct.hide(Ht),dt.wait<0&&pt){const $=dt.perched?R[Math.floor(a()*R.length)]:St.length?St[Math.floor(a()*St.length)]:R[0],at={x:dt.at.x,y:Xt,z:dt.at.z},ut=$.y??T($.x,$.z)-.25,st=Math.hypot($.x-at.x,$.z-at.z);dt.mode="fly",dt.from=at,dt.to={x:$.x,y:ut,z:$.z},dt.t=0,dt.dur=Math.max(6,st/8.5),dt.top=Math.min(35,8+st*.06),dt.perched=$.y!=null,ct.flap(Ht,13.5,.55,dt.ph,.05)}else dt.wait<0&&(dt.wait=30)}else{dt.t+=wt/dt.dur;const Xt=Math.min(1,dt.t),Zt=dt.from,I=dt.to,$=Zt.x+(I.x-Zt.x)*Xt,at=Zt.z+(I.z-Zt.z)*Xt,ut=Zt.y+(I.y-Zt.y)*Xt+dt.top*4*Xt*(1-Xt)+1.2,st=vt(I.x-Zt.x,I.z-Zt.z);ct.set(Ht,$,ut,at,st,(1-2*Xt)*.12),rt.hide(Ht),Xt>=1&&(dt.mode="stand",dt.at=I,dt.yaw=st,dt.wait=60+a()*240)}}),rt.done(),ct.done()}const At=Ms({len:.18,span:.33,body:"#101a3a",under:"#e2d2b8",wingCol:"#0c1228",tailFork:!0,head:"#6a2a1a"}),mt=Ms({len:.17,span:.42,body:"#1c1814",under:"#2a241e",wingCol:"#16120e",tailFork:!1,sickle:!0}),Ut=Ms({len:.2,span:.38,body:"#16181a",under:"#202224",wingCol:"#1a1c20",tailFork:!1}),bt=Ms({len:.46,span:.95,body:"#121316",under:"#16171a",wingCol:"#101114",tailFork:!1}),kt=e?12:26,ie=e?10:22,Qt=e?20:50,Gt=D(At,kt,"hirondelles",null,{far:140}),ce=D(mt,ie,"martinets",null,{far:160}),B=D(j2(),2,"milans",null,{far:350}),Nt=D(tx(),3,"sternes",null,{far:220}),qt=D(ex(),1,"martin-pecheur",null,{far:80}),$t=D($2(),6,"corneilles",null,{far:160}),It=D(bt,3,"corneilles-en-vol",null,{far:220}),Tt=D(nx(),3,"pigeons",null,{far:160}),te=D(Ut,Qt,"etourneaux",null,{far:260}),pe=[D(th("#2a6ad8",.035,41),10,"agrions"),D(th("#8a6a3a",.07,42),4,"aeschnes")],Le=(wt,pt)=>Array.from({length:wt},()=>({p:[a()*Fn,a()*Fn,a()*Fn,a()*Fn],w:pt*(.7+.6*a()),k:a()})),be=Le(kt,.35),In=Le(ie,.25),Tn=Le(Qt,1),Li=[{c:[0,0],R:90,w:.05,ph:0,h:110},{c:[0,0],R:70,w:-.065,ph:2,h:150}],Qn=[0,1,2].map(wt=>({ph:a()*Fn,c:S(M),R:40+30*a()})),Ct={swallow:null,crow:[],last:new q(1e9,0,0)},oe=new Map;function le(wt,pt,dt){let Ht=null,Xt=1e12;for(let Zt=0;Zt<500;Zt++){const[I,$]=m(dt[Math.floor(a()*dt.length)]),at=(I-wt)**2+($-pt)**2;at<Xt&&(Xt=at,Ht=[I,$])}return Ht}function me(wt){Ct.last.copy(wt.position),Ct.swallow=le(wt.position.x,wt.position.z,w.length?w:M),Ct.crow=[];for(let pt=0;pt<200&&Ct.crow.length<6;pt++){const dt=a()*Fn,Ht=25+a()*95,Xt=wt.position.x+Math.cos(dt)*Ht,Zt=wt.position.z+Math.sin(dt)*Ht,I=n.heightAt(Xt,Zt);I>.5&&I<8&&(!i||i(Xt,Zt)>8)&&Ct.crow.push({x:Xt,y:I,z:Zt,yaw:a()*Fn,ph:a()*50})}Ct.edge=le(wt.position.x,wt.position.z,b)}function Ae(wt,pt,dt,Ht,Xt){const[Zt,I,$,at]=wt.p,ut=wt.w;return[dt*(Math.sin(ut*pt+Zt)*.7+.3*Math.sin(2.3*ut*pt+I)),Ht+Xt*(.5+.5*Math.sin(1.7*ut*pt+$)),dt*(Math.cos(ut*pt+Zt)*.7+.3*Math.sin(1.9*ut*pt+at))]}function Re(wt,pt,dt,Ht,Xt,Zt,I=0){const $=oe.get(dt);if($){const at=Ht-$[0],ut=Zt-$[2],st=Xt-$[1],Rt=Math.hypot(at,ut),Bt=Rt>1e-5?vt(at,ut):$[3];let Yt=Bt-$[3];Yt=Math.atan2(Math.sin(Yt),Math.cos(Yt));const Ft=Math.max(-.9,Math.min(.9,Yt*25))+I;wt.set(pt,Ht,Xt,Zt,Bt,Math.atan2(st,Rt+1e-4)*.8,-Ft),oe.set(dt,[Ht,Xt,Zt,Bt])}else oe.set(dt,[Ht,Xt,Zt,0]),wt.set(pt,Ht,Xt,Zt,0)}function We(wt,pt,dt,Ht,Xt){dt&&dt.position.distanceTo(Ct.last)>150&&me(dt);const Zt=dt?dt.position.x:0,I=dt?dt.position.z:0,$=Xt&&Co(Ht,100,265)&&Ct.swallow;for(let gt=0;gt<kt;gt++){if(!$){Gt.hide(gt);continue}const Lt=be[gt],[_t,jt,re]=Ae(Lt,pt,70+40*Lt.k,.6,3);Re(Gt,gt,"sw"+gt,Ct.swallow[0]+_t,T(Ct.swallow[0]+_t,Ct.swallow[1]+re)+jt,Ct.swallow[1]+re),Gt.flap(gt,55,.75*(Math.sin(pt*1.3+Lt.p[0])>-.3?1:.05),Lt.p[1],0)}Gt.done();const at=Xt&&Co(Ht,120,218);for(let gt=0;gt<ie;gt++){if(!at){ce.hide(gt);continue}const Lt=In[gt],[_t,jt,re]=Ae(Lt,pt,160,25,60);Re(ce,gt,"sf"+gt,Zt+_t,jt+5,I+re),ce.flap(gt,48,.55*(Math.sin(pt*.9+Lt.p[2])>0?1:.05),Lt.p[1],0)}ce.done();const ut=Xt&&Co(Ht,70,232);Li.forEach((gt,Lt)=>{if(!ut){B.hide(Lt);return}const _t=gt.ph+gt.w*pt,jt=150+Math.cos(_t)*gt.R+200*Math.sin(pt*.004+Lt),re=-100+Math.sin(_t)*gt.R;Re(B,Lt,"k"+Lt,jt,gt.h+10*Math.sin(pt*.03+Lt),re,0),B.flap(Lt,3,.04+(Math.sin(pt*.07+Lt*3)>.97?.4:0),Lt,-.06)}),B.done();const st=Xt&&Co(Ht,122,228);Qn.forEach((gt,Lt)=>{if(!st){Nt.hide(Lt);return}const _t=(pt*.05+gt.ph)%1,jt=gt.ph+pt*.12,re=gt.c[0]+Math.cos(jt)*gt.R,he=gt.c[1]+Math.sin(jt*1.3)*gt.R;let de=7+2*Math.sin(pt*.5+Lt),ge=.6;if(_t>.8&&_t<.9&&(ge=.8),_t>=.9){const se=(_t-.9)/.1;de=7*(1-Math.sin(se*Math.PI))+.1,ge=.1}Re(Nt,Lt,"t"+Lt,re,T(re,he)+de,he),Nt.flap(Lt,20,ge,gt.ph,.1)}),Nt.done();const Rt=pt%97/97;if(Xt&&Ct.edge&&Rt<.06){const gt=Rt/.06,Lt=1.1,_t=Ct.edge[0]+Math.cos(Lt)*(gt-.5)*80,jt=Ct.edge[1]+Math.sin(Lt)*(gt-.5)*80;Re(qt,0,"kf",_t,T(_t,jt)+.9,jt),qt.flap(0,70,.7,0,0)}else qt.hide(0);qt.done();for(let gt=0;gt<6;gt++){const Lt=Ct.crow[gt];if(!Xt||!Lt){$t.hide(gt);continue}Lt.x+=Math.cos(Lt.yaw)*.15*wt*(Math.sin(pt*.4+Lt.ph)>.5?1:0),Lt.z+=Math.sin(Lt.yaw)*.15*wt*(Math.sin(pt*.4+Lt.ph)>.5?1:0),Lt.yaw+=Math.sin(pt*.2+Lt.ph)*wt*.4,$t.set(gt,Lt.x,n.heightAt(Lt.x,Lt.z),Lt.z,vt(Math.cos(Lt.yaw),Math.sin(Lt.yaw)),Math.sin(pt*2.1+Lt.ph)>.6?-.6:0)}$t.done();for(let gt=0;gt<3;gt++){if(!Xt){It.hide(gt),Tt.hide(gt);continue}const Lt={p:[gt,gt*2,gt*3,gt*4],w:.02+.01*gt},[_t,jt,re]=Ae(Lt,pt,260,18,25);Re(It,gt,"cf"+gt,Zt+_t,n.heightAt(Zt+_t,I+re)+jt,I+re),It.flap(gt,18,.5,gt,0);const[he,de,ge]=Ae({p:[gt+5,gt,gt+1,gt+2],w:.03+.01*gt},pt,220,14,20);Re(Tt,gt,"pg"+gt,Zt-he,n.heightAt(Zt-he,I+ge)+de,I+ge),Tt.flap(gt,24,.6*(Math.sin(pt*.8+gt)>-.5?1:.05),gt,.05)}It.done(),Tt.done();const Bt=Xt&&(Ht>250||Ht<80),Yt=pt%180/180;for(let gt=0;gt<Qt;gt++){if(!Bt||Yt>.3){te.hide(gt);continue}const Lt=Yt/.3,_t=Tn[gt],jt=Zt-400+800*Lt,re=I-150+60*Math.sin(Lt*6),he=40+10*Math.sin(Lt*9),de=jt+14*Math.sin(_t.p[0]+pt*.9)+6*Math.sin(_t.p[1]+pt*2.1),ge=he+6*Math.sin(_t.p[2]+pt*1.3),se=re+14*Math.cos(_t.p[3]+pt*.8);Re(te,gt,"st"+gt,de,ge,se),te.flap(gt,40,.6,_t.p[0],0)}te.done();const Ft=Xt&&Co(Ht,125,265)&&Ct.edge&&dt;pe.forEach((gt,Lt)=>{for(let _t=0;_t<gt.n;_t++){if(!Ft){gt.hide(_t);continue}const jt=_t*7.1+Lt*3.3,re=Math.floor(pt/(1.5+_t%3)+jt),he=jc(re*31+_t),de=Zt+(Ct.edge[0]-Zt)*Math.min(1,18/Math.max(1,Math.hypot(Ct.edge[0]-Zt,Ct.edge[1]-I))),ge=I+(Ct.edge[1]-I)*Math.min(1,18/Math.max(1,Math.hypot(Ct.edge[0]-Zt,Ct.edge[1]-I))),se=de+(he()-.5)*14+.05*Math.sin(pt*7+jt),Ue=ge+(he()-.5)*14+.05*Math.cos(pt*6+jt),Te=Math.max(T(se,Ue),n.heightAt(se,Ue));gt.set(_t,se,Te+.3+he()*.7+.03*Math.sin(pt*5+jt),Ue,he()*Fn,0,0,Lt?1.4:1),gt.flap(_t,120,.5,jt,0)}gt.done()})}function Qe(wt,pt,dt,Ht,Xt){o.value=pt,Xt&&L.copy(Xt.position),et.count=0;const Zt=ix(Ht.month??5,Ht.day??20),I=(Ht.night||0)<.5&&(dt?.sunDir?dt.sunDir.y>-.05:!0);J(wt),H(wt),O(wt),j(wt),Wt(wt,I),We(wt,pt,Xt,Zt,I),et.instanceMatrix.needsUpdate=!0,Y.needsUpdate=!0}return{group:s,update:Qe}}function $c(n){let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Wi=Math.PI*2,Fo=[{name:"butome",h:1.2,w:.7,grow:[130,290],bloom:[160,230]},{name:"salicaire",h:1.2,w:.6,grow:[120,300],bloom:[185,245]},{name:"reine-des-prés",h:1.3,w:.7,grow:[110,300],bloom:[170,230]},{name:"laîche",h:1,w:.9,grow:[0,366],bloom:[120,170],dry:!0},{name:"tulipe sauvage",h:.4,w:.22,grow:[70,150],bloom:[95,125]},{name:"renoncule",h:.55,w:.35,grow:[80,260],bloom:[125,190],meadow:!0},{name:"marguerite",h:.5,w:.3,grow:[60,300],bloom:[125,200],meadow:!0},{name:"trèfle",h:.25,w:.25,grow:[90,280],bloom:[140,220],meadow:!0},{name:"cardamine",h:.35,w:.22,grow:[70,160],bloom:[95,135],meadow:!0},{name:"lychnis",h:.55,w:.3,grow:[100,220],bloom:[135,185],meadow:!0}],Zi=Fo.length;function ox(){const e=128*Zi,i=256*2,s=()=>{const b=document.createElement("canvas");return b.width=e,b.height=i,[b,b.getContext("2d")]},[o,r]=s(),[a,c]=s();r.fillStyle="#4a5a2a",r.fillRect(0,0,e,i),c.fillStyle="#000",c.fillRect(0,0,e,i);const l=b=>{b(r,!1),b(c,!0)},h=b=>b?"#fff":null,f=(b,w,S)=>l((T,E)=>{T.strokeStyle=h(E)||S,T.lineWidth=w,T.lineCap="round",T.beginPath(),b.forEach(([x,y],A)=>A?T.lineTo(x,y):T.moveTo(x,y)),T.stroke()}),p=(b,w,S,T,E,x,y=0)=>l((A,C)=>{const P=(b+S)/2+y,F=(w+T)/2,L=-(T-w),z=S-b,D=Math.hypot(L,z)||1;A.fillStyle=h(C)||x,A.beginPath(),A.moveTo(b-L/D*E,w-z/D*E),A.quadraticCurveTo(P-L/D*E*.8,F-z/D*E*.8,S,T),A.quadraticCurveTo(P+L/D*E*.8,F+z/D*E*.8,b+L/D*E,w+z/D*E),A.fill()}),u=(b,w,S,T)=>l((E,x)=>{E.fillStyle=h(x)||T,E.beginPath(),E.arc(b,w,S,0,Wi),E.fill()}),g=(b,w,S,T,E,x)=>{l((y,A)=>{y.fillStyle=h(A)||E,y.beginPath();for(let C=0;C<T*2;C++){const P=C/(T*2)*Wi,F=C%2?S*.45:S;y.lineTo(b+Math.cos(P)*F,w+Math.sin(P)*F)}y.fill()}),x&&u(b,w,S*.3,x)},v=["#3f5a22","#4d6a2a","#5a7430","#36501e","#62803a"];for(let b=0;b<Zi;b++)for(let w=0;w<2;w++){const S=$c(b*17+w*5+3),T=b*128,E=w*256,x=w===0,y=T+128/2,A=E+256-2,C=()=>v[Math.floor(S()*v.length)],P=Fo[b].name;if(P==="butome"){for(let F=0;F<11;F++){const L=(S()-.5)*.5;p(y+(S()-.5)*16,A,y+Math.sin(L)*120,A-150-S()*70,2.2,C(),(S()-.5)*20)}if(x)for(let F=0;F<3;F++){const L=y+(S()-.5)*50,z=E+18+S()*25;f([[y+(S()-.5)*6,A],[L,z]],2,"#4a6a2a");for(let D=0;D<14;D++){const U=-Math.PI/2+(S()-.5)*2.6,V=10+S()*14,Y=L+Math.cos(U)*V,et=z+Math.sin(U)*V*.8;f([[L,z],[Y,et]],1,"#5a7a3a"),g(Y,et,4.5,3,S()<.5?"#e7a6bf":"#d88aa8","#8a2a4a")}}}else if(P==="salicaire"||P==="reine-des-prés"){const F=4+Math.floor(S()*3);for(let L=0;L<F;L++){const z=y+(S()-.5)*30,D=E+15+S()*40,U=z+(S()-.5)*30;f([[z,A],[U,D]],2.2,P==="salicaire"?"#5a4a2a":"#6a3a2a");for(let V=A-20;V>D+50;V-=14){const Y=(A-V)/(A-D),et=z+(U-z)*Y;p(et,V,et-22-S()*8,V-8-S()*10,3.5,C(),3),p(et,V,et+22+S()*8,V-8-S()*10,3.5,C(),-3)}if(x&&P==="salicaire")for(let V=D;V<D+70;V+=3){const Y=(A-V)/(A-D),et=z+(U-z)*Y,ot=3+5*(V-D)/70;u(et+(S()-.5)*ot*2,V,2.4+S(),S()<.5?"#a02c86":"#b8489c")}if(x&&P==="reine-des-prés")for(let V=0;V<5;V++){const Y=U+(S()-.5)*34,et=D+4+S()*22;f([[U,D+30],[Y,et]],1.2,"#5a4a2a");for(let ot=0;ot<26;ot++){const vt=S()*Wi,Mt=Math.sqrt(S())*9;u(Y+Math.cos(vt)*Mt*1.3,et+Math.sin(vt)*Mt*.6,1.2+S()*1.1,S()<.6?"#efe6c2":S()<.7?"#e2d6a6":"#f6f0da")}}}}else if(P==="laîche"){for(let F=0;F<34;F++){const L=(S()-.5)*1.6,z=140+S()*100,D=S()<.15;p(y+(S()-.5)*20,A,y+Math.sin(L)*z*.7,A-Math.cos(L)*z,2,D?"#8a7a4a":S()<.5?"#4f6a3a":"#5d7a44",L*40)}if(x)for(let F=0;F<6;F++){const L=y+(S()-.5)*40,z=E+20+S()*40;f([[y,A],[L,z]],1.5,"#5a6a3a");for(let D=0;D<3;D++)p(L,z+D*14,L+(S()-.5)*6,z+D*14-12,2.6,"#3a2a1a")}}else if(P==="tulipe sauvage"){for(let F=0;F<3;F++)p(y+(S()-.5)*10,A,y+(S()-.5)*70,A-90-S()*50,4,"#6a8a6a",(S()-.5)*16);if(x){const F=y+(S()-.5)*20,L=E+40;f([[y,A],[F+8,L-6],[F+14,L+6]],2,"#6a8a5a");for(let z=0;z<6;z++){const D=Math.PI/2+(z-2.5)*.35;p(F+14,L+4,F+14+Math.cos(D)*26,L+4+Math.sin(D)*30,5,z%2?"#f2d21e":"#e8c414")}}}else{for(let L=0;L<9;L++){const z=(S()-.5)*2.2;p(y,A,y+Math.sin(z)*40,A-12-S()*30,4,C(),z*10)}const F=x?3+Math.floor(S()*4):0;for(let L=0;L<F;L++){const z=y+(S()-.5)*70,D=E+20+S()*60;if(f([[y+(S()-.5)*8,A],[z,D]],1.6,"#4a6a2a"),P==="renoncule")u(z,D,8,"#f5d200"),u(z,D,3,"#d8a800");else if(P==="marguerite"){for(let U=0;U<16;U++){const V=U/16*Wi;p(z,D,z+Math.cos(V)*13,D+Math.sin(V)*9,2.2,"#f8f8f2")}u(z,D,4,"#e8b800")}else if(P==="trèfle")for(let U=0;U<24;U++)u(z+(S()-.5)*11,D+(S()-.5)*11,2.2,S()<.5?"#c85a8a":"#d880a8");else if(P==="cardamine")for(let U=0;U<6;U++)g(z+(S()-.5)*14,D+(S()-.5)*10,5,4,"#e2d0ee","#c0a0d0");else if(P==="lychnis")for(let U=0;U<3;U++)g(z+(S()-.5)*12,D+(S()-.5)*10,7,5,"#e0709e","#a03060")}}}const d=o.getContext("2d").getImageData(0,0,e,i).data,m=a.getContext("2d").getImageData(0,0,e,i).data,_=new Uint8Array(e*i*4);for(let b=0;b<_.length;b+=4)_[b]=d[b],_[b+1]=d[b+1],_[b+2]=d[b+2],_[b+3]=m[b];const M=new ri(_,e,i,pn);return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=jn,M.magFilter=Je,M.anisotropy=4,M.needsUpdate=!0,M}const rx=`
  attribute vec4 iPos;    // x, y, z, rotation
  attribute vec4 iData;   // espèce, hauteur, largeur, graine
  uniform float grow[${Zi}], bloom[${Zi}], time, wind, maxDist;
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
`,ax=`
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
    vec2 uv = vec2((vType + clamp(vUv.x, .01, .99)) / ${Zi}., (row + 1. - clamp(vUv.y, .005, .995)) * .5);
    vec4 A = texture2D(map, uv);
    vec2 g = fwidth(uv * vec2(${128*Zi}., 512.));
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
`;function cx(){const n=[],t=[],e=[],i=[];for(const[o,r,a,c]of[[1,0,0,1],[0,1,1,0]]){const l=n.length/3;for(const[h,f]of[[0,0],[1,0],[1,1],[0,1]])n.push((h-.5)*o,f,(h-.5)*r),t.push(a,0,c),e.push(h,f);i.push(l,l+1,l+2,l,l+2,l+3)}const s=new bs;return s.setAttribute("position",new Vt(n,3)),s.setAttribute("normal",new Vt(t,3)),s.setAttribute("uv",new Vt(e,2)),s.setIndex(i),s}async function lx(n,{low:t,shoreAt:e,orthoColor:i}={}){const s=new Ce;s.name="flore";const o=$c(1992),r=n.meta.lake,a=(k,K)=>n.heightAt(k,K),c=(k,K)=>a(k,K)<-.15,l=n.meta.pois||{},h=l["base de voile"]||[-678.7,-289.2],f=l["le marais"]||[-391,-585],p=(k,K)=>Math.hypot(k-h[0],K-h[1])<150;let u=[];try{u=await(await fetch(n.url("trees.json"))).json()}catch{}const g=new Map,v=20;for(const k of u){const K=Math.floor(k[0]/v)+","+Math.floor(k[1]/v);(g.get(K)||g.set(K,[]).get(K)).push(k)}const d=(k,K,J)=>{const nt=Math.floor(k/v),tt=Math.floor(K/v);for(let ht=nt-1;ht<=nt+1;ht++)for(let Et=tt-1;Et<=tt+1;Et++)for(const H of g.get(ht+","+Et)||[])if(Math.hypot(H[0]-k,H[1]-K)<J+H[3])return!0;return!1},m=[],_=(k,K,J,nt=1)=>{const tt=Fo[k],ht=Math.max(a(K,J),k===0?0:-10);m.push([K,k===0?Math.max(ht,-.6):ht,J,o()*Wi,k,tt.h*nt*(.75+.5*o()),tt.w*nt*(.8+.4*o()),o()])};function M(k,K,J){for(let nt=0;nt<k.length-1;nt++){const[tt,ht]=k[nt],[Et,H]=k[nt+1],O=Math.hypot(Et-tt,H-ht);if(!O)continue;const G=-(H-ht)/O,W=(Et-tt)/O;for(let j=0;j<O;j+=K)J(tt+(Et-tt)*j/O,ht+(H-ht)*j/O,G,W)}}const b=[r.outline,...r.islands||[]].map(k=>[...k,k[0]]),w=[];for(const k of b)M(k,6,(K,J,nt,tt)=>{for(const ht of[1,-1]){const Et=1+o()*2,H=K+nt*Et*ht,O=J+tt*Et*ht,G=a(H,O);G<-.1&&G>-.6&&w.push([H,O])}});for(let k=0;k<(t?8:16)&&w.length;k++){const[K,J]=w[Math.floor(o()*w.length)];for(let nt=0;nt<8+o()*8;nt++)_(0,K+(o()-.5)*2.5,J+(o()-.5)*2.5)}const S=(k,K)=>{if(c(k,K)||p(k,K))return;const J=a(k,K);if(J<.05||J>2.5)return;const nt=10+Math.floor(o()*12),tt=o(),ht=tt<.45?2:tt<.75?1:3;for(let Et=0;Et<nt;Et++){const H=o()*Wi,O=Math.sqrt(o())*2.2,G=k+Math.cos(H)*O*1.4,W=K+Math.sin(H)*O;if(c(G,W))continue;const j=o();_(j<.7?ht:j<.85?2:j<.95?1:3,G,W,1-O*.08)}};for(const k of b)M(k,3,(K,J,nt,tt)=>{if(!(o()>.45))for(const ht of[1,-1]){const Et=1.5+o()*3.5,H=K+nt*Et*ht,O=J+tt*Et*ht;!c(H,O)&&d(H,O,10)&&S(H,O)}});const T=([k,K])=>k>-1200&&k<1300&&K>-900&&K<900,E=(n.meta.rivers||[]).filter(k=>k.name&&k.name.includes("Durgeon")&&k.line.some(T)).map(k=>k.line);for(const k of E)M(k,4,(K,J,nt,tt)=>{if(!(o()>.5))for(const ht of[1,-1])S(K+nt*(2+o()*4)*ht,J+tt*(2+o()*4)*ht)});for(let k=0;k<(t?250:600);k++){const K=o()*Wi,J=Math.sqrt(o())*320,nt=f[0]+Math.cos(K)*J,tt=f[1]+Math.sin(K)*J,ht=a(nt,tt);ht>.05&&ht<1.2&&!c(nt,tt)&&!p(nt,tt)&&_(3,nt,tt)}const x=[];for(const k of E)M(k,10,(K,J,nt,tt)=>{T([K,J])&&x.push([K,J,nt,tt])});for(let k=0;k<5&&x.length;k++){const[K,J,nt,tt]=x[Math.floor((k+.5)/5*x.length)],ht=K+nt*7,Et=J+tt*7;for(let H=0;H<(t?80:220);H++){const O=ht+(o()+o()+o()-1.5)*8,G=Et+(o()+o()+o()-1.5)*8;!c(O,G)&&a(O,G)>.1&&_(4,O,G)}}const y=ox(),A={...mo.clone(Kt.fog),map:{value:y},grow:{value:new Array(Zi).fill(1)},bloom:{value:new Array(Zi).fill(0)},time:{value:0},wind:{value:.5},maxDist:{value:400},dry:{value:0},sunDir:{value:new q(0,1,0)},sunColor:{value:new zt(1,1,1)},skyLight:{value:new zt(.4,.45,.55)}},C=new Ge({uniforms:A,vertexShader:rx,fragmentShader:ax,fog:!0,side:Fe});function P(k){const K=cx(),J=new Ln(new Float32Array(k*4),4),nt=new Ln(new Float32Array(k*4),4);K.setAttribute("iPos",J),K.setAttribute("iData",nt),K.instanceCount=0,K.boundingSphere=new li(new q,1e6);const tt=new xt(K,C);return tt.frustumCulled=!1,s.add(tt),{g:K,iPos:J,iData:nt,fill(ht){ht.forEach((Et,H)=>{J.setXYZW(H,Et[0],Et[1],Et[2],Et[3]),nt.setXYZW(H,Et[4],Et[5],Et[6],Et[7])}),K.instanceCount=ht.length,J.needsUpdate=nt.needsUpdate=!0}}}P(m.length).fill(m);const L=t?2500:7e3,z=5,D=70,U=P(L),V=new zt,Y=new q(1e9,0,0);function et(k){if(k.position.distanceTo(Y)<10)return;Y.copy(k.position);const K=[],J=Math.floor((k.position.x-D)/z),nt=Math.floor((k.position.x+D)/z),tt=Math.floor((k.position.z-D)/z),ht=Math.floor((k.position.z+D)/z);for(let Et=J;Et<=nt&&K.length<L;Et++)for(let H=tt;H<=ht&&K.length<L;H++){const O=$c(Et*73856093^H*19349663),G=(Et+.5)*z,W=(H+.5)*z;if(Math.hypot(G-k.position.x,W-k.position.z)>D||p(G,W)||c(G,W))continue;const j=a(G,W);if(j<.2||j>10||e&&e(G,W)<10||i&&(i(G,W,V),V.g-Math.max(V.r,V.b)<.005)||d(G,W,2))continue;const lt=5+Math.floor(O()*5),it=Math.floor(O()*O()*14);for(let ft=0;ft<it;ft++){const St=O()<.65?lt:5+Math.floor(O()*5),yt=G+(O()-.5)*z,N=W+(O()-.5)*z,R=Fo[St];K.push([yt,a(yt,N),N,O()*Wi,St,R.h*(.7+.5*O()),R.w*(.8+.4*O()),O()])}}U.fill(K)}const ot=(k,K)=>Math.round((Date.UTC(2001,k,K)-Date.UTC(2001,0,1))/864e5),vt=(k,K,J)=>Math.min(1,Math.max(0,(J-k)/(K-k))),Mt=new _l;function Q(k,K,J){J&&et(J);const nt=ot(K.month??5,K.day??20);Fo.forEach((tt,ht)=>{let Et=tt.grow[0]===0?1:Math.min(vt(tt.grow[0],tt.grow[0]+25,nt),1-vt(tt.grow[1]-10,tt.grow[1]+10,nt));tt.meadow&&nt>178&&(Et*=nt<200?.08:.3),A.grow.value[ht]=Et,A.bloom.value[ht]=Math.min(vt(tt.bloom[0],tt.bloom[0]+12,nt),1-vt(tt.bloom[1]-12,tt.bloom[1],nt))*.85}),A.dry.value=nt>300||nt<90?1:vt(260,300,nt),A.time.value=Mt.getElapsedTime(),K.windSpeed!=null&&(A.wind.value=Math.min(2,K.windSpeed/5)),k&&(A.sunDir.value.copy(k.sunDir),A.sunColor.value.copy(k.sunColor),A.skyLight.value.copy(k.skyLight))}return{group:s,update:Q,count:m.length}}class ux{constructor(){this.pos=[],this.nrm=[],this.col=[],this.pat=[],this.uv=[]}tri(t,e,i,s,o,r,a,c,l){const h=new q().subVectors(e,t),f=new q().subVectors(i,t),p=h.cross(f).normalize();[[t,r],[e,a],[i,c]].forEach(([u,g],v)=>{const d=l?l[v]:p;this.pos.push(u.x,u.y,u.z),this.nrm.push(d.x,d.y,d.z),this.col.push(s.r,s.g,s.b),this.pat.push(o),this.uv.push(g[0],g[1])})}quad(t,e,i,s,o,r=0,a){if(!a){const c=t.distanceTo(e),l=t.distanceTo(s);a=[[0,0],[c,0],[c,l],[0,l]]}this.tri(t,e,i,o,r,a[0],a[1],a[2]),this.tri(t,i,s,o,r,a[0],a[2],a[3])}box(t,e,i,s,o,r,a,c,l=0,h=!0){const f=Math.cos(a),p=Math.sin(a),u=(m,_,M)=>new q(t+m*f-M*p,e+_,i+m*p+M*f),g=s/2,v=r/2,d=[u(-g,0,-v),u(g,0,-v),u(g,0,v),u(-g,0,v),u(-g,o,-v),u(g,o,-v),u(g,o,v),u(-g,o,v)];this.quad(d[0],d[1],d[5],d[4],c,l),this.quad(d[1],d[2],d[6],d[5],c,l),this.quad(d[2],d[3],d[7],d[6],c,l),this.quad(d[3],d[0],d[4],d[7],c,l),h&&this.quad(d[4],d[5],d[6],d[7],c,l)}blob(t,e,i,s,o,r,a,c,l=9,h=1){const f=fx(h),p=[],u=[],g=new Map;for(let v=0;v<f.count;v++){const d=`${f.getX(v).toFixed(3)},${f.getY(v).toFixed(3)},${f.getZ(v).toFixed(3)}`;g.has(d)||g.set(d,.9+.2*c());const m=g.get(d),_=Math.max(f.getY(v),-.35);p.push(new q(t+f.getX(v)*s*m,e+_*o*m,i+f.getZ(v)*r*m)),u.push(new q(f.getX(v)/s,Math.max(_,0)/o+.15/o,f.getZ(v)/r).normalize())}for(let v=0;v<p.length;v+=3){const d=.9+.2*c(),m=a.clone().multiplyScalar(d*(.7+.35*Math.max(0,(p[v].y-e)/o)));this.tri(p[v],p[v+1],p[v+2],m,l,[p[v].x,p[v].y+p[v].z],[p[v+1].x,p[v+1].y+p[v+1].z],[p[v+2].x,p[v+2].y+p[v+2].z],[u[v],u[v+1],u[v+2]])}}tuft(t,e,i,s,o,r,a,c=26){for(let l=0;l<c;l++){const h=a()*Math.PI*2,f=.25+.6*a(),p=s*(.6+.5*a()),u=.008+.008*a(),g=Math.cos(h),v=Math.sin(h),d=fe(t+g*o*a()*.4-v*u,e,i+v*o*a()*.4+g*u),m=fe(d.x+v*2*u,e,d.z-g*2*u),_=fe(t+g*p*f*.5,e+p*.7,i+v*p*f*.5),M=fe(t+g*p*f,e+p*(.95-.3*f),i+v*p*f),b=r.clone().multiplyScalar(.75+.5*a()),w=fe(g*.3,1,v*.3).normalize(),S=fe(_.x-v*.75*u,_.y,_.z+g*.75*u),T=fe(_.x+v*.75*u,_.y,_.z-g*.75*u);this.tri(d,m,T,b.clone().multiplyScalar(.7),0,[0,0],[1,0],[1,1],[w,w,w]),this.tri(d,T,S,b.clone().multiplyScalar(.85),0,[0,0],[1,1],[0,1],[w,w,w]),this.tri(S,T,M,b,0,[0,1],[1,1],[0,2],[w,w,w])}}cyl(t,e,i,s,o,r,a,c=0,l=8){for(let h=0;h<l;h++){const f=h/l*Math.PI*2,p=(h+1)/l*Math.PI*2,u=(g,v,d)=>new q(t+Math.cos(g)*v,d,i+Math.sin(g)*v);this.quad(u(f,s,e),u(p,s,e),u(p,o,e+r),u(f,o,e+r),a,c,[[f*s,0],[p*s,0],[p*s,r],[f*s,r]])}}dome(t,e,i,s,o,r=7){for(let l=0;l<10;l++)for(let h=0;h<4;h++){const f=l/10*Math.PI*2,p=(l+1)/10*Math.PI*2,u=h/4*Math.PI/2,g=(h+1)/4*Math.PI/2,v=(d,m)=>new q(t+Math.cos(d)*Math.cos(m)*s,e+Math.sin(m)*s,i+Math.sin(d)*Math.cos(m)*s);this.quad(v(f,u),v(p,u),v(p,g),v(f,g),o,r,[[f*4,u*4],[p*4,u*4],[p*4,g*4],[f*4,g*4]])}}geometry(){const t=new Se;return t.setAttribute("position",new Vt(this.pos,3)),t.setAttribute("normal",new Vt(this.nrm,3)),t.setAttribute("color",new Vt(this.col,3)),t.setAttribute("pat",new Vt(this.pat,1)),t.setAttribute("puv",new Vt(this.uv,2)),t.computeBoundingSphere(),t}}const hx=[],fx=n=>hx[n]??=new ia(1,n).getAttribute("position"),Pt=(n,t,e)=>new zt().setRGB(n,t,e,qe),fe=(n,t,e)=>new q(n,t,e);function Xs(n,t,e,i,s,o=0,r=12,a=!0){const c=new q().subVectors(e,t).normalize(),l=Math.abs(c.y)<.9?fe(0,1,0):fe(1,0,0),h=new q().crossVectors(c,l).normalize(),f=new q().crossVectors(c,h),p=(u,g)=>u.clone().addScaledVector(h,Math.cos(g)*i).addScaledVector(f,Math.sin(g)*i);for(let u=0;u<r;u++){const g=u/r*Math.PI*2,v=(u+1)/r*Math.PI*2;n.quad(p(t,g),p(t,v),p(e,v),p(e,g),s,o),a&&(n.tri(t,p(t,v),p(t,g),s,o,[0,0],[1,0],[0,1]),n.tri(e,p(e,g),p(e,v),s,o,[0,0],[1,0],[0,1]))}}function Kc(n,{w:t,h:e,bg:i="#5b2a86",fg:s="#ffffff",border:o=null,sizes:r=null,weight:a="700",align:c="center",picto:l=null}){const f=document.createElement("canvas");f.width=Math.round(256*t),f.height=Math.round(256*e);const p=f.getContext("2d");p.fillStyle=i,p.fillRect(0,0,f.width,f.height),o&&(p.strokeStyle=o,p.lineWidth=f.height*.06,p.strokeRect(p.lineWidth/2,p.lineWidth/2,f.width-p.lineWidth,f.height-p.lineWidth)),l&&l(p,f.width,f.height),p.fillStyle=s,p.textAlign=c,p.textBaseline="middle",n.forEach((v,d)=>{const m=(r?r[d]:.6/n.length)*f.height;p.font=`${a} ${m}px "Helvetica Neue", Arial, sans-serif`;const _=f.height*(d+.5)/n.length;p.fillText(v,c==="center"?f.width/2:f.height*.12,_,f.width*.92)});const u=new go(f);return u.colorSpace=qe,u.anisotropy=4,new xt(new Dn(t,e),new ne({map:u,roughness:.6}))}function Zc(n,t,e,i,s,o){return n.position.set(t,e,i),n.rotation.y=Math.atan2(s,o),n}function dx(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
  roughnessFactor = clamp(roughnessFactor + roughAdd, .08, 1.);`)},n}function px(n,t,e,i){const{cx:s,cz:o,ang:r,L:a,W:c}=e,l=Math.cos(r),h=Math.sin(r),f=(L,z,D)=>fe(s+L*l-D*h,z,o+L*h+D*l);let p=1/0,u=-1/0;for(const[L,z]of[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]]){const D=f(L,0,z),U=t.heightAt(D.x,D.z);p=Math.min(p,U),u=Math.max(u,U)}const g=p-.4,v=u+.25,d=v+e.eave,m=Math.tan(e.pitch)*c/2,_=d+m,M=e.wall,b=Pt(.55,.54,.5),w=Pt(.93,.93,.9),S=[[-a/2,-c/2],[a/2,-c/2],[a/2,c/2],[-a/2,c/2]];for(let L=0;L<4;L++){const[z,D]=S[L],[U,V]=S[(L+1)%4],Y=Math.hypot(U-z,V-D);n.quad(f(z,g,D),f(U,g,V),f(U,v,V),f(z,v,D),b,7,[[0,0],[Y,0],[Y,v-g],[0,v-g]]),n.quad(f(z,v,D),f(U,v,V),f(U,d,V),f(z,d,D),M,3,[[0,0],[Y,0],[Y,d-v],[0,d-v]])}for(const L of[-1,1]){const z=f(L*a/2,d,-c/2),D=f(L*a/2,d,c/2),U=f(L*a/2,_,0);n.tri(z,D,U,M,3,[0,e.eave],[c,e.eave],[c/2,e.eave+m])}const T=.45,E=.35,x=.18,y=Math.hypot(c/2+T,(c/2+T)*Math.tan(e.pitch));for(const L of[-1,1]){const z=d-T*Math.tan(e.pitch),D=f(-a/2-E,z,L*(c/2+T)),U=f(a/2+E,z,L*(c/2+T)),V=f(a/2+E,_,0),Y=f(-a/2-E,_,0),et=fe(0,x,0),ot=[D,U,V,Y].map(vt=>vt.clone().add(et));n.quad(ot[0],ot[1],ot[2],ot[3],e.roof,2,[[0,y],[a+2*E,y],[a+2*E,0],[0,0]]),n.quad(D,U,V,Y,Pt(.42,.38,.33),4),n.quad(D,U,ot[1],ot[0],w,0);for(const vt of[0,1]){const Mt=vt?U:D,Q=vt?V:Y;n.quad(Mt,Q,Q.clone().add(et).add(fe(0,.05,0)),Mt.clone().add(et).add(fe(0,.05,0)),w,0)}}n.box(...[f(0,_+x-.02,0)].map(L=>[L.x,L.y,L.z])[0],a+2*E,.14,.26,r,e.roof.clone().multiplyScalar(.8),0);const A=(L,z,D,U,V,Y)=>{const et=[[0,-1],[0,1],[-1,0],[1,0]][L],ot=(k,K,J)=>L<2?f(k,K,et[1]*(c/2+J)):f(et[0]*(a/2+J),K,k),vt=Pt(.1,.12,.14);n.quad(ot(z-U/2,D,.02),ot(z+U/2,D,.02),ot(z+U/2,D+V,.02),ot(z-U/2,D+V,.02),vt,6,[[0,0],[U,0],[U,V],[0,V]]);const Mt=.07;n.quad(ot(z-U/2-Mt,D-Mt,.05),ot(z+U/2+Mt,D-Mt,.05),ot(z+U/2+Mt,D,.05),ot(z-U/2-Mt,D,.05),w),n.quad(ot(z-U/2-Mt,D+V,.05),ot(z+U/2+Mt,D+V,.05),ot(z+U/2+Mt,D+V+Mt,.05),ot(z-U/2-Mt,D+V+Mt,.05),w),n.quad(ot(z-U/2-Mt,D,.05),ot(z-U/2,D,.05),ot(z-U/2,D+V,.05),ot(z-U/2-Mt,D+V,.05),w),n.quad(ot(z+U/2,D,.05),ot(z+U/2+Mt,D,.05),ot(z+U/2+Mt,D+V,.05),ot(z+U/2,D+V,.05),w),V>1&&n.quad(ot(z-U/2,D+V/2-.03,.04),ot(z+U/2,D+V/2-.03,.04),ot(z+U/2,D+V/2+.03,.04),ot(z-U/2,D+V/2+.03,.04),w);const Q=ot(z,D-Mt-.06,.08);if(n.box(Q.x,Q.y,Q.z,U+.3,.06,.16,r+(L<2?0:Math.PI/2),Pt(.8,.78,.74),7),Y>0){const k=V*Y;n.quad(ot(z-U/2,D+V-k,.06),ot(z+U/2,D+V-k,.06),ot(z+U/2,D+V,.06),ot(z-U/2,D+V,.06),Pt(.92,.92,.9),4,[[0,0],[U*.02,0],[U*.02,k*18],[0,k*18]])}},C=1.05,P=1.25,F=e.storeys;for(const L of[0,1,2,3]){const z=L<2?a:c,D=Math.max(1,Math.floor((z-1.6)/(L<2?3.2:3.4)));for(let U=0;U<F;U++){const V=v+.95+U*2.75;for(let Y=0;Y<D;Y++){const et=-z/2+z*(Y+.5)/D;U===0&&Y===(e.doorAt??-1)&&L===e.doorFace||A(L,et,V,C,P,e.shut??(i()<.4?1:i()*.6))}}L>=2&&(F===2||e.attic)&&A(L,0,d+.45,.8,.9,e.shut??.7)}if(e.doorFace!=null){const L=e.doorFace<2?a:c,z=Math.max(1,Math.floor((L-1.6)/(e.doorFace<2?3.2:3.4))),D=-L/2+L*((e.doorAt??0)+.5)/z,U=[[0,-1],[0,1],[-1,0],[1,0]][e.doorFace],V=(Y,et,ot)=>e.doorFace<2?f(Y,et,U[1]*(c/2+ot)):f(U[0]*(a/2+ot),et,Y);n.quad(V(D-.5,v,.03),V(D+.5,v,.03),V(D+.5,v+2.15,.03),V(D-.5,v+2.15,.03),e.door??Pt(.36,.24,.16),4,[[0,0],[1,0],[1,2.15],[0,2.15]])}for(const[L,z]of e.chimneys??[[a*.3,c*.12]]){const D=f(L,0,z),U=d+(c/2-Math.abs(z))*Math.tan(e.pitch)-.3;n.box(D.x,U,D.z,.5,_-U+.9,.5,r,Pt(.55,.27,.18),8),n.box(D.x,_+.9,D.z,.62,.1,.62,r,Pt(.5,.5,.48),7),n.cyl(D.x,_+1,D.z,.09,.08,.35,Pt(.45,.3,.25),0,6)}if(e.solar){const{side:L,u0:z,u1:D,rows:U}=e.solar,V=Math.tan(e.pitch),Y=c/2-.6,et=Y-U*1.7*Math.cos(e.pitch),ot=(vt,Mt)=>f(vt,d+(c/2-Mt)*V+.32,L*Mt);n.quad(ot(z,Y),ot(D,Y),ot(D,et),ot(z,et),Pt(.05,.06,.08),5,[[0,0],[D-z,0],[D-z,U*1.7],[0,U*1.7]])}if(e.dish){const L=f(e.dish[0],0,e.dish[1]),z=d+(c/2-Math.abs(e.dish[1]))*Math.tan(e.pitch)+.7;n.cyl(L.x,z-.6,L.z,.025,.025,.7,Pt(.6,.6,.6),0,5),n.blob(L.x,z+.1,L.z,.32,.32,.06,Pt(.85,.85,.83),()=>.5,0,1)}return{eave:d,ridge:_,floor:v}}function mx(n,t,e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){const[r,a]=e[s],[c,l]=e[o];a>t!=l>t&&n<(c-r)*(t-a)/(l-a)+r&&(i=!i)}return i}function gx(n,t,e,i){let s=1/0,o=0,r=0;for(const[E,x]of i)s=Math.min(s,e.heightAt(E,x)),o+=E/i.length,r+=x/i.length;const a=s-.3,c=s+3.7,l=c+.5,h=Pt(.86,.855,.82),f=Pt(.62,.62,.6),p=i.map(([E,x])=>{const y=o-E,A=r-x,C=Math.hypot(y,A)||1;return[y/C*.12,A/C*.12]}),u=[];for(let E=0;E<i.length;E++){const x=(E+1)%i.length,[y,A]=i[E],[C,P]=i[x],F=Math.hypot(C-y,P-A);let L=(P-A)/F,z=-(C-y)/F;mx((y+C)/2+L*.3,(A+P)/2+z*.3,i)&&(L=-L,z=-z),u.push({x1:y,z1:A,x2:C,z2:P,L:F,nx:L,nz:z,i:E,j:x});const D=fe(y,a,A),U=fe(C,a,P),V=fe(C+p[x][0],c,P+p[x][1]),Y=fe(y+p[E][0],c,A+p[E][1]);n.quad(D,U,V,Y,h,11,[[0,0],[F,0],[F,c-a],[0,c-a]]);const et=V.clone().setY(l),ot=Y.clone().setY(l);n.quad(Y,V,et,ot,h.clone().multiplyScalar(.97),3,[[0,0],[F,0],[F,.5],[0,.5]]),n.quad(ot,et,et.clone().add(fe(-L*.25,.04,-z*.25)),ot.clone().add(fe(-L*.25,.04,-z*.25)),f,7),n.quad(D,U,fe(C+p[x][0]*.1,a+.55,P+p[x][1]*.1),fe(y+p[E][0]*.1,a+.55,A+p[E][1]*.1),Pt(.6,.6,.58),7)}const g=i.map(([E,x])=>new Dt(E,x));for(const E of Hn.triangulateShape(g,[])){const[x,y,A]=E.map(C=>fe(i[C][0]+p[C][0],l-.35,i[C][1]+p[C][1]));n.tri(x,A,y,Pt(.33,.33,.32),7,[x.x,x.z],[A.x,A.z],[y.x,y.z])}const v=121*Math.PI/180,d=Math.sin(31*Math.PI/180),m=-Math.cos(31*Math.PI/180),_=u.filter(E=>E.L>1.5&&E.nx*Math.sin(v)-E.nz*Math.cos(v)>Math.cos(45*Math.PI/180)),M=(E,x)=>E*d+x*m;let b=1/0,w=-1/0;for(const[E,x]of i)b=Math.min(b,M(E,x)),w=Math.max(w,M(E,x));const S=(E,x,y=.04)=>{const A=b+E*(w-b);let C=null;for(const U of _){const V=M(U.x1,U.z1),Y=M(U.x2,U.z2),et=(A-V)/(Y-V),ot=Math.max(0,Math.min(1,et)),vt=Math.abs(et-ot)*U.L;(!C||vt<C.miss)&&(C={e:U,t:ot,miss:vt})}const{e:P,t:F}=C,L=(x-(a+.3))/(c-a-.3),z=P.x1+(P.x2-P.x1)*F-P.nx*.12*Math.max(0,L)+P.nx*y,D=P.z1+(P.z2-P.z1)*F-P.nz*.12*Math.max(0,L)+P.nz*y;return{p:fe(z,s+x,D),e:P}},T=(E,x,y,A,C,P,F=.05)=>{const L=S(E,y,F),z=S(x,y,F),D=S(x,A,F),U=S(E,A,F),V=L.p.distanceTo(z.p);n.quad(L.p,z.p,D.p,U.p,C,P,[[0,0],[V,0],[V,A-y],[0,A-y]])};T(.375,.53,.3,3.3,Pt(.5,.34,.2),4);for(let E=0;E<12;E++)T(.375,.53,.3+E*.25,.32+E*.25,Pt(.28,.18,.1),0,.06);T(.53,.63,0,2.6,Pt(.55,.56,.57),0,.05),T(.537,.623,.05,2.5,Pt(.1,.12,.14),6,.06),T(.578,.585,.05,2.5,Pt(.55,.56,.57),0,.07);for(const E of[.7,.755,.81]){const x=S(E,1.75,.06),y=x.e,A=(y.x2-y.x1)/y.L,C=(y.z2-y.z1)/y.L,P=(F,L)=>fe(x.p.x+A*Math.cos(F)*L,x.p.y+Math.sin(F)*L,x.p.z+C*Math.cos(F)*L);for(let F=0;F<20;F++){const L=F/20*Math.PI*2,z=(F+1)/20*Math.PI*2;n.quad(P(L,.3),P(z,.3),P(z,.38),P(L,.38),Pt(.7,.71,.72),0),n.tri(x.p,P(L,.3),P(z,.3),Pt(.12,.15,.18),6,[.3,.3],[.3+.3*Math.cos(L),.3+.3*Math.sin(L)],[.3+.3*Math.cos(z),.3+.3*Math.sin(z)])}}for(const[E,x]of[[.14,2.6],[.745,3]]){const y=S(E,3.05,.08),A=Kc(["Base de Voile"],{w:x,h:x*.2,bg:"#5c2a83",fg:"#ffffff",sizes:[.62]});t.add(Zc(A,y.p.x,y.p.y,y.p.z,y.e.nx,y.e.nz))}{const E=S(.95,0,2.2),x=e.heightAt(E.p.x,E.p.z);n.cyl(E.p.x,x,E.p.z,.055,.035,9,Pt(.86,.86,.86),0,8);const y=E.e,A=(y.x2-y.x1)/y.L,C=(y.z2-y.z1)/y.L;["#1d3f8f","#f4f4f2","#c8202f"].forEach((P,F)=>{const L=fe(E.p.x+A*(.05+F*.45),x+8.95,E.p.z+C*(.05+F*.45)),z=L.clone().add(fe(A*.45,0,C*.45)),D=fe(0,-.04*F,0);n.quad(L.clone().add(fe(0,-.9,0)).add(D),z.clone().add(fe(0,-.9,0)).add(D).add(fe(0,-.04,0)),z.clone().add(D),L.clone().add(D),new zt(P).convertSRGBToLinear(),0)})}}function vx(n,t,e){let i=1/0,s=0,o=0;for(const[u,g]of e)i=Math.min(i,t.heightAt(u,g)),s+=u/e.length,o+=g/e.length;const r=ff(e),a=i-.2,c=2.7,l=Pt(.5,.37,.24);n.box(r.cx,a,r.cz,r.L,c+.2,r.W,r.ang,l,4,!1);const h=Math.cos(r.ang),f=Math.sin(r.ang);for(const u of[-1,1])for(let g=-r.L/2+.15;g<r.L/2;g+=.15)n.box(r.cx+h*g-f*u*(r.W/2+.01),a+.1,r.cz+f*g+h*u*(r.W/2+.01),.025,c,.02,r.ang,Pt(.22,.15,.09),0);const p=Math.sin(r.ang)>0?1:-1;return n.box(r.cx-f*p*(r.W/2+.03),a+1.1,r.cz+h*p*(r.W/2+.03),1.4,.9,.03,r.ang,Pt(.08,.09,.1),6),n.box(r.cx,a+c+.2,r.cz,r.L+.7,.22,r.W+.7,r.ang,Pt(.25,.25,.25),7),{cx:s,cz:o,g0:i}}function ff(n){let t=null;for(let e=0;e<n.length;e++){const[i,s]=n[e],[o,r]=n[(e+1)%n.length],a=Math.atan2(r-s,o-i),c=Math.cos(a),l=Math.sin(a);let h=1/0,f=-1/0,p=1/0,u=-1/0;for(const[v,d]of n){const m=v*c+d*l,_=-v*l+d*c;h=Math.min(h,m),f=Math.max(f,m),p=Math.min(p,_),u=Math.max(u,_)}const g=(f-h)*(u-p);if(!t||g<t.area){const v=(h+f)/2,d=(p+u)/2;t={area:g,cx:v*c-d*l,cz:v*l+d*c,ang:a,L:f-h,W:u-p}}}return t.W>t.L&&([t.L,t.W]=[t.W,t.L],t.ang+=Math.PI/2),Math.cos(t.ang)<0&&(t.ang+=Math.PI),t}const xx=[[-762.5,-352],[-761.5,-338],[-757.5,-328.5],[-751.8,-320],[-747.6,-310],[-746,-298],[-745.7,-285],[-746.6,-270],[-747.6,-258],[-748.8,-246],[-750.2,-233],[-751.6,-220],[-753.2,-205],[-754.6,-190]],ze=3.7;function Mx(n,{low:t}={}){const e=new Ce;e.name="avenue";let i=4242;const s=()=>(i=i*16807%2147483647)/2147483647,o=new ux,r=(O,G)=>n.heightAt(O,G),a=new Pi(xx.map(([O,G])=>fe(O,0,G)),!1,"centripetal"),c=a.getLength(),l=Math.ceil(c/.5),h=[];for(let O=0;O<=l;O++){const G=O/l,W=a.getPointAt(G),j=a.getTangentAt(G);h.push({s:G*c,x:W.x,z:W.z,nx:j.z,nz:-j.x})}const f=O=>{let G=0;for(let W=0;W<h.length;W++)Math.abs(h[W].z-O)<Math.abs(h[G].z-O)&&(G=W);return G},p=(O,G)=>[h[O].x+h[O].nx*G,h[O].z+h[O].nz*G],u=h.map((O,G)=>{let W=0;for(const j of[-ze,0,ze])W+=r(...p(G,j));return W/3});for(let O=0;O<3;O++)for(let G=1;G<h.length-1;G++)u[G]=(u[G-1]+2*u[G]+u[G+1])/4;const g=(O,G,W,j,lt,it,ft)=>{const St=typeof W=="function"?W:()=>W,yt=typeof j=="function"?j:()=>j,N=typeof lt=="function"?lt:()=>lt;for(let R=O;R<G;R++){const X=p(R,St(R)),Z=p(R,yt(R)),rt=p(R+1,yt(R+1)),ct=p(R+1,St(R+1));o.quad(fe(X[0],N(R,St(R)),X[1]),fe(Z[0],N(R,yt(R)),Z[1]),fe(rt[0],N(R+1,yt(R+1)),rt[1]),fe(ct[0],N(R+1,St(R+1)),ct[1]),it,ft,[[X[0],X[1]],[Z[0],Z[1]],[rt[0],rt[1]],[ct[0],ct[1]]])}},v=Pt(.38,.38,.37),d=Pt(.27,.27,.265),m=Pt(.62,.61,.58),_=Pt(.92,.92,.88),M=Pt(.95,.78,.1),b=h.length-1;g(0,b,-ze,ze,(O,G)=>u[O]+.06,v,1);const w=f(-300);for(let O=0;O<b;O++){const G=h[O].s;(O<w||G%8<3)&&g(O,O+1,-.065,.065,W=>u[W]+.075,_,10)}const S=(O,G,W)=>{const j=f(O),lt=j-2,it=j+3;for(let ft=G+.25;ft+.5<=W;ft+=1)g(lt,it,ft,ft+.5,St=>u[St]+.078,_,10)};S(-246,-ze,ze),S(-221,-ze,ze);{const O=f(-262),G=f(-238),W=8;for(let j=O;j<G;j++){const lt=(j-O)%W,it=Math.floor((j-O)/W)%2,ft=lt/W,St=(lt+1)/W,yt=it?1.6+1.9*ft:3.5-1.9*ft,N=it?1.6+1.9*St:3.5-1.9*St;g(j,j+1,R=>(R===j?yt:N)-.08,R=>(R===j?yt:N)+.08,R=>u[R]+.078,M,10)}g(O,G,ze-.45,ze-.33,j=>u[j]+.078,M,10)}for(const O of[-1,1]){const G=O*ze,W=O*(ze+.16);g(0,b,G,W,j=>u[j]+.2,m,7);for(let j=0;j<b;j++){const lt=p(j,G),it=p(j+1,G);o.quad(fe(lt[0],u[j]+.06,lt[1]),fe(it[0],u[j+1]+.06,it[1]),fe(it[0],u[j+1]+.2,it[1]),fe(lt[0],u[j]+.2,lt[1]),m,7)}g(0,b,O*(ze-.3),O*ze,j=>u[j]+.065,Pt(.5,.49,.46),7)}const T=O=>O>-251?-764.8+(O+251)*.012:-757.2+(O+251)*.02,E=f(-279),x=f(-200),y=O=>(T(h[O].z)-h[O].x)/Math.max(.5,h[O].nx);g(E,x,O=>y(O),-3.8600000000000003,O=>u[O]+.2,d,1),g(0,E,-5.7,-3.8600000000000003,O=>u[O]+.2,Pt(.42,.41,.4),1),g(x,b,-5.7,-3.8600000000000003,O=>u[O]+.2,Pt(.42,.41,.4),1);const A=f(-266),C=f(-205);g(0,b,ze+.16,ze+2.6,O=>u[O]+.2,Pt(.44,.43,.41),1),g(A,C,ze+2.6,ze+2.75,O=>u[O]+.28,m,7),g(A,C,ze+2.75,ze+6.2,O=>u[O]+.24,Pt(.18,.16,.11),0),g(A,C,ze+6.2,ze+6.35,O=>u[O]+.28,m,7);for(let O=A+2;O<C-2;O+=2){const[G,W]=p(O,ze+4.4+(s()-.5)*1.2),j=u[O]+.24,lt=s();if(lt<.3)o.blob(G,j,W,.7+.4*s(),.5+.35*s(),.7+.4*s(),(s()<.5?Pt(.19,.3,.09):Pt(.26,.34,.14)).multiplyScalar(.8+.4*s()),s,9,2);else if(lt<.65)o.tuft(G,j,W,.9+.6*s(),.5,s()<.5?Pt(.55,.5,.3):Pt(.38,.46,.36),s,150);else if(lt<.85){o.tuft(G,j,W,.55,.45,Pt(.42,.47,.4),s,110);for(let it=0;it<6;it++)o.blob(G+(s()-.5)*.6,j+.5,W+(s()-.5)*.6,.05,.09,.05,Pt(.42,.36,.62),s,0,0)}else o.blob(G,j,W,.4,.38,.4,Pt(.14,.25,.07),s,9,2)}g(A,C,ze+6.35,ze+21,(O,G)=>Math.max(u[O],r(...p(O,G)))+.1,Pt(.4,.4,.39),1);for(let O=A+6;O<C;O+=9)g(O,O+1,ze+8,ze+15,(G,W)=>Math.max(u[G],r(...p(G,W)))+.12,_,10);const P=Pt(.6,.58,.55);for(const O of[-249.5,-253.5,-266,-270,-275.5,-240,-236]){const G=f(O),[W,j]=p(G,-4.45);o.dome(W,u[G]+.2,j,.27,P.clone().multiplyScalar(.9+.2*s()))}const F=(O,G,W)=>{const j=Math.max(r(O,G),u[f(G)]+.2);o.box(O,j,G,1.2,.7,1.2,W,Pt(.4,.25,.15),4),o.box(O,j+.7,G,1.28,.06,1.28,W,Pt(.36,.22,.13),4),o.blob(O,j+.72,G,.34,.32,.34,Pt(.16,.27,.08),s,9,2);for(let lt=0;lt<4;lt++){const it=lt/4*6.28+s(),ft=.38+.08*s();o.tuft(O+Math.cos(it)*ft,j+.72,G+Math.sin(it)*ft,.45+.25*s(),.18,lt%2?Pt(.5,.48,.3):Pt(.36,.45,.25),s,70)}};F(-760.5,-243.5,.2),F(-756.5,-261.5,.15),F(-741.3,-284,0);const L=[],z=Pt(.24,.28,.27),D=(O,G,W)=>{const j=r(O,G)+.15,lt=8.5;o.cyl(O,j,G,.11,.07,lt,z,0,8),o.cyl(O,j,G,.14,.14,.5,z,0,8);const it=O+W[0]*1.3,ft=G+W[1]*1.3,St=fe(O,j+lt-.05,G),yt=fe(O+W[0]*.6,j+lt+.2,G+W[1]*.6),N=fe(it,j+lt+.25,ft);for(const[R,X]of[[St,yt],[yt,N]]){const Z=R.clone().add(X).multiplyScalar(.5),rt=R.distanceTo(X);o.box(Z.x,Z.y-.04,Z.z,rt,.08,.08,Math.atan2(X.z-R.z,X.x-R.x),z,0)}o.box(it,j+lt+.12,ft,.65,.16,.3,Math.atan2(W[1],W[0]),z,0),L.push(fe(it,j+lt+.08,ft))};for(const O of[-257.5,-291,-228,-205]){const G=f(O),[W,j]=p(G,-4.3);D(W,j,[h[G].nx,h[G].nz])}for(const O of[-275,-240]){const G=f(O),[W,j]=p(G,ze+1.2);D(W,j,[-h[G].nx,-h[G].nz])}{const O=f(-249.5),[G,W]=p(O,ze+.55),j=u[O]+.2;o.cyl(G,j,W,.045,.045,2.6,M,0,6),o.box(G,j+2.05,W,.06,.55,.45,Math.atan2(h[O].nz,h[O].nx),Pt(.95,.85,.2),0),o.box(G,j+1.55,W,.07,.4,.3,Math.atan2(h[O].nz,h[O].nx),Pt(.9,.9,.88),0);const lt=(ft,St,yt)=>{ft.fillStyle="#1d2a3a";const N=St*.56,R=yt*.3,X=(St-N)/2,Z=yt*.08;ft.fillRect(X,Z,N,R),ft.fillStyle="#f2d43a";for(let rt=0;rt<3;rt++)ft.fillRect(X+N*(.08+rt*.3),Z+R*.15,N*.24,R*.4);ft.fillStyle="#1d2a3a";for(const rt of[.22,.78])ft.beginPath(),ft.arc(X+N*rt,Z+R,R*.16,0,7),ft.fill()},it=(ft,St,yt)=>{ft.fillStyle="#9aa0a4";for(let N=0;N<9;N++)ft.fillRect(St*.1,yt*(.22+N*.075),St*(.5+.3*(N*7%5)/5),yt*.025)};for(const ft of[1,-1]){const St=h[O].nx*ft,yt=h[O].nz*ft;e.add(Zc(Kc(["","BUS","Arrêt"],{w:.43,h:.53,bg:"#f2d43a",fg:"#1d2a3a",sizes:[.2,.2,.15],picto:lt}),G+St*.032,j+2.05+.275,W+yt*.032,St,yt)),e.add(Zc(Kc(["Horaires","","","","",""],{w:.28,h:.38,bg:"#f4f4f1",fg:"#2a2f33",sizes:[.1,.01,.01,.01,.01,.01],picto:it}),G+St*.037,j+1.55+.2,W+yt*.037,St,yt))}}const U=(O,G,W,j,lt=Pt(.25,.27,.3),{R:it=-3.4,alcove:ft=!1,clim:St=!0}={})=>{const yt=Math.max(r(O,G),u[f(G)])+.1,N=Math.cos(W),R=Math.sin(W),X=(mt,Ut,bt)=>fe(O+mt*N-bt*R,yt+Ut,G+mt*R+bt*N),Z=(mt,Ut,bt,kt,ie,Qt,Gt,ce=0)=>{const B=X(mt,0,bt);o.box(B.x,yt+Ut,B.z,kt,ie,Qt,W,Gt,ce)},rt=1.15,ct=(it+1.6)/2,Wt=1.6-it;if(Z(ct,.45,0,Wt,2.5,2.3,j),Z(ct,2.95,0,Wt-.1,.08,2.22,j.clone().multiplyScalar(.95)),ft){Z(2.2,2.25,0,1.2,.72,2.25,j),o.quad(X(2.8,2.25,-1.12),X(3.05,2.45,-1.12),X(3.05,2.45,1.12),X(2.8,2.25,1.12),j.clone().multiplyScalar(.9),0);for(const mt of[-1,1])o.quad(X(2.3,2.5,mt*1.135),X(2.75,2.5,mt*1.135),X(2.75,2.75,mt*1.135),X(2.3,2.75,mt*1.135),Pt(.05,.06,.07),6)}const At=[[1.6,2.95],[2.55,1.35],[3.2,1.15],[3.3,.55],[1.6,.55]];for(const mt of[-1,1])for(let Ut=1;Ut<At.length-1;Ut++)o.tri(X(At[0][0],At[0][1],mt*rt*.96),X(At[Ut][0],At[Ut][1],mt*rt*.96),X(At[Ut+1][0],At[Ut+1][1],mt*rt*.96),j,0,[0,0],[1,0],[0,1]);for(let mt=0;mt<At.length-1;mt++){const[Ut,bt]=At[mt],[kt,ie]=At[mt+1];o.quad(X(Ut,bt,-rt*.96),X(kt,ie,-rt*.96),X(kt,ie,rt*.96),X(Ut,bt,rt*.96),mt===0?Pt(.06,.07,.08):j,mt===0?6:0)}for(const mt of[-1,1])o.quad(X(1.75,1.35,mt*rt*.97),X(2.4,1.38,mt*rt*.97),X(1.75,2.35,mt*rt*.97),X(1.75,2.35,mt*rt*.97),Pt(.06,.07,.08),6);Z(3.27,.6,0,.06,.4,1.5,Pt(.12,.12,.13));for(const mt of[-.8,.8])Z(3.25,.88,mt,.08,.14,.34,Pt(.85,.86,.88),6);Z(3.2,.3,0,.25,.3,2.25,Pt(.18,.18,.19)),Z(it-.02,.3,0,.2,.3,2.25,Pt(.18,.18,.19));for(const mt of[it+1.3,2.5])for(const Ut of[-1,1])Z(mt,.1,Ut*1.1,.95,.7,.12,Pt(.05,.05,.05)),Xs(o,X(mt,.36,Ut*1.02),X(mt,.36,Ut*1.2),.36,Pt(.06,.06,.06),0,16),Xs(o,X(mt,.36,Ut*1.2),X(mt,.36,Ut*1.21),.2,Pt(.62,.63,.65),0,12);for(const mt of[-1,1])o.quad(X(it,.45,mt*1.16),X(1.6,.45,mt*1.16),X(1.6,.75,mt*1.16),X(it,.75,mt*1.16),Pt(.55,.57,.6),0),o.quad(X(it,1.15,mt*1.165),X(1.6,1.45,mt*1.165),X(1.6,1.52,mt*1.165),X(it,1.22,mt*1.165),lt,0),o.quad(X(it,2.7,mt*1.165),X(-1.2,2.7,mt*1.165),X(.2,2.82,mt*1.165),X(it,2.82,mt*1.165),lt.clone().multiplyScalar(1.4),0);for(const[mt,Ut,bt]of[[it+.5,it+1.5,1],[-.9,.2,1],[it+.5,it+1.7,-1],[-.6,.6,-1]])o.quad(X(mt-.05,1.55,bt*1.17),X(Ut+.05,1.55,bt*1.17),X(Ut+.05,2.25,bt*1.17),X(mt-.05,2.25,bt*1.17),Pt(.1,.1,.11),0),o.quad(X(mt,1.6,bt*1.175),X(Ut,1.6,bt*1.175),X(Ut,2.2,bt*1.175),X(mt,2.2,bt*1.175),Pt(.05,.06,.07),6);o.quad(X(-1.6,.6,1.17),X(-1,.6,1.17),X(-1,2.35,1.17),X(-1.6,2.35,1.17),j.clone().multiplyScalar(.93),0),Z(-1.3,.2,1.3,.7,.06,.35,Pt(.5,.5,.5)),Z(-.4,3.03,0,.75,.12,.75,Pt(.55,.56,.58),6),St&&Z(it+1.1,3.03,0,.95,.26,.7,Pt(.9,.9,.9)),o.cyl(X(.8,0,.6).x,yt+3,X(.8,0,.6).z,.02,.02,.45,Pt(.2,.2,.2),0,5);for(const mt of[-1,1])Z(it-.02,.75,mt*.95,.05,.55,.2,Pt(.6,.05,.04));for(const mt of[-.25,.25])Xs(o,X(it-.05,.8,mt),X(it-.05,2.95,mt),.015,Pt(.6,.62,.64),0,5,!1);for(let mt=0;mt<7;mt++)Xs(o,X(it-.05,.95+mt*.3,-.25),X(it-.05,.95+mt*.3,.25),.012,Pt(.6,.62,.64),0,5,!1)},V=(O,G,W,j,lt=4.2)=>{const it=Math.max(r(O,G),u[f(G)])+.1,ft=Math.cos(W),St=Math.sin(W),yt=(Z,rt,ct)=>fe(O+Z*ft-ct*St,it+rt,G+Z*St+ct*ft),N=lt/2,R=.88,X=[[-N,.35],[N,.35],[N,.78],[N*.55,.92],[N*.2,1.42],[-N*.6,1.45],[-N*.92,.98],[-N,.9]];for(const Z of[-1,1])for(let rt=1;rt<X.length-1;rt++)o.tri(yt(X[0][0],X[0][1],Z*R),yt(X[rt][0],X[rt][1],Z*R),yt(X[rt+1][0],X[rt+1][1],Z*R),j,0,[0,0],[1,0],[0,1]);for(let Z=0;Z<X.length;Z++){const[rt,ct]=X[Z],[Wt,At]=X[(Z+1)%X.length],mt=Z===3||Z===5;o.quad(yt(rt,ct,-R*(ct>1.3?.85:1)),yt(Wt,At,-R*(At>1.3?.85:1)),yt(Wt,At,R*(At>1.3?.85:1)),yt(rt,ct,R*(ct>1.3?.85:1)),mt?Pt(.05,.06,.07):j,mt?6:0)}for(const Z of[-1,1]){o.quad(yt(-N*.82,1,Z*R*1.005),yt(N*.45,1,Z*R*1.005),yt(N*.2,1.36,Z*R*.91),yt(-N*.55,1.38,Z*R*.91),Pt(.05,.06,.07),6);for(const rt of[-N*.62,N*.62])Xs(o,yt(rt,.31,Z*.8),yt(rt,.31,Z*.92),.31,Pt(.05,.05,.05),0,14),Xs(o,yt(rt,.31,Z*.92),yt(rt,.31,Z*.925),.18,Pt(.6,.61,.63),0,10)}for(const Z of[-.6,.6]){const rt=yt(N+.01,.7,Z);o.box(rt.x,rt.y,rt.z,.04,.1,.3,W,Pt(.85,.86,.88),6);const ct=yt(-N-.01,.72,Z);o.box(ct.x,ct.y,ct.z,.04,.1,.3,W,Pt(.55,.04,.03),0)}};U(-726.5,-237,1.45,Pt(.92,.92,.9)),U(-728.5,-228,1.5,Pt(.94,.93,.9),Pt(.45,.12,.1),{R:-4.1,alcove:!0}),U(-731.5,-218.5,1.55,Pt(.86,.87,.86),Pt(.12,.22,.35),{R:-3,clim:!1}),V(-725.3,-258.5,1.4,Pt(.5,.05,.05)),V(-724.6,-254.2,1.45,Pt(.62,.64,.66),3.9),V(-760.6,-262.4,Math.PI,Pt(.12,.14,.18),4.5);const Y=new Set,et=new Set,ot={"-786,-248":{storeys:2,eave:5.6,pitch:.7,wall:new zt(.47,.62,.78),roof:Pt(.38,.17,.12),doorFace:"avenue",doorAt:0,chimneys:[[-3,-1.2],[-4.3,-1.2]],attic:!0},"-776,-265":{storeys:1,eave:3,pitch:.66,wall:Pt(.95,.94,.9),roof:Pt(.6,.27,.16),doorFace:1,doorAt:1,chimneys:[[1.2,-.9]],solar:{side:1,u0:-5.5,u1:-1.2,rows:2},dish:[4.2,-2.6],attic:!0},"-774,-296":{storeys:1,eave:3.1,pitch:.7,wall:Pt(.93,.9,.82),roof:Pt(.58,.25,.17),doorFace:1,doorAt:0,chimneys:[[-2,.8]]}};for(let O=0;O<n.buildings.length;O++){const G=n.buildings[O];let W=G.r;W.length>3&&W[0][0]===W.at(-1)[0]&&W[0][1]===W.at(-1)[1]&&(W=W.slice(0,-1));let j=0,lt=0;for(const[N,R]of W)j+=N,lt+=R;if(j/=W.length,lt/=W.length,!(j>-836&&j<-758&&lt>-350&&lt<-195)||G.u!=="Résidentiel"||W.length>9)continue;const it=ff(W);if(it.L*it.W>260||it.W<6)continue;const ft=`${Math.round(j)},${Math.round(lt)}`,St=ot[ft];St&&St.doorFace==="avenue"&&(St.doorFace=Math.cos(it.ang)>0?3:2);const yt=St||{storeys:G.h>6.2?2:1,eave:G.h>6.2?5.4:3,pitch:.62+.12*s(),attic:G.h>5,wall:Pt(.9,.87,.8).multiplyScalar(.92+.1*s()),roof:Pt(.55,.25,.16).multiplyScalar(.75+.35*s()),doorFace:s()<.5?0:1,doorAt:0,chimneys:[[it.L*(s()-.5)*.5,it.W*.1]]};px(o,n,{...it,...yt},s),Y.add(O),et.add(G)}for(let O=0;O<n.buildings.length;O++){const G=n.buildings[O];let W=G.r;W.length>3&&W[0][0]===W.at(-1)[0]&&W[0][1]===W.at(-1)[1]&&(W=W.slice(0,-1));let j=0,lt=0;for(const[it,ft]of W)j+=it/W.length,lt+=ft/W.length;if(Math.hypot(j+694.2,lt+304.2)<3&&G.u==="Commercial et services")gx(o,e,n,W),Y.add(O),et.add(G);else if(Math.hypot(j+727.9,lt+259.4)<2&&G.h<3){const it=vx(o,n,W);Y.add(O),et.add(G),[["#1d3f8f","#f4f4f2","#c8202f"],["#1f4aa8","#1f4aa8","#1f4aa8"],["#e9b318","#2f7d3a","#e9b318"]].forEach((ft,St)=>{const yt=it.cx+3.2+St*1.6,N=it.cz-2.5-St*.3,R=n.heightAt(yt,N);o.cyl(yt,R,N,.045,.03,7,Pt(.86,.86,.86),0,6),ft.forEach((X,Z)=>o.quad(fe(yt,R+6.1,N+Z*.33),fe(yt,R+6.1,N+(Z+1)*.33),fe(yt,R+6.95,N+(Z+1)*.33+.02),fe(yt,R+6.95,N+Z*.33),new zt(X).convertSRGBToLinear(),0))})}}const vt=(O,G)=>r(O,G),Mt=(O,G=[])=>{const W=Pt(.92,.92,.89),j=Pt(.24,.15,.1);for(let lt=0;lt<O.length-1;lt++){const[it,ft]=O[lt],[St,yt]=O[lt+1],N=Math.hypot(St-it,yt-ft),R=Math.atan2(yt-ft,St-it),X=Math.max(1,Math.round(N/1));for(let Z=0;Z<X;Z++){const rt=Z/X,ct=(Z+1)/X,Wt=(rt+ct)/2,At=it+(St-it)*Wt,mt=ft+(yt-ft)*Wt;if(G.some(([kt,ie,Qt])=>Math.hypot(kt-At,ie-mt)<Qt/2))continue;const Ut=Math.max(vt(At,mt),u[f(mt)]+.2)-.15;o.box(At,Ut,mt,N/X+.01,.62,.22,R,W,3),o.box(At,Ut+.62,mt,N/X+.02,.05,.26,R,Pt(.85,.85,.82),7);const bt=Math.round(N/X/.13);for(let kt=0;kt<bt;kt++){const ie=rt+(ct-rt)*(kt+.5)/bt;o.box(it+(St-it)*ie,Ut+.67,ft+(yt-ft)*ie,.075,.72+.03*s(),.022,R,j.clone().multiplyScalar(.85+.3*s()),4,!0)}o.box(At,Ut+.82,mt,N/X,.07,.03,R,j,4),o.box(At,Ut+1.22,mt,N/X,.07,.03,R,j,4)}}for(const[lt,it,ft,St]of G){const yt=Math.cos(St),N=Math.sin(St),R=Math.max(vt(lt,it),u[f(it)]+.2)-.15;for(const X of[-1,1]){const Z=lt+yt*X*(ft/2+.2),rt=it+N*X*(ft/2+.2);o.box(Z,R,rt,.4,1.55,.4,St,Pt(.94,.94,.91),3),o.box(Z,R+1.55,rt,.48,.08,.48,St,Pt(.86,.86,.83),7)}ft<1.6&&o.box(lt,R+.1,it,ft,1.25,.05,St,Pt(.45,.32,.22),4)}},Q=O=>[T(O),O];Mt([[-764.7,-251],[-764.4,-226.5],[-766.5,-224.8],[-778,-224.5]],[[-764.66,-248.9,1.1,Math.PI/2]]);for(let O=0;O<3;O++){const G=-765.4-O*.35,W=-248.9;o.box(G,r(G,W)-.1,W,.36,.12+O*.14,1.3,0,Pt(.62,.6,.56),3)}Mt([[-764.7,-251],[-757.4,-251.3],Q(-278.5)],[[-761.3,-251.15,1.1,0],[-757.2,-262.5,3,Math.PI/2]]);for(const[O,G,W,j]of[[-757.3,-279,-754.3,-297]]){const lt=Math.round(Math.hypot(W-O,j-G)/1.2),it=Math.atan2(j-G,W-O);for(let ft=0;ft<lt;ft++){const St=(ft+.5)/lt,yt=O+(W-O)*St,N=G+(j-G)*St,R=r(yt,N)-.1;o.box(yt,R,N,Math.hypot(W-O,j-G)/lt+.01,.55,.25,it,Pt(.92,.92,.89),3)}for(const ft of[0,.45,1]){const St=O+(W-O)*ft,yt=G+(j-G)*ft,N=r(St,yt)-.1;o.box(St,N,yt,.45,1.1,.45,it,Pt(.9,.89,.85),3),o.box(St,N+1.1,yt,.55,.12,.55,it,Pt(.55,.3,.2),8)}}for(const[O,G,W]of[[-761.3+.75,-251.15-.2,0],[-757.2-.2,-262.5-1.95,Math.PI/2]]){const j=r(O,G)+.95;o.box(O,j,G,.38,.34,.16,W,Pt(.28,.3,.31),0),o.box(O,j+.34,G,.4,.04,.2,W,Pt(.22,.24,.25),0),o.box(O+.1,j+.2,G-.085,.15,.02,.01,W,Pt(.9,.9,.88),0)}const k=(O,G,W,j)=>{for(let lt=0;lt<O.length-1;lt++){const[it,ft]=O[lt],[St,yt]=O[lt+1],N=Math.hypot(St-it,yt-ft),R=Math.max(1,Math.round(N/.9)),X=Math.atan2(yt-ft,St-it);for(let Z=0;Z<R;Z++){const rt=(Z+.5)/R,ct=it+(St-it)*rt,Wt=ft+(yt-ft)*rt,At=r(ct,Wt)-.1,mt=j.clone().multiplyScalar(.9+.15*s());o.box(ct,At,Wt,N/R+.02,G*(.97+.05*s()),W*1.7,X,mt,9),o.box(ct,At+G*.98,Wt,N/R+.02,.12,W*1.45,X,mt.clone().multiplyScalar(1.08),9)}for(let Z=0;Z<R*2;Z++){const rt=s(),ct=it+(St-it)*rt,Wt=ft+(yt-ft)*rt;o.blob(ct,r(ct,Wt)+G*.95,Wt,.25+.2*s(),.14,.25+.2*s(),j.clone().multiplyScalar(1+.2*s()),s,9,1)}}},K=Pt(.12,.2,.08),J=Pt(.2,.32,.1);k([[-778.5,-253.2],[-766,-252.6]],2.4,.9,K),k([[-765.5,-250],[-765.6,-244]],1.1,.7,J),k([[-765.4,-233],[-765.6,-228]],1.2,.8,J),k([[-758.3,-264.5],[-758.3,-276]],1.4,.8,J),k([[-768,-258.5],[-768,-253.8]],1.2,.7,J);for(const[O,G,W,j]of[[-770,-245.5,1.1,1.1],[-768.5,-232,1.3,1.4],[-772.5,-236,.9,1],[-760.5,-270,1.4,1.2],[-762,-275.5,1,1]])o.blob(O,r(O,G)-.1,G,W,j,W,Pt(.2,.33,.1).multiplyScalar(.85+.3*s()),s,9,1);{const W=r(-775.6,-248.6);o.cyl(-775.6,W-.1,-248.6,.07,.06,1.2,Pt(.3,.25,.2),4,6),o.blob(-775.6,W+.9,-248.6,1.6,1.15,1.45,Pt(.27,.45,.1),s,9,2)}const nt=dx(new ne({vertexColors:!0,roughness:.9,metalness:0,side:Fe})),tt=new xt(o.geometry(),nt);tt.name="avenue-maisons",e.add(tt);const ht=new Qo({color:new zt(1,.78,.45),toneMapped:!1}),Et=new Gi(new we(.5,.04,.2),ht,L.length);L.forEach((O,G)=>Et.setMatrixAt(G,new Pe().makeTranslation(O.x,O.y,O.z))),e.add(Et);function H(O,G={}){const W=G.night||0;ht.color.setRGB(.25+3.5*W,.24+2.6*W,.22+1.4*W)}return{group:e,update:H,replaced:Y,skip:O=>et.has(O),lamps:L,triangles:o.pos.length/9}}class ca extends xt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new On;const i=this,s=e.color!==void 0?new zt(e.color):new zt(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||ca.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new ki,f=new q,p=new q,u=new q,g=new Pe,v=new q(0,0,-1),d=new Ie,m=new q,_=new q,M=new Ie,b=new Pe,w=this.camera,S=new Ri(o,r,{samples:l,type:Kn}),T=new Ge({name:c.name!==void 0?c.name:"unspecified",uniforms:mo.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=b,this.material=T,this.onBeforeRender=function(E,x,y){if(p.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(y.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),m.subVectors(p,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(p),g.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(u),_.subVectors(p,v),_.reflect(f).negate(),_.add(p),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(f),w.lookAt(_),w.far=y.far,w.updateMatrixWorld(),w.projectionMatrix.copy(y.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w.projectionMatrix),b.multiply(w.matrixWorldInverse),b.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,p),h.applyMatrix4(w.matrixWorldInverse),d.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const C=w.projectionMatrix;M.x=(Math.sign(d.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(d.y)+C.elements[9])/C.elements[5],M.z=-1,M.w=(1+C.elements[10])/C.elements[14],d.multiplyScalar(2/d.dot(M)),C.elements[2]=d.x,C.elements[6]=d.y,C.elements[10]=d.z+1-a,C.elements[14]=d.w,i.visible=!1;const P=E.getRenderTarget(),F=E.xr.enabled,L=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(S),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(x,w),E.xr.enabled=F,E.shadowMap.autoUpdate=L,E.setRenderTarget(P);const z=y.viewport;z!==void 0&&E.state.viewport(z),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}}ca.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const nh=new WeakMap;function ih(n,t,e,i){const s=new Ri(t,e,i),o=n?.domElement;if(!o?.addEventListener)return s;let r=nh.get(o);return r||(r=new Set,nh.set(o,r),o.addEventListener("webglcontextlost",()=>{for(const a of r)a.dispose()})),r.add(s),s}const Nn=(n,t,e)=>Math.max(t,Math.min(n,e));function en(n,t,e){const i=Nn((e-n)/(t-n),0,1);return i*i*(3-2*i)}function uo(n){let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}const _x=uo(35881),Dr=Float32Array.from({length:65536},()=>_x()*2-1);function wi(n,t){let e=Math.floor(n),i=Math.floor(t);n-=e,t-=i,n=n*n*(3-2*n),t=t*t*(3-2*t);const s=e&255,o=e+1&255,r=(i&255)<<8,a=(i+1&255)<<8;return(Dr[s+r]*(1-n)+Dr[o+r]*n)*(1-t)+(Dr[s+a]*(1-n)+Dr[o+a]*n)*t}const hn=[26.4,5.82],As=[{length:hn[0],peak:4.6,heading:.48,spread:3.9,rms:.081},{length:hn[1],peak:.96,heading:.26,spread:2.25,rms:.051}],kn=2*Math.PI,Jc=.45,ws=n=>Math.sqrt(9.81*n+74e-6*n**3),ai=(n,t)=>n<t/2?n:n-t,df=kn/As[0].peak,yx=ws(df),bx=As.map(({spread:n})=>{const t=Math.PI/1024;let e=0;for(let i=0;i<512;i++)e+=Math.cos((i+.5)*t)**n;return e*t/Math.sqrt(kn)});function wx(n,t,e){const{spread:i}=As[e];let s=Math.max(0,n)**i;const o=en(1.15,2.75,t/df);if(o>0){const r=yx/ws(t),a=Math.min(Math.PI/4,2*Math.exp(-2.12*r)),c=.43-.145/3*(4*r*r-r**8),l=Math.acos(Math.min(1,Math.max(-1,n))),h=(l-a)/c,f=(l+a)/c,p=(l+a-kn)/c,u=(Math.exp(-.5*h*h)+Math.exp(-.5*f*f)+Math.exp(-.5*p*p))*bx[e]/c;s+=o*(u-s)}return .012+.96*s+.08*Math.max(0,-n)**(i*.53)}function Jr(n,t=!1){const e=new Float32Array(4*n*n),i=uo(3847103),s=t?-1:1;return As.forEach(({length:o,peak:r,heading:a,rms:c},l)=>{const h=o/n,f=kn/o,p=kn/r;let u=0;for(let v=0;v<n;v++)for(let d=0;d<n;d++){const m=ai(d,n),_=ai(v,n),M=Math.hypot(m,_);if(!M||M>=n*Jc)continue;const b=f*M,w=s*(Math.cos(a)*_+Math.sin(a)*m)/M,S=wx(w,b,l),T=1-en(.24,Jc,M/n),E=S*T*T*Math.exp(-1.28*(p/b)**2)/b**4,x=Math.sqrt(-2*Math.log(Math.max(1e-7,i()))*E),y=kn*i(),A=4*(d+v*n)+2*l;e[A]=x*Math.cos(y),e[A+1]=x*Math.sin(y);const C=Math.sin(kn*m/n)/h,P=Math.sin(kn*_/n)/h;u+=.5*x*x*(C*C+P*P)}const g=c/Math.sqrt(u);for(let v=l*2;v<e.length;v+=4)e[v]*=g,e[v+1]*=g}),e}function pf(n,t,e,i){let s=0,o=0,r=0;const a=Float64Array.from({length:e},(c,l)=>Math.sin(kn*ai(l,e)/e)**2);for(let c=0;c<e;c++)for(let l=0;l<e;l++){const h=4*(l+c*e)+2*i,f=a[l]+a[c];s+=f*(n[h]*n[h]+n[h+1]*n[h+1]),o+=f*(n[h]*t[h]+n[h+1]*t[h+1]),r+=f*(t[h]*t[h]+t[h+1]*t[h+1])}return o/Math.sqrt(s*r)}const qi=(n,t)=>1/Math.sqrt(1-2*n*(1-n)*(1-t));function Qr(n,t){const e=Array.from({length:t*t},(m,_)=>_*4).sort((m,_)=>n[_]**2+n[_+1]**2-n[m]**2-n[m+1]**2).slice(0,896),i=new Map;for(const m of e){const _=ai(m/4%t,t),M=ai(Math.floor(m/4/t),t),b=M<0||M===0&&_<0?-1:1,w=b*_,S=b*M,T=S*(t+1)+w;let E=i.get(T);E||(E={x:w,z:S,r:w*w+S*S,a:0,b:0,c:0,d:0},i.set(T,E)),E.a+=n[m],E.b+=n[m+1],E.c+=b*n[m+1],E.d-=b*n[m]}const s=[...i.values()].sort((m,_)=>m.r-_.r),o=[],r=new Float64Array(s.length*4),a=new Float64Array(s.length*2),c=new Uint16Array(a.length),l=Math.max(...s.map(({x:m,z:_})=>Math.max(Math.abs(m),Math.abs(_))));for(const[m,{x:_,z:M,a:b,b:w,c:S,d:T,r:E}]of s.entries())E!==o.at(-1)?.r&&o.push({r:E,omega:ws(Math.sqrt(E)*kn/hn[0])}),o.at(-1).end=2*m+2,r[4*m]=b,r[4*m+1]=w,r[4*m+2]=S,r[4*m+3]=T,c[2*m]=2*(_+l),c[2*m+1]=2*(M+l);const h=new Float64Array(4*l+2),f=new Float64Array(h.length),p=new Float64Array(l+1),u=new Float64Array(h.length);for(let m=1;m<=l;m++){const _=Math.PI*m/t,M=Math.sin(2*_)*t/hn[0];p[m]=(Math.sin(_)/_)**2,u[2*(l+m)]=M,u[2*(l-m)]=-M}function g(m,_,M){const b=kn*(_/hn[0]-.5/t),w=Math.cos(b),S=Math.sin(b),T=2*l;let E=1,x=0;m[T]=1;for(let y=2;y<=T;y+=2){const A=E*w-x*S;x=E*S+x*w,E=A;const C=M?p[y>>1]:1;m[T+y]=m[T-y]=E*C,m[T+y+1]=x*C,m[T-y+1]=-x*C}}function v(m,_){if(!_)return;const M=Math.PI*_/hn[0],b=2*Math.cos(M),w=2*l;let S=0,T=Math.sin(M);for(let E=1;E<=l;E++){const x=(T/(E*M))**2,y=E*2;m[w+y]*=x,m[w-y]*=x,m[w+y+1]*=x,m[w-y+1]*=x;const A=b*T-S;S=T,T=A}}let d=NaN;return(m,_,M,b,w)=>{if(d!==M){d=M;let T=0;for(const E of o){const x=Math.cos(E.omega*M),y=Math.sin(E.omega*M);for(;T<E.end;T+=2)a[T]=r[2*T]*x+r[2*T+1]*y,a[T+1]=r[2*T+2]*x+r[2*T+3]*y}}g(h,m,b),g(f,_,b);let S=0;if(b){w&&(v(h,w[0]),v(f,w[1]));let T=0,E=0;for(let x=0;x<a.length;x+=2){const y=c[x],A=c[x+1],C=h[y],P=h[y+1],F=f[A],L=f[A+1],z=C*F-P*L,D=C*L+P*F;S+=a[x]*z-a[x+1]*D;const U=-a[x]*D-a[x+1]*z;T+=U*u[y],E+=U*u[A]}return b[0]=T,b[1]=E,S}for(let T=0;T<a.length;T+=2){const E=c[T],x=c[T+1],y=h[E],A=h[E+1],C=f[x],P=f[x+1];S+=a[T]*(y*C-A*P)-a[T+1]*(y*P+A*C)}return S}}function Sx(n,t){const e=t?64:128,i=Jr(e),s=Jr(e,!0),o=As.map((F,L)=>pf(i,s,e,L)),r=Qr(i,e),a=Qr(s,e),c=new ri(i,e,e,pn,Bn),l=new ri(s,e,e,pn,Bn);c.needsUpdate=l.needsUpdate=!0;const h=(F=Bn)=>ih(n,e,e,{depthBuffer:!1,type:F,format:sl,minFilter:An,magFilter:An,wrapS:Pn,wrapT:Pn}),f=h(Kn),p=h(),u=h();f.texture.magFilter=Je,f.texture.minFilter=Je;const g=ih(n,e,e,{depthBuffer:!1,type:Kn,wrapS:Pn,wrapT:Pn,minFilter:jn,generateMipmaps:!0});g.texture.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const v=new ll,d=new Dn(2,2),m={seed:{value:c},lake:{value:l},blend:{value:new q(0,1,1)},clock:{value:0},inputMap:{value:null},vertical:{value:!1},lengthPair:{value:new Dt(...hn)},subsize:{value:2}};function _(F){const L=new Ge({uniforms:m,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`const int n=${e};
        const float tau=6.283185307179586;
        uniform highp sampler2D seed, inputMap;
        uniform float clock;
        uniform vec2 lengthPair;
        uniform int subsize;
        uniform bool vertical;
        ${F}`}),z=new xt(d,L);return z.frustumCulled=!1,z}const M=_(`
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
      if(dot(modes,modes)>=${(e*Jc)**2}){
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
    }`),b=_(`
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
    }`),w=_(`
    vec2 h(ivec2 q){return texelFetch(inputMap,(q+ivec2(n))%n,0).rg;}
    void main(){
      ivec2 p=ivec2(gl_FragCoord.xy),d=ivec2(1,0);
      vec2 dx=h(p-d)-h(p+d);
      vec2 dz=h(p-d.yx)-h(p+d.yx);
      vec2 k=1.1*float(n)/lengthPair;
      gl_FragColor=.5+vec4(dx.x,dz.x,dx.y,dz.y)*k.xxyy;
    }`),S=(F,L)=>{n.setRenderTarget(L),n.render(F,v)};let T=-1,E=0,x=!1;function y(F,L=0){if(!x&&L===E&&F-T<.006&&F>=T)return;x=!1,T=F,E=L;const z=n.getRenderTarget();m.clock.value=F,m.seed.value=L===1?l:c,m.blend.value.set(L===1?0:L,qi(L,o[0]),qi(L,o[1])),S(M,p);let D=p;for(let U=0;U<2;U++){m.vertical.value=U!==0;for(let V=e===128?2:4;V<=e;V*=4){m.subsize.value=V,m.inputMap.value=D.texture;const Y=V===e&&U===1?f:D===p?u:p;S(b,Y),D=Y}}m.inputMap.value=f.texture,S(w,g),n.setRenderTarget(z)}function A(){const F=n.getRenderTarget(),L=n.getContext(),z=new Float32Array(e*e*4);n.setRenderTarget(f),L.readPixels(0,0,e,e,L.RGBA,L.FLOAT,z),n.setRenderTarget(F);const D=[],U=[];for(let ot=0;ot<2;ot++){let vt=0,Mt=0;for(let Q=ot;Q<z.length;Q+=4)Mt+=z[Q]**2;U.push(Math.sqrt(Mt)/e);for(const[Q,k]of[[0,0],[13,7],[e-5,e-1],[28,32],[26,5]]){let K=0;for(let J=0;J<e;J++)for(let nt=0;nt<e;nt++){const tt=ai(nt,e),ht=ai(J,e),Et=kn*Math.hypot(tt,ht)/hn[ot],H=kn*(tt*Q+ht*k)/e-ws(Et)*T,O=4*(nt+J*e)+2*ot,G=(1-E)*i[O]+E*s[O],W=(1-E)*i[O+1]+E*s[O+1];K+=G*Math.cos(H)-W*Math.sin(H)}K*=qi(E,o[ot]),vt=Math.max(vt,Math.abs(K-z[4*(Q+k*e)+ot]))}D.push(vt)}let V=0,Y=0,et=0;for(let ot=0;ot<e;ot+=5)for(let vt=0;vt<e;vt+=5){const Mt=(vt+.5)*hn[0]/e,Q=(ot+.5)*hn[0]/e,k=P(Mt,Q)-z[4*(vt+ot*e)];V+=k*k,Y++,et=Math.max(et,Math.abs(k))}return{errors:D,rms:U,size:e,buoyancy:{rmse:Math.sqrt(V/Y),max:et},glError:L.getError()}}const C=[0,0];function P(F,L,z=0,D=T,U=E,V,Y){const et=Math.max(0,D+z);if(U===0)return r(F,L,et,V,Y);if(U===1)return a(F,L,et,V,Y);const ot=r(F,L,et,V,Y),vt=a(F,L,et,V&&C,Y),Mt=qi(U,o[0]);if(V)for(let Q=0;Q<2;Q++)V[Q]=Mt*((1-U)*V[Q]+U*C[Q]);return Mt*((1-U)*ot+U*vt)}return{texture:g.texture,height:f.texture,update:y,inspect:A,heightAt:P,invalidate(){x=!0}}}const ue=64,gs=ue*ue,Ti=ue-1,ta=2*Math.PI,Ir=n=>(n&3)<<4|n&12|n>>4&3;function Ex(){const n=new Float64Array(ue/4*6);for(let t=0;t<ue/4;t++)for(let e=1;e<=3;e++){const i=ta*t*e/ue,s=6*t+2*(e-1);n[s]=Math.cos(i),n[s+1]=Math.sin(i)}return n}const Cn=Ex();function sh(n,t,e){for(let i=0;i<ue;i++){const s=i*e,o=s+ue*t;for(let r=1;r<ue;r*=4){const a=r*t,c=Cn.length/r;for(let l=s;l<o;l+=4*a)for(let h=0,f=l;h<Cn.length;h+=c,f+=t){const p=f+a,u=p+a,g=u+a,v=n[p]*Cn[h]-n[p+1]*Cn[h+1],d=n[p]*Cn[h+1]+n[p+1]*Cn[h],m=n[u]*Cn[h+2]-n[u+1]*Cn[h+3],_=n[u]*Cn[h+3]+n[u+1]*Cn[h+2],M=n[g]*Cn[h+4]-n[g+1]*Cn[h+5],b=n[g]*Cn[h+5]+n[g+1]*Cn[h+4],w=n[f]+m,S=n[f+1]+_,T=n[f]-m,E=n[f+1]-_,x=v+M,y=d+b,A=v-M,C=d-b;n[f]=w+x,n[f+1]=S+y,n[u]=w-x,n[u+1]=S-y,n[p]=T-C,n[p+1]=E+A,n[g]=T+C,n[g+1]=E-A}}}}function Ax(n,t,e){const i=[];for(let l=0;l<ue;l++)for(let h=0;h<ue;h++){const f=h+l*ue;if((-h&Ti)+(-l&Ti)*ue<=f||!(n[4*f]||n[4*f+1]))continue;const u=ai(h,ue)**2+ai(l,ue)**2;(i[u]??=[]).push(f)}const s=[],o=[],r=[];for(let l=1;l<i.length;l++){if(!i[l])continue;for(const f of i[l]){const p=f&Ti,u=Math.floor(f/ue);o.push(2*(Ir(p)+ue*Ir(u)),2*(Ir(-p)+ue*Ir(-u)));const g=4*f,v=4*((-p&Ti)+ue*(-u&Ti));for(const d of[n,t])for(let m=0;m<4;m+=2){const _=g+m,M=v+m;r.push(.5*(d[_]+d[M]),.5*(d[_+1]+d[M+1]),.5*(d[_+1]-d[M+1]),.5*(d[M]-d[_]))}}const h=ta*Math.sqrt(l);s.push({end:o.length,long:ws(h/hn[0]),short:ws(h/hn[1])})}const a=new Uint16Array(o),c=new Float64Array(r);return function(h,f,p){h.fill(0);const u=qi(p,e[0]),g=qi(p,e[1]);let v=0,d=0;for(let m=0;m<s.length;m++){const{end:_,long:M,short:b}=s[m],w=Math.cos(f*M)*u,S=Math.sin(f*M)*u,T=Math.cos(f*b)*g,E=Math.sin(f*b)*g;for(;v<_;d+=16){const x=a[v++],y=a[v++],A=w*c[d]+S*c[d+1],C=w*c[d+2]+S*c[d+3],P=T*c[d+4]+E*c[d+5],F=T*c[d+6]+E*c[d+7],L=A+p*(w*c[d+8]+S*c[d+9]-A),z=C+p*(w*c[d+10]+S*c[d+11]-C),D=P+p*(T*c[d+12]+E*c[d+13]-P),U=F+p*(T*c[d+14]+E*c[d+15]-F);h[x]=L-U,h[x+1]=z+D,h[y]=L+U,h[y+1]=D-z}}}}function oh(n,t){const e=t===Ss?1:4,i=new ri(new Uint16Array(n*n*e),n,n,t,Kn);return i.wrapS=i.wrapT=Pn,i.minFilter=i.magFilter=Je,i}function rh(n){if(typeof Float16Array<"u"){const t=new Float16Array(n.buffer);return e=>t.set(e)}return t=>{for(let e=0;e<t.length;e++)n[e]=tr.toHalfFloat(t[e])}}function Tx(n,t){const e=new Uint16Array(2*gs),i=rh(e),s=typeof Float16Array>"u"?null:new Float16Array(e.buffer),o=new Float32Array(4*gs),r=[];for(let l=ue;l>=1;l>>=1){const h=l===ue?t.image.data:new Uint16Array(l*l*4);t.mipmaps.push({width:l,height:l,data:h}),r.push({width:l,values:l===ue?o:new Float32Array(h.length),write:rh(h)})}t.minFilter=jn;const a=1.1*ue/hn[0],c=1.1*ue/hn[1];return l=>{if(i(l),s)l.set(s);else for(let f=0;f<l.length;f++)l[f]=tr.fromHalfFloat(e[f]);const h=n.image.data;for(let f=0;f<gs;f++){const p=f&Ti,u=f*2,g=p===0?u+2*Ti:u-2,v=p===Ti?u-2*Ti:u+2,d=u-2*ue&2*gs-1,m=u+2*ue&2*gs-1;h[f]=e[u],o[2*u]=.5+a*(l[g]-l[v]),o[2*u+1]=.5+a*(l[d]-l[m]),o[2*u+2]=.5+c*(l[g+1]-l[v+1]),o[2*u+3]=.5+c*(l[d+1]-l[m+1])}r[0].write(o);for(let f=1;f<r.length;f++){const p=r[f-1].values,{width:u,values:g,write:v}=r[f],d=8*u;let m=0;for(let _=0;_<u;_++)for(let M=0;M<u;M++){const b=2*_*d+8*M;for(let w=b;w<b+4;w++)g[m++]=.25*(p[w]+p[w+4]+p[w+d]+p[w+d+4])}v(g)}n.needsUpdate=t.needsUpdate=!0}}function Cx(n){const t=Jr(ue),e=Jr(ue,!0),i=hn.map((m,_)=>pf(t,e,ue,_)),s=Ax(t,e,i),o=Qr(t,ue),r=Qr(e,ue),a=new Float64Array(gs*2),c=oh(ue,Ss),l=oh(ue,pn);l.anisotropy=Math.min(4,n.capabilities.getMaxAnisotropy());const h=Tx(c,l);let f=-1,p=0,u=!0;function g(m,_=0){!u&&_===p&&m-f<.006&&m>=f||(u=!1,f=m,p=_,s(a,m,_),sh(a,2,2*ue),sh(a,2*ue,2),h(a))}function v(m,_,M=0,b=f,w=p){const S=Math.max(0,b+M);return w===0?o(m,_,S):w===1?r(m,_,S):((1-w)*o(m,_,S)+w*r(m,_,S))*qi(w,i[0])}function d(){const m=[0,0],_=[0,0];for(let S=0;S<2;S++){for(let T=S;T<a.length;T+=2)_[S]+=a[T]*a[T];_[S]=Math.sqrt(_[S]/gs);for(const[T,E]of[[0,0],[13,7],[ue-5,ue-1],[28,32],[26,5]]){let x=0;for(let A=0;A<ue;A++)for(let C=0;C<ue;C++){const P=ai(C,ue),F=ai(A,ue),L=ta*Math.hypot(P,F)/hn[S],z=ta*(P*T+F*E)/ue-ws(L)*f,D=4*(C+ue*A)+2*S,U=(1-p)*t[D]+p*e[D],V=(1-p)*t[D+1]+p*e[D+1];x+=U*Math.cos(z)-V*Math.sin(z)}const y=x*qi(p,i[S])-a[2*(T+E*ue)+S];m[S]=Math.max(m[S],Math.abs(y))}}let M=0,b=0,w=0;for(let S=0;S<ue;S+=5)for(let T=0;T<ue;T+=5){const E=v((T+.5)*hn[0]/ue,(S+.5)*hn[0]/ue)-a[2*(T+S*ue)];M+=E*E,b++,w=Math.max(w,Math.abs(E))}return{errors:m,rms:_,size:ue,buoyancy:{rmse:Math.sqrt(M/b),max:w},glError:n.getContext?.().getError(),portable:!0}}return{texture:l,height:c,update:g,heightAt:v,inspect:d,invalidate(){u=!0}}}function Rx(n,t,e){return n.setRenderTarget?n.extensions.has("EXT_color_buffer_float")&&(!t||!0)?Sx(n,t):Cx(n):{texture:null,update(){}}}const Ur=9.81,Px=As[0].heading;function Lx(n,t){const e=Math.max(.5,n),i=Ur*t/(e*e),o=1/(3.5*(Ur/e)*Math.pow(i,-.33)),r=Ur*o*o/(2*Math.PI),a=.0016*e*e/Ur*Math.sqrt(i);return{Tp:o,Lp:r,Hs:a}}function ah(n,t){const i=Hn.isClockWise(n)?-1:1;return n.map((s,o)=>{const r=n[(o+n.length-1)%n.length],a=n[(o+1)%n.length],c=new Dt(a.x-r.x,a.y-r.y).normalize();return new Dt(s.x+i*c.y*t,s.y-i*c.x*t)})}function Dx(n){const t=new Uint16Array(n.w*n.h);for(let i=0;i<t.length;i++)t[i]=tr.toHalfFloat(Math.max(-2,Math.min(4,-n.y[i])));const e=new ri(t,n.w,n.h,Ss,Kn);return e.minFilter=e.magFilter=Je,e.flipY=!1,e.needsUpdate=!0,e}const Ix=`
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
`,Ux=`
  uniform sampler2D tDiffuse, windMap, bedMap;
  uniform vec3 color;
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
    // Les deux bandes fines s'éteignent quand une ride devient plus petite qu'un pixel (pas de moiré),
    // et non plus à 70 m : de loin, vues en raccourci, elles font les traits horizontaux des photos.
    float fw2 = length(fwidth(q / 1.93)), fw3 = length(fwidth(q / .71));
    float k2 = 1. - smoothstep(.25, .9, fw2), k3 = 1. - smoothstep(.25, .9, fw3);
    // Les rides fines, quand elles sont résolues (de près), portent l'essentiel de la pente : on les voit comme des
    // traits clairs et sombres (IMG_6511, vent de 3 à 4 m/s) au lieu d'un flou gris uniforme.
    vec2 slope = (s0 * .22 + s1 * .1 + (s2 * .13 * k2 + s3 * .09 * k3)) * strength;
    // Rides capillaires toujours présentes (même par vent nul, la surface d'un lac frissonne) :
    // elles brisent les reflets en traits horizontaux (IMG_3019) et la traînée de la Lune en taches.
    float calm = ripple * shelter * (.6 + .4 * gust);
    slope += (s1 * .05 + s2 * .07 * k2 + s3 * .06 * k3) * calm;
    slope = slope * R; // retour au repère du monde (transposée)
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
    sigma *= mix(1., .4, k3);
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
    // Lumière qui entre dans l'eau : soleil direct et tout le ciel (sous un ciel couvert, le ciel entier éclaire).
    vec3 light = sunColor * max(0., sunDir.y) + skyLight * 1.25;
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
`;function zx(n,t,{low:e}){const{lake:i}=n.meta,s=([w,S])=>new Dt(w,-S),o=new qo(ah(i.outline.map(s),1.5));for(const w of i.islands)o.holes.push(new Vc(ah(w.map(s),-1)));const r=new xl(o),a={name:"Lac de Vesoul-Vaivre",uniforms:mo.merge([Kt.fog,{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},windMap:{value:null},bedMap:{value:null},bedRect:{value:new Ie},time:{value:0},waveScale:{value:1},windForce:{value:.5},gustiness:{value:.6},kd:{value:2},glintScale:{value:1},ripple:{value:.3},roughness2:{value:.02},projScale:{value:1},windDir:{value:new Dt(1,0)},windRot:{value:new Dt(1,0)},sunDir:{value:new q(0,1,0)},sunColor:{value:new zt(3,3,3)},skyLight:{value:new zt(.5,.6,.8)},bodyColor:{value:new zt},sandColor:{value:new zt},mudColor:{value:new zt}}]),vertexShader:Ix,fragmentShader:Ux},c=new Dt;t.getDrawingBufferSize(c);const l=e?.4:.75,h=new ca(r,{textureWidth:Math.round(c.x*l),textureHeight:Math.round(c.y*l),clipBias:.002,shader:a,multisample:e?0:4});h.rotation.x=-Math.PI/2,h.name="lac";const f=h.material;f.fog=!0,f.transparent=!0,f.uniforms.color.value=new zt(1,1,1);const p=Dx(n.levels.lake),u=n.levels.lake;f.uniforms.bedMap.value=p,f.uniforms.bedRect.value.set(u.x0,u.z0,u.x1-u.x0,u.z1-u.z0);const g=Rx(t,e);f.uniforms.windMap.value=g.texture;const v={U:4,from:225,gustiness:.6,secchi:.8,clock:0,scale:1,force:.5,dir:new Dt,rot:new Dt};function d(w,S,T=1100){v.U=w,v.from=S;const E=(S+180)*Math.PI/180;v.dir.set(Math.sin(E),-Math.cos(E));const y=Math.atan2(v.dir.x,v.dir.y)-Px;v.rot.set(Math.cos(y),Math.sin(y));const A=Lx(w,T);v.sea=A,v.scale=Xe.clamp(A.Lp/As[0].peak,.18,1.6),v.force=Math.pow(Xe.clamp((w-.2)/9,0,1.2),.9),f.uniforms.roughness2.value=5e-5+.5*(.003+.00512*w)*Math.min(1,w/2)**2,f.uniforms.ripple.value=Xe.clamp(.06+.45*w,.06,1)}function m(w){v.secchi=w,f.uniforms.kd.value=1.7/w,1-Xe.smoothstep(w,.3,1.2);const S=1-Xe.smoothstep(w,.25,.5);f.uniforms.bodyColor.value.setRGB(.072+.006*S,.082+.016*S,.09-.03*S)}d(4,225),m(.8);function _(w,S){const{rot:T,scale:E,force:x}=v,y=(T.x*w-T.y*S)/E,A=(T.y*w+T.x*S)/E;return g.heightAt?g.heightAt(y,A,0,v.clock)*E*x*.8:0}function M(w,S,T,E){E&&(f.uniforms.projScale.value=.5/Math.tan(E.fov*Math.PI/360)),v.clock+=w/Math.sqrt(v.scale),g.update(v.clock,0);const x=f.uniforms;x.time.value=S,x.waveScale.value=v.scale,x.windForce.value=v.force,x.gustiness.value=v.gustiness,x.windDir.value.copy(v.dir),x.windRot.value.copy(v.rot),x.sunDir.value.copy(T.sunDir),x.sunColor.value.copy(T.sunColor),x.skyLight.value.copy(T.skyLight)}function b(w,S){h.getRenderTarget().setSize(Math.round(w*l),Math.round(S*l))}return{mesh:h,update:M,setWind:d,setSecchi:m,heightAt:_,resize:b,state:v}}const Fx=525,Nx=.9635,Ox=.137,kx=.148/Fx,Bx=`
  vec2 base=horizontal*.148+wind+vec2(${Nx},${Ox})+
    (cameraPosition.xz-cameraPosition.y*horizontal)*${kx};
`,ch=.2157;function Hx(n){const t=n?96:192,e=n?14:24,i=6360,s=i+ch,o=i+86,r=new Float32Array(t*e*6),a=new Float32Array(t*e*3);let c=0,l=0;for(let w=0;w<t;w++){const S=(w/(t-1))**2,T=Math.sqrt(o**2-s**2+(s*S)**2)-s*S;let E=0,x=0,y=0;for(let A=0;A<e;A++){const C=T*(A/e)**2,P=T*((A+1)/e)**2,F=.5*(C+P),L=Math.sqrt(s*s+F*F+2*F*s*S)-i,z=Math.exp(-L/8),D=Math.exp(-(L-ch)/1.35),U=Math.max(0,1-Math.abs(L-25)/15)/15,V=(P-C)*z,Y=(P-C)*D,et=(P-C)*U;r[c++]=E+.5*V,r[c++]=x+.5*Y,r[c++]=y+.5*et,r[c++]=V,r[c++]=Y,r[c++]=F/i,a[l++]=8*z,a[l++]=1.35*D,a[l++]=L<25?1-.5*Math.max(0,(L-10)/15)**2:.5*Math.max(0,(40-L)/15)**2,E+=V,x+=Y,y+=et}}const h=new Uint16Array(t*8),f=new ri(h,t,2,pn,Kn);f.minFilter=f.magFilter=Je;const p=[.005802,.013558,.0331],u=[.012,.031,.0014],g=tr.toHalfFloat,v=new q;let d,m,_,M;function b(w,S,T,E){if(d===w&&m===S&&_===T&&M===E)return;d=w,m=S,_=T,M=E;const x=Math.max(.008,w*(1-.56*S)),y=.009+.009*E+.027*T+.015*S,A=16.8*(1-.23*T);for(let C=0;C<3;C++){let P=0,F=0;const L=p[C],z=y*(1.08-.08*C),D=u[C],U=6.31*L+1.35*z+D;v.setComponent(C,Math.exp(-U/Math.sqrt(x*x+.0013)));for(let V=0;V<t;V++){let Y=0,et=0;for(let ot=0;ot<e;ot++){const vt=r[P]*L+r[P+1]*z+r[P+2]*D,Mt=x+r[P+5]*.45,Q=(a[F]*L+a[F+1]*z+a[F+2]*D)/Math.sqrt(Mt*Mt+.0013),k=Math.exp(-vt-Q);Y+=r[P+3]*k,et+=r[P+4]*k,P+=6,F+=3}h[4*V+C]=g(A*L*Y),h[4*(t+V)+C]=g(A*z*.92*et)}}f.needsUpdate=!0}return{update:b,lookup:f,direct:v}}function Vx(n){const t=uo(320839),e=Float32Array.from({length:256*256},()=>t()-.5),i=new Uint8Array(n*n*4);function s(c,l,h,f){c*=h,l*=h;const p=Math.floor(c),u=Math.floor(l),g=h-1,v=(p&g)+f,d=(p+1&g)+f,m=(u&g)<<8,_=(u+1&g)<<8;return c-=p,l-=u,c=c*c*(3-2*c),l=l*l*(3-2*l),(e[v+m]*(1-c)+e[d+m]*c)*(1-l)+(e[v+_]*(1-c)+e[d+_]*c)*l}function o(c,l,h){c*=h,l*=h;const f=Math.floor(c),p=Math.floor(l),u=h-1;let g=2;for(let v=p-1;v<=p+1;v++)for(let d=f-1;d<=f+1;d++){const m=(d&u)+((v&u)<<8),_=d+.5+.92*e[m]-c,M=v+.5+.92*e[m+128]-l;g=Math.min(g,_*_+M*M)}return .43-Math.sqrt(g)}const r=c=>Math.max(0,Math.min(255,Math.round(255*(.5+c))));for(let c=0;c<n;c++)for(let l=0;l<n;l++){const h=4*(l+n*c),f=l/n,p=c/n,u=f+.046*s(f,p,4,2)+.012*s(f,p,16,44),g=p+.046*s(f,p,4,15)+.012*s(f,p,16,98),v=s(u,g,4,22),d=s(u,g,8,58),m=s(u,g,32,64),_=s(u,g,64,128),M=o(u,g,16),b=o(u,g,32),w=.62*s(u,g,16,21)+.44*m+.34*_+.19*s(u,g,128,0);i[h]=r(.44*v+.37*d+.31*M+.18*b+.12*w),i[h+1]=r(w),i[h+2]=r(.56*s(u,g,8,42)+.38*s(u,g,16,0)+.28*m+.22*_),i[h+3]=r(.86*b+.37*_+.28*w)}const a=new ri(i,n,n);return a.wrapS=a.wrapT=Pn,a.minFilter=jn,a.magFilter=Je,a.generateMipmaps=!0,a.needsUpdate=!0,a}const Gx=`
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
    ${Bx}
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
      // Disque peu poussé : avec l'exposition de nuit, plus fort il saturait en blanc ; il garde ainsi l'orange de la Lune basse.
      // Halo serré, ciel sombre autour (IMG_5277).
      nsky+=moonColor*(smoothstep(.999984,.999992,mm)*.14+exp(-ang*70.)*.16+exp(-ang*12.)*.004);
      outc=mix(outc,nsky,night);
    }
    gl_FragColor=vec4(outc,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Wx(n,t=!1){const e=Hx(t),i={lightDir:{value:n},clock:{value:0},gain:{value:1},desat:{value:0},night:{value:0},moonDir:{value:new q(0,1,0)},moonColor:{value:new zt(0,0,0)},cirrusAmount:{value:1},puff:{value:1},cover:{value:0},cloudScale:{value:1},warm:{value:0},storm:{value:0},haze:{value:1},weather:{value:Vx(t?256:512)},scattering:{value:e.lookup},solar:{value:e.direct}},s=new Ge({name:"Sierra atmosphere",uniforms:i,side:sn,depthWrite:!1,defines:{LAYERS:t?4:7},vertexShader:`
      varying vec3 rd;
      void main() {
        rd=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w*.999999;
      }
    `,fragmentShader:Gx}),o=new xt(new Ki(1100,24,16),s);return o.frustumCulled=!1,o.renderOrder=90,o.onBeforeRender=()=>e.update(i.lightDir.value.y,i.warm.value,i.storm.value,i.haze.value),o}const qx=`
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
`,Xx=`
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
`,Yx=`
  varying vec3 vWorld;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }
`,jx=`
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
    // Cellules de stratocumulus (vérificateur : « dôme gris uniforme ») : des masses arrondies de 300 à 600 m,
    // jointives, séparées par des amincissements clairs ou des trouées où l'on voit le ciel.
    vec2 c = p * 4.6 + vec2(f, g) * 1.3;
    vec2 ci = floor(c);
    float d1 = 9.;
    for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
      vec2 o = vec2(float(a), float(b));
      vec2 h = vec2(h2(ci + o), h2(ci + o + 19.));
      d1 = min(d1, length(o + .15 + .7 * h - fract(c)));
    }
    float cell = 1. - smoothstep(.1, .85, d1);
    float dens = cover * 1.22 - .28 + (f - .5) * .8 + ((cell - .5) * .6 + (rolls - .5) * .2) * texture_;
    float a = smoothstep(.0, .3, dens);
    if (a < .01) discard;
    // Dessous plus sombre au cœur des cellules épaisses, bords et amincissements plus clairs et translucides.
    float thick = clamp(dens * 1.15, 0., 1.);
    vec3 col = mix(top, bottom, thick * (.5 + .5 * mix(1., g * .6 + cell * .6, texture_)));
    col *= 1. + .22 * (1. - thick) * texture_;
    // Relief du plafond (IMG_6511) : cœurs des cellules plus sombres, joints et amincissements plus clairs, même quand
    // la couche est continue.
    // (fbm à deux échelles mêlé aux cellules : pas d'ondulations régulières, vérificateur)
    float relief = cell * .35 + g * .35 + fbm(p * 7.3 + 2.) * .3 - .5;
    col *= 1. - .5 * relief * texture_ * thick;
    float d = length(vWorld - cameraPosition);
    col = mix(col, horizon, 1. - exp(-d / (visibility * 1000.) * 1.6));
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function $x(){const n=new Dn(9e4,9e4,1,1).rotateX(Math.PI/2),t=new Ge({uniforms:{top:{value:new zt},bottom:{value:new zt},horizon:{value:new zt},cover:{value:0},time:{value:0},visibility:{value:30},texture_:{value:.5}},vertexShader:Yx,fragmentShader:jx,transparent:!0,depthWrite:!1,side:Fe}),e=new xt(n,t);e.name="stratus",e.frustumCulled=!1,e.renderOrder=-2,e.visible=!1;function i(s,o,r,a){const c=t.uniforms;if(c.cover.value=o.stratus||0,e.visible=c.cover.value>0,!e.visible)return;r&&e.position.set(r.position.x,o.stratusBase??900,r.position.z),c.time.value=a||0;const l=s.sunColor.r*.3+s.sunColor.g*.55+s.sunColor.b*.15,h=(o.stratusBright??1)*(.25+.2*l);c.top.value.setRGB(.96,1,1.06).multiplyScalar(h*1.1),c.bottom.value.setRGB(.8,.85,.93).multiplyScalar(h*(1-.45*(o.stratusDark??.3))),c.horizon.value.copy(s.horizon),c.visibility.value=o.visibility,c.texture_.value=o.stratusTexture??.5}return{mesh:e,update:i}}function Kx(){const t=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]],e=new Float32Array(2700),i=new Float32Array(2700),s=new Float32Array(2700),o=new Float32Array(900);let r=4242;const a=()=>(r=r*16807%2147483647)/2147483647,c=[];for(let u=0;u<150;u++){const g=a()*Math.PI*2,v=2500+Math.pow(a(),.7)*22e3,d=1300+Math.pow(a(),2.2)*6500,m=d*(.24+.16*a());c.push({c:[Math.cos(g)*v,1100+a()*400,Math.sin(g)*v],r:v,w:d,h:m,id:Math.floor(a()*997),rank:a()})}c.sort((u,g)=>g.r-u.r),c.forEach(({c:u,w:g,h:v,id:d,rank:m},_)=>{for(let M=0;M<6;M++){const b=(_*6+M)*3;e.set([t[M][0],t[M][1],0],b),i.set(u,b),s.set([g,v,d],b),o[_*6+M]=m}});const l=new Se;l.setAttribute("position",new Ve(e,3)),l.setAttribute("aCenter",new Ve(i,3)),l.setAttribute("aSize",new Ve(s,3)),l.setAttribute("aRank",new Ve(o,1)),l.boundingSphere=new li(new q(0,1400,0),3e4);const h=new Ge({uniforms:{sunDir:{value:new q(0,1,0)},sunColor:{value:new zt},ambient:{value:new zt},horizon:{value:new zt},visibility:{value:30},amount:{value:0},coverage:{value:.5},sizeScale:{value:1},tallness:{value:1},grey:{value:0}},vertexShader:qx,fragmentShader:Xx,transparent:!0,depthWrite:!1,side:Fe}),f=new xt(l,h);f.name="cumulus",f.frustumCulled=!1,f.renderOrder=-1,f.visible=!1;function p(u,g){const v=h.uniforms;v.amount.value=g.cumulus||0,f.visible=v.amount.value>0,v.sunDir.value.copy(u.sunDir),v.sunColor.value.copy(u.sunColor),v.ambient.value.copy(u.skyLight).multiplyScalar(1.15),v.horizon.value.copy(u.horizon),v.visibility.value=g.visibility,v.coverage.value=g.cumCover??.5,v.sizeScale.value=g.cumSize??1,v.tallness.value=g.cumTall??1,v.grey.value=g.cumGrey??0}return{mesh:f,update:p}}ve.fog_fragment=ve.fog_fragment.replace("fogDensity * fogDensity * vFogDepth * vFogDepth","fogDensity * vFogDepth");const Zx=[.2,.9,2.5,4.4,6.7,9.3,12.3],Jx=[["N",0],["NE",45],["E",90],["SE",135],["S",180],["SO",225],["O",270],["NO",315]],ho={beau:{label:"Grand beau",storm:0,haze:.7,visibility:45,clouds:0,cover:-.17,cirrus:.35,puff:.75},cumulus:{label:"Beau, cumulus",storm:.08,haze:.25,visibility:35,clouds:.4,cirrus:.1,puff:1,cover:-.13,gain:.78,cumulus:1,cumCover:.78,cumSize:1.2},bourgeonnant:{label:"Gros cumulus",storm:.2,haze:.6,visibility:30,clouds:.5,cirrus:.2,puff:1,cover:-.05,gain:.7,cumulus:1,cumCover:.85,cumSize:1.35,cumTall:1.5,cumGrey:.25,desat:.5},voile:{label:"Voilé",storm:.12,haze:1.3,visibility:22,clouds:.25,stratus:.9,stratusTexture:1,stratusBright:1.15,stratusDark:.35},couvert:{label:"Couvert",storm:.3,haze:1.2,visibility:12,clouds:.2,stratus:1,stratusTexture:.15,stratusBright:1.05,stratusDark:.15},nuageux:{label:"Nuageux",storm:.38,haze:1.1,visibility:18,clouds:.6,stratus:.7,stratusTexture:1,stratusBright:.9,stratusDark:.45,cumulus:1,cumCover:1,cumSize:1.7,cumTall:.8,cumGrey:.6},sombre:{label:"Gris sombre",storm:.5,haze:1.1,visibility:16,clouds:.5,stratus:1,stratusTexture:1,stratusBright:.72,stratusDark:.95},brume:{label:"Brume",storm:.3,haze:2,visibility:3,clouds:.2,stratus:1,stratusTexture:.05,stratusBright:1,stratusDark:.1,stratusBase:300},orage:{label:"Orageux",storm:.85,haze:1.2,visibility:9,clouds:1}};function Qx(n){const t=new q(0,1,0),e=Wx(t,!1);e.name="ciel",n.add(e);const i=Kx();n.add(i.mesh);const s=$x();n.add(s.mesh);const o=new Wp(16777215,3),r=new Hp(10467544,4868666,1);n.add(o,o.target,r),o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-90,right:90,top:90,bottom:-90,near:1,far:1400}),o.shadow.camera.updateProjectionMatrix(),o.shadow.bias=-4e-4,o.shadow.normalBias=.04,n.fog=new ul(12110040,0);const a={year:2026,month:5,day:20,hours:17,sky:"beau",solar:null},c={sunDir:new q(0,1,0),sunColor:new zt,skyLight:new zt,horizon:new zt},l=e.material.uniforms;function h(){const v=af(a.year,a.month,a.day,a.hours);a.solar=v;const d=v.direction;t.set(d.x,Math.max(-.02,d.y),d.z).normalize();const m=ho[a.sky],_=v.elevation,M=1-Xe.smoothstep(_,3,22);l.warm.value=M,l.storm.value=m.storm,l.haze.value=m.haze,l.gain.value=m.gain??.8,l.desat.value=m.desat??.35,l.cirrusAmount.value=m.cirrus??1,l.puff.value=m.puff??1,l.cover.value=m.cover??0,l.cloudScale.value=m.scale??1;const b=m.stratus||0,w=c.horizon.setRGB(.66,.79,.91).lerp(new zt(1,.62,.38),M*.8*(1-b)).lerp(new zt(.355,.435,.495),m.storm).lerp(new zt(.66,.74,.84),b*.85),S=Xe.smoothstep(_,-3,6);w.multiplyScalar(.15+.85*S);const T=1-Xe.smoothstep(_,-9,-2);a.night=T;const E=N2(a.year,a.month,a.day,a.hours);a.moon=E;const x=E.direction,y=Xe.smoothstep(E.elevation,-1,3),A=new zt(1,.5,.2).lerp(new zt(.92,.94,1),Xe.smoothstep(E.elevation,6,38)).multiplyScalar(E.phase*y);l.night.value=T,l.moonDir.value.set(x.x,x.y,x.z),l.moonColor.value.copy(A),w.lerp(new zt(.014,.011,.008),T),n.fog.color.copy(w).multiplyScalar(.95),n.fog.density=3.912/(m.visibility*1e3);const C=l.solar.value,P=(1-.8*m.storm)*(1-.88*b*b);c.sunColor.setRGB(C.x,C.y,C.z).multiplyScalar(3.2*P*Xe.smoothstep(_,-1,4));const F=1-b*b*(1-.6*(m.stratusTexture??0));a.sunGlint=Math.pow(Math.max(0,F),1.5)*(1-.8*m.storm),o.color.copy(c.sunColor).multiplyScalar(1/3.2),o.intensity=3.2,c.sunDir.copy(t),T>0&&(c.sunColor.lerp(A.clone().multiplyScalar(.05),T),T>.5&&E.elevation>-1&&c.sunDir.set(x.x,Math.max(.02,x.y),x.z).normalize(),o.color.copy(c.sunColor).multiplyScalar(1/3.2));{const z=f?f.position:new q,D=f?f.getWorldDirection(new q):new q(0,0,-1);D.y=0,D.lengthSq()>1e-6&&D.normalize();const U=180/2048,V=Math.round((z.x+D.x*50)/U)*U,Y=Math.round((z.z+D.z*50)/U)*U;o.target.position.set(V,Math.max(0,z.y-30),Y),o.position.copy(o.target.position).addScaledVector(c.sunDir,650),o.target.updateMatrixWorld()}const L=T<.5&&P>.25&&_>1.5;o.castShadow!==L&&(o.castShadow=L),c.skyLight.setRGB(.32,.42,.6).lerp(new zt(.42,.42,.44),m.storm).lerp(new zt(.49,.53,.58),b).multiplyScalar((.25+.75*S)*(1+.3*m.storm+.5*b)),c.skyLight.multiplyScalar(1-.97*T).add(new zt(.006,.0045,.003).multiplyScalar(T)),r.color.copy(c.skyLight).multiplyScalar(1.6),r.groundColor.setRGB(.25,.24,.17).multiplyScalar(.2+.8*S),r.intensity=1.25,i.update(c,m),s.update(c,m,f,p)}let f=null,p=0;function u(v){Object.assign(a,v),h()}function g(v,d,m){f=m||f,p=d,l.clock.value=d,h()}return h(),{sky:e,sun:o,hemi:r,env:c,state:a,set:u,update:g}}const Jn=2*Math.PI;function an(n,t,e,i=n.sampleRate,s=!1){const o=n.createBuffer(1,Math.round(i*t),i),r=o.getChannelData(0);e(r,i);let a=0,c=0;for(let h=0;h<r.length;h++)a+=r[h]*r[h],c=Math.max(c,Math.abs(r[h]));const l=s?1/Math.max(1e-4,c):Math.sqrt(r.length/Math.max(a,1e-6));for(let h=0;h<r.length;h++)r[h]*=l;return o}function ci(n,t,e,i,s,o,r=!1){const a=Jn*i/t,c=Math.exp(-1/(s*t)),l=2*Math.cos(a);let h=-Math.sin(a),f=0;const p=Math.min(Math.ceil(5*s*t),r?n.length:n.length-e);for(let u=0;u<p;u++){const g=e+u;n[g>=n.length?g-n.length:g]+=o*f;const v=l*f-h;h=f,f=v,o*=c}}function tM(n,t,e){const i=e==="drops",s=e==="lap",o=i?.41:s?.79:.48;return an(n,o,(r,a)=>{if(!i){let l=0,h=0;const f=s?.081:.008;for(let p=0;p<r.length;p++){const u=p/a,g=Math.min(1,u/f)*(1-u/o)**4;l+=(t()*2-1-l)*(s?.29:.48),h+=(l-h)*.04,r[p]=g*(.88*l+2.7*h)}ci(r,a,Math.floor(a*f),132+101*t(),.018,.27)}const c=i?11:s?74:52;for(let l=0;l<c;l++){const h=t()**2,f=Math.floor(h*a*o*.76),p=(i?970:370)*4.7**t(),u=(.16+.62*t())*(1-.67*h);ci(r,a,f,p,.0012+t()*.0034,u*(i?.88:.6))}for(let l=0;l<.003*a;l++)r[l]*=l/(.003*a),r[r.length-1-l]*=l/(.003*a)},Math.min(n.sampleRate,24e3),!0)}function eM(n,t){return an(n,5.71,(e,i)=>{for(let s=0;s<4180;s++){const o=Math.floor(t()*e.length),r=850+3900*t(),a=.12+t()**4,c=Math.ceil(i*(.0013+t()*.007));let l=0;for(let h=0;h<c;h++)l+=(t()*2-1-l)*.62,e[(o+h)%e.length]+=a*l*(1-h/c)**2;s%3===0&&ci(e,i,o,r,.0024,a*.29,!0)}},Math.min(n.sampleRate,24e3))}function Ro(n,t,e,i,s=0){return an(n,4.15,(o,r)=>{const a=1-Math.exp(-Jn*e/r),c=1-Math.exp(-Jn*i/r);let l=0,h=0;for(let f=0;f<o.length;f++)o[f]=t()*2-1;for(let f=-Math.floor(r*.07);f<o.length;f++){const p=o[f<0?f+o.length:f]+s*(h-l);l+=(p-l)*a,h+=(p-h)*c,f>=0&&(o[f]=h-l)}},Math.min(n.sampleRate,24e3))}function nM(n,t){return an(n,5.21,(e,i)=>{const s=new Float32Array(Math.ceil(e.length/8));for(let v=0;v<820;v++){const d=Math.floor(t()*e.length),m=.65*Math.pow(15,t()),_=(65e-5+84e-5*t())*Math.sqrt(m),M=t()**2.5;ci(e,i,d,3260/m,_,.36*M,!0),s[d>>3]+=M*m}const o=Math.round(i*.21),r=Math.exp(-1/(i*.021)),a=1-Math.exp(-Jn*65/i),c=1-Math.exp(-Jn*300/i);let l=uo(81933),h=0,f=0,p=0,u=0,g=0;for(let v=-o;v<e.length;v++){v===e.length-o&&(l=uo(81933));const d=v<0?v+e.length:v;h*=r,d&7||(h+=s[d>>3]),f+=(h-f)*.019,p+=(l()*2-1-p)*c,u+=(p-u)*a,g+=(p-u-g)*.092,v>=0&&(e[v]+=g*f)}},Math.min(n.sampleRate,22050))}const ea=2*Math.PI;function iM(n,t,e,i,s,o){const r=Math.floor(e*t),a=Math.min(t*.35,3260/i),c=Math.min(3.25/a,(65e-5+48e-5*o())*Math.sqrt(i)),l=Math.min(n.length,r+Math.ceil(c*5*t)),h=Math.exp(-1/(c*t)),f=.031+.084*o(),p=ea*a/t;let u=1,g=0,v=0;const d=1-Math.exp(-1/(t*23e-5));for(let m=r;m<l;m++)g+=p*(1+f*(1-u)),n[m]+=s*Math.sin(g)*u*v,v+=(1-v)*d,u*=h}function sM(n,t,e,i,s,o,r,a){for(let c=0;c<a;c++){const l=e()**1.36,h=o*(.81-.28*l)*Math.exp(2.42*e()),f=r*(1-.6*l)*(.24+.76*e()**2);iM(n,t,i+l*s,h,f,e)}}function oM(n,t,e,i,s,o,r,a){const c=Math.round(e*t),l=c+Math.round(i*t),h=l+Math.round(s*t),f=Math.min(h,n[0].length);for(let p=c;p<f;p++){const u=p<l?(p-c)/(l-c):(h-p)/(h-l),g=u*u*(3-2*u);n[0][p]+=o*g,n[1][p]+=r*g,n[2][p]+=a*g}}function rM(n,t,e,i){const s=_=>1-Math.exp(-ea*_/e),o=s(51),r=s(330),a=s(1290),c=s(6100),l=s(27);let h=0,f=0,p=0,u=0,g=0,v=0,d=0,m=0;for(let _=0;_<n.length;_++){const M=i()*2-1;u+=(M-u)*o,g+=(M-g)*r,v+=(M-v)*a,d+=(M-d)*c,m+=(i()*2-1-m)*l;const b=1+Math.min(.77,Math.max(-.72,8*m));h+=(g-u-h)*r,f+=(v-g-f)*a,p+=(d-v-p)*c,n[_]+=b*(.49*h*t[0][_]+.38*f*t[1][_]+.44*p*t[2][_])}}function aM(n,t,e){const i=Math.min(n.sampleRate,32e3),s=e==="catch"?.255+.071*t():e==="pull"?.324+.062*t():.452+.108*t(),o=n.createBuffer(1,Math.ceil(i*s),i),r=o.getChannelData(0),a=Array.from({length:3},()=>new Float32Array(r.length)),c=(..._)=>oM(a,i,..._),l=(..._)=>sM(r,i,t,..._),h=.81+.42*t();if(e==="catch"){const _=.012+.019*t(),M=.74+.43*t();c(0,_,.099,.52,.48,.151),c(_,.035*M,.169,.72*h,.44*M,.095),c(.041,.073*M,.13,.34,.285,.056),l(.008,.114*h,.82,.192,71),l(_+.028*M,.141,1.27*h,.217,103),l(.109+t()*.043,.131,1.18*h,.154,68)}else if(e==="pull"){c(0,.115,s-.115,1.22,.47,.061);for(let _=0;_<5;_++){const M=.007+(.64*_+t()*.43)*s/4;c(M,.016+t()*.025,.082,.36+t()*.38,.194,.016),l(M+.006,.077,1.32*h,.102+t()*.072,26)}}else{c(0,.045,.214,.44,.54,.146),l(.013,.142,.83,.219,97);const _=.033+.07*t();c(_,.041,.151,.32,.23,.097),l(_,.165,1.28,.195,53);for(let M=0;M<12;M++){const b=(M+t())/12,w=.104+(s-.139)*b,S=(.38+.62*t())*(1-.61*b);c(w,.002,.014+.018*t(),.257*S,.192*S,.103*S),l(w,.028,.82+.54*t(),.149*S,10)}}rM(r,a,i,t);const f=1-Math.exp(-ea*(e==="pull"?83:125)/i);let p=0,u=1e-8,g=0,v=0;const d=1-Math.exp(-ea*(e==="pull"?2150:6350)/i);for(let _=0;_<r.length;_++){g+=(r[_]-g)*d,v+=(g-v)*d,p+=(v-p)*f;const M=Math.min(1,_/(.0016*i),(r.length-1-_)/(.016*i));r[_]=(v-p)*M*M*(3-2*M),u=Math.max(u,Math.abs(r[_]))}const m=.75/u;for(let _=0;_<r.length;_++)r[_]*=m;return o}function cM(n,t=Math.random){const e=i=>Array.from({length:6},()=>aM(n,t,i));return{catch:e("catch"),pull:e("pull"),release:e("release")}}const Vn=n=>Math.min(n.sampleRate,32e3),$i=n=>Math.sin(Math.PI*n)**2;function nn(n,t,e,i,s,o,r=[1],a=null){const c=Math.floor(e*t),l=Math.floor(i*t);let h=0;for(let f=0;f<l&&c+f<n.length;f++){const p=f/l,u=s(p);h+=Jn*u/t;let g=0;for(let v=0;v<r.length&&!((v+1)*u>t*.45);v++)g+=r[v]*Math.sin((v+1)*h);n[c+f]+=o(p)*g*(a?a(f/t):1)}}const $n=(n,t)=>e=>n*Math.pow(t/n,e),eo=(n,t=1.5)=>e=>Math.min(1,e/n)*(1-e)**t;function lM(n,t){const e=t()<.3;return an(n,e?.3:.42,(i,s)=>{if(e){for(const a of[0,.13])nn(i,s,.01+a,.05,$n(1550,1250),eo(.08,1.2),[1,.5,.25]);return}const o=880+180*t(),r=45+20*t();nn(i,s,.01,.2,a=>o*(1+.12*Math.sin(Math.PI*a)-.05*a),eo(.05,.6),[1,.8,.6,.45,.3,.2],a=>.3+.7*Math.abs(Math.sin(Math.PI*r*a))**3),nn(i,s,.25,.1,$n(o*1.05,o*.85),eo(.1,1.5),[1,.6,.3])},Vn(n),!0)}function uM(n,t){const e=3+Math.floor(t()*4),i=.26+.06*t(),s=230+40*t(),o=a=>Math.exp(-(((a-1100)/380)**2))+.6*Math.exp(-(((a-2400)/520)**2))+.08,r=Array.from({length:18},(a,c)=>o((c+1)*s)/Math.sqrt(c+1));return an(n,e*i+.25,(a,c)=>{for(let l=0;l<e;l++){const h=1-.55*l/e,f=.16+.05*t()-.015*l;nn(a,c,.01+l*i,f,p=>s*(1+.08*Math.min(1,p/.2)-.14*Math.max(0,p-.2))*(1-.03*l),p=>h*Math.min(1,p/.06)*(1-p)**.8,r,p=>1+.25*Math.sin(Jn*31*p))}},Vn(n),!0)}function hM(n,t){if(t()<.3){const s=12+Math.floor(t()*9),o=11+3*t();return an(n,s/o+.1,(r,a)=>{for(let c=0;c<s;c++){const l=Math.floor((c/o+.004*t())*a),h=Math.sin(Math.PI*(c+.5)/s)**.7;ci(r,a,l,1700+500*t(),.006,h),ci(r,a,l,620+80*t(),.011,.6*h)}},Vn(n),!0)}const e=.42+.2*t(),i=280+60*t();return an(n,e+.05,(s,o)=>{const r=Math.floor(e*o);let a=0,c=0,l=0;for(let h=0;h<r;h++){const f=h/r;c+=(t()*2-1-c)*.002;const p=i*(1+.1*Math.sin(Math.PI*f)-.12*f)*(1+1.6*c);a+=Jn*p/o;let u=0;for(let v=1;v<=14&&v*p<o*.45;v++){const d=v*p;u+=Math.sin(v*a)*(Math.exp(-(((d-900)/420)**2))+.7*Math.exp(-(((d-2e3)/600)**2))+.1)/Math.sqrt(v)}l+=(t()*2-1-l)*.5;const g=Math.min(1,f/.07)*(1-f)**.7;s[h]=g*(u*(.65+.35*Math.sin(a/2))+.5*l*(.5+.5*Math.sin(a)))}},Vn(n),!0)}function fM(n,t){return an(n,2.4,(e,i)=>{let s=.02;const o=4+Math.floor(t()*3),r=3+Math.floor(t()*3);for(let a=0;a<o;a++,s+=.115){const c=6e3-1100*a/o;nn(e,i,s,.06,$n(c,c*.78),$i,[1,.12])}for(let a=0;a<r;a++,s+=.075){const c=4300-500*a/r;nn(e,i,s,.05,$n(c,c*.85),$i,[1,.1])}nn(e,i,s+.02,.2,$n(5600,2500),a=>Math.min(1,a/.1)*(1-a)**.5,[1,.15]),nn(e,i,s+.24,.09,a=>2800+800*Math.sin(Math.PI*a),$i,[1,.1])},Vn(n),!0)}function dM(n,t){return an(n,2.6,(e,i)=>{let s=.02;const o=14+Math.floor(t()*7);for(let c=0;c<o;c++){const l=.03+.04*t(),h=2500+3500*t();nn(e,i,s,l,$n(h,h*(.7+.7*t())),f=>.35*$i(f),[1,.1]),s+=l+.01+.02*t()}const r=[2400,3e3,2700,3400,2900,3200],a=4+Math.floor(t()*3);for(let c=0;c<a;c++,s+=.16){const l=r[(c+Math.floor(t()*3))%r.length];nn(e,i,s,.12,h=>l*(1+.06*h)*(1+.03*Math.sin(Jn*3*h)),$i,[1,.08])}},Vn(n),!0)}function pM(n,t){return an(n,2.4,(e,i)=>{let s=.02;const o=3+Math.floor(t()*3);for(let a=0;a<o;a++){const c=.2+.15*t(),l=1700+1e3*t(),h=1700+1e3*t();nn(e,i,s,c,f=>(l+(h-l)*f)*(1+.1*Math.sin(Math.PI*f))*(1+.015*Math.sin(Jn*6*f)),f=>Math.min(1,f/.15)*(1-f)**.6,[1,.15,.05]),s+=c+.04+.05*t()}const r=4+Math.floor(t()*5);for(let a=0;a<r;a++,s+=.045){const c=5e3+2500*t();nn(e,i,s,.03,$n(c,c*.8),l=>.3*$i(l),[1])}},Vn(n),!0)}function mM(n,t){return an(n,2.6,(e,i)=>{let s=.02;const o=[0,1,2].sort(()=>t()-.5).slice(0,2);for(const r of o){if(r===0)for(let a=0;a<4+Math.floor(t()*3);a++,s+=.11)ci(e,i,Math.floor(s*i),2200+200*t(),.004,.7),nn(e,i,s+.004,.03,$n(1500,1200),eo(.1,2),[1,.3]);else if(r===1){const a=5+Math.floor(t()*4),c=1400+300*t();for(let l=0;l<a;l++,s+=.19)nn(e,i,s,.12,$n(c,c*.93),h=>(.2+.8*l/a)*$i(h),[1,.05])}else{const a=3300+500*t(),c=a*.8;for(let l=0;l<10;l++,s+=.04)nn(e,i,s,.03,l%2?$n(c,c*.9):$n(a,a*.9),$i,[1,.1])}s+=.12}},Vn(n),!0)}function gM(n,t){const e=.5+.4*t(),i=2100+500*t(),s=45+20*t();return an(n,e+.03,(o,r)=>{nn(o,r,.01,e,a=>i*(1-.1*a),a=>Math.min(1,a/.08)*(1-a)**.6,[.3,1,.8,.45],a=>.35+.65*(Math.sin(Jn*s*a)>0?1:.2))},Vn(n),!0)}function vM(n,t){if(t()<.35){const o=3+Math.floor(t()*2),r=600+120*t();return an(n,o*.5,(a,c)=>{for(let l=0;l<o;l++)nn(a,c,.01+l*.5,.11,$n(r,r*.92),eo(.15,1),[1,.35,.1],h=>.6+.4*Math.sin(Jn*38*h))},Vn(n),!0)}const e=.7+.7*t(),i=20+15*t(),s=1100+500*t();return an(n,e+.05,(o,r)=>{let a=.01;for(;a<e;){const c=a/e,l=Math.sin(Math.PI*c)**.7;nn(o,r,a,.01,()=>s,eo(.2,2),[1,.6,.4].map(h=>h*l)),ci(o,r,Math.floor(a*r),420,.004,.5*l),a+=1/(i*(1+.3*c))}},Vn(n),!0)}function xM(n,t){const e=4400+400*t(),i=.3+.15*t();return an(n,4.3,(s,o)=>{for(let r=.05;r<4.2;r+=i*(.92+.16*t())){const a=3+(t()<.5?1:0);for(let c=0;c<a;c++)nn(s,o,r+c*.033,.018,()=>e,l=>Math.sin(Math.PI*l)**.5,[1,.05])}},Vn(n))}function MM(n,t){const e=900+500*t();return an(n,.9,(i,s)=>{const o=[1,2.756,5.404,8.933],r=[1,.6,.35,.2],a=[.32,.17,.085,.045];for(let l=0;l<4;l++)e*o[l]<s*.45&&ci(i,s,0,e*o[l],a[l]*(.8+.4*t()),r[l]);ci(i,s,0,3800+800*t(),9e-4,.5);let c=0;for(let l=0;l<.012*s;l++)c+=(t()*2-1-c)*.2,i[l]+=.6*c*(1-l/(.012*s))},Vn(n),!0)}function _M(n,t){return an(n,3.3,(e,i)=>{for(let s=.01;s<3.2;s+=.07+.14*t()){const o=Math.floor(s*i),r=Math.floor((.025+.045*t())*i),a=.4+.6*t();let c=0;for(let l=0;l<r&&o+l<e.length;l++)c+=(t()*2-1-c)*.28,e[o+l]+=a*c*(1-l/r)**2;ci(e,i,o,140+80*t(),.02,.5*a)}},Math.min(n.sampleRate,24e3))}function yM(n,t){return an(n,4.2,(e,i)=>{for(let s=0;s<7e3;s++){const o=Math.floor(t()*e.length),r=Math.ceil(i*(.002+.006*t())),a=.1+t()**3;let c=0,l=0;for(let h=0;h<r;h++)c+=(t()*2-1-c)*.9,l+=(c-l)*.25,e[(o+h)%e.length]+=a*(c-l)*(1-h/r)**2}},Math.min(n.sampleRate,24e3))}const bM=[{x:-692,z:-470,r:40,w:1},{x:-702,z:-432,r:20,w:.5},{x:-368,z:287,r:45,w:1},{x:-330,z:300,r:60,w:.5},{x:-391,z:-585,r:110,w:.9}],hs={x:-662,z:-322,r:13},Yn=(n,t,e)=>en(t-.4,t+.4,n)*(1-en(e-.4,e+.4,n)),No=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),wM=[{id:"gallinule",make:lM,habitat:"reeds",every:16,level:.07,act:n=>(.7+.3*Yn(n.m,2.5,7))*(.8-.2*n.night)},{id:"colvert",make:uM,habitat:"water",every:22,level:.06,act:n=>1-.6*n.night},{id:"heron",make:hM,habitat:"island",every:26,level:.06,ref:20,act:n=>(.45+.55*Yn(n.m,1.5,6))*(.3+.6*(n.dawn+n.dusk)+.3*n.night)},{id:"pinson",make:fM,habitat:"trees",every:9,level:.055,perch:!0,act:n=>Yn(n.m,1.6,6.5)*n.day*(.6+.6*n.dawn)},{id:"fauvette",make:dM,habitat:"trees",every:11,level:.055,perch:!0,act:n=>Yn(n.m,3.2,7)*n.day*(.6+.6*n.dawn)},{id:"merle",make:pM,habitat:"trees",every:13,level:.055,perch:!0,act:n=>Yn(n.m,2,6.8)*(.25*n.day+.9*(n.dawn+n.dusk))},{id:"rossignol",make:mM,habitat:"shrubs",every:6,level:.05,perch:!0,act:n=>Yn(n.m,3.5,5.8)*(.25*n.day+n.night)},{id:"martinet",make:gM,habitat:"sky",every:7,level:.03,group:[3,6],act:n=>Yn(n.m,4,7.2)*(No(n.h,20.3,1.5)+.35*No(n.h,8,1.5))*(1-n.night)},{id:"grenouille",make:vM,habitat:"reeds",every:4,level:.03,act:n=>Yn(n.m,2.2,7)*(n.night+.5*n.dusk+.15*n.day*Yn(n.m,4.5,7))}];function SM(n){const t=n.meta.lake,e=t.islands||[],i=[t.outline,...e],s=[];for(const u of i)for(let g=0;g<u.length;g++){const[v,d]=u[g],[m,_]=u[(g+1)%u.length],M=Math.max(1,Math.round(Math.hypot(m-v,_-d)/4));for(let b=0;b<M;b++)s.push(v+(m-v)*b/M,d+(_-d)*b/M)}const o=(u,g,v)=>{let d=!1;for(let m=0,_=v.length-1;m<v.length;_=m++){const[M,b]=v[m],[w,S]=v[_];b>g!=S>g&&u<(w-M)*(g-b)/(S-b)+M&&(d=!d)}return d},r=e[0]?e[0].reduce((u,[g,v])=>[u[0]+g/e[0].length,u[1]+v/e[0].length],[0,0]):null,a=(u,g)=>{let v=0;for(const d of bM)v+=d.w*Math.exp(-((u-d.x)**2+(g-d.z)**2)/(2*d.r*d.r));return v},c=25,l=new Map;let h=!1;function f(u){for(const[g,v,d,,m]of u){const _=Math.floor(g/c)+","+Math.floor(v/c);l.has(_)||l.set(_,[]),l.get(_).push([g,v,d,m===1])}h=!0}function p(u,g,v,d){const m=Math.floor((u-v)/c),_=Math.floor((u+v)/c),M=Math.floor((g-v)/c),b=Math.floor((g+v)/c);for(let w=m;w<=_;w++)for(let S=M;S<=b;S++){const T=l.get(w+","+S);if(T)for(const E of T){const x=Math.hypot(E[0]-u,E[1]-g);x<v&&d(E,x)}}}return{island:r,addTrees:f,get treesReady(){return h},onWater:(u,g)=>o(u,g,t.outline)&&!e.some(v=>o(u,g,v)),reeds:a,shore(u,g){let v=1/0,d=0,m=0;for(let _=0;_<s.length;_+=2){const M=(s[_]-u)**2+(s[_+1]-g)**2;M<v&&(v=M,d=s[_],m=s[_+1])}return{d:Math.sqrt(v),x:d,z:m}},pickShore(u,g,v,d,m=()=>1){let _=0,M=null,b=null;for(let w=0;w<s.length;w+=2){const S=Math.hypot(s[w]-u,s[w+1]-g);if(S>v)continue;const T=m(s[w],s[w+1])/(1+S/40);T<=0||(_+=T,d()*_<T&&(M=s[w],b=s[w+1]))}return M===null?null:[M,b]},canopy(u,g){let v=0,d=0;return p(u,g,60,(m,_)=>{const M=Math.min(1,m[2]/15)/(1+(_/14)**2);v+=M,m[3]&&(d+=M)}),{all:Math.min(1.5,v/3),poplar:Math.min(1.5,d/2)}},pickTree(u,g,v,d){let m=0,_=null;return p(u,g,v,(M,b)=>{const w=1/(1+b/30);m+=w,d()*m<w&&(_=M)}),_}}}function EM(n,t={}){const e=t.solo?new Set(t.solo):null,i=uo(496239),s=SM(n);let o,r,a,c=!1,l=!0,h=-1,f,p=0,u=0,g=0,v=0,d=0,m=-1;const _={},M={},b=wM.map(Q=>({...Q,next:0,pos:null,until:0})),w={shore:{d:1e3,x:0,z:0},onWater:!1,reeds:0,canopy:{all:0,poplar:0}},S={};t.trees?s.addTrees(t.trees):n.url&&fetch(n.url("trees.json")).then(Q=>Q.json()).then(s.addTrees).catch(()=>{});function T(Q,k,K=.13){Q.setTargetAtTime(k,o.currentTime,K)}function E(){r=o.createGain(),a=o.createGain(),a.gain.value=0;const Q=o.createWaveShaper(),k=new Float32Array(4097);for(let J=0;J<k.length;J++){const nt=(J-2048)/2048,tt=Math.abs(nt)-.26;k[J]=tt<=0?nt:Math.sign(nt)*(.26+.147*Math.tanh(tt/.147))}Q.curve=k;const K=o.createGain();K.gain.value=2.2,r.connect(a),a.connect(K).connect(Q).connect(o.destination);for(const J of[-1,1]){const nt=o.createDelay(.5),tt=o.createBiquadFilter(),ht=o.createGain(),Et=o.createStereoPanner();nt.delayTime.value=J<0?.19:.31,tt.type="lowpass",tt.frequency.value=J<0?2050:1510,tt.Q.value=-3,ht.gain.value=J<0?.05:.035,Et.pan.value=.66*J,r.connect(nt).connect(tt).connect(ht).connect(Et).connect(a)}}function x(Q,k,K){return{group:Q,buffer:k,cutoff:K,rate:.88+.22*i(),startOffset:i()*k.duration,phase:i()*6.283,silent:!0}}function y(Q){const k=o.createBufferSource(),K=o.createGain(),J=o.createStereoPanner(),nt=o.createBiquadFilter();nt.type="lowpass",nt.Q.value=-2.8,nt.frequency.value=Q.cutoff,k.buffer=Q.buffer,k.loop=!0,k.playbackRate.value=Q.rate,K.gain.value=0,k.connect(nt).connect(K).connect(J).connect(r),k.onended=()=>{k.disconnect(),nt.disconnect(),K.disconnect(),J.disconnect()},k.start(0,Q.startOffset),Object.assign(Q,{source:k,gain:K,filter:nt,pan:J})}function A(Q,k,K,J=Q.cutoff,nt=Q.rate,tt=.11){e&&!e.has(Q.group)&&(k=0),Number.isFinite(k)||(k=0),S[Q.group]=Math.max(S[Q.group]||0,k);const ht=k<1e-5;if(ht&&Q.silent){Q.source&&o.currentTime>Q.rest&&(Q.source.stop(),Q.source=Q.gain=Q.pan=Q.filter=null);return}if(Q.source||y(Q),T(Q.gain.gain,ht?0:k,tt),ht)Q.rest=o.currentTime+Math.max(1.5,9*tt);else{T(Q.pan.pan,Nn(K,-.96,.96),Math.min(.075,tt)),T(Q.filter.frequency,Nn(J,120,o.sampleRate*.48),tt);const Et=o.currentTime;nt*=1+.027*wi(.67*Et,31*Q.phase)+.014*wi(1.79*Et,91*Q.phase),T(Q.source.playbackRate,nt,Q.silent?.009:tt)}Q.silent=ht}let C=null;function P(Q,k,K){const J=C.position,nt=C.matrixWorld.elements,tt=Q-J.x,ht=k-J.y,Et=K-J.z,H=Math.hypot(tt,ht,Et),O=(tt*nt[0]+ht*nt[1]+Et*nt[2])/(H+.35),G=Math.max(0,(tt*nt[8]+ht*nt[9]+Et*nt[10])/(H+1));return{distance:H,pan:O,rear:G}}function F(Q,k,K,J,nt,tt,ht={}){if(e&&!e.has(Q))return;const{distance:Et,pan:H,rear:O}=P(K,J,nt),G=tt/Math.hypot(1,Et/(ht.ref??12));if(!(G>3e-4))return;const W=o.createBufferSource(),j=o.createGain(),lt=o.createStereoPanner(),it=o.createBiquadFilter();W.buffer=k,W.playbackRate.value=(ht.rate??1)*(ht.exact?1:.94+.12*i()),it.type="lowpass",it.frequency.value=Nn(2e4*(1-.35*O)/(1+Et/120),900,o.sampleRate*.48),j.gain.value=G;const ft=o.currentTime+Math.min(.6,Et/343)+(ht.delay||0);lt.pan.value=Nn(H*.9,-.96,.96),ht.panTo!==void 0&&lt.pan.linearRampToValueAtTime(Nn(ht.panTo,-.96,.96),ft+k.duration),W.connect(it).connect(j).connect(lt).connect(r),W.onended=()=>{W.disconnect(),it.disconnect(),j.disconnect(),lt.disconnect()},W.start(ft),S[Q]=Math.max(S[Q]||0,G)}const L=Q=>Q[Math.floor(i()*Q.length)];function z(){const Q=window.AudioContext||window.webkitAudioContext;if(!t.context&&!Q)return!1;o=t.context||new Q,E();const k=Ro(o,i,108,1140),K=Ro(o,i,900,3300,.75),J=nM(o,i),nt=Ro(o,i,270,750),tt=Ro(o,i,900,3800),ht=Ro(o,i,30,260),Et=eM(o,i),H=yM(o,i);for(const W of["drops","lap","splash"])_[W]=Array.from({length:4},()=>tM(o,i,W));const O=cM(o,i);_.slap=[...O.catch,...O.pull],_.halyard=Array.from({length:5},()=>MM(o,i));for(const W of[-1,1])M["rive"+W]=x("rive",k,1400),M["feuilles"+W]=x("feuilles",nt,2e3),M["peupliers"+W]=x("peupliers",tt,4200),M["roseaux"+W]=x("roseaux",H,6500),M["pluie"+W]=x("pluie",Et,8800),M["etrave"+W]=x("etrave",K,4e3),M["grillons"+W]=x("grillons",xM(o,i),9e3);M.vent=x("vent",ht,700),M.bulles=x("bulles",J,4100),M.voile=x("voile",_M(o,i),2600);const G=o.currentTime;for(const W of b)W.next=G+1+6*i();return!0}function D(Q){_[Q.id]||(_[Q.id]=[]);const k=_[Q.id];return k.length<(t.low?2:4)&&k.push(Q.make(o,i)),L(k)}function U(Q,k){if(Q.habitat==="island"&&s.island&&i()<.75)return[s.island[0]+(i()-.5)*30,6+8*i(),s.island[1]+(i()-.5)*30];if(Q.habitat==="reeds"||Q.habitat==="island"){const tt=s.pickShore(k.x,k.z,260,i,(ht,Et)=>.05+s.reeds(ht,Et));return tt&&[tt[0]+(i()-.5)*6,.5,tt[1]+(i()-.5)*6]}if(Q.habitat==="water"){const tt=s.pickShore(k.x,k.z,260,i);return tt&&[tt[0]+(i()-.5)*14,.2,tt[1]+(i()-.5)*14]}if(Q.habitat==="trees"){const tt=s.pickTree(k.x,k.z,140,i);return tt&&[tt[0],tt[2]*(.6+.3*i()),tt[1]]}if(Q.habitat==="shrubs"){const tt=s.pickShore(k.x,k.z,200,i,(ht,Et)=>.3+s.reeds(ht,Et));return tt&&[tt[0]+(i()-.5)*20,1.5,tt[1]+(i()-.5)*20]}const J=i()*6.283,nt=20+60*i();return[k.x+Math.cos(J)*nt,k.y+15+30*i(),k.z+Math.sin(J)*nt]}function V(Q,k,K){for(const J of b){if(Q<J.next)continue;const nt=Nn(J.act(k),0,1.5)*k.quiet;if(nt<.03){J.next=Q+4+4*i();continue}J.next=Q+J.every*(.35+1.3*i())/Math.max(.25,nt),(!J.perch||!J.pos||Q>J.until)&&(J.pos=U(J,K),J.until=Q+30+60*i());const tt=J.pos;if(tt)if(J.group){const ht=J.group[0]+Math.floor(i()*(J.group[1]-J.group[0]+1)),Et=i()<.5?-1:1;for(let H=0;H<ht;H++)F(J.id,D(J),tt[0]+(i()-.5)*20,tt[1],tt[2]+(i()-.5)*20,J.level*(.5+.5*i()),{delay:H*(.12+.25*i()),panTo:Et*(.4+.5*i())})}else F(J.id,D(J),tt[0],tt[1],tt[2],J.level*(.6+.4*i()),{ref:J.ref}),(J.id==="colvert"||J.id==="gallinule"||J.id==="grenouille")&&i()<.35&&F(J.id,D(J),tt[0]+15*(i()-.5),tt[1],tt[2]+15*(i()-.5),J.level*.5,{delay:.4+i()})}}function Y(Q,k,K,J,nt,tt){const ht=Math.abs(k.u||0),Et=(k.heading||0)*Math.PI/180,H=Math.sin(Et),O=-Math.cos(Et),G=P(k.x+H*2.2,(k.y||0)+.2,k.z+O*2.2),W=en(.2,3.2,ht),j=k.heel||0;for(const St of[-1,1]){const yt=1+.6*St*Math.sign(j)*en(.05,.35,Math.abs(j));A(M["etrave"+St],.024*W*(.7+4*J)*yt,G.pan+.45*St,1200+1100*ht,.85+.08*ht)}A(M.bulles,.012*en(.3,2.5,ht),G.pan*.5,3e3+600*ht);const lt=Nn(k.luff||0,0,1),it=k.aws??K,ft=P(k.x,(k.y||0)+3,k.z);if(A(M.voile,.03*lt*en(1,6,it)*tt,ft.pan,1400+260*it,.8+.06*it,.06),Q>=d&&J>.01){const St=i()<.5?-1:1,yt=k.x-H*(.5-i())*3+O*St*.9,N=k.z-O*(.5-i())*3-H*St*.9;F("clapot",L(_.slap),yt,k.y||0,N,(.04+.12*i())*en(.01,.15,J)*(.6+.4*W),{ref:3,rate:.8+.3*i()}),d=Q+nt*(.4+.9*i())/(1+.4*ht)}}function et(Q,k,K,J,nt,tt){if(!c||!k)return;C=k;const ht=o.currentTime;if(ht-h<.027)return;h=ht;const Et=k.position,H=nt?.U??3,O=nt?.sea?.Hs??.05,G=nt?.sea?.Tp??1.2,W=nt?.gustiness??.6,j=ho[J?.sky]||{},lt=Nn(j.storm??0,0,1),it=en(.6,.85,lt);ht-m>.25&&(m=ht,w.shore=s.shore(Et.x,Et.z),w.onWater=s.onWater(Et.x,Et.z),w.reeds=Math.min(1.2,s.reeds(Et.x,Et.z)+.15*en(30,5,w.shore.d)*s.reeds(w.shore.x,w.shore.z)),w.canopy=s.canopy(Et.x,Et.z));const ft=(J?.month??5)+((J?.day??15)-1)/31,St=J?.hours??12,yt=Nn(J?.night??0,0,1),N={m:ft,h:St,night:yt,day:1-yt,dawn:No(St,6,1.6)*(1-.5*yt),dusk:No(St,20.5,1.4),quiet:(1-.85*it)*(1-.6*en(8,14,H))},R=Math.max(.3,1+W*(.45*wi(ht*.23,7.1)+.25*wi(ht*.71,13.3)));if(ht>=p){p=ht+.064;const X=Yn(ft,3.2,10.6),Z=Yn(ft,9.3,11),rt=Math.max(0,Et.y),ct=Nn(.25+9*O,.25,2),Wt=P(w.shore.x,0,w.shore.z),At=w.onWater?Math.max(w.shore.d,2):w.shore.d,mt=1/Math.hypot(1,At/9)/Math.hypot(1,rt/6);for(const bt of[-1,1]){const kt=.93+.17*wi(ht*.61,bt*19)+.075*wi(ht*2.23,bt*55);A(M["rive"+bt],.016*ct*mt*kt,Wt.pan*.7+.3*bt,(700+700*ct)*(1-.4*Wt.rear),.9)}const Ut=(w.onWater?1:.55)*(1+rt/30);A(M.vent,.012*en(1.5,12,H)**1.3*R*Ut,.3*wi(ht*.1,3),300+40*H,1);for(const bt of[-1,1]){const kt=(.74+.32*Math.sin(ht*.42+bt)+.16*Math.sin(ht*1.25+bt*3))*(1+lt*1.68),ie=(.12+.88*en(.5,9,H))*R;A(M["feuilles"+bt],.02*w.canopy.all*(.15+.85*X)*(1-.4*Z)*ie*kt,.7*bt,2e3+1400*Z,1,.155);const Qt=.65+.35*wi(ht*7.3,bt*41);A(M["peupliers"+bt],.014*w.canopy.poplar*X*en(.3,4,H)*R*Qt,.8*bt,4200,1,.05);const Gt=.7+.3*wi(ht*4.1,bt*23);A(M["roseaux"+bt],.016*w.reeds*(.08+.92*en(.5,9,H))*R*Gt,.75*bt,5200+1500*(1-X),1,.07);const ce=Yn(ft,4.5,8.5)*(.25*(1-yt)+.9*Math.max(yt,No(St,21.5,1.5)))*(1-it)*(1-.7*en(6,12,H));A(M["grillons"+bt],.004*ce*(w.onWater?en(80,10,w.shore.d):1),.8*bt,9e3,1,.4),A(M["pluie"+bt],.02*it*R,bt*.76)}if(tt)Y(ht,tt,H,O,G,R);else for(const bt of["etrave-1","etrave1","bulles","voile"])A(M[bt],0,0);V(ht,N,Et)}if(ht>=u){const X=Math.abs(Et.y),Z=Nn(.25+9*O,.25,2),rt=(.021+.035*Nn(H/4,0,2.5)+.014*lt)/Math.hypot(1,X/4),ct=i()*6.283,Wt=3+8*i(),At=w.shore.x+Math.cos(ct)*Wt,mt=w.shore.z+Math.sin(ct)*Wt,Ut=Z>1.2&&i()<.3?"splash":i()<.3?"drops":"lap";F("clapotis",L(_[Ut]),At,0,mt,1.3*rt*Math.min(1,Z),{ref:6,rate:.72+.28*i()}),u=ht+(.31+.77*i())/(.6+.5*Z)}if(it>.05&&ht>=g&&(F("pluie",L(_.drops),Et.x+(i()-.5)*8,0,Et.z+(i()-.5)*8,it*(.014+.043*i()),{ref:3}),g=ht+(.056+i()*.43)/it),ht>=v){const X=Math.hypot(Et.x-hs.x,Et.z-hs.z),Z=4.5*en(1.2,8,H)*R;if(X<300&&Z>.05){const rt=i()*6.283,ct=hs.r*Math.sqrt(i());F("drisses",L(_.halyard),hs.x+Math.cos(rt)*ct,4+3*i(),hs.z+Math.sin(rt)*ct,.05*(.3+.7*i()),{ref:10,rate:.97+.06*i()}),i()<.35&&F("drisses",L(_.halyard),hs.x,5,hs.z,.02,{ref:10,delay:.12+.1*i()}),v=ht-Math.log(1-i()*.98)/Z}else v=ht+.5}}function ot(Q){return l=!!Q,Q&&!o&&!z()||(c=!!Q,!o)?!1:(clearTimeout(f),Q?(o.resume&&o.resume().catch(()=>{}),h=-1,p=0):t.context||(f=setTimeout(()=>{!c&&o.state==="running"&&o.suspend().catch(()=>{})},600)),T(a.gain,Q?.86:0,Q?.9:.055),Mt.onchange&&Mt.onchange(c),c)}function vt(){return o?c&&o.state!=="running"&&o.resume().catch(()=>{}):ot(l),c}typeof document<"u"&&!t.context&&document.addEventListener("visibilitychange",()=>{!o||!c||(document.hidden?o.suspend().catch(()=>{}):o.resume().catch(()=>{}))});const Mt={start:vt,update:et,setEnabled:ot,onchange:null,toggle(){return ot(!c)},get enabled(){return c},get context(){return o},debug:{levels:S,geo:w,places:s,calls:b}};return Mt}const Sn=new URLSearchParams(location.search),Xn=Sn.has("low")||!Sn.has("high")&&matchMedia("(max-width: 700px), (pointer: coarse)").matches,ae=n=>document.getElementById(n),Si=(n,t)=>{ae("progress").style.width=`${Math.round(n*100)}%`,ae("status").textContent=t};async function AM(){const n=ae("scene"),t=new Cv({canvas:n,antialias:!Xn,logarithmicDepthBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,Xn?1.5:2)),t.setSize(innerWidth,innerHeight,!1),t.toneMapping=dh,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=hh;const e=new Kd,i=new On(55,innerWidth/innerHeight,.3,6e4);Si(.05,"Chargement des données IGN");const s=await Pv(Si),o=new Bp,r=o.manager,a=Math.min(8,t.capabilities.getMaxAnisotropy());Si(.3,"Le relief et les rives");const c=Fv(s,{low:Xn,loader:o,anisotropy:a});e.add(c.group),Si(.4,"Couleurs de l'orthophoto");const[l,h]=await Promise.all([Ou(s.url("lake_ortho_small.jpg"),s.levels.lake),Ou(s.url("near_ortho_small.jpg"),s.levels.near)]),f=s.levels.lake,p=(U,V,Y)=>(U>f.x0&&U<f.x1&&V>f.z0&&V<f.z1?l:h)(U,V,Y);Si(.45,"Les maisons de Vaivre-et-Montoille");const u=Mx(s,{low:Xn});e.add(await Nv(s,h,{skip:u.skip})),e.add(u.group),Si(.52,"Les arbres, à leur hauteur mesurée par le LiDAR");const g=await jv(s,{low:Xn,orthoColor:p});e.add(g.group),Si(.6,"Le ciel de Haute-Saône");const v=Qx(e);Si(.7,"L'eau du lac");const d=zx(s,t,{low:Xn});e.add(d.mesh);const m=Qv(s,d);e.add(m.group);const _=i2(s,{low:Xn,shoreAt:c.shoreAt,orthoColor:p,covers:[u.group]});e.add(_.mesh);const M=l2(s,d),b=z2(s,d,{low:Xn,shoreAt:c.shoreAt,orthoColor:p});e.add(b.group);const w=await sx(s,d,{low:Xn,shoreAt:c.shoreAt});e.add(w.group);const S=await lx(s,{low:Xn,shoreAt:c.shoreAt,orthoColor:p});e.add(S.group);const T=await H2(s,{low:Xn});e.add(T.group),e.add(M.group);const E=U=>U.isMesh&&(U.material?.isMeshStandardMaterial||U.material?.isMeshLambertMaterial||U.material?.isMeshPhongMaterial);for(const U of[u.group,e.getObjectByName("batiments"),b.group,M.group])U?.traverse(V=>{E(V)&&V.name!=="ombre-contact"&&(V.castShadow=!0,V.receiveShadow=!0)});c.group.traverse(U=>{U.isMesh&&U.name!=="terrain-far"&&(U.receiveShadow=!0)}),await new Promise(U=>{if(!r.isLoading)return U();r.onLoad=U,setTimeout(U,2e4)}),Si(.9,"Premiers reflets");const x=$v(s),y=Kv(i,n,s,d,M),A=EM(s,{low:Xn});addEventListener("pointerdown",()=>A.start()),addEventListener("keydown",U=>{U.key.toLowerCase()==="m"&&!U.repeat?A.toggle():A.start()});const C=x.find(U=>U.id===Sn.get("view"))||x[0],P={value:1};RM({views:x,controls:y,weather:v,water:d,first:C,renderer:t,baseExposure:P,audio:A}),y.go(C),ae("view").value=C.id;const F=new _l;let L=0,z=0;function D(){const U=Math.min(.1,F.getDelta());L+=U,y.update(U),v.update(U,L,i),d.update(U,L,v.env,i),m.update(U,L,v.state.night||0),g.update(v.env,v.state,i),b.update(U,L,v.env,v.state),w.update(U,L,v.env,v.state,i),S.update(v.env,v.state,i),T.update(v.state.night||0),u.update(v.env,v.state),d.mesh.material.uniforms.glintScale.value=(1-.997*(v.state.night||0))*(v.state.sunGlint??1),t.toneMappingExposure=P.value*(1+2*(v.state.night||0)),_.update(i,y.state.heading*Math.PI/180,L,v.env,d,v.state),A.update(U,i,v.env,v.state,d.state,y.state.mode==="bateau"?M.state:null),(z+=U)>.25&&(z=0,CM(y.state,M.state)),t.render(e,i)}t.setAnimationLoop(D),addEventListener("resize",()=>{i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),t.setSize(innerWidth,innerHeight,!1);const U=new Dt;t.getDrawingBufferSize(U),d.resize(U.x,U.y)}),ae("loading").classList.add("done"),ae("panel").hidden=!1,matchMedia("(pointer: coarse)").matches&&(ae("pad").hidden=!1),window.lac={scene:e,camera:i,renderer:t,data:s,weather:v,water:d,controls:y,boat:M,audio:A,ready:!0}}const TM=["bâbord","tribord"];function CM(n,t){const e=ae("hud"),i=n.mode==="bateau";if(e.hidden===i&&(e.hidden=!i),!i)return;const s=t.u*1.9438,o=Math.abs(t.awa),r=Math.abs(t.twa),a=r<35?"face au vent":r<60?"au près":r<80?"au bon plein":r<105?"vent de travers":r<160?"au largue":"vent arrière",c=TM[t.awa>=0?1:0];ae("hudSpeed").textContent=`${s.toFixed(1).replace(".",",")} nœuds`,ae("hudCap").textContent=`cap ${Math.round(t.heading)}°`,ae("hudAllure").textContent=`${a}, amures à ${c}`,ae("hudWind").textContent=`vent apparent ${Math.round(t.aws*3.6)} km/h, ${Math.round(o)}°`,ae("hudSheet").textContent=t.luff>.5?"la voile faseye : border":t.auto?"écoute réglée seule (R)":`écoute ${Math.round(t.sheet*100)} % choquée`,ae("hudHeel").textContent=`gîte ${Math.round(Math.abs(t.heel)*57.3)}°`}function RM({views:n,controls:t,weather:e,water:i,first:s,renderer:o,baseExposure:r,audio:a}){const c=ae("view");for(const u of n)c.add(new Option(u.label,u.id));const l=u=>{r.value=u.ambiance?.exposure??1};c.onchange=()=>{const u=n.find(g=>g.id===c.value);t.go(u),l(u)},l(s);for(const[u,g]of Object.entries(ho))ae("sky").add(new Option(g.label,u));for(const[u,g]of Jx)ae("windFrom").add(new Option(u,g));ae("windFrom").value="225";const h=s.ambiance||{};h.date&&(ae("date").value=h.date),h.h!=null&&(ae("hour").value=h.h),h.sky&&(ae("sky").value=h.sky),h.wind!=null&&(ae("wind").value=h.wind),h.from!=null&&(ae("windFrom").value=h.from),h.secchi!=null&&(ae("secchi").value=h.secchi),Sn.get("date")&&(ae("date").value=Sn.get("date")),Sn.get("h")&&(ae("hour").value=Sn.get("h")),Sn.get("sky")in ho&&(ae("sky").value=Sn.get("sky")),Sn.get("wind")&&(ae("wind").value=Sn.get("wind")),Sn.get("from")&&(ae("windFrom").value=Sn.get("from")),Sn.get("secchi")&&(ae("secchi").value=Sn.get("secchi"));const f=u=>`${Math.floor(u)} h ${String(Math.round(u%1*60)%60).padStart(2,"0")}`;function p(){const[u,g,v]=ae("date").value.split("-").map(Number),{sunrise:d,sunset:m}=F2(u,g-1,v),_=ae("hour");_.min=0,_.max=23.95;const M=Math.min(+_.max,Math.max(+_.min,+_.value));ae("hourText").textContent=f(M),e.set({year:u,month:g-1,day:v,hours:M,sky:ae("sky").value});const b=e.state.solar;ae("sunText").textContent=`Soleil : ${b.elevation.toFixed(1)}° au-dessus de l'horizon, azimut ${b.azimuth.toFixed(0)}°. Lever ${f(d)}, coucher ${f(m)}.`;const w=+ae("wind").value,S=Zx[w];i.setWind(S,+ae("windFrom").value),e.state.windSpeed=S,i.state.gustiness=w>=2?.65:.3,ae("windText").textContent=`force ${w} (${Math.round(S*3.6)} km/h), vagues ~${Math.round(i.state.sea.Hs*100)} cm`;const T=+ae("secchi").value;i.setSecchi(T),ae("secchiText").textContent=`${T.toFixed(2).replace(".",",")} m`}for(const u of["date","hour","sky","wind","windFrom","secchi"])ae(u).addEventListener("input",p);p(),ae("fold").onclick=()=>ae("panel").classList.toggle("folded"),PM(p,a);for(const u of document.querySelectorAll("#pad button")){const g=()=>{t.touch.forward=+(u.dataset.forward||0),t.touch.turn=+(u.dataset.turn||0)},v=()=>{t.touch.forward=0,t.touch.turn=0};u.addEventListener("pointerdown",g),u.addEventListener("pointerup",v),u.addEventListener("pointerleave",v)}}const Qa=[{nom:"Printemps",mois:[3,4,5],date:"-04-25"},{nom:"Été",mois:[6,7,8],date:"-06-20"},{nom:"Automne",mois:[9,10,11],date:"-10-18"},{nom:"Hiver",mois:[12,1,2],date:"-01-20"}],lh=[{nom:"Matin",h:8},{nom:"Midi",h:13},{nom:"Soir",h:19.5},{nom:"Nuit",h:23}];function PM(n,t){ae("haut").hidden=!1;let e;const i=r=>{const a=ae("toast");a.textContent=r,a.classList.add("vu"),clearTimeout(e),e=setTimeout(()=>a.classList.remove("vu"),1600)},s=(r,a)=>{ae(r).value=a,n()};ae("bSaison").onclick=()=>{const[r,a]=ae("date").value.split("-").map(Number),c=Qa.findIndex(h=>h.mois.includes(a)),l=Qa[(c+1)%Qa.length];s("date",r+l.date),i(l.nom)},ae("bMeteo").onclick=()=>{const r=Object.keys(ho),a=r[(r.indexOf(ae("sky").value)+1)%r.length];s("sky",a),i(ho[a].label)},ae("bHeure").onclick=()=>{const r=+ae("hour").value,a=lh.find(c=>c.h>r+.25)||lh[0];s("hour",a.h),i(a.nom)};const o=r=>{ae("bSon").classList.toggle("coupe",!r),ae("sound")&&(ae("sound").checked=r)};if(t){ae("bSon").onclick=a=>{a.stopPropagation(),t.start?.(),o(t.toggle()),i(t.enabled?"Sons du lac":"Silence")};const r=t.onchange;t.onchange=a=>{r?.(a),o(a)}}else ae("bSon").hidden=!0}AM().catch(n=>{console.error(n),ae("status").textContent=`Erreur : ${n.message}`});
